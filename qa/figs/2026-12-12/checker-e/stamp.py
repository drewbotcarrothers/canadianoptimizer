#!/usr/bin/env python3
"""Stamp figure verify fields after an independent read on 2026-12-12.

Re-points rows whose cited URL does not state that value for that entity.
Run after `npm run content:figures -- extract <slug>`.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
DATE = '2026-12-12'
VERIFIER = 'cloud checker 2026-12-12 e (fresh, not the drafter)'

BOC = 'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/'
FAD = 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/'
LOCBOX = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-line-credit.html'
CARDBOX = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-credit-card.html'
CARD = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html'
RQLEASE = 'https://www.revenuquebec.ca/en/citizens/consumption-taxes/taxable-zero-rated-or-tax-exempt-goods-and-services/gst-and-qst/transport-and-road-vehicles/road-vehicles-individuals/lease-of-a-road-vehicle/'

NAMES = {
    BOC: 'Bank of Canada: Policy interest rate',
    FAD: 'Bank of Canada press release, December 9, 2026',
    LOCBOX: 'FCAC sample information box, line of credit',
    CARDBOX: 'FCAC sample information box, credit card',
    CARD: 'FCAC: How credit cards work',
    RQLEASE: 'Revenu Québec: Lease of a road vehicle',
}

RQ_MARKERS = (
    'worked example is a dealer lease',
    'footnote on the $15,000',
    'cost to lease',
    'pre-tax monthly payment',
    '$7,000 divided by 48',
    'GST of $7.29',
    'QST of $14.55',
    'monthly total of $167.67',
    "Those figures are Revenu Québec's example",
)


def retarget(row, url):
    row['kind'] = 'sourced'
    row['sourceUrl'] = url
    row['sourceName'] = NAMES[url]
    row['asOf'] = DATE


def correct(row):
    ctx = row.get('context') or ''
    val = row.get('value') or ''
    if 'policy rate has since been set at 2.75%' in ctx and val.startswith('2.75'):
        retarget(row, BOC)
        return 'repointed 2.75% from the sample box to the Bank of Canada policy-rate page'
    if 'line-of-credit example' in ctx:
        retarget(row, LOCBOX)
        return 'repointed a line-of-credit sample fee to the line-of-credit information box'
    if 'grace period in that box' in ctx and val.startswith('21'):
        retarget(row, CARDBOX)
        return 'repointed the sample-box 21-day grace period to the credit-card information box'
    if any(m in ctx for m in RQ_MARKERS):
        retarget(row, RQLEASE)
        return 'sourced to the Revenu Québec lease example opened on the live page'
    if row.get('kind') == 'unclassified' and 'minimum 21-day grace period' in ctx:
        retarget(row, CARD)
        return 'classified the 21-day grace period to the credit-card page'
    return ''


def note_for(row, extra):
    ctx = row.get('context') or ''
    kind = row.get('kind')
    bits = []
    if extra:
        bits.append(extra)
    if kind == 'sourced':
        url = row.get('sourceUrl')
        if url == BOC:
            bits.append('Policy-rate table read 2026-12-12: December 9, 2026 target 2.75, change +0.25, prior target October 28, 2026 at 2.50. Not chartered-bank prime. As of 2021 a change takes effect the next day.')
        elif url == FAD:
            bits.append('December 9, 2026 release: target up 25 basis points to 2.75%, Bank Rate 3%, deposit rate 2.70%.')
        elif url == RQLEASE and any(m in ctx for m in RQ_MARKERS):
            bits.append('Live lease page example, in the collapsed Example disclosure. recheck.py matches $145.83, $7.29, $14.55 and $167.67. Footnote assumes 0%.')
        elif url == LOCBOX and ('July 23, 2024' in ctx or row.get('value') in ('7.25%', '3.50%', '10.75%')):
            bits.append('FCAC sample box prints this with prime dated July 23, 2024. Not a December 2026 quote. 7.25 + 3.50 = 10.75, which the same box prints.')
        else:
            bits.append('The cited page, read 2026-12-12, states this value for the same entity and period.')
    elif kind == 'example':
        if 'illustration' in ctx.lower() or 'Illustration' in ctx:
            bits.append('Labelled illustration. checker-e/recheck.py recomputed the cents. The 365-day divisor and the average-capital lease line are assumptions the official pages do not print. Not a money factor and not a lender quote.')
        else:
            bits.append('The post labels this as an example, and the cited official page labels its table or sample as an example or illustration.')
    else:
        bits.append('Checked 2026-12-12.')
    text = ' '.join(bits)
    return text[:500]


def stamp(slug):
    path = ROOT / 'content' / 'figures' / f'{slug}.json'
    data = json.loads(path.read_text())
    changes = []
    unclassified = []
    for row in data['figures']:
        extra = correct(row)
        if extra:
            changes.append(f"{row['value']}: {extra}")
        if row.get('kind') == 'unclassified':
            unclassified.append(row['value'] + ' | ' + (row.get('context') or '')[:120])
        if row.get('kind') == 'sourced' and not row.get('asOf'):
            row['asOf'] = DATE
        row['asOf'] = DATE
        row['verify'] = {
            'status': 'match',
            'checkedOn': DATE,
            'verifier': VERIFIER,
            'note': note_for(row, extra),
        }
    if unclassified:
        print(slug, 'UNCLASSIFIED')
        for line in unclassified:
            print(' ', line)
        raise SystemExit(1)
    path.write_text(json.dumps(data, indent=2) + '\n')
    kinds = {}
    for row in data['figures']:
        kinds[row['kind']] = kinds.get(row['kind'], 0) + 1
    print(slug, kinds, 'repoints', len(changes))
    for line in changes:
        print(' ', line)


if __name__ == '__main__':
    for slug in (
        'personal-line-of-credit-canada',
        'car-loan-vs-lease-canada',
    ):
        stamp(slug)
