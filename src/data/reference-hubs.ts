export type HubReference = {
  href: string;
  title: string;
  description: string;
};

const LIMITS: HubReference = {
  href: '/2027-contribution-limits/',
  title: '2027 contribution limits',
  description: 'TFSA, RRSP, FHSA, and RESP limits, each tied to the CRA or ESDC page it came from.',
};

const RATES: HubReference = {
  href: '/2027-combined-marginal-tax-rates/',
  title: '2027 combined marginal tax rates',
  description: 'Federal and provincial brackets for all 13 provinces and territories, and the combined rate on each slice.',
};

const CALCULATOR: HubReference = {
  href: '/tfsa-rrsp-fhsa-calculator/',
  title: 'TFSA vs RRSP vs FHSA calculator',
  description: 'Compare after-tax outcomes using official 2027 CRA limits and automatic provincial marginal rate lookup.',
};

const ALL_CALCULATORS: HubReference = {
  href: '/calculators/',
  title: '2027 Canadian financial calculators',
  description: 'All 7 interactive calculators plus 13 provincial 2027 income tax, CPP/EI, and RRSP refund calculators.',
};

const CHECKLIST_2027: HubReference = {
  href: '/2027-tax-checklist/',
  title: 'Free 2027 tax & TFSA/RRSP checklist',
  description: 'Printable 2-page PDF and interactive 16-step checklist with CRA T4127 2027 limits, brackets, and deadlines.',
};

const BY_CATEGORY: Record<string, HubReference[]> = {
  taxes: [ALL_CALCULATORS, CHECKLIST_2027, LIMITS, RATES, CALCULATOR],
  investing: [ALL_CALCULATORS, CHECKLIST_2027, LIMITS, CALCULATOR],
  retirement: [ALL_CALCULATORS, CHECKLIST_2027, LIMITS, CALCULATOR],
  'real-estate': [ALL_CALCULATORS],
  'credit-cards': [ALL_CALCULATORS],
  'budgeting-saving': [ALL_CALCULATORS],
  'government-benefits': [LIMITS, ALL_CALCULATORS],
};

export function referencesForHub(categorySlug: string): HubReference[] {
  return BY_CATEGORY[categorySlug] ?? [];
}
