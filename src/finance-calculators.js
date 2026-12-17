/* ===========================================================
   Pure financial calculator engine.

   This module is concatenated BEFORE src/app.js into the single inline
   script by scripts/build.js. It must stay free of DOM, storage, network
   and dynamic-code calls so the same functions can be unit-tested in Node.
   =========================================================== */
const FINANCE_CALC = (() => {
  'use strict';

  const LIMITS = Object.freeze({
    maxAmount: 1e12,
    maxPeriods: 600,
    maxAnnualRate: 50,
    maxYears: 50,
    maxInflation: 30,
    maxStepUp: 50,
    periodsPerYear: Object.freeze([1, 2, 4, 12])
  });
  const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const toPaise = n => Math.round((n + Number.EPSILON) * 100);
  const fromPaise = p => p / 100;
  function assertSafePaise(value) {
    if (!Number.isSafeInteger(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
      throw new Error('Calculated amount exceeds safe precision limit');
    }
    return value;
  }

  function assertNumber(name, value, min, max, integer = false) {
    if (
      typeof value === 'boolean' ||
      value === null ||
      (typeof value !== 'number' && typeof value !== 'string') ||
      (typeof value === 'string' && value.trim() === '')
    ) {
      throw new Error(name + ' is invalid');
    }
    const n = Number(value);
    if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) {
      throw new Error(name + ' is invalid');
    }
    return n;
  }
  function assertEnum(name, value, allowed) {
    const v = String(value == null ? '' : value);
    if (!allowed.includes(v)) throw new Error(name + ' is invalid');
    return allowed.includes(Number(v)) ? Number(v) : v;
  }
  function assertDateKey(value) {
    const s = String(value == null ? '' : value);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('dueDate must be YYYY-MM-DD');
    return s;
  }
  function assertLabel(value, fallback) {
    const s = String(value == null ? '' : value)
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .slice(0, 40)
      .trim();
    return s || fallback;
  }
  function assertPpy(name, value) {
    const n = assertNumber(name, value, 1, 12, true);
    if (!LIMITS.periodsPerYear.includes(n)) throw new Error(name + ' is invalid');
    return n;
  }
  function goalAnnuityFactor(growth, periods, timing) {
    const i = growth - 1;
    if (Math.abs(i) < 1e-12) return periods;
    return ((Math.pow(growth, periods) - 1) / i) * (timing === 'begin' ? growth : 1);
  }
  /** Convert a percent annual rate into a rate for one payment period. */
  function periodRate(annualRate, periodsPerYear, conversion) {
    const r = assertNumber('annualRate', annualRate, 0, LIMITS.maxAnnualRate) / 100;
    const ppy = assertNumber('periodsPerYear', periodsPerYear, 1, 12, true);
    if (!LIMITS.periodsPerYear.includes(ppy)) throw new Error('periodsPerYear is invalid');
    const mode = assertEnum('rateConversion', conversion, ['nominal', 'effective']);
    return mode === 'effective' ? Math.pow(1 + r, 1 / ppy) - 1 : r / ppy;
  }

  /**
   * Level-payment loan amortisation. `dueDates` is produced by the app's
   * calendar adapter; the engine stays calendar-agnostic and deterministic.
   * Balances are kept in integer paisa and the final payment absorbs rounding.
   */
  function emiSchedule(input) {
    const x = input && typeof input === 'object' ? input : {};
    const principal = assertNumber('principal', x.principal, 1, LIMITS.maxAmount);
    const annualRate = assertNumber('annualRate', x.annualRate, 0, LIMITS.maxAnnualRate);
    const periods = assertNumber('periods', x.periods, 1, LIMITS.maxPeriods, true);
    const ppy = assertNumber('periodsPerYear', x.periodsPerYear, 1, 12, true);
    if (!LIMITS.periodsPerYear.includes(ppy)) throw new Error('periodsPerYear is invalid');
    const rateConversion = assertEnum('rateConversion', x.rateConversion, ['nominal', 'effective']);
    const timing = assertEnum('timing', x.timing, ['arrears', 'advance']);
    const calendar = assertEnum('calendar', x.calendar, ['bs', 'ad']);
    const fee = x.fee == null || x.fee === '' ? 0 : assertNumber('fee', x.fee, 0, LIMITS.maxAmount);
    if (!Array.isArray(x.dueDates) || x.dueDates.length !== periods) {
      throw new Error('dueDates must contain one canonical date per period');
    }
    const dueDates = x.dueDates.map(assertDateKey);
    const i = periodRate(annualRate, ppy, rateConversion);
    const ordinary = i === 0
      ? principal / periods
      : principal * i / (1 - Math.pow(1 + i, -periods));
    const regular = timing === 'advance' ? ordinary / (1 + i) : ordinary;
    let balance = assertSafePaise(toPaise(principal));
    let regularPaise = timing === 'advance' && periods === 1
      ? balance
      : Math.max(1, assertSafePaise(toPaise(regular)));
    const rows = [];

    for (let k = 0; k < periods; k++) {
      const opening = balance;
      let interestPaise = 0;
      let paymentPaise = 0;
      let principalPaise = 0;
      if (opening === 0) {
        // Already settled because of rounding on an unusually short schedule.
        paymentPaise = 0;
      } else if (timing === 'advance' && k === 0) {
        // First instalment is paid on the start date; no interest has accrued.
        paymentPaise = k === periods - 1 ? opening : Math.min(regularPaise, opening);
        principalPaise = paymentPaise;
      } else {
        interestPaise = Math.round(opening * i);
        paymentPaise = k === periods - 1 ? opening + interestPaise : regularPaise;
        if (paymentPaise > opening + interestPaise) paymentPaise = opening + interestPaise;
        principalPaise = paymentPaise - interestPaise;
        if (principalPaise < 0) principalPaise = 0;
        if (principalPaise > opening) principalPaise = opening;
      }
      const closing = Math.max(0, opening - principalPaise);
      balance = closing;
      rows.push({
        index: k + 1,
        dueDate: dueDates[k],
        opening: fromPaise(opening),
        interest: fromPaise(interestPaise),
        payment: fromPaise(paymentPaise),
        principal: fromPaise(principalPaise),
        closing: fromPaise(closing)
      });
    }

    const totalInterest = round2(rows.reduce((s, r) => s + r.interest, 0));
    const totalPaid = round2(rows.reduce((s, r) => s + r.payment, 0));
    const totalPrincipal = round2(rows.reduce((s, r) => s + r.principal, 0));
    const effectiveAnnualRate = Math.pow(1 + i, ppy) - 1;
    return {
      summary: {
        principal: round2(principal),
        annualRate: round2(annualRate),
        periods,
        periodsPerYear: ppy,
        regularPayment: fromPaise(regularPaise),
        totalInterest,
        totalPaid,
        totalPrincipal,
        totalCost: round2(totalPaid + fee),
        fee: round2(fee),
        effectiveAnnualRate: round2(effectiveAnnualRate * 100),
        payoffDate: dueDates[dueDates.length - 1],
        finalBalance: fromPaise(balance)
      },
      rows,
      assumptions: {
        calendar,
        rateConversion,
        timing,
        periodsPerYear: ppy,
        firstPayment: timing === 'advance' ? 'start date' : 'end of first period',
        rounding: 'two-decimal rows; final payment adjusted',
        feeExcludedFromApr: true
      }
    };
  }

  /** Recurring deposit / SIP future value with optional annual step-up. */
  function recurringDepositSchedule(input) {
    const x = input && typeof input === 'object' ? input : {};
    const initial = x.initial == null || x.initial === '' ? 0 : assertNumber('initial', x.initial, 0, LIMITS.maxAmount);
    const contribution = assertNumber('contribution', x.contribution, 0, LIMITS.maxAmount);
    const annualRate = assertNumber('annualRate', x.annualRate, 0, LIMITS.maxAnnualRate);
    const periods = assertNumber('periods', x.periods, 1, LIMITS.maxPeriods, true);
    const ppy = assertPpy('periodsPerYear', x.periodsPerYear);
    const cpy = assertPpy('compoundingPerYear', x.compoundingPerYear);
    const rateConversion = assertEnum('rateConversion', x.rateConversion, ['nominal', 'effective']);
    const timing = assertEnum('timing', x.timing, ['end', 'begin']);
    const calendar = assertEnum('calendar', x.calendar, ['bs', 'ad']);
    const stepUpRate = x.stepUpRate == null || x.stepUpRate === '' ? 0 : assertNumber('stepUpRate', x.stepUpRate, 0, LIMITS.maxStepUp);
    const truncatedTailDays = x.truncatedTailDays == null ? 0 : assertNumber('truncatedTailDays', x.truncatedTailDays, 0, 36500, true);
    if (!Array.isArray(x.dueDates) || x.dueDates.length !== periods) {
      throw new Error('dueDates must contain one canonical date per period');
    }
    const dueDates = x.dueDates.map(assertDateKey);
    const explicitMaturityDate = x.maturityDate == null || x.maturityDate === '' ? null : assertDateKey(x.maturityDate);
    const compRate = periodRate(annualRate, cpy, rateConversion);
    const growth = Math.pow(1 + compRate, cpy / ppy);
    const i = growth - 1;
    let balance = assertSafePaise(toPaise(initial));
    let pmt = assertSafePaise(toPaise(contribution));
    const rows = [];
    for (let k = 0; k < periods; k++) {
      const opening = balance;
      const contrib = pmt;
      let interestPaise;
      if (timing === 'begin') {
        const base = assertSafePaise(opening + contrib);
        interestPaise = assertSafePaise(Math.round(base * i));
        balance = assertSafePaise(base + interestPaise);
      } else {
        interestPaise = assertSafePaise(Math.round(opening * i));
        balance = assertSafePaise(opening + interestPaise + contrib);
      }
      rows.push({
        index: k + 1,
        dueDate: dueDates[k],
        opening: fromPaise(opening),
        contribution: fromPaise(contrib),
        interest: fromPaise(interestPaise),
        closing: fromPaise(balance)
      });
      if (k + 1 < periods && (k + 1) % ppy === 0 && stepUpRate > 0) {
        pmt = assertSafePaise(Math.round(pmt * (1 + stepUpRate / 100)));
      }
    }
    const totalContributions = round2(initial + rows.reduce((sum, r) => sum + r.contribution, 0));
    const totalInterest = round2(rows.reduce((sum, r) => sum + r.interest, 0));
    const maturityValue = fromPaise(balance);
    const effectiveAnnualYield = Math.pow(growth, ppy) - 1;
    let closedFormMaturity = null;
    if (stepUpRate === 0) {
      if (Math.abs(i) < 1e-12) closedFormMaturity = initial + contribution * periods;
      else {
        const annuity = goalAnnuityFactor(growth, periods, timing);
        closedFormMaturity = initial * Math.pow(growth, periods) + contribution * annuity;
      }
    }
    return {
      summary: {
        initial: round2(initial),
        contribution: round2(contribution),
        annualRate: round2(annualRate),
        periods,
        periodsPerYear: ppy,
        compoundingPerYear: cpy,
        totalContributions,
        totalInterest,
        maturityValue,
        effectiveAnnualYield: round2(effectiveAnnualYield * 100),
        maturityDate: explicitMaturityDate || dueDates[dueDates.length - 1],
        truncatedTailDays
      },
      rows,
      assumptions: {
        calendar,
        rateConversion,
        timing,
        periodsPerYear: ppy,
        compoundingPerYear: cpy,
        stepUpRate: round2(stepUpRate),
        truncatedTailDays,
        rounding: 'two-decimal rows; whole periods only',
        mode: x.mode === 'dates' ? 'dates' : 'periods'
      },
      closedFormMaturity: closedFormMaturity == null ? null : round2(closedFormMaturity)
    };
  }

  function goalFactors(input) {
    const x = input && typeof input === 'object' ? input : {};
    const annualRate = assertNumber('annualRate', x.annualRate, 0, LIMITS.maxAnnualRate);
    const inflationRate = x.inflationRate == null || x.inflationRate === '' ? 0 : assertNumber('inflationRate', x.inflationRate, 0, LIMITS.maxInflation);
    const years = assertNumber('years', x.years, 1, LIMITS.maxYears, true);
    const ppy = assertPpy('periodsPerYear', x.periodsPerYear);
    const rateConversion = assertEnum('rateConversion', x.rateConversion, ['nominal', 'effective']);
    const timing = assertEnum('timing', x.timing, ['end', 'begin']);
    const calendar = assertEnum('calendar', x.calendar, ['bs', 'ad']);
    const j = periodRate(annualRate, ppy, rateConversion);
    const growth = 1 + j;
    const periods = years * ppy;
    return {
      annualRate, inflationRate, years, ppy, rateConversion, timing, calendar,
      j, growth, periods,
      annuityFactor: goalAnnuityFactor(growth, periods, timing),
      effectiveAnnualRate: Math.pow(growth, ppy) - 1
    };
  }

  /** Goal planner projection with an annual, inflation-adjusted view. */
  function goalProjection(input) {
    const x = input && typeof input === 'object' ? input : {};
    const f = goalFactors(x);
    const presentValue = x.presentValue == null || x.presentValue === '' ? 0 : assertNumber('presentValue', x.presentValue, 0, LIMITS.maxAmount);
    const contribution = x.contribution == null || x.contribution === '' ? 0 : assertNumber('contribution', x.contribution, 0, LIMITS.maxAmount);
    const targetValue = x.targetValue == null || x.targetValue === '' ? 0 : assertNumber('targetValue', x.targetValue, 0, LIMITS.maxAmount);
    const rawLabels = Array.isArray(x.yearLabels) ? x.yearLabels.slice(0, f.years) : [];
    const yearLabels = rawLabels.map((v, idx) => assertLabel(v, 'Year ' + (idx + 1)));
    while (yearLabels.length < f.years) yearLabels.push('Year ' + (yearLabels.length + 1));
    let balance = assertSafePaise(toPaise(presentValue));
    const contribPaise = assertSafePaise(toPaise(contribution));
    const rows = [];
    for (let y = 1; y <= f.years; y++) {
      const opening = balance;
      let yearContrib = 0, yearInterest = 0;
      for (let k = 0; k < f.ppy; k++) {
        let interestPaise;
        if (f.timing === 'begin') {
          const base = assertSafePaise(balance + contribPaise);
          interestPaise = assertSafePaise(Math.round(base * f.j));
          balance = assertSafePaise(base + interestPaise);
        } else {
          interestPaise = assertSafePaise(Math.round(balance * f.j));
          balance = assertSafePaise(balance + interestPaise + contribPaise);
        }
        yearContrib = assertSafePaise(yearContrib + contribPaise);
        yearInterest = assertSafePaise(yearInterest + interestPaise);
      }
      const inflationFactor = Math.pow(1 + f.inflationRate / 100, y);
      rows.push({
        year: y,
        label: yearLabels[y - 1],
        opening: fromPaise(opening),
        contributions: fromPaise(yearContrib),
        interest: fromPaise(yearInterest),
        closing: fromPaise(balance),
        realClosing: round2(fromPaise(balance) / inflationFactor)
      });
    }
    const nominalFutureValue = fromPaise(balance);
    const inflationFactor = Math.pow(1 + f.inflationRate / 100, f.years);
    const realFutureValue = round2(nominalFutureValue / inflationFactor);
    const realReturn = (1 + f.effectiveAnnualRate) / (1 + f.inflationRate / 100) - 1;
    return {
      summary: {
        presentValue: round2(presentValue),
        contribution: round2(contribution),
        annualRate: round2(f.annualRate),
        inflationRate: round2(f.inflationRate),
        years: f.years,
        periodsPerYear: f.ppy,
        targetValue: round2(targetValue),
        nominalFutureValue,
        realFutureValue,
        effectiveAnnualRate: round2(f.effectiveAnnualRate * 100),
        realReturn: round2(realReturn * 100),
        gap: round2(nominalFutureValue - targetValue)
      },
      rows,
      assumptions: {
        calendar: f.calendar,
        rateConversion: f.rateConversion,
        timing: f.timing,
        periodsPerYear: f.ppy,
        rounding: 'two-decimal annual rows',
        grossEstimate: true
      },
      factors: {
        growth: f.growth,
        periods: f.periods,
        annuityFactor: f.annuityFactor
      }
    };
  }
  function solveFutureValue(input) { return round2(goalProjection(input).summary.nominalFutureValue); }
  function solvePresentValue(input) {
    const x = input && typeof input === 'object' ? input : {};
    const f = goalFactors(x);
    const targetValue = assertNumber('targetValue', x.targetValue, 0, LIMITS.maxAmount);
    const contribution = x.contribution == null || x.contribution === '' ? 0 : assertNumber('contribution', x.contribution, 0, LIMITS.maxAmount);
    const pv = (targetValue - contribution * f.annuityFactor) / Math.pow(f.growth, f.periods);
    return round2(Math.max(0, pv));
  }
  function solveRequiredContribution(input) {
    const x = input && typeof input === 'object' ? input : {};
    const f = goalFactors(x);
    const targetValue = assertNumber('targetValue', x.targetValue, 0, LIMITS.maxAmount);
    const presentValue = x.presentValue == null || x.presentValue === '' ? 0 : assertNumber('presentValue', x.presentValue, 0, LIMITS.maxAmount);
    const pmt = (targetValue - presentValue * Math.pow(f.growth, f.periods)) / f.annuityFactor;
    return round2(Math.max(0, pmt));
  }
  function solveCagr({ presentValue, futureValue, years }) {
    const pv = assertNumber('presentValue', presentValue, 0.01, LIMITS.maxAmount);
    const fv = assertNumber('futureValue', futureValue, 0, LIMITS.maxAmount);
    const n = assertNumber('years', years, 1, LIMITS.maxYears, true);
    return round2((Math.pow(fv / pv, 1 / n) - 1) * 100);
  }

  return Object.freeze({
    LIMITS, periodRate, goalAnnuityFactor, emiSchedule,
    recurringDepositSchedule, goalProjection, solveFutureValue,
    solvePresentValue, solveRequiredContribution, solveCagr
  });
})();

if (typeof module !== 'undefined' && module.exports) module.exports = FINANCE_CALC;
