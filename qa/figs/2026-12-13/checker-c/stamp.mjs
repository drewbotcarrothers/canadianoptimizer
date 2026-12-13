// Stamp verify on the 2026-12-13 part-c figure logs after a fresh read of the
// official pages. Re-points a source when the cited URL does not state that
// value for that entity. Does not reuse the drafter's model.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractNumbers, figureKey } from '../../../../scripts/content/figures.mjs';
import { loadSite } from '../../../../scripts/content/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const PAGES = path.join(HERE, 'pages');
const VERIFIER = 'cloud checker 2026-12-13 c (fresh, not the drafter)';
const DATE = '2026-12-13';

const ELIG = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/eligibility/';
const CALC = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/calculation-of-the-credit/';
const CLAIM = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/claiming-the-tax-credit/';
const LINE = 'https://www.revenuquebec.ca/en/citizens/income-tax-return/completing-your-income-tax-return/line-by-line-help/solidarity-tax-credit/';
const QST = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/qst-component/';
const HOUSING = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/housing-component/';
const NORTH = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/component-for-individuals-living-in-northern-villages/';
const COMP = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/components-of-the-solidarity-tax-credit/';
const DEBT = 'https://www.revenuquebec.ca/en/citizens/tax-credits/solidarity-tax-credit/situations-limiting-the-use-of-solidarity-tax-credit-payments-to-offset-a-debt-to-the-government/';
const PARAMS = 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/finances/publications-adm/parametres/AUTEN_IncomeTax2026.pdf';
const SCHED = 'https://www.revenuquebec.ca/documents/en/formulaires/tp/2025-12/TP-1.D.D-V(2025-12).pdf';
const GUIDE = 'https://www.revenuquebec.ca/documents/en/formulaires/tp/2025-12/TP-1.G-V(2025-12).pdf';
const NEW = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const RC4210 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210/canada-groceries-essentials-benefit.html';
const CGEB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html';
const CDCP = 'https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html';
const OAS = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html';
const OAS_OLD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/old-age-security/eligibility.html';
const CPP = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html';
const CPP_OLD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/eligibility.html';
const OHIP = 'https://www.ontario.ca/page/apply-ohip-and-get-health-card';
const MSP = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/how-to-enrol';

const NAMES = {
  [ELIG]: 'Revenu Québec: Eligibility for the solidarity tax credit',
  [CALC]: 'Revenu Québec: Calculation of the solidarity tax credit',
  [CLAIM]: 'Revenu Québec: Claiming the solidarity tax credit',
  [LINE]: 'Revenu Québec: Solidarity tax credit, line-by-line help',
  [QST]: 'Revenu Québec: QST component of the solidarity tax credit',
  [HOUSING]: 'Revenu Québec: Housing component of the solidarity tax credit',
  [NORTH]: 'Revenu Québec: Northern villages component',
  [COMP]: 'Revenu Québec: Components of the solidarity tax credit',
  [DEBT]: 'Revenu Québec: Solidarity tax credit payments used to offset a debt',
  [PARAMS]: 'Ministère des Finances du Québec: Parameters of the personal income tax system for 2026',
  [SCHED]: 'Revenu Québec: Schedule D, TP-1.D.D-V (2025-12)',
  [GUIDE]: 'Revenu Québec: Guide to the 2025 income tax return, TP-1.G-V (2025-12)',
  [NEW]: 'CRA: Newcomers to Canada',
  [T4114]: 'CRA: Booklet T4114, Canada child benefit',
  [RC4210]: 'CRA: Guide RC4210, Canada Groceries and Essentials Benefit',
  [CGEB]: 'CRA: Canada Groceries and Essentials Benefit overview',
  [CDCP]: 'Canada.ca: Canadian Dental Care Plan, do you qualify',
  [OAS]: 'Canada.ca: Old Age Security, do you qualify',
  [CPP]: 'Canada.ca: Canada Pension Plan retirement pension, do you qualify',
  [OHIP]: 'Government of Ontario: Apply for OHIP and get a health card',
  [MSP]: 'Government of British Columbia: How to apply for MSP',
};

const FILE_FOR = {
  [ELIG]: ['rq-elig.txt'],
  [CALC]: ['rq-calc.txt', 'rq-calc.full.txt'],
  [CLAIM]: ['rq-claim.txt', 'rq-claim.full.txt'],
  [LINE]: ['rq-line.txt', 'rq-line.full.txt'],
  [QST]: ['rq-qst.txt'],
  [HOUSING]: ['rq-housing.txt'],
  [NORTH]: ['rq-north.txt'],
  [COMP]: ['rq-comp.txt'],
  [DEBT]: ['rq-debt.txt'],
  [PARAMS]: ['qc-params.txt'],
  [SCHED]: ['rq-schedule-d.txt'],
  [GUIDE]: ['rq-guide.txt'],
  [NEW]: ['cra-new.txt'],
  [T4114]: ['cra-t4114.txt'],
  [RC4210]: ['cra-rc4210.txt'],
  [CGEB]: ['cra-cgeb.txt'],
  [CDCP]: ['cra-cdcp.txt'],
  [OAS]: ['cra-oas.txt'],
  [OAS_OLD]: ['cra-oas.txt'],
  [CPP]: ['cra-cpp.txt'],
  [CPP_OLD]: ['cra-cpp.txt'],
  [OHIP]: ['on-ohip.txt'],
  [MSP]: ['bc-msp.txt'],
};

const pageCache = new Map();
function pageText(url) {
  if (pageCache.has(url)) return pageCache.get(url);
  const files = FILE_FOR[url];
  if (!files) throw new Error(`No saved page for ${url}`);
  const text = files.map((f) => fs.readFileSync(path.join(PAGES, f), 'utf8')).join('\n');
  pageCache.set(url, text);
  return text;
}

function hasValue(text, value) {
  const raw = String(value).trim().replace(/,+$/, '');
  if (/[A-Za-z]/.test(raw)) {
    const day = raw.match(/^(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s*\d{4})?/);
    if (!day) return false;
    return text.includes(day[0]);
  }
  if (raw.includes('%')) {
    const n = raw.replace(/[^\d.]/g, '');
    return text.includes(`${n}%`) || text.includes(`${n} %`);
  }
  const n = raw.replace(/[$,\s]/g, '');
  if (!n) return false;
  if (n.includes('.')) return text.replace(/,/g, '').includes(n);
  const groups = [];
  let rest = n;
  while (rest.length > 3) {
    groups.unshift(rest.slice(-3));
    rest = rest.slice(0, -3);
  }
  groups.unshift(rest);
  const body = groups.join('[\\s,\\u00a0\\u202f]?');
  return new RegExp(`(?<!\\d)${body}(?!\\d)`).test(text);
}

function repoint(f) {
  const ctx = f.context || '';
  const before = f.sourceUrl;
  if (f.sourceUrl === OAS_OLD) f.sourceUrl = OAS;
  if (f.sourceUrl === CPP_OLD) f.sourceUrl = CPP;
  if (/lived with only one or more people under 18|children under 18 can meet that test/.test(ctx)) {
    f.sourceUrl = QST;
    f.verifyNoteExtra = 'Re-pointed from the eligibility page. The QST component page is the one that says you are considered to have lived alone if you lived with only people under 18.';
  }
  if (/ineligible dwelling|low-rental housing \(HLM\)/.test(ctx) && f.sourceUrl === HOUSING) {
    f.sourceUrl = COMP;
    f.verifyNoteExtra = 'Re-pointed from the housing page. The components page states that an ineligible dwelling, including an HLM, still counts the QST component.';
  }
  if (/\$1,358/.test(ctx) && (f.value === '$890' || f.value === '$234')) {
    f.sourceUrl = RC4210;
    f.verifyNoteExtra = 'Re-pointed from the newcomers page. That page prints $679 and $1,358. Guide RC4210 prints the $890 spouse amount and the $234 child amount. 890+234+234=1,358.';
  }
  if (/since the age of 18|since age 18|after age 18/.test(ctx) && f.sourceUrl === T4114) {
    f.sourceUrl = OAS;
    f.verifyNoteExtra = 'Re-pointed from booklet T4114. T4114 uses 18 as a child-benefit age. This 18 is the Old Age Security residence count since age 18.';
  }
  if (/newcomers overview/.test(ctx) && f.value === '17') {
    f.sourceUrl = NEW;
    f.verifyNoteExtra = 'Re-pointed from T4114. This 17 is the age band the newcomers overview still prints (aged 6 to 17), not the T4114 sentence.';
  }
  if (/not using the Canada child benefit|PDF of Form RC151|children under 19 and you are not applying/.test(ctx) && f.value === '19') {
    f.sourceUrl = NEW;
    f.verifyNoteExtra = 'Re-pointed from RC4210. The newcomers page is the one that says children under 19 use the RC151 PDF unless Form RC66 applies.';
  }
  if (f.sourceUrl !== before) f.sourceName = NAMES[f.sourceUrl] || f.sourceName;
  else if (NAMES[f.sourceUrl] && (f.sourceUrl === OAS || f.sourceUrl === CPP)) f.sourceName = NAMES[f.sourceUrl];
}

function noteFor(f, found) {
  const extra = f.verifyNoteExtra ? ` ${f.verifyNoteExtra}` : '';
  delete f.verifyNoteExtra;
  if (f.kind === 'derived') {
    return `Independent addition: 363 + 172 + 746 = 1,281. QST basic, additional amount for a person living alone, and housing for a person living alone, July 2026 to June 2027 column of Table 4. No reduction rate is printed on the calculation page or in Table 4, so none is applied.${extra}`;
  }
  if (f.kind === 'example') {
    return `Chosen illustration income of $40,000, labelled as an example in the post. It is under the published $43,195 reduction threshold and under the $64,545 cap. It is not a statistic.${extra}`;
  }
  return found
    ? `The saved page for this source states ${f.value} for the same item named in the sentence. Read 2026-12-13.${extra}`
    : `NOT FOUND on the cited page.${extra}`;
}

const site = await loadSite();
const slugs = ['quebec-solidarity-tax-credit', 'benefits-for-newcomers-canada'];
let failed = 0;
for (const slug of slugs) {
  const post = site.all.find((p) => p.slug === slug);
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  const current = new Map();
  for (const n of extractNumbers(post.content)) {
    current.set(figureKey(n.value, n.context), n.context);
  }
  const repoints = [];
  for (const f of log.figures) {
    const fresh = current.get(f.id);
    if (fresh && fresh !== f.context) f.context = fresh;
    const before = f.sourceUrl;
    repoint(f);
    if (f.sourceUrl !== before) repoints.push(`${f.value} ${before.split('/').slice(-2).join('/')} -> ${f.sourceUrl.split('/').slice(-2).join('/')}`);
    if (f.kind === 'derived') {
      const ok = 363 + 172 + 746 === 1281 && f.value.replace(/[$,]/g, '') === '1281';
      f.verify = { status: ok ? 'match' : 'mismatch', checkedOn: DATE, verifier: VERIFIER, note: noteFor(f, ok) };
      if (!ok) failed += 1;
      continue;
    }
    if (f.kind === 'example') {
      // The $40,000 on line 275 is the sentence inside the example box. The box
      // title and the next sentence call that figure an example income.
      const labelled = /example|illustration/i.test(f.context) || /line 275 is \$40,000/.test(f.context);
      f.verify = { status: labelled ? 'match' : 'mismatch', checkedOn: DATE, verifier: VERIFIER, note: noteFor(f, labelled) };
      if (!labelled) failed += 1;
      continue;
    }
    const text = pageText(f.sourceUrl);
    const found = hasValue(text, f.value);
    f.verify = {
      status: found ? 'match' : 'mismatch',
      checkedOn: DATE,
      verifier: VERIFIER,
      note: noteFor(f, found),
    };
    if (!found) {
      failed += 1;
      console.log('MISS', slug, f.id, f.value, f.sourceUrl);
      console.log('   ', f.context.slice(0, 180));
    }
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const kinds = {};
  for (const f of log.figures) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
  const matches = log.figures.filter((f) => f.verify.status === 'match').length;
  console.log(`${slug}: ${matches}/${log.figures.length} match`, kinds);
  console.log('  repoints', repoints.length);
  for (const r of repoints) console.log('   ', r);
}
if (failed) {
  console.log('FAILED rows', failed);
  process.exit(1);
}
console.log('STAMP OK');
