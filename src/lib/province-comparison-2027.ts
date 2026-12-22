import {
  calculateIncomeTax2027,
  getProvince2027,
  provincialBasicPersonalAmount2027,
  type ProvinceCode,
  type TaxResult2027,
} from './income-tax-2027';
import { roundCents } from './income-tax-2026';

export type ProvinceComparisonPair = {
  slug: string;
  href: string;
  codeA: ProvinceCode;
  codeB: ProvinceCode;
  nameA: string;
  nameB: string;
};

const RAW_PAIRS: Array<[ProvinceCode, ProvinceCode]> = [
  ['ON', 'AB'],
  ['ON', 'BC'],
  ['ON', 'QC'],
  ['BC', 'AB'],
  ['QC', 'AB'],
  ['BC', 'QC'],
  ['ON', 'NS'],
  ['AB', 'SK'],
  ['ON', 'MB'],
  ['ON', 'NB'],
  ['AB', 'MB'],
  ['BC', 'SK'],
];

export const PROVINCE_COMPARISON_PAIRS: ProvinceComparisonPair[] = RAW_PAIRS.map(
  ([codeA, codeB]) => {
    const provA = getProvince2027(codeA);
    const provB = getProvince2027(codeB);
    const slug = `${provA.slug}-vs-${provB.slug}-income-tax-2027`;
    return {
      slug,
      href: `/calculators/${slug}/`,
      codeA,
      codeB,
      nameA: provA.name,
      nameB: provB.name,
    };
  }
);

export type ProvinceComparisonResult = {
  income: number;
  rrspDeduction: number;
  resA: TaxResult2027;
  resB: TaxResult2027;
  bpaA: number;
  bpaB: number;
  /** Positive means Province A has higher take-home pay; negative means Province B does. */
  netDifferenceAminusB: number;
  winnerCode: ProvinceCode | 'TIE';
  winnerName: string;
  annualSavings: number;
  monthlySavings: number;
};

export function compareProvinces2027(
  codeA: ProvinceCode,
  codeB: ProvinceCode,
  income: number,
  rrspDeduction = 0
): ProvinceComparisonResult {
  const cleanIncome = Math.max(0, Number.isFinite(income) ? income : 0);
  const cleanRrsp = Math.min(cleanIncome, Math.max(0, Number.isFinite(rrspDeduction) ? rrspDeduction : 0));

  const resA = calculateIncomeTax2027(cleanIncome, codeA, {
    includePayroll: true,
    rrspDeduction: cleanRrsp,
  });
  const resB = calculateIncomeTax2027(cleanIncome, codeB, {
    includePayroll: true,
    rrspDeduction: cleanRrsp,
  });

  const bpaA = provincialBasicPersonalAmount2027(resA.province, cleanIncome);
  const bpaB = provincialBasicPersonalAmount2027(resB.province, cleanIncome);

  const netDifferenceAminusB = roundCents(resA.afterTaxIncome - resB.afterTaxIncome);
  const annualSavings = Math.abs(netDifferenceAminusB);
  const monthlySavings = roundCents(annualSavings / 12);

  let winnerCode: ProvinceCode | 'TIE' = 'TIE';
  let winnerName = 'Tie';
  if (netDifferenceAminusB > 0.005) {
    winnerCode = codeA;
    winnerName = resA.province.name;
  } else if (netDifferenceAminusB < -0.005) {
    winnerCode = codeB;
    winnerName = resB.province.name;
  }

  return {
    income: cleanIncome,
    rrspDeduction: cleanRrsp,
    resA,
    resB,
    bpaA,
    bpaB,
    netDifferenceAminusB,
    winnerCode,
    winnerName,
    annualSavings,
    monthlySavings,
  };
}

export const COMPARISON_INCOME_TIERS = [
  60_000,
  80_000,
  100_000,
  120_000,
  150_000,
  200_000,
  250_000,
] as const;

export const RRSP_INCOME_SCENARIO_PROVINCES: ProvinceCode[] = ['ON', 'BC', 'AB', 'QC'];
export const RRSP_INCOME_SCENARIO_TIERS = [60_000, 80_000, 100_000, 120_000, 150_000] as const;

export type RrspIncomeScenarioSummary = {
  slug: string;
  href: string;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  income: number;
};

export const ALL_RRSP_INCOME_SCENARIOS: RrspIncomeScenarioSummary[] =
  RRSP_INCOME_SCENARIO_PROVINCES.flatMap((code) => {
    const prov = getProvince2027(code);
    return RRSP_INCOME_SCENARIO_TIERS.map((income) => {
      const slug = `rrsp-refund-${income}-income-${prov.slug}`;
      return {
        slug,
        href: `/calculators/${slug}/`,
        provinceCode: code,
        provinceSlug: prov.slug,
        provinceName: prov.name,
        income,
      };
    });
  });
