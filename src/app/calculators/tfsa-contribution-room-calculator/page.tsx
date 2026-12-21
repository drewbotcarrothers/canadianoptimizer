import type { Metadata } from 'next';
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
  SOURCE_REVIEWED_LABEL,
  TFSA_ANNUAL_LIMITS,
  TFSA_CUMULATIVE_SINCE_2009,
  TFSA_CUMULATIVE_THROUGH_2026,
  TFSA_INDEXATION_INCREASE_2027,
  TFSA_LIMIT_2026,
  TFSA_LIMIT_2027,
  TFSA_LIMITS_REVIEWED_ISO,
  TFSA_LIMITS_REVIEWED_LABEL,
} from '@/data/registered-account-limits';
import { AGE_19_PROVINCES, ALL_TFSA_BIRTH_YEAR_SUMMARIES } from '@/lib/tfsa-room-2027';
import { formatDollars } from '@/lib/money';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PATH = '/calculators/tfsa-contribution-room-calculator/';
const TITLE = '2027 TFSA Contribution Room Calculator (By Birth Year 1991–2009)';
const DESCRIPTION = `Calculate your exact 2027 Canadian TFSA contribution room by birth year (1991–2009), arrival year, prior deposits, and 2026 withdrawals. Includes the new ${formatDollars(TFSA_LIMIT_2027)} 2027 limit (${formatDollars(TFSA_CUMULATIVE_SINCE_2009)} max cumulative).`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const FAQS = [
  {
    question: 'What is the 2027 TFSA contribution limit in Canada?',
    answer: `The CRA 2027 annual TFSA dollar limit is ${formatDollars(TFSA_LIMIT_2027)}, effective January 1, 2027 (up from ${formatDollars(TFSA_LIMIT_2026)} in 2026 after the ${TFSA_INDEXATION_INCREASE_2027} CRA indexation adjustment). For someone eligible every year since 2009 who has never contributed, maximum cumulative room is ${formatDollars(TFSA_CUMULATIVE_SINCE_2009)}.`,
  },
  {
    question: 'Why does CRA My Account often show the wrong TFSA room in January?',
    answer:
      'Financial institutions submit prior-year TFSA transaction records to the CRA in late February and March. In January and early February, CRA My Account typically does not reflect your late-2026 contributions or withdrawals. Always track your own deposits and withdrawals before contributing in January 2027.',
  },
  {
    question: 'How do TFSA withdrawals affect my 2027 contribution room?',
    answer:
      'Any amount you withdrew from your TFSA on or before December 31, 2026 is added back to your contribution room on January 1, 2027 alongside the new $7,500 limit. Withdrawals made during 2027 are not added back until January 1, 2028.',
  },
  {
    question: 'Do I get TFSA room at 18 if my province’s age of majority is 19?',
    answer: `Yes. Even in provinces and territories where the age of majority is 19 (${AGE_19_PROVINCES.join(', ')}), the CRA still grants full TFSA room for the calendar year you turn 18 if you are a Canadian resident with a valid SIN. You simply cannot open the account until you turn 19, at which point that unused age-18 room carries forward.`,
  },
  {
    question: 'What happens if I over-contribute to my TFSA in 2027?',
    answer:
      'The CRA charges a penalty tax of 1% per month on the highest excess TFSA amount in each month that an excess remains in your account. Withdraw the excess amount promptly to stop additional monthly penalties.',
  },
];

export default function TfsaContributionRoomCalculatorPage() {
  const schemas = [
    webApplicationSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
      dateModified: '2026-12-17',
    }),
    faqSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: '2027 TFSA Contribution Room Calculator', path: PATH },
    ]),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: '2027 TFSA Contribution Room Calculator' },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          Updated for January 1, 2027 &middot; CRA Confirmed $7,500 Limit
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {TITLE}
        </h1>
        <ReferenceByline asOf={TFSA_LIMITS_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          On <strong>January 1, 2027</strong>, every eligible Canadian resident aged 18 or older gains{' '}
          <strong>{formatDollars(TFSA_LIMIT_2027)}</strong> in new TFSA contribution room (bringing the maximum lifetime total since 2009 to{' '}
          <strong>{formatDollars(TFSA_CUMULATIVE_SINCE_2009)}</strong>, up from {formatDollars(TFSA_CUMULATIVE_THROUGH_2026)} in 2026). Enter your birth year, residency start year, prior contributions, and prior withdrawals below to find your exact available room for 2027.
        </p>

        <EducationNote />

        <TfsaRoomCalculator defaultBirthYear={1991} />

        {/* Birth Year Lookup Table (links to all 19 programmatic pages) */}
        <section aria-labelledby="birth-year-table-heading" className="my-12">
          <h2 id="birth-year-table-heading" className="text-2xl font-bold text-charcoal mb-2">
            2027 Cumulative TFSA Limit by Birth Year (1991–2009)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Assuming continuous Canadian tax residency since turning 18 (or 2009) and zero prior contributions. Click any birth year for a pre-loaded calculator and year-by-year running table.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">Birth Year</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">From</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">Yrs</th>
                  <th scope="col" className="hidden sm:table-cell px-4 py-3 font-semibold text-right">Through 2026</th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">2027 Max</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ALL_TFSA_BIRTH_YEAR_SUMMARIES.map((row) => (
                  <tr key={row.birthYear} className="hover:bg-light-slate transition-colors">
                    <th scope="row" className="px-2.5 sm:px-4 py-2.5 text-left font-semibold whitespace-nowrap">
                      <Link href={row.href} className="text-canadian-red hover:underline">
                        {row.is1991OrEarlier ? '1991 or earlier' : row.birthYear} &rarr;
                      </Link>
                    </th>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums whitespace-nowrap">{row.firstEligibleYear}</td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums whitespace-nowrap">{row.eligibleYearsCount}</td>
                    <td className="hidden sm:table-cell px-4 py-2.5 text-right tabular-nums text-gray-500 whitespace-nowrap">
                      {formatDollars(row.maxCumulativeThrough2026)}
                    </td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right font-bold text-charcoal tabular-nums whitespace-nowrap">
                      {formatDollars(row.maxCumulativeRoom2027)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Historical Annual Limits Table */}
        <section aria-labelledby="history-heading" className="my-12">
          <h2 id="history-heading" className="text-2xl font-bold text-charcoal mb-2">
            Annual TFSA Contribution Limits History (2009–2027)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Every published annual dollar limit from the program&apos;s launch in 2009 through the newly indexed {formatDollars(TFSA_LIMIT_2027)} limit for 2027.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {TFSA_ANNUAL_LIMITS.map((row) => (
              <div
                key={row.year}
                className={`rounded-xl border p-3 text-center ${
                  row.year === 2027
                    ? 'border-canadian-red bg-red-50'
                    : 'border-gray-200 bg-light-slate'
                }`}
              >
                <div className="text-xs font-semibold text-gray-500">{row.year}</div>
                <div
                  className={`text-lg font-extrabold tabular-nums mt-0.5 ${
                    row.year === 2027 ? 'text-canadian-red' : 'text-charcoal'
                  }`}
                >
                  {formatDollars(row.limit ?? 0)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Canadian Rules */}
        <section aria-labelledby="rules-heading" className="my-12 space-y-4">
          <h2 id="rules-heading" className="text-2xl font-bold text-charcoal">
            5 TFSA Contribution Room Rules Every Canadian Should Check Before Depositing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
              <h3 className="font-bold text-charcoal mb-1.5">1. Track your own room in January</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Banks and brokerages report 2026 TFSA activity to the CRA in spring. Your CRA My Account balance in January or February often lags behind reality—relying on it blindly is the #1 cause of accidental over-contributions.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
              <h3 className="font-bold text-charcoal mb-1.5">2. Investment gains do not eat up room</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Only <strong>contributions</strong> reduce your room and only <strong>withdrawals</strong> add room back the next January 1. If a $50,000 contribution grows to $90,000 and you withdraw $90,000 in 2026, you gain $90,000 of room on January 1, 2027.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
              <h3 className="font-bold text-charcoal mb-1.5">3. Newcomers &amp; non-resident years</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Newcomers to Canada start accumulating full annual TFSA room in the calendar year they become Canadian tax residents (provided they are 18+ with a valid SIN). You do not earn room for any full calendar year spent as a non-resident.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
              <h3 className="font-bold text-charcoal mb-1.5">4. Age 18 vs. age 19 provinces</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                In {AGE_19_PROVINCES.join(', ')}, you must be 19 to sign a TFSA contract—but CRA still grants you full TFSA room for the year you turn 18, which carries forward automatically when you open your account at 19.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="faq-heading" className="my-12">
          <h2 id="faq-heading" className="text-2xl font-bold text-charcoal mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.question} className="rounded-xl border border-gray-200 p-5">
                <h3 className="text-lg font-bold text-charcoal mb-2">{item.question}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <div className="my-12">
          <NewsletterSignup variant="compact" />
        </div>

        {/* Companion Tools */}
        <section className="my-10 rounded-2xl border border-gray-200 bg-light-slate p-6">
          <h2 className="text-lg font-bold text-charcoal mb-3">Next Steps for Your 2027 Plan</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              TFSA vs RRSP vs FHSA Calculator &rarr;
            </Link>
            <Link
              href="/2027-tax-checklist/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Free 2027 Tax &amp; TFSA Checklist (PDF) &rarr;
            </Link>
            <Link
              href="/2027-contribution-limits/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              All 2027 CRA Contribution Limits &rarr;
            </Link>
            <Link
              href="/calculators/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              All 2027 Calculators &rarr;
            </Link>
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
              , reviewed {TFSA_LIMITS_REVIEWED_LABEL} (2027 annual TFSA limit {formatDollars(TFSA_LIMIT_2027)}, {TFSA_INDEXATION_INCREASE_2027} indexation).
            </li>
            <li>
              <a href={CRA_LIMITS_URL} className="text-canadian-red hover:underline">
                CRA: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE
              </a>
              , reviewed {SOURCE_REVIEWED_LABEL} (2009–2026 TFSA annual limits).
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
