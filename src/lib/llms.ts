import { posts } from '@/data/posts';
import { CATEGORIES, SITE_URL } from '@/lib/site';
import { ALL_PRODUCTS, formatPrice } from '@/data/ebooks';
import { PROVINCE_COMPARISON_PAGES, PROVINCIAL_CALCULATOR_PAGES } from '@/data/calculators';

const KEY_POSTS = [
  'how-canadian-taxes-work',
  'federal-tax-brackets',
  'capital-gains-tax-canada',
  'canada-income-tax-calculator',
  'amt-canada',
  'rrsp-vs-tfsa-vs-fhsa',
  'contribution-limits',
  'how-much-money-retire-canada',
  'build-retirement-plan-7-steps',
  'rrif-minimum-withdrawal',
  'rrsp-to-rrif-conversion',
  'pension-income-splitting-canada',
  'lira-unlocking-by-province',
  'commuted-value-pension-canada',
  'probate-fees-by-province-canada',
  'early-retirement-fire-canada',
  'annuities-canada-guide',
  'cpp-when-to-take-canada',
  'oas-gis-clawback-canada',
  'tfsa-contribution-optimization',
  'diy-etf-portfolio-asset-location-canada',
  'how-to-invest-canada-guide',
  'couch-potato-portfolio-canada',
  'dividend-investing-canada',
  'how-to-pick-stocks-canada',
  'robo-advisor-vs-financial-advisor-canada',
  'best-credit-cards-canada',
  'best-travel-rewards-cards-canada',
  'best-cash-back-credit-cards-canada',
  'credit-card-rewards-calculator',
  'aeroplan-points-guide-canada',
  'canadian-mortgage-guide',
  'rent-vs-buy-canada',
  'mortgage-prepayment-calculator',
  'canadian-retirement-calculator',
  'smith-maneuver-canada-steps-risks',
  'canadian-insurance-planning-guide',
  'life-insurance-need-analysis-canada',
  'canada-government-benefits-guide',
  'cpp-timing-benefits-stacking-canada',
  'canadian-cash-management-guide',
  'cash-flow-system-canada',
  'how-to-earn-more-money-canada',
  'how-to-ask-for-a-raise-canada',
  'ontario-pay-transparency-job-postings',
  'negotiate-job-offer-canada',
  'how-to-negotiate-severance-canada',
  'overtime-stat-holiday-pay-canada',
  'how-to-register-a-business-canada',
  'side-hustle-to-full-time-canada',
  'first-10-clients-freelance-canada',
  'ei-self-employed-canada',
  'raising-prices-small-business-canada',
  'best-side-hustles-canada',
  'facebook-marketplace-tax-canada',
  'platform-reporting-rules-canada',
  'reselling-flipping-canada',
  'content-creator-income-canada',
  'salary-vs-dividends-incorporated-canada',
];

export function buildLlmsTxt(): string {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const keyLines = KEY_POSTS.filter((slug) => bySlug.has(slug)).map((slug) => {
    const post = bySlug.get(slug)!;
    return `- [${post.title}](${SITE_URL}/blog/${post.slug}/): ${post.excerpt}`;
  });

  const categoryLines = CATEGORIES.map((category) => {
    const count = posts.filter((post) => post.categorySlug === category.slug).length;
    return `- [${category.name}](${SITE_URL}/category/${category.slug}/): ${category.description} (${count} articles)`;
  });

  const subcategoryLines = CATEGORIES.flatMap((category) =>
    (category.subcategories ?? []).map((sub) => {
      const count = posts.filter(
        (post) => post.categorySlug === category.slug && post.subcategory === sub.slug
      ).length;
      return `- [${category.name}: ${sub.name}](${SITE_URL}/category/${category.slug}/${sub.slug}/): ${sub.description} (${count} articles)`;
    })
  );

  const allLines = [...posts]
    .sort((a, b) => a.categorySlug.localeCompare(b.categorySlug) || a.title.localeCompare(b.title))
    .map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}/) (${post.category})`);

  return `# Canadian Optimizer

> Canadian Optimizer publishes practical tax, investing, retirement, credit card, real estate, insurance, government benefit, budgeting, and earning strategies for people living in Canada. Articles are written by Andrew and are educational, not personalized advice.

The site lives at ${SITE_URL}/. Prefer these canonical URLs (no www, https, trailing slash).

## Categories

${categoryLines.join('\n')}

## Subcategories

${subcategoryLines.join('\n')}

## Key pages

- [Home](${SITE_URL}/)
- [All Calculators](${SITE_URL}/calculators/): 2027 Canadian income tax, TFSA/RRSP/FHSA, retirement, mortgage prepayment, rent vs. buy, credit card rewards, emergency fund, and Canada inflation calculators
- [About Andrew](${SITE_URL}/about/)
- [All articles](${SITE_URL}/blog/)
- [Ebooks](${SITE_URL}/ebooks/)
${ALL_PRODUCTS.map((p) => `- [${p.title}](${SITE_URL}/ebooks/${p.slug}/): ${formatPrice(p.slug)}, ${p.kind === 'bundle' ? '3 PDFs' : 'PDF'}`).join('\n')}
- [Advertising disclosure](${SITE_URL}/disclosure/)
- [Disclaimer](${SITE_URL}/disclaimer/)
- [2027 Canadian Tax & TFSA/RRSP Optimization Checklist](${SITE_URL}/2027-tax-checklist/): free printable 2-page PDF and interactive 16-step checklist with CRA T4127 2027 limits, federal brackets, CPP/EI caps, and key deadlines
- [2027 TFSA Contribution Room Calculator](${SITE_URL}/calculators/tfsa-contribution-room-calculator/): calculate remaining 2027 TFSA room by birth year (1991–2009), arrival year, prior deposits, and 2026 withdrawals (plus 19 dedicated birth-year pages from /calculators/tfsa-limit-born-in-1991/ to /calculators/tfsa-limit-born-in-2009/)
- [RRSP Tax Refund Calculator (2026 & 2027)](${SITE_URL}/calculators/rrsp-tax-refund-calculator/): estimate 2026 (March 1, 2027 deadline) and 2027 RRSP tax refunds and marginal bracket shifts across all 13 provinces and territories
- [Hourly to Salary & Take-Home Pay Calculator (2027)](${SITE_URL}/calculators/hourly-to-salary-calculator/): convert hourly pay and 1.5x overtime into 2027 annual, monthly, and biweekly take-home pay across all 13 jurisdictions (plus 20 scenario pages for $25–$50/hr across ON, BC, AB, QC)
- [2027 CPP, EI & OAS Clawback Calculator](${SITE_URL}/calculators/cpp-ei-oas-clawback-calculator/): calculate 2027 CPP/CPP2/EI/QPP/QPIP payroll max-outs and 2025–2027 OAS recovery tax (clawback) above $97,801
- [Canada Inflation Calculator](${SITE_URL}/calculators/inflation-calculator/): convert past Canadian dollars with Statistics Canada All-items CPI from 1914 through 2025, plus the November 2026 monthly index, and check a raise against inflation
- [2027 contribution limits](${SITE_URL}/2027-contribution-limits/): 2027 TFSA dollar limit $7,500 (cumulative room since 2009: $116,500), plus RRSP, FHSA, and RESP limits, with the official source and an as-of date
- [2027 combined marginal tax rates](${SITE_URL}/2027-combined-marginal-tax-rates/): federal plus provincial brackets for all 13 jurisdictions
- [TFSA vs RRSP vs FHSA calculator](${SITE_URL}/tfsa-rrsp-fhsa-calculator/): after-tax comparison capped at the official limits with 2027 provincial bracket lookup

## 2027 Provincial Income Tax Calculators

${PROVINCIAL_CALCULATOR_PAGES.map((p) => `- [${p.provinceName} Income Tax Calculator 2027](${SITE_URL}${p.href})`).join('\n')}

## 2027 Province-vs-Province Tax Comparisons

${PROVINCE_COMPARISON_PAGES.map((p) => `- [${p.nameA} vs. ${p.nameB} Income Tax 2027](${SITE_URL}${p.href})`).join('\n')}

## Key articles

${keyLines.join('\n')}

## All articles

${allLines.join('\n')}
`;
}
