import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import ProvinceComparisonCalculator from '@/components/tools/ProvinceComparisonCalculator';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import {
  COMPARISON_INCOME_TIERS,
  compareProvinces2027,
  PROVINCE_COMPARISON_PAIRS,
} from '@/lib/province-comparison-2027';
import { breadcrumbSchema, faqSchema, webApplicationSchema } from '@/lib/site';

export function buildProvinceComparisonMetadata(
  codeA: ProvinceCode,
  codeB: ProvinceCode
): { title: string; description: string } {
  const pair = PROVINCE_COMPARISON_PAIRS.find(
    (item) => item.codeA === codeA && item.codeB === codeB
  )!;
  const c100 = compareProvinces2027(codeA, codeB, 100_000);
  return {
    title: `${pair.nameA} vs. ${pair.nameB} Income Tax 2027 (Take-Home Comparison)`,
    description: `Compare 2027 ${pair.nameA} vs. ${pair.nameB} income tax, CPP/QPP, EI, and take-home pay. On $100,000, ${c100.winnerName} keeps ${formatCad(c100.annualSavings)} more per year (${formatCad(c100.monthlySavings)}/month).`,
  };
}

export default function ProvinceComparisonView({
  codeA,
  codeB,
}: {
  codeA: ProvinceCode;
  codeB: ProvinceCode;
}) {
  const pair = PROVINCE_COMPARISON_PAIRS.find(
    (item) => item.codeA === codeA && item.codeB === codeB
  )!;

  const c100 = compareProvinces2027(codeA, codeB, 100_000);
  const c200 = compareProvinces2027(codeA, codeB, 200_000);

  const faqs = [
    {
      question: `Which province has lower income tax in 2027: ${pair.nameA} or ${pair.nameB}?`,
      answer: `On $100,000 of 2027 employment income, ${c100.winnerName} leaves ${formatCad(c100.annualSavings)} more in annual take-home pay (${formatCad(c100.monthlySavings)}/month). At $200,000, ${c200.winnerName} keeps ${formatCad(c200.annualSavings)} more per year.`,
    },
    {
      question: `How do 2027 marginal tax rates compare between ${pair.nameA} and ${pair.nameB} at $100,000?`,
      answer: `At $100,000 of 2027 income, the combined federal + provincial marginal tax rate is ${formatPercent(c100.resA.marginalRate)} in ${pair.nameA} versus ${formatPercent(c100.resB.marginalRate)} in ${pair.nameB}.`,
    },
    {
      question: `Which province determines your 2027 income tax if you move mid-year?`,
      answer:
        'For Canadian personal income tax, you pay provincial or territorial tax based on your province of residence on December 31 of the tax year.',
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `${pair.nameA} vs. ${pair.nameB} Income Tax Comparison 2027`,
      description: `Side-by-side 2027 ${pair.nameA} and ${pair.nameB} income tax, payroll, and take-home pay comparison.`,
      path: pair.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: `${pair.nameA} vs. ${pair.nameB} Tax 2027`, path: pair.href },
    ]),
    faqSchema(faqs),
  ];

  const otherPairs = PROVINCE_COMPARISON_PAIRS.filter((item) => item.slug !== pair.slug);

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: `${pair.nameA} vs. ${pair.nameB} (2027)` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 Provincial Tax Comparison
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {pair.nameA} vs. {pair.nameB} Income Tax (2027)
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          Comparing <strong>{pair.nameA}</strong> and <strong>{pair.nameB}</strong> on{' '}
          <strong>$100,000</strong> of 2027 employment income: <strong>{c100.winnerName}</strong>{' '}
          delivers <strong>{formatCad(c100.annualSavings)}</strong> more in annual after-tax pay (
          {formatCad(c100.monthlySavings)}/month). At <strong>$200,000</strong>,{' '}
          <strong>{c200.winnerName}</strong> keeps{' '}
          <strong>{formatCad(c200.annualSavings)}</strong> more per year.
        </p>

        <EducationNote />

        <ProvinceComparisonCalculator
          defaultCodeA={codeA}
          defaultCodeB={codeB}
          defaultIncome={100_000}
          heading={`${pair.nameA} vs. ${pair.nameB} 2027 Tax Calculator`}
        />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            2027 Take-Home Pay Comparison by Salary ({pair.nameA} vs. {pair.nameB})
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-light-slate text-gray-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Gross Salary</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{pair.nameA} Net</th>
                  <th className="py-2.5 px-3 font-semibold text-right">{pair.nameB} Net</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Annual Difference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {COMPARISON_INCOME_TIERS.map((inc) => {
                  const row = compareProvinces2027(codeA, codeB, inc);
                  return (
                    <tr key={inc}>
                      <td className="py-2.5 px-3 font-semibold text-charcoal">
                        ${inc.toLocaleString('en-CA')}
                      </td>
                      <td className="py-2.5 px-3 text-right">{formatCad(row.resA.afterTaxIncome)}</td>
                      <td className="py-2.5 px-3 text-right">{formatCad(row.resB.afterTaxIncome)}</td>
                      <td className="py-2.5 px-3 text-right text-canadian-red font-semibold">
                        {row.winnerCode === 'TIE'
                          ? '$0.00'
                          : `${row.winnerCode} +${formatCad(row.annualSavings)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="my-10 rounded-xl border border-gray-200 bg-light-slate p-6">
          <h2 className="text-xl font-bold text-charcoal mb-3">
            Individual {pair.nameA} &amp; {pair.nameB} 2027 Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href={`/calculators/${c100.resA.province.slug}-income-tax-calculator/`}
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {pair.nameA} 2027 Income Tax Calculator →
            </Link>
            <Link
              href={`/calculators/${c100.resB.province.slug}-income-tax-calculator/`}
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {pair.nameB} 2027 Income Tax Calculator →
            </Link>
            <Link
              href={`/calculators/${c100.resA.province.slug}-rrsp-tax-refund-calculator/`}
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {pair.nameA} RRSP Tax Refund Calculator →
            </Link>
            <Link
              href={`/calculators/${c100.resB.province.slug}-rrsp-tax-refund-calculator/`}
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {pair.nameB} RRSP Tax Refund Calculator →
            </Link>
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            {pair.nameA} vs. {pair.nameB} Tax FAQs
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-gray-200 p-5">
                <h3 className="font-bold text-charcoal mb-2">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-xl font-bold text-charcoal mb-3">
            More 2027 Province-vs-Province Tax Comparisons
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherPairs.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-charcoal hover:border-canadian-red hover:text-canadian-red"
              >
                {item.nameA} vs. {item.nameB}
              </Link>
            ))}
          </div>
        </section>

        <NewsletterSignup variant="compact" />
      </article>
    </div>
  );
}
