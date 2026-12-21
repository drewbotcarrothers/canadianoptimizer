import assert from 'node:assert/strict';
import {
  ALL_HOURLY_SCENARIO_SUMMARIES,
  calculateHourlyWage2027,
} from '../src/lib/hourly-wage-2027';
import {
  calculateOasClawback,
  calculatePayrollSchedule2027,
  OAS_CLAWBACK_THRESHOLDS,
} from '../src/lib/cpp-ei-oas-2027';

// 1. Hourly wage checks
assert.equal(ALL_HOURLY_SCENARIO_SUMMARIES.length, 20);

const on35 = calculateHourlyWage2027({
  hourlyRate: 35,
  hoursPerWeek: 40,
  weeksPerYear: 52,
  provinceCode: 'ON',
});
assert.equal(on35.annualGross, 72_800);
assert.ok(on35.annualNet > 50_000 && on35.annualNet < 60_000);
assert.ok(on35.effectiveHourlyNet < 35 && on35.effectiveHourlyNet > 24);

const on35WithOt = calculateHourlyWage2027({
  hourlyRate: 35,
  hoursPerWeek: 40,
  weeksPerYear: 52,
  overtimeHoursPerWeek: 5,
  provinceCode: 'ON',
});
assert.equal(on35WithOt.annualGross, 72_800 + 35 * 1.5 * 5 * 52);
assert.ok(on35WithOt.annualNet > on35.annualNet);

// 2. OAS clawback checks
assert.equal(OAS_CLAWBACK_THRESHOLDS[2025], 93_454);
assert.equal(OAS_CLAWBACK_THRESHOLDS[2026], 95_323);
assert.equal(OAS_CLAWBACK_THRESHOLDS[2027], 97_801);

const belowThreshold = calculateOasClawback({
  incomeYear: 2027,
  netWorldIncome: 90_000,
  annualOasReceived: 9_186.6,
});
assert.equal(belowThreshold.annualClawback, 0);
assert.equal(belowThreshold.netOasKept, 9_186.6);

const aboveThreshold = calculateOasClawback({
  incomeYear: 2027,
  netWorldIncome: 117_801,
  annualOasReceived: 9_186.6,
});
assert.equal(aboveThreshold.excessIncome, 20_000);
assert.equal(aboveThreshold.annualClawback, 3_000);

// 3. Payroll max-out schedule check
const sched = calculatePayrollSchedule2027(120_000, 'ON');
assert.ok(sched.cppMaxPaycheque !== null && sched.cppMaxPaycheque < 26);
assert.ok(sched.eiMaxPaycheque !== null && sched.eiMaxPaycheque < 26);

console.log('Hourly wage and CPP/EI/OAS clawback checks passed.');
