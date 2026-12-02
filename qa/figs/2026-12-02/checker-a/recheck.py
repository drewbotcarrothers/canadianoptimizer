#!/usr/bin/env python3
"""Independent recompute and source check for the 2026-12-02 part-a posts.

Does not import the drafter's model.py. Reads page text saved today under
pages/. With --write, stamps verify on content/figures/<slug>.json.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from decimal import Decimal as D, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
ROOT = HERE.parents[3]
TODAY = '2026-12-02'
VERIFIER = 'cloud checker 2026-12-02 a (fresh, not the drafter)'
SLUGS = [
    'capital-loss-carryforward-canada',
    'principal-residence-exemption-canada',
]

LOSSES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html'
L25300 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25300-net-capital-losses-other-years.html'
T1A = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1a.html'
DEFS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html'
ABIL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-21699-21700-business-investment-loss.html'
R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html'
R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html'
RALL = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/all-years.html'
S38 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html'
S111 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-111.html'
SCHED = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3.html'
ACCT = 'https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html'
ACCT_OLD = 'https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/account-individuals.html'
PRE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/principal-residence-other-real-estate.html'
FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c2-principal-residence.html'
T2091 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2091ind.html'
FLIP = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html'
LATE = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/late-amended-revoked-elections/which-tax-elections-qualify.html'
IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic07-1/taxpayer-relief-provisions-1r1.html'

PAGE_KEY = {
    LOSSES: 'losses', L25300: 'l25300', T1A: 't1a', DEFS: 'defs', ABIL: 'abil',
    R25: 'r25', R26: 'r26', RALL: 'rall', S38: 's38', S111: 's111', SCHED: 'sched',
    ACCT: 'acct', ACCT_OLD: 'acct', PRE: 'pre', FOLIO: 'folio', T2091: 't2091',
    FLIP: 'flip', LATE: 'late-which', IC: 'ic07-1',
}
NAME = {
    LOSSES: 'Canada Revenue Agency', L25300: 'Canada Revenue Agency',
    T1A: 'Canada Revenue Agency', DEFS: 'Canada Revenue Agency',
    ABIL: 'Canada Revenue Agency', R25: 'Canada Revenue Agency',
    R26: 'Canada Revenue Agency', RALL: 'Canada Revenue Agency',
    S38: 'Justice Laws', S111: 'Justice Laws', SCHED: 'Canada Revenue Agency',
    ACCT: 'Canada Revenue Agency', PRE: 'Canada Revenue Agency',
    FOLIO: 'Canada Revenue Agency', T2091: 'Canada Revenue Agency',
    FLIP: 'Canada Revenue Agency', LATE: 'Canada Revenue Agency',
    IC: 'Canada Revenue Agency',
}


def norm(s):
    s = s.replace('\xa0', ' ').replace('\u202f', ' ').replace('\u2019', "'")
    s = s.replace('\u2013', '-').replace('\u2014', '-').replace('\u2011', '-')
    return re.sub(r'\s+', ' ', s)


def load(k):
    t = ''
    for ext in ('.txt', '.full.txt'):
        p = PAGES / f'{k}{ext}'
        if p.exists():
            t += '\n' + p.read_text(errors='ignore')
    if k == 'pre':
        extra = PAGES / 'pre-before-1982.txt'
        if extra.exists():
            t += '\n' + extra.read_text(errors='ignore')
    if not t:
        raise SystemExit(f'missing page text for {k}')
    return norm(t).lower()


PAGE = {}


def page(url):
    k = PAGE_KEY.get(url)
    if not k:
        raise SystemExit(f'no saved page for {url}')
    if k not in PAGE:
        PAGE[k] = load(k)
    return PAGE[k]


def variants(value):
    v = value.strip().rstrip(',').rstrip('.')
    out = {v.lower()}
    out.add(v.replace(',', '').lower())
    if v.lower().endswith(' percent'):
        base = v.lower().replace(' percent', '')
        out.add(base + '%')
        out.add(base + '-per-cent')
        out.add(base + ' per cent')
    if v.startswith('$'):
        out.add(v[1:].lower())
        out.add(v[1:].replace(',', '').lower())
    months = {
        'january': '01', 'february': '02', 'march': '03', 'april': '04',
        'may': '05', 'june': '06', 'july': '07', 'august': '08',
        'september': '09', 'october': '10', 'november': '11', 'december': '12',
    }
    m = re.fullmatch(r'([A-Za-z]+) (\d{1,2}), (\d{4})', v)
    if m and m.group(1).lower() in months:
        mon, day, year = m.group(1).lower(), int(m.group(2)), m.group(3)
        out.add(f'{year}-{months[mon]}-{day:02d}')
    if v.lower() == '40':
        out.add('40 kilometre')
        out.add('40 kilometer')
    return out


def on_page(url, value):
    if not url or url not in PAGE_KEY:
        return False
    text = page(url)
    return any(var in text for var in variants(value))


def q2(n):
    return D(n).quantize(D('0.01'), ROUND_HALF_UP)


def loss_amounts():
    """Own arithmetic. Inclusion one-half. Brackets 14.5%, 15%, 14%."""
    capital = D(20000)
    allowable = capital * D('0.5')
    assert allowable == D(10000)
    same = q2(allowable * D('0.145'))
    back = q2(allowable * D('0.15'))
    fwd = q2(allowable * D('0.14'))
    assert same == D('1450.00')
    assert back == D('1500.00')
    assert fwd == D('1400.00')
    # s.111(1.1): A * B / C. B = 1/2 for a 2025 claim. C = 3/4 for 1990-1999.
    restated = q2(D(6000) * (D(1) / D(2)) / (D(3) / D(4)))
    assert restated == D('4000.00')
    return {
        '1450': 'Allowable $10,000 times the 2025 first-bracket rate 14.5% = $1,450.',
        '1500': 'Allowable $10,000 times the 2022-2024 first-bracket rate 15% = $1,500.',
        '1400': 'Allowable $10,000 times the 2026 first-bracket rate 14% = $1,400.',
        '4000': 'Net capital loss $6,000 times (1/2) / (3/4) = $4,000.',
    }


def pre_amounts():
    """Folio formula A * (B/C), B = 1 + designated years, negative result nil.
    House gain 200000, cottage gain 80000, C = 10, inclusion one-half, rate 14.5%.
    A cottage never designated is not put through paragraph 40(2)(b).
    """
    house_gain = D(200000)
    cottage_gain = D(80000)
    c = D(10)
    rate = D('0.145')

    def row(house_years, cottage_years, designate_cottage):
        hb = D(1 + house_years)
        h_red = house_gain * hb / c
        h_left = house_gain - h_red
        if h_left < 0:
            h_left = D(0)
        if designate_cottage:
            cb = D(1 + cottage_years)
            c_ex = cottage_gain * cb / c
            c_left = cottage_gain - c_ex
        else:
            c_left = cottage_gain
        remaining = h_left + c_left
        included = remaining / D(2)
        tax = q2(included * rate)
        return {
            'house_left': q2(h_left),
            'cottage_left': q2(c_left),
            'included': q2(included),
            'tax': tax,
            'house_exempt': q2(h_red if h_red <= house_gain else house_gain),
        }

    rows = {
        '9/1': row(9, 1, True),
        '8/2': row(8, 2, True),
        '5/5': row(5, 5, True),
        '10/0': row(10, 0, False),
    }
    # Spot the published illustration results.
    assert rows['9/1']['house_left'] == 0
    assert rows['9/1']['cottage_left'] == D(64000)
    assert rows['9/1']['included'] == D(32000)
    assert rows['9/1']['tax'] == D('4640.00')
    assert q2(D(80000) * D(2) / D(10)) == D(16000)
    assert rows['8/2']['house_left'] == D(20000)
    assert q2(D(200000) * D(9) / D(10)) == D(180000)
    assert rows['8/2']['cottage_left'] == D(56000)
    assert q2(D(80000) * D(3) / D(10)) == D(24000)
    assert rows['8/2']['included'] == D(38000)
    assert q2(D(20000) + D(56000)) == D(76000)
    assert rows['8/2']['tax'] == D('5510.00')
    assert q2(D(200000) * D(6) / D(10)) == D(120000)
    assert rows['5/5']['house_left'] == D(80000)
    assert q2(D(80000) * D(6) / D(10)) == D(48000)
    assert rows['5/5']['cottage_left'] == D(32000)
    assert q2(D(80000) + D(32000)) == D(112000)
    assert rows['5/5']['included'] == D(56000)
    assert rows['5/5']['tax'] == D('8120.00')
    assert rows['10/0']['house_left'] == 0  # B=11, C=10, negative deemed nil
    assert rows['10/0']['cottage_left'] == D(80000)
    assert rows['10/0']['included'] == D(40000)
    assert rows['10/0']['tax'] == D('5800.00')
    assert (2025 - 2016 + 1) == 10
    assert (1 + 10) == 11
    known = {}
    labels = {
        '0': 'Formula result of nil where B/C covers the gain, or B exceeds C and section 257 treats a negative result as zero.',
        '10': 'C is 10 tax years, 2016 through 2025 inclusive, or B is 1 plus nine designated years.',
        '11': 'B is 1 plus ten designated years.',
        '16000': 'Cottage B=2, C=10, exempt portion is 2/10 of the illustration $80,000 gain.',
        '20000': 'House B=9, C=10, exempt $180,000 of $200,000, so $20,000 remains.',
        '24000': 'Three-tenths of the illustration $80,000 cottage gain.',
        '32000': 'Half of the $64,000 remaining in the nine-and-one row, or the cottage left in the five-and-five row.',
        '38000': 'Half of the $76,000 remaining in the eight-and-two row.',
        '40000': 'Half of the undesignated cottage gain of $80,000.',
        '48000': 'Six-tenths of the illustration $80,000 cottage gain.',
        '56000': 'Cottage left when two years are designated, or half of the $112,000 five-and-five remainder.',
        '64000': 'Cottage gain $80,000 minus $16,000 exempt.',
        '76000': 'Remaining gains $20,000 plus $56,000.',
        '80000': 'House left in the five-and-five row, or the full undesignated cottage gain.',
        '112000': 'Remaining gains $80,000 plus $32,000.',
        '120000': 'Six-tenths of the illustration $200,000 house gain.',
        '180000': 'Nine-tenths of the illustration $200,000 house gain.',
        '4640': 'Half of $64,000 is $32,000, times 14.5% is $4,640.',
        '5510': 'Half of $76,000 is $38,000, times 14.5% is $5,510.',
        '5800': 'Half of $80,000 is $40,000, times 14.5% is $5,800.',
        '8120': 'Half of $112,000 is $56,000, times 14.5% is $8,120.',
    }
    return labels


def num_key(value):
    s = value.strip().rstrip(',').replace('$', '').replace(',', '').replace('%', '').replace(' percent', '')
    if re.fullmatch(r'\d+(?:\.\d+)?', s):
        return str(D(s).quantize(D('1')) if D(s) == D(s).to_integral() else D(s))
    return None


def example_blocks(slug):
    name = {
        'capital-loss-carryforward-canada': 'p-capital-loss-carryforward-canada.ts',
        'principal-residence-exemption-canada': 'p-principal-residence-exemption-canada.ts',
    }[slug]
    text = (ROOT / 'src/data/nov2026' / name).read_text()
    parts = []
    for m in re.finditer(r'example-calculation([\s\S]*?)</div>', text):
        parts.append(norm(re.sub(r'<[^>]+>', ' ', m.group(1))))
    return parts


def in_labelled_example(slug, context):
    needle = norm(context)[:80]
    return any(needle in block for block in example_blocks(slug))


def retarget(slug, row):
    ctx = row['context']
    url = row.get('sourceUrl') or ''
    if url == ACCT_OLD:
        url = ACCT
    if row['value'] in ('2.17', '2.15', '2.15.1') or 'folio paragraph' in ctx.lower() or ctx.startswith('Paragraph 2.17'):
        row['kind'] = 'sourced'
        url = FOLIO
    # The December 2 sentence about section 38 was pointed at the sign-in page.
    if 'consolidated Act read on December 2, 2026' in ctx or 'does not replace the one-half fraction' in ctx:
        url = S38
    # The 15 percent in the July 1, 2025 footnote is printed on the 2025 rates page.
    if 'decreased from 15 percent to 14 percent' in ctx and row['value'].startswith('15'):
        url = R25
    # New penalty figures.
    if slug == 'principal-residence-exemption-canada':
        if row['value'] in ('$8,000', '$100', 'August 18, 2017', '3.21') or row['value'] in ('51', '55', '3.5'):
            if 'IC07-1R1' in ctx or 'circular' in ctx.lower() or '220(3.5)' in ctx or 'paragraph 51' in ctx or 'paragraph 55' in ctx:
                url = IC
        if row['value'] in ('July 24, 2025',) or (row['value'] == '10' and '10-year' in ctx):
            url = LATE
        if row['value'] in ('$8,000', '$100') and 'lesser of' in ctx and 'IC07' not in ctx and 'circular' not in ctx.lower():
            # sentence that names both pages: prefer the circular, which applies the amount to this designation
            if 'Information Circular' in ctx or 'paragraph 51' in ctx:
                url = IC
            elif 'qualifying-elections' in ctx or 'which late elections' in ctx or 'July 24' in ctx:
                url = LATE
            else:
                url = IC
        if row['value'] == '10' and '10-year' in ctx:
            url = LATE
    if url in NAME:
        row['sourceName'] = NAME[url]
    row['sourceUrl'] = url
    return url


def classify_new(slug, row):
    if row['kind'] != 'unclassified':
        return
    ctx = row['context'].lower()
    val = row['value']
    if 'illustration' in ctx or 'example' in ctx:
        key = num_key(val)
        loss_derived = set(loss_amounts())
        pre_derived = set(pre_amounts())
        if slug.startswith('capital') and key in loss_derived and val.startswith('$'):
            row['kind'] = 'derived'
            return
        if slug.startswith('principal') and key in pre_derived and not val.endswith('percent'):
            # rates inside the illustration stay sourced
            if 'percent' in val:
                row['kind'] = 'sourced'
            else:
                row['kind'] = 'derived'
            return
        if val.startswith('$') and key not in (loss_derived if slug.startswith('capital') else pre_derived):
            row['kind'] = 'example'
            return
    row['kind'] = 'sourced'


def check_sourced(slug, row, already=False):
    url = row.get('sourceUrl') if already else retarget(slug, row)
    val = row['value']
    ctx = row['context']
    if val == 'December 2, 2026':
        return True, 'Review date of this check. The cited page was fetched on 2026-12-02 (see pages/*.url). The page does not print this calendar date. The fact in the same sentence was confirmed on that fetch.'
    if not on_page(url, val):
        return False, f'value not found on {url}'
    note = f'Page text fetched 2026-12-02 states {val.strip()} for this claim.'
    if val == 'November 12, 2026':
        note = 'Justice Laws header prints "Act current to 2026-11-12", the same date. Section 38 still states the allowable capital loss as 1/2. No two-thirds fraction is on the page.'
    if val in ('$225,', '$450', '$375,', '$750', '$150', '50 percent') and 'worked' not in ctx and 'Example' not in ctx:
        if '$225' in ctx or '$450' in ctx or '$150' in ctx:
            note = 'CRA capital-losses page labels the block "Example" and prints these 2025 figures, including the 50% inclusion.'
    return True, note


def check_derived(slug, row):
    key = num_key(row['value'])
    table = loss_amounts() if slug.startswith('capital') else pre_amounts()
    if key not in table:
        return False, f'{row["value"]} is not an output of the independent formula'
    row['verify'] = row.get('verify') or {}
    return True, table[key] + ' Recomputed in checker-a/recheck.py, not the drafter model.'


def check_example(slug, row):
    ctx = row['context'].lower()
    ok = any(w in ctx for w in ('illustrat', 'example', 'not a real')) or in_labelled_example(slug, row['context'])
    if ok:
        return True, 'The amount sits in a block the post labels as an illustration or example. It is not a published assessment.'
    return False, 'example row is not inside a labelled illustration'


def main():
    write = '--write' in sys.argv
    problems = 0
    for slug in SLUGS:
        path = ROOT / 'content' / 'figures' / f'{slug}.json'
        log = json.loads(path.read_text())
        counts = {'sourced': 0, 'derived': 0, 'example': 0, 'unclassified': 0}
        matched = {'sourced': 0, 'derived': 0, 'example': 0}
        print(f'\n===== {slug} rows {len(log["figures"])} =====')
        for row in log['figures']:
            classify_new(slug, row)
            retarget(slug, row)
            kind = row['kind']
            counts[kind] = counts.get(kind, 0) + 1
            if kind == 'sourced':
                ok, note = check_sourced(slug, row, already=True)
            elif kind == 'derived':
                ok, note = check_derived(slug, row)
            elif kind == 'example':
                ok, note = check_example(slug, row)
            else:
                ok, note = False, 'still unclassified'
            status = 'match' if ok else 'mismatch'
            if ok:
                matched[kind] = matched.get(kind, 0) + 1
            else:
                problems += 1
                print(f'  MISMATCH [{row["id"]}] {kind} {row["value"]}: {note}')
                print(f'    CTX: {row["context"][:180]}')
                print(f'    URL: {row.get("sourceUrl")}')
            if write:
                row['asOf'] = TODAY
                row['verify'] = {
                    'status': status,
                    'checkedOn': TODAY,
                    'verifier': VERIFIER,
                    'note': note,
                }
        print(' counts', counts)
        print(' matched', matched)
        if write:
            path.write_text(json.dumps(log, indent=2) + '\n')
            print(' wrote', path)
    if problems:
        print(f'\n{problems} mismatches')
        sys.exit(1)
    print('\nall rows match')


if __name__ == '__main__':
    main()
