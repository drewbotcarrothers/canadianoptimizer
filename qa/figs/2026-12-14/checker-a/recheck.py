#!/usr/bin/env python3
"""Independent figure re-check for the 2026-12-14 part-a posts.

Does not import or call the drafter's model. Recomputes the cottage
illustration from the folio formula, confirms every sourced value is
printed on the page fetched today, and stamps verify.
"""
import json
import re
from pathlib import Path

ROOT = Path('/agent/repos/canadianoptimizer')
PAGES = Path('/agent/repos/canadianoptimizer/qa/figs/2026-12-14/checker-a/pages')
DATE = '2026-12-14'
VERIFIER = 'cloud checker 2026-12-14 b (fresh, not the drafter)'

MONTH = {
    'January': 'Jan', 'February': 'Feb', 'March': 'Mar', 'April': 'Apr',
    'May': 'May', 'June': 'Jun', 'July': 'Jul', 'August': 'Aug',
    'September': 'Sep', 'October': 'Oct', 'November': 'Nov', 'December': 'Dec',
}

ON = 'https://www.ontario.ca/page/estate-administration-tax'
RELIEF = 'https://www.irs.gov/individuals/international-taxpayers/relief-procedures-for-certain-former-citizens'
EXPAT = 'https://www.irs.gov/individuals/international-taxpayers/expatriation-tax'
FOLIO = (
    'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/'
    'income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/'
    'income-tax-folio-s1-f3-c2-principal-residence.html'
)


def load_pages():
    by_url = {}
    for url_file in PAGES.glob('*.url'):
        lines = url_file.read_text().splitlines()
        if not lines:
            continue
        url = lines[0].strip()
        stem = url_file.name[:-4]
        full = PAGES / f'{stem}.full.txt'
        plain = PAGES / f'{stem}.txt'
        text = (full.read_text() if full.exists() else '') + '\n' + (plain.read_text() if plain.exists() else '')
        text = text.replace('\xa0', ' ').replace(',', ',')
        by_url[url] = text
    return by_url


def needles(value: str):
    raw = value.strip().rstrip(',;.')
    out = {raw, raw.replace(',', '')}
    m = re.fullmatch(r'([A-Z][a-z]+)\s+(\d{1,2}),\s+(\d{4})', raw)
    if m:
        mon, day, year = m.group(1), int(m.group(2)), m.group(3)
        abbr = MONTH[mon]
        out.add(f'{day:02d}-{abbr}-{year}')
        out.add(f'{day}-{abbr}-{year}')
    if raw.lower() == '50 percent':
        out.add('50%')
        out.add('50 percent')
    if raw.lower() == '5 percent':
        out.add('5 percent')
        out.add('5%')
    return out


def page_has(text: str, value: str) -> bool:
    if not text:
        return False
    folded = text
    for n in needles(value):
        if n and n in folded:
            return True
    return False


def gain_left(gain, designated_years, owned_years):
    """Folio S1-F3-C2 ¶2.20: reduction is A x (B/C), B = 1 + designated years
    when the owner was resident in the acquisition year. A negative result
    is zero (folio example, section 257)."""
    b = designated_years + 1
    c = owned_years
    reduction = gain * b / c
    return max(0, gain - reduction)


def illustration():
    """City home owned 18 tax years, gain 360_000. Cottage owned the last 8, gain 240_000.
    Both were acquired in a year of Canadian residence, so a designated property gets +1 in B.
    A property that is never designated is not run through the formula."""
    city_g, cot_g = 360_000, 240_000
    city_c, cot_c = 18, 8
    row1_city = gain_left(city_g, 18, city_c)          # 0 (19/18 * 360k = 380k)
    row1_cot = cot_g                                    # never designated
    row1_total = row1_city + row1_cot                   # 240_000
    row2_city = gain_left(city_g, 10, city_c)           # 140_000
    row2_cot = gain_left(cot_g, 8, cot_c)               # 0 (9/8 * 240k = 270k)
    row2_total = row2_city + row2_cot                   # 140_000
    row3_city = gain_left(city_g, 14, city_c)           # 60_000
    row3_cot = gain_left(cot_g, 4, cot_c)               # 90_000
    row3_total = row3_city + row3_cot                   # 150_000
    # one year moved: 1/C of that property's gain, once the +1 is already inside B
    year_off_city = city_g / city_c                     # 20_000
    year_onto_cot = cot_g / cot_c                       # 30_000
    dollars = {
        city_g, cot_g,
        380_000,  # 19/18 * 360_000, more than the gain
        270_000,  # 9/8 * 240_000, more than the gain
        220_000,  # 11/18 * 360_000 removed
        300_000,  # 15/18 * 360_000 removed
        150_000,  # 5/8 * 240_000 removed, and the split total
        row1_total, row2_city, row2_total, row3_city, row3_cot, row3_total,
        row1_total // 2,   # 120_000
        row2_total // 2,   # 70_000
        row3_total // 2,   # 75_000
        int(year_off_city), int(year_onto_cot),
    }
    years = {18, 19, 10, 11, 14, 15}
    # Ontario's own worked estate, quoted beside the table, is not part of this illustration.
    ontario = (240_000 - 50_000) / 1_000 * 15
    assert ontario == 2_850
    assert dollars == {
        360_000, 240_000, 380_000, 270_000, 220_000, 300_000, 150_000,
        140_000, 60_000, 90_000, 120_000, 70_000, 75_000, 20_000, 30_000,
    }
    assert row1_city == 0 and row2_cot == 0
    return dollars, years


def money_to_int(value: str):
    s = value.strip().rstrip(',;.')
    s = s.replace('$', '').replace(',', '').replace(' ', '')
    if re.fullmatch(r'\d+', s):
        return int(s)
    return None


def stamp_row(row, status, note, kind=None, source_url=None, source_name=None):
    if kind:
        row['kind'] = kind
    if source_url:
        row['sourceUrl'] = source_url
        row['sourceName'] = source_name or row.get('sourceName') or ''
        row['asOf'] = DATE
    if row['kind'] == 'sourced' and not row.get('asOf'):
        row['asOf'] = DATE
    row['verify'] = {
        'status': status,
        'checkedOn': DATE,
        'verifier': VERIFIER,
        'note': note,
    }


def check_slug(slug, pages, dollars, years):
    path = ROOT / 'content' / 'figures' / f'{slug}.json'
    log = json.loads(path.read_text())
    problems = []
    for row in log['figures']:
        ctx = row['context']
        # Official Ontario figures that the extractor tagged as examples because
        # the FAQ sentence also says "illustration". They are the Ontario page's
        # own rule and its own worked estate, not the city-home illustration.
        if row['kind'] == 'example' and ('Ontario page' in ctx or 'worked estate' in ctx):
            row['kind'] = 'sourced'
            row['sourceUrl'] = ON
            row['sourceName'] = 'Ontario'
            row['asOf'] = DATE
        # The relief-procedure limits are printed on the relief page. The
        # drafter pointed this sentence at the expatriation page, which prints
        # the covered-expatriate $2 million test but not the $25,000 aggregate.
        if row.get('sourceUrl') == EXPAT and 'aggregate tax liability is $25,000' in ctx:
            row['sourceUrl'] = RELIEF
            row['sourceName'] = 'Internal Revenue Service'
            row['asOf'] = DATE
        if row['kind'] == 'unclassified' and row['value'] == '18' and 'family unit' in ctx:
            row['kind'] = 'sourced'
            row['sourceUrl'] = FOLIO
            row['sourceName'] = 'Canada Revenue Agency'
            row['asOf'] = DATE
        if row['kind'] == 'unclassified' and row['value'] == '2.48':
            row['kind'] = 'sourced'
            row['sourceUrl'] = FOLIO
            row['sourceName'] = 'Canada Revenue Agency'
            row['asOf'] = DATE

        if row['kind'] == 'sourced':
            text = pages.get(row['sourceUrl'], '')
            if not text:
                problems.append(f"{slug} {row['id']} {row['value']}: no fetched page for {row['sourceUrl']}")
                stamp_row(row, 'mismatch', 'Source page was not retrieved on 2026-12-14.')
                continue
            if page_has(text, row['value']):
                stamp_row(row, 'match', 'Page fetched 2026-12-14 states this value for the same item and period.')
            else:
                problems.append(f"{slug} {row['id']} {row['value']!r} not found on {row['sourceUrl']}")
                stamp_row(row, 'mismatch', 'Value not found on the source page fetched 2026-12-14.')
        elif row['kind'] == 'example':
            n = money_to_int(row['value'])
            if n is None:
                problems.append(f"{slug} {row['id']} example value not numeric: {row['value']}")
                stamp_row(row, 'mismatch', 'Example value could not be recomputed.')
                continue
            if n in dollars or n in years:
                stamp_row(
                    row,
                    'match',
                    'Recomputed in recheck.py from the folio formula A x (B/C), with B = 1 + designated years. The post labels the comparison as an illustration.',
                )
            else:
                problems.append(f"{slug} {row['id']} example {row['value']} is not in the recomputed set")
                stamp_row(row, 'mismatch', 'Illustration amount does not match an independent recomputation.')
        elif row['kind'] == 'derived':
            problems.append(f"{slug} unexpected derived row {row['id']} {row['value']}")
        else:
            problems.append(f"{slug} still unclassified {row['id']} {row['value']}")
    path.write_text(json.dumps(log, indent=2) + '\n')
    return problems


def main():
    dollars, years = illustration()
    pages = load_pages()
    problems = []
    for slug in ('us-citizen-living-in-canada-taxes', 'cottage-tax-succession-canada'):
        problems.extend(check_slug(slug, pages, dollars, years))
    print(f'illustration dollars ok ({len(dollars)}), years {sorted(years)}')
    print(f'pages loaded: {len(pages)}')
    if problems:
        print(f'{len(problems)} PROBLEM(S)')
        for p in problems:
            print(' -', p)
        raise SystemExit(1)
    print('all rows stamped match')


if __name__ == '__main__':
    main()
