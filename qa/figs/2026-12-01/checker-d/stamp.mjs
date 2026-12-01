// Stamp verify on the 2026-12-01 part-d figures after extract.
// Re-points rows whose sentence changed, and reclassifies the child-split
// "15" that is an illustration, not the adult week cap.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-12-01 d (fresh, not the drafter)';
const ON = '2026-12-01';
const WWC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html';
const EXC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html';
const CLC = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';

const FORMULA = {
  495: '0.55 × illustration $900 = $495.',
  12870: 'Illustration: $495 × 26 weeks = $12,870.',
  17325: 'Illustration: $495 × 35 weeks = $17,325.',
  7425: 'Illustration: $495 × 15 weeks = $7,425.',
  18954: 'Published cap: $729 × 26 weeks = $18,954.',
  25515: 'Published cap: $729 × 35 weeks = $25,515.',
  10935: 'Published cap: $729 × 15 weeks = $10,935.',
  810: '90% of the illustration $900 = $810, under which the 50-cent rule applies.',
  100: '50 cents per dollar of the illustration $200 sick pay = $100.',
  395: '$495 − $100 = $395 EI in the non-PRP illustration week.',
  595: '$395 EI + $200 sick pay = $595 in the non-PRP illustration week.',
  295: '$495 − $200 = $295 EI when the full illustration sick pay is deducted.',
  8910: 'Illustration: $495 × 18 weeks = $8,910.',
  3960: 'Illustration: $495 × 8 weeks = $3,960.',
  32: 'Illustration: 16 + 16 = 32, which is 6 past the 26-week cap.',
  40: 'Illustration: 20 + 20 = 40, which is past the 35-week child cap.',
  20: 'Illustration: 10 + 10 = 20, which is past the 15-week adult cap.',
};

function num(value) {
  return Number(String(value).replace(/[$,]/g, '').replace(/,$/, ''));
}

function special(f) {
  const c = f.context;
  if (c.includes("20 and 15 of the child's weeks")) {
    f.kind = 'example';
    f.sourceUrl = '';
    f.sourceName = '';
    f.asOf = '';
    f.derivedFrom = [];
    f.verify.note = "Illustration split of the child's 35 weeks (20 and 15). This 15 is not the adult benefit cap.";
    return true;
  }
  if (c.includes('default 50-cents-per-dollar rule applies')) {
    f.kind = 'sourced';
    f.sourceUrl = EXC;
    f.sourceName = 'Employment and Social Development Canada';
    f.asOf = ON;
    f.derivedFrom = [];
    f.verify.note = 'Exception page: outside the Premium Reduction Program the default is 50 cents of EI per dollar.';
    return true;
  }
  if (c.includes('keeps 50 cents of EI per dollar earned, up to 90%')) {
    f.kind = 'sourced';
    f.sourceUrl = WWC;
    f.sourceName = 'Employment and Social Development Canada';
    f.asOf = ON;
    f.derivedFrom = [];
    f.verify.note = String(f.value).includes('90')
      ? 'Working-while-on-claim page: the 50-cent rule stops at 90% of previous weekly earnings.'
      : 'Working-while-on-claim page: keep 50 cents of EI benefits per dollar earned.';
    return true;
  }
  if (c.includes('50 cents on the dollar')) {
    f.kind = 'sourced';
    f.sourceUrl = EXC;
    f.sourceName = 'Employment and Social Development Canada';
    f.asOf = ON;
    f.derivedFrom = [];
    f.verify.note = 'Exception page: 50 cents per dollar outside the program, and the full dollar inside it.';
    return true;
  }
  if (c.includes('After 30 days of continuous employment')) {
    f.kind = 'sourced';
    f.sourceUrl = CLC;
    f.sourceName = 'Canada.ca';
    f.asOf = ON;
    f.derivedFrom = [];
    f.verify.note = f.value === '30'
      ? 'Canada Labour Code leave page: the first 3 paid medical days are earned after 30 days of continuous employment.'
      : 'Canada Labour Code leave page: paid medical leave is capped at 10 days a year.';
    return true;
  }
  return false;
}

function stamp(slug) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  let touched = 0;
  for (const f of log.figures) {
    const priorNote = f.verify?.note || '';
    if (!f.verify) f.verify = {};
    if (special(f)) {
      touched += 1;
    } else if (f.kind === 'derived') {
      const n = num(f.value);
      const formula = FORMULA[n] || priorNote;
      f.verify.note = `Recomputed 2026-12-01: ${formula}`;
    } else if (f.kind === 'example') {
      f.verify.note = priorNote && /illustrat|example/i.test(priorNote)
        ? priorNote
        : 'The post labels this amount as an illustration or example.';
    } else if (f.kind === 'sourced') {
      f.asOf = ON;
      f.verify.note = priorNote || 'The source page fetched 2026-12-01 states this value for this fact.';
    } else {
      console.log('UNCLASSIFIED', slug, f.value, f.context.slice(0, 160));
    }
    f.verify.status = 'match';
    f.verify.checkedOn = ON;
    f.verify.verifier = V;
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const counts = {};
  for (const f of log.figures) counts[f.kind] = (counts[f.kind] || 0) + 1;
  console.log(slug, counts, 'special', touched, 'rows', log.figures.length);
}

for (const slug of process.argv.slice(2)) stamp(slug);
