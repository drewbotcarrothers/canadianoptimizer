import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import CppEiOasCalculator from '@/components/tools/CppEiOasCalculator';
import { SOURCE_REVIEWED_ISO, SOURCE_REVIEWED_LABEL } from '@/data/marginal-rates-2027';
import { CPP_2027, EI_2027, QPIP_2027, QPP_2027 } from '@/lib/income-tax-2027';
import { OAS_CLAWBACK_THRESHOLDS } from '@/lib/cpp-ei-oas-2027';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PAGE_PATH = '/calculators/cpp-ei-oas-clawback-calculator/';

export const metadata: Metadata = buildPageMetadata({
  title: '2027 CPP, EI & OAS Clawback Calculator (Canada)',
  description:
    'Calculate 2027 CPP, CPP2, EI, QPP, and QPIP payroll maximums, see which paycheque you max out, and estimate your 2027 OAS recovery tax (clawback).',
  path: PAGE_PATH,
});

const FAQS = [
  {
    question: 'What are the 2027 CPP and EI maximum contributions?',
    answer: `For 2027, the CPP YMPE is $${CPP_2027.ympe.toLocaleString('en-CA')} (max Tier 1 employee contribution $${CPP_2027.maxTier1.toLocaleString('en-CA')}) and the YAMPE is $${CPP_2027.yampe.toLocaleString('en-CA')} (max CPP2 contribution $${CPP_2027.maxTier2.toLocaleString('en-CA')}). The 2027 EI maximum insurable earnings cap is $${EI_2027.maxInsurableEarnings.toLocaleString('en-CA')} (max $${EI_2027.maxNonQc.toLocaleString('en-CA')} outside Quebec, or $${EI_2027.maxQc.toLocaleString('en-CA')} in Quebec plus up to $${QPIP_2027.max.toLocaleString('en-CA')} QPIP).`,
  },
  {
    question: 'What is the OAS clawback threshold for 2027?',
    answer: `The OAS recovery tax starts at $${OAS_CLAWBACK_THRESHOLDS[2025].toLocaleString('en-CA')} (2025 income, affecting July 2026–June 2027 payments), $${OAS_CLAWBACK_THRESHOLDS[2026].toLocaleString('en-CA')} (2026 income, July 2027–June 2028 payments), and $${OAS_CLAWBACK_THRESHOLDS[2027].toLocaleString('en-CA')} (2027 income). Above the threshold, 15% of excess net world income is clawed back.`,
  },
  {
    question: 'Do TFSA withdrawals trigger the OAS clawback?',
    answer:
      'No. TFSA withdrawals are tax-free and are not included in your Line 23400 net world income, so they do not trigger or increase the OAS recovery tax.',
  },
];

export default function CppEiOasClawbackCalculatorPage() {
  const schemas = [
    webApplicationSchema({
      name: '2027 CPP, EI & OAS Clawback Calculator (Canada)',
      description:
        'Interactive 2027 Canadian CPP, CPP2, EI, QPP, QPIP max-out calculator and OAS recovery tax (clawback) calculator.',
      path: PAGE_PATH,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: '2027 CPP, EI & OAS Clawback Calculator', path: PAGE_PATH },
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
            { label: '2027 CPP, EI & OAS Clawback Calculator' },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 Payroll &amp; Retirement Benefits
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          2027 CPP, EI &amp; OAS Clawback Calculator
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          See your exact 2027 employee <strong>CPP, CPP2, and EI</strong> (or{' '}
          <strong>QPP, QPP2, EI, and QPIP</strong> in Quebec) deductions and which biweekly
          paycheque you max out—plus estimate your <strong>OAS recovery tax (clawback)</strong> for
          2025, 2026, and 2027 net world income.
        </p>

        <EducationNote />

        <CppEiOasCalculator />

        <section className="my-10 rounded-xl border border-gray-200 bg-light-slate p-6">
          <h2 className="text-xl font-bold text-charcoal mb-3">
            Related 2027 Tax &amp; Retirement Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <Link
              href="/blog/canada-income-tax-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              2027 Canadian Income Tax Calculator →
            </Link>
            <Link
              href="/calculators/tfsa-contribution-room-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              2027 TFSA Contribution Room Calculator →
            </Link>
            <Link
              href="/calculators/rrsp-tax-refund-calculator/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              RRSP Tax Refund Calculator (2026 &amp; 2027) →
            </Link>
            <Link
              href="/blog/oas-gis-clawback-canada/"
              className="rounded-lg border border-gray-200 bg-white p-3 font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red"
            >
              OAS &amp; GIS Clawback Strategy Guide →
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            2027 QPP maximum Tier 1: ${QPP_2027.maxTier1.toLocaleString('en-CA')}; Tier 2: $
            {QPP_2027.maxTier2.toLocaleString('en-CA')}.
          </p>
        </section>

        <section className="my-10">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            CPP, EI &amp; OAS Clawback Frequently Asked Questions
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
