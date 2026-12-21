import {
  calculateIncomeTax2027,
  PROVINCES_2027,
  type ProvinceCode,
  type TaxResult2027,
} from './income-tax-2027';
import { roundCents } from './income-tax-2026';

export type HourlyWageInput = {
  hourlyRate: number;
  hoursPerWeek?: number;
  weeksPerYear?: number;
  overtimeHoursPerWeek?: number;
  provinceCode: ProvinceCode;
};

export type HourlyWageResult = {
  hourlyRate: number;
  hoursPerWeek: number;
  weeksPerYear: number;
  overtimeHoursPerWeek: number;
  totalAnnualHours: number;
  annualGross: number;
  monthlyGross: number;
  biweeklyGross: number;
  weeklyGross: number;
  annualNet: number;
  monthlyNet: number;
  biweeklyNet: number;
  weeklyNet: number;
  effectiveHourlyNet: number;
  totalIncomeTax: number;
  totalPayroll: number;
  effectiveTotalRate: number;
  marginalRate: number;
  taxResult: TaxResult2027;
};

export function calculateHourlyWage2027({
  hourlyRate,
  hoursPerWeek = 40,
  weeksPerYear = 52,
  overtimeHoursPerWeek = 0,
  provinceCode,
}: HourlyWageInput): HourlyWageResult {
  const cleanRate = Math.max(0, Number.isFinite(hourlyRate) ? hourlyRate : 0);
  const cleanHours = Math.max(0, Math.min(168, Number.isFinite(hoursPerWeek) ? hoursPerWeek : 40));
  const cleanWeeks = Math.max(1, Math.min(52, Number.isFinite(weeksPerYear) ? weeksPerYear : 52));
  const cleanOt = Math.max(
    0,
    Math.min(80, Number.isFinite(overtimeHoursPerWeek) ? overtimeHoursPerWeek : 0)
  );

  const regularGross = cleanRate * cleanHours * cleanWeeks;
  const overtimeGross = cleanRate * 1.5 * cleanOt * cleanWeeks;
  const annualGross = roundCents(regularGross + overtimeGross);
  const totalAnnualHours = (cleanHours + cleanOt) * cleanWeeks;

  const taxResult = calculateIncomeTax2027(annualGross, provinceCode, {
    includePayroll: true,
  });

  const totalPayroll = taxResult.payroll?.totalPayroll ?? 0;
  const annualNet = taxResult.afterTaxIncome;

  return {
    hourlyRate: cleanRate,
    hoursPerWeek: cleanHours,
    weeksPerYear: cleanWeeks,
    overtimeHoursPerWeek: cleanOt,
    totalAnnualHours,
    annualGross,
    monthlyGross: roundCents(annualGross / 12),
    biweeklyGross: roundCents(annualGross / 26),
    weeklyGross: roundCents(annualGross / cleanWeeks),
    annualNet,
    monthlyNet: roundCents(annualNet / 12),
    biweeklyNet: roundCents(annualNet / 26),
    weeklyNet: roundCents(annualNet / cleanWeeks),
    effectiveHourlyNet: totalAnnualHours > 0 ? roundCents(annualNet / totalAnnualHours) : 0,
    totalIncomeTax: taxResult.totalTax,
    totalPayroll,
    effectiveTotalRate: annualGross > 0 ? (taxResult.totalTax + totalPayroll) / annualGross : 0,
    marginalRate: taxResult.marginalRate,
    taxResult,
  };
}

export const HOURLY_PROVINCES: ProvinceCode[] = ['ON', 'BC', 'AB', 'QC'];
export const HOURLY_TIERS = [25, 30, 35, 40, 50] as const;

export type HourlyScenarioSummary = {
  slug: string;
  href: string;
  hourlyRate: number;
  provinceCode: ProvinceCode;
  provinceSlug: string;
  provinceName: string;
  annualGross40h: number;
  annualNet40h: number;
  biweeklyNet40h: number;
  effectiveHourlyNet40h: number;
};

export const ALL_HOURLY_SCENARIO_SUMMARIES: HourlyScenarioSummary[] = HOURLY_PROVINCES.flatMap(
  (code) => {
    const prov = PROVINCES_2027.find((item) => item.code === code)!;
    return HOURLY_TIERS.map((hourlyRate) => {
      const res = calculateHourlyWage2027({
        hourlyRate,
        hoursPerWeek: 40,
        weeksPerYear: 52,
        provinceCode: code,
      });
      const slug = `${hourlyRate}-an-hour-after-tax-${prov.slug}`;
      return {
        slug,
        href: `/calculators/${slug}/`,
        hourlyRate,
        provinceCode: code,
        provinceSlug: prov.slug,
        provinceName: prov.name,
        annualGross40h: res.annualGross,
        annualNet40h: res.annualNet,
        biweeklyNet40h: res.biweeklyNet,
        effectiveHourlyNet40h: res.effectiveHourlyNet,
      };
    });
  }
);
