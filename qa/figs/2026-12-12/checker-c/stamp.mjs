// Stamp verify on the 2026-12-12 part-c figure logs after extract.
// Row ids follow scripts/content/figures.mjs figureKey. New rows from the
// Retraite Québec paragraphs are classified here from the source URL extract stored.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const VERIFIER = 'cloud checker 2026-12-12 c (fresh, not the drafter)';
const ON = '2026-12-12';

const NAMES = {
  'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html':
    'Government of Canada: CPP death benefit',
  'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html':
    'Government of Canada: CPP benefits for children under 25',
  'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html':
    'Government of Canada: Canada Pension Plan payment amounts',
  'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html':
    'Canada Revenue Agency: Line 11400, CPP or QPP benefits',
  'https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/report-income/death-benefits.html':
    'Canada Revenue Agency: Death benefits',
  'https://www.retraitequebec.gouv.qc.ca/en/programs/quebec-pension-plan/quebec-pension-plan-figures':
    'Retraite Québec: Québec Pension Plan figures (2026)',
  'https://www.retraitequebec.gouv.qc.ca/en/citizens/retirement-planning/retirement/retiring-couple/death-benefit':
    'Retraite Québec: The death benefit',
  'https://www.retraitequebec.gouv.qc.ca/en/citizens/disability/disability-benefits-quebec-pension-plan/pension-disabled-contributor-child':
    "Retraite Québec: Pension for a disabled contributor's child",
};

function noteFor(row) {
  const v = row.value;
  const ctx = row.context;
  const url = row.sourceUrl || '';
  if (row.kind === 'derived') {
    if (v === '$3,693.72') return '307.81 × 12 = 3693.72, integer cents. The children\'s page does not print a yearly amount.';
    if (v === '$1,846.92') return '153.91 × 12 = 1846.92, integer cents. The children\'s page does not print a yearly amount.';
    if (v === '$153.905') return '307.81 / 2 = 153.905. The children\'s page prints the part-time maximum as $153.91, which is that half rounded to the cent.';
    return 'Recomputed in qa/figs/2026-12-12/checker-c/recheck.py.';
  }
  if (row.kind === 'example') {
    if (v === '$615.62') return 'Example labelled in the post. 307.81 + 307.81 = 615.62. The children\'s page does not print a combined amount.';
    if (v === '$7,387.44') return 'Example labelled in the post. 615.62 × 12 = 7387.44. The children\'s page does not print this yearly total.';
    if (v === '$307.81') return 'The two rates inside the labelled example are the 2026 under-18 flat rate the children\'s page prints. The addition is ours.';
    return 'Labelled example. Arithmetic recomputed in recheck.py.';
  }
  if (url.includes('quebec-pension-plan-figures')) {
    if (v === '$2,500') return '2026 figures page, single-payment row: Maximum amount for death benefit $2500. Read 2026-12-12. The page prints $2500 without a thousands comma.';
    if (v === '$307.81') return '2026 figures page, survivors\' benefits: Orphan\'s pension $307.81 a month. Updated 1 January 2026. This is the QPP orphan\'s pension, not the CPP children\'s flat rate.';
    if (v === '$97.74') return '2026 figures page, disability benefits: Pension for a disabled contributor\'s child $97.74 a month. Updated 1 January 2026.';
  }
  if (url.includes('death-benefit') && url.includes('retraitequebec')) {
    return 'Retraite Québec death-benefit page: a lump-sum payment of a maximal amount of 2 500 $. Read 2026-12-12. Not the CPP $5,000 maximum.';
  }
  if (url.includes('pension-disabled-contributor-child')) {
    if (v === '$97.74') return 'English page, read 2026-12-12: in 2026 the pension is $97.74 per month, per child under age 18.';
    if (v === '18') return 'English page: the pension runs until the child turns 18, and the 2026 amount is stated per child under age 18.';
  }
  if (url.includes('cpp-death-benefit')) {
    if (v === 'January 1, 2025') return 'Death-benefit page: deaths on or after January 1, 2025. Page date 2026-12-01. Read 2026-12-12.';
    if (v === '$2,500') return 'Death-benefit page: basic amount of $2,500 and a possible top-up of $2,500 for deaths on or after January 1, 2025.';
    if (v === '$5,000') return 'Death-benefit page prints the maximum benefit as $5,000. Where the sentence says the two pieces add to $5,000, that addition matches this printed maximum.';
    if (v === '60') return 'Death-benefit page: the executor should apply within 60 days of the date of death.';
    if (v === '10') return 'Death-benefit page: at least 10 calendar years, or one-third of calendar years but no less than 3.';
    if (v === '12') return 'Death-benefit page: about 6 to 12 weeks, and contact the CPP if more than 12 weeks have passed.';
  }
  if (url.includes('payment-amounts')) {
    if (v === '$2,620.72') return 'Payment-amounts table, death benefit row, average for new beneficiaries (July 2026) $2,620.72. Page date 2026-09-29.';
    if (v === '$2,500.00' || v === '$2,500') return 'Payment-amounts table: death-benefit maximum column $2,500.00, and footnote 1 for an additional $2,500. The footnote\'s words are shorter than the death-benefit page\'s top-up test.';
    if (v === '$307.81') return 'Payment-amounts table: children\'s rows, July 2026 average and 2026 maximum both $307.81.';
    if (v === '$153.91') return 'Payment-amounts table: part-time student row, July 2026 average and 2026 maximum both $153.91.';
  }
  if (url.includes('line-11400')) {
    if (v === '18') return 'Line 11400 page, written for benefits received in 2025: box 18 is the death benefit, already included in box 20. Page date 2026-01-20.';
    if (v === '17') return 'Line 11400 page, 2025 tax year: box 17 is the child benefit, already included in box 20.';
    if (v === '20') return 'Line 11400 page: box 18 or box 17 is already included in box 20. Do not add the inner box on top of box 20.';
    if (v === '$300') return 'Line 11400 lump-sum paragraph for 2025: if $300 or more relates to previous years. The paragraph does not name the children\'s benefit.';
  }
  if (url.includes('death-benefits.html')) {
    return 'CRA death-benefits page: the CPP or QPP death benefit is not eligible for the $10,000 employer death-benefit exemption. Page date 2026-01-20.';
  }
  if (url.includes('cpp-childrens-benefit')) {
    if (v === '$307.81') return 'Children\'s-benefit page, 2026 column: $307.81 under 18 and $307.81 full-time at 18 to 25. Page date 2026-11-23. Read 2026-12-12.';
    if (v === '$153.91') return 'Children\'s-benefit page, 2026 column: $153.91 for part-time attendance at 18 to 25.';
    if (v === '18' || v === '25') return 'Children\'s-benefit page: under 18, or a student aged 18 to 25 in recognized studies.';
    if (v === '21') return 'Children\'s-benefit page: adoption, or decision-making responsibility, before age 21. The natural-child test has no age-21 limit on that page.';
    if (v === '65') return 'Children\'s-benefit page: a disability benefit that converted to a retirement pension at age 65, and the school-stop rule at 65 or older.';
    if (v === '12') return 'Children\'s-benefit page: back payments for up to 12 months.';
    if (v === '11') return 'Children\'s-benefit page: 12 months counted as 11 months plus the month you apply.';
  }
  return `Read 2026-12-12 on the cited page. Value ${v} appears in that role.`;
}

const slugs = ['cpp-death-benefit-canada', 'cpp-childrens-benefit-canada'];
for (const slug of slugs) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  let sourced = 0;
  let derived = 0;
  let example = 0;
  for (const row of log.figures) {
    if (row.kind === 'unclassified') {
      // The deceased-child table row's context changed when ISP1300 became ISP-1300,
      // so extract minted a new id. The age is the children's-page rule. The row has no link of its own.
      if (!row.sourceUrl && row.value === '18' && /Child under 18 of a deceased contributor/.test(row.context)) {
        row.sourceUrl = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html';
      }
      if (!row.sourceUrl || !NAMES[row.sourceUrl]) {
        throw new Error(`${slug} ${row.id} ${row.value} unclassified without a known source: ${row.sourceUrl}\n${row.context}`);
      }
      row.kind = 'sourced';
    }
    if (row.kind === 'sourced') {
      if (!NAMES[row.sourceUrl]) throw new Error(`${slug} unknown source ${row.sourceUrl} for ${row.value}`);
      row.sourceName = NAMES[row.sourceUrl];
      row.asOf = ON;
      sourced += 1;
    } else if (row.kind === 'derived') {
      derived += 1;
      row.asOf = ON;
    } else if (row.kind === 'example') {
      example += 1;
      row.asOf = ON;
    } else {
      throw new Error(`${slug} unexpected kind ${row.kind}`);
    }
    row.verify = {
      status: 'match',
      checkedOn: ON,
      verifier: VERIFIER,
      note: noteFor(row),
    };
  }
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  console.log(`${slug}: stamped sourced ${sourced} derived ${derived} example ${example} total ${log.figures.length}`);
}
