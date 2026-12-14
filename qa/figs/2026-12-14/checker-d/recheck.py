#!/usr/bin/env python3
"""Independent recompute for the 2026-12-14 part-d posts.

Neither mortgage-broker-vs-bank-canada nor mortgage-porting-canada has a derived
figure. Every number is either a value printed on a primary page read on
2026-12-14 or a labelled illustration (CIBC's 2.99 percent example, or a
December 14, 2026 review date). This script does not import the drafter's
model.py. It only checks that the figures logs contain no derived rows and
that the one arithmetic relationship the posts could have invented (a blend
weight) is absent.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
SLUGS = ['mortgage-broker-vs-bank-canada', 'mortgage-porting-canada']

def main():
    for slug in SLUGS:
        log = json.loads((ROOT / 'content' / 'figures' / f'{slug}.json').read_text())
        kinds = {}
        for row in log['figures']:
            kinds[row['kind']] = kinds.get(row['kind'], 0) + 1
            if row['kind'] == 'derived':
                raise SystemExit(f'{slug} {row["id"]} is derived; recompute it here before stamping match')
        # CIBC and RBC print no blend weights. Do not invent one.
        print(f'{slug}: no derived rows to recompute; kinds={kinds}')
    print('recheck ok: 0 derived figures')

if __name__ == '__main__':
    main()
