'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/load-app.js');

const app = loadApp();
const { run } = app;

test('BS calendar and money helpers load correctly', () => {
  assert.equal(run('bsToAd(2081, 1, 1).toISOString().slice(0, 10)'), '2024-04-13');
  assert.match(run('todayBs() && bsKey(todayBs().y, todayBs().m, todayBs().d)'), /^2\d{3}-\d{2}-\d{2}$/);
  assert.equal(run('amountInWords(1)'), 'One rupee only');
});

test('depositMath accepts object and canonical string reference dates', () => {
  const result = run(`(() => {
    const dep = normalizeDep({
      holder: 'Test', bank: 'Bank', principal: 1000000, rate: 10,
      startDate: '2081-01-01', maturityDate: '2082-01-01',
      payout: 'onMaturity', compounding: 'quarterly'
    });
    const ref = { y: 2081, m: 7, d: 1 };
    const a = depositMath(dep, ref).accrued;
    const b = depositMath(dep, '2081-07-01').accrued;
    return { a, b };
  })()`);
  assert.ok(result.a > 0);
  assert.equal(result.a, result.b);
  assert.throws(() => run(`depositMath(normalizeDep({principal:1000,rate:10,startDate:'2081-01-01',maturityDate:'2082-01-01'}), '9999-99-99')`), /canonical BS date key|Invalid|ref must/i);
});

test('cumulative expected installment equals depositMath total interest', () => {
  const result = run(`(() => {
    const dep = normalizeDep({
      holder: 'Cumulative', bank: 'Bank', principal: 1000000, rate: 10,
      startDate: '2081-01-01', maturityDate: '2082-01-01',
      payout: 'onMaturity', compounding: 'quarterly'
    });
    const rows = expectedInstallments(dep);
    const m = parseBsKey(dep.maturityDate);
    return { installment: rows[0].gross, math: depositMath(dep, m).totalInterest, count: rows.length };
  })()`);
  assert.equal(result.count, 1);
  assert.ok(Math.abs(result.installment - result.math) < 0.000001);
});

test('accrueBetween segments add up to the compounded total', () => {
  const result = run(`(() => {
    const dep = normalizeDep({
      holder: 'Segments', bank: 'Bank', principal: 1000000, rate: 10,
      startDate: '2081-01-01', maturityDate: '2082-01-01',
      payout: 'onMaturity', compounding: 'quarterly'
    });
    const s = parseBsKey(dep.startDate), m = parseBsKey(dep.maturityDate);
    let cur = s, total = 0, segments = 0;
    while (diffDaysBs(cur, m) > 0) {
      const step = Math.min(30, diffDaysBs(cur, m));
      const next = addDaysBs(cur, step);
      total += accrueBetween(dep, cur, next).gross;
      cur = next; segments++;
    }
    return { total, math: depositMath(dep, m).totalInterest, segments };
  })()`);
  assert.ok(result.segments > 1);
  assert.ok(Math.abs(result.total - result.math) < 0.000001);
});

test('tax and reconciliation constants are consistent', () => {
  assert.deepEqual(JSON.parse(run('JSON.stringify(taxRates())')), { individual: 6, organization: 15 });
  assert.equal(run('taxRateFor("individual")'), 6);
  assert.equal(run('taxRateFor("organization")'), 15);
  assert.equal(run('RECON_TOL'), 30);
  assert.equal(run('TAX_DEFAULTS.individual'), 6);
});

test('normalizeDep rejects invalid financial and date values', () => {
  const bad = [
    { principal: -100 },
    { rate: 1e9 },
    { startDate: '9999-99-99' },
    { tdsRate: -50 },
    { durationValue: 0 }
  ];
  for (const patch of bad) {
    const rejected = run(`(() => {
      try { normalizeDep(Object.assign({principal:1000,rate:10,startDate:'2081-01-01',maturityDate:'2082-01-01'}, ${JSON.stringify(patch)})); return false; }
      catch (e) { return true; }
    })()`);
    assert.equal(rejected, true, `expected rejection for ${JSON.stringify(patch)}`);
  }
  assert.throws(
    () => run(`normalizeDep({principal:1000,rate:10,startDate:'not-a-date',maturityDate:'2082-01-01'})`),
    /Invalid BS start date/
  );
  const safe = run(`normalizeDep({principal:1000,rate:10,maturityDate:'2082-01-01',holder:'A'})`);
  assert.match(safe.startDate, /^2\d{3}-\d{2}-\d{2}$/);
});

test('native backup detection accepts the legacy bare-array form', () => {
  assert.equal(run(`isNativeBackup([{startDate:'2081-01-01',maturityDate:'2082-01-01'}])`), true);
  assert.equal(run(`isNativeBackup({deposits:[{startDate:'2081-01-01',maturityDate:'2082-01-01'}]})`), true);
  assert.equal(run(`isNativeBackup({profiles:[]})`), false);
});
