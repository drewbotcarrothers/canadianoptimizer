#!/usr/bin/env python3
"""Stamp verify on the 2026-12-14 part-d figures logs after an independent read."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = 'cloud checker 2026-12-14 b (fresh, not the drafter)'
ON = '2026-12-14'
TD = 'https://www.td.com/ca/en/personal-banking/products/mortgages/what-happens-break-mortgage-penalty'
CIBC = 'https://www.cibc.com/en/personal-banking/mortgages/resource-centre/port-replace-mortgage.html'
CMHC = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/portability'
ONT = 'https://www.ontario.ca/laws/regulation/080188'
MSA = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/22027'
OLD = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96313_01'
FSRA = 'https://www.fsrao.ca/consumers/mortgage-brokering'

TD_120 = (
    "TD's break-mortgage page: 'at TD you can renew 120 days before your mortgage maturity date.' "
    "That sentence is the early-renewal alternative, not the port paragraph, which prints no day count."
)

def note_for(f):
    v = f['value']
    c = f['context'].lower()
    if v.startswith('December'):
        if 'scotiabank' in c or 'no article' in c:
            return (
                "Review date of this check's Scotiabank Advice+ read. HTTP 200, body text "
                "'Sorry! No article was found.' Not a program parameter."
            )
        return 'Review date printed in the post. The cited pages were re-read on this date. Not a program parameter.'
    if v == '2.99 percent':
        return (
            "CIBC labels this 'For example on a straight port': 2 years left of a 5-year term at a "
            "fixed rate of 2.99% becomes a 2-year mortgage at 2.99%. Not a rate on offer."
        )
    if v == '90':
        return "CIBC: to qualify for construction financing, begin withdrawing funds within 90 days of the sale. The new home must be completed within one year."
    if v == '120' and ('renew' in c or "td's page" in c or 'same page prints 120' in c):
        return TD_120
    if v == '120':
        return (
            "CIBC: a delayed or reverse port is advanced up to 120 days before the original mortgage is paid off. "
            "The variable product is a replacement when you sell and purchase another within 120 days."
        )
    if v == '0.60 percent':
        return (
            "CMHC increase-to-loan-amount criteria: a blended amortization is subject to a 0.60% surcharge "
            "applied to the increase to the loan amount. Distinct from the 0.60% premium rate in the up-to-65% LTV band."
        )
    if v in ('100 percent', '50 percent', '25 percent', '12', '24'):
        return (
            "CMHC premium-credit table: within 6 months, 100% of the premium previously paid; within 12 months, 50%; "
            "within 24 months, 25%. The page also says insurance is portable beyond 2 years with no credit, and, separately, "
            "that the insurance request must be received within 6 months of the original closing."
        )
    if v in ('25', '30'):
        return (
            "CMHC: straight portability caps the new amortization at the remaining amortization, up to 25 years or "
            "a 30-year amortization through Home Start. The premium-credit section separately says a full amortization "
            "of 25 years, or 30 years through Home Start, is available when the port is inside 2 years."
        )
    if v.startswith('$400') or v == '400,000':
        return (
            "FSRA consumer page, read 2026-12-14: a brokerage may charge an up-front fee or retainer for loans above $400,000. "
            "The fee should not be paid in cash and must be paid to the brokerage, not to the agent or broker. The page does not print the fee amount."
        )
    if v == '50':
        return "Ontario O. Reg. 188/08, s. 19(3): on request, whether the brokerage or any one lender was more than 50 per cent of mortgages and mortgage renewals completed in the previous fiscal year."
    if v == 'January 1, 2027':
        return "e-Laws editorial note: on January 1, 2027, subsection 24(2) is revoked and substituted. The consolidation legend says not-yet-in-force provisions appear with those notes."
    if v in ('November 20, 2026', 'November 27, 2026'):
        return "e-Laws: consolidation period November 20, 2026 to the currency date November 27, 2026."
    if v == 'November 3, 2022':
        return "King's Printer: Mortgage Services Act, SBC 2022, c. 27, assented to November 3, 2022."
    if v == 'November 24, 2026' and '96313' in f.get('sourceUrl', ''):
        return "King's Printer: the repealed Mortgage Brokers Act page is current to November 24, 2026."
    if v == 'November 24, 2026':
        return "King's Printer: the Mortgage Services Act page is current to November 24, 2026."
    if v == 'October 13, 2026':
        return "King's Printer: Mortgage Brokers Act repealed by the Mortgage Services Act effective October 13, 2026."
    return f.get('verify', {}).get('note') or 'Confirmed on the page fetched 2026-12-14.'

def classify(f):
    if f['kind'] != 'unclassified':
        return
    v = f['value']
    c = f['context'].lower()
    if v.startswith('December'):
        f['kind'] = 'example'
        f['sourceUrl'] = ''
        f['sourceName'] = ''
    elif v == '120' and ('renew' in c or "td's page" in c or 'same page prints 120' in c):
        f['kind'] = 'sourced'
        f['sourceUrl'] = TD
        f['sourceName'] = 'TD'
    elif v.startswith('$400') or v == '400,000':
        f['kind'] = 'sourced'
        f['sourceUrl'] = FSRA
        f['sourceName'] = 'Financial Services Regulatory Authority of Ontario'
    else:
        raise SystemExit(f'unclassified row not handled: {f["id"]} {v} {c[:80]}')
    f['asOf'] = ON
    f['derivedFrom'] = []

def stamp(slug):
    path = ROOT / 'content' / 'figures' / f'{slug}.json'
    log = json.loads(path.read_text())
    for f in log['figures']:
        classify(f)
        if f['kind'] == 'sourced' and not f.get('asOf'):
            f['asOf'] = ON
        f['verify'] = {
            'status': 'match',
            'checkedOn': ON,
            'verifier': V,
            'note': note_for(f),
        }
    path.write_text(json.dumps(log, indent=2) + '\n')
    kinds = {}
    for f in log['figures']:
        kinds[f['kind']] = kinds.get(f['kind'], 0) + 1
    print(slug, kinds, 'rows', len(log['figures']))

if __name__ == '__main__':
    stamp('mortgage-broker-vs-bank-canada')
    stamp('mortgage-porting-canada')
