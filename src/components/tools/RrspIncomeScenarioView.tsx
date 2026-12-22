import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import RrspRefundCalculator from '@/components/tools/RrspRefundCalculator';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import { RRSP_DOLLAR_LIMIT_2027 } from '@/data/registered-account-limits';
import {
  calculateRrspRefund,
  RRSP_DEADLINE_2026_LABEL,
  RRSP_DOLLAR_LIMIT_2026,
} from '@/lib/rrsp-refund';
import { ALL_RRSP_INCOME_SCENARIOS } from '@/lib/province-comparison-2027';
import { breadcrumbSchema, faqSchema, webApplicationSchema } from '@/lib/site';

function formatWhole(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}`;
}

export function buildRrspIncomeScenarioMetadata(
  income: number,
  provinceCode: ProvinceCode
): { title: string; description: string } {
  const summary = ALL_RRSP_INCOME_SCENARIOS.find(
    (item) => item.income === income && item.provinceCode === provinceCode
  )!;
  const r10k = calculateRrspRefund({
    year: 2026,
    provinceCode,
    income,
    contribution: 10_000,
  });
  return {
    title: `RRSP Tax Refund on ${formatWhole(income)} in ${summary.provinceName} (2026 & 2027)`,
    description: `On ${formatWhole(income)} income in ${summary.provinceName}, a $10,000 RRSP contribution before ${RRSP_DEADLINE_2026_LABEL} saves ${formatCad(r10k.estimatedRefund)} (${formatPercent(r10k.effectiveRefundRate)} refund rate). Compare $2,500 to 18% max.`,
  };
}

export default function RrspIncomeScenarioView({
  income,
  provinceCode,
}: {
  income: number;
  provinceCode: ProvinceCode;
}) {
  const summary = ALL_RRSP_INCOME_SCENARIOS.find(
    (item) => item.income === income && item.provinceCode === provinceCode
  )!;

  const eighteenPercent2026 = Math.min(RRSP_DOLLAR_LIMIT_2026, Math.round(income * 0.18));
  const contributionAmounts = [2_500, 5_000, 10_000, 15_000, eighteenPercent2026].filter(
    (value, index, arr) => arr.indexOf(value) === index
  );

  const r10k2026 = calculateRrspRefund({
    year: 2026,
    provinceCode,
    income,
    contribution: 10_000,
  });
  const r10k2027 = calculateRrspRefund({
    year: 2027,
    provinceCode,
    income,
    contribution: 10_000,
  });
  const rMax2026 = calculateRrspRefund({
    year: 2026,
    provinceCode,
    income,
    contribution: eighteenPercent2026,
  });

  const faqs = [
    {
      question: `How much RRSP refund do you get on ${formatWhole(income)} income in ${summary.provinceName}?`,
      answer: `On ${formatWhole(income)} of 2026 taxable income in ${summary.provinceName}, a $10,000 RRSP contribution saves ${formatCad(r10k2026.estimatedRefund)} (${formatPercent(r10k2026.effectiveRefundRate)} effective refund rate), making your net out-of-pocket cost ${formatCad(r10k2026.netOutOfPocketCost)}. For 2027, a $10,000 contribution saves ${formatCad(r10k2027.estimatedRefund)}.`,
    },
    {
      question: `What is 18% RRSP room on ${formatWhole(income)} income?`,
      answer: `18% of ${formatWhole(income)} is ${formatWhole(income * 0.18)}, which is within the CRA dollar cap (${formatWhole(RRSP_DOLLAR_LIMIT_2026)} for 2026 and ${formatWhole(RRSP_DOLLAR_LIMIT_2027)} for 2027). Contributing ${formatWhole(eighteenPercent2026)} for 2026 in ${summary.provinceName} saves about ${formatCad(rMax2026.estimatedRefund)} in income tax.`,
    },
    {
      question: `When is the deadline to claim a 2026 RRSP deduction in ${summary.provinceName}?`,
      answer: `Contributions made on or before ${RRSP_DEADLINE_2026_LABEL} (the first 60 days of 2027) can be deducted on your 2026 ${summary.provinceName} tax return.`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `RRSP Tax Refund on ${formatWhole(income)} in ${summary.provinceName}`,
      description: `2026 and 2027 RRSP tax refund breakdown for ${formatWhole(income)} income in ${summary.provinceName}.`,
      path: summary.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'RRSP Tax Refund Calculator', path: '/calculators/rrsp-tax-refund-calculator/' },
      { name: `${formatWhole(income)} in ${summary.provinceName}`, path: summary.href },
    ]),
    faqSchema(faqs),
  ];

  const siblingIncomes = ALL_RRSP_INCOME_SCENARIOS.filter(
    (item) => item.provinceCode === provinceCode && item.income !== income
  );
  const siblingProvinces = ALL_RRSP_INCOME_SCENARIOS.filter(
    (item) => item.income === income && item.provinceCode !== provinceCode
  );

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'RRSP Tax Refund Calculator', href: '/calculators/rrsp-tax-refund-calculator/' },
            { label: `${formatWhole(income)} in ${summary.provinceName}` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2026 &amp; 2027 {summary.provinceName} RRSP Refund
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          RRSP Tax Refund on {formatWhole(income)} Income in {summary.provinceName}
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          On <strong>{formatWhole(income)}</strong> of 2026 taxable income in{' '}
          <strong>{summary.provinceName}</strong>, a <strong>$10,000 RRSP contribution</strong>{' '}
          made by <strong>{RRSP_DEADLINE_2026_LABEL}</strong> saves approximately{' '}
          <strong>{formatCad(r10k2026.estimatedRefund)}</strong> in combined federal and provincial
          income tax (<strong>{formatPercent(r10k2026.effectiveRefundRate)}</strong> effective
          savings rate), reducing your net out-of-pocket cost to{' '}
          <strong>{formatCad(r10k2026.netOutOfPocketCost)}</strong>.
        </p>

        <EducationNote />

        <RrspRefundCalculator
          defaultProvince={provinceCode}
          defaultIncome={income}
          defaultContribution={10_000}
          defaultYear={2026}
          heading={`${summary.provinceName} RRSP Refund Calculator (${formatWhole(income)} Income)`}
        />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            RRSP Contribution Breakdown at {formatWhole(income)} in {summary.provinceName} (2026)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-light-slate text-gray-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">RRSP Contribution</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Est. 2026 Refund</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Net Cost</th>
                  <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                    Effective Rate
                  </th>
                  <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                    2027 Refund
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {contributionAmounts.map((amount) => {
                  const r26 = calculateRrspRefund({
                    year: 2026,
                    provinceCode,
                    income,
                    contribution: amount,
                  });
                  const r27 = calculateRrspRefund({
                    year: 2027,
                    provinceCode,
                    income,
                    contribution: amount,
                  });
                  return (
                    <tr key={amount}>
                      <td className="py-2.5 px-3 font-semibold text-charcoal">
                        {formatWhole(amount)}
                        {amount === eighteenPercent2026 ? ' (18%)' : ''}
                      </td>
                      <td className="py-2.5 px-3 text-right text-canadian-red font-semibold">
                        {formatCad(r26.estimatedRefund)}
                      </td>
                      <td className="py-2.5 px-3 text-right">{formatCad(r26.netOutOfPocketCost)}</td>
                      <td className="py-2.5 px-3 text-right hidden sm:table-cell">
                        {formatPercent(r26.effectiveRefundRate)}
                      </td>
                      <td className="py-2.5 px-3 text-right hidden sm:table-cell">
                        {formatCad(r27.estimatedRefund)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            {summary.provinceName} {formatWhole(income)} RRSP Frequently Asked Questions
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

        <section className="my-10 space-y-5 rounded-xl border border-gray-200 bg-light-slate p-6">
          <div>
            <h2 className="text-base font-bold text-charcoal mb-2">
              Other Income Tiers in {summary.provinceName}
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingIncomes.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
                >
                  {formatWhole(item.income)} in {item.provinceName}
                </Link>
              ))}
              <Link
                href={`/calculators/${summary.provinceSlug}-rrsp-tax-refund-calculator/`}
                className="rounded-full bg-charcoal px-3 py-1.5 text-xs font-semibold text-white hover:bg-canadian-red"
              >
                Full {summary.provinceName} RRSP Guide →
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-charcoal mb-2">
              RRSP Refund on {formatWhole(income)} in Other Provinces
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingProvinces.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
                >
                  {formatWhole(item.income)} in {item.provinceName}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSignup variant="compact" />
      </article>
    </div>
  );
}
