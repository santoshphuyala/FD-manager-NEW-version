'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, fakeLocalStorage } = require('./helpers/load-app.js');

function useFallback(app) {
  app.run('STORAGE_MODE = "localStorage"; FALLBACK_LOADED = true; loadFallbackIntoMemory();');
}
const emiInput = {
  principal: 100000, annualRate: 10, periods: 12, periodsPerYear: 12,
  rateConversion: 'nominal', timing: 'arrears', calendar: 'ad',
  startDate: '2026-01-01', fee: 0
};
const fdInput = {
  principal: 100000, rate: 10, from: '2081-01-01', to: '2082-01-01',
  compounding: 'quarterly', holderType: 'individual'
};
const scenario = (id, name, input = emiInput, calendar = 'ad') => ({
  schema: 1, id, tool: 'emi', name, calendar, input,
  createdAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-14T00:00:00Z'
});
const sipInput = {
  mode: 'periods', initial: 0, contribution: 5000, annualRate: 10,
  periods: 12, periodsPerYear: 12, compoundingPerYear: 4,
  rateConversion: 'nominal', timing: 'end', calendar: 'ad',
  startDate: '2026-01-01', endDate: '2027-01-01',
  stepUpRate: 0, truncatedTailDays: 0
};
const goalInput = {
  mode: 'fv', presentValue: 100000, targetValue: 1000000,
  annualRate: 10, inflationRate: 5, years: 10, contribution: 5000,
  periodsPerYear: 12, rateConversion: 'nominal', timing: 'end',
  calendar: 'bs', startDate: '2082-01-01'
};
const typedScenario = (id, tool, name, input, calendar) => ({
  schema: 1, id, tool, name, calendar, input,
  createdAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-14T00:00:00Z'
});


test('sanitizeCalcScenarios validates tools, calendars and strips unsafe fields', () => {
  const app = loadApp();
  const raw = [
    scenario('calc_a', '<b>Home loan</b>'),
    { id: 'calc_b', tool: 'fdInterest', name: 'FD\u0001scenario', calendar: 'bs', input: fdInput, createdAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-14T00:00:00Z' },
    { id: 'calc_c', tool: 'not-a-tool', name: 'bad', calendar: 'ad', input: emiInput },
    { id: 'calc_d', tool: 'emi', name: 'negative', calendar: 'ad', input: { ...emiInput, principal: -1 } },
    { id: 'calc_a', tool: 'emi', name: 'duplicate id', calendar: 'ad', input: emiInput },
    { id: 'calc_e', tool: 'emi', name: 'polluted', calendar: 'ad', input: { ...emiInput, ['__proto__']: { polluted: true } } }
  ];
  const rawJson = JSON.stringify(raw);
  const clean = app.run(`sanitizeCalcScenarios(JSON.parse(${JSON.stringify(rawJson)}))`);
  const ids = Array.from(clean, x => x.id);
  assert.deepEqual(ids, ['calc_a', 'calc_b', 'calc_e']);
  assert.equal(clean[0].name, '<b>Home loan</b>');
  assert.equal(clean[1].name, 'FD scenario');
  assert.equal(clean[1].calendar, 'bs');
  assert.equal(clean[1].tool, 'fdInterest');
  assert.equal(clean[2].input.polluted, undefined);
  assert.equal(Object.prototype.polluted, undefined);
  assert.equal(app.run('sanitizeCalcScenarios("not-an-array").length'), 0);
});

test('BS and AD EMI due dates use their own calendar arithmetic', () => {
  const app = loadApp();
  const bs = app.run(`buildEmiDueDates(parseCalendarDate('2082-01-01','bs'),'bs',3,12,'arrears')`);
  assert.deepEqual(Array.from(bs), ['2082-02-01', '2082-03-01', '2082-04-01']);
  const ad = app.run(`buildEmiDueDates(parseCalendarDate('2026-01-31','ad'),'ad',3,12,'arrears')`);
  assert.deepEqual(Array.from(ad), ['2026-02-28', '2026-03-31', '2026-04-30']);
  const advance = app.run(`buildEmiDueDates(parseCalendarDate('2082-01-01','bs'),'bs',3,12,'advance')`);
  assert.deepEqual(Array.from(advance), ['2082-01-01', '2082-02-01', '2082-03-01']);
});

test('calculator scenarios persist through Store.commit in IndexedDB', async () => {
  const app = loadApp();
  const rec = scenario('calc_idb', 'IndexedDB scenario');
  await app.run(`Store.commit([{ type: 'kv.set', key: 'calcScenarios', value: [${JSON.stringify(rec)}] }])`);
  const stored = await app.run(`Store.kvGet('calcScenarios', [])`);
  assert.equal(Array.from(stored).length, 1);
  assert.equal(stored[0].id, 'calc_idb');
  assert.equal(app.indexedDB._stores.kv.get('calcScenarios').v[0].name, 'IndexedDB scenario');
});

test('calculator scenarios survive a localStorage fallback reload', async () => {
  const storage = fakeLocalStorage();
  const first = loadApp({ localStorage: storage });
  useFallback(first);
  const rec = scenario('calc_fallback', 'Fallback scenario');
  await first.run(`Store.commit([{ type: 'kv.set', key: 'calcScenarios', value: [${JSON.stringify(rec)}] }])`);

  const second = loadApp({ localStorage: storage });
  useFallback(second);
  const rows = await second.run(`Store.kvGet('calcScenarios', [])`);
  assert.equal(Array.from(rows).length, 1);
  assert.equal(rows[0].name, 'Fallback scenario');
});

test('buildBackupCommit merges and replaces calculator scenarios atomically', () => {
  const app = loadApp();
  const existing = scenario('calc_a', 'Existing');
  const incoming = scenario('calc_b', 'Incoming');
  app.run(`S.calcScenarios = sanitizeCalcScenarios([${JSON.stringify(existing)}]);`);

  const merge = app.run(`(() => {
    const c = buildBackupCommit({ calcScenarios: [${JSON.stringify(incoming)}] }, [], 'merge');
    return { ops: c.ops.map(o => ({ type: o.type, key: o.key })), count: c.next.calcScenarios.length, ids: c.next.calcScenarios.map(x => x.id) };
  })()`);
  const mergeOps = Array.from(merge.ops, o => ({ type: o.type, key: o.key }));
  assert.ok(mergeOps.some(o => o.key === 'calcScenarios' && o.type === 'kv.set'));
  assert.equal(merge.count, 2);
  assert.deepEqual(Array.from(merge.ids).sort(), ['calc_a', 'calc_b']);

  const replace = app.run(`(() => {
    const c = buildBackupCommit({ calcScenarios: [${JSON.stringify(incoming)}] }, [], 'replace');
    return {
      count: c.next.calcScenarios.length,
      clears: c.ops.filter(o => o.key === 'calcScenarios' && Array.isArray(o.value) && o.value.length === 0).length,
      sets: c.ops.filter(o => o.key === 'calcScenarios' && Array.isArray(o.value) && o.value.length === 1).length
    };
  })()`);
  assert.equal(replace.count, 1);
  assert.ok(replace.clears >= 1);
  assert.ok(replace.sets >= 1);
});

test('native backup detection accepts a v3 backup with only calculator scenarios', () => {
  const app = loadApp();
  const rec = scenario('calc_only', 'Only scenario');
  assert.equal(app.run(`isNativeBackup({ app: 'FD Manager', appVersion: 3, deposits: [], calcScenarios: [${JSON.stringify(rec)}] })`), true);
  assert.equal(app.run(`isNativeBackup({ app: 'FD Manager', appVersion: 3, deposits: [] })`), false);
  assert.equal(app.run(`isNativeBackup({ deposits: [{ startDate: '2081-01-01', maturityDate: '2082-01-01' }] })`), true);
  assert.equal(app.run(`isNativeBackup({ app: 'FD Manager', appVersion: 2, deposits: [] })`), false);
});

test('sanitizeCalcScenarios validates RD/SIP and goal inputs', () => {
  const app = loadApp();
  const raw = [
    typedScenario('calc_sip', 'sip', 'Monthly SIP', sipInput, 'ad'),
    typedScenario('calc_goal', 'goal', 'Retirement goal', goalInput, 'bs'),
    typedScenario('calc_bad_sip', 'sip', 'Bad SIP', { ...sipInput, contribution: -1 }, 'ad'),
    typedScenario('calc_bad_goal', 'goal', 'Bad goal', { ...goalInput, years: 0 }, 'bs')
  ];
  const clean = app.run(`sanitizeCalcScenarios(${JSON.stringify(raw)})`);
  assert.deepEqual(Array.from(clean, x => x.id), ['calc_sip', 'calc_goal']);
  assert.equal(clean[0].tool, 'sip');
  assert.equal(clean[1].tool, 'goal');
  assert.equal(clean[0].calendar, 'ad');
  assert.equal(clean[1].calendar, 'bs');
});

test('date-driven SIP periods, contribution due dates and goal year labels use both calendars', () => {
  const app = loadApp();
  const bs = app.run(`deriveSipPeriodsFromDates('2082-01-01','2083-01-01','bs',12)`);
  assert.equal(bs.periods, 12);
  assert.equal(bs.truncatedTailDays, 0);
  const ad = app.run(`deriveSipPeriodsFromDates('2026-01-01','2027-01-01','ad',12)`);
  assert.equal(ad.periods, 12);
  assert.equal(ad.truncatedTailDays, 0);
  const due = app.run(`buildContributionDueDates(parseCalendarDate('2026-01-31','ad'),'ad',3,12,'end')`);
  assert.deepEqual(Array.from(due), ['2026-02-28', '2026-03-31', '2026-04-30']);
  const begin = app.run(`buildContributionDueDates(parseCalendarDate('2026-01-31','ad'),'ad',3,12,'begin')`);
  assert.deepEqual(Array.from(begin), ['2026-01-31', '2026-02-28', '2026-03-31']);
  const labels = app.run(`buildGoalYearLabels('2082-01-01','bs',3)`);
  assert.deepEqual(Array.from(labels), ['BS 2082', 'BS 2083', 'BS 2084']);
});

test('v2 backups still restore and clear old calculator scenarios', () => {
  const app = loadApp();
  app.run(`S.calcScenarios = sanitizeCalcScenarios([${JSON.stringify(scenario('calc_old', 'Old'))}]);`);
  const result = app.run(`(() => {
    const c = buildBackupCommit({ app: 'FD Manager', appVersion: 2, deposits: [], receipts: [] }, [], 'replace');
    return { ops: c.ops.map(o => ({ type: o.type, key: o.key, value: o.value })), count: c.next.calcScenarios.length };
  })()`);
  const ops = Array.from(result.ops, o => ({ type: o.type, key: o.key, value: o.value }));
  assert.ok(ops.some(o => o.key === 'calcScenarios' && Array.isArray(o.value) && o.value.length === 0));
  assert.equal(result.count, 0);
});

test('v3 backups round-trip scenarios for all four calculator tools', () => {
  const app = loadApp();
  const recs = [
    scenario('calc_emi', 'EMI'),
    typedScenario('calc_sip', 'sip', 'SIP', sipInput, 'ad'),
    typedScenario('calc_goal', 'goal', 'Goal', goalInput, 'bs'),
    { id: 'calc_fd', tool: 'fdInterest', name: 'FD', calendar: 'bs', input: fdInput, createdAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-14T00:00:00Z' }
  ];
  const result = app.run(`(() => {
    const c = buildBackupCommit({ app: 'FD Manager', appVersion: 3, deposits: [], calcScenarios: ${JSON.stringify(recs)} }, [], 'replace');
    return { count: c.next.calcScenarios.length, tools: c.next.calcScenarios.map(x => x.tool) };
  })()`);
  assert.equal(result.count, 4);
  assert.deepEqual(Array.from(result.tools).sort(), ['emi', 'fdInterest', 'goal', 'sip']);
});
