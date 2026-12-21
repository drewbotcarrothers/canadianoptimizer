import {
  calculatePayroll2027,
  CPP_2027,
  EI_2027,
  QPIP_2027,
  QPP_2027,
  type PayrollDeductions2027,
  type ProvinceCode,
} from './income-tax-2027';
import { roundCents } from './income-tax-2026';

export type OasIncomeYear = 2025 | 2026 | 2027;

/**
 * Official OAS recovery tax minimum net world income thresholds:
 * - 2025 income (July 2026–June 2027 recovery): $93,454 (Service Canada / CRA)
 * - 2026 income (July 2027–June 2028 recovery): $95,323
 * - 2027 income (July 2028–June 2029 recovery): $97,801 (2.6% CRA indexation)
 */
export const OAS_CLAWBACK_THRESHOLDS: Record<OasIncomeYear, number> = {
  2025: 93_454,
  2026: 95_323,
  2027: 97_801,
};

export const OAS_RECOVERY_RATE = 0.15;

/** Q1 2027 maximum monthly OAS reference amounts (Service Canada, +0.4% Jan–Mar 2027). */
export const OAS_MAX_MONTHLY_65_74_Q1_2027 = 765.55;
export const OAS_MAX_MONTHLY_75_PLUS_Q1_2027 = 842.11;

export type OasClawbackInput = {
  incomeYear: OasIncomeYear;
  netWorldIncome: number;
  annualOasReceived: number;
};

export type OasClawbackResult = {
  incomeYear: OasIncomeYear;
  threshold: number;
  netWorldIncome: number;
  annualOasReceived: number;
  excessIncome: number;
  annualClawback: number;
  monthlyClawback: number;
  netOasKept: number;
  percentClawedBack: number;
  fullClawbackIncome: number;
};

export function calculateOasClawback({
  incomeYear,
  netWorldIncome,
  annualOasReceived,
}: OasClawbackInput): OasClawbackResult {
  const threshold = OAS_CLAWBACK_THRESHOLDS[incomeYear];
  const cleanIncome = Math.max(0, Number.isFinite(netWorldIncome) ? netWorldIncome : 0);
  const cleanOas = Math.max(0, Number.isFinite(annualOasReceived) ? annualOasReceived : 0);

  const excessIncome = Math.max(0, roundCents(cleanIncome - threshold));
  const rawClawback = roundCents(excessIncome * OAS_RECOVERY_RATE);
  const annualClawback = Math.min(cleanOas, rawClawback);
  const monthlyClawback = roundCents(annualClawback / 12);
  const netOasKept = roundCents(Math.max(0, cleanOas - annualClawback));
  const percentClawedBack = cleanOas > 0 ? annualClawback / cleanOas : 0;
  const fullClawbackIncome = roundCents(threshold + cleanOas / OAS_RECOVERY_RATE);

  return {
    incomeYear,
    threshold,
    netWorldIncome: cleanIncome,
    annualOasReceived: cleanOas,
    excessIncome,
    annualClawback,
    monthlyClawback,
    netOasKept,
    percentClawedBack,
    fullClawbackIncome,
  };
}

export type PayrollScheduleSummary = {
  provinceCode: ProvinceCode;
  grossIncome: number;
  payroll: PayrollDeductions2027;
  /** Biweekly paycheque number (1–26) when base CPP/QPP maxes out, or null if not maxed. */
  cppMaxPaycheque: number | null;
  /** Biweekly paycheque number (1–26) when EI maxes out, or null if not maxed. */
  eiMaxPaycheque: number | null;
  biweeklyGross: number;
  biweeklyTakeHomeBeforeMax: number;
  biweeklyTakeHomeAfterMax: number;
};

export function calculatePayrollSchedule2027(
  grossIncome: number,
  provinceCode: ProvinceCode
): PayrollScheduleSummary {
  const cleanGross = Math.max(0, Number.isFinite(grossIncome) ? grossIncome : 0);
  const payroll = calculatePayroll2027(cleanGross, provinceCode);
  const isQc = provinceCode === 'QC';
  const ympe = isQc ? QPP_2027.ympe : CPP_2027.ympe;
  const eiMaxInsurable = EI_2027.maxInsurableEarnings;

  const biweeklyGross = roundCents(cleanGross / 26);

  const cppMaxPaycheque =
    cleanGross > ympe ? Math.min(26, Math.ceil((ympe / cleanGross) * 26)) : null;
  const eiMaxPaycheque =
    cleanGross > eiMaxInsurable
      ? Math.min(26, Math.ceil((eiMaxInsurable / cleanGross) * 26))
      : null;

  const cppRate = isQc ? QPP_2027.tier1TotalRate : CPP_2027.tier1TotalRate;
  const cppExemptionPerPay = (isQc ? QPP_2027.basicExemption : CPP_2027.basicExemption) / 26;
  const perPayCpp = Math.max(0, (biweeklyGross - cppExemptionPerPay) * cppRate);
  const eiRate = isQc ? EI_2027.rateQc : EI_2027.rateNonQc;
  const perPayEi = biweeklyGross * eiRate;
  const perPayQpip = isQc ? biweeklyGross * QPIP_2027.rate : 0;

  const biweeklyTakeHomeBeforeMax = roundCents(
    Math.max(0, biweeklyGross - perPayCpp - perPayEi - perPayQpip)
  );
  const biweeklyTakeHomeAfterMax = roundCents(biweeklyGross);

  return {
    provinceCode,
    grossIncome: cleanGross,
    payroll,
    cppMaxPaycheque,
    eiMaxPaycheque,
    biweeklyGross,
    biweeklyTakeHomeBeforeMax,
    biweeklyTakeHomeAfterMax,
  };
}
