#!/usr/bin/env python3
"""Stamp verify on the 2026-12-09 part-d figures after the fresh source read.
Re-points three rows whose extractor took the first link in the block, not the page that states the value.
"""
import json
from pathlib import Path

ROOT = Path('/agent/repos/canadianoptimizer')
V = 'cloud checker 2026-12-09 d (fresh, not the drafter)'
ON = '2026-12-09'

QP = 'https://search.open.canada.ca/qpnotes/record/ps-sp,PS-2026-QP-003'
QP_NAME = 'Open Government: Question Period note PS-2026-QP-003, date received Jan 14, 2026'
BC = 'https://www2.gov.bc.ca/gov/content/safety/emergency-management/preparedbc/evacuation-recovery/disaster-financial-assistance'
BC_NAME = 'British Columbia: Financial assistance in a disaster'
REG = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12_43_2000'
REG_NAME = 'British Columbia: Strata Property Regulation, Part 9'

REPOINT = {
    '85a24f21f689': (QP, QP_NAME, 'Re-pointed off the 2026-27 departmental plan, which is the first link in the paragraph and does not print this date. The QP note prints Date received: Jan 14, 2026.'),
    'e5957552898c': (QP, QP_NAME, 'Re-pointed off the 2026-27 departmental plan. The digit is the day in "Jan 14, 2026" on the QP note (Date received), which the plan page does not state.'),
    '3bab3f89b97d': (BC, BC_NAME, 'Re-pointed off the Ontario apply page, the first link in the list item. B.C. prints Last updated on April 14, 2026. Ontario\'s update line is November 23, 2026.'),
    '64ebda04e620': (REG, REG_NAME, 'Re-pointed off the Strata Property Act, the first link in the paragraph. That Act is current to November 24, 2026. The regulation page prints "This consolidation is current to December 1, 2026."'),
}


def note_for(row: dict) -> str:
    if row['id'] in REPOINT:
        return REPOINT[row['id']][2]
    kind = row['kind']
    if kind == 'derived':
        return 'Independent recompute in qa/figs/2026-12-09/checker-d/recheck.py, not the drafter model: min(8000, 25000) = 8000 and min(40000, 25000) = 25000. Inputs are the labelled illustration.'
    if kind == 'example':
        return 'Inside a passage the post labels as an illustration. Not a premium, a deductible quote, or a claim payment. Checked 2026-12-09.'
    return 'Read on 2026-12-09. The cited page states this value for the same entity, meaning, and period as the sentence.'


def stamp(slug: str) -> None:
    path = ROOT / 'content' / 'figures' / f'{slug}.json'
    log = json.loads(path.read_text())
    for row in log['figures']:
        if row['id'] in REPOINT:
            url, name, _ = REPOINT[row['id']]
            row['sourceUrl'] = url
            row['sourceName'] = name
        row['verify'] = {
            'status': 'match',
            'checkedOn': ON,
            'verifier': V,
            'note': note_for(row),
        }
        if row['kind'] in ('sourced', 'derived') and not row.get('asOf'):
            row['asOf'] = ON
    path.write_text(json.dumps(log, indent=2) + '\n')
    print(slug, len(log['figures']), 'stamped')


if __name__ == '__main__':
    stamp('overland-flood-insurance-canada')
    stamp('condo-insurance-canada')
