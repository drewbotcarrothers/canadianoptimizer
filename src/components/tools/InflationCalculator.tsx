'use client';

import { useMemo, useState } from 'react';
import {
  CPI_ANNUAL_YEARS,
  CPI_FIRST_YEAR,
  CPI_LAST_ANNUAL_YEAR,
  LATEST_CPI_PERIOD_ID,
  LATEST_MONTHLY_CPI,
  adjustedAmount,
  averageAnnualRate,
  cumulativeChangePct,
  getCpiPeriod,
  purchasingPowerLost,
  yearsElapsed,
  type CpiPeriodId,
} from '@/data/cpi-canada';
import { formatDollars, formatRate } from '@/lib/money';

type Mode = 'past' | 'salary' | 'future';

const PRESET_YEARS = [1980, 1990, 2000, 2015, 2020] as const;

function parseAmount(value: string): number {
  const cleaned = value.replace(/[^0-9.]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function formatCadExact(amount: number): string {
  return formatDollars(amount, true);
}

function formatPct(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  return `${value.toFixed(digits)}%`;
}

function formatYears(years: number): string {
  if (years < 0.05) return 'the same period';
  if (years < 1) return `${years.toFixed(2)} years`;
  return `${years.toFixed(2)} years`;
}

function parsePeriod(value: string): CpiPeriodId {
  if (value === LATEST_CPI_PERIOD_ID) return LATEST_CPI_PERIOD_ID;
  const year = Number(value);
  if (Number.isInteger(year) && year >= CPI_FIRST_YEAR && year <= CPI_LAST_ANNUAL_YEAR) {
    return year;
  }
  return LATEST_CPI_PERIOD_ID;
}

function PeriodSelect({
  id,
  label,
  value,
  onChange,
  includeLatest,
}: {
  id: string;
  label: string;
  value: CpiPeriodId;
  onChange: (next: CpiPeriodId) => void;
  includeLatest: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-charcoal mb-1.5">
        {label}
      </label>
      <select
        id={id}
        value={String(value)}
        onChange={(e) => onChange(parsePeriod(e.target.value))}
        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-charcoal focus:outline-none focus:border-canadian-red"
      >
        {includeLatest && (
          <option value={LATEST_CPI_PERIOD_ID}>{LATEST_MONTHLY_CPI.shortLabel}</option>
        )}
        {[...CPI_ANNUAL_YEARS].reverse().map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}

function AmountField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-charcoal mb-1.5">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
        />
      </div>
      {hint ? <p className="text-xs text-gray-500 mt-1">{hint}</p> : null}
    </div>
  );
}

export default function InflationCalculator() {
  const [mode, setMode] = useState<Mode>('past');
  const [amount, setAmount] = useState('100');
  const [fromPeriod, setFromPeriod] = useState<CpiPeriodId>(2000);
  const [toPeriod, setToPeriod] = useState<CpiPeriodId>(LATEST_CPI_PERIOD_ID);
  const [reverse, setReverse] = useState(false);
  const [copied, setCopied] = useState(false);

  const [startSalary, setStartSalary] = useState('60000');
  const [startSalaryYear, setStartSalaryYear] = useState<CpiPeriodId>(2020);
  const [endSalary, setEndSalary] = useState('75000');
  const [endSalaryYear, setEndSalaryYear] = useState<CpiPeriodId>(LATEST_CPI_PERIOD_ID);

  const [futureAmount, setFutureAmount] = useState('100000');
  const [futureYears, setFutureYears] = useState('20');
  const [futureRate, setFutureRate] = useState('2.0');

  const pastResult = useMemo(() => {
    const pastYear = fromPeriod === LATEST_CPI_PERIOD_ID ? 2000 : fromPeriod;
    const start = getCpiPeriod(reverse ? LATEST_CPI_PERIOD_ID : fromPeriod);
    const end = getCpiPeriod(reverse ? pastYear : toPeriod);
    const dollars = parseAmount(amount);
    const years = yearsElapsed(start, end);
    const adjusted = adjustedAmount(dollars, start.cpi, end.cpi);
    const cumulative = cumulativeChangePct(start.cpi, end.cpi);
    const annual = averageAnnualRate(start.cpi, end.cpi, years);
    const earlier = start.cpi <= end.cpi ? start : end;
    const later = start.cpi <= end.cpi ? end : start;
    const powerLost = purchasingPowerLost(earlier.cpi, later.cpi);
    return { start, end, dollars, years, adjusted, cumulative, annual, powerLost };
  }, [amount, fromPeriod, toPeriod, reverse]);

  const salaryResult = useMemo(() => {
    const start = getCpiPeriod(startSalaryYear);
    const end = getCpiPeriod(endSalaryYear);
    const startPay = parseAmount(startSalary);
    const endPay = parseAmount(endSalary);
    const needed = adjustedAmount(startPay, start.cpi, end.cpi);
    const realGain = endPay - needed;
    const realGainPct = needed === 0 ? 0 : (endPay / needed - 1) * 100;
    const years = yearsElapsed(start, end);
    return { start, end, startPay, endPay, needed, realGain, realGainPct, years };
  }, [startSalary, startSalaryYear, endSalary, endSalaryYear]);

  const futureResult = useMemo(() => {
    const dollars = parseAmount(futureAmount);
    const years = Math.max(0, Number(futureYears) || 0);
    const rate = Number(futureRate);
    const safeRate = Number.isFinite(rate) ? rate / 100 : 0;
    const factor = (1 + safeRate) ** years;
    const purchasingPower = factor === 0 ? 0 : dollars / factor;
    const needed = dollars * factor;
    return { dollars, years, rate: safeRate, purchasingPower, needed };
  }, [futureAmount, futureYears, futureRate]);

  const applyPreset = (year: number) => {
    setMode('past');
    setReverse(false);
    setAmount('100');
    setFromPeriod(year);
    setToPeriod(LATEST_CPI_PERIOD_ID);
  };

  const swapPeriods = () => {
    setReverse(false);
    setFromPeriod(toPeriod);
    setToPeriod(fromPeriod);
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const pastSummary = reverse
    ? `${formatCadExact(pastResult.dollars)} in ${LATEST_MONTHLY_CPI.shortLabel} dollars has the same buying power as ${formatCadExact(pastResult.adjusted)} in ${pastResult.end.shortLabel}.`
    : `${formatCadExact(pastResult.dollars)} in ${pastResult.start.shortLabel} has the same buying power as ${formatCadExact(pastResult.adjusted)} in ${pastResult.end.shortLabel}.`;

  const salaryVerdict =
    Math.abs(salaryResult.realGain) < 0.5
      ? `The ending salary matches inflation. ${formatCadExact(salaryResult.endPay)} keeps the same buying power as ${formatCadExact(salaryResult.startPay)} in ${salaryResult.start.shortLabel}.`
      : salaryResult.realGain > 0
        ? `The raise beat inflation. After prices, the ending salary is ${formatCadExact(salaryResult.realGain)} (${formatPct(salaryResult.realGainPct)}) ahead of the amount needed to keep pace.`
        : `The raise lagged inflation. After prices, the ending salary is ${formatCadExact(Math.abs(salaryResult.realGain))} (${formatPct(Math.abs(salaryResult.realGainPct))}) short of the amount needed to keep pace.`;

  const futureSummary = `At a hypothetical ${formatPct(futureResult.rate * 100, 1)} annual inflation rate, ${formatCadExact(futureResult.dollars)} today would buy what ${formatCadExact(futureResult.purchasingPower)} buys after ${futureResult.years} years. Matching today's buying power would take ${formatCadExact(futureResult.needed)}.`;

  return (
    <section
      aria-label="Canada inflation calculator"
      className="my-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="bg-charcoal text-white px-6 py-5">
        <p className="text-xs font-bold uppercase tracking-wider text-red-300 mb-1">
          Statistics Canada CPI · 2002=100 · Annual averages 1914–2025
        </p>
        <h2 className="text-xl md:text-2xl font-bold text-white m-0">Canada Inflation Calculator</h2>
      </div>

      <div className="px-6 pt-5 flex flex-wrap gap-2">
        {(
          [
            ['past', 'Past to present'],
            ['salary', 'Salary vs inflation'],
            ['future', 'Future illustration'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
              mode === id
                ? 'bg-canadian-red text-white border-canadian-red'
                : 'bg-white text-charcoal border-gray-200 hover:border-canadian-red'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'past' && (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <AmountField
              id="inf-amount"
              label={reverse ? 'Amount in today’s dollars (CAD)' : 'Amount (CAD)'}
              value={amount}
              onChange={setAmount}
            />

            {!reverse ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <PeriodSelect
                  id="inf-from"
                  label="From"
                  value={fromPeriod}
                  onChange={setFromPeriod}
                  includeLatest
                />
                <PeriodSelect
                  id="inf-to"
                  label="To"
                  value={toPeriod}
                  onChange={setToPeriod}
                  includeLatest
                />
              </div>
            ) : (
              <PeriodSelect
                id="inf-past-year"
                label="Past year"
                value={fromPeriod === LATEST_CPI_PERIOD_ID ? 2000 : fromPeriod}
                onChange={setFromPeriod}
                includeLatest={false}
              />
            )}

            {!reverse && (
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">Quick presets: $100 to latest</p>
                <div className="flex flex-wrap gap-2">
                  {PRESET_YEARS.map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => applyPreset(year)}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-200 bg-light-slate text-charcoal hover:border-canadian-red hover:text-canadian-red cursor-pointer"
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setReverse((prev) => !prev)}
                className="text-sm font-semibold px-3.5 py-2 rounded-lg border border-canadian-red text-canadian-red hover:bg-red-50 cursor-pointer"
              >
                {reverse
                  ? 'Back to past-to-present'
                  : 'What is this amount today worth in a past year?'}
              </button>
              {!reverse && (
                <button
                  type="button"
                  onClick={swapPeriods}
                  className="text-sm font-semibold px-3.5 py-2 rounded-lg border border-gray-300 text-charcoal hover:border-canadian-red hover:text-canadian-red cursor-pointer"
                >
                  Swap from and to
                </button>
              )}
            </div>

            <p className="text-xs text-gray-500 leading-relaxed">
              Annual years use Statistics Canada annual average All-items CPI. {LATEST_MONTHLY_CPI.label}{' '}
              uses the monthly All-items index of {LATEST_MONTHLY_CPI.cpi}, {LATEST_MONTHLY_CPI.yoyPct}%
              above November 2025 ({LATEST_MONTHLY_CPI.priorYearCpi}). That monthly figure is not a 2026
              annual average.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-2xl p-6 border bg-light-slate border-gray-200 text-charcoal">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                {reverse ? 'Equivalent past-year dollars' : 'Adjusted amount'}
              </div>
              <div className="text-4xl md:text-5xl font-extrabold tabular-nums tracking-tight text-charcoal">
                {formatCadExact(pastResult.adjusted)}
              </div>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{pastSummary}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">Cumulative change</div>
                <div className="text-xl font-bold text-charcoal tabular-nums mt-0.5">
                  {formatPct(pastResult.cumulative)}
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">Average annual rate</div>
                <div className="text-xl font-bold text-charcoal tabular-nums mt-0.5">
                  {formatRate(pastResult.annual)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">{formatYears(pastResult.years)} elapsed</div>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">Buying power lost</div>
                <div className="text-xl font-bold text-canadian-red tabular-nums mt-0.5">
                  {formatRate(pastResult.powerLost)}
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">CPI used</div>
                <div className="text-sm font-bold text-charcoal tabular-nums mt-0.5">
                  {pastResult.start.cpi} → {pastResult.end.cpi}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {pastResult.start.shortLabel} to {pastResult.end.shortLabel}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                copyText(
                  `${pastSummary} Cumulative change ${formatPct(pastResult.cumulative)}. Average annual rate ${formatRate(pastResult.annual)} over ${formatYears(pastResult.years)}. CPI ${pastResult.start.cpi} to ${pastResult.end.cpi}.`
                )
              }
              className="self-start text-xs font-semibold px-3.5 py-2 rounded-lg bg-charcoal text-white hover:bg-canadian-red transition-colors cursor-pointer"
            >
              {copied ? 'Result copied' : 'Copy result'}
            </button>
          </div>
        </div>
      )}

      {mode === 'salary' && (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AmountField
                id="inf-start-salary"
                label="Starting salary (CAD)"
                value={startSalary}
                onChange={setStartSalary}
              />
              <PeriodSelect
                id="inf-start-year"
                label="Starting year"
                value={startSalaryYear}
                onChange={setStartSalaryYear}
                includeLatest
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AmountField
                id="inf-end-salary"
                label="Current or ending salary (CAD)"
                value={endSalary}
                onChange={setEndSalary}
              />
              <PeriodSelect
                id="inf-end-year"
                label="Ending year"
                value={endSalaryYear}
                onChange={setEndSalaryYear}
                includeLatest
              />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              This compares gross pay with the All-items CPI. It does not estimate tax, CPP, EI, or a
              household budget.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-2xl p-6 border bg-light-slate border-gray-200 text-charcoal">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                Salary needed to keep pace
              </div>
              <div className="text-4xl md:text-5xl font-extrabold tabular-nums tracking-tight text-charcoal">
                {formatCadExact(salaryResult.needed)}
              </div>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{salaryVerdict}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">Real gain or loss</div>
                <div
                  className={`text-xl font-bold tabular-nums mt-0.5 ${
                    salaryResult.realGain >= 0 ? 'text-charcoal' : 'text-canadian-red'
                  }`}
                >
                  {salaryResult.realGain >= 0 ? '+' : '−'}
                  {formatCadExact(Math.abs(salaryResult.realGain))}
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 p-4 bg-white">
                <div className="text-xs font-semibold text-gray-500">Real change</div>
                <div className="text-xl font-bold text-charcoal tabular-nums mt-0.5">
                  {formatPct(salaryResult.realGainPct)}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              CPI {salaryResult.start.cpi} in {salaryResult.start.shortLabel} and {salaryResult.end.cpi} in{' '}
              {salaryResult.end.shortLabel}. Elapsed time {formatYears(salaryResult.years)}.
            </p>
            <button
              type="button"
              onClick={() =>
                copyText(
                  `Starting salary ${formatCadExact(salaryResult.startPay)} in ${salaryResult.start.shortLabel}. Ending salary ${formatCadExact(salaryResult.endPay)} in ${salaryResult.end.shortLabel}. Amount needed to keep pace: ${formatCadExact(salaryResult.needed)}. ${salaryVerdict}`
                )
              }
              className="self-start text-xs font-semibold px-3.5 py-2 rounded-lg bg-charcoal text-white hover:bg-canadian-red transition-colors cursor-pointer"
            >
              {copied ? 'Result copied' : 'Copy result'}
            </button>
          </div>
        </div>
      )}

      {mode === 'future' && (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <AmountField
              id="inf-future-amount"
              label="Amount today (CAD)"
              value={futureAmount}
              onChange={setFutureAmount}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inf-future-years" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Years ahead
                </label>
                <input
                  id="inf-future-years"
                  type="number"
                  min={0}
                  max={80}
                  step={1}
                  value={futureYears}
                  onChange={(e) => setFutureYears(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
              <div>
                <label htmlFor="inf-future-rate" className="block text-sm font-semibold text-charcoal mb-1.5">
                  Annual inflation assumption (%)
                </label>
                <input
                  id="inf-future-rate"
                  type="number"
                  min={-5}
                  max={25}
                  step={0.1}
                  value={futureRate}
                  onChange={(e) => setFutureRate(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              This mode is a hypothetical illustration. It is not a forecast of Canadian inflation and it
              does not use a Statistics Canada projection.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-2xl p-6 border bg-light-slate border-gray-200 text-charcoal">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                Future buying power in today’s dollars
              </div>
              <div className="text-4xl md:text-5xl font-extrabold tabular-nums tracking-tight text-charcoal">
                {formatCadExact(futureResult.purchasingPower)}
              </div>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{futureSummary}</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-4 bg-white">
              <div className="text-xs font-semibold text-gray-500">
                Future amount needed to match today’s buying power
              </div>
              <div className="text-2xl font-bold text-charcoal tabular-nums mt-0.5">
                {formatCadExact(futureResult.needed)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyText(futureSummary)}
              className="self-start text-xs font-semibold px-3.5 py-2 rounded-lg bg-charcoal text-white hover:bg-canadian-red transition-colors cursor-pointer"
            >
              {copied ? 'Result copied' : 'Copy result'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
