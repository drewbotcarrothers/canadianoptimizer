'use client';

import { useMemo, useState } from 'react';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { PROVINCES_2027 } from '@/lib/income-tax-2027';
import { compareProvinces2027 } from '@/lib/province-comparison-2027';

export type ProvinceComparisonCalculatorProps = {
  defaultCodeA?: ProvinceCode;
  defaultCodeB?: ProvinceCode;
  defaultIncome?: number;
  heading?: string;
};

export default function ProvinceComparisonCalculator({
  defaultCodeA = 'ON',
  defaultCodeB = 'AB',
  defaultIncome = 100_000,
  heading = '2027 Province-vs-Province Income Tax & Take-Home Comparison',
}: ProvinceComparisonCalculatorProps) {
  const [codeA, setCodeA] = useState<ProvinceCode>(defaultCodeA);
  const [codeB, setCodeB] = useState<ProvinceCode>(defaultCodeB);
  const [rawIncome, setRawIncome] = useState(String(defaultIncome));
  const [rawRrsp, setRawRrsp] = useState('0');

  const income = Number(rawIncome.replace(/[$,\s]/g, ''));
  const rrsp = rawRrsp.trim() === '' ? 0 : Number(rawRrsp.replace(/[$,\s]/g, ''));
  const valid =
    Number.isFinite(income) &&
    income >= 0 &&
    income <= 10_000_000 &&
    Number.isFinite(rrsp) &&
    rrsp >= 0 &&
    rrsp <= 1_000_000;

  const cmp = useMemo(
    () => (valid ? compareProvinces2027(codeA, codeB, income, rrsp) : null),
    [valid, codeA, codeB, income, rrsp]
  );

  return (
    <section
      aria-label={heading}
      className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-charcoal mb-1">{heading}</h2>
      <p className="text-xs sm:text-sm text-gray-500 mb-5">
        Side-by-side 2027 federal + provincial tax, CPP/QPP, EI/QPIP, and net take-home pay using CRA T4127 formulas.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div>
          <label htmlFor="cmp-prov-a" className="block text-xs font-semibold text-charcoal mb-1.5">
            Province A
          </label>
          <select
            id="cmp-prov-a"
            value={codeA}
            onChange={(e) => setCodeA(e.target.value as ProvinceCode)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          >
            {PROVINCES_2027.map((prov) => (
              <option key={prov.code} value={prov.code}>
                {prov.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cmp-prov-b" className="block text-xs font-semibold text-charcoal mb-1.5">
            Province B
          </label>
          <select
            id="cmp-prov-b"
            value={codeB}
            onChange={(e) => setCodeB(e.target.value as ProvinceCode)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          >
            {PROVINCES_2027.map((prov) => (
              <option key={prov.code} value={prov.code}>
                {prov.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cmp-income" className="block text-xs font-semibold text-charcoal mb-1.5">
            Annual Employment Income
          </label>
          <input
            id="cmp-income"
            type="number"
            min={0}
            max={10000000}
            step={1000}
            value={rawIncome}
            onChange={(e) => setRawIncome(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="cmp-rrsp" className="block text-xs font-semibold text-charcoal mb-1.5">
            RRSP Deduction (Optional)
          </label>
          <input
            id="cmp-rrsp"
            type="number"
            min={0}
            max={1000000}
            step={500}
            value={rawRrsp}
            onChange={(e) => setRawRrsp(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {[60_000, 80_000, 100_000, 125_000, 150_000, 200_000].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setRawIncome(String(preset))}
            className="rounded-md border border-gray-200 bg-light-slate px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-canadian-red hover:text-canadian-red"
          >
            ${preset.toLocaleString('en-CA')}
          </button>
        ))}
      </div>

      {cmp ? (
        <>
          <div className="rounded-xl border border-gray-200 bg-light-slate p-4 mb-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              2027 Take-Home Pay Difference
            </p>
            <p className="text-xl sm:text-2xl font-bold text-charcoal mt-1">
              {cmp.winnerCode === 'TIE'
                ? 'Both provinces have the same take-home pay'
                : `${cmp.winnerName} keeps ${formatCad(cmp.annualSavings)} more per year (${formatCad(cmp.monthlySavings)}/mo)`}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-charcoal text-white">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">2027 Metric</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{cmp.resA.province.name}</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{cmp.resB.province.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-charcoal">After-Tax Take-Home</td>
                  <td className="py-2.5 px-3 text-right font-bold text-canadian-red">
                    {formatCad(cmp.resA.afterTaxIncome)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-canadian-red">
                    {formatCad(cmp.resB.afterTaxIncome)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">Monthly Take-Home</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.resA.monthlyAfterTax)}</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.resB.monthlyAfterTax)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">Combined Income Tax</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.resA.totalTax)}</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.resB.totalTax)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">CPP/QPP + EI (+ QPIP)</td>
                  <td className="py-2.5 px-3 text-right">
                    {formatCad(cmp.resA.payroll?.totalPayroll ?? 0)}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    {formatCad(cmp.resB.payroll?.totalPayroll ?? 0)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">Marginal Tax Rate</td>
                  <td className="py-2.5 px-3 text-right">{formatPercent(cmp.resA.marginalRate)}</td>
                  <td className="py-2.5 px-3 text-right">{formatPercent(cmp.resB.marginalRate)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3">2027 Provincial BPA</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.bpaA)}</td>
                  <td className="py-2.5 px-3 text-right">{formatCad(cmp.bpaB)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </section>
  );
}
