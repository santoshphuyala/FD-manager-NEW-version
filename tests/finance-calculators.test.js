'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const FINANCE_CALC = require('../src/finance-calculators.js');
const { loadApp } = require('./helpers/load-app.js');

const dates = (n, startMonth = 1) => Array.from({ length: n }, (_, k) => {
  const m = ((startMonth - 1 + k) % 12) + 1;
  const y = 2026 + Math.floor((startMonth - 1 + k) / 12);
  return `${y}-${String(m).padStart(2, '0')}-01`;
});

test('EMI ordinary annuity matches the closed-form payment and closes the balance', () => {
  const principal = 100000, annualRate = 12, periods = 12, ppy = 12;
  const i = annualRate / 100 / ppy;
  const expected = principal * i / (1 - Math.pow(1 + i, -periods));
  const result = FINANCE_CALC.emiSchedule({
    principal, annualRate, periods, periodsPerYear: ppy,
    rateConversion: 'nominal', timing: 'arrears', calendar: 'ad',
    startDate: '2026-01-01', fee: 0, dueDates: dates(periods, 2)
  });
  assert.ok(Math.abs(result.summary.regularPayment - expected) < 0.01);
  assert.equal(result.rows.length, periods);
  assert.equal(result.summary.finalBalance, 0);
  assert.ok(Math.abs(result.summary.totalPrincipal - principal) < 0.02);
  assert.ok(Math.abs(result.summary.totalPaid - (result.summary.totalPrincipal + result.summary.totalInterest)) < 0.02);
  assert.equal(result.summary.payoffDate, dates(periods, 2)[periods - 1]);
});

test('EMI zero-interest branch splits principal evenly', () => {
  const result = FINANCE_CALC.emiSchedule({
    principal: 120000, annualRate: 0, periods: 12, periodsPerYear: 12,
    rateConversion: 'nominal', timing: 'arrears', calendar: 'bs',
    startDate: '2082-01-01', fee: 0, dueDates: dates(12)
  });
  assert.equal(result.summary.regularPayment, 10000);
  assert.equal(result.summary.totalInterest, 0);
  assert.equal(result.summary.finalBalance, 0);
  assert.equal(result.rows[0].interest, 0);
});

test('EMI advance timing pays the first instalment on the start date and closes the balance', () => {
  const principal = 100000, annualRate = 12, periods = 12, ppy = 12;
  const i = annualRate / 100 / ppy;
  const ordinary = principal * i / (1 - Math.pow(1 + i, -periods));
  const due = dates(periods, 1);
  const result = FINANCE_CALC.emiSchedule({
    principal, annualRate, periods, periodsPerYear: ppy,
    rateConversion: 'nominal', timing: 'advance', calendar: 'ad',
    startDate: due[0], fee: 0, dueDates: due
  });
  assert.ok(Math.abs(result.summary.regularPayment - ordinary / (1 + i)) < 0.01);
  assert.equal(result.rows[0].dueDate, due[0]);
  assert.equal(result.rows[0].interest, 0);
  assert.equal(result.summary.finalBalance, 0);
  assert.equal(result.summary.payoffDate, due[periods - 1]);
  assert.ok(result.summary.totalPaid < ordinary * periods);
});

test('effective periodic rate conversion differs from nominal and is reported', () => {
  const nominal = FINANCE_CALC.periodRate(12, 12, 'nominal');
  const effective = FINANCE_CALC.periodRate(12, 12, 'effective');
  assert.equal(nominal, 0.01);
  assert.ok(effective > 0 && effective < nominal);
  const base = {
    principal: 100000, annualRate: 12, periods: 12, periodsPerYear: 12,
    timing: 'arrears', calendar: 'ad', startDate: '2026-01-01', fee: 0,
    dueDates: dates(12)
  };
  const n = FINANCE_CALC.emiSchedule({ ...base, rateConversion: 'nominal' });
  const e = FINANCE_CALC.emiSchedule({ ...base, rateConversion: 'effective' });
  assert.ok(n.summary.effectiveAnnualRate > 12);
  assert.ok(Math.abs(e.summary.effectiveAnnualRate - 12) < 0.01);
  assert.ok(e.summary.totalInterest < n.summary.totalInterest);
});

test('EMI rejects invalid or excessive inputs', () => {
  const base = {
    principal: 100000, annualRate: 10, periods: 12, periodsPerYear: 12,
    rateConversion: 'nominal', timing: 'arrears', calendar: 'ad',
    startDate: '2026-01-01', fee: 0, dueDates: dates(12)
  };
  assert.throws(() => FINANCE_CALC.emiSchedule({ ...base, principal: 0 }), /invalid/);
  assert.throws(() => FINANCE_CALC.emiSchedule({ ...base, annualRate: 51 }), /invalid/);
  assert.throws(() => FINANCE_CALC.emiSchedule({ ...base, periods: 601 }), /invalid/);
  assert.throws(() => FINANCE_CALC.emiSchedule({ ...base, dueDates: dates(11) }), /dueDates/);
  assert.throws(() => FINANCE_CALC.emiSchedule({ ...base, dueDates: ['2026-1-01', ...dates(11)] }), /dueDate/);
});

test('generated app exposes four ready calculators and all finance engines', () => {
  const app = loadApp();
  assert.equal(app.run('typeof renderFdInterestCalculator'), 'function');
  assert.equal(app.run('typeof renderEmiCalculator'), 'function');
  assert.equal(app.run('typeof renderSipCalculator'), 'function');
  assert.equal(app.run('typeof renderGoalCalculator'), 'function');
  assert.equal(app.run('CALCULATOR_DEFS.length'), 4);
  assert.equal(app.run('CALCULATOR_DEFS.every(d => d.status === "ready")'), true);
  assert.equal(app.run('CALCULATOR_DEFS.map(d => d.id).join(",")'), 'fdInterest,emi,sip,goal');
  assert.equal(app.run('typeof FINANCE_CALC.emiSchedule'), 'function');
  assert.equal(app.run('typeof FINANCE_CALC.recurringDepositSchedule'), 'function');
  assert.equal(app.run('typeof FINANCE_CALC.goalProjection'), 'function');
});

test('RD/SIP level contributions match the closed-form formula for end and begin timing', () => {
  const base = {
    initial: 0, contribution: 1000, annualRate: 12, periods: 12,
    periodsPerYear: 12, compoundingPerYear: 12, rateConversion: 'nominal',
    calendar: 'ad', stepUpRate: 0, dueDates: dates(12, 2)
  };
  const end = FINANCE_CALC.recurringDepositSchedule({ ...base, timing: 'end' });
  const begin = FINANCE_CALC.recurringDepositSchedule({ ...base, timing: 'begin' });
  assert.equal(end.rows.length, 12);
  assert.ok(Math.abs(end.summary.maturityValue - end.closedFormMaturity) < 0.02);
  assert.ok(Math.abs(begin.summary.maturityValue - begin.closedFormMaturity) < 0.02);
  assert.ok(begin.summary.maturityValue > end.summary.maturityValue);
  assert.ok(end.summary.totalInterest > 0);
  assert.ok(Math.abs(end.summary.totalContributions + end.summary.totalInterest - end.summary.maturityValue) < 0.02);
});

test('RD/SIP zero-rate branch and annual step-up are deterministic', () => {
  const base = {
    initial: 0, contribution: 1000, annualRate: 12, periods: 24,
    periodsPerYear: 12, compoundingPerYear: 12, rateConversion: 'nominal',
    timing: 'end', calendar: 'ad', dueDates: dates(24)
  };
  const zero = FINANCE_CALC.recurringDepositSchedule({ ...base, annualRate: 0, stepUpRate: 0 });
  assert.equal(zero.summary.maturityValue, 24000);
  assert.equal(zero.closedFormMaturity, 24000);
  assert.equal(zero.summary.totalInterest, 0);
  const level = FINANCE_CALC.recurringDepositSchedule({ ...base, stepUpRate: 0 });
  const stepped = FINANCE_CALC.recurringDepositSchedule({ ...base, stepUpRate: 10 });
  assert.equal(stepped.closedFormMaturity, null);
  assert.ok(stepped.rows[12].contribution > stepped.rows[0].contribution);
  assert.ok(stepped.summary.maturityValue > level.summary.maturityValue);
});

test('RD/SIP rejects invalid or excessive inputs', () => {
  const base = {
    initial: 0, contribution: 1000, annualRate: 12, periods: 12,
    periodsPerYear: 12, compoundingPerYear: 12, rateConversion: 'nominal',
    timing: 'end', calendar: 'ad', stepUpRate: 0, dueDates: dates(12)
  };
  assert.throws(() => FINANCE_CALC.recurringDepositSchedule({ ...base, contribution: -1 }), /invalid/);
  assert.throws(() => FINANCE_CALC.recurringDepositSchedule({ ...base, periods: 601 }), /invalid/);
  assert.throws(() => FINANCE_CALC.recurringDepositSchedule({ ...base, dueDates: dates(11) }), /dueDates/);
  assert.throws(() => FINANCE_CALC.recurringDepositSchedule({ ...base, timing: 'middle' }), /invalid/);
});

test('goal projection inverts PV, FV, CAGR and required contribution', () => {
  const input = {
    presentValue: 100000, contribution: 5000, annualRate: 8, inflationRate: 5,
    years: 10, periodsPerYear: 12, rateConversion: 'nominal', timing: 'end',
    calendar: 'ad', targetValue: 1000000,
    yearLabels: Array.from({ length: 10 }, (_, i) => 'Y' + (i + 1))
  };
  const projection = FINANCE_CALC.goalProjection(input);
  assert.equal(projection.rows.length, 10);
  assert.equal(projection.rows[0].label, 'Y1');
  const fv = FINANCE_CALC.solveFutureValue(input);
  assert.ok(Math.abs(fv - projection.summary.nominalFutureValue) < 0.02);
  const pv = FINANCE_CALC.solvePresentValue({ ...input, targetValue: fv });
  assert.ok(Math.abs(pv - input.presentValue) < 0.05);
  const pmt = FINANCE_CALC.solveRequiredContribution({ ...input, targetValue: fv });
  assert.ok(Math.abs(pmt - input.contribution) < 0.05);
  const cagr = FINANCE_CALC.solveCagr({ presentValue: input.presentValue, futureValue: fv, years: input.years });
  const exactCagr = (Math.pow(fv / input.presentValue, 1 / input.years) - 1) * 100;
  assert.ok(Math.abs(cagr - exactCagr) < 0.01);
  const replay = FINANCE_CALC.goalProjection({ ...input, contribution: 0, annualRate: exactCagr, rateConversion: 'effective', inflationRate: 0 });
  assert.ok(Math.abs(replay.summary.nominalFutureValue - fv) < 1);
});

test('goal planner shows inflation-adjusted value and guards zero-rate/invalid CAGR', () => {
  const input = {
    presentValue: 100000, contribution: 0, annualRate: 10, inflationRate: 6,
    years: 10, periodsPerYear: 12, rateConversion: 'nominal', timing: 'end',
    calendar: 'bs', targetValue: 0
  };
  const p = FINANCE_CALC.goalProjection(input);
  assert.ok(p.summary.realFutureValue < p.summary.nominalFutureValue);
  assert.ok(p.summary.realReturn < p.summary.effectiveAnnualRate);
  assert.equal(FINANCE_CALC.goalAnnuityFactor(1, 12, 'end'), 12);
  const zero = FINANCE_CALC.goalProjection({
    ...input, presentValue: 0, contribution: 1000, annualRate: 0,
    inflationRate: 0, years: 2
  });
  assert.equal(zero.summary.nominalFutureValue, 24000);
  assert.throws(() => FINANCE_CALC.solveCagr({ presentValue: 0, futureValue: 100, years: 5 }), /invalid/);
});
