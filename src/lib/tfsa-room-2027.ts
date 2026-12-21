/**
 * CRA-verified 2027 TFSA contribution room calculation engine for Canadian
 * residents born in 1991 or earlier through 2009.
 *
 * Every annual dollar limit is imported directly from
 * src/data/registered-account-limits.ts (CRA limits table 2009–2026 and
 * CRA 2027 indexation adjustment page: $7,500 effective January 1, 2027).
 */

import {
  TFSA_ANNUAL_LIMITS,
  TFSA_CUMULATIVE_SINCE_2009,
  TFSA_LIMIT_2027,
} from '@/data/registered-account-limits';

export const TFSA_FIRST_YEAR = 2009;
export const TFSA_CURRENT_YEAR = 2027;
export const TFSA_FIRST_FULL_BIRTH_YEAR = 1991;
export const TFSA_LATEST_BIRTH_YEAR = 2009;
export const TFSA_OVERCONTRIBUTION_MONTHLY_RATE = 0.01;

/**
 * Birth years with distinct 2027 TFSA cumulative limits:
 * 1991 represents "1991 or earlier" (eligible for every year since 2009 = $116,500),
 * through 2009 (turns 18 in 2027 = $7,500).
 */
export const TFSA_BIRTH_YEARS_2027: number[] = Array.from(
  { length: TFSA_LATEST_BIRTH_YEAR - TFSA_FIRST_FULL_BIRTH_YEAR + 1 },
  (_, idx) => TFSA_FIRST_FULL_BIRTH_YEAR + idx
);

/** Provinces/territories where the age of majority is 19 rather than 18. */
export const AGE_19_PROVINCES = [
  'British Columbia',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Nova Scotia',
  'Northwest Territories',
  'Nunavut',
  'Yukon',
] as const;

export type TfsaYearRow = {
  year: number;
  limit: number;
  eligible: boolean;
  runningTotal: number;
};

export type TfsaRoomInput = {
  /** Birth year (values <= 1991 are treated as 1991 or earlier, eligible from 2009). */
  birthYear: number;
  /** First calendar year the person became a Canadian resident for tax purposes (default 2009). */
  arrivedYear?: number;
  /** Optional list of full calendar years spent as a non-resident of Canada. */
  excludedYears?: number[];
  /** Total TFSA contributions made from 2009 through December 31, 2026. */
  priorContributions?: number;
  /** Total TFSA withdrawals made from 2009 through December 31, 2026 (already restored by Jan 1, 2027). */
  priorWithdrawals?: number;
  /** TFSA contributions already made during calendar year 2027. */
  contributions2027?: number;
  /** TFSA withdrawals made during calendar year 2027 (restored Jan 1, 2028, NOT in 2027). */
  withdrawals2027?: number;
};

export type TfsaRoomResult = {
  birthYear: number;
  firstAgeEligibleYear: number;
  firstResidentEligibleYear: number;
  eligibleYearsCount: number;
  cumulativeEligibleRoom: number;
  cumulativeThrough2026: number;
  limit2027: number;
  totalContributions: number;
  priorWithdrawals: number;
  withdrawals2027: number;
  /** Remaining room available to contribute in 2027 (negative means over-contributed). */
  remainingRoom2027: number;
  isOverContributed: boolean;
  excessAmount: number;
  estimatedMonthlyPenalty: number;
  /** Room added on January 1, 2028 from 2027 withdrawals (excluding any future 2028 annual limit). */
  withdrawalRoomRestored2028: number;
  monthlyToFillRemaining: number;
  biweeklyToFillRemaining: number;
  rows: TfsaYearRow[];
};

export function clampBirthYear(year: number): number {
  if (!Number.isFinite(year)) return TFSA_FIRST_FULL_BIRTH_YEAR;
  const rounded = Math.trunc(year);
  if (rounded <= TFSA_FIRST_FULL_BIRTH_YEAR) return TFSA_FIRST_FULL_BIRTH_YEAR;
  if (rounded >= TFSA_LATEST_BIRTH_YEAR) return TFSA_LATEST_BIRTH_YEAR;
  return rounded;
}

export function firstEligibleTfsaYear(birthYear: number): number {
  return Math.max(TFSA_FIRST_YEAR, Math.trunc(birthYear) + 18);
}

export function calculateTfsaRoom2027(input: TfsaRoomInput): TfsaRoomResult {
  const birthYear = clampBirthYear(input.birthYear);
  const firstAgeEligibleYear = firstEligibleTfsaYear(birthYear);
  const arrivedYear = Math.max(
    TFSA_FIRST_YEAR,
    Math.min(TFSA_CURRENT_YEAR, Math.trunc(input.arrivedYear ?? TFSA_FIRST_YEAR))
  );
  const firstResidentEligibleYear = Math.max(firstAgeEligibleYear, arrivedYear);
  const excludedSet = new Set(
    (input.excludedYears ?? []).map((y) => Math.trunc(y))
  );

  const priorContributions = Math.max(0, Number(input.priorContributions) || 0);
  const priorWithdrawals = Math.max(0, Number(input.priorWithdrawals) || 0);
  const contributions2027 = Math.max(0, Number(input.contributions2027) || 0);
  const withdrawals2027 = Math.max(0, Number(input.withdrawals2027) || 0);

  let runningTotal = 0;
  let cumulativeThrough2026 = 0;
  let eligibleYearsCount = 0;

  const rows: TfsaYearRow[] = TFSA_ANNUAL_LIMITS.filter(
    (row) => row.year >= firstAgeEligibleYear && row.limit != null
  ).map((row) => {
    const limit = row.limit ?? 0;
    const eligible =
      row.year >= firstResidentEligibleYear && !excludedSet.has(row.year);
    if (eligible) {
      runningTotal += limit;
      eligibleYearsCount += 1;
      if (row.year <= 2026) {
        cumulativeThrough2026 += limit;
      }
    }
    return {
      year: row.year,
      limit,
      eligible,
      runningTotal,
    };
  });

  const totalContributions = priorContributions + contributions2027;
  const remainingRoom2027 = runningTotal - totalContributions + priorWithdrawals;
  const isOverContributed = remainingRoom2027 < 0;
  const excessAmount = isOverContributed ? Math.abs(remainingRoom2027) : 0;
  const estimatedMonthlyPenalty =
    Math.round(excessAmount * TFSA_OVERCONTRIBUTION_MONTHLY_RATE * 100) / 100;

  const positiveRemaining = Math.max(0, remainingRoom2027);
  const monthlyToFillRemaining = Math.round((positiveRemaining / 12) * 100) / 100;
  const biweeklyToFillRemaining = Math.round((positiveRemaining / 26) * 100) / 100;

  return {
    birthYear,
    firstAgeEligibleYear,
    firstResidentEligibleYear,
    eligibleYearsCount,
    cumulativeEligibleRoom: runningTotal,
    cumulativeThrough2026,
    limit2027: excludedSet.has(2027) ? 0 : TFSA_LIMIT_2027,
    totalContributions,
    priorWithdrawals,
    withdrawals2027,
    remainingRoom2027,
    isOverContributed,
    excessAmount,
    estimatedMonthlyPenalty,
    withdrawalRoomRestored2028: withdrawals2027,
    monthlyToFillRemaining,
    biweeklyToFillRemaining,
    rows,
  };
}

export type TfsaBirthYearSummary = {
  birthYear: number;
  is1991OrEarlier: boolean;
  label: string;
  shortLabel: string;
  turns18Year: number;
  firstEligibleYear: number;
  ageIn2027: number;
  eligibleYearsCount: number;
  maxCumulativeRoom2027: number;
  maxCumulativeThrough2026: number;
  slug: string;
  href: string;
  rows: TfsaYearRow[];
};

export function getTfsaBirthYearSummary(birthYear: number): TfsaBirthYearSummary {
  const clamped = clampBirthYear(birthYear);
  const is1991OrEarlier = clamped === TFSA_FIRST_FULL_BIRTH_YEAR;
  const res = calculateTfsaRoom2027({ birthYear: clamped });
  const turns18Year = clamped + 18;
  return {
    birthYear: clamped,
    is1991OrEarlier,
    label: is1991OrEarlier ? '1991 or earlier' : String(clamped),
    shortLabel: is1991OrEarlier ? '1991 & earlier' : String(clamped),
    turns18Year,
    firstEligibleYear: res.firstAgeEligibleYear,
    ageIn2027: TFSA_CURRENT_YEAR - clamped,
    eligibleYearsCount: res.eligibleYearsCount,
    maxCumulativeRoom2027: res.cumulativeEligibleRoom,
    maxCumulativeThrough2026: res.cumulativeThrough2026,
    slug: `tfsa-limit-born-in-${clamped}`,
    href: `/calculators/tfsa-limit-born-in-${clamped}/`,
    rows: res.rows,
  };
}

export const ALL_TFSA_BIRTH_YEAR_SUMMARIES: TfsaBirthYearSummary[] =
  TFSA_BIRTH_YEARS_2027.map(getTfsaBirthYearSummary);

if (ALL_TFSA_BIRTH_YEAR_SUMMARIES[0].maxCumulativeRoom2027 !== TFSA_CUMULATIVE_SINCE_2009) {
  throw new Error('1991 or earlier TFSA cumulative room mismatch with TFSA_CUMULATIVE_SINCE_2009');
}
if (
  ALL_TFSA_BIRTH_YEAR_SUMMARIES[ALL_TFSA_BIRTH_YEAR_SUMMARIES.length - 1]
    .maxCumulativeRoom2027 !== TFSA_LIMIT_2027
) {
  throw new Error('2009 birth-year TFSA room mismatch with TFSA_LIMIT_2027');
}
