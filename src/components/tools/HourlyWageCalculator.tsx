'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { PROVINCES_2027 } from '@/lib/income-tax-2027';
import { calculateHourlyWage2027 } from '@/lib/hourly-wage-2027';

const VALID_PROVINCES = new Set<string>(PROVINCES_2027.map((item) => item.code));

export type HourlyWageCalculatorProps = {
  defaultProvince?: ProvinceCode;
  defaultRate?: number;
  defaultHoursPerWeek?: number;
  defaultWeeksPerYear?: number;
  defaultOvertimeHours?: number;
  heading?: string;
};

export default function HourlyWageCalculator({
  defaultProvince = 'ON',
  defaultRate = 35,
  defaultHoursPerWeek = 40,
  defaultWeeksPerYear = 52,
  defaultOvertimeHours = 0,
  heading = '2027 Hourly to Salary & Take-Home Pay Calculator',
}: HourlyWageCalculatorProps) {
  const [province, setProvince] = useState<ProvinceCode>(defaultProvince);
  const [rawRate, setRawRate] = useState(String(defaultRate));
  const [rawHours, setRawHours] = useState(String(defaultHoursPerWeek));
  const [rawWeeks, setRawWeeks] = useState(String(defaultWeeksPerYear));
  const [rawOt, setRawOt] = useState(String(defaultOvertimeHours));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const qProvince = params.get('province')?.toUpperCase();
      const qRate = params.get('rate');
      const qHours = params.get('hours');
      const qWeeks = params.get('weeks');
      const qOt = params.get('ot');

      if (qProvince && VALID_PROVINCES.has(qProvince)) {
        setProvince(qProvince as ProvinceCode);
      }
      if (qRate && /^\d+(\.\d+)?$/.test(qRate)) setRawRate(qRate);
      if (qHours && /^\d+(\.\d+)?$/.test(qHours)) setRawHours(qHours);
      if (qWeeks && /^\d+(\.\d+)?$/.test(qWeeks)) setRawWeeks(qWeeks);
      if (qOt && /^\d+(\.\d+)?$/.test(qOt)) setRawOt(qOt);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const rate = Number(rawRate.replace(/[$,\s]/g, ''));
  const hours = Number(rawHours);
  const weeks = Number(rawWeeks);
  const ot = rawOt.trim() === '' ? 0 : Number(rawOt);

  const valid =
    Number.isFinite(rate) &&
    rate >= 0 &&
    rate <= 5_000 &&
    Number.isFinite(hours) &&
    hours >= 1 &&
    hours <= 100 &&
    Number.isFinite(weeks) &&
    weeks >= 1 &&
    weeks <= 52 &&
    Number.isFinite(ot) &&
    ot >= 0 &&
    ot <= 60;

  const result = useMemo(
    () =>
      valid
        ? calculateHourlyWage2027({
            hourlyRate: rate,
            hoursPerWeek: hours,
            weeksPerYear: weeks,
            overtimeHoursPerWeek: ot,
            provinceCode: province,
          })
        : null,
    [valid, rate, hours, weeks, ot, province]
  );

  function handleCopyLink() {
    const url = new URL(window.location.href);
    url.searchParams.set('province', province);
    url.searchParams.set('rate', String(rate));
    url.searchParams.set('hours', String(hours));
    url.searchParams.set('weeks', String(weeks));
    url.searchParams.set('ot', String(ot));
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
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-charcoal">{heading}</h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Converts hourly pay (plus optional 1.5x overtime) into 2027 annual, monthly, and biweekly take-home pay after federal/provincial tax and {province === 'QC' ? 'QPP, EI, and QPIP' : 'CPP, CPP2, and EI'}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
        <div>
          <label htmlFor="hourly-province" className="block text-xs font-semibold text-charcoal mb-1.5">
            Province / Territory
          </label>
          <select
            id="hourly-province"
            value={province}
            onChange={(e) => setProvince(e.target.value as ProvinceCode)}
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
          <label htmlFor="hourly-rate" className="block text-xs font-semibold text-charcoal mb-1.5">
            Hourly Wage ($/hr)
          </label>
          <input
            id="hourly-rate"
            type="number"
            min={0}
            max={5000}
            step={0.5}
            value={rawRate}
            onChange={(e) => setRawRate(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="hourly-hours" className="block text-xs font-semibold text-charcoal mb-1.5">
            Regular Hours / Week
          </label>
          <input
            id="hourly-hours"
            type="number"
            min={1}
            max={100}
            step={0.5}
            value={rawHours}
            onChange={(e) => setRawHours(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="hourly-ot" className="block text-xs font-semibold text-charcoal mb-1.5">
            Overtime Hrs/Wk (1.5x)
          </label>
          <input
            id="hourly-ot"
            type="number"
            min={0}
            max={60}
            step={0.5}
            value={rawOt}
            onChange={(e) => setRawOt(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="hourly-weeks" className="block text-xs font-semibold text-charcoal mb-1.5">
            Weeks / Year
          </label>
          <input
            id="hourly-weeks"
            type="number"
            min={1}
            max={52}
            step={1}
            value={rawWeeks}
            onChange={(e) => setRawWeeks(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-charcoal focus:border-canadian-red focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {[20, 25, 30, 35, 40, 50, 60].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setRawRate(String(preset))}
            className="rounded-md border border-gray-200 bg-light-slate px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-canadian-red hover:text-canadian-red"
          >
            ${preset}/hr
          </button>
        ))}
        <button
          type="button"
          onClick={() => setRawHours('37.5')}
          className="rounded-md border border-gray-200 bg-light-slate px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-canadian-red hover:text-canadian-red"
        >
          37.5 hrs/wk
        </button>
        <button
          type="button"
          onClick={() => setRawHours('40')}
          className="rounded-md border border-gray-200 bg-light-slate px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-canadian-red hover:text-canadian-red"
        >
          40 hrs/wk
        </button>
      </div>

      {result ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Annual Take-Home Pay
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-canadian-red mt-1">
                {formatCad(result.annualNet)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                From {formatCad(result.annualGross)} gross salary
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Biweekly Paycheque (26/yr)
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                {formatCad(result.biweeklyNet)}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Monthly: {formatCad(result.monthlyNet)}
              </p>
            </div>

            <div className="rounded-xl bg-light-slate border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                After-Tax Hourly Rate
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                {formatCad(result.effectiveHourlyNet)}/hr
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Total tax + payroll: {formatPercent(result.effectiveTotalRate)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs sm:text-sm mb-5">
            <div>
              <span className="block text-gray-500">Income Tax</span>
              <strong className="text-charcoal">{formatCad(result.totalIncomeTax)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">
                {province === 'QC' ? 'QPP + EI + QPIP' : 'CPP + EI'}
              </span>
              <strong className="text-charcoal">{formatCad(result.totalPayroll)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">Weekly Net</span>
              <strong className="text-charcoal">{formatCad(result.weeklyNet)}</strong>
            </div>
            <div>
              <span className="block text-gray-500">Marginal Tax Rate</span>
              <strong className="text-charcoal">{formatPercent(result.marginalRate)}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/calculators/${result.taxResult.province.slug}-income-tax-calculator/`}
              className="text-xs sm:text-sm font-semibold text-canadian-red hover:underline"
            >
              Open full {result.taxResult.province.name} 2027 tax &amp; RRSP calculator →
            </Link>
            <button
              type="button"
              onClick={handleCopyLink}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {copied ? 'Link copied!' : 'Copy shareable link'}
            </button>
          </div>
        </>
      ) : (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-canadian-red">
          Enter a valid hourly wage ($0–$5,000), hours per week (1–100), and weeks per year (1–52).
        </p>
      )}
    </section>
  );
}
