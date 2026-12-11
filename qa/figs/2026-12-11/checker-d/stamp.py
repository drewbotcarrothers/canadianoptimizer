#!/usr/bin/env python3
"""Stamp verify on the 2026-12-11 part-d figures after the fresh source read."""
import json
from pathlib import Path

ROOT = Path('/agent/repos/canadianoptimizer/content/figures')
VERIFIER = 'cloud checker 2026-12-11 b (fresh, not the drafter)'
ON = '2026-12-11'

FINA = 'https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-april-13-2026.html'
FINA_NAME = 'FCAC: appearance before the House finance committee, April 13, 2026'
RBC = 'https://www.rbcroyalbank.com/bank-accounts/chequing-accounts/index.html'
RBC_NAME = 'RBC Royal Bank: chequing accounts'
PDF = 'https://www.rbcroyalbank.com/onlinebanking/servicech/pdf/PDA_Account_Disclosure_Booklet.pdf'
PDF_NAME = 'RBC Royal Bank: Personal Deposit Accounts Disclosures and Agreements'
S9 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-9.html'
S9_NAME = 'Justice Laws: Financial Consumer Protection Framework Regulations, section 9'
S101 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-10.1.html'
S101_NAME = 'Justice Laws: Financial Consumer Protection Framework Regulations, section 10.1'
XML = 'https://laws-lois.justice.gc.ca/eng/XML/SOR-2021-181.xml'
XML_NAME = 'Justice Laws XML: Financial Consumer Protection Framework Regulations, section 10'
OLD = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/FullText.html'

DERIVED = {
    'low-cost-bank-account-canada': (
        'Independent recheck.py, integer cents, not the drafter model: '
        '16.95*12=203.40; 4*12=48; 16.95-4=12.95; 203.40-48=155.40; 3.95*12=47.40; 14-2=12.'
    ),
    'cheque-hold-periods-canada': (
        'Independent recheck.py: 400-100=300 and 2000-100=1900. '
        'Weekdays after Monday 2026-12-14, skipping Saturday and Sunday: '
        'day 4 is 2026-12-18, day 5 is 2026-12-21, day 7 is 2026-12-23, day 8 is 2026-12-24.'
    ),
}


def point(f, url, name):
    f['sourceUrl'] = url
    f['sourceName'] = name
    f['kind'] = 'sourced'


def stamp_one(slug, f):
    ctx = f['context']
    note = ''

    if f['value'] == '$0' and ('illustration' in ctx or 'online account' in ctx or 'online banks' in ctx):
        f['kind'] = 'example'
        f['sourceUrl'] = ''
        f['sourceName'] = ''
        f['derivedFrom'] = []
        note = 'Labelled in the sentence as an illustration of an online price. FCAC\'s pages opened today do not print that price.'
    elif ctx.startswith('No-cost means those same features at $0'):
        point(f, FINA, FINA_NAME)
        note = 'Re-pointed off the RBC page. FINA says eligible groups for $0 accounts include the five mandatory groups plus at least one optional group.'
    elif 'pay $0 everywhere that signed' in ctx or 'keep the $0 fee after the first year' in ctx:
        point(f, FINA, FINA_NAME)
        note = 'FINA prints $0 accounts for students, youth and first-year newcomers. The consumer page says "no monthly fee" for the same groups and does not print the token $0.'
    elif f['value'] == '24' and '24 month' in ctx:
        point(f, RBC, RBC_NAME)
        note = 'RBC chequing page footnote 9: Advantage fee waived 24 months after opening for a newcomer who arrived within the previous 5 years. Footnote 1 prints a 24-month Advantage opening waiver more generally.'
    elif 'not receive the GIS' in ctx and f['value'] == '65':
        point(f, PDF, PDF_NAME)
        note = 'Booklet: seniors rebate is for a person 65 or older. It does not say GIS receipt. The unsupported "GIS under 65" clause was removed.'
    elif f.get('sourceUrl') == OLD:
        if f['value'] in ('$1,750', '627.25') or '627.25' in ctx or '$1,750' in ctx:
            point(f, XML, XML_NAME)
            note = 'FullText HTML and section-10 HTML did not return a body. Official XML section 10, marginal note Cashing: prescribed amount $1,750 for paragraph 627.25(1)(c).'
        elif slug == 'low-cost-bank-account-canada':
            point(f, S101, S101_NAME)
            note = 'Section 10.1 page: NSF charge not more than $10, and the consolidation is current to 2026-11-29, last amended 2026-03-12. FullText HTML returned HTTP 503.'
        else:
            point(f, S9, S9_NAME)
            note = 'Section 9 page: prescribed amount for section 627.21 is $1,500. Consolidation current to 2026-11-29, last amended 2026-03-12. FullText HTML returned HTTP 503.'
    elif f['kind'] == 'derived':
        note = DERIVED[slug]
    elif f['kind'] == 'example':
        note = 'Labelled as an example or illustration in the post. Not a published fee or a statutory amount.'
    elif f['kind'] == 'sourced':
        if 'GIS recipients for a $0' in ctx:
            note = 'TD prints "No Monthly Fee" for GIS recipients on the Minimum Chequing page. That is the $0 in this sentence. The page does not print the token $0.'
        elif 'overdraft fee at $0' in ctx:
            note = 'Commitment page read today sets no overdraft fee. This $0 records that absence, not a published overdraft price.'
        else:
            note = f'Confirmed on the cited page on {ON} for this claim.'
    else:
        raise SystemExit(f'unclassified left: {slug} {f["id"]} {f["value"]} {ctx[:120]}')

    if f['kind'] == 'sourced':
        f['asOf'] = ON
    f['verify'] = {
        'status': 'match',
        'checkedOn': ON,
        'verifier': VERIFIER,
        'note': note,
    }


def main():
    for slug in ['low-cost-bank-account-canada', 'cheque-hold-periods-canada']:
        path = ROOT / f'{slug}.json'
        data = json.loads(path.read_text())
        for f in data['figures']:
            stamp_one(slug, f)
        path.write_text(json.dumps(data, indent=2) + '\n')
        from collections import Counter
        print(slug, Counter(f['kind'] for f in data['figures']), 'rows', len(data['figures']))


if __name__ == '__main__':
    main()
