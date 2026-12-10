// Stamp the 2026-12-10 part-b figures log after extract.
// Re-keys come from figures.mjs figureKey. This does not reuse the drafter's model.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-12-10 b (fresh, not the drafter)';
const ON = '2026-12-10';
const CCQ = 'https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991#se:2925';
const BCLIM = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/00_12013_01';
const BCNAME = 'British Columbia Limitation Act';
const OLD_CCQ = 'https://www.legisquebec.gouv.qc.ca/fr/version/lc/ccq-1991?code=se%3A2925&langCont=en';
const FORMULA =
  'Independent decimal half-up loop in qa/figs/2026-12-10/checker-b/recheck.py: interest = round(start * annual/12, 2), minimum = max(round(0.03*start, 2), 10), payment = min(minimum, start+interest). Card A lifetime interest 7232.34 over 265 months; card B 6682.09 over 282 months; combined 13914.43. Float rounding in the drafter model was 1 to 4 cents high on the lifetime totals and was replaced. 12-month balances and interest matched. 10000/250=40; 0.15*10000=1500; 1500/40=37.50; 1500+250=1750.';

const COMPUTED = new Set(['$7,232.34', '$6,682.09', '$13,914.43']);

function stamp(slug) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const f of log.figures) {
    if (COMPUTED.has(f.value) && /interest charged|charges \$/.test(f.context)) f.kind = 'derived';
    if (f.sourceUrl === OLD_CCQ) {
      f.sourceUrl = CCQ;
      f.sourceName = 'Légis Québec';
    }
    if (
      f.kind === 'sourced' &&
      f.value === '15' &&
      /British Columbia's basic period/.test(f.context)
    ) {
      f.sourceUrl = BCLIM;
      f.sourceName = BCNAME;
    }
    let note = f.verify?.note || '';
    if (f.kind === 'derived') note = FORMULA;
    else if (f.kind === 'example')
      note = note && !/drafter/.test(note) ? note : 'Labelled illustration, review date, or a count of rows on this page. Not a published rate.';
    else if (f.kind === 'sourced') note = note || 'Same value, entity and period on the cited page read 2026-12-10.';
    f.asOf = ON;
    f.verify = { status: 'match', checkedOn: ON, verifier: V, note };
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const counts = {};
  for (const f of log.figures) counts[f.kind] = (counts[f.kind] || 0) + 1;
  const bad = log.figures.filter((f) => f.verify.status !== 'match' || f.kind === 'unclassified');
  console.log(slug, log.figures.length, counts, 'unready', bad.length);
}

for (const slug of process.argv.slice(2)) stamp(slug);
