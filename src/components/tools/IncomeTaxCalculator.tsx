'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  calculateIncomeTax as calculateIncomeTax2026,
  FEDERAL_BRACKETS as FEDERAL_BRACKETS_2026,
  formatCad,
  formatPercent,
  PROVINCES as PROVINCES_2026,
  type ProvinceCode,
} from '@/lib/income-tax-2026';
import {
  calculateIncomeTax2027,
  FEDERAL_BRACKETS_2027_UPPER,
  PROVINCES_2027,
  PROVINCE_SLUGS,
} from '@/lib/income-tax-2027';
import { RRSP_DOLLAR_LIMIT_2027 } from '@/data/registered-account-limits';

function formatWhole(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function bracketLabel(upTo: number, previous: number): string {
  if (!Number.isFinite(upTo)) return `Over $${formatWhole(previous)}`;
  if (previous === 0) return `$0 to $${formatWhole(upTo)}`;
  return `Over $${formatWhole(previous)} to $${formatWhole(upTo)}`;
}

const VALID_PROVINCES = new Set<string>(PROVINCES_2027.map((item) => item.code));

export type IncomeTaxCalculatorProps = {
  defaultProvince?: ProvinceCode;
  defaultIncome?: number;
  defaultRrsp?: number;
  defaultYear?: 2027 | 2026;
  defaultIncludePayroll?: boolean;
  heading?: string;
  hideProvincePageLink?: boolean;
};

export default function IncomeTaxCalculator({
  defaultProvince = 'ON',
  defaultIncome = 80_000,
  defaultRrsp = 0,
  defaultYear = 2027,
  defaultIncludePayroll = true,
  heading,
  hideProvincePageLink = false,
}: IncomeTaxCalculatorProps) {
  const [year, setYear] = useState<2027 | 2026>(defaultYear);
  const [rawIncome, setRawIncome] = useState(String(defaultIncome));
  const [rawRrsp, setRawRrsp] = useState(String(defaultRrsp));
  const [province, setProvince] = useState<ProvinceCode>(defaultProvince);
  const [includePayroll, setIncludePayroll] = useState(defaultIncludePayroll);
  const [copied, setCopied] = useState(false);

  // Hydrate optional shareable URL query parameters on mount
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const qProvince = params.get('province')?.toUpperCase();
      const qIncome = params.get('income');
      const qRrsp = params.get('rrsp');
      const qYear = params.get('year');
      const qPayroll = params.get('payroll');

      if (qProvince && VALID_PROVINCES.has(qProvince)) {
        setProvince(qProvince as ProvinceCode);
      }
      if (qIncome && /^\d+(\.\d+)?$/.test(qIncome)) {
        setRawIncome(qIncome);
      }
      if (qRrsp && /^\d+(\.\d+)?$/.test(qRrsp)) {
        setRawRrsp(qRrsp);
      }
      if (qYear === '2026' || qYear === '2027') {
        setYear(Number(qYear) as 2026 | 2027);
      }
      if (qPayroll === '0' || qPayroll === '1') {
        setIncludePayroll(qPayroll === '1');
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const income = Number(rawIncome.replace(/[$,\s]/g, ''));
  const rrspInput = rawRrsp.trim() === '' ? 0 : Number(rawRrsp.replace(/[$,\s]/g, ''));
  const validIncome = Number.isFinite(income) && income >= 0 && income <= 10_000_000;
  const validRrsp = Number.isFinite(rrspInput) && rrspInput >= 0 && rrspInput <= 1_000_000;
  const valid = validIncome && validRrsp;

  const result2027 = useMemo(
    () =>
      valid && year === 2027
        ? calculateIncomeTax2027(income, province, {
            rrspDeduction: rrspInput,
            includePayroll,
          })
        : null,
    [valid, year, income, province, rrspInput, includePayroll]
  );

  const result2026 = useMemo(() => {
    if (!valid || year !== 2026) return null;
    const taxable = Math.max(0, income - rrspInput);
    const current = calculateIncomeTax2026(taxable, province);
    const withoutRrsp = rrspInput > 0 ? calculateIncomeTax2026(income, province) : current;
    const rrspTaxSavings = Math.max(0, withoutRrsp.totalTax - current.totalTax);
    const afterTaxIncome = Math.max(0, income - current.totalTax);
    return {
      ...current,
      grossIncome: income,
      rrspDeduction: Math.min(income, rrspInput),
      rrspTaxSavings,
      rrspEffectiveSavingsRate: rrspInput > 0 ? rrspTaxSavings / Math.min(income, rrspInput) : 0,
      afterTaxIncome,
      monthlyAfterTax: afterTaxIncome / 12,
      biweeklyAfterTax: afterTaxIncome / 26,
    };
  }, [valid, year, income, rrspInput, province]);

  const activeProvince2027 = PROVINCES_2027.find((item) => item.code === province)!;
  const activeProvince2026 = PROVINCES_2026.find((item) => item.code === province)!;
  const activeBracketsFederal = year === 2027 ? FEDERAL_BRACKETS_2027_UPPER : FEDERAL_BRACKETS_2026;
  const activeBracketsProvincial =
    year === 2027 ? activeProvince2027.brackets : activeProvince2026.brackets;

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('province', province);
    url.searchParams.set('income', String(Math.round(validIncome ? income : defaultIncome)));
    if (validRrsp && rrspInput > 0) {
      url.searchParams.set('rrsp', String(Math.round(rrspInput)));
    } else {
      url.searchParams.delete('rrsp');
    }
    url.searchParams.set('year', String(year));
    if (year === 2027) {
      url.searchParams.set('payroll', includePayroll ? '1' : '0');
    } else {
      url.searchParams.delete('payroll');
    }

    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.history.replaceState(null, '', url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const suggestedMaxRrsp = validIncome
    ? Math.min(RRSP_DOLLAR_LIMIT_2027, Math.round(income * 0.18))
    : 0;

  return (
    <section
      aria-label={`${year} Canadian income tax calculator`}
      data-testid="income-tax-calculator"
      className="my-4 rounded-2xl border border-gray-200 bg-light-slate p-4 sm:p-6 text-charcoal max-w-full overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <h2 className="text-xl sm:text-2xl font-bold text-charcoal m-0">
          {heading ?? `${year} Canadian Income Tax & RRSP Refund Calculator`}
        </h2>

        {/* Tax Year Switcher */}
        <div
          className="inline-flex rounded-lg border border-gray-300 bg-white p-0.5 self-start sm:self-auto"
          role="group"
          aria-label="Tax year"
        >
          {([2027, 2026] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setYear(yr)}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${
                year === yr
                  ? 'bg-canadian-red text-white'
                  : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              {yr} Tax Year
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-5 leading-relaxed">
        {year === 2027
          ? 'Uses official 2027 CRA T4127 federal and provincial brackets, basic personal amounts, Ontario surtax, Quebec abatement, and optional 2027 CPP/QPP & EI payroll deductions. Quebec provincial brackets use 2026 Revenu Québec rates until 2027 rates are published.'
          : 'Uses 2026 CRA federal and provincial brackets, basic personal amounts, Ontario surtax, and Quebec abatement (taxable income only, excluding payroll deductions).'}
      </p>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <label className="grid gap-1.5 text-sm font-semibold text-charcoal min-w-0">
          <span>{year === 2027 && includePayroll ? 'Annual employment income (CAD)' : 'Annual taxable income (CAD)'}</span>
          <input
            inputMode="decimal"
            value={rawIncome}
            onChange={(event) => setRawIncome(event.target.value)}
            data-testid="tax-income-input"
            className="w-full min-w-0 font-medium text-base px-3 py-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-canadian-red focus:ring-2 focus:ring-canadian-red/15"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-semibold text-charcoal min-w-0">
          <span>Province or territory (Dec 31)</span>
          <select
            value={province}
            onChange={(event) => setProvince(event.target.value as ProvinceCode)}
            data-testid="tax-province-select"
            className="w-full min-w-0 font-medium text-base px-3 py-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-canadian-red focus:ring-2 focus:ring-canadian-red/15"
          >
            {PROVINCES_2027.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5 text-sm font-semibold text-charcoal min-w-0 sm:col-span-2 lg:col-span-1">
          <span>RRSP / FHSA contribution (CAD, optional)</span>
          <input
            inputMode="decimal"
            value={rawRrsp}
            onChange={(event) => setRawRrsp(event.target.value)}
            placeholder="0"
            data-testid="tax-rrsp-input"
            className="w-full min-w-0 font-medium text-base px-3 py-2.5 rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-canadian-red focus:ring-2 focus:ring-canadian-red/15"
          />
        </label>
      </div>

      {/* Quick RRSP presets + Payroll toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-gray-200 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-gray-500 font-semibold mr-1">Test RRSP deduction:</span>
          {[0, 5_000, 10_000, suggestedMaxRrsp]
            .filter((val, idx, arr) => val >= 0 && arr.indexOf(val) === idx)
            .map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setRawRrsp(String(amount))}
                className={`px-2.5 py-1 rounded-full font-semibold border transition-colors ${
                  rrspInput === amount
                    ? 'bg-charcoal text-white border-charcoal'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-canadian-red hover:text-canadian-red'
                }`}
              >
                {amount === 0
                  ? '$0'
                  : amount === suggestedMaxRrsp && amount !== 5_000 && amount !== 10_000
                  ? `18% ($${formatWhole(amount)})`
                  : `$${formatWhole(amount)}`}
              </button>
            ))}
        </div>

        {year === 2027 && (
          <label className="inline-flex items-center gap-2 font-semibold text-charcoal cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includePayroll}
              onChange={(event) => setIncludePayroll(event.target.checked)}
              className="rounded border-gray-300 text-canadian-red focus:ring-canadian-red"
            />
            <span>Include 2027 {province === 'QC' ? 'QPP, EI & QPIP' : 'CPP/CPP2 & EI'}</span>
          </label>
        )}
      </div>

      {!valid ? (
        <p role="alert" className="text-sm font-semibold text-canadian-red my-4">
          Enter an income from $0 to $10,000,000 and an RRSP/FHSA contribution from $0 to $1,000,000.
        </p>
      ) : (
        <div data-testid="tax-result" className="space-y-5">
          {/* Summary KPI Cards */}
          {result2027 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    After-Tax Income
                  </p>
                  <p className="text-2xl font-extrabold text-charcoal">
                    {formatCad(result2027.afterTaxIncome)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatCad(result2027.monthlyAfterTax)}/mo &middot; {formatCad(result2027.biweeklyAfterTax)} biweekly
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    {result2027.payroll ? 'Total Tax + Payroll' : 'Combined Income Tax'}
                  </p>
                  <p className="text-2xl font-extrabold text-canadian-red">
                    {formatCad(result2027.totalTaxAndPayroll)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Income tax {formatCad(result2027.totalTax)}
                    {result2027.payroll ? ` + payroll ${formatCad(result2027.payroll.totalPayroll)}` : ''}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Marginal / Effective Rate
                  </p>
                  <p className="text-2xl font-extrabold text-charcoal">
                    {formatPercent(result2027.marginalRate)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Effective tax rate {formatPercent(result2027.effectiveRate)}
                    {result2027.payroll ? ` (${formatPercent(result2027.effectiveTotalRate)} incl. payroll)` : ''}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Est. RRSP Tax Savings
                  </p>
                  <p className="text-2xl font-extrabold text-emerald-700">
                    {formatCad(result2027.rrspTaxSavings)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {result2027.rrspDeduction > 0
                      ? `${formatPercent(result2027.rrspEffectiveSavingsRate)} back on ${formatCad(result2027.rrspDeduction)}`
                      : 'Enter an RRSP amount above'}
                  </p>
                </div>
              </div>

              {/* Detailed Breakdown Table (overflow-x-auto prevents mobile scrollbars) */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <table className="w-full border-collapse text-sm">
                  <caption className="caption-bottom text-left px-3 py-2.5 text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
                    Breakdown for {result2027.province.name}, tax year 2027 (CRA T4127 Jan 2027{province === 'QC' ? '; Revenu Québec 2026 provincial brackets' : ''}).
                  </caption>
                  <tbody>
                    {[
                      ['Gross income entered', result2027.grossIncome],
                      ...(result2027.rrspDeduction > 0
                        ? [['Less RRSP / FHSA deduction', -result2027.rrspDeduction] as const]
                        : []),
                      ...(result2027.payroll && result2027.payroll.taxableIncomeDeduction > 0
                        ? [
                            [
                              `Less enhanced ${province === 'QC' ? 'QPP' : 'CPP'} + ${province === 'QC' ? 'QPP2' : 'CPP2'} deduction`,
                              -result2027.payroll.taxableIncomeDeduction,
                            ] as const,
                          ]
                        : []),
                      ['Estimated taxable income', result2027.taxableIncome],
                      ['Federal tax before credits', result2027.federalTaxBeforeCredit],
                      [
                        `Federal non-refundable credits (BPA ${formatCad(result2027.federalBasicAmount)}${result2027.payroll ? ' + base payroll' : ''})`,
                        -result2027.federalCredit,
                      ],
                      ...(province === 'QC'
                        ? [
                            ['Quebec federal abatement (16.5%)', -result2027.quebecAbatement] as const,
                          ]
                        : []),
                      ['Net federal income tax', result2027.federalTax],
                      ['Provincial / territorial tax before credits', result2027.provincialTaxBeforeCredit],
                      [
                        `Provincial / territorial credits (BPA ${formatCad(result2027.provincialBasicAmount)}${result2027.payroll && province !== 'QC' ? ' + base payroll' : ''})`,
                        -result2027.provincialCredit,
                      ],
                      ...(province === 'ON' && result2027.ontarioSurtax > 0
                        ? [['Ontario surtax (20% / 36%)', result2027.ontarioSurtax] as const]
                        : []),
                      ['Net provincial / territorial income tax', result2027.provincialTax],
                      ['Combined income tax', result2027.totalTax],
                      ...(result2027.payroll
                        ? [
                            [
                              `${province === 'QC' ? 'QPP + QPP2' : 'CPP + CPP2'} employee contributions`,
                              result2027.payroll.cppTotal,
                            ] as const,
                            ['EI employee premiums', result2027.payroll.ei] as const,
                            ...(province === 'QC'
                              ? [['QPIP employee premiums (0.43%)', result2027.payroll.qpip] as const]
                              : []),
                            ['Total tax + payroll deductions', result2027.totalTaxAndPayroll] as const,
                          ]
                        : []),
                    ].map(([label, amount]) => {
                      const isTotal =
                        label === 'Combined income tax' ||
                        label === 'Total tax + payroll deductions' ||
                        label === 'Estimated taxable income';
                      return (
                        <tr key={String(label)} className={isTotal ? 'bg-gray-50 font-semibold' : ''}>
                          <th
                            scope="row"
                            className="text-left px-3 py-2 border-b border-gray-100 font-medium text-charcoal"
                          >
                            {label}
                          </th>
                          <td className="text-right px-3 py-2 border-b border-gray-100 whitespace-nowrap tabular-nums">
                            {Number(amount) < 0 ? `−${formatCad(Math.abs(Number(amount)))}` : formatCad(Number(amount))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : result2026 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    After-Tax Income
                  </p>
                  <p className="text-2xl font-extrabold text-charcoal">
                    {formatCad(result2026.afterTaxIncome)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatCad(result2026.monthlyAfterTax)}/mo (excl. CPP/EI)
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Combined 2026 Tax
                  </p>
                  <p className="text-2xl font-extrabold text-canadian-red">
                    {formatCad(result2026.totalTax)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Federal {formatCad(result2026.federalTax)} + Prov {formatCad(result2026.provincialTax)}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Marginal / Effective Rate
                  </p>
                  <p className="text-2xl font-extrabold text-charcoal">
                    {formatPercent(result2026.marginalRate)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Effective tax rate {formatPercent(result2026.effectiveRate)}
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Est. RRSP Tax Savings
                  </p>
                  <p className="text-2xl font-extrabold text-emerald-700">
                    {formatCad(result2026.rrspTaxSavings)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {result2026.rrspDeduction > 0
                      ? `${formatPercent(result2026.rrspEffectiveSavingsRate)} back on ${formatCad(result2026.rrspDeduction)}`
                      : 'Enter an RRSP amount above'}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <table className="w-full border-collapse text-sm">
                  <caption className="caption-bottom text-left px-3 py-2.5 text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
                    Breakdown for {result2026.province.name}, tax year 2026. Basic personal amount only.
                  </caption>
                  <tbody>
                    {[
                      ['Federal tax before the basic personal amount', result2026.federalTaxBeforeCredit],
                      [`Federal basic personal amount (${formatCad(result2026.federalBasicAmount)})`, -result2026.federalCredit],
                      ...(province === 'QC'
                        ? [['Quebec abatement (16.5% of basic federal tax)', -result2026.quebecAbatement] as const]
                        : []),
                      ['Net federal tax', result2026.federalTax],
                      ['Provincial or territorial tax before the basic amount', result2026.provincialTaxBeforeCredit],
                      [`Provincial or territorial basic amount (${formatCad(result2026.provincialBasicAmount)})`, -result2026.provincialCredit],
                      ...(province === 'ON' ? [['Ontario surtax', result2026.ontarioSurtax] as const] : []),
                      ['Net provincial or territorial tax', result2026.provincialTax],
                      ['Combined tax', result2026.totalTax],
                    ].map(([label, amount]) => (
                      <tr key={String(label)} className={label === 'Combined tax' ? 'bg-gray-50 font-semibold' : ''}>
                        <th scope="row" className="text-left px-3 py-2 border-b border-gray-100 font-medium text-charcoal">
                          {label}
                        </th>
                        <td className="text-right px-3 py-2 border-b border-gray-100 whitespace-nowrap tabular-nums">
                          {Number(amount) < 0 ? `−${formatCad(Math.abs(Number(amount)))}` : formatCad(Number(amount))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}

          {/* Shareable Link & Deep-Link Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red transition-colors"
            >
              <span>{copied ? '✓ Shareable link copied' : 'Copy shareable link to this calculation'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              {!hideProvincePageLink && (
                <Link
                  href={`/calculators/${PROVINCE_SLUGS[province]}-income-tax-calculator/`}
                  className="text-canadian-red hover:underline"
                >
                  Full {activeProvince2027.name} 2027 tax guide &rarr;
                </Link>
              )}
              <Link
                href={`/tfsa-rrsp-fhsa-calculator/?province=${province}&income=${Math.round(income)}`}
                className="text-charcoal hover:text-canadian-red hover:underline"
              >
                Compare TFSA vs RRSP vs FHSA &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Expandable Brackets Drawer */}
      <details className="mt-5">
        <summary className="cursor-pointer text-sm font-bold text-charcoal">
          View {year} federal &amp; {activeProvince2027.name} brackets used
        </summary>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full border-collapse text-xs sm:text-sm">
              <caption className="text-left font-semibold px-3 py-2 bg-gray-50 border-b border-gray-200">
                Federal brackets ({year})
              </caption>
              <tbody>
                {activeBracketsFederal.map((bracket, index, list) => {
                  const previous = index === 0 ? 0 : list[index - 1].upTo;
                  return (
                    <tr key={`fed-${bracket.upTo}`}>
                      <td className="px-3 py-2 border-t border-gray-100">{bracketLabel(bracket.upTo, previous)}</td>
                      <td className="px-3 py-2 border-t border-gray-100 text-right font-semibold whitespace-nowrap">
                        {formatPercent(bracket.rate)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full border-collapse text-xs sm:text-sm">
              <caption className="text-left font-semibold px-3 py-2 bg-gray-50 border-b border-gray-200">
                {activeProvince2027.name} brackets ({province === 'QC' ? 2026 : year})
              </caption>
              <tbody>
                {activeBracketsProvincial.map((bracket, index, list) => {
                  const previous = index === 0 ? 0 : list[index - 1].upTo;
                  return (
                    <tr key={`${bracket.upTo}-${bracket.rate}`}>
                      <td className="px-3 py-2 border-t border-gray-100">{bracketLabel(bracket.upTo, previous)}</td>
                      <td className="px-3 py-2 border-t border-gray-100 text-right font-semibold whitespace-nowrap">
                        {formatPercent(bracket.rate)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      <p className="mt-4 text-xs text-gray-500 leading-relaxed">
        Educational estimate only. Not included: Canada employment amount, age/spouse amounts, Ontario Health Premium,
        Ontario/BC low-income tax reductions, dividend tax credits, or medical/donation credits. Confirm with CRA or a tax
        professional before filing.
      </p>
    </section>
  );
}
