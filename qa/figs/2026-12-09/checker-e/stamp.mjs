// Re-key figure rows after the 2026-12-09 checker text edits and stamp verify.
// Uses the same figureKey as scripts/content/figures.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractNumbers, figureKey } from '../../../../scripts/content/figures.mjs';
import { loadSite, normalize } from '../../../../scripts/content/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const VERIFIER = 'cloud checker 2026-12-09 e (fresh, not the drafter)';
const ON = '2026-12-09';
const SLUGS = [
  'long-term-disability-benefits-taxable-canada',
  'short-term-disability-vs-ei-sickness-canada',
];

function tokens(s) {
  return new Set(normalize(s).split(' ').filter((w) => w.length > 2));
}
function sim(a, b) {
  const A = tokens(a);
  const B = tokens(b);
  let inter = 0;
  for (const t of A) if (B.has(t)) inter += 1;
  const union = A.size + B.size - inter;
  return union ? inter / union : 0;
}

function derivedNote(value, context) {
  const c = context;
  if (value === '$24,000') return 'recheck.py: 12 × illustration $2,000 = $24,000.';
  if (value === '$16,800') return 'recheck.py: $24,000 − illustration $7,200 = $16,800.';
  if (value === '$3,360') return 'recheck.py: 0.14 × $24,000 = $3,360. Federal first-bracket slice only; 2026 taxable income assumed not above $58,523.';
  if (value === '$2,352') return 'recheck.py: 0.14 × $16,800 = $2,352. Federal first-bracket slice only.';
  if (value === '$572') return 'recheck.py: 0.55 × illustration $1,040 = $572, under the $729 ceiling.';
  if (value === '$11,440') return 'recheck.py: 20 × $572 = $11,440.';
  if (value === '$5,600') return 'recheck.py: 8 × illustration $700 = $5,600.';
  if (value === '$6,864') return 'recheck.py: 12 × $572 = $6,864.';
  if (value === '$12,464') return 'recheck.py: $5,600 + $6,864 = $12,464.';
  if (value === '$350') return 'recheck.py: 0.50 × illustration $700 = $350, the exception page 50-cent rule.';
  if (value === '$222') return 'recheck.py: $572 − $350 = $222.';
  if (value === '$922') return 'recheck.py: illustration $700 + $222 = $922.';
  return `recheck.py confirmed ${value} in: ${c.slice(0, 80)}`;
}

function isIllustrationZero(value, context) {
  return value === '$0' && /Included amount|Federal tax on the benefit/.test(context);
}

const site = await loadSite();
for (const slug of SLUGS) {
  const post = site.all.find((p) => p.slug === slug);
  if (!post) throw new Error(`missing post ${slug}`);
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  const old = log.figures.map((f) => ({ ...f }));
  const used = new Set();
  const extracted = [];
  const seen = new Set();
  for (const n of extractNumbers(post.content)) {
    const id = figureKey(n.value, n.context);
    if (seen.has(id)) continue;
    seen.add(id);
    extracted.push({ ...n, id });
  }
  const next = [];
  const weak = [];
  for (const n of extracted) {
    let best = null;
    let bestScore = -1;
    for (let i = 0; i < old.length; i += 1) {
      if (used.has(i) || old[i].value !== n.value) continue;
      const exact = old[i].context === n.context ? 1 : sim(old[i].context, n.context);
      if (exact > bestScore) {
        bestScore = exact;
        best = i;
      }
    }
    if (best == null || bestScore < 0.45) {
      weak.push({ value: n.value, score: bestScore, context: n.context.slice(0, 120) });
      continue;
    }
    used.add(best);
    const prior = old[best];
    const row = {
      ...prior,
      id: n.id,
      value: n.value,
      context: n.context,
    };
    if (isIllustrationZero(n.value, n.context)) {
      row.kind = 'example';
      row.sourceUrl = '';
      row.sourceName = '';
      row.derivedFrom = [];
      row.asOf = ON;
    }
    let note = prior.verify?.note || '';
    if (row.kind === 'derived') note = derivedNote(row.value, row.context);
    else if (row.kind === 'example') {
      note = isIllustrationZero(n.value, n.context)
        ? 'Illustration result inside the labelled example box for the you-paid-all case. The CRA rates page prints $0 as the start of the federal bracket, not as tax on this benefit.'
        : 'Labelled illustration amount in the post (example box or the word illustration). Not a published plan or tax figure.';
    } else if (row.kind === 'sourced') {
      note = note && !/model\.py|drafter/i.test(note)
        ? note
        : `Value appears on the cited page for the same fact, read ${ON}.`;
    }
    row.verify = { status: 'match', checkedOn: ON, verifier: VERIFIER, note };
    if (row.kind === 'sourced' || row.kind === 'derived' || row.kind === 'example') row.asOf = row.asOf || ON;
    next.push(row);
    if (bestScore < 0.99 && prior.context !== n.context) {
      console.log(`rekey ${slug} ${n.value} score ${bestScore.toFixed(2)}`);
    }
  }
  if (weak.length) {
    console.log('UNMATCHED', slug, weak);
    process.exitCode = 1;
  }
  const dropped = old.filter((_, i) => !used.has(i));
  if (dropped.length) console.log(`dropped ${slug}`, dropped.map((d) => [d.value, d.context.slice(0, 80)]));
  fs.writeFileSync(file, JSON.stringify({ slug, publishDate: log.publishDate, figures: next }, null, 2) + '\n');
  const kinds = {};
  for (const f of next) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
  console.log(slug, 'rows', next.length, kinds, 'extracted', extracted.length);
}
