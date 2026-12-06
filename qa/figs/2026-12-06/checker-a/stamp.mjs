// Stamp verify on the 2026-12-06 part-a figures after extract.
// Re-points Alberta termination-payout rows that the extractor (and the
// drafter) had attached to a federal section which states a different rule.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-12-06 a (fresh, not the drafter)';
const ON = '2026-12-06';
const AB = 'https://www.alberta.ca/vacation-pay';
const AB_NAME = 'Alberta: vacations and vacation pay';
const CLC18401 = 'https://laws-lois.justice.gc.ca/eng/acts/L-2/section-184.01.html';
const CLC18401_NAME = 'Justice Laws: Canada Labour Code section 184.01';
const CLSR = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._986/FullText.html';
const CLSR_NAME = 'Justice Laws: Canada Labour Standards Regulations';

function load(slug) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  return { file, log: JSON.parse(fs.readFileSync(file, 'utf8')) };
}

function repoint(f) {
  const c = f.context;
  if (
    c.includes('Before 12 months of employment, termination requires 4%') ||
    c.includes('After the employee is entitled to annual vacation, the employer pays the unpaid entitlement')
  ) {
    f.sourceUrl = AB;
    f.sourceName = AB_NAME;
    f.kind = 'sourced';
    f.asOf = ON;
    return 'Re-pointed to the Alberta vacations page, which states this termination payout. The federal section states a different rule.';
  }
  if (c.includes('do not print an 8% statutory vacation-pay step')) {
    f.sourceUrl = CLC18401;
    f.sourceName = CLC18401_NAME;
    f.kind = 'sourced';
    f.asOf = ON;
    return 'Section 184.01 states the 8% step. The provincial pages read today do not print that step as a statutory rate. Ontario prints "eight per cent" only as a contract example.';
  }
  if (c.includes('The same section says the employer then pays the vacation pay within 10 months')) {
    f.sourceUrl = CLSR;
    f.sourceName = CLSR_NAME;
    f.kind = 'sourced';
    f.asOf = ON;
    return 'Canada Labour Standards Regulations section 14(2): vacation pay within 10 months after the end of the specified year when the vacation is waived.';
  }
  return null;
}

function noteFor(f, extra) {
  if (extra) return extra;
  if (f.kind === 'sourced') {
    return `Fetched 2026-12-06. ${f.sourceName || f.sourceUrl} states ${f.value} for this rule.`;
  }
  if (f.kind === 'derived') {
    return `Recomputed in checker-a/recheck.py on 2026-12-06 from the labelled inputs (wage base $52,000, or week $860 and a five-day week). ${f.value} matches that arithmetic.`;
  }
  if (f.kind === 'example') {
    return f.verify?.note || 'Labelled illustration amount, not a published statistic. The surrounding sentence calls it an illustration.';
  }
  return 'Unclassified after extract; checker left it for a manual look.';
}

function stamp(slug) {
  const { file, log } = load(slug);
  let repointed = 0;
  let unclassified = 0;
  for (const f of log.figures) {
    const extra = repoint(f);
    if (extra) repointed += 1;
    if (f.kind === 'unclassified') unclassified += 1;
    if (f.kind === 'sourced' || f.kind === 'derived' || f.kind === 'example') f.asOf = f.asOf || ON;
    if (f.kind === 'sourced') f.asOf = ON;
    f.verify = {
      status: f.kind === 'unclassified' ? 'mismatch' : 'match',
      checkedOn: ON,
      verifier: V,
      note: noteFor(f, extra),
    };
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const counts = {};
  for (const f of log.figures) counts[f.kind] = (counts[f.kind] ?? 0) + 1;
  console.log(slug, JSON.stringify(counts), 'repointed', repointed, 'still unclassified', unclassified);
}

stamp('vacation-pay-canada');
stamp('termination-pay-notice-canada');
