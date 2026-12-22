import { posts } from '@/data/posts';
import { ALL_PRODUCTS } from '@/data/ebooks';
import {
  CORE_CALCULATORS,
  HOURLY_SCENARIO_PAGES,
  PROVINCE_COMPARISON_PAGES,
  PROVINCIAL_CALCULATOR_PAGES,
  REFERENCE_HUBS,
  RRSP_INCOME_SCENARIO_PAGES,
  RRSP_PROVINCE_PAGES,
  TFSA_BIRTH_YEAR_PAGES,
} from '@/data/calculators';

export const dynamic = 'force-static';

export type SearchIndexItem = {
  title: string;
  url: string;
  category: string;
  type: 'Calculator' | 'Reference' | 'Ebook' | 'Article';
  excerpt: string;
};

export function GET() {
  const items: SearchIndexItem[] = [
    ...CORE_CALCULATORS.map((calc) => ({
      title: calc.title,
      url: calc.href,
      category: calc.category,
      type: 'Calculator' as const,
      excerpt: calc.description,
    })),
    ...REFERENCE_HUBS.map((hub) => ({
      title: hub.title,
      url: hub.href,
      category: hub.category,
      type: 'Reference' as const,
      excerpt: hub.description,
    })),
    ...PROVINCIAL_CALCULATOR_PAGES.map((prov) => ({
      title: `${prov.provinceName} Income Tax Calculator 2027`,
      url: prov.href,
      category: 'Taxes',
      type: 'Calculator' as const,
      excerpt: `2027 federal and ${prov.provinceName} tax brackets, CPP/EI, after-tax income, and RRSP refund calculator.`,
    })),
    ...TFSA_BIRTH_YEAR_PAGES.map((cohort) => ({
      title: `2027 TFSA Limit If Born in ${cohort.label} ($${cohort.maxCumulativeRoom2027.toLocaleString('en-CA')} Max)`,
      url: cohort.href,
      category: 'Taxes & Investing',
      type: 'Calculator' as const,
      excerpt: `Cumulative 2027 TFSA contribution room for Canadians born in ${cohort.label}, including the new $7,500 limit effective January 1, 2027.`,
    })),
    ...RRSP_PROVINCE_PAGES.map((prov) => ({
      title: `${prov.provinceName} RRSP Tax Refund Calculator (2026 & 2027)`,
      url: prov.href,
      category: 'Taxes & Retirement',
      type: 'Calculator' as const,
      excerpt: `Estimate your ${prov.provinceName} RRSP tax refund before the March 1, 2027 deadline for 2026 taxes, or plan 2027 contributions.`,
    })),
    ...HOURLY_SCENARIO_PAGES.map((item) => ({
      title: `$${item.hourlyRate} an Hour After Tax in ${item.provinceName} (2027)`,
      url: item.href,
      category: 'Taxes & Earning',
      type: 'Calculator' as const,
      excerpt: `2027 annual, monthly, and biweekly take-home pay for $${item.hourlyRate}/hr in ${item.provinceName} (37.5h, 40h, and 1.5x overtime).`,
    })),
    ...RRSP_INCOME_SCENARIO_PAGES.map((item) => ({
      title: `RRSP Tax Refund on $${item.income.toLocaleString('en-CA')} in ${item.provinceName}`,
      url: item.href,
      category: 'Taxes & Retirement',
      type: 'Calculator' as const,
      excerpt: `2026 (March 1, 2027 deadline) and 2027 RRSP tax refund breakdown for $${item.income.toLocaleString('en-CA')} income in ${item.provinceName}.`,
    })),
    ...PROVINCE_COMPARISON_PAGES.map((item) => ({
      title: `${item.nameA} vs. ${item.nameB} Income Tax 2027`,
      url: item.href,
      category: 'Taxes',
      type: 'Calculator' as const,
      excerpt: `Side-by-side 2027 ${item.nameA} vs. ${item.nameB} income tax, CPP/QPP, EI, and after-tax take-home pay comparison.`,
    })),
    ...ALL_PRODUCTS.map((product) => ({
      title: product.title,
      url: `/ebooks/${product.slug}/`,
      category: 'Ebooks',
      type: 'Ebook' as const,
      excerpt: product.pitch,
    })),
    ...[...posts]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((post) => ({
        title: post.title,
        url: `/blog/${post.slug}/`,
        category: post.category,
        type: 'Article' as const,
        excerpt: post.excerpt,
      })),
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
