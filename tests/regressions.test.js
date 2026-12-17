'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, fakeIndexedDB, fakeLocalStorage } = require('./helpers/load-app');
const FINANCE_CALC = require('../src/finance-calculators');

const root = path.resolve(__dirname, '..');

const sampleDep = (overrides = {}) => ({
  id: 'fd_reg_1',
  fdNo: 'FD-100',
  holder: 'Aarav',
  bank: 'Nabil Bank',
  holderType: 'individual',
  principal: 100000,
  rate: 10,
  startDate: '2081-01-01',
  maturityDate: '2082-01-01',
  durationValue: 12,
  durationUnit: 'months',
  compounding: 'quarterly',
  payout: 'quarterly',
  status: 'active',
  payouts: [],
  ...overrides
});

test('diffDaysJs regressions: computeFdInterestSchedule emits multi-row schedule matching depositMath', () => {
  const app = loadApp();
  const res = app.run(`computeFdInterestSchedule(100000, 10, parseBsKey('2081-01-01'), parseBsKey('2082-01-01'), 'quarterly')`);
  assert.ok(res.rows.length >= 12, `expected >=12 monthly rows, got ${res.rows.length}`);
  const dm = app.run(`depositMath(${JSON.stringify(sampleDep({ payout: 'onMaturity', tdsRate: 0 }))}, parseBsKey('2082-01-01'))`);
  assert.ok(Math.abs(res.total - dm.totalInterest) <= 1, `gross mismatch: ${res.total} vs ${dm.totalInterest}`);
});

test('diffDaysJs regressions: needsAttention snooze window and maturedBanner oldest delay', () => {
  const app = loadApp();
  const fmt = expr => app.run(`(() => { const d = ${expr}; return bsKey(d.y, d.m, d.d); })()`);
  const in10 = fmt('addDaysBs(todayBs(), 10)');
  const ago5 = fmt('addDaysBs(todayBs(), -5)');
  const ago40 = fmt('addDaysBs(todayBs(), -40)');
  const start = fmt('addDaysBs(todayBs(), -100)');

  const snoozed = sampleDep({ id: 'snz', startDate: start, maturityDate: ago5, reminderSnoozedBs: in10 });
  const expired = sampleDep({ id: 'exp', startDate: start, maturityDate: ago5, reminderSnoozedBs: ago40 });
  const due40 = sampleDep({ id: 'due40', startDate: start, maturityDate: ago40 });

  assert.equal(app.run(`needsAttention(${JSON.stringify(snoozed)})`), false);
  assert.equal(app.run(`needsAttention(${JSON.stringify(expired)})`), true);
  assert.equal(app.run(`needsAttention(${JSON.stringify(sampleDep({ status: 'closed' }))})`), false);
  assert.ok(app.run(`diffDaysJs(parseBsKey(${JSON.stringify(ago40)}), todayBs())`) >= 40);

  app.run(`S.deps = ${JSON.stringify([expired, due40])}; LANG = 'en';`);
  const banner = app.run('maturedBanner()');
  assert.ok(banner.includes('40'), `expected oldest 40d overdue in banner: ${banner}`);
});

test('diffDaysJs regressions: runAnalysis highlights only active future snoozes and clips FY tax', () => {
  const app = loadApp();
  const fmt = expr => app.run(`(() => { const d = ${expr}; return bsKey(d.y, d.m, d.d); })()`);
  const fyY = app.run('fyStartYear(todayBs())');
  const beforeFy = `${fyY - 1}-04-01`;
  const afterFy = `${fyY + 2}-04-01`;
  const ago5 = fmt('addDaysBs(todayBs(), -5)');
  const tomorrow = fmt('addDaysBs(todayBs(), 2)');
  const yesterday = fmt('addDaysBs(todayBs(), -1)');

  const ind = sampleDep({
    id: 'ind', holderType: 'individual', principal: 100000, rate: 10,
    startDate: beforeFy, maturityDate: afterFy, compounding: 'simple', payout: 'onMaturity',
    reminderSnoozedBs: tomorrow
  });
  const org = sampleDep({
    id: 'org', holderType: 'organization', principal: 100000, rate: 10,
    startDate: beforeFy, maturityDate: afterFy, compounding: 'simple', payout: 'onMaturity',
    reminderSnoozedBs: yesterday
  });
  const mat = sampleDep({
    id: 'mat', holderType: 'individual', principal: 50000, rate: 10,
    startDate: `${fyY - 1}-04-01`, maturityDate: ago5
  });
  app.run(`S.deps = ${JSON.stringify([ind, org, mat])}; LANG = 'en';`);
  const a = app.run('runAnalysis()');
  const insights = Array.from(a.insights);
  const snz = insights.find(x => x.title.includes('snoozed'));
  assert.ok(snz && snz.body.includes('1 FD'), `expected 1 snoozed FD insight, got: ${snz && snz.body}`);

  const tax = insights.find(x => x.title.includes('tax outlook'));
  assert.ok(tax, 'expected FY tax outlook insight');
  // 200k @ 10% across 1 FY is ~20k (plus 50k partial matured), well under multi-year 60k+
  const fyAccrualInd = app.run(`accrueBetween(enriched().find(d => d.id === 'ind'), { y: ${fyY}, m: 4, d: 1 }, { y: ${fyY + 1}, m: 4, d: 1 })`);
  const fyAccrualOrg = app.run(`accrueBetween(enriched().find(d => d.id === 'org'), { y: ${fyY}, m: 4, d: 1 }, { y: ${fyY + 1}, m: 4, d: 1 })`);
  assert.ok(fyAccrualInd.gross > 9000 && fyAccrualInd.gross < 11000);
  assert.ok(Math.abs(fyAccrualInd.tds / fyAccrualInd.gross - 0.06) < 0.01);
  assert.ok(Math.abs(fyAccrualOrg.tds / fyAccrualOrg.gross - 0.15) < 0.01);
});

test('diffDaysJs regressions: reconcileDep respects reference date, future due rows, and loose receipts', () => {
  const app = loadApp();
  const dep = sampleDep({ startDate: '2081-01-01', maturityDate: '2082-01-01', payout: 'quarterly' });
  const inst = app.run(`expectedInstallments(${JSON.stringify(dep)})`);
  const firstDue = inst[0].key;
  const receipts = [
    { id: 'r1', fdId: dep.id, bsDate: firstDue, amount: Math.round(inst[0].net) },
    { id: 'r_loose_past', fdId: dep.id, bsDate: '2081-02-15', amount: 500 },
    { id: 'r_loose_future', fdId: dep.id, bsDate: '2081-11-15', amount: 500 }
  ];
  const rec = app.run(`reconcileDep(${JSON.stringify(dep)}, ${JSON.stringify(receipts)}, parseBsKey('2081-07-05'))`);
  const rows = Array.from(rec.rows);
  assert.ok(rows[0].status === 'paid' || rows[0].status === 'short', `got ${rows[0].status}`);
  assert.equal(rows[2].status, 'future');
  const looseIds = Array.from(rec.loose, r => r.id);
  assert.deepEqual(looseIds, ['r_loose_past']);
});

test('diffDaysJs regressions: exportIcs skips past payouts and retains future payouts', async () => {
  const saved = [];
  const app = loadApp({
    androidHost: {
      platform: () => 'android',
      saveBase64: (name, mime, dataUrl) => saved.push({ name, mime, dataUrl })
    }
  });
  const fmt = expr => app.run(`(() => { const d = ${expr}; return bsKey(d.y, d.m, d.d); })()`);
  const start = fmt('addDaysBs(todayBs(), -200)');
  const mat = fmt('addDaysBs(todayBs(), 165)');
  const dep = sampleDep({ startDate: start, maturityDate: mat, payout: 'quarterly' });
  app.run(`S.deps = [${JSON.stringify(dep)}]; exportIcs('payout');`);
  await new Promise(r => setTimeout(r, 20));
  assert.equal(saved.length, 1);
  const ics = Buffer.from(saved[0].dataUrl.split(',')[1], 'base64').toString('utf8');
  const events = ics.split('BEGIN:VEVENT').slice(1);
  assert.ok(events.length >= 1, 'expected at least one future payout VEVENT');
  const todayAd = app.run('todayAdKey()').replace(/-/g, '');
  for (const ev of events) {
    const m = /DTSTART;VALUE=DATE:(\d{8})/.exec(ev);
    assert.ok(m && m[1] >= todayAd, `past payout emitted in ICS: ${m && m[1]} < ${todayAd}`);
  }
});

test('FINANCE_CALC regressions: 1-period advance EMI, strict numbers, RD maturityDate & overflow guards', () => {
  const one = FINANCE_CALC.emiSchedule({
    principal: 100000,
    annualRate: 12,
    periods: 1,
    periodsPerYear: 12,
    rateConversion: 'nominal',
    timing: 'advance',
    calendar: 'ad',
    dueDates: ['2026-01-01']
  });
  assert.equal(one.rows.length, 1);
  assert.equal(one.rows[0].principal, 100000);
  assert.equal(one.rows[0].interest, 0);
  assert.equal(one.rows[0].closing, 0);
  assert.equal(one.summary.finalBalance, 0);

  const due12 = Array.from({ length: 12 }, (_, k) => `2026-${String(k + 1).padStart(2, '0')}-01`);
  for (const bad of [null, true, false, '', '   ', NaN, Infinity]) {
    assert.throws(() => FINANCE_CALC.emiSchedule({
      principal: bad, annualRate: 10, periods: 12, periodsPerYear: 12,
      rateConversion: 'nominal', timing: 'arrears', calendar: 'ad', dueDates: due12
    }));
  }

  const rd = FINANCE_CALC.recurringDepositSchedule({
    initial: 0,
    contribution: 1000,
    annualRate: 10,
    periods: 12,
    periodsPerYear: 12,
    compoundingPerYear: 12,
    rateConversion: 'nominal',
    timing: 'begin',
    calendar: 'ad',
    stepUpRate: 10,
    dueDates: due12
  });
  assert.equal(rd.rows.length, 12);
  assert.equal(rd.rows[11].contribution, 1000);

  const rdWithMat = FINANCE_CALC.recurringDepositSchedule({
    initial: 0,
    contribution: 1000,
    annualRate: 10,
    periods: 12,
    periodsPerYear: 12,
    compoundingPerYear: 12,
    rateConversion: 'nominal',
    timing: 'begin',
    calendar: 'ad',
    stepUpRate: 0,
    dueDates: due12,
    maturityDate: '2027-01-01'
  });
  assert.equal(rdWithMat.summary.maturityDate, '2027-01-01');

  const due600 = Array.from({ length: 600 }, (_, k) => {
    const y = 2026 + Math.floor(k / 12), m = (k % 12) + 1;
    return `${y}-${String(m).padStart(2, '0')}-01`;
  });
  assert.throws(() => FINANCE_CALC.recurringDepositSchedule({
    initial: 0, contribution: 1e11, annualRate: 50, periods: 600,
    periodsPerYear: 12, compoundingPerYear: 12, rateConversion: 'nominal',
    timing: 'end', calendar: 'ad', stepUpRate: 50, dueDates: due600
  }));
  assert.throws(() => FINANCE_CALC.goalProjection({
    presentValue: 1e11, contribution: 1e10, annualRate: 50, inflationRate: 0,
    years: 50, periodsPerYear: 12, rateConversion: 'nominal', timing: 'end', calendar: 'ad'
  }));
});

test('finance regressions: runInterestFor splits add up, expectedInstallments exceeds 40, weighted avgRate', () => {
  const app = loadApp();
  const dep = sampleDep({ compounding: 'quarterly', payout: 'onMaturity', principal: 200000, rate: 12 });
  const a = app.run(`runInterestFor(${JSON.stringify(dep)}, parseBsKey('2081-01-01'), parseBsKey('2081-06-30'), { compound: true, basis: 365 })`);
  const b = app.run(`runInterestFor(${JSON.stringify(dep)}, parseBsKey('2081-07-01'), parseBsKey('2082-01-01'), { compound: true, basis: 365 })`);
  const full = app.run(`runInterestFor(${JSON.stringify(dep)}, parseBsKey('2081-01-01'), parseBsKey('2082-01-01'), { compound: true, basis: 365 })`);
  assert.ok(Math.abs((a.gross + b.gross) - full.gross) <= 1,
    `split gross ${a.gross} + ${b.gross} != ${full.gross}`);

  const longDep = sampleDep({ startDate: '2080-01-01', maturityDate: '2092-01-01', payout: 'quarterly' });
  const inst = app.run(`expectedInstallments(${JSON.stringify(longDep)})`);
  assert.ok(inst.length >= 48, `expected >=48 quarterly installments over 12y, got ${inst.length}`);

  app.run(`S.deps = ${JSON.stringify([
    sampleDep({ id: 'a', principal: 100000, rate: 5 }),
    sampleDep({ id: 'b', principal: 900000, rate: 10 })
  ])};`);
  const t = app.run('totals(enriched())');
  assert.ok(Math.abs(t.avgRate - 9.5) < 0.001, `expected weighted avgRate 9.5, got ${t.avgRate}`);
});

test('calendar and formatting regressions: AD clamp, BS upper bound, amountInWords, fmtPct, todayAdKey', () => {
  const app = loadApp();
  assert.equal(app.run(`calendarMonthsBetween(parseCalendarDate('2026-01-31','ad'), parseCalendarDate('2026-02-28','ad'), 'ad')`), 1);
  assert.equal(app.run(`todayAdKey() === todayAdStr()`), true);
  assert.equal(app.run(`fmtPct(6)`), '6');
  assert.equal(app.run(`fmtPct(7.5)`), '7.5');
  assert.throws(() => app.run(`normalizeDep(${JSON.stringify(sampleDep({
    startDate: '2199-06-01', maturityDate: '', durationValue: 2, durationUnit: 'years'
  }))})`), /outside the supported BS range/);
  assert.ok(app.run(`amountInWords(-1250)`).toLowerCase().includes('minus'));
  assert.ok(app.run(`amountInWordsNe(-1250)`).includes('ऋण'));
  assert.ok(app.run(`amountInWords(1000000000)`).toLowerCase().includes('crore'));
  const def = app.run('defaultFdInterestState()');
  assert.equal(app.run(`isValidBs(${def.from.y}, ${def.from.m}, ${def.from.d})`), true);
  assert.equal(app.run(`isValidBs(${def.to.y}, ${def.to.m}, ${def.to.d})`), true);
});

test('storage regressions: v3 maturityDate index, abort rollback, caller error keeps mode, fallback recovery & quota retry', async () => {
  const idb = fakeIndexedDB();
  const ls = fakeLocalStorage();
  const app = loadApp({ indexedDB: idb, localStorage: ls });

  await app.run('openDb()');
  assert.equal(idb._indexes.deposits.has('maturityDate'), true);
  assert.equal(idb._indexes.deposits.has('maturity'), false);

  await assert.rejects(() => app.run(`Store.commit([
    { type: 'deposits.put', value: ${JSON.stringify(sampleDep({ id: 'rollback_me' }))} },
    { type: 'not.a.real.op' }
  ])`));
  assert.equal(idb._stores.deposits.has('rollback_me'), false);
  assert.equal(app.run('STORAGE_MODE'), 'indexeddb');

  // Dirty fallback recovery on a fresh session
  const snap = {
    v: 2,
    updatedAt: Date.now() + 1000,
    dirtyFromFallback: true,
    attachmentsOmitted: false,
    deposits: [sampleDep({ id: 'from_fallback' })],
    kv: [{ k: 'settings', v: { accent: 'emerald' } }],
    audit: [],
    attachments: []
  };
  ls.setItem('fdmanager.fallback.v2', JSON.stringify(snap));
  const idb2 = fakeIndexedDB();
  const app2 = loadApp({ indexedDB: idb2, localStorage: ls });
  const recovered = await app2.run('recoverFallbackIntoIDB()');
  assert.equal(recovered, true);
  assert.equal(idb2._stores.deposits.has('from_fallback'), true);
  assert.equal(JSON.parse(ls.getItem('fdmanager.fallback.v2')).dirtyFromFallback, false);

  // Quota retry strips attachments and sets attachmentsOmitted
  const origSet = ls.setItem.bind(ls);
  let blockedLarge = false;
  ls.setItem = (k, v) => {
    if (k === 'fdmanager.fallback.v2' && v.length > 5000 && !blockedLarge) {
      blockedLarge = true;
      const err = new Error('QuotaExceededError');
      err.name = 'QuotaExceededError';
      throw err;
    }
    return origSet(k, v);
  };
  await app2.run(`Store.commit([{ type: 'attachments.put', value: { id: 'att_big', name: 'x.pdf', type: 'application/pdf', size: 6000, dataUrl: 'data:application/pdf;base64,' + 'A'.repeat(8000) } }])`);
  await app2.run('syncFallbackFromIDB()');
  const saved = JSON.parse(ls.getItem('fdmanager.fallback.v2'));
  assert.equal(saved.attachmentsOmitted, true);
  assert.equal(saved.attachments.length, 0);
});

test('backup and security regressions: buildBackupCommit parity, safeBase64, fyLabel, PIN inert, APP_VERSION', async () => {
  const app = loadApp();
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(app.run('APP_VERSION'), pkg.version);

  const payload = {
    schema: 3,
    deposits: [sampleDep()],
    settings: { accent: 'teal', brand: { name: 'Legacy Co' } },
    taxRates: { individual: 6, institution: 15, cooperative: 6 },
    aiBench: { short: { min: 4, max: 6 }, mid: { min: 5, max: 7 }, long: { min: 6, max: 9 } },
    interestRuns: [{ id: 'ir_1', period: { from: '2081-01-01', to: '2081-04-01' }, basis: 'actual', rows: [], totals: { gross: 0, tds: 0, net: 0 } }]
  };
  const ops = app.run(`buildBackupCommit(${JSON.stringify(payload)}, ${JSON.stringify(payload.deposits)}, 'replace').ops`);
  const keys = Array.from(ops).filter(o => o.type === 'kv.set').map(o => o.key);
  assert.ok(keys.includes('brand'));
  assert.ok(keys.includes('taxRates'));
  assert.ok(keys.includes('aiBench'));
  assert.ok(keys.includes('interestRuns'));

  assert.equal(app.run(`safeBase64('YWJj')`), 'YWJj');
  assert.equal(app.run(`safeBase64('abc')`), '');
  assert.equal(app.run(`safeBase64('')`), '');
  assert.equal(app.run(`safeDataImageUrl('data:image/svg+xml;base64,PHN2Zz4=')`), '');
  assert.equal(app.run(`safeDataImageUrl('data:image/png;base64,' + 'A'.repeat(3 * 1024 * 1024))`), '');

  assert.equal(app.run(`fyLabel('<img src=x>')`), '');
  assert.equal(app.run(`fyLabel(2081)`), '2081/82');

  const badBm = { short: { min: 10, max: 5 }, mid: { min: 5, max: 7 }, long: { min: 6, max: 8 } };
  const okBm = { short: { min: 4, max: 6 }, mid: { min: 5, max: 7.5 }, long: { min: 6, max: 8.5 } };
  assert.equal(app.run(`sanitizeBenchmark(${JSON.stringify(badBm)})`), null);
  assert.deepEqual(JSON.parse(JSON.stringify(app.run(`sanitizeBenchmark(${JSON.stringify(okBm)})`))), okBm);

  // PIN lock sets inert & guards duplicate calls
  app.run('S.pinEnabled = true; S.pinHash = "deadbeef"; S.pinSalt = "YWJjZA==";');
  app.run('lockApp(true)');
  assert.equal(app.appEl.getAttribute('inert'), '');
  const beforeCount = app.document.body.children.length;
  app.run('lockApp(true)');
  assert.equal(app.document.body.children.length, beforeCount);

  // Missing crypto.subtle throws a clear error
  const noCrypto = loadApp({ crypto: {} });
  assert.throws(() => noCrypto.run('requireSubtleCrypto()'), /Web Crypto|HTTPS|localhost/i);

  // Generated index.html has zero inline event handlers, no unsafe-hashes, no frame-ancestors
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.equal(/unsafe-hashes/.test(html), false);
  assert.equal(/frame-ancestors/.test(html), false);
  assert.equal(/\bon[a-z]+\s*=/i.test(html.replace(/<script>[\s\S]*?<\/script>/, '')), false);
});
