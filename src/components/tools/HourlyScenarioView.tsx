import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import HourlyWageCalculator from '@/components/tools/HourlyWageCalculator';
import { formatCad, formatPercent, type ProvinceCode } from '@/lib/income-tax-2026';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import {
  ALL_HOURLY_SCENARIO_SUMMARIES,
  calculateHourlyWage2027,
} from '@/lib/hourly-wage-2027';
import { breadcrumbSchema, faqSchema, webApplicationSchema } from '@/lib/site';

export function buildHourlyScenarioMetadata(
  hourlyRate: number,
  provinceCode: ProvinceCode
): { title: string; description: string } {
  const summary = ALL_HOURLY_SCENARIO_SUMMARIES.find(
    (item) => item.hourlyRate === hourlyRate && item.provinceCode === provinceCode
  )!;
  return {
    title: `$${hourlyRate} an Hour After Tax in ${summary.provinceName} (2027 Calculator)`,
    description: `In 2027, $${hourlyRate}/hour at 40 hrs/week in ${summary.provinceName} equals ${formatCad(summary.annualGross40h)} gross and ${formatCad(summary.annualNet40h)}/year after tax (${formatCad(summary.biweeklyNet40h)} biweekly).`,
  };
}

export default function HourlyScenarioView({
  hourlyRate,
  provinceCode,
}: {
  hourlyRate: number;
  provinceCode: ProvinceCode;
}) {
  const summary = ALL_HOURLY_SCENARIO_SUMMARIES.find(
    (item) => item.hourlyRate === hourlyRate && item.provinceCode === provinceCode
  )!;

  const s375 = calculateHourlyWage2027({
    hourlyRate,
    hoursPerWeek: 37.5,
    weeksPerYear: 52,
    provinceCode,
  });
  const s40 = calculateHourlyWage2027({
    hourlyRate,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    provinceCode,
  });
  const s40Ot5 = calculateHourlyWage2027({
    hourlyRate,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    overtimeHoursPerWeek: 5,
    provinceCode,
  });

  const schedules = [
    { label: '37.5 hrs/wk (Full-Time Office)', res: s375 },
    { label: '40 hrs/wk (Standard Full-Time)', res: s40 },
    { label: '40 hrs/wk + 5 hrs Overtime (1.5x)', res: s40Ot5 },
  ];

  const faqs = [
    {
      question: `How much is $${hourlyRate} an hour annually in ${summary.provinceName}?`,
      answer: `At 40 hours per week for 52 weeks (2,080 hours), $${hourlyRate}/hour is ${formatCad(s40.annualGross)} gross per year. At 37.5 hours per week (1,950 hours), it is ${formatCad(s375.annualGross)} gross per year.`,
    },
    {
      question: `What is $${hourlyRate} an hour after tax in ${summary.provinceName} in 2027?`,
      answer: `On a 40-hour workweek in ${summary.provinceName} in 2027, $${hourlyRate}/hour leaves ${formatCad(s40.annualNet)} per year after federal tax, ${summary.provinceName} provincial tax, and ${provinceCode === 'QC' ? 'QPP, EI, and QPIP' : 'CPP, CPP2, and EI'}—about ${formatCad(s40.biweeklyNet)} per biweekly paycheque or ${formatCad(s40.effectiveHourlyNet)}/hour net.`,
    },
    {
      question: `How much extra take-home pay does 5 hours of 1.5x overtime add at $${hourlyRate}/hr?`,
      answer: `Working 5 overtime hours per week at 1.5x ($${(hourlyRate * 1.5).toFixed(2)}/hr) raises gross annual pay from ${formatCad(s40.annualGross)} to ${formatCad(s40Ot5.annualGross)} and increases annual after-tax pay in ${summary.provinceName} by ${formatCad(s40Ot5.annualNet - s40.annualNet)}.`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `$${hourlyRate} an Hour After Tax in ${summary.provinceName} (2027)`,
      description: `2027 ${summary.provinceName} hourly-to-salary and take-home pay calculator for $${hourlyRate}/hr.`,
      path: summary.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'Hourly to Salary Calculator', path: '/calculators/hourly-to-salary-calculator/' },
      { name: `$${hourlyRate}/hr in ${summary.provinceName}`, path: summary.href },
    ]),
    faqSchema(faqs),
  ];

  const siblingRates = ALL_HOURLY_SCENARIO_SUMMARIES.filter(
    (item) => item.provinceCode === provinceCode && item.hourlyRate !== hourlyRate
  );
  const siblingProvinces = ALL_HOURLY_SCENARIO_SUMMARIES.filter(
    (item) => item.hourlyRate === hourlyRate && item.provinceCode !== provinceCode
  );

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'Hourly to Salary Calculator', href: '/calculators/hourly-to-salary-calculator/' },
            { label: `$${hourlyRate}/hr in ${summary.provinceName}` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 {summary.provinceName} Hourly Take-Home Pay
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          ${hourlyRate} an Hour After Tax in {summary.provinceName} (2027)
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          At 40 hours per week in <strong>{summary.provinceName}</strong>,{' '}
          <strong>${hourlyRate} an hour</strong> equals{' '}
          <strong>{formatCad(s40.annualGross)}</strong> gross per year. After 2027 federal tax,{' '}
          {summary.provinceName} provincial tax, and{' '}
          {provinceCode === 'QC' ? 'QPP, EI, and QPIP' : 'CPP, CPP2, and EI'}, your estimated
          take-home pay is <strong>{formatCad(s40.annualNet)}/year</strong> (
          <strong>{formatCad(s40.biweeklyNet)}</strong> per biweekly paycheque, or{' '}
          <strong>{formatCad(s40.effectiveHourlyNet)}/hr</strong> net).
        </p>

        <EducationNote />

        <HourlyWageCalculator
          defaultProvince={provinceCode}
          defaultRate={hourlyRate}
          defaultHoursPerWeek={40}
          defaultWeeksPerYear={52}
          defaultOvertimeHours={0}
          heading={`2027 $${hourlyRate}/hr ${summary.provinceName} Take-Home Calculator`}
        />

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            ${hourlyRate}/hr Work Schedule Comparison in {summary.provinceName} (2027)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-light-slate text-gray-600">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Schedule</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Annual Gross</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Annual Net</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Biweekly Net</th>
                  <th className="py-2.5 px-3 font-semibold text-right hidden sm:table-cell">
                    Net $/hr
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schedules.map((row) => (
                  <tr key={row.label}>
                    <td className="py-2.5 px-3 font-semibold text-charcoal">{row.label}</td>
                    <td className="py-2.5 px-3 text-right">{formatCad(row.res.annualGross)}</td>
                    <td className="py-2.5 px-3 text-right text-canadian-red font-semibold">
                      {formatCad(row.res.annualNet)}
                    </td>
                    <td className="py-2.5 px-3 text-right">{formatCad(row.res.biweeklyNet)}</td>
                    <td className="py-2.5 px-3 text-right hidden sm:table-cell">
                      {formatCad(row.res.effectiveHourlyNet)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            2027 marginal tax rate at 40 hrs/week: {formatPercent(s40.marginalRate)}.
          </p>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            ${hourlyRate}/hr in {summary.provinceName} Frequently Asked Questions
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
              Other Hourly Wages in {summary.provinceName}
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingRates.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
                >
                  ${item.hourlyRate}/hr in {item.provinceName}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-charcoal mb-2">
              ${hourlyRate}/hr After Tax in Other Provinces
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingProvinces.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
                >
                  ${item.hourlyRate}/hr in {item.provinceName}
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
