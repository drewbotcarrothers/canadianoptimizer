import Link from 'next/link';
import { PROVINCES_2027 } from '@/lib/income-tax-2027';

type CalcLink = {
  href: string;
  label: string;
  badge: string;
};

const CALC_POOL = {
  tfsaRoom: {
    href: '/calculators/tfsa-contribution-room-calculator/',
    label: '2027 TFSA Contribution Room Calculator (By Birth Year)',
    badge: '$7,500 New Room',
  },
  rrspRefund: {
    href: '/calculators/rrsp-tax-refund-calculator/',
    label: 'RRSP Tax Refund Calculator (2026 & 2027)',
    badge: 'Mar 1 Deadline',
  },
  tfsaRrspFhsa: {
    href: '/tfsa-rrsp-fhsa-calculator/',
    label: 'TFSA vs. RRSP vs. FHSA Calculator',
    badge: '2027 Limits',
  },
  incomeTax: {
    href: '/blog/canada-income-tax-calculator/',
    label: '2027 Canadian Income Tax Calculator',
    badge: 'All 13 Provinces',
  },
  marginalRates: {
    href: '/2027-combined-marginal-tax-rates/',
    label: '2027 Combined Marginal Tax Rates',
    badge: 'CRA T4127',
  },
  contributionLimits: {
    href: '/2027-contribution-limits/',
    label: '2027 TFSA, RRSP, FHSA & RESP Limits',
    badge: 'Reference',
  },
  taxChecklist: {
    href: '/2027-tax-checklist/',
    label: 'Free 2027 Tax & TFSA/RRSP Checklist (PDF)',
    badge: 'Free PDF',
  },
  retirement: {
    href: '/blog/canadian-retirement-calculator/',
    label: 'Canadian Retirement Calculator (CPP, OAS & RRSP)',
    badge: 'Retirement',
  },
  mortgagePrepayment: {
    href: '/blog/mortgage-prepayment-calculator/',
    label: 'Mortgage Prepayment Calculator (Canada)',
    badge: 'Real Estate',
  },
  rentVsBuy: {
    href: '/blog/rent-vs-buy-canada/',
    label: 'Rent vs. Buy Calculator (Canada)',
    badge: 'Real Estate',
  },
  rewards: {
    href: '/blog/credit-card-rewards-calculator/',
    label: 'Canadian Credit Card Rewards Calculator',
    badge: 'Credit Cards',
  },
  emergencyFund: {
    href: '/blog/emergency-fund-calculator-canada/',
    label: 'Canadian Emergency Fund Calculator',
    badge: 'Saving',
  },
  hourlyToSalary: {
    href: '/calculators/hourly-to-salary-calculator/',
    label: '2027 Hourly to Salary & Take-Home Calculator',
    badge: '1.5x Overtime',
  },
  cppEiOas: {
    href: '/calculators/cpp-ei-oas-clawback-calculator/',
    label: '2027 CPP, EI & OAS Clawback Calculator',
    badge: '2027 Caps',
  },
  inflation: {
    href: '/calculators/inflation-calculator/',
    label: 'Canada Inflation Calculator (CPI & Purchasing Power)',
    badge: 'CPI 1914–2026',
  },
} as const;

export default function RelatedCalculatorsForPost({
  slug,
  title,
  categorySlug,
  subcategory,
}: {
  slug: string;
  title: string;
  categorySlug: string;
  subcategory?: string;
}) {
  const haystack = `${slug} ${title} ${subcategory ?? ''}`.toLowerCase();
  const candidates: CalcLink[] = [];

  // 1. Province-specific links if post targets a province
  for (const prov of PROVINCES_2027) {
    const nameLower = prov.name.toLowerCase();
    const slugMatch = haystack.includes(prov.slug) || haystack.includes(nameLower);
    const bcMatch = prov.code === 'BC' && /\bbc\b/.test(haystack);
    if (slugMatch || bcMatch) {
      candidates.push({
        href: `/calculators/${prov.slug}-rrsp-tax-refund-calculator/`,
        label: `${prov.name} RRSP Tax Refund Calculator`,
        badge: prov.code,
      });
      candidates.push({
        href: `/calculators/${prov.slug}-income-tax-calculator/`,
        label: `${prov.name} 2027 Income Tax Calculator`,
        badge: prov.code,
      });
      break;
    }
  }

  // 2. Topic-specific links
  if (/tfsa|tax-free/.test(haystack)) {
    candidates.push(CALC_POOL.tfsaRoom, CALC_POOL.tfsaRrspFhsa, CALC_POOL.contributionLimits);
  }
  if (/rrsp|rrif|first-60-days|deduction-limit|pension-adjustment/.test(haystack)) {
    candidates.push(CALC_POOL.rrspRefund, CALC_POOL.tfsaRrspFhsa, CALC_POOL.marginalRates);
  }
  if (/fhsa|first-time-home|home-buyer/.test(haystack)) {
    candidates.push(CALC_POOL.tfsaRrspFhsa, CALC_POOL.contributionLimits);
  }
  if (/oas|clawback|cpp|ei\b|qpp/.test(haystack)) {
    candidates.push(CALC_POOL.cppEiOas, CALC_POOL.retirement, CALC_POOL.incomeTax);
  }
  if (/hourly|overtime|wage|minimum-wage|raise|severance|pay-transparency/.test(haystack)) {
    candidates.push(CALC_POOL.hourlyToSalary, CALC_POOL.incomeTax);
  }
  if (/inflation|cpi|purchasing-power|real-return|cost-of-living/.test(haystack)) {
    candidates.push(CALC_POOL.inflation, CALC_POOL.retirement, CALC_POOL.emergencyFund);
  }
  if (/tax|bracket|cpp|ei\b|income|salary|raise|severance|refund|t4/.test(haystack)) {
    candidates.push(
      CALC_POOL.incomeTax,
      CALC_POOL.rrspRefund,
      CALC_POOL.marginalRates,
      CALC_POOL.taxChecklist
    );
  }

  // 3. Category fallbacks
  if (categorySlug === 'taxes') {
    candidates.push(
      CALC_POOL.rrspRefund,
      CALC_POOL.tfsaRoom,
      CALC_POOL.marginalRates,
      CALC_POOL.taxChecklist
    );
  } else if (categorySlug === 'retirement') {
    candidates.push(
      CALC_POOL.retirement,
      CALC_POOL.rrspRefund,
      CALC_POOL.tfsaRoom,
      CALC_POOL.contributionLimits
    );
  } else if (categorySlug === 'investing') {
    candidates.push(
      CALC_POOL.tfsaRoom,
      CALC_POOL.tfsaRrspFhsa,
      CALC_POOL.contributionLimits,
      CALC_POOL.rrspRefund
    );
  } else if (categorySlug === 'real-estate') {
    candidates.push(
      CALC_POOL.mortgagePrepayment,
      CALC_POOL.rentVsBuy,
      CALC_POOL.tfsaRrspFhsa,
      CALC_POOL.tfsaRoom
    );
  } else if (categorySlug === 'credit-cards') {
    candidates.push(CALC_POOL.rewards, CALC_POOL.tfsaRoom, CALC_POOL.taxChecklist);
  } else if (categorySlug === 'budgeting-saving') {
    candidates.push(CALC_POOL.emergencyFund, CALC_POOL.tfsaRoom, CALC_POOL.taxChecklist);
  } else if (categorySlug === 'earning-more') {
    candidates.push(
      CALC_POOL.incomeTax,
      CALC_POOL.rrspRefund,
      CALC_POOL.marginalRates,
      CALC_POOL.tfsaRoom
    );
  } else {
    candidates.push(
      CALC_POOL.tfsaRoom,
      CALC_POOL.rrspRefund,
      CALC_POOL.incomeTax,
      CALC_POOL.taxChecklist
    );
  }

  // Deduplicate and exclude current page
  const selfPath = `/blog/${slug}/`;
  const seen = new Set<string>();
  const links: CalcLink[] = [];
  for (const item of candidates) {
    if (item.href === selfPath || seen.has(item.href)) continue;
    seen.add(item.href);
    links.push(item);
    if (links.length >= 4) break;
  }

  if (links.length === 0) return null;

  return (
    <section
      aria-labelledby="related-calculators-heading"
      className="mx-auto w-full max-w-[800px] px-5 pt-2 pb-4"
    >
      <div className="rounded-2xl border border-gray-200 bg-light-slate p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 id="related-calculators-heading" className="text-base sm:text-lg font-bold text-charcoal">
            Run the 2027 Numbers Yourself
          </h2>
          <Link
            href="/calculators/"
            className="text-xs font-semibold text-canadian-red hover:underline"
          >
            All calculators &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red transition-colors"
            >
              <span className="leading-snug">{item.label}</span>
              <span className="shrink-0 rounded-md bg-light-slate px-2 py-0.5 text-[11px] font-semibold text-gray-600 group-hover:text-canadian-red">
                {item.badge}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
