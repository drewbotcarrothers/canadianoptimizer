import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import HourlyWageCalculator from '@/components/tools/HourlyWageCalculator';
import { formatCad } from '@/lib/income-tax-2026';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import { ALL_HOURLY_SCENARIO_SUMMARIES, HOURLY_TIERS } from '@/lib/hourly-wage-2027';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PAGE_PATH = '/calculators/hourly-to-salary-calculator/';

export const metadata: Metadata = buildPageMetadata({
  title: 'Hourly to Salary & Take-Home Pay Calculator Canada (2027)',
  description:
    'Convert your hourly wage (and 1.5x overtime) into 2027 annual, monthly, and biweekly take-home pay across all 13 Canadian provinces and territories.',
  path: PAGE_PATH,
});

const FAQS = [
  {
    question: 'How do you convert an hourly wage to an annual salary in Canada?',
    answer:
      'Multiply your hourly wage by your regular hours per week and weeks per year (for example, 40 hours x 52 weeks = 2,080 hours, or 37.5 hours x 52 weeks = 1,950 hours). Any overtime hours at 1.5x are added on top.',
  },
  {
    question: 'What is deducted from an hourly paycheque in 2027?',
    answer:
      'Employers withhold 2027 federal income tax, provincial or territorial income tax, CPP and CPP2 (or QPP and QPP2 in Quebec), EI premiums (and QPIP in Quebec).',
  },
  {
    question: 'How much is $35 an hour after tax in Canada in 2027?',
    answer:
      'At 40 hours/week ($72,800 gross), $35/hour leaves roughly $54,000–$56,500 after tax depending on province—around $2,080–$2,175 per biweekly paycheque.',
  },
];

export default function HourlyToSalaryCalculatorPage() {
  const schemas = [
    webApplicationSchema({
      name: 'Hourly to Salary & Take-Home Pay Calculator Canada (2027)',
      description:
        'Convert hourly pay and 1.5x overtime into 2027 Canadian take-home pay across all 13 provinces and territories.',
      path: PAGE_PATH,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'Hourly to Salary Calculator', path: PAGE_PATH },
    ]),
    faqSchema(FAQS),
  ];

  const provinces = [
    { code: 'ON', name: 'Ontario' },
    { code: 'BC', name: 'British Columbia' },
    { code: 'AB', name: 'Alberta' },
    { code: 'QC', name: 'Quebec' },
  ] as const;

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'Hourly to Salary Calculator' },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 Canadian Paycheque Calculator
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          Hourly to Salary &amp; Take-Home Pay Calculator (2027)
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          Convert any hourly wage—including 37.5-hour or 40-hour schedules and{' '}
          <strong>1.5x overtime</strong>—into your 2027 gross salary, annual net pay, and{' '}
          <strong>biweekly take-home paycheque</strong> across all 13 provinces and territories.
        </p>

        <EducationNote />

        <HourlyWageCalculator />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            2027 Hourly Take-Home Breakdowns ($25–$50/hr)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Select a wage and province below for a full 37.5h vs. 40h vs. overtime breakdown
            (annual net shown for 40 hrs/week):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {provinces.map((prov) => {
              const items = ALL_HOURLY_SCENARIO_SUMMARIES.filter(
                (item) => item.provinceCode === prov.code
              );
              return (
                <div key={prov.code} className="rounded-xl border border-gray-200 bg-light-slate p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal mb-3 pb-2 border-b border-gray-200">
                    {prov.name}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {HOURLY_TIERS.map((rate) => {
                      const row = items.find((i) => i.hourlyRate === rate)!;
                      return (
                        <li key={row.slug} className="flex items-center justify-between gap-2">
                          <Link
                            href={row.href}
                            className="font-semibold text-canadian-red hover:underline"
                          >
                            ${rate}/hr
                          </Link>
                          <span className="text-gray-700 tabular-nums">
                            {formatCad(row.annualNet40h)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Hourly to Salary Frequently Asked Questions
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
