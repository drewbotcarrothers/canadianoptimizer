/**
 * 2027 Canadian personal income tax, RRSP tax-savings, and payroll deduction
 * engine for all 13 provinces and territories.
 *
 * Official sources (reviewed December 2026):
 * - Federal and 12 provincial/territorial 2027 brackets, BPAs, Ontario surtax,
 *   Quebec abatement, CPP/QPP/CPP2, EI, and QPIP: CRA T4127 Payroll Deductions
 *   Formulas, 124th Edition, effective January 1, 2027 (Tables 8.1–8.8).
 * - Quebec provincial brackets and BPA: Revenu Québec 2026 rates (2027
 *   provincial brackets not yet published; labelled clearly wherever shown).
 * - EI maximum insurable earnings ($70,800) and rate (1.64%, QC 1.29%):
 *   CRA / ESDC 2027 EI premium rates and maximums.
 */

import {
  CRA_T4127_2027_URL,
  FEDERAL_BRACKETS_2027,
  JURISDICTIONS,
  ONTARIO_SURTAX_FIRST_RATE,
  ONTARIO_SURTAX_FIRST_THRESHOLD,
  ONTARIO_SURTAX_SECOND_RATE,
  ONTARIO_SURTAX_SECOND_THRESHOLD,
  QUEBEC_ABATEMENT,
  REVENU_QUEBEC_RATES_URL,
  type RateBracket,
} from '@/data/marginal-rates-2027';
import type { Bracket, ProvinceCode } from './income-tax-2026';

export { CRA_T4127_2027_URL, REVENU_QUEBEC_RATES_URL };
export type { ProvinceCode };

export const FEDERAL_BPA_2027_MAX = 16_879;
export const FEDERAL_BPA_2027_MIN = 15_214;
export const FEDERAL_BPA_2027_PHASE_START = 186_157;
export const FEDERAL_BPA_2027_PHASE_END = 265_203;
export const FEDERAL_CREDIT_RATE_2027 = 0.14;

/** 2027 Manitoba BPA phase-out (CRA T4127 Jan 2027, Chapter 2). */
export const MANITOBA_BPA_2027_MAX = 15_780;
export const MANITOBA_BPA_2027_PHASE_START = 200_000;
export const MANITOBA_BPA_2027_PHASE_END = 400_000;

/** 2027 CPP / QPP / CPP2 constants (CRA T4127 Jan 2027, Tables 8.3–8.6). */
export const CPP_2027 = {
  basicExemption: 3_500,
  ympe: 76_700,
  yampe: 87_400,
  baseRate: 0.0475,
  firstAdditionalRate: 0.01,
  tier1TotalRate: 0.0575,
  maxBase: 3_477.0,
  maxFirstAdditional: 732.0,
  maxTier1: 4_209.0,
  tier2Rate: 0.04,
  maxTier2: 428.0,
} as const;

export const QPP_2027 = {
  basicExemption: 3_500,
  ympe: 76_700,
  yampe: 87_400,
  baseRate: 0.053,
  firstAdditionalRate: 0.01,
  tier1TotalRate: 0.063,
  maxBase: 3_879.6,
  maxFirstAdditional: 732.0,
  maxTier1: 4_611.6,
  tier2Rate: 0.04,
  maxTier2: 428.0,
} as const;

/** 2027 EI & QPIP constants (CRA T4127 Jan 2027, Tables 8.7–8.8). */
export const EI_2027 = {
  maxInsurableEarnings: 70_800,
  rateNonQc: 0.0164,
  maxNonQc: 1_161.12,
  rateQc: 0.0129,
  maxQc: 913.32,
} as const;

export const QPIP_2027 = {
  maxInsurableEarnings: 106_000,
  rate: 0.0043,
  max: 455.8,
} as const;

export const PROVINCIAL_BPA_2027: Record<ProvinceCode, number | 'federal' | 'manitoba'> = {
  AB: 23_225,
  BC: 13_216,
  MB: 'manitoba',
  NB: 14_019,
  NL: 15_495,
  NS: 12_350,
  NT: 18_672,
  NU: 20_170,
  ON: 13_261,
  PE: 15_000,
  QC: 18_952, // 2026 Revenu Québec BPA (2027 not yet announced)
  SK: 21_411,
  YT: 'federal',
};

export const PROVINCE_SLUGS: Record<ProvinceCode, string> = {
  AB: 'alberta',
  BC: 'british-columbia',
  MB: 'manitoba',
  NB: 'new-brunswick',
  NL: 'newfoundland-and-labrador',
  NS: 'nova-scotia',
  NT: 'northwest-territories',
  NU: 'nunavut',
  ON: 'ontario',
  PE: 'prince-edward-island',
  QC: 'quebec',
  SK: 'saskatchewan',
  YT: 'yukon',
};

export type ProvinceSpec2027 = {
  code: ProvinceCode;
  slug: string;
  name: string;
  provincialYear: 2026 | 2027;
  provincial2027Announced: boolean;
  basic: number | 'federal' | 'manitoba';
  creditRate: number;
  brackets: Bracket[];
};

function toUpperBoundBrackets(rateBrackets: RateBracket[]): Bracket[] {
  return rateBrackets.map((item, index, list) => ({
    upTo: index + 1 < list.length ? list[index + 1].from : Number.POSITIVE_INFINITY,
    rate: item.rate,
  }));
}

export const FEDERAL_BRACKETS_2027_UPPER: Bracket[] = toUpperBoundBrackets(FEDERAL_BRACKETS_2027);

export const PROVINCES_2027: ProvinceSpec2027[] = JURISDICTIONS.map((jurisdiction) => {
  const code = jurisdiction.code as ProvinceCode;
  return {
    code,
    slug: PROVINCE_SLUGS[code],
    name: jurisdiction.name,
    provincialYear: jurisdiction.provincialYear,
    provincial2027Announced: jurisdiction.provincial2027Announced,
    basic: PROVINCIAL_BPA_2027[code],
    creditRate: jurisdiction.brackets[0].rate,
    brackets: toUpperBoundBrackets(jurisdiction.brackets),
  };
});

export function getProvince2027(code: ProvinceCode): ProvinceSpec2027 {
  const match = PROVINCES_2027.find((item) => item.code === code);
  if (!match) throw new Error(`Unknown province code: ${code}`);
  return match;
}

export function getProvinceBySlug2027(slug: string): ProvinceSpec2027 | undefined {
  return PROVINCES_2027.find((item) => item.slug === slug);
}

export function roundCents(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function taxOnBrackets2027(income: number, brackets: Bracket[]): number {
  if (income <= 0) return 0;
  let tax = 0;
  let previous = 0;
  for (const bracket of brackets) {
    const slice = Math.min(income, bracket.upTo) - previous;
    if (slice > 0) tax += slice * bracket.rate;
    if (income <= bracket.upTo) break;
    previous = bracket.upTo;
  }
  return tax;
}

export function federalBasicPersonalAmount2027(income: number): number {
  if (income <= FEDERAL_BPA_2027_PHASE_START) return FEDERAL_BPA_2027_MAX;
  if (income >= FEDERAL_BPA_2027_PHASE_END) return FEDERAL_BPA_2027_MIN;
  const fraction =
    (income - FEDERAL_BPA_2027_PHASE_START) /
    (FEDERAL_BPA_2027_PHASE_END - FEDERAL_BPA_2027_PHASE_START);
  return roundCents(
    FEDERAL_BPA_2027_MAX - (FEDERAL_BPA_2027_MAX - FEDERAL_BPA_2027_MIN) * fraction
  );
}

export function provincialBasicPersonalAmount2027(
  province: ProvinceSpec2027,
  income: number
): number {
  if (province.basic === 'federal') return federalBasicPersonalAmount2027(income);
  if (province.basic === 'manitoba') {
    if (income <= MANITOBA_BPA_2027_PHASE_START) return MANITOBA_BPA_2027_MAX;
    if (income >= MANITOBA_BPA_2027_PHASE_END) return 0;
    const fraction =
      (income - MANITOBA_BPA_2027_PHASE_START) /
      (MANITOBA_BPA_2027_PHASE_END - MANITOBA_BPA_2027_PHASE_START);
    return roundCents(MANITOBA_BPA_2027_MAX * (1 - fraction));
  }
  return province.basic;
}

export function ontarioSurtax2027(basicOntarioTax: number): number {
  if (basicOntarioTax <= ONTARIO_SURTAX_FIRST_THRESHOLD) return 0;
  const first = (basicOntarioTax - ONTARIO_SURTAX_FIRST_THRESHOLD) * ONTARIO_SURTAX_FIRST_RATE;
  const second =
    basicOntarioTax > ONTARIO_SURTAX_SECOND_THRESHOLD
      ? (basicOntarioTax - ONTARIO_SURTAX_SECOND_THRESHOLD) * ONTARIO_SURTAX_SECOND_RATE
      : 0;
  return first + second;
}

export type PayrollDeductions2027 = {
  cppBase: number;
  cppEnhanced: number;
  cpp2: number;
  cppTotal: number;
  ei: number;
  qpip: number;
  totalPayroll: number;
  /** Deduction from taxable income (enhanced CPP/QPP tier-1 + CPP2/QPP2). */
  taxableIncomeDeduction: number;
  /** Eligible base for federal/provincial non-refundable payroll tax credits. */
  creditableBaseFederal: number;
  creditableBaseProvincial: number;
};

export function calculatePayroll2027(
  employmentIncome: number,
  provinceCode: ProvinceCode
): PayrollDeductions2027 {
  const income = Math.max(0, employmentIncome);
  const isQc = provinceCode === 'QC';

  const pensionSpec = isQc ? QPP_2027 : CPP_2027;
  const tier1Earnings = Math.max(0, Math.min(income, pensionSpec.ympe) - pensionSpec.basicExemption);
  const cppBase = Math.min(pensionSpec.maxBase, roundCents(tier1Earnings * pensionSpec.baseRate));
  const cppEnhanced = Math.min(
    pensionSpec.maxFirstAdditional,
    roundCents(tier1Earnings * pensionSpec.firstAdditionalRate)
  );
  const tier2Earnings = Math.max(0, Math.min(income, pensionSpec.yampe) - pensionSpec.ympe);
  const cpp2 = Math.min(pensionSpec.maxTier2, roundCents(tier2Earnings * pensionSpec.tier2Rate));
  const cppTotal = roundCents(cppBase + cppEnhanced + cpp2);

  const eiEarnings = Math.min(income, EI_2027.maxInsurableEarnings);
  const ei = isQc
    ? Math.min(EI_2027.maxQc, roundCents(eiEarnings * EI_2027.rateQc))
    : Math.min(EI_2027.maxNonQc, roundCents(eiEarnings * EI_2027.rateNonQc));

  const qpip = isQc
    ? Math.min(QPIP_2027.max, roundCents(Math.min(income, QPIP_2027.maxInsurableEarnings) * QPIP_2027.rate))
    : 0;

  const totalPayroll = roundCents(cppTotal + ei + qpip);
  const taxableIncomeDeduction = roundCents(cppEnhanced + cpp2);
  const creditableBaseFederal = roundCents(cppBase + ei + qpip);
  const creditableBaseProvincial = isQc ? 0 : roundCents(cppBase + ei);

  return {
    cppBase,
    cppEnhanced,
    cpp2,
    cppTotal,
    ei,
    qpip,
    totalPayroll,
    taxableIncomeDeduction,
    creditableBaseFederal,
    creditableBaseProvincial,
  };
}

export type TaxCalculation2027Options = {
  /** Optional RRSP / FHSA deduction reducing taxable income. */
  rrspDeduction?: number;
  /** Include 2027 employee CPP/QPP, CPP2, EI (and QPIP in QC) payroll deductions. */
  includePayroll?: boolean;
};

export type TaxResult2027 = {
  year: 2027;
  province: ProvinceSpec2027;
  grossIncome: number;
  rrspDeduction: number;
  taxableIncome: number;
  federalBasicAmount: number;
  federalTaxBeforeCredit: number;
  federalCredit: number;
  quebecAbatement: number;
  federalTax: number;
  provincialBasicAmount: number;
  provincialTaxBeforeCredit: number;
  provincialCredit: number;
  provincialTaxBeforeSurtax: number;
  ontarioSurtax: number;
  provincialTax: number;
  totalTax: number;
  payroll: PayrollDeductions2027 | null;
  totalTaxAndPayroll: number;
  afterTaxIncome: number;
  monthlyAfterTax: number;
  biweeklyAfterTax: number;
  effectiveRate: number;
  effectiveTotalRate: number;
  marginalRate: number;
  rrspTaxSavings: number;
  rrspEffectiveSavingsRate: number;
};

function computeRawTax2027(
  taxableIncome: number,
  province: ProvinceSpec2027,
  payroll: PayrollDeductions2027 | null
) {
  const fedBasic = federalBasicPersonalAmount2027(taxableIncome);
  const fedBefore = taxOnBrackets2027(taxableIncome, FEDERAL_BRACKETS_2027_UPPER);
  const fedPayrollCredit = payroll ? payroll.creditableBaseFederal * FEDERAL_CREDIT_RATE_2027 : 0;
  const fedBpaCredit = fedBasic * FEDERAL_CREDIT_RATE_2027;
  const fedTotalCredit = fedBpaCredit + fedPayrollCredit;
  const basicFederal = Math.max(0, fedBefore - fedTotalCredit);
  const abatement = province.code === 'QC' ? basicFederal * QUEBEC_ABATEMENT : 0;
  const federalTax = basicFederal - abatement;

  const provBasic = provincialBasicPersonalAmount2027(province, taxableIncome);
  const provBefore = taxOnBrackets2027(taxableIncome, province.brackets);
  const provPayrollCredit = payroll ? payroll.creditableBaseProvincial * province.creditRate : 0;
  const provBpaCredit = provBasic * province.creditRate;
  const provTotalCredit = provBpaCredit + provPayrollCredit;
  const provBeforeSurtax = Math.max(0, provBefore - provTotalCredit);
  const surtax = province.code === 'ON' ? ontarioSurtax2027(provBeforeSurtax) : 0;
  const provincialTax = provBeforeSurtax + surtax;

  return {
    fedBasic,
    fedBefore,
    fedTotalCredit,
    abatement,
    federalTax,
    provBasic,
    provBefore,
    provTotalCredit,
    provBeforeSurtax,
    surtax,
    provincialTax,
    totalTax: federalTax + provincialTax,
  };
}

/**
 * Computes the combined marginal tax rate on the next dollar of taxable income
 * (including Federal BPA phase-out, Manitoba BPA phase-out, Ontario surtax,
 * and the Quebec federal abatement).
 */
export function marginalRateAtIncome2027(taxableIncome: number, provinceCode: ProvinceCode): number {
  const province = getProvince2027(provinceCode);
  const base = Math.max(0, taxableIncome);
  const step = 100;
  const atBase = computeRawTax2027(base, province, null).totalTax;
  const atNext = computeRawTax2027(base + step, province, null).totalTax;
  return Math.max(0, (atNext - atBase) / step);
}

export function calculateIncomeTax2027(
  grossIncome: number,
  provinceCode: ProvinceCode,
  options: TaxCalculation2027Options = {}
): TaxResult2027 {
  const province = getProvince2027(provinceCode);
  const cleanGross = Math.max(0, grossIncome);
  const rrspDeduction = Math.min(cleanGross, Math.max(0, options.rrspDeduction ?? 0));
  const includePayroll = Boolean(options.includePayroll);
  const payroll = includePayroll ? calculatePayroll2027(cleanGross, provinceCode) : null;

  const taxableIncome = Math.max(
    0,
    cleanGross - rrspDeduction - (payroll ? payroll.taxableIncomeDeduction : 0)
  );
  const base = computeRawTax2027(taxableIncome, province, payroll);

  // RRSP savings = tax without RRSP deduction minus tax with RRSP deduction
  let rrspTaxSavings = 0;
  if (rrspDeduction > 0) {
    const withoutRrspTaxable = Math.max(
      0,
      cleanGross - (payroll ? payroll.taxableIncomeDeduction : 0)
    );
    const withoutRrsp = computeRawTax2027(withoutRrspTaxable, province, payroll);
    rrspTaxSavings = Math.max(0, roundCents(withoutRrsp.totalTax - base.totalTax));
  }

  const totalTax = roundCents(base.totalTax);
  const totalTaxAndPayroll = roundCents(totalTax + (payroll ? payroll.totalPayroll : 0));
  const afterTaxIncome = roundCents(Math.max(0, cleanGross - totalTaxAndPayroll - rrspDeduction));
  const afterTaxBeforeRrsp = roundCents(Math.max(0, cleanGross - totalTaxAndPayroll));
  const effectiveAfterTax = rrspDeduction > 0 ? afterTaxBeforeRrsp : afterTaxIncome;

  return {
    year: 2027,
    province,
    grossIncome: roundCents(cleanGross),
    rrspDeduction: roundCents(rrspDeduction),
    taxableIncome: roundCents(taxableIncome),
    federalBasicAmount: roundCents(base.fedBasic),
    federalTaxBeforeCredit: roundCents(base.fedBefore),
    federalCredit: roundCents(base.fedTotalCredit),
    quebecAbatement: roundCents(base.abatement),
    federalTax: roundCents(base.federalTax),
    provincialBasicAmount: roundCents(base.provBasic),
    provincialTaxBeforeCredit: roundCents(base.provBefore),
    provincialCredit: roundCents(base.provTotalCredit),
    provincialTaxBeforeSurtax: roundCents(base.provBeforeSurtax),
    ontarioSurtax: roundCents(base.surtax),
    provincialTax: roundCents(base.provincialTax),
    totalTax,
    payroll,
    totalTaxAndPayroll,
    afterTaxIncome: effectiveAfterTax,
    monthlyAfterTax: roundCents(effectiveAfterTax / 12),
    biweeklyAfterTax: roundCents(effectiveAfterTax / 26),
    effectiveRate: cleanGross > 0 ? totalTax / cleanGross : 0,
    effectiveTotalRate: cleanGross > 0 ? totalTaxAndPayroll / cleanGross : 0,
    marginalRate: marginalRateAtIncome2027(taxableIncome, provinceCode),
    rrspTaxSavings,
    rrspEffectiveSavingsRate: rrspDeduction > 0 ? rrspTaxSavings / rrspDeduction : 0,
  };
}
