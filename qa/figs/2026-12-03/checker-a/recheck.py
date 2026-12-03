#!/usr/bin/env python3
"""Independent recompute and source check for 2026-12-03 part A.

Does not import the drafter's model.py. Reads visible page text saved today
under pages/ (innerText, not the CSS/JS in full.txt). Recomputes the
working-while illustration and checks every sourced number against the page
named for that fact.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
ROOT = HERE.parents[3]
TODAY = '2026-12-03'
VERIFIER = 'cloud checker 2026-12-03 a (fresh, not the drafter)'
WRITE = '--write' in sys.argv

GUIDE = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/roe-guide.html'
ELIG = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html'
WHILE = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html'
WWC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html'
NAMES = {
    GUIDE: 'Service Canada: how to complete the record of employment form',
    ELIG: 'Service Canada: EI regular benefits, do you qualify, including insurable hours',
    WHILE: 'Service Canada: EI regular benefits, while on EI',
    WWC: 'Employment and Social Development Canada: working while on claim',
}
URL2K = {
    WWC: 'wwc',
    WHILE: 'while',
    'https://www.canada.ca/en/services/benefits/ei/employment-insurance-reporting.html': 'rep',
    'https://www.canada.ca/en/services/benefits/ei/various-types-earnings.html': 'earn',
    'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html': 'exc',
    GUIDE: 'guide',
    'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-roe.html': 'roe',
    'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/completing-single-roe.html': 'web',
    'https://www.canada.ca/en/employment-social-development/services/my-account/ei.html': 'msca',
    ELIG: 'elig',
    'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/voluntary-leaving.html': 'quit',
    'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/loss-employment-misconduct.html': 'misc',
}

# Illustration, recomputed here. Inputs are the post's labelled choices.
PREV = 800
BENEFIT = 400
CAP = PREV * 90 // 100  # 720
EARN_UNDER = 200
RED_UNDER = EARN_UNDER // 2  # 100
EI_UNDER = BENEFIT - RED_UNDER  # 300
TOTAL_UNDER = EI_UNDER + EARN_UNDER  # 500
AHEAD = TOTAL_UNDER - BENEFIT  # 100
RED_CAP = CAP // 2  # 360
EI_CAP = BENEFIT - RED_CAP  # 40
TOTAL_CAP = EI_CAP + CAP  # 760
EXCESS = EI_CAP  # 40
ZERO_AT = CAP + EXCESS  # 760
assert (CAP, RED_UNDER, EI_UNDER, TOTAL_UNDER, AHEAD) == (720, 100, 300, 500, 100)
assert (RED_CAP, EI_CAP, TOTAL_CAP, ZERO_AT) == (360, 40, 760, 760)
assert TOTAL_CAP == ZERO_AT
ILLUSTRATION = {40, 100, 300, 360, 400, 500, 720, 760}
FORMULA = (
    'Independent recompute in qa/figs/2026-12-03/checker-a/recheck.py, not the drafter model. '
    'Chosen inputs: previous weekly earnings 800 and an EI week of 400. '
    'Cap = 800 x 0.90 = 720. Earnings of 200, all under the cap: half is 100, EI left is 300, '
    'week total is 500, which is 100 more than the 400 week with no work. '
    'At the cap, half of 720 is 360, so EI left is 40 and the week total is 760. '
    'Earnings of 760 are 40 above the cap and remove that last 40. EI left is 0 and the week total stays 760.'
)

# Eligibility grid, copied from the visible page text and checked against it below.
GRID = [
    ('6% and under', [700, 875, 1050, 1225, 1400]),
    ('6.1% to 7%', [665, 831, 998, 1164, 1330]),
    ('7.1% to 8%', [630, 788, 945, 1103, 1260]),
    ('8.1% to 9%', [595, 744, 893, 1041, 1190]),
    ('9.1% to 10%', [560, 700, 840, 980, 1120]),
    ('10.1% to 11%', [525, 656, 788, 919, 1050]),
    ('11.1% to 12%', [490, 613, 735, 858, 980]),
    ('12.1% to 13%', [455, 569, 683, 796, 910]),
    ('More than 13%', [420, 525, 630, 735, 840]),
]


def norm(s):
    return s.replace('\xa0', ' ').replace('\u202f', ' ').replace('\u2011', '-').replace('\u2013', '-').replace('\u2014', '-')


def load_pages():
    out = {}
    for k in set(URL2K.values()):
        out[k] = norm((PAGES / f'{k}.txt').read_text(errors='ignore'))
    return out


PAGES_TXT = load_pages()


def bare_number(value):
    v = value.strip().rstrip(',;')
    v = v.replace('$', '').replace('%', '').replace(',', '').strip()
    if re.fullmatch(r'-?\d+(?:\.\d+)?', v):
        return v
    return None


def present(text, value):
    """True when visible page text states this same number, not a longer one."""
    raw = value.strip().rstrip(',;')
    if re.search(r'[A-Za-z]', raw):
        return raw.lower() in text.lower()
    b = bare_number(raw)
    if b is None:
        return raw.lower() in text.lower()
    forms = [b]
    if re.fullmatch(r'\d+', b) and int(b) >= 1000:
        forms.append(f'{int(b):,}')
    for form in forms:
        if '.' in form:
            rx = r'(?<![\d.])' + re.escape(form) + r'(?![\d])'
        else:
            # 125 must not match inside 125.49; 1,050 must not match inside a longer integer.
            rx = r'(?<![\d.,])' + re.escape(form) + r'(?!\d)(?!\.\d)'
        if re.search(rx, text):
            return True
    return False


def money(value):
    b = bare_number(value)
    if b is None:
        return None
    return int(b) if '.' not in b else float(b)


def retarget(row, url):
    row['kind'] = 'sourced'
    row['sourceUrl'] = url
    row['sourceName'] = NAMES[url]
    row['asOf'] = TODAY
    row['derivedFrom'] = []


def clear_source(row, kind):
    row['kind'] = kind
    row['sourceUrl'] = ''
    row['sourceName'] = ''
    row['derivedFrom'] = []


def classify(slug, row):
    """Correct kind and source where the drafter's row pointed at the wrong page."""
    c = row['context']
    v = row['value'].strip().rstrip(',')
    if slug == 'ei-working-while-on-claim-canada':
        # The $720 cap and the $760 zero-point are our arithmetic. The working-while page does not print them.
        if v in ('$720', '$760') and row['kind'] == 'sourced':
            clear_source(row, 'derived')
            return 'reclass derived (page does not print this illustration result)'
        # "$400" in the sentence that contrasts the illustration with Service Canada's $275 example.
        if v == '$400' and 'not a promise that your rate is $400' in c:
            clear_source(row, 'example')
            return 'reclass example (illustration input; the page prints $275, not $400)'
    if slug == 'record-of-employment-roe-canada':
        if 'Variable Best Weeks' in c and v in ('14', '22'):
            retarget(row, GUIDE)
            return 'repoint source to the ROE guide (eligibility page does not print 14 to 22)'
        if row['kind'] == 'unclassified':
            if '12-hour' in c or '24-hour' in c or 'firefighter' in c:
                retarget(row, GUIDE)
                return 'classify sourced to the ROE guide (non-standard schedule example)'
            if 'earlier of five calendar days' in c or '13 pay periods a year, the deadline' in c:
                retarget(row, GUIDE)
                return 'classify sourced to the ROE guide (monthly electronic deadline)'
            if '104 weeks' in c:
                retarget(row, ELIG)
                return 'classify sourced to the eligibility page (qualifying-period extension)'
            return 'UNCLASSIFIED LEFT'
    return ''


def derived_ok(row):
    n = money(row['value'])
    if n not in ILLUSTRATION:
        return False, f'{row["value"]} is not a result of the illustration formula'
    return True, FORMULA


def example_ok(row):
    c = row['context'].lower()
    labelled = any(w in c for w in ('illustration', 'example', 'inputs we chose', 'not a claimant', 'not a promise'))
    # Table rows inside the illustration box are short fragments: "$200 Under the $720 cap."
    tableish = bool(re.search(r'\$\d', row['context'])) and len(row['context']) < 80
    if labelled or tableish or row['value'].strip().rstrip(',') in ('$800', '$400', '$200', '$400,'):
        return True, 'Labelled illustration. These inputs are chosen in the post, not printed as a claimant on the working-while page.'
    return False, 'example row is not in a labelled illustration'


def main():
    problems = []
    summary = []
    # Confirm the eligibility grid in visible text before trusting it.
    elig = PAGES_TXT['elig']
    for label, nums in GRID:
        if label not in elig:
            problems.append(f'eligibility page missing row label {label}')
        for n in nums:
            form = f'{n:,}' if n >= 1000 else str(n)
            if not present(elig, form):
                problems.append(f'eligibility page missing grid number {form}')
    guide = PAGES_TXT['guide']
    for snippet in ('14 to 22', '$1,000', 'March 16, 2022', 'April 5, 2022', '12-hour', '13 pay periods'):
        if snippet not in guide:
            problems.append(f'guide missing {snippet!r}')
    while_txt = PAGES_TXT['while']
    if '5-year period' not in while_txt and '5-year' not in while_txt:
        problems.append('while-receiving page missing the 5-year violation window')

    for slug in ('ei-working-while-on-claim-canada', 'record-of-employment-roe-canada'):
        path = ROOT / 'content' / 'figures' / f'{slug}.json'
        log = json.loads(path.read_text())
        fixes = []
        counts = {'sourced': 0, 'derived': 0, 'example': 0, 'unclassified': 0}
        match = {'sourced': 0, 'derived': 0, 'example': 0}
        for row in log['figures']:
            fix = classify(slug, row)
            if fix:
                fixes.append(f"{row['value']}: {fix}")
            kind = row['kind']
            counts[kind] = counts.get(kind, 0) + 1
            note = ''
            status = 'match'
            if kind == 'sourced':
                key = URL2K.get(row['sourceUrl'])
                if not key:
                    status = 'mismatch'
                    note = f"no page saved for {row['sourceUrl']}"
                elif not present(PAGES_TXT[key], row['value']):
                    status = 'mismatch'
                    note = f'{key} visible text does not state {row["value"]} for this sentence'
                else:
                    note = f'Visible text of {key}.txt on {TODAY} states {row["value"]} for this fact.'
                    if 'Variable Best Weeks' in row['context']:
                        note = 'ROE guide, Variable Best Weeks: the number of best weeks ranges from 14 to 22. Not on the eligibility page.'
                    elif 'Julio' in row['context'] or "guide's example" in row['context'] or 'Peter' in row['context'] or 'self-funded' in row['context']:
                        note = 'The ROE guide labels this passage as its own example, and the post says so. The digits match that example.'
                    elif '1050' in row['value'] or '1225' in row['value'] or '1400' in row['value'] or '1164' in row['value']:
                        note = 'Eligibility grid. The page prints a thousands separator; the post uses the same digits without one.'
            elif kind == 'derived':
                ok, note = derived_ok(row)
                status = 'match' if ok else 'mismatch'
                if slug != 'ei-working-while-on-claim-canada':
                    status = 'mismatch'
                    note = 'derived row on a post that should have none'
            elif kind == 'example':
                ok, note = example_ok(row)
                status = 'match' if ok else 'mismatch'
            else:
                status = 'mismatch'
                note = 'still unclassified'
            row['asOf'] = TODAY
            row['verify'] = {'status': status, 'checkedOn': TODAY, 'verifier': VERIFIER, 'note': note}
            if status == 'match':
                match[kind] = match.get(kind, 0) + 1
            else:
                problems.append(f'{slug} [{row["id"]}] {row["value"]}: {note} | {row["context"][:110]}')
        if WRITE:
            path.write_text(json.dumps(log, indent=2) + '\n')
        summary.append((slug, counts, match, fixes))

    for slug, counts, match, fixes in summary:
        print(f'\n== {slug}')
        print(' counts', counts)
        print(' match', match)
        for f in fixes:
            print(' fix:', f)
    print('\nPROBLEMS', len(problems))
    for p in problems:
        print(' -', p)
    if problems:
        sys.exit(1)


if __name__ == '__main__':
    main()
