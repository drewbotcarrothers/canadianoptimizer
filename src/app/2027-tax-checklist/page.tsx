import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import TaxChecklist2027 from '@/components/tools/TaxChecklist2027';
import NewsletterSignup, { CHECKLIST_PDF_HREF } from '@/components/newsletter/NewsletterSignup';
import {
  CESG_ANNUAL_BASIC_MAXIMUM,
  CESG_CONTRIBUTION_FOR_FULL_BASIC_GRANT,
  CRA_CESG_URL,
  CRA_FHSA_PARTICIPATION_URL,
  CRA_INDEXATION_URL,
  CRA_LIMITS_URL,
  FHSA_ANNUAL_LIMIT,
  FHSA_LIFETIME_LIMIT,
  RESP_LIFETIME_LIMIT,
  RRSP_DOLLAR_LIMIT_2027,
  SOURCE_REVIEWED_LABEL,
  TFSA_CUMULATIVE_SINCE_2009,
  TFSA_INDEXATION_INCREASE_2027,
  TFSA_LIMIT_2027,
  TFSA_LIMITS_REVIEWED_ISO,
  TFSA_LIMITS_REVIEWED_LABEL,
} from '@/data/registered-account-limits';
import { CRA_T4127_2027_URL, FEDERAL_BRACKETS_2027 } from '@/data/marginal-rates-2027';
import {
  CPP_2027,
  EI_2027,
  FEDERAL_BPA_2027_MAX,
  FEDERAL_BPA_2027_MIN,
  QPIP_2027,
  QPP_2027,
} from '@/lib/income-tax-2027';
import { formatDollars } from '@/lib/money';
import { absoluteUrl, AUTHOR_URL, breadcrumbSchema, buildPageMetadata, SITE_NAME } from '@/lib/site';

const PATH = '/2027-tax-checklist/';
const TITLE = '2027 Canadian Tax & TFSA/RRSP Optimization Checklist';
const DESCRIPTION = `Free printable 2027 Canadian tax checklist with CRA-verified TFSA (${formatDollars(TFSA_LIMIT_2027)}), RRSP (${formatDollars(RRSP_DOLLAR_LIMIT_2027)}), FHSA, federal brackets, CPP/CPP2/EI limits, and key 2027 deadlines.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

function formatCad(amount: number): string {
  return `$${amount.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function TaxChecklist2027Page() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: TITLE,
      description: DESCRIPTION,
      url: absoluteUrl(PATH),
      dateModified: '2026-12-16',
      author: { '@type': 'Person', name: 'Andrew', url: AUTHOR_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Taxes', path: '/category/taxes/' },
      { name: '2027 Tax Checklist', path: PATH },
    ]),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <div className="print:hidden">
          <Breadcrumbs
            items={[
              { label: 'Taxes', href: '/category/taxes/' },
              { label: '2027 Tax Checklist' },
            ]}
          />
        </div>

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          Free Printable Checklist &middot; CRA T4127 (Jan 2027)
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {TITLE}
        </h1>
        <ReferenceByline asOf={TFSA_LIMITS_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          Use this 16-step Canadian tax and registered-account checklist to prepare for January 1, 2027, the March 1, 2027 RRSP deadline, and April 30, 2027 tax filing. Every dollar figure below comes directly from official CRA T4127 (124th edition, effective January 1, 2027), CRA indexation, and ESDC tables. You can check off items right in your browser or{' '}
          <a href={CHECKLIST_PDF_HREF} download className="text-canadian-red font-semibold hover:underline">
            download the free 2-page PDF
          </a>
          .
        </p>

        <EducationNote />

        {/* At-a-glance 2027 CRA Numbers */}
        <section aria-labelledby="key-numbers-heading" className="my-8">
          <h2 id="key-numbers-heading" className="text-2xl font-bold text-charcoal mb-4">
            2027 Official Canadian Tax &amp; Account Numbers at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="rounded-xl border border-gray-200 border-t-4 border-t-canadian-red bg-light-slate p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500">2027 TFSA Limit</div>
              <div className="text-2xl font-extrabold text-charcoal mt-1">{formatDollars(TFSA_LIMIT_2027)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Up from $7,000 ({TFSA_INDEXATION_INCREASE_2027} indexation). Cumulative since 2009: {formatDollars(TFSA_CUMULATIVE_SINCE_2009)}.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 border-t-4 border-t-canadian-red bg-light-slate p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500">2027 RRSP Cap</div>
              <div className="text-2xl font-extrabold text-charcoal mt-1">{formatDollars(RRSP_DOLLAR_LIMIT_2027)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Lesser of {formatDollars(RRSP_DOLLAR_LIMIT_2027)} or 18% of 2026 earned income (2026 cap: $33,810).
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 border-t-4 border-t-canadian-red bg-light-slate p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500">FHSA / RESP</div>
              <div className="text-2xl font-extrabold text-charcoal mt-1">
                {formatDollars(FHSA_ANNUAL_LIMIT)} / {formatDollars(FHSA_LIFETIME_LIMIT)}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                FHSA annual/lifetime. RESP: {formatDollars(RESP_LIFETIME_LIMIT)} lifetime; {formatDollars(CESG_CONTRIBUTION_FOR_FULL_BASIC_GRANT)}/yr for {formatDollars(CESG_ANNUAL_BASIC_MAXIMUM)} CESG.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 border-t-4 border-t-canadian-red bg-light-slate p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500">2027 Federal BPA</div>
              <div className="text-2xl font-extrabold text-charcoal mt-1">{formatDollars(FEDERAL_BPA_2027_MAX)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Phases down to {formatDollars(FEDERAL_BPA_2027_MIN)} above $186,157 taxable income.
              </p>
            </div>
          </div>

          {/* Side-by-side Federal Brackets & Payroll Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-charcoal text-white text-left">
                    <th scope="col" className="px-4 py-2.5 font-semibold">2027 Federal Bracket</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold text-right">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {FEDERAL_BRACKETS_2027.map((b, idx, arr) => {
                    const next = arr[idx + 1]?.from;
                    return (
                      <tr key={b.from} className="hover:bg-light-slate">
                        <td className="px-4 py-2 font-medium text-charcoal">
                          {next
                            ? `${formatDollars(b.from)} to ${formatDollars(next)}`
                            : `Over ${formatDollars(b.from)}`}
                        </td>
                        <td className="px-4 py-2 text-right font-bold text-canadian-red tabular-nums">
                          {(b.rate * 100).toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-charcoal text-white text-left">
                    <th scope="col" className="px-4 py-2.5 font-semibold">2027 Employee Payroll</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold text-right">Max</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-2">CPP Tier 1 (5.75%, $3,500–{formatDollars(CPP_2027.ympe)})</td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatCad(CPP_2027.maxTier1)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">CPP2 Tier 2 (4.00%, {formatDollars(CPP_2027.ympe)}–{formatDollars(CPP_2027.yampe)})</td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatCad(CPP_2027.maxTier2)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">EI Non-Quebec (1.64%, up to {formatDollars(EI_2027.maxInsurableEarnings)})</td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatCad(EI_2027.maxNonQc)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Quebec QPP / QPP2 (6.30% / 4.00%)</td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">
                      {formatCad(QPP_2027.maxTier1)} / {formatCad(QPP_2027.maxTier2)}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2">Quebec EI (1.29%) &amp; QPIP (0.43% to {formatDollars(QPIP_2027.maxInsurableEarnings)})</td>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">
                      {formatCad(EI_2027.maxQc)} / {formatCad(QPIP_2027.max)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Interactive Checklist */}
        <TaxChecklist2027 />

        {/* Newsletter Signup for CRA updates */}
        <div className="my-12">
          <NewsletterSignup
            eyebrow="Stay Ahead of 2027 CRA Changes"
            heading="Get CRA Tax Alerts &amp; New Calculators by Email"
            description="When CRA announces 2027 provincial updates, Quebec 2027 brackets, or contribution-limit changes, Andrew sends a concise, no-fluff breakdown to subscribers."
            hidePreviewLink={true}
          />
        </div>

        {/* Related Tools */}
        <section className="print:hidden my-10 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-charcoal mb-3">Companion 2027 Tools &amp; References</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              2027 TFSA Contribution Room Calculator (By Birth Year) &rarr;
            </Link>
            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              RRSP Tax Refund Calculator (Mar 1, 2027 Deadline) &rarr;
            </Link>
            <Link
              href="/calculators/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              All 2027 Canadian Financial Calculators &rarr;
            </Link>
            <Link
              href="/tfsa-rrsp-fhsa-calculator/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              TFSA vs RRSP vs FHSA Calculator &rarr;
            </Link>
            <Link
              href="/2027-combined-marginal-tax-rates/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              2027 Combined Marginal Tax Rates (All 13 Jurisdictions) &rarr;
            </Link>
            <Link
              href="/2027-contribution-limits/"
              className="p-3.5 rounded-xl border border-gray-200 hover:border-canadian-red transition-colors font-semibold text-charcoal hover:text-canadian-red"
            >
              2027 Contribution Limits Reference Table &rarr;
            </Link>
          </div>
        </section>

        {/* Sources */}
        <section className="mt-10 pt-6 border-t border-gray-200 text-sm">
          <h2 className="text-lg font-bold text-charcoal mb-2">Official Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>
              <a href={CRA_T4127_2027_URL} className="text-canadian-red hover:underline">
                CRA T4127 Payroll Deductions Formulas (124th Edition, effective January 1, 2027)
              </a>
              , reviewed December 2026
            </li>
            <li>
              <a href={CRA_INDEXATION_URL} className="text-canadian-red hover:underline">
                CRA Indexation adjustment for personal income tax and benefit amounts
              </a>
              , reviewed {TFSA_LIMITS_REVIEWED_LABEL}
            </li>
            <li>
              <a href={CRA_LIMITS_URL} className="text-canadian-red hover:underline">
                CRA MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE
              </a>
              , reviewed {SOURCE_REVIEWED_LABEL}
            </li>
            <li>
              <a href={CRA_FHSA_PARTICIPATION_URL} className="text-canadian-red hover:underline">
                CRA Participating in your FHSAs
              </a>
              {' '}and{' '}
              <a href={CRA_CESG_URL} className="text-canadian-red hover:underline">
                ESDC Canada Education Savings Grant (CESG)
              </a>
              , reviewed {SOURCE_REVIEWED_LABEL}
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-4">
            Author: Andrew. Last updated {TFSA_LIMITS_REVIEWED_ISO}. General Canadian financial education only—not personalized tax, legal, or investment advice.
          </p>
        </section>
      </article>
    </div>
  );
}
