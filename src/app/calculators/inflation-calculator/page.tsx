import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import InflationCalculator from '@/components/tools/InflationCalculator';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import {
  BANK_OF_CANADA_INFLATION_CALCULATOR_URL,
  CPI_DATA_REVIEWED_ISO,
  CPI_DATA_REVIEWED_LABEL,
  LATEST_MONTHLY_CPI,
  STATCAN_ANNUAL_TABLE_ID,
  STATCAN_ANNUAL_TABLE_URL,
  STATCAN_MONTHLY_TABLE_ID,
  STATCAN_MONTHLY_TABLE_URL,
  STATCAN_MONTHLY_VECTOR,
  adjustedAmount,
  annualInflationRatePct,
  getAnnualCpi,
  hundredDollarsIn2025,
} from '@/data/cpi-canada';
import { formatDollars } from '@/lib/money';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PATH = '/calculators/inflation-calculator/';
const TITLE = 'Canada Inflation Calculator: CPI & Purchasing Power';
const DESCRIPTION =
  'See what past Canadian dollars are worth today using Statistics Canada CPI from 1914. Check raises against inflation and reverse-calculate past values.';

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const HUNDRED_FROM_2000_NOV_2026 = adjustedAmount(100, getAnnualCpi(2000), LATEST_MONTHLY_CPI.cpi);
const HUNDRED_FROM_2000_2025 = hundredDollarsIn2025(2000);
const HUNDRED_FROM_1980_2025 = hundredDollarsIn2025(1980);
const SALARY_2020_TO_2025 = adjustedAmount(60_000, getAnnualCpi(2020), getAnnualCpi(2025));
const CUMULATIVE_2000_2025 = (getAnnualCpi(2025) / getAnnualCpi(2000) - 1) * 100;
const FUTURE_POWER_20Y = 100_000 / 1.02 ** 20;
const FUTURE_NEEDED_20Y = 100_000 * 1.02 ** 20;

const TABLE_YEARS = [1914, 1950, 1970, 1980, 1990, 2000, 2010, 2015, 2020, 2024] as const;
const RATE_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025] as const;

const FAQS = [
  {
    question: 'What formula does this Canada inflation calculator use?',
    answer: `The Bank of Canada writes the conversion as Cost₂ = Cost₁ × (CPI₂ / CPI₁). This page uses the same ratio with Statistics Canada All-items CPI on a 2002=100 base. A $100 amount in 2000 equals ${formatDollars(HUNDRED_FROM_2000_NOV_2026, true)} in November 2026, because 100 × (169.3 / 95.4) = ${HUNDRED_FROM_2000_NOV_2026.toFixed(2)}.`,
  },
  {
    question: 'What is the latest Canadian inflation rate on this page?',
    answer: `The latest monthly All-items CPI is ${LATEST_MONTHLY_CPI.cpi} for November 2026. That is ${LATEST_MONTHLY_CPI.yoyPct}% above November 2025, when the index was ${LATEST_MONTHLY_CPI.priorYearCpi}. The November 2026 figure is a monthly index. It is not a 2026 annual average.`,
  },
  {
    question: 'What is $100 from 1980 worth in 2025?',
    answer: `Using annual average CPI, $100 in 1980 equals ${formatDollars(HUNDRED_FROM_1980_2025, true)} in 2025. The 1980 index is ${getAnnualCpi(1980)} and the 2025 index is ${getAnnualCpi(2025)}, so 100 × (164.2 / 44.0) = ${HUNDRED_FROM_1980_2025.toFixed(2)}.`,
  },
  {
    question: 'How much did Canadian prices rise from 2000 to 2025?',
    answer: `The annual average All-items CPI rose from ${getAnnualCpi(2000)} in 2000 to ${getAnnualCpi(2025)} in 2025. That is a cumulative increase of ${CUMULATIVE_2000_2025.toFixed(2)}%. A $100 basket in 2000 matches ${formatDollars(HUNDRED_FROM_2000_2025, true)} in 2025.`,
  },
  {
    question: 'How do I check whether a raise kept up with inflation?',
    answer: `Multiply the starting salary by the ending CPI divided by the starting CPI. A $60,000 salary in 2020 needs ${formatDollars(SALARY_2020_TO_2025, true)} in 2025 to keep the same buying power, because 60,000 × (164.2 / 137.0) = ${SALARY_2020_TO_2025.toFixed(2)}. If the later salary is higher than that amount, the raise beat CPI. If it is lower, buying power fell.`,
  },
  {
    question: 'What is the Consumer Price Index?',
    answer:
      'The Consumer Price Index tracks the cost of a fixed basket of goods and services that Canadian households buy, including food, shelter, clothing, transportation, and recreation. Statistics Canada publishes the All-items CPI for Canada. This calculator uses the 2002=100 series.',
  },
  {
    question: 'Why can an annual CPI figure differ from a Bank of Canada monthly comparison?',
    answer:
      'This page uses annual average CPI for calendar years from 1914 through 2025, plus the November 2026 monthly index as the latest period. The Bank of Canada Inflation Calculator uses monthly CPI, including series V41690973. An annual average smooths the twelve monthly readings in that year, so a year-to-year annual comparison can differ from a month-to-month Bank of Canada result.',
  },
  {
    question: 'What happens to $100,000 over 20 years at a hypothetical 2% inflation rate?',
    answer: `This is an illustration, not a forecast. At a constant 2.0% annual rate, $100,000 today would have the buying power of ${formatDollars(FUTURE_POWER_20Y, true)} after 20 years. Keeping today’s buying power would take ${formatDollars(FUTURE_NEEDED_20Y, true)}.`,
  },
];

export default function InflationCalculatorPage() {
  const schemas = [
    webApplicationSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
      dateModified: CPI_DATA_REVIEWED_ISO,
    }),
    faqSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: 'Canada Inflation Calculator', path: PATH },
    ]),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: 'Canada Inflation Calculator' },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          Statistics Canada CPI · Annual averages 1914–2025 · Latest month November 2026
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          Canada Inflation Calculator
        </h1>
        <ReferenceByline asOf={CPI_DATA_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          Convert a past Canadian dollar amount into today’s buying power with the Statistics Canada
          All-items CPI. The Bank of Canada and Statistics Canada use the same ratio:{' '}
          <strong>adjusted amount = starting amount × (CPI end ÷ CPI start)</strong>. On that formula,{' '}
          <strong>$100 in 2000</strong> equals <strong>{formatDollars(HUNDRED_FROM_2000_NOV_2026, true)}</strong> in
          November 2026 and <strong>{formatDollars(HUNDRED_FROM_2000_2025, true)}</strong> in the 2025 annual
          average. The 2000 index is {getAnnualCpi(2000)}. The 2025 index is {getAnnualCpi(2025)}. The
          November 2026 monthly index is {LATEST_MONTHLY_CPI.cpi}.
        </p>

        <EducationNote />

        <InflationCalculator />

        <section aria-labelledby="how-to-heading" className="my-12 space-y-4">
          <h2 id="how-to-heading" className="text-2xl font-bold text-charcoal">
            How to use the Canada inflation calculator
          </h2>
          <p>
            The tool has three modes. Past to present is the default. Salary versus inflation checks a
            raise. Future illustration applies a rate you type. None of the modes is personalized advice.
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Enter a Canadian dollar amount. The default is $100.</li>
            <li>
              Choose a From year from 1914 to 2025. Those years use the annual average All-items CPI.
            </li>
            <li>
              Choose a To period. The default is Latest (November 2026), which uses the monthly index of{' '}
              {LATEST_MONTHLY_CPI.cpi}.
            </li>
            <li>
              Read the adjusted amount, the cumulative change, the average annual rate, and the buying
              power lost. The CPI values for both periods sit beside the result.
            </li>
            <li>
              Use a preset chip for 1980, 1990, 2000, 2015, or 2020 if you want $100 from that year to
              the latest month.
            </li>
            <li>
              Switch on reverse mode to ask what today’s dollars were worth in a past year, or swap the
              From and To periods.
            </li>
            <li>
              Open Salary vs inflation to compare a starting salary with a later salary. Open Future
              illustration only when you want a hypothetical rate, labelled as such.
            </li>
          </ol>
        </section>

        <section aria-labelledby="how-cpi-heading" className="my-12 space-y-4">
          <h2 id="how-cpi-heading" className="text-2xl font-bold text-charcoal">
            How Canadian inflation is calculated
          </h2>
          <p>
            Statistics Canada prices a basket of goods and services that households buy. The All-items
            CPI is the headline series for that basket. The current published base is 2002=100, which
            means the 2002 annual average is set to 100.0. A reading of 164.2 in 2025 means the same
            basket cost 64.2% more than in 2002.
          </p>
          <p>
            Annual Table {STATCAN_ANNUAL_TABLE_ID} publishes the annual average for each calendar year.
            Monthly Table {STATCAN_MONTHLY_TABLE_ID}, vector {STATCAN_MONTHLY_VECTOR}, publishes the
            monthly index. This calculator stores every annual average from 1914 through 2025 from the
            annual table, then adds November 2026 as a monthly value.
          </p>
          <p>
            The conversion is a ratio of two index levels. If CPI start is 95.4 and CPI end is 169.3,
            each starting dollar is multiplied by 169.3 / 95.4. Cumulative inflation is that ratio minus
            one. The average annual rate compounds the same ratio over the years elapsed. When the end
            period is November 2026, elapsed time runs from the middle of the starting year to the middle
            of November 2026, because an annual average sits at mid-year and a monthly reading sits at
            mid-month.
          </p>
          <p>
            Buying power lost is 1 − (CPI start ÷ CPI end). If prices rise, a dollar from the later
            period buys less of the basket than a dollar from the earlier period. The calculator shows
            that share beside the dollar result.
          </p>
        </section>

        <section aria-labelledby="hundred-table-heading" className="my-12">
          <h2 id="hundred-table-heading" className="text-2xl font-bold text-charcoal mb-2">
            What $100 from the past is worth in 2025
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Each row uses annual average All-items CPI from Table {STATCAN_ANNUAL_TABLE_ID}. The 2025
            index is {getAnnualCpi(2025)}. Amounts are rounded to the nearest cent.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">
                    Year
                  </th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">
                    CPI
                  </th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">
                    $100 then in 2025 dollars
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {TABLE_YEARS.map((year) => (
                  <tr key={year} className="hover:bg-light-slate transition-colors">
                    <th scope="row" className="px-2.5 sm:px-4 py-2.5 text-left font-semibold">
                      {year}
                    </th>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums">{getAnnualCpi(year)}</td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right font-bold text-charcoal tabular-nums">
                      {formatDollars(hundredDollarsIn2025(year), true)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="rates-table-heading" className="my-12">
          <h2 id="rates-table-heading" className="text-2xl font-bold text-charcoal mb-2">
            Canada annual inflation rates by year
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Annual rates compare consecutive annual averages. The last row is the November 2026 monthly
            change from November 2025, which is a year-over-year monthly rate of {LATEST_MONTHLY_CPI.yoyPct}%.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">
                    Period
                  </th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">
                    CPI
                  </th>
                  <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold text-right">
                    Inflation rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {RATE_YEARS.map((year) => (
                  <tr key={year} className="hover:bg-light-slate transition-colors">
                    <th scope="row" className="px-2.5 sm:px-4 py-2.5 text-left font-semibold">
                      {year} annual average
                    </th>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums">{getAnnualCpi(year)}</td>
                    <td className="px-2.5 sm:px-4 py-2.5 text-right font-bold text-charcoal tabular-nums">
                      {annualInflationRatePct(year).toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className="bg-light-slate">
                  <th scope="row" className="px-2.5 sm:px-4 py-2.5 text-left font-semibold">
                    November 2026 monthly
                  </th>
                  <td className="px-2.5 sm:px-4 py-2.5 text-right tabular-nums">{LATEST_MONTHLY_CPI.cpi}</td>
                  <td className="px-2.5 sm:px-4 py-2.5 text-right font-bold text-canadian-red tabular-nums">
                    {LATEST_MONTHLY_CPI.yoyPct.toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="raise-heading" className="my-12 space-y-4">
          <h2 id="raise-heading" className="text-2xl font-bold text-charcoal">
            Did your raise keep up with inflation?
          </h2>
          <p>
            A raise keeps pace when the later salary equals the earlier salary multiplied by the CPI
            ratio. Take a $60,000 salary in 2020. The 2020 annual average CPI is {getAnnualCpi(2020)}.
            The 2025 annual average is {getAnnualCpi(2025)}. The keep-pace salary is 60,000 × (164.2 /
            137.0) = {formatDollars(SALARY_2020_TO_2025, true)}.
          </p>
          <p>
            If the 2025 salary is {formatDollars(SALARY_2020_TO_2025, true)}, buying power is unchanged
            on this CPI measure. A higher salary is a real gain. A lower salary is a real loss, even if
            the dollar amount went up. The salary mode on this page does that comparison for any two
            periods in the table, including November 2026.
          </p>
          <p>
            Gross pay is only one line. Tax, CPP, EI, and a change in hours can move take-home pay in a
            different direction from CPI. For after-tax pay, use the{' '}
            <Link href="/calculators/hourly-to-salary-calculator/" className="text-canadian-red hover:underline">
              hourly to salary calculator
            </Link>{' '}
            or the{' '}
            <Link href="/blog/canada-income-tax-calculator/" className="text-canadian-red hover:underline">
              2027 income tax calculator
            </Link>
            . For the negotiation itself, see{' '}
            <Link
              href="/blog/raise-promotion-negotiation-math-canada/"
              className="text-canadian-red hover:underline"
            >
              raise and promotion math
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="reverse-heading" className="my-12 space-y-4">
          <h2 id="reverse-heading" className="text-2xl font-bold text-charcoal">
            Reverse inflation: what today’s dollars were worth in the past
          </h2>
          <p>
            Reverse mode answers a different question: what is $100 today worth in 2000 dollars? The
            same ratio runs backward. Multiply the later amount by CPI start divided by CPI end. Using
            the 2025 annual average, $100 today matches{' '}
            {formatDollars(adjustedAmount(100, getAnnualCpi(2025), getAnnualCpi(2000)), true)} in 2000,
            because 100 × (95.4 / 164.2) equals that amount.
          </p>
          <p>
            This is useful when a parent or grandparent quotes an old price, a house value, or a
            starting salary. Convert both figures into the same year’s dollars before you compare them.
            Mixing a 1990 price with a 2026 paycheque without the CPI ratio overstates how far the old
            number went.
          </p>
        </section>

        <section aria-labelledby="savings-heading" className="my-12 space-y-4">
          <h2 id="savings-heading" className="text-2xl font-bold text-charcoal">
            Inflation and your savings, TFSA, RRSP and retirement
          </h2>
          <p>
            A savings balance can rise in dollars while buying power falls. The useful comparison is the
            real return: the nominal return minus inflation. A 4% GIC during a 2.4% CPI year leaves a
            smaller real gain than the headline rate. Tax on interest outside a registered account
            reduces that real gain further.
          </p>
          <p>
            TFSA growth is not taxed on withdrawal, so the real return is easier to see. Check remaining
            room with the{' '}
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="text-canadian-red hover:underline"
            >
              2027 TFSA contribution room calculator
            </Link>
            . RRSP contributions can produce a tax refund, which is a separate question from whether the
            investments inside the plan beat CPI. Estimate that refund with the{' '}
            <Link href="/calculators/rrsp-tax-refund-calculator/" className="text-canadian-red hover:underline">
              RRSP tax refund calculator
            </Link>
            . To compare the three registered accounts, use the{' '}
            <Link href="/tfsa-rrsp-fhsa-calculator/" className="text-canadian-red hover:underline">
              TFSA vs RRSP vs FHSA calculator
            </Link>
            .
          </p>
          <p>
            Retirement spending lasts decades, so a budget in today’s dollars needs an inflation path.
            CPP and OAS are indexed. A fixed pension or a cash reserve is not. Project balances with the{' '}
            <Link href="/blog/canadian-retirement-calculator/" className="text-canadian-red hover:underline">
              Canadian retirement calculator
            </Link>
            , then read{' '}
            <Link href="/blog/how-much-money-retire-canada/" className="text-canadian-red hover:underline">
              how much money you need to retire in Canada
            </Link>{' '}
            and{' '}
            <Link href="/blog/biggest-retirement-mistakes/" className="text-canadian-red hover:underline">
              the biggest retirement mistakes
            </Link>
            . Real return bonds, which linked principal to CPI until new issuance stopped, are covered in{' '}
            <Link href="/blog/real-return-bonds-canada/" className="text-canadian-red hover:underline">
              real return bonds in Canada
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="faq-heading" className="my-12">
          <h2 id="faq-heading" className="text-2xl font-bold text-charcoal mb-4">
            Frequently asked questions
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

        <div className="my-12">
          <NewsletterSignup variant="compact" />
        </div>

        <section className="my-10 rounded-2xl border border-gray-200 bg-light-slate p-6">
          <h2 className="text-lg font-bold text-charcoal mb-3">Companion calculators</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/blog/canadian-retirement-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Retirement Calculator →
            </Link>
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              2027 TFSA Room Calculator →
            </Link>
            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              RRSP Tax Refund Calculator →
            </Link>
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              TFSA vs RRSP vs FHSA →
            </Link>
            <Link
              href="/calculators/"
              className="bg-white border border-gray-200 hover:border-canadian-red text-charcoal hover:text-canadian-red font-semibold px-4 py-2 rounded-full transition-colors"
            >
              All calculators →
            </Link>
          </div>
        </section>

        <section className="mt-10 pt-6 border-t border-gray-200 text-sm">
          <h2 className="text-lg font-bold text-charcoal mb-2">Official Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>
              <a href={STATCAN_ANNUAL_TABLE_URL} className="text-canadian-red hover:underline">
                Statistics Canada Table {STATCAN_ANNUAL_TABLE_ID}
              </a>
              , Consumer Price Index, annual average, not seasonally adjusted. Canada All-items,
              2002=100, 1914–2025. Reviewed {CPI_DATA_REVIEWED_LABEL}.
            </li>
            <li>
              <a href={STATCAN_MONTHLY_TABLE_URL} className="text-canadian-red hover:underline">
                Statistics Canada Table {STATCAN_MONTHLY_TABLE_ID}
              </a>
              , Consumer Price Index, monthly, not seasonally adjusted. Canada All-items, vector{' '}
              {STATCAN_MONTHLY_VECTOR}. November 2026 index {LATEST_MONTHLY_CPI.cpi}; November 2025
              index {LATEST_MONTHLY_CPI.priorYearCpi}. Reviewed {CPI_DATA_REVIEWED_LABEL}.
            </li>
            <li>
              <a href={BANK_OF_CANADA_INFLATION_CALCULATOR_URL} className="text-canadian-red hover:underline">
                Bank of Canada Inflation Calculator
              </a>
              , which uses monthly Statistics Canada CPI and the same cost ratio. Reviewed{' '}
              {CPI_DATA_REVIEWED_LABEL}.
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-4">
            Author: Andrew. Last updated {CPI_DATA_REVIEWED_ISO}. General Canadian financial education
            only. This page is not personalized tax or investment advice.
          </p>
        </section>
      </article>
    </div>
  );
}
