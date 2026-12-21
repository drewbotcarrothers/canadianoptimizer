'use client';

import { useMemo, useState } from 'react';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { CPP_2027, EI_2027, PROVINCES_2027, QPP_2027 } from '@/lib/income-tax-2027';
import {
  calculateOasClawback,
  calculatePayrollSchedule2027,
  OAS_CLAWBACK_THRESHOLDS,
  OAS_MAX_MONTHLY_65_74_Q1_2027,
  OAS_MAX_MONTHLY_75_PLUS_Q1_2027,
  type OasIncomeYear,
} from '@/lib/cpp-ei-oas-2027';

export default function CppEiOasCalculator() {
  // Tab 1: 2027 CPP / EI Payroll Max-Out
  const [province, setProvince] = useState<ProvinceCode>('ON');
  const [rawSalary, setRawSalary] = useState('100000');

  // Tab 2: OAS Clawback
  const [oasYear, setOasYear] = useState<OasIncomeYear>(2027);
  const [rawNetIncome, setRawNetIncome] = useState('110000');
  const [ageGroup, setAgeGroup] = useState<'65-74' | '75+'>('65-74');
  const [rawAnnualOas, setRawAnnualOas] = useState(
    String(Math.round(OAS_MAX_MONTHLY_65_74_Q1_2027 * 12))
  );

  const salary = Number(rawSalary.replace(/[$,\s]/g, ''));
  const validSalary = Number.isFinite(salary) && salary >= 0 && salary <= 10_000_000;

  const payrollSummary = useMemo(
    () => (validSalary ? calculatePayrollSchedule2027(salary, province) : null),
    [validSalary, salary, province]
  );

  const netIncome = Number(rawNetIncome.replace(/[$,\s]/g, ''));
  const annualOas = Number(rawAnnualOas.replace(/[$,\s]/g, ''));
  const validOas =
    Number.isFinite(netIncome) &&
    netIncome >= 0 &&
    netIncome <= 10_000_000 &&
    Number.isFinite(annualOas) &&
    annualOas >= 0 &&
    annualOas <= 50_000;

  const oasResult = useMemo(
    () =>
      validOas
        ? calculateOasClawback({
            incomeYear: oasYear,
            netWorldIncome: netIncome,
            annualOasReceived: annualOas,
          })
        : null,
    [validOas, oasYear, netIncome, annualOas]
  );

  function handleAgeGroupChange(group: '65-74' | '75+') {
    setAgeGroup(group);
    const defaultMonthly =
      group === '65-74' ? OAS_MAX_MONTHLY_65_74_Q1_2027 : OAS_MAX_MONTHLY_75_PLUS_Q1_2027;
    setRawAnnualOas(String(Math.round(defaultMonthly * 12)));
  }

  const isQc = province === 'QC';

  return (
    <div className="space-y-10 my-8">
      {/* Section 1: 2027 CPP/QPP & EI Calculator */}
      <section
        aria-label="2027 CPP, CPP2, and EI Payroll Calculator"
        className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-charcoal mb-1">
          1. 2027 {isQc ? 'QPP, QPP2, EI & QPIP' : 'CPP, CPP2 & EI'} Max-Out Calculator
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-5">
          Uses 2027 CRA T4127 limits: YMPE ${CPP_2027.ympe.toLocaleString('en-CA')}, YAMPE $
          {CPP_2027.yampe.toLocaleString('en-CA')}, EI max insurable $
          {EI_2027.maxInsurableEarnings.toLocaleString('en-CA')}.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div>
            <label htmlFor="payroll-province" className="block text-sm font-semibold text-charcoal mb-1.5">
              Province / Territory
            </label>
            <select
              id="payroll-province"
              value={province}
              onChange={(e) => setProvince(e.target.value as ProvinceCode)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
            >
              {PROVINCES_2027.map((prov) => (
                <option key={prov.code} value={prov.code}>
                  {prov.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="payroll-salary" className="block text-sm font-semibold text-charcoal mb-1.5">
              Annual Employment Income (CAD)
            </label>
            <input
              id="payroll-salary"
              type="number"
              min={0}
              max={10000000}
              step={1000}
              value={rawSalary}
              onChange={(e) => setRawSalary(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[60_000, 76_700, 87_400, 100_000, 130_000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRawSalary(String(preset))}
                  className="rounded-md border border-gray-200 bg-light-slate px-2 py-0.5 text-xs text-gray-700 hover:border-canadian-red hover:text-canadian-red"
                >
                  ${preset.toLocaleString('en-CA')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {payrollSummary ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Total 2027 Payroll Deductions
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-canadian-red mt-1">
                  {formatCad(payrollSummary.payroll.totalPayroll)}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {isQc ? 'QPP + QPP2 + EI + QPIP' : 'CPP + CPP2 + EI'}
                </p>
              </div>

              <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {isQc ? 'QPP' : 'CPP'} Max-Out Paycheque
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                  {payrollSummary.cppMaxPaycheque
                    ? `Pay #${payrollSummary.cppMaxPaycheque} of 26`
                    : 'Full Year'}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Base + Tier 1 max: {formatCad(isQc ? QPP_2027.maxTier1 : CPP_2027.maxTier1)}
                </p>
              </div>

              <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  EI Max-Out Paycheque
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                  {payrollSummary.eiMaxPaycheque
                    ? `Pay #${payrollSummary.eiMaxPaycheque} of 26`
                    : 'Full Year'}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  2027 EI max: {formatCad(isQc ? EI_2027.maxQc : EI_2027.maxNonQc)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs sm:text-sm">
              <div>
                <span className="block text-gray-500">{isQc ? 'QPP Tier 1' : 'CPP Tier 1'}</span>
                <strong className="text-charcoal">
                  {formatCad(payrollSummary.payroll.cppBase + payrollSummary.payroll.cppEnhanced)}
                </strong>
              </div>
              <div>
                <span className="block text-gray-500">{isQc ? 'QPP2 Tier 2' : 'CPP2 Tier 2'}</span>
                <strong className="text-charcoal">{formatCad(payrollSummary.payroll.cpp2)}</strong>
              </div>
              <div>
                <span className="block text-gray-500">EI Premiums</span>
                <strong className="text-charcoal">{formatCad(payrollSummary.payroll.ei)}</strong>
              </div>
              <div>
                <span className="block text-gray-500">{isQc ? 'QPIP' : 'Tax Deduction Credit'}</span>
                <strong className="text-charcoal">
                  {formatCad(
                    isQc
                      ? payrollSummary.payroll.qpip
                      : payrollSummary.payroll.taxableIncomeDeduction
                  )}
                </strong>
              </div>
            </div>
          </>
        ) : null}
      </section>

      {/* Section 2: 2027 OAS Clawback Calculator */}
      <section
        aria-label="2027 OAS Recovery Tax Clawback Calculator"
        className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-charcoal">
              2. 2027 OAS Recovery Tax (Clawback) Calculator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              15% recovery tax on individual net world income above the CRA threshold ($
              {OAS_CLAWBACK_THRESHOLDS[oasYear].toLocaleString('en-CA')} for {oasYear}).
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-gray-200 bg-light-slate p-1">
            {([2025, 2026, 2027] as const).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setOasYear(y)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  oasYear === y ? 'bg-charcoal text-white' : 'text-gray-700 hover:text-charcoal'
                }`}
              >
                {y} Income
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label htmlFor="oas-income" className="block text-sm font-semibold text-charcoal mb-1.5">
              Net World Income (Line 23400)
            </label>
            <input
              id="oas-income"
              type="number"
              min={0}
              max={10000000}
              step={1000}
              value={rawNetIncome}
              onChange={(e) => setRawNetIncome(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-charcoal mb-1.5">Age Group</span>
            <div className="grid grid-cols-2 gap-2">
              {(['65-74', '75+'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleAgeGroupChange(g)}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                    ageGroup === g
                      ? 'border-canadian-red bg-red-50 text-canadian-red'
                      : 'border-gray-300 bg-white text-charcoal hover:border-canadian-red'
                  }`}
                >
                  Age {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="oas-annual" className="block text-sm font-semibold text-charcoal mb-1.5">
              Annual OAS Received (CAD)
            </label>
            <input
              id="oas-annual"
              type="number"
              min={0}
              max={50000}
              step={100}
              value={rawAnnualOas}
              onChange={(e) => setRawAnnualOas(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
            />
          </div>
        </div>

        {oasResult ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Annual OAS Clawback
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-canadian-red mt-1">
                {formatCad(oasResult.annualClawback)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {formatCad(oasResult.monthlyClawback)}/month ({formatPercent(oasResult.percentClawedBack)} of OAS)
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Net OAS Kept
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                {formatCad(oasResult.netOasKept)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {formatCad(oasResult.netOasKept / 12)}/month before income tax
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Full Clawback Point
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                ${Math.round(oasResult.fullClawbackIncome).toLocaleString('en-CA')}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Threshold: ${oasResult.threshold.toLocaleString('en-CA')}
              </p>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
