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
  ALL_PROVINCE_RRSP_SUMMARIES,
  calculateRrspRefund,
  RRSP_DEADLINE_2026_LABEL,
  RRSP_DOLLAR_LIMIT_2026,
  RRSP_SCENARIO_CONTRIBUTIONS,
  RRSP_SCENARIO_INCOMES,
} from '@/lib/rrsp-refund';
import { breadcrumbSchema, faqSchema, webApplicationSchema } from '@/lib/site';

function formatWhole(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}`;
}

export function buildRrspProvinceMetadata(provinceCode: ProvinceCode): {
  title: string;
  description: string;
} {
  const summary = ALL_PROVINCE_RRSP_SUMMARIES.find((item) => item.code === provinceCode)!;
  return {
    title: `${summary.name} RRSP Tax Refund Calculator (2026 & 2027)`,
    description: `Estimate your ${summary.name} RRSP tax refund before the ${RRSP_DEADLINE_2026_LABEL} deadline. A $10,000 RRSP contribution saves ${formatCad(summary.refund10kAt80k2026)} at $80,000 income or ${formatCad(summary.refund10kAt120k2026)} at $120,000.`,
  };
}

export default function RrspProvinceView({ provinceCode }: { provinceCode: ProvinceCode }) {
  const summary = ALL_PROVINCE_RRSP_SUMMARIES.find((item) => item.code === provinceCode)!;
  const sample100k = calculateRrspRefund({
    year: 2026,
    provinceCode,
    income: 100_000,
    contribution: 10_000,
  });
  const sample100k2027 = calculateRrspRefund({
    year: 2027,
    provinceCode,
    income: 100_000,
    contribution: 10_000,
  });

  const faqs = [
    {
      question: `How much tax does a $10,000 RRSP contribution save in ${summary.name}?`,
      answer: `For the 2026 tax year (deadline ${RRSP_DEADLINE_2026_LABEL}), a $10,000 RRSP contribution in ${summary.name} saves about ${formatCad(summary.refund10kAt80k2026)} at $80,000 income, ${formatCad(sample100k.estimatedRefund)} at $100,000 income, and ${formatCad(summary.refund10kAt120k2026)} at $120,000 income. For 2027, a $10,000 contribution at $100,000 income saves about ${formatCad(sample100k2027.estimatedRefund)}.`,
    },
    {
      question: `What is the RRSP deadline for 2026 taxes in ${summary.name}?`,
      answer: `The CRA deadline to contribute to an RRSP and deduct it on your 2026 ${summary.name} income tax return is ${RRSP_DEADLINE_2026_LABEL} (the first 60 days of 2027). Contributions made after ${RRSP_DEADLINE_2026_LABEL} apply to the 2027 tax year.`,
    },
    {
      question: `What is the maximum RRSP contribution limit for 2026 and 2027?`,
      answer: `Your personal RRSP deduction limit is 18% of your prior year's earned income up to the CRA dollar cap (${formatWhole(RRSP_DOLLAR_LIMIT_2026)} for 2026 and ${formatWhole(RRSP_DOLLAR_LIMIT_2027)} for 2027), plus any unused room carried forward from prior years, minus any pension adjustment.`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `${summary.name} RRSP Tax Refund Calculator`,
      description: `Interactive ${summary.name} RRSP tax refund and deduction calculator for 2026 (March 1, 2027 deadline) and 2027.`,
      path: summary.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'RRSP Tax Refund Calculator', path: '/calculators/rrsp-tax-refund-calculator/' },
      { name: `${summary.name} RRSP Refund`, path: summary.href },
    ]),
    faqSchema(faqs),
  ];

  const otherProvinces = ALL_PROVINCE_RRSP_SUMMARIES.filter(
    (item) => item.code !== provinceCode
  );

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'RRSP Tax Refund Calculator', href: '/calculators/rrsp-tax-refund-calculator/' },
            { label: summary.name },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2026 &amp; 2027 Provincial RRSP Calculator
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {summary.name} RRSP Tax Refund Calculator
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          In <strong>{summary.name}</strong>, a <strong>$10,000 RRSP contribution</strong> at{' '}
          <strong>$100,000</strong> of 2026 taxable income saves about{' '}
          <strong>{formatCad(sample100k.estimatedRefund)}</strong> in combined federal and provincial
          income tax (an effective refund rate of{' '}
          <strong>{formatPercent(sample100k.effectiveRefundRate)}</strong>), lowering your net
          out-of-pocket cost to <strong>{formatCad(sample100k.netOutOfPocketCost)}</strong>.
          Contributions made by <strong>{RRSP_DEADLINE_2026_LABEL}</strong> can be claimed on your
          2026 tax return.
        </p>

        <EducationNote />

        <RrspRefundCalculator
          defaultProvince={provinceCode}
          defaultIncome={100_000}
          defaultContribution={10_000}
          defaultYear={2026}
          heading={`${summary.name} RRSP Tax Refund Calculator`}
          hideProvincePageLink={true}
        />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            {summary.name} RRSP Tax Refund by Income &amp; Contribution (2026 Tax Year)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Estimated combined federal + {summary.name} tax savings for contributions claimed on
            your 2026 return (deadline {RRSP_DEADLINE_2026_LABEL}).
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-light-slate text-gray-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Taxable Income</th>
                  {RRSP_SCENARIO_CONTRIBUTIONS.map((c) => (
                    <th key={c} className="py-2.5 px-3 font-semibold text-right">
                      {formatWhole(c)} RRSP
                    </th>
                  ))}
                  <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                    Marginal Rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {RRSP_SCENARIO_INCOMES.map((inc) => {
                  const base = calculateRrspRefund({
                    year: 2026,
                    provinceCode,
                    income: inc,
                    contribution: 5_000,
                  });
                  return (
                    <tr key={inc}>
                      <td className="py-2.5 px-3 font-semibold text-charcoal">
                        {formatWhole(inc)}
                      </td>
                      {RRSP_SCENARIO_CONTRIBUTIONS.map((contrib) => {
                        const r = calculateRrspRefund({
                          year: 2026,
                          provinceCode,
                          income: inc,
                          contribution: contrib,
                        });
                        return (
                          <td key={contrib} className="py-2.5 px-3 text-right text-canadian-red font-medium">
                            {formatCad(r.estimatedRefund)}
                          </td>
                        );
                      })}
                      <td className="py-2.5 px-3 text-right hidden sm:table-cell">
                        {formatPercent(base.marginalRateBefore)}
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
            Related {summary.name} &amp; 2027 Tax Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href={`/calculators/${summary.slug}-income-tax-calculator/`}
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              {summary.name} Income Tax Calculator (2027) →
            </Link>
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              TFSA vs. RRSP vs. FHSA Comparison →
            </Link>
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              2027 TFSA Contribution Room Calculator →
            </Link>
            <Link
              href="/2027-tax-checklist/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              Free 2027 Tax &amp; RRSP Checklist (PDF) →
            </Link>
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            {summary.name} RRSP Frequently Asked Questions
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
            RRSP Tax Refund Calculators for Other Provinces &amp; Territories
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherProvinces.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-charcoal hover:border-canadian-red hover:text-canadian-red"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        <NewsletterSignup variant="compact" />
      </article>
    </div>
  );
}
