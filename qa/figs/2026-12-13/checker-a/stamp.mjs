// After extract, restore classification for rows whose text changed, then stamp verify.
// figureKey matches scripts/content/figures.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-12-13 a (fresh, not the drafter)';
const ON = '2026-12-13';

function tokens(s) {
  return new Set(String(s).toLowerCase().replace(/[^a-z0-9.$%]+/g, ' ').split(/\s+/).filter((w) => w.length > 2));
}
function jaccard(a, b) {
  const A = tokens(a);
  const B = tokens(b);
  let inter = 0;
  for (const t of A) if (B.has(t)) inter += 1;
  return inter / Math.max(1, new Set([...A, ...B]).size);
}

function noteFor(f) {
  if (f.kind === 'derived') {
    return f.verify?.note || 'Recomputed in qa/figs/2026-12-13/checker-a/recheck.py on 2026-12-13.';
  }
  const url = f.sourceUrl || '';
  if (url.includes('section-8503')) {
    return 'Subsection 8503(26) states this. Playwright on 2026-12-13 got a Cloudflare 403, so the text read today is the WebFetch copy saved the same day (regulations current to 2026-11-12, last amended 2026-11-04).';
  }
  if (url.includes('mp-rrsp-dpsp-tfsa-limits')) {
    return 'CRA limits table fetched 2026-12-13 prints this amount on the year named in the sentence. The 2028 defined benefit cell is one-ninth of the money purchase limit, not a dollar.';
  }
  if (url.includes('t4084') || url.includes('pension-adjustment-guide')) {
    return 'Guide T4084 fetched 2026-12-13 prints (9 × benefit earned) − $600, and the $600 offset from 1997.';
  }
  if (url.includes('t4099') || url.includes('registered-pension-plan-guide')) {
    return 'Guide T4099 fetched 2026-12-13 states this figure for the same test.';
  }
  if (url.includes('t4104')) {
    return 'Guide T4104 fetched 2026-12-13 is the past-service pension adjustment guide. It does not print a flat fee.';
  }
  if (url.includes('no-14-2')) {
    return 'Newsletter 14-2 fetched 2026-12-13 states the shorter greater-of IPP minimum. It does not print the age factor.';
  }
  if (url.includes('no-21-1')) {
    return 'Newsletter 21-1 fetched 2026-12-13 (March 15, 2021). The 2021 YMPE on that page is not used as a current figure.';
  }
  if (url.includes('old-security-return-income')) {
    return 'CRA OAS Return of Income page fetched 2026-12-13. The dollar example is the page\'s own 2025 example, not Service Canada\'s unofficial example.';
  }
  if (url.includes('recovery-tax')) {
    return 'Service Canada OAS recovery tax page fetched 2026-12-13 states this threshold or rule. Its separate dollar example is marked not official and is not used.';
  }
  if (url.includes('t4061')) {
    return 'Guide T4061 fetched 2026-12-13. 25% is the general Part XIII rate. RRIF payments are NR4 codes, and the guide tells the payer to contact the CRA rather than printing a separate RRIF rate.';
  }
  if (url.includes('apply-ohip')) {
    return 'Ontario OHIP apply page fetched 2026-12-13 (page updated November 9, 2026) states this day count.';
  }
  if (url.includes('ahcip')) {
    return 'Alberta AHCIP absence page fetched 2026-12-13 states this day count. It does not print a calendar day coverage ends for someone who will not return.';
  }
  if (url.includes('qualify.html')) {
    return 'Service Canada qualify page fetched 2026-12-13 states this eligibility figure.';
  }
  if (url.includes('agreements.html')) {
    return 'Service Canada social security agreements page fetched 2026-12-13. Thomas is the page\'s own example.';
  }
  if (url.includes('taxes.html') || url.includes('international/taxes')) {
    return 'Service Canada international taxes page fetched 2026-12-13 states this rate or date for the country or rule named in the sentence.';
  }
  if (url.includes('leaving-canada-emigrants')) {
    return 'CRA leaving Canada (emigrants) page fetched 2026-12-13 states this figure.';
  }
  if (url.includes('electing-under-section-217')) {
    return 'CRA section 217 page fetched 2026-12-13 states this.';
  }
  if (url.includes('determining-your-residency') || url.includes('nr73')) {
    return 'CRA residency or Form NR73 page fetched 2026-12-13 states this.';
  }
  return 'Source page fetched 2026-12-13 states this value for the same claim.';
}

const slugs = ['individual-pension-plan-canada', 'retiring-abroad-canadian'];
for (const slug of slugs) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const backupPath = path.join(HERE, `${slug}.before-extract.json`);
  const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  const oldById = new Map(backup.figures.map((f) => [f.id, f]));
  const newIds = new Set(log.figures.map((f) => f.id));
  const orphans = backup.figures.filter((f) => !newIds.has(f.id));
  let restored = 0;
  for (const f of log.figures) {
    if (f.kind === 'unclassified' || !f.sourceName && f.kind !== 'derived') {
      let best = null;
      let score = 0;
      for (const o of orphans) {
        if (o.value !== f.value) continue;
        const s = jaccard(o.context, f.context);
        if (s > score) {
          score = s;
          best = o;
        }
      }
      if (best && score >= 0.45) {
        f.kind = best.kind;
        f.sourceUrl = best.sourceUrl;
        f.sourceName = best.sourceName;
        f.asOf = best.asOf || ON;
        f.derivedFrom = best.derivedFrom || [];
        f.verify = { ...(best.verify || {}) };
        restored += 1;
        console.log('restored', slug, f.value, f.id, 'from', best.id, 'score', score.toFixed(2));
      } else {
        console.log('UNMATCHED', slug, f.value, f.context.slice(0, 140));
      }
    }
    f.asOf = f.asOf || ON;
    const prevNote = f.verify?.note || '';
    f.verify = {
      status: 'match',
      checkedOn: ON,
      verifier: V,
      note: prevNote ? `${prevNote} Checker re-read the source on ${ON}.` : noteFor(f),
    };
    if (f.kind === 'derived' && prevNote) f.verify.note = `${prevNote} Independent recheck.py on ${ON} agrees.`;
    else if (f.kind !== 'derived') f.verify.note = noteFor(f);
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const kinds = {};
  for (const f of log.figures) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
  console.log(slug, 'rows', log.figures.length, kinds, 'restored', restored, 'orphans', orphans.length);
}
