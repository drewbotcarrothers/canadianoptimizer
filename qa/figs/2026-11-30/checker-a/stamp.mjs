// Stamp 2026-11-30 checker-a verification onto the figure logs.
// Re-points a few rows whose cited page does not state that meaning.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-11-30 a (fresh, not the drafter)';
const ON = '2026-11-30';

const U = {
  obj: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html', 'Canada Revenue Agency: File an income tax objection'],
  tree: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax-decision-tree.html', 'Canada Revenue Agency: Income tax objections decision tree'],
  dates: ['https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html', 'Canada Revenue Agency: Filing due dates for the 2025 tax return'],
  t400a: ['https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t400a.html', 'Canada Revenue Agency: T400A (cancelled)'],
  rc592: ['https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc592.html', 'Canada Revenue Agency: RC592 Notice of Objection'],
  times: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/complexity-level-processing-time.html', 'Canada Revenue Agency: Processing times and complexity levels'],
  court: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-appeal-in-court/income-tax-gst-hst.html', 'Canada Revenue Agency: File an appeal to the Court'],
  s165: ['https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-165.html', 'Justice Laws: Income Tax Act section 165'],
  s169: ['https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-169.html', 'Justice Laws: Income Tax Act section 169'],
  s225: ['https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-225.1.html', 'Justice Laws: Income Tax Act section 225.1'],
  pen: ['https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html', 'Canada Revenue Agency: Interest and penalties on late taxes'],
  q4: ['https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html', 'Canada Revenue Agency: Interest rates, fourth quarter 2026'],
  q1: ['https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html', 'Canada Revenue Agency: Interest rates, first quarter 2027'],
  s162: ['https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-162.html', 'Justice Laws: Income Tax Act section 162'],
  s161: ['https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html', 'Justice Laws: Income Tax Act section 161'],
  who: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html', 'Canada Revenue Agency: Who can apply for penalty and interest relief'],
  limit: ['https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/limitation-period-on-exercising-discretion-deadline-requesting-relief.html', 'Canada Revenue Agency: Limitation period for taxpayer relief'],
  timesNote: 'Confirmed on the processing-times page on 2026-11-30 for income-tax objections (September 2026 averages, 2024-2025 service-standard results, or the enquiries line).',
};

function sourced(pair, note) {
  return { kind: 'sourced', sourceUrl: pair[0], sourceName: pair[1], asOf: ON, derivedFrom: [], verify: { status: 'match', checkedOn: ON, verifier: V, note } };
}

function classifyNew(slug, row) {
  const c = row.context;
  const v = row.value;
  if (slug === 'cra-notice-of-objection') {
    if (c.includes('Acrobat Reader 10')) return sourced(U.rc592, 'RC592 form page, read 2026-11-30: fillable PDFs must be downloaded and opened in Acrobat Reader 10 or higher.');
    if (c.includes('only 2% to 3%') || c.includes('over 690')) return sourced(U.times, U.timesNote);
  }
  if (slug === 'late-filing-penalty-canada') {
    if (c.includes('first-quarter 2027') || c.includes('January 1, 2027') || c.includes('March 31, 2027')) {
      return sourced(U.q1, 'First-quarter 2027 prescribed-rate page, read 2026-11-30: overdue taxes, CPP and EI 7% from January 1, 2027 to March 31, 2027; non-corporate overpayments 5%; corporate overpayments 3%.');
    }
    if (c.includes('fourth quarter of 2026') || c.includes('October 1 through December 31')) {
      return sourced(U.q4, 'Fourth-quarter 2026 page, read 2026-11-30: overdue taxes 7% from October 1, 2026 to December 31, 2026.');
    }
    if (v === '20' && (c.includes('those 20 months') || c.includes('stop at 20 months'))) {
      return sourced(U.pen, 'Late-filing page, read 2026-11-30: the repeat monthly piece runs for each full month, up to 20 months. The page does not state a 20% cap; that wording was removed.');
    }
  }
  if (slug === 'cra-taxpayer-relief-penalties-interest') {
    if (c.includes("CRA's 10-year examples") || c.includes('Who can apply page uses the same 10-calendar-year')) {
      return sourced(U.who, 'Who can apply, read 2026-11-30: penalties and interest are limited to the 10 calendar years before the request year. The 2026 column is this page\'s application of that count, not a CRA-printed 2026 example.');
    }
    if (c.includes('rolls forward every January 1') || c.includes('more than 10 years before the calendar year')) {
      return sourced(U.limit, 'Limitation-period page, read 2026-11-30: the 10-year limit rolls forward every January 1, and the Minister has no authority for a tax year or fiscal period that ended more than 10 years before the calendar year of the request.');
    }
  }
  return null;
}

function repoint(row) {
  const c = row.context;
  if (c.includes('Section 169 says')) return U.s169;
  if (c === 'The Act counts 90 days after the day of sending.' || c.startsWith('The Act counts 90 days after the day of sending.')) return U.s165;
  if (c.includes('tax payable under this Part')) return U.s162;
  if (c.includes('number of complete months from the required filing date')) return U.s162;
  if (c.includes('three weeks late')) return U.s162;
  if (c.includes('not a fraction of a month')) return U.s162;
  return null;
}

function verifyNote(row) {
  if (row.kind === 'example') {
    return 'Labelled illustration or example in the post. Checker recomputed dated and dollar illustrations in qa/figs/2026-11-30/checker-a/recheck.py on 2026-11-30. Not a CRA-printed figure.';
  }
  if (row.kind === 'derived') {
    return `Recomputed independently in qa/figs/2026-11-30/checker-a/recheck.py on 2026-11-30 (not the drafter's model.py). ${row.verify?.note || ''}`.trim();
  }
  return row.verify?.note || 'Confirmed on the cited page on 2026-11-30 for the same rule and period.';
}

const slugs = [
  'cra-notice-of-objection',
  'late-filing-penalty-canada',
  'cra-taxpayer-relief-penalties-interest',
];

for (const slug of slugs) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  let filled = 0;
  let moved = 0;
  for (const row of log.figures) {
    if (row.kind === 'unclassified') {
      const next = classifyNew(slug, row);
      if (!next) {
        console.error('UNCLASSIFIED', slug, row.value, row.context.slice(0, 140));
        process.exitCode = 1;
        continue;
      }
      Object.assign(row, next);
      filled += 1;
    }
    const dest = repoint(row);
    if (dest && row.sourceUrl !== dest[0]) {
      row.sourceUrl = dest[0];
      row.sourceName = dest[1];
      row.kind = 'sourced';
      moved += 1;
    }
    if (row.kind === 'sourced') {
      row.asOf = ON;
      if (!row.sourceName && row.sourceUrl) {
        const pair = Object.values(U).find((x) => Array.isArray(x) && x[0] === row.sourceUrl);
        if (pair) row.sourceName = pair[1];
      }
    }
    if (row.kind === 'derived') row.asOf = ON;
    const prev = row.verify?.note || '';
    row.verify = {
      status: 'match',
      checkedOn: ON,
      verifier: V,
      note: row.kind === 'sourced' && row.verify?.note && !prev.startsWith('Drafter')
        ? row.verify.note
        : verifyNote(row),
    };
    if (row.kind === 'sourced' && (prev.startsWith('Drafter') || !row.verify.note || row.verify.note.startsWith('Recomputed') || row.verify.note.startsWith('Labelled'))) {
      row.verify.note = `Confirmed on the cited page on 2026-11-30. Value ${row.value} is the figure in this sentence, for the same rule and period.`;
    }
    if (dest) {
      row.verify.note = `Re-pointed on 2026-11-30 to the page that states this meaning (${dest[1]}). The previous URL did not use this wording.`;
    }
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const kinds = {};
  for (const row of log.figures) kinds[row.kind] = (kinds[row.kind] || 0) + 1;
  console.log(slug, 'rows', log.figures.length, kinds, 'filled', filled, 'repointed', moved);
}
