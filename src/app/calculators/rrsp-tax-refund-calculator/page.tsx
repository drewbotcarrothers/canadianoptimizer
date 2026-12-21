import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import RrspRefundCalculator from '@/components/tools/RrspRefundCalculator';
import { formatCad } from '@/lib/income-tax-2026';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import {
  CRA_LIMITS_URL,
  CRA_RRSP_DEDUCTION_URL,
  RRSP_DOLLAR_LIMIT_2027,
} from '@/data/registered-account-limits';
import {
  ALL_PROVINCE_RRSP_SUMMARIES,
  RRSP_DEADLINE_2026_LABEL,
  RRSP_DOLLAR_LIMIT_2026,
} from '@/lib/rrsp-refund';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PAGE_PATH = '/calculators/rrsp-tax-refund-calculator/';

export const metadata: Metadata = buildPageMetadata({
  title: 'RRSP Tax Refund Calculator Canada (2026 & 2027)',
  description: `Calculate your 2026 or 2027 Canadian RRSP tax refund across all 13 provinces and territories before the ${RRSP_DEADLINE_2026_LABEL} deadline. Includes 18% room check and marginal rate shift.`,
  path: PAGE_PATH,
});

const FAQS = [
  {
    question: 'What is the RRSP contribution deadline for the 2026 tax year?',
    answer: `The CRA deadline to contribute to an RRSP and deduct it on your 2026 tax return is ${RRSP_DEADLINE_2026_LABEL} (the first 60 days of 2027). Contributions made after ${RRSP_DEADLINE_2026_LABEL} count toward your 2027 tax year.`,
  },
  {
    question: 'How is an RRSP tax refund calculated in Canada?',
    answer:
      'Your RRSP deduction lowers your taxable income dollar for dollar. Your tax refund equals the combined federal and provincial income tax you would pay without the contribution minus the tax you owe after deducting the contribution—including any bracket crossings or surtax reductions.',
  },
  {
    question: 'What is the maximum RRSP contribution limit for 2026 and 2027?',
    answer: `Annual new RRSP room is 18% of your prior year's earned income up to the CRA dollar cap of $${RRSP_DOLLAR_LIMIT_2026.toLocaleString('en-CA')} for 2026 and $${RRSP_DOLLAR_LIMIT_2027.toLocaleString('en-CA')} for 2027, plus unused carry-forward room from prior years, minus any pension adjustment.`,
  },
  {
    question: 'Should I contribute to an RRSP or TFSA in 2027?',
    answer:
      'RRSP contributions generally win when your current marginal tax rate is higher than your expected marginal tax rate in retirement, or when you want a larger immediate tax refund. A TFSA ($7,500 new room in 2027) is often better in lower tax brackets or when you need flexible, tax-free withdrawals.',
  },
];

export default function RrspTaxRefundCalculatorPage() {
  const schemas = [
    webApplicationSchema({
      name: 'RRSP Tax Refund Calculator Canada (2026 & 2027)',
      description:
        'Interactive Canadian RRSP tax refund and marginal-rate shift calculator for 2026 and 2027 across all 13 provinces and territories.',
      path: PAGE_PATH,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'RRSP Tax Refund Calculator', path: PAGE_PATH },
    ]),
    faqSchema(FAQS),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'RRSP Tax Refund Calculator' },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2026 &amp; 2027 CRA RRSP Calculator
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          RRSP Tax Refund Calculator Canada (2026 &amp; 2027)
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          Estimate your combined federal and provincial <strong>RRSP tax refund</strong> across
          all 13 Canadian provinces and territories. Toggle between the{' '}
          <strong>2026 tax year</strong> (deadline <strong>{RRSP_DEADLINE_2026_LABEL}</strong>, max{' '}
          <strong>${RRSP_DOLLAR_LIMIT_2026.toLocaleString('en-CA')}</strong>) and{' '}
          <strong>2027</strong> (max{' '}
          <strong>${RRSP_DOLLAR_LIMIT_2027.toLocaleString('en-CA')}</strong>) to see your
          estimated refund, net out-of-pocket cost, and marginal tax rate shift.
        </p>

        <EducationNote />

        <RrspRefundCalculator
          defaultProvince="ON"
          defaultIncome={100_000}
          defaultContribution={10_000}
          defaultYear={2026}
        />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            RRSP Tax Refund Calculators by Province &amp; Territory
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Open your province or territory for local income-tier tables ($50,000–$200,000) and
            regional tax brackets. Figures below show estimated 2026 tax savings on a{' '}
            <strong>$10,000 RRSP contribution</strong>.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-light-slate text-gray-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Province / Territory</th>
                  <th className="py-2.5 px-3 font-semibold text-right">$10k RRSP @ $80k</th>
                  <th className="py-2.5 px-3 font-semibold text-right">$10k RRSP @ $120k</th>
                  <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                    2027 @ $120k
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ALL_PROVINCE_RRSP_SUMMARIES.map((row) => (
                  <tr key={row.code}>
                    <td className="py-2.5 px-3 font-semibold">
                      <Link href={row.href} className="text-charcoal hover:text-canadian-red hover:underline">
                        {row.name} RRSP Calculator
                      </Link>
                    </td>
                    <td className="py-2.5 px-3 text-right text-canadian-red font-medium">
                      {formatCad(row.refund10kAt80k2026)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-canadian-red font-medium">
                      {formatCad(row.refund10kAt120k2026)}
                    </td>
                    <td className="py-2.5 px-3 text-right hidden sm:table-cell">
                      {formatCad(row.refund10kAt120k2027)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="my-10 rounded-xl border border-gray-200 bg-light-slate p-6">
          <h2 className="text-xl font-bold text-charcoal mb-3">
            Next Steps: Compare Accounts &amp; Lock In Your 2027 Plan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              TFSA vs. RRSP vs. FHSA Calculator →
            </Link>
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              2027 TFSA Contribution Room ($7,500) →
            </Link>
            <Link
              href="/2027-contribution-limits/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              2027 TFSA, RRSP, FHSA &amp; RESP Limits →
            </Link>
            <Link
              href="/2027-tax-checklist/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              Free 2027 Tax &amp; RRSP Checklist (PDF) →
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            CRA sources:{' '}
            <a
              href={CRA_LIMITS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-charcoal"
            >
              MP, DB, RRSP, DPSP, ALDA, TFSA limits and YMPE
            </a>{' '}
            and{' '}
            <a
              href={CRA_RRSP_DEDUCTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-charcoal"
            >
              CRA RRSP deduction limit rules
            </a>
            .
          </p>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            RRSP Tax Refund Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-gray-200 p-5">
                <h3 className="font-bold text-charcoal mb-2">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <NewsletterSignup variant="compact" />
      </article>
    </div>
  );
}
