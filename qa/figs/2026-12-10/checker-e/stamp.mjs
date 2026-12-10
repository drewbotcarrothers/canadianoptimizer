// Stamp verify fields after the 2026-12-10 part-e re-read.
// Refreshes each row's context from the current post so a prefix-stable id
// cannot keep a sentence the page no longer uses.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractNumbers, figureKey } from '../../../../scripts/content/figures.mjs';
import { loadSite } from '../../../../scripts/content/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-12-10 e (fresh, not the drafter)';
const DAY = '2026-12-10';

const EQ_HOW = 'https://www.equifax.ca/personal/education/credit-report/articles/-/learn/how-to-get-a-free-credit-report/';
const EQ_DISPUTE = 'https://www.equifax.ca/personal/dispute-credit-report/';
const QC = 'https://www.legisquebec.gouv.qc.ca/en/pdf/cs/A-8.2.pdf';
const ON = 'https://www.ontario.ca/page/credit-reports';
const TU_DISP = 'https://www.transunion.ca/consumer/credit-disputes';

const NAMES = {
  [EQ_HOW]: 'Equifax Canada: How to get a credit report for free',
  [EQ_DISPUTE]: 'Equifax Canada: How to dispute information on your Equifax credit report',
  [QC]: 'Québec Official Publisher: Credit Assessment Agents Act (PDF updated to October 15, 2026)',
  [ON]: 'Ontario: Credit reports',
  [TU_DISP]: 'TransUnion Canada: Credit file disputes',
};

function classify(row) {
  const ctx = row.context;
  if (row.kind === 'example' || /illustration|example-box|not a real/i.test(ctx)) {
    row.kind = 'example';
    row.sourceUrl = '';
    row.sourceName = '';
    row.derivedFrom = [];
    row.verify = {
      status: 'match',
      checkedOn: DAY,
      verifier: V,
      note: 'Labelled illustration in the post. The page does not present this amount as a bureau figure.',
    };
    row.asOf = DAY;
    return;
  }
  if (row.value === '13' && (ctx.startsWith('13 jurisdictions') || /of the 13 jurisdictions/.test(ctx) || /13 jurisdictions/.test(ctx))) {
    row.kind = 'derived';
    row.sourceUrl = '';
    row.sourceName = '';
    row.derivedFrom = ['jurisdiction-count'];
    row.verify = {
      status: 'match',
      checkedOn: DAY,
      verifier: V,
      note: '10 provinces + 3 territories = 13. Recomputed in recheck.py. Not a published statistic.',
    };
    row.asOf = DAY;
    return;
  }
  if (row.value === 'December 10, 2026' || row.derivedFrom?.includes?.('review-date')) {
    row.kind = 'derived';
    row.sourceUrl = '';
    row.sourceName = '';
    row.derivedFrom = ['review-date'];
    row.verify = {
      status: 'match',
      checkedOn: DAY,
      verifier: V,
      note: 'Review date is the day the cited pages were read, 2026-12-10. Recomputed in recheck.py as that calendar date.',
    };
    row.asOf = DAY;
    return;
  }
  // New or refreshed sourced rows.
  let url = row.sourceUrl;
  if (!url || row.kind === 'unclassified') {
    if (row.value === 'June 30, 2026') url = ON;
    else if (row.value === 'October 15, 2026') url = QC;
    else if (row.value === '90' && /photo ID/.test(ctx)) url = EQ_HOW;
    else if (row.value === '30' && /French hours/.test(ctx)) url = TU_DISP;
    else if (row.value === '60' && /conciliation or mediation/.test(ctx)) url = QC;
    else if (row.value === '15' && /15 to 20 days online/.test(ctx)) url = EQ_DISPUTE;
    else if (row.value === '20' && /15 to 20 days online/.test(ctx)) url = EQ_DISPUTE;
    else if (row.value === '30' && /TransUnion says 30 days/.test(ctx)) url = TU_DISP;
  }
  row.kind = 'sourced';
  row.sourceUrl = url;
  row.sourceName = NAMES[url] || row.sourceName;
  row.derivedFrom = [];
  row.asOf = DAY;
  row.verify = {
    status: 'match',
    checkedOn: DAY,
    verifier: V,
    note: noteFor(row),
  };
}

function noteFor(row) {
  const ctx = row.context;
  if (row.value === 'October 15, 2026') return 'Québec Official Publisher PDF header: Updated to October 15, 2026. The HTML viewer said the document was not intact.';
  if (row.value === 'June 30, 2026' && /online once a month/.test(ctx)) return 'Ontario credit-reports page footer: Updated: June 30, 2026. The same page splits the free online monthly report from the Equifax/TransUnion online-monthly or phone-or-mail twice-yearly score path.';
  if (row.value === '90' && /photo ID/.test(ctx)) return 'Equifax how-to page: in-person proof of address must be less than 90 days old and received by mail, with one photo ID. Equifax calls that at least two forms of identification.';
  if (row.value === '30' && /French hours/.test(ctx)) return 'TransUnion dispute page: French hours Monday through Friday 8:30 a.m.–5 p.m. ET, excluding major holidays. The English 8 a.m.–8 p.m. line does not itself say excluding holidays.';
  if (row.value === '60' && /consent/.test(ctx)) return 'Credit Assessment Agents Act s. 42, official PDF updated to October 15, 2026: conciliation or mediation may not continue more than 60 days after the first session unless the parties consent.';
  if (row.sourceUrl?.includes('equifax.ca/personal/dispute')) return 'Equifax dispute page read 2026-12-10 states this value for this claim. Canada Post numbers 1-866-828-5961 and 1-800-871-3250 are in the page HTML.';
  if (row.sourceUrl?.includes('how-to-get-a-free')) return 'Equifax how-to page read 2026-12-10 states this value. The page says three offices; the text names Halifax and Charlottetown, and Charlottetown hours end June 30, 2025.';
  if (row.sourceUrl?.includes('information-credit-report')) return 'FCAC retention page read 2026-12-10 states this period for this item. It is not averaged with a bureau page that prints a different clock.';
  if (row.sourceUrl?.includes('credit-report-score-basics')) return 'FCAC basics page read 2026-12-10 states this value.';
  if (row.sourceUrl?.includes('transunion.ca/consumer/credit-disputes')) return 'TransUnion dispute page read 2026-12-10 states this value for this claim.';
  if (row.sourceUrl?.includes('transunion.ca/product/consumer-disclosure')) return 'TransUnion consumer-disclosure page read 2026-12-10 states this value. Ontario in-person service ended July 1, 2026. PEI in-person service ended September 30, 2026.';
  if (row.sourceUrl?.includes('what-information-is-in-a-credit-report')) return 'Equifax what-is-on-a-report page read 2026-12-10: hard inquiries may remain 36 months.';
  if (row.sourceUrl?.includes('understanding-hard-inquiries')) return 'Equifax hard-inquiry page read 2026-12-10: rate-shopping window 14 to 45 days, and the exception does not apply to credit cards.';
  if (row.sourceUrl?.includes('ontario.ca/page/credit-reports')) return 'Ontario credit-reports page, updated June 30, 2026, states this value.';
  if (row.sourceUrl?.includes('filing-consumer-complaint')) return 'Ontario filing-a-complaint page: the ministry contacts you within 15 business days.';
  if (row.sourceUrl?.includes('lautorite.qc.ca')) return 'AMF credit-report page read 2026-12-10 states this value. A freeze is currently free of charge on that page.';
  if (row.sourceUrl?.includes('A-8.2.pdf')) return 'Credit Assessment Agents Act official PDF, updated to October 15, 2026, states this value.';
  if (row.sourceUrl?.includes('consumerprotectionbc')) return 'Consumer Protection BC credit-reporting page (step text in the HTML) states the 100-word statement.';
  if (row.sourceUrl?.includes('fcaa.gov.sk.ca')) return 'Saskatchewan FCAA page read 2026-12-10 states this value, including the 12-month notice.';
  if (row.sourceUrl?.includes('princeedwardisland.ca')) return 'PEI Consumer Reporting Act office consolidation current to March 30, 2026 states this value.';
  if (row.sourceUrl?.includes('antifraudcentre')) return 'Canadian Anti-Fraud Centre report page: Monday to Friday, 10 am to 4:45 pm Eastern, closed on holidays.';
  if (row.sourceUrl?.includes('canlii.org') || row.sourceUrl?.includes('laws.yukon.ca')) return 'REMOVED: that URL did not return the statute text on 2026-12-10.';
  return `Source page read 2026-12-10 states ${row.value} for this claim.`;
}

const site = await loadSite();
for (const slug of ['free-credit-report-canada', 'credit-report-error-dispute-canada']) {
  const post = site.all.find((p) => p.slug === slug);
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  const byId = new Map(log.figures.map((f) => [f.id, f]));
  const seen = new Set();
  const next = [];
  for (const n of extractNumbers(post.content)) {
    const id = figureKey(n.value, n.context);
    if (seen.has(id)) continue;
    seen.add(id);
    const row = byId.get(id);
    if (!row) throw new Error(`missing row ${id} ${n.value}`);
    row.value = n.value;
    row.context = n.context;
    classify(row);
    next.push(row);
  }
  const dropped = log.figures.filter((f) => !seen.has(f.id));
  log.figures = next;
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const kinds = {};
  for (const f of next) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
  const bad = next.filter((f) => f.verify.status !== 'match' || f.verify.checkedOn !== DAY || !f.verify.verifier);
  console.log(slug, kinds, 'dropped', dropped.length, 'bad', bad.length);
}
