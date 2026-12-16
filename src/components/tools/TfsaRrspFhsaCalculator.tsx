'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ceilingSentence,
  compareAccounts,
  type ComparisonResult,
} from '@/lib/account-comparison';
import {
  marginalRateAtIncome2027,
  PROVINCES_2027,
  type ProvinceCode,
} from '@/lib/income-tax-2027';
import {
  FHSA_ANNUAL_LIMIT,
  FHSA_CARRYFORWARD_CAP,
  FHSA_LIFETIME_LIMIT,
  TFSA_LIMIT_2027,
} from '@/data/registered-account-limits';
import { formatDollars } from '@/lib/money';

type Row = {
  label: string;
  tfsa: string;
  rrsp: string;
  fhsa: string;
};

const VALID_PROVINCES = new Set<string>(PROVINCES_2027.map((item) => item.code));

function money(amount: number): string {
  return formatDollars(amount, true);
}

function rowsFor(result: ComparisonResult): Row[] {
  const fhsa = result.fhsa;
  return [
    {
      label: 'Deposited over the period',
      tfsa: money(result.tfsa.deposited),
      rrsp: money(result.rrsp.deposited),
      fhsa: fhsa ? money(fhsa.deposited) : 'Not in this comparison',
    },
    {
      label: 'Pre-tax dollars that did not fit',
      tfsa: money(result.tfsa.excludedPreTax),
      rrsp: money(result.rrsp.excludedPreTax),
      fhsa: fhsa ? money(fhsa.excludedPreTax) : '—',
    },
    {
      label: 'Future value before withdrawal tax',
      tfsa: money(result.tfsa.futureValue),
      rrsp: money(result.rrsp.futureValue),
      fhsa: fhsa ? money(fhsa.futureValue) : '—',
    },
    {
      label: 'Tax on withdrawal',
      tfsa: money(result.tfsa.withdrawalTax),
      rrsp: money(result.rrsp.withdrawalTax),
      fhsa: fhsa ? money(fhsa.withdrawalTax) : '—',
    },
    {
      label: 'After tax',
      tfsa: money(result.tfsa.afterTax),
      rrsp: money(result.rrsp.afterTax),
      fhsa: fhsa ? money(fhsa.afterTax) : '—',
    },
  ];
}

function parseRate(raw: string): number | null {
  const value = Number(raw.replace(/,/g, ''));
  if (!Number.isFinite(value) || value < 0 || value > 60) return null;
  return value / 100;
}

function parseMoney(raw: string): number | null {
  if (raw.trim() === '') return null;
  const value = Number(raw.replace(/[$,\s]/g, ''));
  if (!Number.isFinite(value) || value < 0 || value > 1_000_000) return null;
  return value;
}

function parseYears(raw: string): number | null {
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 40) return null;
  return value;
}

function formatRateInput(rate: number): string {
  return (rate * 100).toFixed(2).replace(/\.00$/, '');
}

const fieldClass =
  'font-medium text-base px-3 py-2 rounded-lg border border-gray-300 bg-white w-full';

export default function TfsaRrspFhsaCalculator() {
  const [lookupProvince, setLookupProvince] = useState<ProvinceCode>('ON');
  const [lookupIncomeRaw, setLookupIncomeRaw] = useState('95000');
  const [lookupRetireRaw, setLookupRetireRaw] = useState('55000');

  const [currentRaw, setCurrentRaw] = useState('30');
  const [retirementRaw, setRetirementRaw] = useState('20');
  const [contributionRaw, setContributionRaw] = useState('8000');
  const [yearsRaw, setYearsRaw] = useState('10');
  const [returnRaw, setReturnRaw] = useState('5');
  const [earnedRaw, setEarnedRaw] = useState('');
  const [firstTime, setFirstTime] = useState(true);
  const [copied, setCopied] = useState(false);

  // Hydrate optional shareable URL query params (e.g., from the Income Tax Calculator)
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const qProv = params.get('province')?.toUpperCase();
      const qIncome = params.get('income');
      const qCurrent = params.get('currentRate');
      const qRetire = params.get('retireRate');
      const qContrib = params.get('contribution');
      const qYears = params.get('years');

      if (qProv && VALID_PROVINCES.has(qProv)) {
        const code = qProv as ProvinceCode;
        setLookupProvince(code);
        if (qIncome && /^\d+(\.\d+)?$/.test(qIncome)) {
          const inc = Number(qIncome);
          setLookupIncomeRaw(qIncome);
          setEarnedRaw(qIncome);
          setCurrentRaw(formatRateInput(marginalRateAtIncome2027(inc, code)));
          const defaultRetire = Math.round(inc * 0.6);
          setLookupRetireRaw(String(defaultRetire));
          setRetirementRaw(formatRateInput(marginalRateAtIncome2027(defaultRetire, code)));
        }
      }
      if (qCurrent && /^\d+(\.\d+)?$/.test(qCurrent)) setCurrentRaw(qCurrent);
      if (qRetire && /^\d+(\.\d+)?$/.test(qRetire)) setRetirementRaw(qRetire);
      if (qContrib && /^\d+(\.\d+)?$/.test(qContrib)) setContributionRaw(qContrib);
      if (qYears && /^\d+$/.test(qYears)) setYearsRaw(qYears);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const apply2027BracketLookup = () => {
    const inc = parseMoney(lookupIncomeRaw);
    const ret = parseMoney(lookupRetireRaw);
    if (inc != null) {
      setCurrentRaw(formatRateInput(marginalRateAtIncome2027(inc, lookupProvince)));
      setEarnedRaw(String(Math.round(inc)));
    }
    if (ret != null) {
      setRetirementRaw(formatRateInput(marginalRateAtIncome2027(ret, lookupProvince)));
    }
  };

  const currentMarginalRate = parseRate(currentRaw);
  const retirementMarginalRate = parseRate(retirementRaw);
  const annualContribution = parseMoney(contributionRaw);
  const years = parseYears(yearsRaw);
  const annualReturn = parseRate(returnRaw);
  const earnedBlank = earnedRaw.trim() === '';
  const priorYearEarnedIncome = earnedBlank ? null : parseMoney(earnedRaw);

  const problems: string[] = [];
  if (currentMarginalRate == null) problems.push('Current marginal rate must be from 0 to 60 percent.');
  if (retirementMarginalRate == null) problems.push('Retirement marginal rate must be from 0 to 60 percent.');
  if (annualContribution == null) problems.push('Annual contribution must be from $0 to $1,000,000.');
  if (years == null) problems.push('Years must be a whole number from 1 to 40.');
  if (annualReturn == null) problems.push('Expected return must be from 0 to 60 percent.');
  if (!earnedBlank && priorYearEarnedIncome == null) {
    problems.push('Prior-year earned income must be a dollar amount, or leave it blank.');
  }

  const result = useMemo(() => {
    if (
      currentMarginalRate == null ||
      retirementMarginalRate == null ||
      annualContribution == null ||
      years == null ||
      annualReturn == null ||
      (!earnedBlank && priorYearEarnedIncome == null)
    ) {
      return null;
    }
    return compareAccounts({
      currentMarginalRate,
      retirementMarginalRate,
      annualContribution,
      years,
      annualReturn,
      firstTimeHomeBuyer: firstTime,
      priorYearEarnedIncome,
    });
  }, [
    currentMarginalRate,
    retirementMarginalRate,
    annualContribution,
    years,
    annualReturn,
    firstTime,
    earnedBlank,
    priorYearEarnedIncome,
  ]);

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('currentRate', currentRaw);
    url.searchParams.set('retireRate', retirementRaw);
    url.searchParams.set('contribution', contributionRaw);
    url.searchParams.set('years', yearsRaw);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.history.replaceState(null, '', url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      aria-label="TFSA, RRSP, and FHSA comparison"
      className="bg-light-slate border border-gray-200 rounded-2xl p-5 md:p-6 mb-10"
    >
      <h2 className="text-2xl font-bold text-charcoal mb-2">Compare one contribution</h2>
      <p className="text-gray-700 mb-4 text-sm sm:text-base">
        Use the 2027 bracket helper below to look up your provincial marginal rates automatically, or type your own rates directly. The contribution is pre-tax dollars per year.
      </p>

      {/* Optional 2027 Provincial Marginal Rate Auto-Lookup */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-canadian-red mb-3">
          Quick fill from 2027 CRA T4127 tax brackets
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <label className="grid gap-1 text-xs font-semibold text-charcoal">
            Province / territory
            <select
              value={lookupProvince}
              onChange={(event) => setLookupProvince(event.target.value as ProvinceCode)}
              className="font-medium text-sm px-2.5 py-2 rounded-lg border border-gray-300 bg-white w-full"
            >
              {PROVINCES_2027.map((prov) => (
                <option key={prov.code} value={prov.code}>
                  {prov.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-xs font-semibold text-charcoal">
            Current taxable income ($)
            <input
              inputMode="decimal"
              value={lookupIncomeRaw}
              onChange={(event) => setLookupIncomeRaw(event.target.value)}
              className="font-medium text-sm px-2.5 py-2 rounded-lg border border-gray-300 bg-white w-full"
            />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-charcoal">
            Expected retirement income ($)
            <input
              inputMode="decimal"
              value={lookupRetireRaw}
              onChange={(event) => setLookupRetireRaw(event.target.value)}
              className="font-medium text-sm px-2.5 py-2 rounded-lg border border-gray-300 bg-white w-full"
            />
          </label>
          <button
            type="button"
            onClick={apply2027BracketLookup}
            className="rounded-lg bg-charcoal text-white text-sm font-semibold px-4 py-2 hover:bg-canadian-red transition-colors w-full"
          >
            Apply 2027 rates
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Current marginal rate (%)
          <input
            className={fieldClass}
            inputMode="decimal"
            value={currentRaw}
            onChange={(event) => setCurrentRaw(event.target.value)}
          />
        </label>
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Expected retirement marginal rate (%)
          <input
            className={fieldClass}
            inputMode="decimal"
            value={retirementRaw}
            onChange={(event) => setRetirementRaw(event.target.value)}
          />
        </label>
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Annual contribution, pre-tax ($)
          <input
            className={fieldClass}
            inputMode="decimal"
            value={contributionRaw}
            onChange={(event) => setContributionRaw(event.target.value)}
          />
        </label>
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Years
          <input
            className={fieldClass}
            inputMode="numeric"
            value={yearsRaw}
            onChange={(event) => setYearsRaw(event.target.value)}
          />
        </label>
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Expected annual return (%)
          <input
            className={fieldClass}
            inputMode="decimal"
            value={returnRaw}
            onChange={(event) => setReturnRaw(event.target.value)}
          />
        </label>
        <label className="grid gap-1 font-semibold text-charcoal text-sm">
          Prior-year earned income ($, optional)
          <input
            className={fieldClass}
            inputMode="decimal"
            value={earnedRaw}
            onChange={(event) => setEarnedRaw(event.target.value)}
            placeholder="Blank skips the 18% test"
          />
        </label>
      </div>

      <label className="flex items-start gap-2 font-semibold text-charcoal text-sm mb-4">
        <input
          type="checkbox"
          className="mt-1"
          checked={firstTime}
          onChange={(event) => setFirstTime(event.target.checked)}
        />
        <span>Eligible to use an FHSA for a qualifying home withdrawal</span>
      </label>

      {problems.length > 0 ? (
        <ul className="text-canadian-red mb-4 list-disc pl-5 text-sm">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      ) : null}

      {result ? (
        <>
          <p className="text-gray-800 leading-relaxed mb-4">{result.narrative}</p>
          <div className="overflow-x-auto bg-white rounded-xl border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <caption className="text-left font-semibold text-charcoal px-3 pt-3">
                After-tax outcome on the numbers in the fields
              </caption>
              <thead>
                <tr className="border-b border-gray-200 text-left">
                  <th scope="col" className="py-2 px-3">Result</th>
                  <th scope="col" className="py-2 px-3">TFSA</th>
                  <th scope="col" className="py-2 px-3">RRSP</th>
                  <th scope="col" className="py-2 px-3">FHSA</th>
                </tr>
              </thead>
              <tbody>
                {rowsFor(result).map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th scope="row" className="py-2 px-3 font-medium text-left">{row.label}</th>
                    <td className="py-2 px-3 whitespace-nowrap">{row.tfsa}</td>
                    <td className="py-2 px-3 whitespace-nowrap">{row.rrsp}</td>
                    <td className="py-2 px-3 whitespace-nowrap">{row.fhsa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-charcoal hover:border-canadian-red hover:text-canadian-red transition-colors"
            >
              {copied ? '✓ Shareable link copied' : 'Copy shareable link to this comparison'}
            </button>
          </div>

          <ul className="text-sm text-gray-700 mt-4 space-y-2 list-disc pl-5">
            <li>
              TFSA deposits are capped at the 2027 annual dollar limit of {formatDollars(TFSA_LIMIT_2027)}, effective January 1, 2027. Every year of this comparison uses that official limit. CRA has not published a TFSA dollar limit for 2028 or later, so those later years are not a forecast that the limit stays at {formatDollars(TFSA_LIMIT_2027)}.
            </li>
            <li>{ceilingSentence(result, priorYearEarnedIncome)}</li>
            <li>
              FHSA deposits use an opening room of {formatDollars(FHSA_ANNUAL_LIMIT)}, carry unused room forward up to {formatDollars(FHSA_CARRYFORWARD_CAP)}, and stop at the {formatDollars(FHSA_LIFETIME_LIMIT)} lifetime limit. The same contribution is repeated every year, so one year never deposits more than {formatDollars(FHSA_ANNUAL_LIMIT)}. The {formatDollars(FHSA_ANNUAL_LIMIT + FHSA_CARRYFORWARD_CAP)} year on the CRA page follows a year you did not use, which this tool does not ask you to enter. Excess amounts and re-participation room are not modelled.
            </li>
          </ul>
        </>
      ) : null}
    </section>
  );
}
