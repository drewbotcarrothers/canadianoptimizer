import {
  calculateIncomeTax as calculateIncomeTax2026,
  roundCents,
  type ProvinceCode,
} from './income-tax-2026';
import {
  calculateIncomeTax2027,
  PROVINCES_2027,
  PROVINCE_SLUGS,
} from './income-tax-2027';
import {
  RRSP_DOLLAR_LIMITS,
  RRSP_DOLLAR_LIMIT_2027,
  RRSP_EARNED_INCOME_FRACTION,
} from '@/data/registered-account-limits';

export type RrspTaxYear = 2026 | 2027;

export const RRSP_DOLLAR_LIMIT_2026 =
  RRSP_DOLLAR_LIMITS.find((item) => item.year === 2026)?.limit ?? 33_810;

export const RRSP_DEADLINE_2026_LABEL = 'March 1, 2027';

export type RrspRefundInput = {
  year: RrspTaxYear;
  provinceCode: ProvinceCode;
  income: number;
  contribution: number;
};

export type RrspRefundResult = {
  year: RrspTaxYear;
  provinceCode: ProvinceCode;
  provinceName: string;
  provinceSlug: string;
  grossIncome: number;
  contribution: number;
  taxableIncomeAfter: number;
  taxBefore: number;
  taxAfter: number;
  estimatedRefund: number;
  effectiveRefundRate: number;
  netOutOfPocketCost: number;
  marginalRateBefore: number;
  marginalRateAfter: number;
  rrspDollarLimit: number;
  estimatedNewRoomEarned: number;
};

export function rrspDollarLimitForYear(year: RrspTaxYear): number {
  return year === 2026 ? RRSP_DOLLAR_LIMIT_2026 : RRSP_DOLLAR_LIMIT_2027;
}

export function calculateRrspRefund({
  year,
  provinceCode,
  income,
  contribution,
}: RrspRefundInput): RrspRefundResult {
  const cleanIncome = Math.max(0, Number.isFinite(income) ? income : 0);
  const cleanContribution = Math.min(
    cleanIncome,
    Math.max(0, Number.isFinite(contribution) ? contribution : 0)
  );
  const province = PROVINCES_2027.find((item) => item.code === provinceCode);
  if (!province) {
    throw new Error(`Unknown province code: ${provinceCode}`);
  }

  const rrspDollarLimit = rrspDollarLimitForYear(year);
  const estimatedNewRoomEarned = Math.min(
    rrspDollarLimit,
    Math.round(cleanIncome * RRSP_EARNED_INCOME_FRACTION)
  );

  if (year === 2027) {
    const withoutRrsp = calculateIncomeTax2027(cleanIncome, provinceCode, {
      includePayroll: false,
      rrspDeduction: 0,
    });
    const withRrsp = calculateIncomeTax2027(cleanIncome, provinceCode, {
      includePayroll: false,
      rrspDeduction: cleanContribution,
    });
    const estimatedRefund = roundCents(Math.max(0, withoutRrsp.totalTax - withRrsp.totalTax));
    const effectiveRefundRate =
      cleanContribution > 0 ? estimatedRefund / cleanContribution : 0;
    const netOutOfPocketCost = roundCents(Math.max(0, cleanContribution - estimatedRefund));

    return {
      year,
      provinceCode,
      provinceName: province.name,
      provinceSlug: province.slug,
      grossIncome: cleanIncome,
      contribution: cleanContribution,
      taxableIncomeAfter: withRrsp.taxableIncome,
      taxBefore: withoutRrsp.totalTax,
      taxAfter: withRrsp.totalTax,
      estimatedRefund,
      effectiveRefundRate,
      netOutOfPocketCost,
      marginalRateBefore: withoutRrsp.marginalRate,
      marginalRateAfter: withRrsp.marginalRate,
      rrspDollarLimit,
      estimatedNewRoomEarned,
    };
  }

  const withoutRrsp = calculateIncomeTax2026(cleanIncome, provinceCode);
  const taxableAfter = Math.max(0, cleanIncome - cleanContribution);
  const withRrsp = calculateIncomeTax2026(taxableAfter, provinceCode);
  const estimatedRefund = roundCents(Math.max(0, withoutRrsp.totalTax - withRrsp.totalTax));
  const effectiveRefundRate =
    cleanContribution > 0 ? estimatedRefund / cleanContribution : 0;
  const netOutOfPocketCost = roundCents(Math.max(0, cleanContribution - estimatedRefund));

  return {
    year,
    provinceCode,
    provinceName: province.name,
    provinceSlug: province.slug,
    grossIncome: cleanIncome,
    contribution: cleanContribution,
    taxableIncomeAfter: taxableAfter,
    taxBefore: withoutRrsp.totalTax,
    taxAfter: withRrsp.totalTax,
    estimatedRefund,
    effectiveRefundRate,
    netOutOfPocketCost,
    marginalRateBefore: withoutRrsp.marginalRate,
    marginalRateAfter: withRrsp.marginalRate,
    rrspDollarLimit,
    estimatedNewRoomEarned,
  };
}

export const RRSP_SCENARIO_INCOMES = [50_000, 75_000, 100_000, 125_000, 150_000, 200_000] as const;
export const RRSP_SCENARIO_CONTRIBUTIONS = [5_000, 10_000, 20_000] as const;

export type ProvinceRrspSummary = {
  code: ProvinceCode;
  name: string;
  slug: string;
  pageSlug: string;
  href: string;
  refund10kAt80k2026: number;
  refund10kAt120k2026: number;
  refund10kAt80k2027: number;
  refund10kAt120k2027: number;
};

export const ALL_PROVINCE_RRSP_SUMMARIES: ProvinceRrspSummary[] = PROVINCES_2027.map((prov) => {
  const slug = PROVINCE_SLUGS[prov.code];
  const pageSlug = `${slug}-rrsp-tax-refund-calculator`;
  const r80_26 = calculateRrspRefund({
    year: 2026,
    provinceCode: prov.code,
    income: 80_000,
    contribution: 10_000,
  });
  const r120_26 = calculateRrspRefund({
    year: 2026,
    provinceCode: prov.code,
    income: 120_000,
    contribution: 10_000,
  });
  const r80_27 = calculateRrspRefund({
    year: 2027,
    provinceCode: prov.code,
    income: 80_000,
    contribution: 10_000,
  });
  const r120_27 = calculateRrspRefund({
    year: 2027,
    provinceCode: prov.code,
    income: 120_000,
    contribution: 10_000,
  });
  return {
    code: prov.code,
    name: prov.name,
    slug,
    pageSlug,
    href: `/calculators/${pageSlug}/`,
    refund10kAt80k2026: r80_26.estimatedRefund,
    refund10kAt120k2026: r120_26.estimatedRefund,
    refund10kAt80k2027: r80_27.estimatedRefund,
    refund10kAt120k2027: r120_27.estimatedRefund,
  };
});
