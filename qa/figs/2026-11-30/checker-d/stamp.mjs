// Stamp figure rows after extract. Independent of the drafter's model.
// Row ids are text-derived, so this classifies whatever extract kept or added.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../..');
const V = 'cloud checker 2026-11-30 d (fresh, not the drafter)';
const ON = '2026-11-30';

const RC4177 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4177/death-rrsp-annuitant-a-prpp-member.html';
const RC4178 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4178/death-a-rrif-annuitant.html';
const T4RSP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/death-annuitant/unmatured-rrsps/issue-t4rsp-slips.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const T4032 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4032-payroll-deductions-tables/t4032on-jan/t4032on-january-general-information.html';

const WORK = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/cpp/canada-pension-plan-cpp-contributions-cpp-working-beneficiaries.html';
const CPPRATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const CPP2 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement/benefit-amount.html';
const RECEIVE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement/receive-benefit.html';
const TABLE = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';

const NAMES = {
  [RC4177]: 'CRA: RC4177, Death of an RRSP Annuitant',
  [RC4178]: 'CRA: RC4178, Death of a RRIF Annuitant',
  [T4RSP]: 'CRA: How to issue T4RSP slips when the annuitant dies',
  [RATES]: 'CRA: 2026 federal and provincial tax rates',
  [T4032]: 'CRA: T4032-ON payroll tables, effective January 1, 2026',
  [WORK]: 'CRA: CPP contributions for CPP working beneficiaries',
  [CPPRATES]: 'CRA: CPP contribution rates, maximums and exemptions',
  [CPP2]: 'CRA: Second additional CPP contribution rates and maximums',
  [AMOUNT]: 'Canada.ca: CPP post-retirement benefit, how much you could receive',
  [RECEIVE]: 'Canada.ca: CPP post-retirement benefit, receiving your benefit',
  [TABLE]: 'Canada.ca: Canada Pension Plan monthly payment amounts',
};

function done(kind, url, note) {
  return {
    kind,
    sourceUrl: url,
    sourceName: url ? NAMES[url] : '',
    asOf: ON,
    derivedFrom: [],
    verify: { status: 'match', checkedOn: ON, verifier: V, note },
  };
}

const RRSP_DERIVED = {
  '$72,976.05': 'Federal bracket tax on the labelled $300,000. recheck.py sums the five rounded slices: 8193.22+11997.01+16742.70+22342.18+13700.94.',
  '$31,403.99': 'Ontario bracket tax on the labelled $300,000. recheck.py: 2721.50+4931.30+4711.19+8512.00+10528.00.',
  '$104,380.04': 'Federal bracket tax plus Ontario bracket tax, before surtax and the health premium. 72976.05+31403.99.',
  '$13,742.08': 'Ontario surtax on basic provincial tax of $31,403.99 with no credits. 20% of (31403.99-5818) rounds to 5117.20; 36% of (31403.99-7446) rounds to 8624.88; sum 13742.08. recheck.py.',
  '$5,117.20': '20% of ($31,403.99 minus $5,818) is $5,117.198, rounded half-up to the cent. recheck.py.',
  '$8,624.88': '36% of ($31,403.99 minus $7,446) is $8,624.8764, rounded half-up to the cent. recheck.py.',
  '$119,022.12': '72,976.05 + 31,403.99 + 13,742.08 + 900. recheck.py.',
  '$8,193.22': 'First federal slice: $58,523 times 14%. recheck.py.',
  '$58,522': 'Width of the 20.5% federal slice: $117,045 minus $58,523. recheck.py.',
  '$11,997.01': '$58,522 times 20.5%. recheck.py.',
  '$64,395': 'Width of the 26% federal slice: $181,440 minus $117,045. recheck.py.',
  '$16,742.70': '$64,395 times 26%. recheck.py.',
  '$77,042': 'Width of the 29% federal slice: $258,482 minus $181,440. recheck.py.',
  '$22,342.18': '$77,042 times 29%. recheck.py.',
  '$41,518': 'Top federal slice: $300,000 minus $258,482. recheck.py.',
  '$13,700.94': '$41,518 times 33%. recheck.py.',
  '$2,721.50': '$53,891 times 5.05%, rounded half-up to the cent. recheck.py.',
  '$53,894': 'Width of the 9.15% Ontario slice: $107,785 minus $53,891. recheck.py.',
  '$4,931.30': '$53,894 times 9.15%, rounded half-up. recheck.py.',
  '$42,215': 'Width of the 11.16% Ontario slice: $150,000 minus $107,785. recheck.py.',
  '$4,711.19': '$42,215 times 11.16%, rounded half-up. recheck.py.',
  '$70,000': 'Width of the 12.16% Ontario slice: $220,000 minus $150,000. recheck.py.',
  '$8,512.00': '$70,000 times 12.16%. recheck.py.',
  '$80,000': 'Top Ontario slice: $300,000 minus $220,000. recheck.py.',
  '$10,528.00': '$80,000 times 13.16%. recheck.py.',
  '46.16%': '33% plus 13.16% on the slice above $258,482, before the Ontario surtax. recheck.py.',
};

const RATE_VALUES = new Set([
  '14%', '20.5%', '26%', '29%', '33%', '5.05%', '9.15%', '11.16%', '12.16%', '13.16%',
  '$58,523', '$117,045', '$181,440', '$258,482', '$53,891', '$107,785', '$150,000', '$220,000',
]);

function rrsp(f) {
  const v = f.value.replace(/,$/, '');
  const c = f.context;
  if (v === '$300,000') {
    return done('example', '', 'The post labels the $300,000 RRIF as an example, not a filed return.');
  }
  if (RRSP_DERIVED[v]) return done('derived', '', RRSP_DERIVED[v]);
  if (v === '$12,989') return done('sourced', T4032, 'T4032-ON, read 2026-11-30, prints the 2026 Ontario basic personal amount as $12,989. The example says this credit is not subtracted.');
  if (v === '$5,818' || v === '$7,446') return done('sourced', T4032, 'T4032-ON 2026 surtax thresholds: 20% of basic provincial tax over $5,818, plus 36% over $7,446.');
  if (v === '$900') return done('sourced', T4032, 'T4032-ON 2026: above $200,000 of taxable income the health premium is the lesser of $900 and $750 plus 25% of the excess. At $300,000 the lesser amount is $900.');
  if (v === '$750') return done('sourced', T4032, 'T4032-ON 2026 health-premium formula uses $750 plus 25% of taxable income over $200,000, capped at $900.');
  if (v === '25%') return done('sourced', T4032, 'The 25% factor is in the T4032-ON 2026 Ontario health premium formula.');
  if (v === '$300') return done('sourced', T4032, 'T4032-ON says the 2026 Ontario tax-reduction basic amount is $300, and the reduction is nil when provincial tax is more than twice the personal amounts.');
  if (v === '20%' || v === '36%') return done('sourced', T4032, 'T4032-ON 2026 Ontario surtax rates, applied because basic provincial tax in the example is over $7,446.');
  if (v === '$200,000' && /premium|taxable income|T4032/i.test(c)) {
    return done('sourced', T4032, 'T4032-ON 2026 health premium changes at taxable income of $200,000. This is not the RDSP lifetime limit.');
  }
  if (v === '$200,000') return done('sourced', RC4177, 'RC4177 says the RDSP rollover cannot exceed the $200,000 lifetime limit. RC4178 states the same limit.');
  if (RATE_VALUES.has(v)) return done('sourced', RATES, 'Printed for 2026 on the CRA current-year rates page read 2026-11-30. The same Ontario thresholds are on that page.');
  if (v === '28') return done('sourced', RC4177, 'RC4177 says the RDSP rollover is shown in box 28 of a T4RSP.');
  if (v === '22') return done('sourced', RC4178, 'RC4178 says the RRIF RDSP rollover is shown in box 22 of a T4RIF.');
  if (v === '34' && /instructions|spouse exception/i.test(c)) return done('sourced', T4RSP, 'The T4RSP slip instructions say to report the date-of-death fair market value in box 34 when the spouse exception is not used.');
  if (v === '34') return done('sourced', RC4177, 'RC4177 says the fair market value of an unmatured RRSP at death is reported in box 34 of a T4RSP.');
  if (v === '18' && /T4RIF|RRIF fair market value/i.test(c)) {
    return done('sourced', RC4178, 'RC4178 says the RRIF fair market value at death is reported in box 18 of a T4RIF. The FAQ sentence that names box 18 on a T4RIF uses this page, not the T4RSP box 18.');
  }
  if (v === '18' && /refund of premiums|spouse exception/i.test(c)) {
    return done('sourced', T4RSP, 'T4RSP instructions, situation 1: the spouse slip shows the payout as a refund of premiums in box 18, and no slip is issued to the deceased.');
  }
  if (v === '18' && /annuity|18 years|18-year|child/i.test(c)) return done('sourced', RC4177, 'RC4177 limits the annuity for a financially dependent child who is not infirm to 18 years minus the child\'s age. RC4178 states the same limit.');
  if (v === '18') return done('sourced', RC4178, 'RC4178 says the RRIF fair market value at death is reported in box 18 of a T4RIF.');
  if (v === '16' || v === '24') return done('sourced', RC4178, 'RC4178: when the spouse transfer conditions are met, box 16 is the total paid and box 24 is the part transferred.');
  if (v === '60') return done('sourced', RC4177, 'RC4177: the transfer is made in the year the refund of premiums is received or within 60 days after that year. RC4178 states the same window for a designated benefit.');
  if (v === '71') return done('sourced', RC4177, 'RC4177: an RRSP transfer is available only if the qualifying survivor is 71 or younger at the end of the year of the transfer. RC4178 states the same limit.');
  if (v === 'December 31') {
    const rrif = /RRIF|T4RIF|successor/i.test(c) && !/unmatured RRSP|RC4177/i.test(c);
    return done('sourced', rrif ? RC4178 : RC4177, 'December 31 of the year after the year of death, or December 31 of the year a 71-year-old survivor transfers to an RRSP. Both RC4177 and RC4178 print the deadline that fits this sentence.');
  }
  throw new Error(`rrsp unclassified ${v} :: ${c.slice(0, 160)}`);
}

const CPP_DERIVED = {
  '$10,400': 'YAMPE minus YMPE: $85,000 minus $74,600. recheck.py. The CPP2 page does not print this gap; it prints the $416 maximum that 4% of the gap equals.',
  '$2,171.75': '($40,000 minus $3,500) times 5.95% = $2,171.75 exactly. recheck.py. The $40,000 is the labelled example.',
  '$4,343.50': 'Both shares: $2,171.75 times 2 = $4,343.50. recheck.py.',
  '51.34%': '$2,171.75 divided by the published maximum $4,230.45 is 51.336..., which rounds half-up to 51.34%. recheck.py. Not a Service Canada benefit formula.',
};

function cpp(f) {
  const v = f.value.replace(/,$/, '');
  const c = f.context;
  if (v === '$40,000' || v === '62' || v === '63' || v === '64' || v === '69') {
    return done('example', '', 'Illustration only. The post labels the $40,000 as an example and the ages 62, 63, 64 and 69 as examples of the under-65 or under-70 rules. Those ages are not published statistics.');
  }
  if (CPP_DERIVED[v]) return done('derived', '', CPP_DERIVED[v]);
  if (v === '$416' && /10,400|gap/i.test(c)) {
    return done('sourced', CPP2, 'The CPP2 page prints the 2026 employee maximum as $416. The sentence checks that 4% of the $10,400 gap equals that published maximum.');
  }
  if (['$74,600', '$3,500', '$71,100', '5.95%', '$4,230.45', '$8,460.90'].includes(v)) {
    return done('sourced', CPPRATES, '2026 row of the CRA CPP contribution rates table, read 2026-11-30: YMPE $74,600, basic exemption $3,500, maximum contributory earnings $71,100, rate 5.95%, employee maximum $4,230.45, self-employed maximum $8,460.90.');
  }
  if (['$85,000', '4%', '$416', '$832'].includes(v)) {
    return done('sourced', CPP2, '2026 row of the CRA CPP2 table, read 2026-11-30: additional maximum pensionable earnings $85,000, rate 4%, employee maximum $416, self-employed maximum $832.');
  }
  if (v === '$54.69' || v === '$26.25') {
    const tableOnly = /payment-amounts table|payment amounts/i.test(c) && !/how-much|how much/i.test(c);
    return done('sourced', tableOnly ? TABLE : AMOUNT, 'Both the how-much page and the CPP payment-amounts page, read 2026-11-30, print the age-65 maximum $54.69 and the July 2026 average for new beneficiaries $26.25.');
  }
  if (v === 'July 1, 2026') return done('sourced', WORK, 'The working-beneficiaries page\'s own example: a CPT30 given to the employer in June 2026 takes effect on July 1, 2026.');
  if (v === 'June 15, 2027') return done('sourced', WORK, 'The working-beneficiaries page says an election that begins in 2025 must be filed on or before June 15, 2027. The sentence keeps that 2025 start year.');
  if (v === 'January 1') {
    if (/age on January 1|how much the post-retirement/i.test(c)) {
      return done('sourced', AMOUNT, 'The how-much page says the post-retirement benefit depends on age on January 1 of the year the benefit starts.');
    }
    const table = /payment-amounts|beginning in January|maximums in its table/i.test(c);
    return done('sourced', table ? TABLE : RECEIVE, table
      ? 'The payment-amounts page says the maximums in the table are for benefits beginning in January 2026.'
      : 'The receiving page says the post-retirement benefit is automatically added effective January 1.');
  }
  if (v === '70' && /after 70|after age 70|stop at 70|not allowed after 70/i.test(c)) {
    return done('sourced', RECEIVE, 'The receiving page says you cannot make CPP contributions after age 70.');
  }
  if (v === '65' && /in the table for benefits/i.test(c)) {
    return done('sourced', TABLE, 'The payment-amounts table labels the 2026 post-retirement maximum at age 65.');
  }
  if (v === '65' && /maximum|at age 65|age-65|published 2026 amounts/i.test(c)) {
    return done('sourced', AMOUNT, 'The how-much page labels the 2026 post-retirement maximum and the July 2026 average at age 65. This 65 is that label, not the CPT30 age.');
  }
  if (v === '60' || v === '65' || v === '70') {
    return done('sourced', WORK, 'Working-beneficiaries page, read 2026-11-30: contribute from 60 to 70; the election to stop exists only from at least 65 and under 70.');
  }
  throw new Error(`cpp unclassified ${v} :: ${c.slice(0, 180)}`);
}

const HANDLERS = {
  'rrsp-at-death-canada': rrsp,
  'working-while-collecting-cpp': cpp,
};

for (const slug of Object.keys(HANDLERS)) {
  const file = path.join(ROOT, 'content/figures', `${slug}.json`);
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  log.figures = log.figures.map((f) => ({ ...f, ...HANDLERS[slug](f) }));
  fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
  const counts = {};
  for (const f of log.figures) counts[f.kind] = (counts[f.kind] ?? 0) + 1;
  console.log(slug, log.figures.length, counts);
}
