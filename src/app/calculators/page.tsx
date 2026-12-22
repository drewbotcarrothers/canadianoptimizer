import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import {
  CORE_CALCULATORS,
  HOURLY_SCENARIO_PAGES,
  PROVINCE_COMPARISON_PAGES,
  PROVINCIAL_CALCULATOR_PAGES,
  REFERENCE_HUBS,
  RRSP_INCOME_SCENARIO_PAGES,
  SALARY_SCENARIO_PAGES,
  TFSA_BIRTH_YEAR_PAGES,
} from '@/data/calculators';
import {
  calculateIncomeTax2027,
  PROVINCES_2027,
  provincialBasicPersonalAmount2027,
} from '@/lib/income-tax-2027';
import { formatCad, formatPercent } from '@/lib/income-tax-2026';
import { ALL_PROVINCE_RRSP_SUMMARIES } from '@/lib/rrsp-refund';
import { breadcrumbSchema, buildPageMetadata, SITE_URL } from '@/lib/site';

const PATH = '/calculators/';
const TITLE = 'Canadian Financial Calculators (2027 Tax, TFSA, RRSP & Retirement)';
const DESCRIPTION =
  'Free Canadian calculators updated for 2027 CRA tax brackets, CPP/EI maximums, and TFSA/RRSP/FHSA limits—including all 13 provincial tax calculators.';

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function CalculatorsHubPage() {
  const itemList = [...CORE_CALCULATORS, ...REFERENCE_HUBS, ...PROVINCIAL_CALCULATOR_PAGES].map(
    (entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: 'title' in entry ? entry.title : `${entry.provinceName} 2027 Income Tax Calculator`,
      url: `${SITE_URL}${entry.href}`,
    })
  );

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: itemList,
      },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: PATH },
    ]),
  ];

  const provinceSummaries = PROVINCES_2027.map((prov) => {
    const sample100k = calculateIncomeTax2027(100_000, prov.code, { includePayroll: true });
    const topSample = calculateIncomeTax2027(2_000_000, prov.code, { includePayroll: false });
    const bpa = provincialBasicPersonalAmount2027(prov, 80_000);
    return {
      prov,
      href: `/calculators/${prov.slug}-income-tax-calculator/`,
      afterTax100k: sample100k.afterTaxIncome,
      tax100k: sample100k.totalTax,
      marginal100k: sample100k.marginalRate,
      topMarginal: topSample.marginalRate,
      bpa,
    };
  });

  return (
    <div className="bg-light-slate min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <div className="container mx-auto px-4 max-w-6xl">
        <Breadcrumbs items={[{ label: 'Calculators' }]} />

        <header className="bg-white rounded-2xl border border-gray-200 p-8 md:p-10 mb-12 shadow-sm">
          <p className="inline-block bg-red-50 text-canadian-red text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
            Updated for 2027 CRA T4127 &amp; Registered Account Limits
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-charcoal mb-4 leading-tight">
            Canadian Financial Calculators
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Every calculator below uses verified CRA, Service Canada, and provincial figures—no email wall, no invented assumptions, and shareable links so you can save or compare scenarios.
          </p>
        </header>

        {/* Core Interactive Calculators */}
        <section aria-labelledby="core-calculators-heading" className="mb-14">
          <h2 id="core-calculators-heading" className="text-2xl md:text-3xl font-bold text-charcoal mb-6">
            Interactive Planning Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_CALCULATORS.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-canadian-red/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-gray-500">{tool.category}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-0.5 rounded-full">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-charcoal group-hover:text-canadian-red transition-colors mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{tool.description}</p>
                </div>
                <span className="mt-5 text-sm font-semibold text-canadian-red">
                  Launch calculator &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 2027 Reference Tables */}
        <section aria-labelledby="reference-tables-heading" className="mb-14">
          <h2 id="reference-tables-heading" className="text-2xl md:text-3xl font-bold text-charcoal mb-6">
            2027 Canadian Tax &amp; Limit Reference Hubs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REFERENCE_HUBS.map((hub) => (
              <Link
                key={hub.id}
                href={hub.href}
                className="group bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-canadian-red/40 transition-all"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-canadian-red bg-red-50 px-2.5 py-0.5 rounded-full mb-3">
                  {hub.badge}
                </span>
                <h3 className="text-xl font-bold text-charcoal group-hover:text-canadian-red transition-colors mb-2">
                  {hub.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{hub.description}</p>
                <span className="text-sm font-semibold text-canadian-red">Open reference table &rarr;</span>
              </Link>
            ))}
          </div>
        </section>

        {/* All 13 Provincial 2027 Tax Calculators */}
        <section id="provincial-tax-calculators" aria-labelledby="provincial-heading" className="mb-14">
          <h2 id="provincial-heading" className="text-2xl md:text-3xl font-bold text-charcoal mb-2">
            2027 Income Tax Calculators by Province &amp; Territory
          </h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Compare 2027 basic personal amounts, top combined marginal rates, and estimated after-tax take-home pay on $100,000 of employment income across all 13 jurisdictions.
          </p>

          <div className="overflow-x-auto bg-white rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-4 py-3 font-semibold">Province / Territory</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">2027 Prov. BPA</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">$100K Income Tax</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">$100K Take-Home*</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">$100K Marginal</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-right">Top Marginal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {provinceSummaries.map((row) => (
                  <tr key={row.prov.code} className="hover:bg-light-slate transition-colors">
                    <th scope="row" className="px-4 py-3 text-left font-semibold">
                      <Link href={row.href} className="text-canadian-red hover:underline">
                        {row.prov.name} Tax Calculator &rarr;
                      </Link>
                      {!row.prov.provincial2027Announced && (
                        <span className="block text-[11px] font-normal text-gray-500">
                          Uses 2026 QC provincial brackets
                        </span>
                      )}
                    </th>
                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                      {formatCad(row.bpa)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                      {formatCad(row.tax100k)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-charcoal tabular-nums whitespace-nowrap">
                      {formatCad(row.afterTax100k)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                      {formatPercent(row.marginal100k)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                      {formatPercent(row.topMarginal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            *Take-home pay on $100,000 includes 2027 combined federal + provincial income tax plus employee CPP/CPP2 &amp; EI (or QPP/QPP2, EI &amp; QPIP in Quebec) per CRA T4127 (Jan 2027).
          </p>
        </section>

        {/* Popular Salary After-Tax Scenarios */}
        <section aria-labelledby="salary-scenarios-heading" className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
          <h2 id="salary-scenarios-heading" className="text-2xl font-bold text-charcoal mb-2">
            Popular 2027 Salary After-Tax Breakdowns
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Exact 2027 federal tax, provincial tax, CPP/QPP, EI, monthly take-home pay, and RRSP refund math for common Canadian salaries.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['ON', 'BC', 'AB', 'QC'] as const).map((code) => {
              const items = SALARY_SCENARIO_PAGES.filter((s) => s.provinceCode === code);
              const provinceName = items[0]?.provinceName ?? code;
              return (
                <div key={code}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal mb-3 pb-2 border-b border-gray-200">
                    {provinceName}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          className="text-canadian-red hover:underline font-medium"
                        >
                          ${item.salary.toLocaleString('en-CA')} after tax in {item.provinceName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2027 TFSA Contribution Room by Birth Year */}
        <section
          id="tfsa-birth-year-limits"
          aria-labelledby="tfsa-birth-year-heading"
          className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h2 id="tfsa-birth-year-heading" className="text-2xl font-bold text-charcoal mb-1.5">
                2027 TFSA Contribution Room by Birth Year (1991–2009)
              </h2>
              <p className="text-sm text-gray-600">
                Includes the new $7,500 limit effective January 1, 2027 (up to $116,500 cumulative since 2009). Pick your birth year for a pre-loaded room calculator and year-by-year table.
              </p>
            </div>
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="text-sm font-semibold text-canadian-red hover:underline shrink-0"
            >
              Open full TFSA Room Calculator &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {TFSA_BIRTH_YEAR_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-light-slate hover:bg-white hover:border-canadian-red px-3.5 py-2.5 transition-colors flex flex-col"
              >
                <span className="text-xs font-semibold text-gray-500 group-hover:text-canadian-red">
                  Born {item.birthYear === 1991 ? '1991 & earlier' : item.birthYear}
                </span>
                <span className="text-base font-extrabold text-charcoal tabular-nums">
                  ${item.maxCumulativeRoom2027.toLocaleString('en-CA')}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* RRSP Tax Refund by Province */}
        <section
          id="rrsp-tax-refund-by-province"
          aria-labelledby="rrsp-province-heading"
          className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h2 id="rrsp-province-heading" className="text-2xl font-bold text-charcoal mb-1.5">
                RRSP Tax Refund Calculators by Province (2026 &amp; 2027)
              </h2>
              <p className="text-sm text-gray-600">
                Estimate your tax savings before the March 1, 2027 RRSP deadline. Tiles show the estimated 2026 refund on a $10,000 contribution at $120,000 income.
              </p>
            </div>
            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="text-sm font-semibold text-canadian-red hover:underline shrink-0"
            >
              Open full RRSP Refund Calculator &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {ALL_PROVINCE_RRSP_SUMMARIES.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-light-slate hover:bg-white hover:border-canadian-red px-3.5 py-2.5 transition-colors flex flex-col"
              >
                <span className="text-xs font-semibold text-gray-500 group-hover:text-canadian-red">
                  {item.name}
                </span>
                <span className="text-base font-extrabold text-charcoal tabular-nums">
                  {formatCad(item.refund10kAt120k2026)}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 2027 Hourly to Salary & Take-Home Pay */}
        <section
          id="hourly-to-salary-scenarios"
          aria-labelledby="hourly-scenarios-heading"
          className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h2 id="hourly-scenarios-heading" className="text-2xl font-bold text-charcoal mb-1.5">
                2027 Hourly Wage After-Tax Breakdowns ($25–$50/hr)
              </h2>
              <p className="text-sm text-gray-600">
                Convert hourly pay (37.5h, 40h, and 1.5x overtime) into 2027 annual and biweekly take-home pay.
              </p>
            </div>
            <Link
              href="/calculators/hourly-to-salary-calculator/"
              className="text-sm font-semibold text-canadian-red hover:underline shrink-0"
            >
              Open Hourly to Salary Calculator &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['ON', 'BC', 'AB', 'QC'] as const).map((code) => {
              const items = HOURLY_SCENARIO_PAGES.filter((item) => item.provinceCode === code);
              const provinceName = items[0]?.provinceName ?? code;
              return (
                <div key={code}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal mb-3 pb-2 border-b border-gray-200">
                    {provinceName}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          className="text-canadian-red hover:underline font-medium"
                        >
                          ${item.hourlyRate}/hr after tax in {item.provinceName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2027 Province-vs-Province Tax Comparisons */}
        <section
          id="province-vs-province-tax"
          aria-labelledby="province-comparison-heading"
          className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm"
        >
          <h2 id="province-comparison-heading" className="text-2xl font-bold text-charcoal mb-1.5">
            2027 Province-vs-Province Income Tax Comparisons
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            Side-by-side 2027 take-home pay, federal/provincial brackets, CPP/QPP, and EI comparisons for popular Canadian relocation pairs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROVINCE_COMPARISON_PAGES.map((pair) => (
              <Link
                key={pair.slug}
                href={pair.href}
                className="rounded-xl border border-gray-200 bg-light-slate hover:bg-white hover:border-canadian-red px-4 py-3 text-sm font-semibold text-charcoal hover:text-canadian-red transition-colors"
              >
                {pair.nameA} vs. {pair.nameB} (2027) &rarr;
              </Link>
            ))}
          </div>
        </section>

        {/* RRSP Tax Refund by Province & Income */}
        <section
          id="rrsp-refund-by-income"
          aria-labelledby="rrsp-income-heading"
          className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm"
        >
          <h2 id="rrsp-income-heading" className="text-2xl font-bold text-charcoal mb-1.5">
            RRSP Tax Refund by Province &amp; Income ($60K–$150K)
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            Exact 2026 (March 1, 2027 deadline) and 2027 RRSP tax savings from $2,500 up to 18% of income.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['ON', 'BC', 'AB', 'QC'] as const).map((code) => {
              const items = RRSP_INCOME_SCENARIO_PAGES.filter((item) => item.provinceCode === code);
              const provinceName = items[0]?.provinceName ?? code;
              return (
                <div key={code}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal mb-3 pb-2 border-b border-gray-200">
                    {provinceName}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          className="text-canadian-red hover:underline font-medium"
                        >
                          RRSP refund on ${item.income.toLocaleString('en-CA')}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Free 2027 Tax Checklist & Newsletter */}
        <div className="mt-12">
          <NewsletterSignup />
        </div>
      </div>
    </div>
  );
}
