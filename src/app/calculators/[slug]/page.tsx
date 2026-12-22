import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import EducationNote from '@/components/reference/EducationNote';
import ReferenceByline from '@/components/reference/ReferenceByline';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import IncomeTaxCalculator from '@/components/tools/IncomeTaxCalculator';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import TfsaBirthYearView, { buildTfsaBirthYearMetadata } from '@/components/tools/TfsaBirthYearView';
import RrspProvinceView, { buildRrspProvinceMetadata } from '@/components/tools/RrspProvinceView';
import HourlyScenarioView, { buildHourlyScenarioMetadata } from '@/components/tools/HourlyScenarioView';
import RrspIncomeScenarioView, {
  buildRrspIncomeScenarioMetadata,
} from '@/components/tools/RrspIncomeScenarioView';
import ProvinceComparisonView, {
  buildProvinceComparisonMetadata,
} from '@/components/tools/ProvinceComparisonView';
import {
  ALL_DYNAMIC_CALCULATOR_PAGES,
  findDynamicCalculatorPage,
  PROVINCIAL_CALCULATOR_PAGES,
  SALARY_SCENARIO_PAGES,
  type ProvincialCalculatorPage,
  type SalaryScenarioPage,
} from '@/data/calculators';
import {
  combinedBands,
  CRA_INDIVIDUAL_RATES_URL,
  CRA_T4127_2027_URL,
  FINANCE_QUEBEC_ABATEMENT_URL,
  JURISDICTIONS,
  ONTARIO_SURTAX_FIRST_THRESHOLD,
  ONTARIO_SURTAX_SECOND_THRESHOLD,
  REVENU_QUEBEC_RATES_URL,
  SOURCE_REVIEWED_ISO,
  SOURCE_REVIEWED_LABEL,
} from '@/data/marginal-rates-2027';
import { RRSP_DOLLAR_LIMIT_2027 } from '@/data/registered-account-limits';
import {
  calculateIncomeTax2027,
  CPP_2027,
  EI_2027,
  FEDERAL_BPA_2027_MAX,
  getProvince2027,
  PROVINCES_2027,
  provincialBasicPersonalAmount2027,
  QPIP_2027,
  QPP_2027,
  type ProvinceCode,
} from '@/lib/income-tax-2027';
import { formatCad, formatPercent } from '@/lib/income-tax-2026';
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  webApplicationSchema,
} from '@/lib/site';

const PROVINCE_HIGHLIGHTS: Record<ProvinceCode, string> = {
  AB: 'Alberta offers the highest provincial basic personal amount in Canada for 2027 ($23,225) and an 8% first provincial bracket up to $62,424, with no provincial sales tax.',
  BC: 'British Columbia paused indexation of its personal income tax brackets and basic personal amount ($13,216) for 2027 through 2030, keeping its 5.60% lowest bracket up to $50,363.',
  MB: 'Manitoba uses a $15,780 basic personal amount for 2027 that phases out linearly between $200,000 and $400,000 of net income, and has three provincial brackets (10.8%, 12.75%, and 17.4%).',
  NB: 'New Brunswick indexes its 2027 basic personal amount to $14,019 across four provincial brackets starting at 9.40% up to $53,693 and topping out at 19.50% above $198,902.',
  NL: 'Newfoundland and Labrador raised and indexed its 2027 basic personal amount to $15,495, with eight provincial brackets ranging from 8.70% to 21.80%.',
  NS: 'Nova Scotia indexes its 2027 basic personal amount to $12,350, with five provincial brackets starting at 8.79% up to $32,080 and reaching 21.00% above $162,624.',
  NT: 'The Northwest Territories indexes its 2027 basic personal amount to $18,672, with four territorial brackets starting at 5.90% up to $54,381.',
  NU: 'Nunavut has one of the lowest income tax structures in Canada, with a 2027 basic personal amount of $20,170 and territorial rates from 4.00% up to 11.50%.',
  ON: `Ontario indexes its 2027 basic personal amount to $13,261 and applies a two-tier provincial surtax (20% on basic Ontario tax over $${ONTARIO_SURTAX_FIRST_THRESHOLD.toLocaleString('en-CA')}, plus 36% over $${ONTARIO_SURTAX_SECOND_THRESHOLD.toLocaleString('en-CA')}).`,
  PE: 'Prince Edward Island keeps its basic personal amount at $15,000 for 2027 with six brackets starting at 9.50% and a 20.00% top bracket above $200,000.',
  QC: 'Quebec residents receive a 16.5% federal tax abatement on basic federal tax, pay QPP and QPIP alongside lower federal EI premiums, and file a separate Revenu Québec return. Quebec provincial rows use 2026 Revenu Québec brackets until 2027 provincial brackets are announced.',
  SK: 'Saskatchewan indexes its 2027 basic personal amount to $21,411 across three provincial brackets: 10.50% up to $55,950, 12.50% to $159,856, and 14.50% above that.',
  YT: 'Yukon harmonizes its 2027 basic personal amount with the federal BPA ($16,879 max, phasing down to $15,214 above $186,157) across five brackets starting at 6.40%.',
};

const PROVINCE_TIERS = [40_000, 60_000, 80_000, 100_000, 120_000, 150_000, 200_000, 250_000] as const;

function formatWhole(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}`;
}

export function generateStaticParams() {
  return ALL_DYNAMIC_CALCULATOR_PAGES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findDynamicCalculatorPage(slug);
  if (!page) return { title: 'Calculator not found' };

  if (page.kind === 'province') {
    const sample100k = calculateIncomeTax2027(100_000, page.provinceCode, { includePayroll: true });
    return buildPageMetadata({
      title: `${page.provinceName} Income Tax Calculator 2027 (Brackets & Take-Home Pay)`,
      description: `Calculate 2027 ${page.provinceName} federal + provincial tax, CPP/EI, marginal rate, and RRSP refund. A $100,000 salary nets about ${formatCad(sample100k.afterTaxIncome)} after tax and payroll.`,
      path: page.href,
    });
  }

  if (page.kind === 'tfsa-birth-year') {
    const { title, description } = buildTfsaBirthYearMetadata(page.birthYear);
    return buildPageMetadata({
      title,
      description,
      path: page.href,
    });
  }

  if (page.kind === 'rrsp-province') {
    const { title, description } = buildRrspProvinceMetadata(page.provinceCode);
    return buildPageMetadata({
      title,
      description,
      path: page.href,
    });
  }

  if (page.kind === 'hourly') {
    const { title, description } = buildHourlyScenarioMetadata(
      page.hourlyRate,
      page.provinceCode
    );
    return buildPageMetadata({
      title,
      description,
      path: page.href,
    });
  }

  if (page.kind === 'rrsp-income') {
    const { title, description } = buildRrspIncomeScenarioMetadata(
      page.income,
      page.provinceCode
    );
    return buildPageMetadata({
      title,
      description,
      path: page.href,
    });
  }

  if (page.kind === 'province-comparison') {
    const { title, description } = buildProvinceComparisonMetadata(page.codeA, page.codeB);
    return buildPageMetadata({
      title,
      description,
      path: page.href,
    });
  }

  const res = calculateIncomeTax2027(page.salary, page.provinceCode, { includePayroll: true });
  return buildPageMetadata({
    title: `${formatWhole(page.salary)} After Tax in ${page.provinceName} (2027 Calculator)`,
    description: `In 2027, ${formatWhole(page.salary)} in ${page.provinceName} leaves ${formatCad(res.afterTaxIncome)}/year (${formatCad(res.monthlyAfterTax)}/month) after federal tax, provincial tax, and ${page.provinceCode === 'QC' ? 'QPP/EI/QPIP' : 'CPP/EI'}.`,
    path: page.href,
  });
}

function ProvinceCalculatorView({ page }: { page: ProvincialCalculatorPage }) {
  const province = getProvince2027(page.provinceCode);
  const jurisdiction = JURISDICTIONS.find((j) => j.code === page.provinceCode)!;
  const bands = combinedBands(jurisdiction);
  const bpa80 = provincialBasicPersonalAmount2027(province, 80_000);
  const sample80 = calculateIncomeTax2027(80_000, page.provinceCode, { includePayroll: true });
  const sample100 = calculateIncomeTax2027(100_000, page.provinceCode, { includePayroll: true });
  const sample100Rrsp10 = calculateIncomeTax2027(100_000, page.provinceCode, {
    includePayroll: true,
    rrspDeduction: 10_000,
  });

  const faqs = [
    {
      question: `How much tax do you pay on $100,000 in ${province.name} in 2027?`,
      answer: `On $100,000 of 2027 employment income in ${province.name}, estimated combined federal and provincial income tax is ${formatCad(sample100.totalTax)} (effective tax rate ${formatPercent(sample100.effectiveRate)}), plus ${formatCad(sample100.payroll?.totalPayroll ?? 0)} in employee ${province.code === 'QC' ? 'QPP, QPP2, EI, and QPIP' : 'CPP, CPP2, and EI'} deductions, leaving about ${formatCad(sample100.afterTaxIncome)}/year (${formatCad(sample100.monthlyAfterTax)}/month).`,
    },
    {
      question: `What is the ${province.name} basic personal amount for 2027?`,
      answer: `For 2027, the federal basic personal amount is up to ${formatWhole(FEDERAL_BPA_2027_MAX)} and the ${province.name} basic personal amount is ${formatWhole(bpa80)}${province.code === 'QC' ? ' (2026 Revenu Québec figure, used until 2027 provincial amounts are announced)' : ''}${province.code === 'MB' ? ' (phasing out between $200,000 and $400,000 of net income)' : ''}${province.code === 'YT' ? ' (mirroring the federal BPA phase-out)' : ''}.`,
    },
    {
      question: `How much tax does a $10,000 RRSP contribution save in ${province.name} at $100,000 income?`,
      answer: `Contributing $10,000 to an RRSP or FHSA on $100,000 of 2027 employment income in ${province.name} saves approximately ${formatCad(sample100Rrsp10.rrspTaxSavings)} in combined federal and provincial income tax (an effective savings rate of ${formatPercent(sample100Rrsp10.rrspEffectiveSavingsRate)}).`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `${province.name} Income Tax Calculator 2027`,
      description: `Interactive 2027 ${province.name} personal income tax, CPP/EI, and RRSP refund calculator using CRA T4127 formulas.`,
      path: page.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: `${province.name} Income Tax Calculator`, path: page.href },
    ]),
    faqSchema(faqs),
  ];

  const salaryPagesForProvince = SALARY_SCENARIO_PAGES.filter(
    (item) => item.provinceCode === page.provinceCode
  );
  const otherProvinces = PROVINCIAL_CALCULATOR_PAGES.filter(
    (item) => item.provinceCode !== page.provinceCode
  );

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            { label: `${province.name} Income Tax Calculator` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 Provincial Tax Calculator
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {province.name} Income Tax Calculator 2027
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        <p className="text-lg leading-relaxed mb-4">
          On <strong>$80,000</strong> of 2027 employment income in {province.name}, combined federal and provincial income tax is{' '}
          <strong>{formatCad(sample80.totalTax)}</strong> and estimated after-tax take-home pay (after{' '}
          {province.code === 'QC' ? 'QPP, EI, and QPIP' : 'CPP, CPP2, and EI'}) is{' '}
          <strong>{formatCad(sample80.afterTaxIncome)}</strong> ({formatCad(sample80.monthlyAfterTax)}/month).{' '}
          {PROVINCE_HIGHLIGHTS[province.code]}
        </p>

        <EducationNote />

        <IncomeTaxCalculator
          defaultProvince={province.code}
          defaultIncome={80_000}
          defaultYear={2027}
          defaultIncludePayroll={true}
          heading={`2027 ${province.name} Income Tax & RRSP Refund Calculator`}
          hideProvincePageLink={true}
        />

        {/* Combined 2027 Marginal Tax Brackets */}
        <section className="mt-12 mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            2027 {province.name} Combined Marginal Tax Brackets
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Statutory 2027 federal rates (CRA T4127) combined with {province.provincialYear}{' '}
            {province.name} rates.
            {province.code === 'ON'
              ? ' Statutory combined rates below do not include the Ontario surtax, which adds 20% and 36% on basic provincial tax above $5,940 and $7,603 (included automatically in the calculator above).'
              : ''}
            {province.code === 'QC'
              ? ' Federal column reflects the 16.5% Quebec abatement. Provincial column uses 2026 Revenu Québec rates until 2027 provincial brackets are announced.'
              : ''}
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-4 py-3">Taxable Income Slice</th>
                  <th scope="col" className="px-4 py-3 text-right">Federal</th>
                  <th scope="col" className="px-4 py-3 text-right">{province.name}</th>
                  <th scope="col" className="px-4 py-3 text-right">Combined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bands.map((band) => (
                  <tr key={`${band.from}-${band.to ?? 'top'}`} className="hover:bg-light-slate">
                    <td className="px-4 py-2.5 font-medium text-charcoal">
                      {band.to == null
                        ? `Over ${formatWhole(band.from)}`
                        : `${formatWhole(band.from)} to ${formatWhole(band.to)}`}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{formatPercent(band.federal)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{formatPercent(band.provincial)}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-canadian-red tabular-nums">
                      {formatPercent(band.combined)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Income Tiers Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            2027 After-Tax Income Table for {province.name} ($40K to $250K)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Employment income scenarios including 2027 federal + {province.name} income tax, employee{' '}
            {province.code === 'QC'
              ? `QPP/QPP2 (max ${formatCad(QPP_2027.maxTier1 + QPP_2027.maxTier2)}), EI (max ${formatCad(EI_2027.maxQc)}), and QPIP (max ${formatCad(QPIP_2027.max)})`
              : `CPP/CPP2 (max ${formatCad(CPP_2027.maxTier1 + CPP_2027.maxTier2)}) and EI (max ${formatCad(EI_2027.maxNonQc)})`}
            , plus estimated tax saved from a $10,000 RRSP/FHSA contribution.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-3 py-3">Gross Salary</th>
                  <th scope="col" className="px-3 py-3 text-right">Income Tax</th>
                  <th scope="col" className="px-3 py-3 text-right">Payroll</th>
                  <th scope="col" className="px-3 py-3 text-right">After-Tax Pay</th>
                  <th scope="col" className="px-3 py-3 text-right">Marginal Rate</th>
                  <th scope="col" className="px-3 py-3 text-right">$10K RRSP Refund</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {PROVINCE_TIERS.map((salary) => {
                  const r = calculateIncomeTax2027(salary, province.code, { includePayroll: true });
                  const rrsp = calculateIncomeTax2027(salary, province.code, {
                    includePayroll: true,
                    rrspDeduction: 10_000,
                  });
                  const scenario = salaryPagesForProvince.find((s) => s.salary === salary);
                  return (
                    <tr key={salary} className="hover:bg-light-slate">
                      <th scope="row" className="px-3 py-2.5 text-left font-semibold text-charcoal whitespace-nowrap">
                        {scenario ? (
                          <Link href={scenario.href} className="text-canadian-red hover:underline">
                            {formatWhole(salary)}
                          </Link>
                        ) : (
                          formatWhole(salary)
                        )}
                      </th>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">{formatCad(r.totalTax)}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">
                        {formatCad(r.payroll?.totalPayroll ?? 0)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-bold text-charcoal tabular-nums whitespace-nowrap">
                        {formatCad(r.afterTaxIncome)}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">
                        {formatPercent(r.marginalRate)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatCad(rrsp.rrspTaxSavings)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Salary deep dives if available for this province */}
        {salaryPagesForProvince.length > 0 && (
          <section className="mb-12 bg-light-slate rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-charcoal mb-2">
              {province.name} Salary-After-Tax Deep Dives (2027)
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              See exact monthly paycheques, RRSP refund tiers, and cross-province rankings for specific salaries:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {salaryPagesForProvince.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-sm font-semibold px-4 py-2 rounded-full transition-colors"
                >
                  {formatWhole(item.salary)} after tax in {province.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="mb-12">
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

        {/* Free 2027 Tax Checklist */}
        <div className="mb-12">
          <NewsletterSignup variant="compact" />
        </div>

        {/* Sources */}
        <section className="mb-12 border-t border-gray-200 pt-6 text-sm">
          <h2 className="text-lg font-bold text-charcoal mb-2">Official Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>
              <a href={CRA_T4127_2027_URL} className="text-canadian-red hover:underline">
                CRA T4127 Payroll Deductions Formulas (124th Edition, effective January 1, 2027)
              </a>{' '}
              — federal and provincial/territorial brackets, BPAs, CPP/CPP2, and EI rates.
            </li>
            <li>
              <a href={CRA_INDIVIDUAL_RATES_URL} className="text-canadian-red hover:underline">
                CRA Canadian income tax rates for individuals
              </a>
              .
            </li>
            {province.code === 'QC' && (
              <>
                <li>
                  <a href={REVENU_QUEBEC_RATES_URL} className="text-canadian-red hover:underline">
                    Revenu Québec — Taux d&apos;imposition (2026 provincial brackets)
                  </a>
                  .
                </li>
                <li>
                  <a href={FINANCE_QUEBEC_ABATEMENT_URL} className="text-canadian-red hover:underline">
                    Department of Finance — Quebec Abatement (16.5%)
                  </a>
                  .
                </li>
              </>
            )}
          </ul>
        </section>

        {/* Other Provinces Navigation */}
        <section className="bg-light-slate rounded-2xl border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-charcoal mb-3">
            Compare Other Canadian Provinces &amp; Territories
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherProvinces.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
              >
                {item.provinceName}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}

function SalaryScenarioView({ page }: { page: SalaryScenarioPage }) {
  const province = getProvince2027(page.provinceCode);
  const res = calculateIncomeTax2027(page.salary, page.provinceCode, { includePayroll: true });
  const maxRrsp18 = Math.min(RRSP_DOLLAR_LIMIT_2027, Math.round(page.salary * 0.18));
  const rrspScenarios = [2_500, 5_000, 10_000, maxRrsp18]
    .filter((val, idx, arr) => val > 0 && arr.indexOf(val) === idx)
    .map((contribution) => ({
      contribution,
      result: calculateIncomeTax2027(page.salary, page.provinceCode, {
        includePayroll: true,
        rrspDeduction: contribution,
      }),
    }));

  const allProvinceComparison = PROVINCES_2027.map((prov) => ({
    prov,
    res: calculateIncomeTax2027(page.salary, prov.code, { includePayroll: true }),
    href: `/calculators/${prov.slug}-income-tax-calculator/`,
  })).sort((a, b) => b.res.afterTaxIncome - a.res.afterTaxIncome);

  const provinceRank =
    allProvinceComparison.findIndex((item) => item.prov.code === page.provinceCode) + 1;
  const highestNet = allProvinceComparison[0];

  const siblingSalaries = SALARY_SCENARIO_PAGES.filter(
    (s) => s.provinceCode === page.provinceCode && s.salary !== page.salary
  );
  const sameSalaryOtherProvinces = SALARY_SCENARIO_PAGES.filter(
    (s) => s.salary === page.salary && s.provinceCode !== page.provinceCode
  );

  const rrsp10 = rrspScenarios.find((item) => item.contribution === 10_000) ?? rrspScenarios[0];
  const faqs = [
    {
      question: `How much is ${formatWhole(page.salary)} a year after tax in ${province.name} in 2027?`,
      answer: `In 2027, a ${formatWhole(page.salary)} employment salary in ${province.name} leaves approximately ${formatCad(res.afterTaxIncome)} per year (${formatCad(res.monthlyAfterTax)}/month or ${formatCad(res.biweeklyAfterTax)} biweekly) after ${formatCad(res.totalTax)} in federal and provincial income tax and ${formatCad(res.payroll?.totalPayroll ?? 0)} in employee ${province.code === 'QC' ? 'QPP, QPP2, EI, and QPIP' : 'CPP, CPP2, and EI'} deductions.`,
    },
    {
      question: `What is the marginal tax rate on ${formatWhole(page.salary)} in ${province.name} in 2027?`,
      answer: `At ${formatWhole(page.salary)} of 2027 employment income in ${province.name}, your combined federal and provincial marginal tax rate on the next dollar is about ${formatPercent(res.marginalRate)}, while your average (effective) income tax rate is ${formatPercent(res.effectiveRate)}.`,
    },
    {
      question: `How much can an RRSP contribution save on a ${formatWhole(page.salary)} salary in ${province.name}?`,
      answer: `A ${formatWhole(rrsp10.contribution)} RRSP or FHSA contribution reduces your 2027 tax bill by about ${formatCad(rrsp10.result.rrspTaxSavings)} (${formatPercent(rrsp10.result.rrspEffectiveSavingsRate)} effective tax savings).`,
    },
  ];

  const schemas = [
    webApplicationSchema({
      name: `${formatWhole(page.salary)} After Tax in ${province.name} (2027 Calculator)`,
      description: `2027 take-home pay, income tax, payroll deductions, and RRSP refund breakdown for ${formatWhole(page.salary)} in ${province.name}.`,
      path: page.href,
      dateModified: SOURCE_REVIEWED_ISO,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      {
        name: `${province.name} Tax Calculator`,
        path: `/calculators/${province.slug}-income-tax-calculator/`,
      },
      { name: `${formatWhole(page.salary)} After Tax`, path: page.href },
    ]),
    faqSchema(faqs),
  ];

  return (
    <div className="bg-white min-h-screen py-14">
      <SchemaMarkup data={schemas} />
      <article className="container mx-auto px-4 max-w-4xl text-gray-700">
        <Breadcrumbs
          items={[
            { label: 'Calculators', href: '/calculators/' },
            {
              label: `${province.name} Tax Calculator`,
              href: `/calculators/${province.slug}-income-tax-calculator/`,
            },
            { label: `${formatWhole(page.salary)} After Tax` },
          ]}
        />

        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-2">
          2027 Salary After-Tax Breakdown
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-3 leading-tight">
          {formatWhole(page.salary)} After Tax in {province.name} (2027)
        </h1>
        <ReferenceByline asOf={SOURCE_REVIEWED_LABEL} />

        {/* Answer-First Summary */}
        <div className="bg-light-slate border-l-4 border-canadian-red rounded-r-xl p-5 mb-6">
          <p className="text-base sm:text-lg text-charcoal leading-relaxed">
            If you earn <strong>{formatWhole(page.salary)}</strong> in {province.name} in 2027, you keep about{' '}
            <strong className="text-canadian-red">{formatCad(res.afterTaxIncome)}/year</strong> (
            <strong>{formatCad(res.monthlyAfterTax)}/month</strong> or{' '}
            <strong>{formatCad(res.biweeklyAfterTax)} biweekly</strong>) after{' '}
            <strong>{formatCad(res.totalTax)}</strong> in combined income tax and{' '}
            <strong>{formatCad(res.payroll?.totalPayroll ?? 0)}</strong> in{' '}
            {province.code === 'QC' ? 'QPP/QPP2, EI, and QPIP' : 'CPP/CPP2 and EI'}. That ranks{' '}
            <strong>#{provinceRank} out of 13</strong> Canadian jurisdictions for take-home pay at this salary.
          </p>
        </div>

        <EducationNote />

        <IncomeTaxCalculator
          defaultProvince={province.code}
          defaultIncome={page.salary}
          defaultYear={2027}
          defaultIncludePayroll={true}
          heading={`Customize ${formatWhole(page.salary)} in ${province.name} (2027)`}
        />

        {/* RRSP Tax Savings Table */}
        <section className="mt-12 mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            2027 RRSP &amp; FHSA Tax Refund on {formatWhole(page.salary)} in {province.name}
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Because your marginal tax rate at {formatWhole(page.salary)} is{' '}
            <strong>{formatPercent(res.marginalRate)}</strong>, every deductible dollar placed in an RRSP or FHSA lowers your tax bill right away:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-4 py-3">RRSP / FHSA Contribution</th>
                  <th scope="col" className="px-4 py-3 text-right">Est. Tax Refund</th>
                  <th scope="col" className="px-4 py-3 text-right">Effective Refund Rate</th>
                  <th scope="col" className="px-4 py-3 text-right">Net Out-of-Pocket Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rrspScenarios.map((row) => (
                  <tr key={row.contribution} className="hover:bg-light-slate">
                    <th scope="row" className="px-4 py-2.5 text-left font-semibold text-charcoal">
                      {formatWhole(row.contribution)}
                      {row.contribution === maxRrsp18 ? ' (18% earned income max)' : ''}
                    </th>
                    <td className="px-4 py-2.5 text-right font-bold text-emerald-700 tabular-nums">
                      {formatCad(row.result.rrspTaxSavings)}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums">
                      {formatPercent(row.result.rrspEffectiveSavingsRate)}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums">
                      {formatCad(row.contribution - row.result.rrspTaxSavings)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Want to test whether an RRSP, TFSA ($7,500 limit in 2027), or FHSA wins long-term?{' '}
            <Link
              href={`/tfsa-rrsp-fhsa-calculator/?province=${province.code}&income=${page.salary}`}
              className="text-canadian-red font-semibold hover:underline"
            >
              Open the TFSA vs RRSP vs FHSA calculator pre-filled for {province.name} &rarr;
            </Link>
          </p>
        </section>

        {/* Cross-Province Ranking */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-charcoal mb-3">
            {formatWhole(page.salary)} After Tax Across Every Canadian Province (2027)
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Highest take-home pay at {formatWhole(page.salary)} in 2027 is in{' '}
            <strong>{highestNet.prov.name}</strong> ({formatCad(highestNet.res.afterTaxIncome)}/year). Here is how{' '}
            {province.name} compares with all 13 jurisdictions:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-charcoal text-white text-left">
                  <th scope="col" className="px-3 py-3">Province / Territory</th>
                  <th scope="col" className="px-3 py-3 text-right">Income Tax</th>
                  <th scope="col" className="px-3 py-3 text-right">Payroll</th>
                  <th scope="col" className="px-3 py-3 text-right">After-Tax Pay</th>
                  <th scope="col" className="px-3 py-3 text-right">Monthly Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {allProvinceComparison.map((row) => {
                  const isCurrent = row.prov.code === province.code;
                  return (
                    <tr
                      key={row.prov.code}
                      className={isCurrent ? 'bg-red-50/70 font-semibold' : 'hover:bg-light-slate'}
                    >
                      <th scope="row" className="px-3 py-2.5 text-left">
                        <Link href={row.href} className="text-canadian-red hover:underline">
                          {row.prov.name}
                          {isCurrent ? ' (selected)' : ''}
                        </Link>
                      </th>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">
                        {formatCad(row.res.totalTax)}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">
                        {formatCad(row.res.payroll?.totalPayroll ?? 0)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-bold text-charcoal tabular-nums whitespace-nowrap">
                        {formatCad(row.res.afterTaxIncome)}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums whitespace-nowrap">
                        {formatCad(row.res.monthlyAfterTax)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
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

        {/* Free 2027 Tax Checklist */}
        <div className="mb-12">
          <NewsletterSignup variant="compact" />
        </div>

        {/* Related Salary & Province Links */}
        <section className="bg-light-slate rounded-2xl border border-gray-200 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-charcoal mb-2">
              Other Salaries in {province.name} (2027)
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingSalaries.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                >
                  {formatWhole(item.salary)} in {province.name}
                </Link>
              ))}
              <Link
                href={`/calculators/${province.slug}-income-tax-calculator/`}
                className="bg-charcoal text-white hover:bg-canadian-red text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
              >
                Full {province.name} 2027 Tax Calculator &rarr;
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-charcoal mb-2">
              {formatWhole(page.salary)} After Tax in Other Provinces
            </h2>
            <div className="flex flex-wrap gap-2">
              {sameSalaryOtherProvinces.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="bg-white border border-gray-200 hover:border-canadian-red hover:text-canadian-red text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                >
                  {formatWhole(item.salary)} in {item.provinceName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}

export default async function DynamicCalculatorPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = findDynamicCalculatorPage(slug);
  if (!page) {
    notFound();
  }
  if (page.kind === 'province') {
    return <ProvinceCalculatorView page={page} />;
  }
  if (page.kind === 'tfsa-birth-year') {
    return <TfsaBirthYearView birthYear={page.birthYear} />;
  }
  if (page.kind === 'rrsp-province') {
    return <RrspProvinceView provinceCode={page.provinceCode} />;
  }
  if (page.kind === 'hourly') {
    return <HourlyScenarioView hourlyRate={page.hourlyRate} provinceCode={page.provinceCode} />;
  }
  if (page.kind === 'rrsp-income') {
    return <RrspIncomeScenarioView income={page.income} provinceCode={page.provinceCode} />;
  }
  if (page.kind === 'province-comparison') {
    return <ProvinceComparisonView codeA={page.codeA} codeB={page.codeB} />;
  }
  return <SalaryScenarioView page={page} />;
}
