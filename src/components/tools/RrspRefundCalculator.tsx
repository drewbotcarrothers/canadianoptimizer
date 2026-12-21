'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { PROVINCES_2027 } from '@/lib/income-tax-2027';
import {
  ALL_PROVINCE_RRSP_SUMMARIES,
  calculateRrspRefund,
  RRSP_DEADLINE_2026_LABEL,
  RRSP_DOLLAR_LIMIT_2026,
  rrspDollarLimitForYear,
  type RrspTaxYear,
} from '@/lib/rrsp-refund';
import { RRSP_DOLLAR_LIMIT_2027 } from '@/data/registered-account-limits';

const VALID_PROVINCES = new Set<string>(PROVINCES_2027.map((item) => item.code));

function formatWhole(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}`;
}

export type RrspRefundCalculatorProps = {
  defaultProvince?: ProvinceCode;
  defaultIncome?: number;
  defaultContribution?: number;
  defaultYear?: RrspTaxYear;
  heading?: string;
  hideProvincePageLink?: boolean;
};

export default function RrspRefundCalculator({
  defaultProvince = 'ON',
  defaultIncome = 100_000,
  defaultContribution = 10_000,
  defaultYear = 2026,
  heading = 'RRSP Tax Refund Calculator (2026 & 2027)',
  hideProvincePageLink = false,
}: RrspRefundCalculatorProps) {
  const [year, setYear] = useState<RrspTaxYear>(defaultYear);
  const [province, setProvince] = useState<ProvinceCode>(defaultProvince);
  const [rawIncome, setRawIncome] = useState(String(defaultIncome));
  const [rawContribution, setRawContribution] = useState(String(defaultContribution));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const qYear = params.get('year');
      const qProvince = params.get('province')?.toUpperCase();
      const qIncome = params.get('income');
      const qContribution = params.get('contribution');

      if (qYear === '2026' || qYear === '2027') {
        setYear(Number(qYear) as RrspTaxYear);
      }
      if (qProvince && VALID_PROVINCES.has(qProvince)) {
        setProvince(qProvince as ProvinceCode);
      }
      if (qIncome && /^\d+(\.\d+)?$/.test(qIncome)) {
        setRawIncome(qIncome);
      }
      if (qContribution && /^\d+(\.\d+)?$/.test(qContribution)) {
        setRawContribution(qContribution);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const parsedIncome = Number(rawIncome.replace(/[$,\s]/g, ''));
  const parsedContribution =
    rawContribution.trim() === '' ? 0 : Number(rawContribution.replace(/[$,\s]/g, ''));

  const validIncome = Number.isFinite(parsedIncome) && parsedIncome >= 0 && parsedIncome <= 10_000_000;
  const validContribution =
    Number.isFinite(parsedContribution) &&
    parsedContribution >= 0 &&
    parsedContribution <= 1_000_000;
  const valid = validIncome && validContribution;

  const result = useMemo(
    () =>
      valid
        ? calculateRrspRefund({
            year,
            provinceCode: province,
            income: parsedIncome,
            contribution: parsedContribution,
          })
        : null,
    [valid, year, province, parsedIncome, parsedContribution]
  );

  const provinceComparison = useMemo(() => {
    if (!valid) return [];
    return ALL_PROVINCE_RRSP_SUMMARIES.map((item) => {
      const row = calculateRrspRefund({
        year,
        provinceCode: item.code,
        income: parsedIncome,
        contribution: parsedContribution,
      });
      return {
        ...item,
        refund: row.estimatedRefund,
        effectiveRate: row.effectiveRefundRate,
        netCost: row.netOutOfPocketCost,
      };
    });
  }, [valid, year, parsedIncome, parsedContribution]);

  const dollarLimit = rrspDollarLimitForYear(year);
  const eighteenPercentCap = validIncome
    ? Math.min(dollarLimit, Math.round(parsedIncome * 0.18))
    : dollarLimit;

  const provinceSummary = ALL_PROVINCE_RRSP_SUMMARIES.find((item) => item.code === province);

  function handleCopyLink() {
    const url = new URL(window.location.href);
    url.searchParams.set('year', String(year));
    url.searchParams.set('province', province);
    url.searchParams.set('income', String(Math.round(validIncome ? parsedIncome : defaultIncome)));
    url.searchParams.set(
      'contribution',
      String(Math.round(validContribution ? parsedContribution : defaultContribution))
    );
    navigator.clipboard.writeText(url.toString()).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <section
      aria-label={heading}
      className="my-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-charcoal">{heading}</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {year === 2026
              ? `2026 tax year (contributions made by ${RRSP_DEADLINE_2026_LABEL} qualify; max ${formatWhole(RRSP_DOLLAR_LIMIT_2026)})`
              : `2027 tax year planning (2027 CRA dollar limit: ${formatWhole(RRSP_DOLLAR_LIMIT_2027)})`}
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-gray-200 bg-light-slate p-1">
          {([2026, 2027] as const).map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors ${
                year === y
                  ? 'bg-charcoal text-white shadow-xs'
                  : 'text-gray-700 hover:text-charcoal'
              }`}
            >
              {y === 2026 ? '2026 (Mar 1, 2027 deadline)' : '2027'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label htmlFor="rrsp-province" className="block text-sm font-semibold text-charcoal mb-1.5">
            Province / Territory
          </label>
          <select
            id="rrsp-province"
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
          <label htmlFor="rrsp-income" className="block text-sm font-semibold text-charcoal mb-1.5">
            Annual Taxable Income (CAD)
          </label>
          <input
            id="rrsp-income"
            type="number"
            min={0}
            max={10000000}
            step={1000}
            value={rawIncome}
            onChange={(e) => setRawIncome(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {[60_000, 80_000, 100_000, 125_000, 150_000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRawIncome(String(preset))}
                className="rounded-md border border-gray-200 bg-light-slate px-2 py-0.5 text-xs text-gray-700 hover:border-canadian-red hover:text-canadian-red"
              >
                {formatWhole(preset)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="rrsp-contribution" className="block text-sm font-semibold text-charcoal mb-1.5">
            RRSP Contribution (CAD)
          </label>
          <input
            id="rrsp-contribution"
            type="number"
            min={0}
            max={1000000}
            step={500}
            value={rawContribution}
            onChange={(e) => setRawContribution(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {[5_000, 10_000, 20_000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRawContribution(String(preset))}
                className="rounded-md border border-gray-200 bg-light-slate px-2 py-0.5 text-xs text-gray-700 hover:border-canadian-red hover:text-canadian-red"
              >
                {formatWhole(preset)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setRawContribution(String(eighteenPercentCap))}
              className="rounded-md border border-gray-200 bg-light-slate px-2 py-0.5 text-xs text-gray-700 hover:border-canadian-red hover:text-canadian-red"
            >
              18% ({formatWhole(eighteenPercentCap)})
            </button>
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Estimated RRSP Tax Refund
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-canadian-red mt-1">
                {formatCad(result.estimatedRefund)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {formatPercent(result.effectiveRefundRate)} effective tax savings
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Net Out-of-Pocket Cost
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                {formatCad(result.netOutOfPocketCost)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {formatCad(result.contribution)} contributed minus refund
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Marginal Tax Rate Shift
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                {formatPercent(result.marginalRateBefore)} → {formatPercent(result.marginalRateAfter)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Taxable income: {formatWhole(result.taxableIncomeAfter)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs sm:text-sm mb-5">
            <div>
              <span className="block text-gray-500">Income Tax Before</span>
              <strong className="text-charcoal">{formatCad(result.taxBefore)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">Income Tax After</span>
              <strong className="text-charcoal">{formatCad(result.taxAfter)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">{year} CRA Dollar Limit</span>
              <strong className="text-charcoal">{formatWhole(result.rrspDollarLimit)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">18% Room Earned</span>
              <strong className="text-charcoal">{formatWhole(result.estimatedNewRoomEarned)}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              {!hideProvincePageLink && provinceSummary ? (
                <Link
                  href={provinceSummary.href}
                  className="font-semibold text-canadian-red hover:underline"
                >
                  Open {provinceSummary.name} RRSP refund guide →
                </Link>
              ) : null}
              <Link
                href={`/calculators/${result.provinceSlug}-income-tax-calculator/`}
                className="font-semibold text-charcoal hover:text-canadian-red hover:underline"
              >
                Full {result.provinceName} tax &amp; CPP/EI calculator →
              </Link>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {copied ? 'Link copied!' : 'Copy shareable link'}
            </button>
          </div>

          <details className="rounded-xl border border-gray-200 bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-charcoal hover:text-canadian-red">
              Compare {formatWhole(result.contribution)} RRSP refund across all 13 provinces ({year})
            </summary>
            <div className="overflow-x-auto border-t border-gray-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-light-slate text-gray-600">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Province / Territory</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Est. Refund</th>
                    <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                      Effective Rate
                    </th>
                    <th className="py-2.5 px-3 font-semibold text-right">Net Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {provinceComparison.map((row) => (
                    <tr
                      key={row.code}
                      className={row.code === province ? 'bg-red-50/50 font-semibold' : ''}
                    >
                      <td className="py-2 px-3">
                        <Link href={row.href} className="text-charcoal hover:text-canadian-red hover:underline">
                          {row.name}
                        </Link>
                      </td>
                      <td className="py-2 px-3 text-right text-canadian-red font-semibold">
                        {formatCad(row.refund)}
                      </td>
                      <td className="py-2 px-3 text-right hidden sm:table-cell">
                        {formatPercent(row.effectiveRate)}
                      </td>
                      <td className="py-2 px-3 text-right">{formatCad(row.netCost)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      ) : (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-canadian-red">
          Enter a valid non-negative income (up to $10,000,000) and RRSP contribution (up to $1,000,000).
        </p>
      )}
    </section>
  );
}
