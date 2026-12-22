/**
 * Canonical registry of interactive calculators, 2027 reference hubs,
 * provincial 2027 tax calculator routes, and high-intent salary-after-tax
 * scenario routes. Shared by /calculators/, sitemap.ts, llms.ts, search, and nav.
 */

import { PROVINCES_2027, type ProvinceCode } from '@/lib/income-tax-2027';
import { ALL_TFSA_BIRTH_YEAR_SUMMARIES } from '@/lib/tfsa-room-2027';
import { ALL_PROVINCE_RRSP_SUMMARIES } from '@/lib/rrsp-refund';
import { ALL_HOURLY_SCENARIO_SUMMARIES } from '@/lib/hourly-wage-2027';
import {
  ALL_RRSP_INCOME_SCENARIOS,
  PROVINCE_COMPARISON_PAIRS,
} from '@/lib/province-comparison-2027';

export type CalculatorEntry = {
  id: string;
  title: string;
  shortTitle: string;
  href: string;
  category: string;
  badge: string;
  description: string;
};

export const CORE_CALCULATORS: CalculatorEntry[] = [
  {
    id: 'income-tax-2027',
    title: '2027 Canadian Income Tax & RRSP Refund Calculator',
    shortTitle: '2027 Income Tax Calculator',
    href: '/blog/canada-income-tax-calculator/',
    category: 'Taxes',
    badge: 'Updated for 2027',
    description:
      'Calculate 2027 and 2026 federal + provincial tax, CPP/QPP, EI, after-tax pay, marginal rate, and RRSP tax refund across all 13 provinces and territories.',
  },
  {
    id: 'tfsa-room-2027',
    title: '2027 TFSA Contribution Room Calculator',
    shortTitle: '2027 TFSA Room Calculator',
    href: '/calculators/tfsa-contribution-room-calculator/',
    category: 'Taxes & Investing',
    badge: '$7,500 New Room',
    description:
      'Find your exact Jan 1, 2027 TFSA contribution limit by birth year (1991–2009), arrival year, prior contributions, and 2026 withdrawals (up to $116,500 cumulative).',
  },
  {
    id: 'rrsp-refund-2027',
    title: 'RRSP Tax Refund Calculator Canada (2026 & 2027)',
    shortTitle: 'RRSP Tax Refund Calculator',
    href: '/calculators/rrsp-tax-refund-calculator/',
    category: 'Taxes & Retirement',
    badge: 'Mar 1, 2027 Deadline',
    description:
      'Estimate your 2026 or 2027 RRSP tax refund, effective savings rate, net out-of-pocket cost, and marginal bracket shift across all 13 provinces and territories.',
  },
  {
    id: 'hourly-to-salary-2027',
    title: 'Hourly to Salary & Take-Home Pay Calculator (2027)',
    shortTitle: 'Hourly to Salary Calculator',
    href: '/calculators/hourly-to-salary-calculator/',
    category: 'Taxes & Earning',
    badge: '1.5x Overtime',
    description:
      'Convert hourly pay ($25–$50/hr+ and overtime) into 2027 annual, monthly, and biweekly take-home pay across all 13 provinces and territories.',
  },
  {
    id: 'cpp-ei-oas-2027',
    title: '2027 CPP, EI & OAS Clawback Calculator',
    shortTitle: 'CPP, EI & OAS Clawback',
    href: '/calculators/cpp-ei-oas-clawback-calculator/',
    category: 'Taxes & Retirement',
    badge: '2027 CRA Caps',
    description:
      'Check 2027 CPP, CPP2, EI, QPP, and QPIP max-out paycheques and estimate your 2025–2027 OAS recovery tax (clawback) above $97,801.',
  },
  {
    id: 'tfsa-rrsp-fhsa',
    title: 'TFSA vs RRSP vs FHSA Calculator',
    shortTitle: 'TFSA vs RRSP vs FHSA',
    href: '/tfsa-rrsp-fhsa-calculator/',
    category: 'Taxes & Investing',
    badge: '2027 CRA Limits',
    description:
      'Compare after-tax growth across a TFSA ($7,500 limit in 2027), RRSP ($35,390 limit), and FHSA ($8,000/yr) with automatic 2027 marginal bracket lookup.',
  },
  {
    id: 'retirement',
    title: 'Canadian Retirement Calculator (RRSP, TFSA, CPP & OAS)',
    shortTitle: 'Retirement Calculator',
    href: '/blog/canadian-retirement-calculator/',
    category: 'Retirement',
    badge: 'CPP + OAS',
    description:
      'Project retirement savings, CPP and OAS start ages (60–70), RRSP withdrawal taxes, and portfolio longevity in real dollars.',
  },
  {
    id: 'mortgage-prepayment',
    title: 'Mortgage Prepayment Calculator (Canada)',
    shortTitle: 'Mortgage Prepayment',
    href: '/blog/mortgage-prepayment-calculator/',
    category: 'Real Estate',
    badge: 'Semi-annual',
    description:
      'See how extra monthly payments or annual lump sums cut years and interest off a Canadian semi-annually compounded mortgage.',
  },
  {
    id: 'rent-vs-buy',
    title: 'Rent vs. Buy Calculator (Canada)',
    shortTitle: 'Rent vs. Buy',
    href: '/blog/rent-vs-buy-canada/',
    category: 'Real Estate',
    badge: 'Net Worth Math',
    description:
      'Compare buying a home against renting and investing the down payment and monthly savings difference over your time horizon.',
  },
  {
    id: 'credit-card-rewards',
    title: 'Canadian Credit Card Rewards Calculator',
    shortTitle: 'Credit Card Rewards',
    href: '/blog/credit-card-rewards-calculator/',
    category: 'Credit Cards',
    badge: 'Points & Cash Back',
    description:
      'Calculate net annual rewards after the annual fee across groceries, dining, gas, travel, and everyday Canadian spending.',
  },
  {
    id: 'emergency-fund',
    title: 'Canadian Emergency Fund Calculator',
    shortTitle: 'Emergency Fund',
    href: '/blog/emergency-fund-calculator-canada/',
    category: 'Budgeting & Saving',
    badge: 'Cash Buffer',
    description:
      'Size your emergency cash reserve in months of essential household expenses and compare HISA yields.',
  },
  {
    id: 'inflation-calculator',
    title: 'Canada Inflation Calculator: CPI & Purchasing Power',
    shortTitle: 'Inflation Calculator',
    href: '/calculators/inflation-calculator/',
    category: 'Budgeting & Saving',
    badge: 'CPI 1914–2026',
    description:
      'Convert past Canadian dollars with Statistics Canada CPI from 1914, check a raise against inflation, and reverse-calculate what today’s dollars were worth.',
  },
];

export const REFERENCE_HUBS: CalculatorEntry[] = [
  {
    id: 'marginal-rates-2027',
    title: '2027 Combined Marginal Tax Rates by Province',
    shortTitle: '2027 Marginal Tax Rates',
    href: '/2027-combined-marginal-tax-rates/',
    category: 'Taxes',
    badge: '13 Jurisdictions',
    description:
      'Official 2027 CRA T4127 federal and provincial combined brackets for every province and territory, including Ontario surtax and Quebec abatement.',
  },
  {
    id: 'contribution-limits-2027',
    title: '2027 TFSA, RRSP, FHSA & RESP Contribution Limits',
    shortTitle: '2027 Contribution Limits',
    href: '/2027-contribution-limits/',
    category: 'Taxes & Investing',
    badge: 'CRA Confirmed',
    description:
      'Confirmed 2027 TFSA limit ($7,500; $116,500 cumulative since 2009), RRSP limit ($35,390), FHSA ($8,000/$40,000), and RESP lifetime limits.',
  },
  {
    id: 'tax-checklist-2027',
    title: '2027 Canadian Tax & TFSA/RRSP Optimization Checklist',
    shortTitle: 'Free 2027 Tax Checklist',
    href: '/2027-tax-checklist/',
    category: 'Free Checklist + PDF',
    badge: 'Free PDF',
    description:
      'Interactive 16-step 2027 tax checklist and printable 2-page PDF covering Jan 1 TFSA reset, March 1 RRSP deadline, April 30 filing, and CPP/EI caps.',
  },
];

export type ProvincialCalculatorPage = {
  kind: 'province';
  slug: string;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  href: string;
};

export type SalaryScenarioPage = {
  kind: 'salary';
  slug: string;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  salary: number;
  href: string;
};

export type TfsaBirthYearPage = {
  kind: 'tfsa-birth-year';
  slug: string;
  birthYear: number;
  label: string;
  maxCumulativeRoom2027: number;
  href: string;
};

export type RrspProvincePage = {
  kind: 'rrsp-province';
  slug: string;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  href: string;
};

export type HourlyScenarioPage = {
  kind: 'hourly';
  slug: string;
  hourlyRate: number;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  href: string;
};

export type RrspIncomeScenarioPage = {
  kind: 'rrsp-income';
  slug: string;
  income: number;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  href: string;
};

export type ProvinceComparisonPage = {
  kind: 'province-comparison';
  slug: string;
  codeA: ProvinceCode;
  codeB: ProvinceCode;
  nameA: string;
  nameB: string;
  href: string;
};

export type DynamicCalculatorPage =
  | ProvincialCalculatorPage
  | SalaryScenarioPage
  | TfsaBirthYearPage
  | RrspProvincePage
  | HourlyScenarioPage
  | RrspIncomeScenarioPage
  | ProvinceComparisonPage;

export const PROVINCIAL_CALCULATOR_PAGES: ProvincialCalculatorPage[] = PROVINCES_2027.map((prov) => ({
  kind: 'province',
  slug: `${prov.slug}-income-tax-calculator`,
  provinceCode: prov.code,
  provinceSlug: prov.slug,
  provinceName: prov.name,
  href: `/calculators/${prov.slug}-income-tax-calculator/`,
}));

/** High-volume salary-after-tax pages for Canada's 4 largest provinces. */
const SALARY_PROVINCES: ProvinceCode[] = ['ON', 'BC', 'AB', 'QC'];
const SALARY_TIERS = [60_000, 80_000, 100_000, 120_000, 150_000] as const;

export const SALARY_SCENARIO_PAGES: SalaryScenarioPage[] = SALARY_PROVINCES.flatMap((code) => {
  const prov = PROVINCES_2027.find((item) => item.code === code)!;
  return SALARY_TIERS.map((salary) => ({
    kind: 'salary' as const,
    slug: `${salary}-after-tax-${prov.slug}`,
    provinceCode: code,
    provinceSlug: prov.slug,
    provinceName: prov.name,
    salary,
    href: `/calculators/${salary}-after-tax-${prov.slug}/`,
  }));
});

/** 19 high-intent 2027 TFSA contribution room pages by birth year (1991–2009). */
export const TFSA_BIRTH_YEAR_PAGES: TfsaBirthYearPage[] = ALL_TFSA_BIRTH_YEAR_SUMMARIES.map(
  (item) => ({
    kind: 'tfsa-birth-year',
    slug: item.slug,
    birthYear: item.birthYear,
    label: item.label,
    maxCumulativeRoom2027: item.maxCumulativeRoom2027,
    href: item.href,
  })
);

/** 13 provincial RRSP tax refund pages for 2026 (March 1, 2027 deadline) and 2027. */
export const RRSP_PROVINCE_PAGES: RrspProvincePage[] = ALL_PROVINCE_RRSP_SUMMARIES.map(
  (item) => ({
    kind: 'rrsp-province',
    slug: item.pageSlug,
    provinceCode: item.code,
    provinceSlug: item.slug,
    provinceName: item.name,
    href: item.href,
  })
);

/** 20 hourly wage after-tax pages ($25–$50/hr across ON, BC, AB, QC). */
export const HOURLY_SCENARIO_PAGES: HourlyScenarioPage[] = ALL_HOURLY_SCENARIO_SUMMARIES.map(
  (item) => ({
    kind: 'hourly',
    slug: item.slug,
    hourlyRate: item.hourlyRate,
    provinceCode: item.provinceCode,
    provinceSlug: item.provinceSlug,
    provinceName: item.provinceName,
    href: item.href,
  })
);

/** 20 RRSP refund pages by province and income ($60k–$150k across ON, BC, AB, QC). */
export const RRSP_INCOME_SCENARIO_PAGES: RrspIncomeScenarioPage[] = ALL_RRSP_INCOME_SCENARIOS.map(
  (item) => ({
    kind: 'rrsp-income',
    slug: item.slug,
    income: item.income,
    provinceCode: item.provinceCode,
    provinceSlug: item.provinceSlug,
    provinceName: item.provinceName,
    href: item.href,
  })
);

/** 12 high-intent 2027 province-vs-province tax comparison pages. */
export const PROVINCE_COMPARISON_PAGES: ProvinceComparisonPage[] = PROVINCE_COMPARISON_PAIRS.map(
  (item) => ({
    kind: 'province-comparison',
    slug: item.slug,
    codeA: item.codeA,
    codeB: item.codeB,
    nameA: item.nameA,
    nameB: item.nameB,
    href: item.href,
  })
);

export const ALL_DYNAMIC_CALCULATOR_PAGES: DynamicCalculatorPage[] = [
  ...PROVINCIAL_CALCULATOR_PAGES,
  ...SALARY_SCENARIO_PAGES,
  ...TFSA_BIRTH_YEAR_PAGES,
  ...RRSP_PROVINCE_PAGES,
  ...HOURLY_SCENARIO_PAGES,
  ...RRSP_INCOME_SCENARIO_PAGES,
  ...PROVINCE_COMPARISON_PAGES,
];

export function findDynamicCalculatorPage(slug: string): DynamicCalculatorPage | undefined {
  return ALL_DYNAMIC_CALCULATOR_PAGES.find((item) => item.slug === slug);
}
