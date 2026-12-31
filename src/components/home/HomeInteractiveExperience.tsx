'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  PROVINCES_2027,
  calculateIncomeTax2027,
  type ProvinceCode,
} from '@/lib/income-tax-2027';
import { PROVINCE_COMPARISON_PAIRS } from '@/lib/province-comparison-2027';
import {
  trackHomeCalculatorInteract,
  trackHomeTabSwitch,
} from '@/lib/analytics';

const STORAGE_KEY = 'co_pref_province';
const INCOME_PRESETS = [60_000, 85_000, 100_000, 150_000, 200_000] as const;
const RRSP_PRESETS = [0, 5_000, 10_000] as const;

type GoalId = 'taxes' | 'accounts' | 'pay' | 'retirement' | 'home';

type GoalCard = {
  badge: string;
  title: string;
  desc: string;
  href: string;
};

const GOAL_TABS: Array<{ id: GoalId; icon: string; label: string }> = [
  { id: 'taxes', icon: '🧾', label: 'Lower 2027 Taxes' },
  { id: 'accounts', icon: '🏦', label: 'TFSA / RRSP / FHSA' },
  { id: 'pay', icon: '💼', label: 'Pay & Provinces' },
  { id: 'retirement', icon: '🏖️', label: 'Retirement & OAS' },
  { id: 'home', icon: '🏠', label: 'Home & Credit Cards' },
];

const VALID_PROVINCE_CODES = new Set<ProvinceCode>(
  PROVINCES_2027.map((p) => p.code)
);

const provinceListeners = new Set<() => void>();
let memoryProvince: ProvinceCode | null = null;

function subscribeProvince(listener: () => void): () => void {
  provinceListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    provinceListeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

function getClientProvinceSnapshot(): ProvinceCode {
  if (memoryProvince && VALID_PROVINCE_CODES.has(memoryProvince)) {
    return memoryProvince;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ProvinceCode | null;
    if (saved && VALID_PROVINCE_CODES.has(saved)) {
      memoryProvince = saved;
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing modes.
  }
  return 'ON';
}

function getServerProvinceSnapshot(): ProvinceCode {
  return 'ON';
}

function writeStoredProvince(next: ProvinceCode): void {
  memoryProvince = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors.
  }
  provinceListeners.forEach((listener) => listener());
}

function formatCAD(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-CA')}`;
}

function findComparisonForProvince(code: ProvinceCode) {
  return (
    PROVINCE_COMPARISON_PAIRS.find(
      (pair) => pair.codeA === code || pair.codeB === code
    ) ?? null
  );
}

type HomeInteractiveExperienceProps = {
  totalPosts: number;
};

export default function HomeInteractiveExperience({
  totalPosts,
}: HomeInteractiveExperienceProps) {
  const province = useSyncExternalStore(
    subscribeProvince,
    getClientProvinceSnapshot,
    getServerProvinceSnapshot
  );
  const [income, setIncome] = useState<number>(100_000);
  const [incomeInput, setIncomeInput] = useState<string>('100000');
  const [rrsp, setRrsp] = useState<number>(5_000);
  const [activeGoal, setActiveGoal] = useState<GoalId>('taxes');
  const incomeDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (incomeDebounceRef.current) clearTimeout(incomeDebounceRef.current);
    };
  }, []);

  const baseResult = useMemo(
    () =>
      calculateIncomeTax2027(income, province, {
        includePayroll: true,
        rrspDeduction: 0,
      }),
    [income, province]
  );

  const rrspResult = useMemo(
    () =>
      rrsp > 0
        ? calculateIncomeTax2027(income, province, {
            includePayroll: true,
            rrspDeduction: rrsp,
          })
        : null,
    [income, province, rrsp]
  );

  const provSpec = baseResult.province;
  const payrollTotal = baseResult.payroll?.totalPayroll ?? 0;
  const rrspRefund = rrspResult?.rrspTaxSavings ?? 0;
  const netPct = income > 0 ? Math.min(100, (baseResult.afterTaxIncome / income) * 100) : 0;
  const taxPct = income > 0 ? Math.min(100 - netPct, (baseResult.totalTax / income) * 100) : 0;
  const payrollPct = Math.max(0, 100 - netPct - taxPct);

  const comparisonPair = useMemo(
    () => findComparisonForProvince(province),
    [province]
  );

  const compareHref = comparisonPair
    ? comparisonPair.href
    : '/2027-combined-marginal-tax-rates/';
  const compareShortLabel = comparisonPair
    ? `${comparisonPair.codeA} vs. ${comparisonPair.codeB}`
    : 'All 13 provinces';
  const compareCardTitle = comparisonPair
    ? `${comparisonPair.nameA} vs. ${comparisonPair.nameB} Tax`
    : 'Compare All 13 Provinces (2027)';

  const handleProvinceChange = (next: ProvinceCode) => {
    writeStoredProvince(next);
    trackHomeCalculatorInteract({
      control: 'province',
      province: next,
      income,
      rrsp,
    });
  };

  const handleIncomePreset = (preset: number) => {
    setIncome(preset);
    setIncomeInput(String(preset));
    trackHomeCalculatorInteract({
      control: 'income_preset',
      province,
      income: preset,
      rrsp,
    });
  };

  const handleIncomeInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '');
    setIncomeInput(digitsOnly);
    const parsed = digitsOnly === '' ? 0 : Math.min(2_000_000, Number(digitsOnly));
    if (Number.isFinite(parsed)) {
      setIncome(parsed);
      if (incomeDebounceRef.current) clearTimeout(incomeDebounceRef.current);
      incomeDebounceRef.current = setTimeout(() => {
        trackHomeCalculatorInteract({
          control: 'income_input',
          province,
          income: parsed,
          rrsp,
        });
      }, 650);
    }
  };

  const handleRrspSelect = (amount: number) => {
    setRrsp(amount);
    trackHomeCalculatorInteract({
      control: 'rrsp_toggle',
      province,
      income,
      rrsp: amount,
    });
  };

  const handleGoalSelect = (goal: GoalId) => {
    setActiveGoal(goal);
    trackHomeTabSwitch({
      tab_group: 'goal_router',
      tab_name: goal,
      province,
    });
  };

  const goalCards = useMemo<GoalCard[]>(() => {
    switch (activeGoal) {
      case 'taxes':
        return [
          {
            badge: '2027 Calculator',
            title: `${provSpec.name} 2027 Tax Calculator`,
            desc: 'Full federal + provincial tax, CPP/QPP, EI, surtax, and net paycheque breakdown.',
            href: `/calculators/${provSpec.slug}-income-tax-calculator/`,
          },
          {
            badge: 'Mar 1 Deadline',
            title: `${provSpec.name} RRSP Refund Calculator`,
            desc: 'See your exact tax savings and marginal bracket drop on every dollar contributed.',
            href: `/calculators/${provSpec.slug}-rrsp-tax-refund-calculator/`,
          },
          {
            badge: '13 Jurisdictions',
            title: '2027 Combined Marginal Tax Rates',
            desc: 'Official CRA T4127 brackets for every province and territory in one table.',
            href: '/2027-combined-marginal-tax-rates/',
          },
          {
            badge: 'Free PDF',
            title: '2027 Canadian Tax Checklist',
            desc: '16-step optimization plan from Jan 1 TFSA reset through April 30 T1 filing.',
            href: '/2027-tax-checklist/',
          },
        ];
      case 'accounts':
        return [
          {
            badge: '$7,500 New Room',
            title: '2027 TFSA Room by Birth Year',
            desc: 'Exact Jan 1, 2027 cumulative limit (up to $116,500) for 1991–2009 births.',
            href: '/calculators/tfsa-contribution-room-calculator/',
          },
          {
            badge: 'Account Order',
            title: 'TFSA vs. RRSP vs. FHSA Calculator',
            desc: 'Compare after-tax growth with automatic 2027 marginal bracket lookup.',
            href: '/tfsa-rrsp-fhsa-calculator/',
          },
          {
            badge: 'CRA Confirmed',
            title: '2027 Contribution Limits Hub',
            desc: 'All confirmed 2027 TFSA ($7,500), RRSP ($35,390), FHSA ($8,000), and RESP caps.',
            href: '/2027-contribution-limits/',
          },
          {
            badge: 'Tax Slip Guide',
            title: 'RRSP Contribution Receipt Explained',
            desc: 'First 60 days vs. rest of year, Schedule 7, Line 24500, and Line 20800 rules.',
            href: '/blog/rrsp-contribution-receipt-explained-canada/',
          },
        ];
      case 'pay':
        return [
          {
            badge: '1.5x Overtime',
            title: 'Hourly to Salary Calculator (2027)',
            desc: 'Convert $25–$50+/hr plus overtime into annual, monthly, and biweekly take-home pay.',
            href: '/calculators/hourly-to-salary-calculator/',
          },
          {
            badge: 'Relocation Math',
            title: compareCardTitle,
            desc: 'Side-by-side 2027 after-tax pay comparison across income tiers from $60K to $250K.',
            href: compareHref,
          },
          {
            badge: '2027 CRA Caps',
            title: 'CPP, CPP2 & EI Max-Out Paycheques',
            desc: 'See which paycheque your 2027 CPP/QPP and EI deductions stop for the year.',
            href: '/calculators/cpp-ei-oas-clawback-calculator/',
          },
          {
            badge: 'CPI 1914–2026',
            title: 'Canada Inflation & Raise Calculator',
            desc: 'Check whether your 2027 pay raise beat Statistics Canada CPI inflation.',
            href: '/calculators/inflation-calculator/',
          },
        ];
      case 'retirement':
        return [
          {
            badge: 'CPP + OAS',
            title: 'Canadian Retirement Calculator',
            desc: 'Project RRSP, TFSA, CPP/OAS start ages (60–70), withdrawal taxes, and longevity.',
            href: '/blog/canadian-retirement-calculator/',
          },
          {
            badge: '$97,801 Threshold',
            title: '2027 OAS Clawback Calculator',
            desc: 'Estimate your 15% OAS recovery tax and see how income smoothing lowers it.',
            href: '/calculators/cpp-ei-oas-clawback-calculator/',
          },
          {
            badge: 'Pension Rules',
            title: 'LIRA vs. LIF in Canada',
            desc: 'Locked-in pension transfer rules, minimum withdrawals, and federal/provincial caps.',
            href: '/blog/lira-vs-lif-canada/',
          },
          {
            badge: 'Spouse Rules',
            title: 'Workplace Survivor Pension: 60% Rule',
            desc: 'How joint-and-survivor elections and waivers work under OSFI and FSRA rules.',
            href: '/blog/workplace-survivor-pension-canada/',
          },
        ];
      case 'home':
        return [
          {
            badge: 'Semi-Annual',
            title: 'Mortgage Prepayment Calculator',
            desc: 'See how extra monthly payments or annual lump sums cut years off your mortgage.',
            href: '/blog/mortgage-prepayment-calculator/',
          },
          {
            badge: 'Net Worth Math',
            title: 'Rent vs. Buy Calculator (Canada)',
            desc: 'Compare buying a home against renting and investing the down payment difference.',
            href: '/blog/rent-vs-buy-canada/',
          },
          {
            badge: 'Points & Cash',
            title: 'Credit Card Rewards Calculator',
            desc: 'Calculate net annual rewards after annual fees across Canadian spending categories.',
            href: '/blog/credit-card-rewards-calculator/',
          },
          {
            badge: 'Cash Buffer',
            title: 'Emergency Fund Calculator',
            desc: 'Size your essential household reserve in months and compare Canadian HISA yields.',
            href: '/blog/emergency-fund-calculator-canada/',
          },
        ];
    }
  }, [activeGoal, compareCardTitle, compareHref, provSpec.name, provSpec.slug]);

  return (
    <>
      {/* Section 1: Split Hero + Instant 2027 Tax & Paycheque Snapshot */}
      <section className="bg-light-slate border-b border-gray-200 py-10 lg:py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-canadian-red text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                <span aria-hidden="true">🇨🇦</span>
                <span>Updated for 2027 CRA T4127 Brackets &amp; Limits</span>
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-charcoal leading-[1.12] tracking-tight">
                Keep More of Your <span className="text-canadian-red">2027 Canadian</span> Paycheque.
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                Run your exact 2027 provincial take-home pay, RRSP tax refund, and TFSA room in seconds—backed by CRA T4127 formulas and {totalPosts} practical Canadian guides.
              </p>

              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
                data-ga-section="hero_cta"
                data-ga-province={province}
              >
                <Button
                  variant="primary"
                  href="/calculators/"
                  className="text-sm sm:text-base px-6 py-3 whitespace-nowrap"
                >
                  Explore 2027 Calculators &rarr;
                </Button>
                <Button
                  variant="secondary"
                  href="/2027-tax-checklist/"
                  className="text-sm sm:text-base px-6 py-3 whitespace-nowrap"
                >
                  Free 2027 Tax Checklist
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-gray-500 font-medium">
                <span>✓ All 13 provinces &amp; territories</span>
                <span>✓ 100% free, no login required</span>
                <span>✓ Written by Andrew</span>
              </div>
            </div>

            {/* Hero Right Column: Live 2027 Mini Calculator */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-gray-100">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-canadian-red">
                      Instant 2027 Snapshot
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-charcoal">
                      Estimate Your Take-Home &amp; RRSP Refund
                    </h2>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 shrink-0">
                    {province} &middot; 2027
                  </span>
                </div>

                {/* Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label
                      htmlFor="home-calc-province"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Province / Territory
                    </label>
                    <select
                      id="home-calc-province"
                      value={province}
                      onChange={(e) => handleProvinceChange(e.target.value as ProvinceCode)}
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-canadian-red/20 focus:border-canadian-red"
                    >
                      {PROVINCES_2027.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="home-calc-income"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Annual Employment Income
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">
                        $
                      </span>
                      <input
                        id="home-calc-income"
                        type="text"
                        inputMode="numeric"
                        value={incomeInput}
                        onChange={(e) => handleIncomeInputChange(e.target.value)}
                        aria-label="Annual employment income in Canadian dollars"
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-7 pr-3 py-2 text-sm font-semibold text-charcoal tabular-nums focus:outline-none focus:ring-2 focus:ring-canadian-red/20 focus:border-canadian-red"
                      />
                    </div>
                  </div>
                </div>

                {/* Presets + RRSP Quick Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Income presets">
                    {INCOME_PRESETS.map((preset) => {
                      const active = income === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleIncomePreset(preset)}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors ${
                            active
                              ? 'border-canadian-red bg-red-50 text-canadian-red'
                              : 'border-gray-200 text-gray-700 hover:border-canadian-red'
                          }`}
                        >
                          ${preset / 1000}K
                        </button>
                      );
                    })}
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs" role="group" aria-label="RRSP contribution estimate">
                    <span className="text-gray-500 font-medium">RRSP:</span>
                    {RRSP_PRESETS.map((amt) => {
                      const active = rrsp === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => handleRrspSelect(amt)}
                          className={`px-2 py-0.5 rounded-md border font-semibold transition-colors ${
                            active
                              ? 'border-canadian-red bg-red-50 text-canadian-red'
                              : 'border-gray-200 text-gray-600 hover:border-canadian-red'
                          }`}
                        >
                          {amt === 0 ? '$0' : `$${amt / 1000}K`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Outputs */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="rounded-xl bg-light-slate border border-gray-100 p-3.5">
                    <div className="text-xs text-gray-500 font-medium">2027 Take-Home Pay</div>
                    <div className="text-xl sm:text-2xl font-extrabold text-charcoal tabular-nums">
                      {formatCAD(baseResult.afterTaxIncome)}
                    </div>
                    <div className="text-xs text-gray-600 font-medium tabular-nums">
                      {formatCAD(baseResult.biweeklyAfterTax)} biweekly
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50/80 border border-emerald-100 p-3.5">
                    <div className="text-xs text-emerald-900 font-semibold">
                      {rrsp > 0
                        ? `Est. RRSP Refund (${formatCAD(rrsp)})`
                        : 'RRSP Refund ($0 selected)'}
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 tabular-nums">
                      {formatCAD(rrspRefund)}
                    </div>
                    <div className="text-xs text-emerald-900/80 font-medium tabular-nums">
                      {(baseResult.marginalRate * 100).toFixed(2)}% marginal &middot;{' '}
                      {(baseResult.effectiveRate * 100).toFixed(1)}% avg
                    </div>
                  </div>
                </div>

                {/* Visual Breakdown Bar */}
                <div className="mb-4">
                  <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-gray-100">
                    <div
                      className="bg-emerald-500 transition-all duration-300"
                      style={{ width: `${netPct.toFixed(1)}%` }}
                    />
                    <div
                      className="bg-canadian-red transition-all duration-300"
                      style={{ width: `${taxPct.toFixed(1)}%` }}
                    />
                    <div
                      className="bg-slate-400 transition-all duration-300"
                      style={{ width: `${payrollPct.toFixed(1)}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 mt-1.5 text-xs text-gray-600 tabular-nums">
                    <span>
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1" />
                      Keep {netPct.toFixed(1)}%
                    </span>
                    <span>
                      <span className="inline-block w-2 h-2 rounded-full bg-canadian-red mr-1" />
                      Tax {formatCAD(baseResult.totalTax)}
                    </span>
                    <span>
                      <span className="inline-block w-2 h-2 rounded-full bg-slate-400 mr-1" />
                      {province === 'QC' ? 'QPP/EI/QPIP' : 'CPP/EI'} {formatCAD(payrollTotal)}
                    </span>
                  </div>
                </div>

                {/* Personalized Next-Click Deep Links */}
                <div
                  className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5"
                  data-ga-section="hero_widget_cta"
                  data-ga-province={province}
                >
                  <Link
                    href={`/calculators/${provSpec.slug}-income-tax-calculator/`}
                    className="bg-canadian-red hover:bg-canadian-red-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg text-center transition-colors"
                  >
                    Full {provSpec.name} 2027 Breakdown &rarr;
                  </Link>
                  <div className="flex items-center justify-center sm:justify-end gap-3 text-xs font-semibold">
                    <Link
                      href={compareHref}
                      className="text-canadian-red hover:underline"
                    >
                      {compareShortLabel} &rarr;
                    </Link>
                    <Link
                      href={`/calculators/${provSpec.slug}-rrsp-tax-refund-calculator/`}
                      className="text-gray-700 hover:text-canadian-red hover:underline"
                    >
                      {province} RRSP Calc &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 2027 CRA Numbers at a Glance */}
      <section
        aria-label="2027 CRA contribution limits and thresholds"
        className="bg-white border-b border-gray-200 py-5"
        data-ga-section="numbers_bar"
        data-ga-province={province}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red hover:bg-red-50/30 transition-all group"
            >
              <div className="text-xs font-semibold text-gray-500">2027 TFSA Limit</div>
              <div className="text-lg sm:text-xl font-extrabold text-charcoal group-hover:text-canadian-red tabular-nums">
                $7,500
              </div>
              <div className="text-xs text-gray-600">$116,500 total since 2009 &rarr;</div>
            </Link>

            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red hover:bg-red-50/30 transition-all group"
            >
              <div className="text-xs font-semibold text-gray-500">2027 RRSP Max</div>
              <div className="text-lg sm:text-xl font-extrabold text-charcoal group-hover:text-canadian-red tabular-nums">
                $35,390
              </div>
              <div className="text-xs text-gray-600">Mar 1, 2027 deadline &rarr;</div>
            </Link>

            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red hover:bg-red-50/30 transition-all group"
            >
              <div className="text-xs font-semibold text-gray-500">FHSA Annual Cap</div>
              <div className="text-lg sm:text-xl font-extrabold text-charcoal group-hover:text-canadian-red tabular-nums">
                $8,000/yr
              </div>
              <div className="text-xs text-gray-600">$40,000 lifetime cap &rarr;</div>
            </Link>

            <Link
              href="/calculators/cpp-ei-oas-clawback-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red hover:bg-red-50/30 transition-all group"
            >
              <div className="text-xs font-semibold text-gray-500">2027 OAS Clawback</div>
              <div className="text-lg sm:text-xl font-extrabold text-charcoal group-hover:text-canadian-red tabular-nums">
                $97,801
              </div>
              <div className="text-xs text-gray-600">Check CPP/EI &amp; OAS &rarr;</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: "What Are You Optimizing Today?" 5-Tab Goal Router */}
      <section className="bg-white border-b border-gray-200 py-14">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-canadian-red">
                Start With Your Goal
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                What Are You Optimizing Today?
              </h2>
            </div>
            <Link
              href="/calculators/"
              data-ga-section="goal_router_all"
              data-ga-province={province}
              className="text-sm font-semibold text-canadian-red hover:text-canadian-red-hover inline-flex items-center gap-1 group"
            >
              View all 12 calculators &amp; 88+ scenario pages
              <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-3 mb-6 border-b border-gray-100"
            role="tablist"
            aria-label="Optimization goals"
          >
            {GOAL_TABS.map((tab) => {
              const active = activeGoal === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleGoalSelect(tab.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm transition-colors ${
                    active
                      ? 'font-bold bg-canadian-red text-white shadow-sm'
                      : 'font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span aria-hidden="true" className="mr-1.5">
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
            data-ga-section={`goal_router_${activeGoal}`}
            data-ga-province={province}
          >
            {goalCards.map((card) => (
              <Link
                key={card.href + card.title}
                href={card.href}
                className="group p-5 rounded-xl border border-gray-200 bg-light-slate/70 hover:bg-white hover:border-canadian-red/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-0.5 rounded-full mb-3">
                    {card.badge}
                  </span>
                  <h3 className="text-base font-bold text-charcoal group-hover:text-canadian-red transition-colors mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
                </div>
                <span className="mt-4 text-xs font-bold text-canadian-red inline-flex items-center gap-1">
                  Open tool &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
