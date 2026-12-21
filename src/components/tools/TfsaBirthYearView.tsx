import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import TfsaRoomCalculator from '@/components/tools/TfsaRoomCalculator';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import {
  CRA_INDEXATION_URL,
  CRA_LIMITS_URL,
  CRA_TFSA_BEFORE_URL,
  FHSA_ANNUAL_LIMIT,
  FHSA_LIFETIME_LIMIT,
  RRSP_DOLLAR_LIMIT_2027,
  SOURCE_REVIEWED_LABEL,
  TFSA_INDEXATION_INCREASE_2027,
  TFSA_LIMIT_2026,
  TFSA_LIMIT_2027,
  TFSA_LIMITS_REVIEWED_ISO,
  TFSA_LIMITS_REVIEWED_LABEL,
} from '@/data/registered-account-limits';
import {
  AGE_19_PROVINCES,
  ALL_TFSA_BIRTH_YEAR_SUMMARIES,
  getTfsaBirthYearSummary,
  type TfsaBirthYearSummary,
} from '@/lib/tfsa-room-2027';
import { formatDollars } from '@/lib/money';
import { breadcrumbSchema, faqSchema, webApplicationSchema } from '@/lib/site';

function formatCadExact(amount: number): string {
  return `$${amount.toLocaleString('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function cohortPlanningNotes(summary: TfsaBirthYearSummary): { heading: string; paragraphs: string[] } {
  if (summary.birthYear === 2009) {
    return {
      heading: 'What Someone Born in 2009 Needs to Know in 2027',
      paragraphs: [
        `Turning 18 in 2027 makes this your very first eligible TFSA year, giving you ${formatDollars(TFSA_LIMIT_2027)} in tax-free contribution room starting January 1, 2027—even if your 18th birthday isn’t until later in 2027 (you must wait until your birthday to open the account, but you receive the full ${formatDollars(TFSA_LIMIT_2027)} limit for the year).`,
        `If you live in a province or territory where the age of majority is 19 (${AGE_19_PROVINCES.join(', ')}), financial institutions cannot let you open a TFSA until you turn 19 in 2028. Don’t worry—CRA still grants your full ${formatDollars(TFSA_LIMIT_2027)} of 2027 room automatically, and it carries forward into 2028 when you open the account.`,
      ],
    };
  }
  if (summary.birthYear >= 2004) {
    return {
      heading: `2027 TFSA Strategy for Canadians Born in ${summary.birthYear} (Age ${summary.ageIn2027} in 2027)`,
      paragraphs: [
        `At age ${summary.ageIn2027} in 2027, your maximum cumulative TFSA room is ${formatDollars(summary.maxCumulativeRoom2027)} across ${summary.eligibleYearsCount} eligible years (${summary.firstEligibleYear}–2027). Early-career earners in lower marginal tax brackets generally get more long-term value filling a TFSA (and an FHSA if saving for a first home) before locking funds into an RRSP.`,
        `If you plan to buy your first home in Canada within the next 15 years, opening an FHSA (${formatDollars(FHSA_ANNUAL_LIMIT)}/year, ${formatDollars(FHSA_LIFETIME_LIMIT)} lifetime) starts your participation-room clock immediately alongside your TFSA—and you can defer claiming the FHSA tax deduction until a higher-income year.`,
      ],
    };
  }
  if (summary.birthYear >= 1996) {
    return {
      heading: `2027 TFSA Strategy for Canadians Born in ${summary.birthYear} (Age ${summary.ageIn2027} in 2027)`,
      paragraphs: [
        `Born in ${summary.birthYear}, you turned 18 in ${summary.turns18Year} and have accumulated up to ${formatDollars(summary.maxCumulativeRoom2027)} in lifetime TFSA room through 2027 (${summary.eligibleYearsCount} eligible years, including the new ${formatDollars(TFSA_LIMIT_2027)} 2027 limit).`,
        `Many Canadians in their late 20s and early 30s balance three registered accounts at once: an FHSA (${formatDollars(FHSA_ANNUAL_LIMIT)}/year) for a first home, a TFSA (${formatDollars(TFSA_LIMIT_2027)} new room in 2027) for flexible tax-free compounding, and an RRSP (2027 cap ${formatDollars(RRSP_DOLLAR_LIMIT_2027)}) once income crosses into higher federal/provincial brackets. Use our TFSA vs RRSP vs FHSA calculator to compare the exact after-tax math for your province.`,
      ],
    };
  }
  return {
    heading: `2027 TFSA Strategy for Canadians Born in ${summary.label}`,
    paragraphs: [
      summary.is1991OrEarlier
        ? `Because you were at least 18 in 2009 when the TFSA launched, you qualify for every single annual limit from 2009 through 2027—a maximum cumulative room of ${formatDollars(summary.maxCumulativeRoom2027)} across all ${summary.eligibleYearsCount} years (assuming continuous Canadian residency and no prior contributions).`
        : `Because you turned 18 in ${summary.turns18Year}, you have accumulated ${summary.eligibleYearsCount} years of TFSA eligibility through 2027—up to ${formatDollars(summary.maxCumulativeRoom2027)} in total tax-free contribution room if you have been a Canadian resident continuously since ${summary.firstEligibleYear}.`,
      `If you have unused catch-up room, remember that TFSA withdrawals never trigger OAS clawback or reduce income-tested benefits like CCB, making a maxed TFSA one of the highest-flexibility retirement and tax-smoothing tools in Canada. Check your 2027 provincial marginal rate to decide how to split new savings between your TFSA (${formatDollars(TFSA_LIMIT_2027)}/year) and RRSP (${formatDollars(RRSP_DOLLAR_LIMIT_2027)} cap).`,
    ],
  };
}

export function buildTfsaBirthYearMetadata(birthYear: number) {
  const summary = getTfsaBirthYearSummary(birthYear);
  const title = summary.is1991OrEarlier
    ? `2027 TFSA Limit If Born in 1991 or Earlier (${formatDollars(summary.maxCumulativeRoom2027)} Max)`
    : `2027 TFSA Limit If Born in ${summary.birthYear} (${formatDollars(summary.maxCumulativeRoom2027)} Max)`;
  const description = `If you were born in ${summary.label}, your maximum 2027 cumulative TFSA contribution room is ${formatDollars(summary.maxCumulativeRoom2027)} (${summary.eligibleYearsCount} eligible ${summary.eligibleYearsCount === 1 ? 'year' : 'years'}: ${summary.firstEligibleYear}–2027), including the new ${formatDollars(TFSA_LIMIT_2027)} 2027 limit. Free calculator & year-by-year table.`;
  return { title, description, summary };
}

export default function TfsaBirthYearView({ birthYear }: { birthYear: number }) {
  const { title, description, summary } = buildTfsaBirthYearMetadata(birthYear);
  const planning = cohortPlanningNotes(summary);

  const monthly2027 = TFSA_LIMIT_2027 / 12;
  const biweekly2027 = TFSA_LIMIT_2027 / 26;

  const idx = ALL_TFSA_BIRTH_YEAR_SUMMARIES.findIndex((item) => item.birthYear === summary.birthYear);
  const prevCohort = idx > 0 ? ALL_TFSA_BIRTH_YEAR_SUMMARIES[idx - 1] : null;
  const nextCohort =
    idx >= 0 && idx < ALL_TFSA_BIRTH_YEAR_SUMMARIES.length - 1
      ? ALL_TFSA_BIRTH_YEAR_SUMMARIES[idx + 1]
      : null;

  const faqs = [
    {
      question: `What is my 2027 TFSA contribution limit if I was born in ${summary.label}?`,
      answer: `If you were born in ${summary.label} and have been a Canadian tax resident every year since ${summary.firstEligibleYear} without contributing, your maximum cumulative TFSA room on January 1, 2027 is ${formatDollars(summary.maxCumulativeRoom2027)}. That combines ${formatDollars(summary.maxCumulativeThrough2026)} from prior eligible years plus the new ${formatDollars(TFSA_LIMIT_2027)} 2027 annual limit.`,
    },
    {
      question: `How much new TFSA room do I get on January 1, 2027?`,
      answer: `Every eligible Canadian resident aged 18 or older gets ${formatDollars(TFSA_LIMIT_2027)} in new TFSA room on January 1, 2027 (up from ${formatDollars(TFSA_LIMIT_2026)} in 2026 after the ${TFSA_INDEXATION_INCREASE_2027} CRA indexation adjustment). Any withdrawals made in 2026 are also restored on January 1, 2027.`,
    },
    {
      question: `What if I moved to Canada after ${summary.firstEligibleYear}?`,
      answer: `You only accumulate TFSA contribution room for calendar years in which you were both 18 or older and a resident of Canada for tax purposes. Select your exact arrival year in the calculator above to remove pre-arrival years automatically.`,
    },
    {
      question: `How much per month do I need to save to max out the 2027 TFSA limit?`,
      answer: `To contribute the full ${formatDollars(TFSA_LIMIT_2027)} annual 2027 limit over 12 months, set an automatic transfer of ${formatCadExact(monthly2027)} per month or ${formatCadExact(biweekly2027)} every two weeks (26 pay periods).`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: title,
      description,
      path: summary.href,
      dateModified: '2026-12-17',
    }),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: '2027 TFSA Room Calculator', path: '/calculators/tfsa-contribution-room-calculator/' },
      { name: `Born in ${summary.label}`, path: summary.href },
    ]),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'TFSA Room Calculator', href: '/calculators/tfsa-contribution-room-calculator/' },
            { label: `Born in ${summary.label}` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 TFSA Contribution Limit by Birth Year &middot; CRA Confirmed
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {title}
        </h1>
        <ReferenceByline asOf={TFSA_LIMITS_REVIEWED_LABEL} />

        {/* Direct Answer Summary Card */}
        <div className="rounded-2xl border border-gray-200 border-l-4 border-l-canadian-red bg-light-slate p-6 my-6">
          <p className="text-base md:text-lg text-charcoal leading-relaxed">
            If you were born in <strong>{summary.label}</strong>
            {summary.is1991OrEarlier
              ? ' (18 or older in 2009)'
              : ` (turned 18 in ${summary.turns18Year})`}
            , your maximum cumulative 2027 TFSA contribution room is{' '}
            <strong className="text-canadian-red">
              {formatDollars(summary.maxCumulativeRoom2027)}
            </strong>{' '}
            across <strong>{summary.eligibleYearsCount}</strong> eligible{' '}
            {summary.eligibleYearsCount === 1 ? 'year' : 'years'} ({summary.firstEligibleYear}–2027), assuming continuous Canadian tax residency and zero prior contributions. That includes the new{' '}
            <strong>{formatDollars(TFSA_LIMIT_2027)}</strong> limit effective January 1, 2027.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="bg-white rounded-xl border border-gray-200 p-3">
              <div className="text-[11px] font-bold uppercase text-gray-500">Max Room (2027)</div>
              <div className="text-xl font-extrabold text-canadian-red tabular-nums">
                {formatDollars(summary.maxCumulativeRoom2027)}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3">
              <div className="text-[11px] font-bold uppercase text-gray-500">Through 2026</div>
              <div className="text-xl font-extrabold text-charcoal tabular-nums">
                {formatDollars(summary.maxCumulativeThrough2026)}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3">
              <div className="text-[11px] font-bold uppercase text-gray-500">New 2027 Limit</div>
              <div className="text-xl font-extrabold text-charcoal tabular-nums">
                +{formatDollars(TFSA_LIMIT_2027)}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3">
              <div className="text-[11px] font-bold uppercase text-gray-500">2027 Monthly Pace</div>
              <div className="text-xl font-extrabold text-charcoal tabular-nums">
                {formatCadExact(monthly2027)}
              </div>
            </div>
          </div>
        </div>

        <EducationNote />

        {/* Pre-loaded Interactive Calculator */}
        <TfsaRoomCalculator
          defaultBirthYear={summary.birthYear}
          heading={`2027 TFSA Room Calculator (Born in ${summary.label})`}
          hideBirthYearPageLink={true}
        />

        {/* Year-by-Year Running Cumulative Table */}
        <section aria-labelledby="year-breakdown-heading" className="my-12">
          <h2 id="year-breakdown-heading" className="text-2xl font-bold text-charcoal mb-2">
            Year-by-Year TFSA Room Breakdown (Born in {summary.label})
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Official CRA annual TFSA dollar limits counted from {summary.firstEligibleYear} through 2027, plus your running cumulative total.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">Year</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">Age</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">Annual Limit</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">Cumulative</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {summary.rows.map((row) => (
                  <tr
                    key={row.year}
                    className={
                      row.year === 2027 ? 'bg-red-50/70 font-semibold' : 'hover:bg-light-slate'
                    }
                  >
                    <td className="px-2.5 sm:px-4 py-2.5 text-charcoal font-medium whitespace-nowrap">
                      {row.year}
                      {row.year === 2027 && (
                        <span className="ml-1.5 text-[10px] uppercase tracking-wider font-bold text-canadian-red bg-white border border-red-200 px-1.5 py-0.5 rounded-full">
                          New
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums text-gray-600 whitespace-nowrap">
                      {summary.is1991OrEarlier ? '18+' : row.year - summary.birthYear}
                    </td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums whitespace-nowrap">
                      {formatDollars(row.limit)}
                    </td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right font-bold text-charcoal tabular-nums whitespace-nowrap">
                      {formatDollars(row.runningTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cohort-Specific Planning Guidance */}
        <section className="my-12 rounded-2xl border border-gray-200 bg-white p-6 md:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-charcoal">{planning.heading}</h2>
          {planning.paragraphs.map((text) => (
            <p key={text.slice(0, 32)} className="text-base text-gray-700 leading-relaxed">
              {text}
            </p>
          ))}
          <div className="pt-2 flex flex-wrap gap-3 text-sm">
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="text-canadian-red font-semibold hover:underline"
            >
              Compare TFSA vs RRSP vs FHSA &rarr;
            </Link>
            <Link
              href="/2027-tax-checklist/"
              className="text-canadian-red font-semibold hover:underline"
            >
              Download Free 2027 Tax &amp; TFSA Checklist (PDF) &rarr;
            </Link>
            <Link
              href="/calculators/"
              className="text-canadian-red font-semibold hover:underline"
            >
              2027 Provincial Tax Calculators &rarr;
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="my-12">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-xl border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-charcoal mb-2">{item.question}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free 2027 Tax Checklist + Newsletter */}
        <div className="my-12">
          <NewsletterSignup variant="compact" />
        </div>

        {/* Previous / Next + All Birth Years Navigation */}
        <section className="my-12 rounded-2xl border border-gray-200 bg-light-slate p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200">
            {prevCohort ? (
              <Link
                href={prevCohort.href}
                className="text-sm font-semibold text-canadian-red hover:underline"
              >
                &larr; Born in {prevCohort.label} ({formatDollars(prevCohort.maxCumulativeRoom2027)})
              </Link>
            ) : (
              <span />
            )}
            {nextCohort ? (
              <Link
                href={nextCohort.href}
                className="text-sm font-semibold text-canadian-red hover:underline"
              >
                Born in {nextCohort.label} ({formatDollars(nextCohort.maxCumulativeRoom2027)}) &rarr;
              </Link>
            ) : (
              <span />
            )}
          </div>

          <div>
            <h2 className="text-base font-bold text-charcoal mb-3">
              Check Another Birth Year (2027 TFSA Limits)
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_TFSA_BIRTH_YEAR_SUMMARIES.map((item) => {
                const isCurrent = item.birthYear === summary.birthYear;
                return (
                  <Link
                    key={item.birthYear}
                    href={item.href}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                      isCurrent
                        ? 'bg-canadian-red text-white border-canadian-red'
                        : 'bg-white border-gray-200 text-charcoal hover:border-canadian-red hover:text-canadian-red'
                    }`}
                  >
                    {item.shortLabel}: {formatDollars(item.maxCumulativeRoom2027)}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Official Sources */}
        <section className="mt-10 pt-6 border-t border-gray-200 text-sm">
          <h2 className="text-lg font-bold text-charcoal mb-2">Official Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>
              <a href={CRA_INDEXATION_URL} className="text-canadian-red hover:underline">
                CRA: Indexation adjustment for personal income tax and benefit amounts
              </a>
              , reviewed {TFSA_LIMITS_REVIEWED_LABEL} (2027 TFSA limit {formatDollars(TFSA_LIMIT_2027)}).
            </li>
            <li>
              <a href={CRA_LIMITS_URL} className="text-canadian-red hover:underline">
                CRA: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE
              </a>
              , reviewed {SOURCE_REVIEWED_LABEL}.
            </li>
            <li>
              <a href={CRA_TFSA_BEFORE_URL} className="text-canadian-red hover:underline">
                CRA: Before you contribute to a TFSA
              </a>
              , reviewed {SOURCE_REVIEWED_LABEL}.
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-4">
            Author: Andrew. Last updated {TFSA_LIMITS_REVIEWED_ISO}. General Canadian financial education only—not personalized tax or investment advice.
          </p>
        </section>
      </article>
    </div>
  );
}
