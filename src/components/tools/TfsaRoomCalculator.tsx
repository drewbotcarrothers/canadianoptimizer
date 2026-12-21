'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  calculateTfsaRoom2027,
  clampBirthYear,
  firstEligibleTfsaYear,
  TFSA_BIRTH_YEARS_2027,
  TFSA_CURRENT_YEAR,
  TFSA_FIRST_FULL_BIRTH_YEAR,
  TFSA_FIRST_YEAR,
} from '@/lib/tfsa-room-2027';
import { formatDollars } from '@/lib/money';

type TfsaRoomCalculatorProps = {
  defaultBirthYear?: number;
  heading?: string;
  hideBirthYearPageLink?: boolean;
};

function formatCadExact(amount: number): string {
  return `$${amount.toLocaleString('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function parseNonNegative(value: string): number {
  const cleaned = value.replace(/[^0-9.]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

const ARRIVAL_YEARS = Array.from(
  { length: TFSA_CURRENT_YEAR - TFSA_FIRST_YEAR + 1 },
  (_, idx) => TFSA_FIRST_YEAR + idx
);

export default function TfsaRoomCalculator({
  defaultBirthYear = TFSA_FIRST_FULL_BIRTH_YEAR,
  heading = '2027 TFSA Contribution Room Calculator',
  hideBirthYearPageLink = false,
}: TfsaRoomCalculatorProps) {
  const [birthYear, setBirthYear] = useState<number>(() => clampBirthYear(defaultBirthYear));
  const [arrivedYear, setArrivedYear] = useState<number>(TFSA_FIRST_YEAR);
  const [excludedYears, setExcludedYears] = useState<number[]>([]);
  const [priorContributions, setPriorContributions] = useState<string>('0');
  const [priorWithdrawals, setPriorWithdrawals] = useState<string>('0');
  const [contributions2027, setContributions2027] = useState<string>('0');
  const [withdrawals2027, setWithdrawals2027] = useState<string>('0');
  const [showNonResidentPicker, setShowNonResidentPicker] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Hydrate optional shareable URL query params safely after mount
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const bornParam = params.get('born');
      const arrivedParam = params.get('arrived');
      const pcParam = params.get('pc');
      const pwParam = params.get('pw');
      const c27Param = params.get('c27');
      const w27Param = params.get('w27');

      if (bornParam && /^\d{4}$/.test(bornParam)) {
        setBirthYear(clampBirthYear(Number(bornParam)));
      }
      if (arrivedParam && /^\d{4}$/.test(arrivedParam)) {
        const y = Math.max(TFSA_FIRST_YEAR, Math.min(TFSA_CURRENT_YEAR, Number(arrivedParam)));
        setArrivedYear(y);
      }
      if (pcParam != null && /^\d+(\.\d+)?$/.test(pcParam)) setPriorContributions(pcParam);
      if (pwParam != null && /^\d+(\.\d+)?$/.test(pwParam)) setPriorWithdrawals(pwParam);
      if (c27Param != null && /^\d+(\.\d+)?$/.test(c27Param)) setContributions2027(c27Param);
      if (w27Param != null && /^\d+(\.\d+)?$/.test(w27Param)) setWithdrawals2027(w27Param);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const result = useMemo(
    () =>
      calculateTfsaRoom2027({
        birthYear,
        arrivedYear,
        excludedYears,
        priorContributions: parseNonNegative(priorContributions),
        priorWithdrawals: parseNonNegative(priorWithdrawals),
        contributions2027: parseNonNegative(contributions2027),
        withdrawals2027: parseNonNegative(withdrawals2027),
      }),
    [
      birthYear,
      arrivedYear,
      excludedYears,
      priorContributions,
      priorWithdrawals,
      contributions2027,
      withdrawals2027,
    ]
  );

  const ageEligibleYear = firstEligibleTfsaYear(birthYear);

  const toggleExcludedYear = (year: number) => {
    setExcludedYears((prev) =>
      prev.includes(year) ? prev.filter((item) => item !== year) : [...prev, year]
    );
  };

  const handleCopyLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('born', String(birthYear));
    if (arrivedYear > TFSA_FIRST_YEAR) {
      url.searchParams.set('arrived', String(arrivedYear));
    } else {
      url.searchParams.delete('arrived');
    }
    const setOrClear = (key: string, val: string) => {
      if (parseNonNegative(val) > 0) url.searchParams.set(key, String(parseNonNegative(val)));
      else url.searchParams.delete(key);
    };
    setOrClear('pc', priorContributions);
    setOrClear('pw', priorWithdrawals);
    setOrClear('c27', contributions2027);
    setOrClear('w27', withdrawals2027);

    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: update URL bar silently
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <section
      aria-label={heading}
      className="my-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="bg-charcoal text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-red-300 mb-1">
            Official 2009–2027 CRA Annual Limits &middot; $7,500 Added Jan 1, 2027
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white m-0">{heading}</h2>
        </div>
        <button
          type="button"
          onClick={handleCopyLink}
          className="self-start sm:self-center text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer shrink-0"
        >
          {copied ? 'Link copied!' : 'Copy shareable link'}
        </button>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="tfsa-birth-year"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Year of birth
              </label>
              <select
                id="tfsa-birth-year"
                value={birthYear}
                onChange={(e) => setBirthYear(clampBirthYear(Number(e.target.value)))}
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-charcoal focus:outline-none focus:border-canadian-red"
              >
                {TFSA_BIRTH_YEARS_2027.map((y) => (
                  <option key={y} value={y}>
                    {y === TFSA_FIRST_FULL_BIRTH_YEAR ? '1991 or earlier' : y}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Age-eligible from <strong>{ageEligibleYear}</strong>.
              </p>
            </div>

            <div>
              <label
                htmlFor="tfsa-arrived-year"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Canadian tax resident since
              </label>
              <select
                id="tfsa-arrived-year"
                value={arrivedYear}
                onChange={(e) => setArrivedYear(Number(e.target.value))}
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-charcoal focus:outline-none focus:border-canadian-red"
              >
                {ARRIVAL_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y === TFSA_FIRST_YEAR ? '2009 or earlier' : y}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Newcomers accumulate room starting their arrival year.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="tfsa-prior-contrib"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Total contributions (2009–2026)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                <input
                  id="tfsa-prior-contrib"
                  type="number"
                  min={0}
                  step={500}
                  value={priorContributions}
                  onChange={(e) => setPriorContributions(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Cumulative deposits made through Dec 31, 2026.
              </p>
            </div>

            <div>
              <label
                htmlFor="tfsa-prior-withdrawals"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Total withdrawals (2009–2026)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                <input
                  id="tfsa-prior-withdrawals"
                  type="number"
                  min={0}
                  step={500}
                  value={priorWithdrawals}
                  onChange={(e) => setPriorWithdrawals(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Withdrawals through Dec 31, 2026 restored by Jan 1, 2027.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="tfsa-contrib-2027"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Contributions made in 2027
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                <input
                  id="tfsa-contrib-2027"
                  type="number"
                  min={0}
                  step={500}
                  value={contributions2027}
                  onChange={(e) => setContributions2027(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="tfsa-withdraw-2027"
                className="block text-sm font-semibold text-charcoal mb-1.5"
              >
                Withdrawals made in 2027 (optional)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">$</span>
                <input
                  id="tfsa-withdraw-2027"
                  type="number"
                  min={0}
                  step={500}
                  value={withdrawals2027}
                  onChange={(e) => setWithdrawals2027(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 pl-7 pr-3 py-2.5 text-sm text-charcoal tabular-nums focus:outline-none focus:border-canadian-red"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Restores Jan 1, 2028 (does not add 2027 room).
              </p>
            </div>
          </div>

          {/* Non-resident years toggle */}
          <div className="border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setShowNonResidentPicker((prev) => !prev)}
              className="text-xs font-semibold text-canadian-red hover:underline cursor-pointer"
            >
              {showNonResidentPicker
                ? 'Hide non-resident year exclusions ▲'
                : `Spent any full calendar year outside Canada? Exclude years (${excludedYears.length} selected) ▼`}
            </button>
            {showNonResidentPicker && (
              <div className="mt-3 p-3.5 rounded-xl bg-light-slate border border-gray-200">
                <p className="text-xs text-gray-600 mb-2.5">
                  Click any full calendar year you were a non-resident of Canada to remove that year&apos;s room:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {result.rows
                    .filter((row) => row.year >= result.firstResidentEligibleYear)
                    .map((row) => {
                      const excluded = excludedYears.includes(row.year);
                      return (
                        <button
                          key={row.year}
                          type="button"
                          onClick={() => toggleExcludedYear(row.year)}
                          aria-pressed={excluded}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                            excluded
                              ? 'bg-red-50 border-canadian-red text-canadian-red line-through'
                              : 'bg-white border-gray-300 text-charcoal hover:border-canadian-red'
                          }`}
                        >
                          {row.year}
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Results Panel */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div
            className={`rounded-2xl p-6 border ${
              result.isOverContributed
                ? 'bg-red-50 border-red-300 text-red-950'
                : 'bg-light-slate border-gray-200 text-charcoal'
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
              {result.isOverContributed
                ? 'Estimated 2027 TFSA Over-Contribution'
                : 'Available 2027 TFSA Contribution Room'}
            </div>
            <div
              className={`text-4xl md:text-5xl font-extrabold tabular-nums tracking-tight ${
                result.isOverContributed ? 'text-canadian-red' : 'text-charcoal'
              }`}
              data-testid="tfsa-remaining-room"
            >
              {result.isOverContributed
                ? `-${formatDollars(result.excessAmount)}`
                : formatDollars(result.remainingRoom2027)}
            </div>

            {result.isOverContributed ? (
              <p className="text-sm text-red-900 mt-3 leading-relaxed">
                You appear to be over your cumulative limit by{' '}
                <strong>{formatDollars(result.excessAmount)}</strong>. CRA charges a{' '}
                <strong>1% monthly penalty</strong> on excess TFSA amounts (approximately{' '}
                <strong>{formatCadExact(result.estimatedMonthlyPenalty)}/month</strong>) until the excess is withdrawn or absorbed by new room.
              </p>
            ) : (
              <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
                To fill{' '}
                <strong>{formatDollars(result.remainingRoom2027)}</strong> across 2027:{' '}
                <strong>{formatCadExact(result.monthlyToFillRemaining)}/month</strong> or{' '}
                <strong>{formatCadExact(result.biweeklyToFillRemaining)}</strong> bi-weekly (26 pays).
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-200 p-4 bg-white">
              <div className="text-xs font-semibold text-gray-500">Max Cumulative (to 2027)</div>
              <div className="text-xl font-bold text-charcoal tabular-nums mt-0.5">
                {formatDollars(result.cumulativeEligibleRoom)}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                {result.eligibleYearsCount}{' '}
                {result.eligibleYearsCount === 1 ? 'eligible year' : 'eligible years'}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4 bg-white">
              <div className="text-xs font-semibold text-gray-500">New 2027 Room Added</div>
              <div className="text-xl font-bold text-canadian-red tabular-nums mt-0.5">
                {formatDollars(result.limit2027)}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">Effective January 1, 2027</div>
            </div>
          </div>

          {result.withdrawalRoomRestored2028 > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950 leading-relaxed">
              <strong>2027 withdrawal note:</strong> Your{' '}
              <strong>{formatDollars(result.withdrawalRoomRestored2028)}</strong> withdrawn in 2027 will be added back to your TFSA room on{' '}
              <strong>January 1, 2028</strong> (alongside the 2028 annual limit)—do not re-contribute it during 2027 unless you already have unused room above.
            </div>
          )}

          <div className="text-xs text-gray-500 flex flex-wrap items-center justify-between gap-2 pt-1">
            <span>All calculations run in your browser.</span>
            {!hideBirthYearPageLink && (
              <Link
                href={`/calculators/tfsa-limit-born-in-${birthYear}/`}
                className="text-canadian-red font-semibold hover:underline"
              >
                View full {birthYear === TFSA_FIRST_FULL_BIRTH_YEAR ? '1991 or earlier' : birthYear} birth-year guide &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
