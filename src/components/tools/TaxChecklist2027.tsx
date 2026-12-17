'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CHECKLIST_PDF_HREF } from '@/components/newsletter/NewsletterSignup';

type ChecklistItem = {
  id: string;
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
};

type ChecklistPhase = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  items: ChecklistItem[];
};

const STORAGE_KEY = 'co_2027_tax_checklist_v1';

const PHASES: ChecklistPhase[] = [
  {
    id: 'jan-reset',
    badge: 'Phase 1',
    title: 'January 1, 2027 Account Room Reset',
    subtitle: 'Starting Friday, January 1, 2027',
    items: [
      {
        id: 'tfsa-room',
        title: 'Calculate your exact 2027 TFSA room before contributing ($7,500 new limit)',
        detail:
          'Add $7,500 new 2027 room + unused prior room + any 2026 TFSA withdrawals (which return on January 1, 2027). Do not rely on CRA My Account in January because institutions report prior-year activity in spring.',
        href: '/2027-contribution-limits/',
        linkLabel: 'See 2027 contribution limits',
      },
      {
        id: 'fhsa-open',
        title: 'Open an FHSA if you qualify as a first-time home buyer ($8,000/yr, $40,000 lifetime)',
        detail:
          'Participation room only starts accruing once the account is open. Unused room carries forward up to $8,000, giving up to $16,000 of room in a single year after opening.',
        href: '/tfsa-rrsp-fhsa-calculator/',
        linkLabel: 'Compare FHSA vs TFSA vs RRSP',
      },
      {
        id: 'resp-cesg',
        title: 'Plan RESP contributions to capture the 20% basic CESG match',
        detail:
          'Contributing $2,500 per beneficiary captures the full $500 basic annual grant ($5,000 captures $1,000 if unused carryforward grant room exists; $7,200 lifetime grant cap and $50,000 lifetime contribution cap).',
        href: '/2027-contribution-limits/',
        linkLabel: 'Review RESP & CESG rules',
      },
      {
        id: 'auto-transfers',
        title: 'Update automated transfers for the higher 2027 TFSA limit',
        detail:
          'Set $288.46 bi-weekly (26 pay periods) or $625.00 monthly to reach the new $7,500 annual TFSA limit automatically.',
      },
    ],
  },
  {
    id: 'rrsp-deadline',
    badge: 'Phase 2',
    title: 'Before the 2026 RRSP Deadline (Monday, March 1, 2027)',
    subtitle: 'First 60 days of 2027 — counts toward your 2026 tax return',
    items: [
      {
        id: 'rrsp-noa',
        title: 'Confirm your 2026 RRSP deduction limit on your 2025 Notice of Assessment',
        detail:
          'Subtract any employee/employer RRSP contributions already made from March 3, 2026 onward so you stay below the $2,000 lifetime over-contribution buffer.',
      },
      {
        id: 'marginal-bracket',
        title: 'Model your provincial marginal tax rate before deciding RRSP vs TFSA',
        detail:
          'RRSP contributions deliver the highest payoff when your current marginal rate exceeds your expected retirement rate—or when lowering net income boosts Canada Child Benefit (CCB) or avoids OAS clawback.',
        href: '/calculators/',
        linkLabel: 'Open 2027 provincial tax calculators',
      },
      {
        id: 'defer-deduction',
        title: 'Decide whether to claim the RRSP deduction for 2026 or carry it forward',
        detail:
          'If your income will jump into a higher bracket in 2027, you can contribute before March 1, 2027 to start tax-sheltered compounding and defer claiming the deduction to your 2027 return.',
      },
      {
        id: 'reinvest-refund',
        title: 'Pre-commit your RRSP/FHSA tax refund to your 2027 TFSA or debt payoff',
        detail:
          'Spending the refund breaks the after-tax equivalence between an RRSP and a TFSA. Routing the refund into your TFSA or high-interest debt locks in the full advantage.',
      },
    ],
  },
  {
    id: 'tax-filing',
    badge: 'Phase 3',
    title: '2026 Tax Return Filing (April 30 & June 15, 2027)',
    subtitle: 'Filing and balance-due milestones',
    items: [
      {
        id: 'gather-slips',
        title: 'Collect all slips before filing (including late-March T3 trust slips)',
        detail:
          'Verify T4, T4A, T5, T3, T5008 capital gains records, first-60-day RRSP receipts, T4FHSA slips, charitable receipts, and medical/childcare/tuition totals against CRA Auto-fill.',
      },
      {
        id: 'file-pay',
        title: 'File and pay any balance owing by Friday, April 30, 2027',
        detail:
          'Self-employed filers (and their spouses) have until Tuesday, June 15, 2027 to file, but any tax balance owing is still due April 30, 2027 to avoid CRA arrears interest.',
      },
      {
        id: 'credits-audit',
        title: 'Optimize household credits and income splitting',
        detail:
          'Claim pooled family medical expenses on the lower-income spouse’s return, combine charitable donations to maximize the higher credit tier above $200, and review pension income splitting if age 65+.',
      },
      {
        id: 'save-noa',
        title: 'Record your 2027 RRSP deduction limit from your 2026 Notice of Assessment',
        detail:
          'New 2027 RRSP room is the lesser of $35,390 and 18% of 2026 earned income (less any pension adjustment), plus unused carryforward room.',
        href: '/2027-contribution-limits/',
        linkLabel: 'See 2027 RRSP dollar cap',
      },
    ],
  },
  {
    id: 'year-round',
    badge: 'Phase 4',
    title: '2027 Paycheque & Year-End Optimization',
    subtitle: 'May through Friday, December 31, 2027',
    items: [
      {
        id: 'payroll-bump',
        title: 'Redirect mid-year paycheque bumps after maxing CPP/QPP and EI',
        detail:
          'In 2027, employee EI caps at $70,800 ($1,161.12; QC $913.32), CPP/QPP Tier 1 caps at $76,700 ($4,209 / QPP $4,611.60), and CPP2/QPP2 caps at $87,400 ($428). Route the extra net pay into savings.',
        href: '/2027-combined-marginal-tax-rates/',
        linkLabel: 'Check 2027 combined marginal rates',
      },
      {
        id: 'asset-location',
        title: 'Review portfolio fees and account asset location',
        detail:
          'Check investment MERs, keep high-growth equities in your TFSA, and consider holding U.S.-listed dividend ETFs inside an RRSP where treaty withholding exemptions apply.',
        href: '/blog/diy-etf-portfolio-asset-location-canada/',
        linkLabel: 'Read asset location guide',
      },
      {
        id: 'tfsa-december',
        title: 'Make any needed TFSA withdrawals before December 31, 2027',
        detail:
          'Withdrawing in late December restores that contribution room on January 1, 2028—saving a full 12-month wait compared with withdrawing in January.',
      },
      {
        id: 'dec-deadlines',
        title: 'Complete FHSA, RESP, charitable donations, and tax-loss selling before year-end',
        detail:
          'Unlike RRSPs, FHSA/RESP contributions, donations, and capital-loss trades must settle in calendar year 2027 (mind holiday settlement dates and the 30-day superficial loss rule).',
      },
    ],
  },
];

const TOTAL_ITEMS = PHASES.reduce((sum, phase) => sum + phase.items.length, 0);

export default function TaxChecklist2027() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, boolean>;
          if (parsed && typeof parsed === 'object') {
            setChecked(parsed);
          }
        }
      } catch {
        // Ignore storage restrictions
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const toggleItem = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const resetAll = () => {
    setChecked({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((completedCount / TOTAL_ITEMS) * 100);

  return (
    <div className="my-8">
      {/* Toolbar & Progress Bar */}
      <div className="print:hidden bg-light-slate border border-gray-200 rounded-2xl p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-sm font-semibold text-charcoal mb-2">
            <span>
              Your progress: {completedCount} of {TOTAL_ITEMS} steps completed ({pct}%)
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-medium text-gray-500 hover:text-canadian-red underline cursor-pointer"
              >
                Reset checkboxes
              </button>
            )}
          </div>
          <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-canadian-red transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Checkboxes save automatically in this browser—nothing is sent to a server.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={CHECKLIST_PDF_HREF}
            download
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-canadian-red text-white text-sm font-semibold hover:bg-canadian-red-hover transition-colors"
          >
            Download 2-Page PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-charcoal text-sm font-semibold hover:border-canadian-red hover:text-canadian-red transition-colors cursor-pointer"
          >
            Print Checklist
          </button>
        </div>
      </div>

      {/* Checklist Phases */}
      <div className="space-y-8">
        {PHASES.map((phase) => (
          <section
            key={phase.id}
            aria-labelledby={`phase-${phase.id}`}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs break-inside-avoid"
          >
            <div className="mb-4 pb-3 border-b border-gray-100">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-1 rounded-full mb-1.5">
                {phase.badge}
              </span>
              <h2 id={`phase-${phase.id}`} className="text-xl md:text-2xl font-bold text-charcoal">
                {phase.title}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">{phase.subtitle}</p>
            </div>

            <ul className="space-y-4">
              {phase.items.map((item) => {
                const isDone = Boolean(checked[item.id]);
                return (
                  <li key={item.id} className="flex items-start gap-3.5">
                    <input
                      id={`chk-${item.id}`}
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1 h-5 w-5 rounded border-gray-300 text-canadian-red accent-[#D80621] cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <label
                        htmlFor={`chk-${item.id}`}
                        className={`block font-semibold text-base leading-snug cursor-pointer ${
                          isDone ? 'line-through text-gray-400' : 'text-charcoal'
                        }`}
                      >
                        {item.title}
                      </label>
                      <p className="text-sm text-gray-600 mt-1 leading-relaxed">{item.detail}</p>
                      {item.href && item.linkLabel && (
                        <Link
                          href={item.href}
                          className="print:hidden inline-block mt-1.5 text-xs font-semibold text-canadian-red hover:underline"
                        >
                          {item.linkLabel} &rarr;
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
