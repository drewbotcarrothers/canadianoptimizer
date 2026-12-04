#!/usr/bin/env python3
"""Independent recompute and source-needle check for the 2026-12-04 batch.

Reads page text saved today under pages/. Does not import the drafter's
rules28.py or bt_model.py. Recomputes derived figures from the weights, fees
and the balance-transfer schedule, and checks that every sourced needle is on
the page named for that same fund.

Usage: python3 recheck.py [--write]
"""
import json, re, sys
from decimal import Decimal as D, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
ROOT = HERE.parents[3]
TODAY = '2026-12-04'
VERIFIER = 'cloud checker 2026-12-04 (fresh, not the drafter)'
SLUGS = [
    'vgro-vs-xgro-canada',
    'best-all-in-one-etfs-canada',
    'balance-transfer-vs-consolidation-loan-canada',
]

def norm(s):
    s = s.replace('\xa0', ' ').replace('\u202f', ' ').replace('\u2019', "'").replace('\u2013', '-').replace('\u2014', '-')
    return re.sub(r'\s+', ' ', s)

def load(k):
    t = ''
    for ext in ('.txt', '.full.txt'):
        p = PAGES / f'{k}{ext}'
        if p.exists():
            t += '\n' + p.read_text(errors='ignore')
    if not t:
        raise SystemExit(f'missing page text for {k}')
    return norm(t)

PAGE = {}

def page(k):
    if k not in PAGE:
        PAGE[k] = load(k)
    return PAGE[k]

def q(x, nd):
    return D(x).quantize(D(1).scaleb(-nd), ROUND_HALF_UP)

def shown_decimal(value):
    s = value.rstrip(',').replace('$', '').replace('%', '').replace(',', '').strip()
    if not re.fullmatch(r'-?\d+(?:\.\d+)?', s):
        return None
    d = D(s)
    nd = -d.as_tuple().exponent
    return d, nd

# ---------- facts parsed from today's pages ----------
VG_NAME = {
    'US': 'Morningstar US Total Market Index ETF',
    'CA': 'FTSE Canada All Cap Index ETF',
    'DEV': 'FTSE Developed All Cap ex-North America Index ETF',
    'EM': 'FTSE Emerging Markets All Cap Index ETF',
    'CAB': 'Canadian Aggregate Bond Index ETF',
    'GXB': 'Global ex-U.S. Aggregate Bond Index ETF CAD- hedged',
    'USB': 'US Aggregate Bond Index ETF Cad Hedged',
}

def vg(k, name):
    m = re.search(re.escape(name) + r'\s+([\d.]+)%', page(k))
    if not m:
        raise SystemExit(f'{k} missing holding {name}')
    return D(m.group(1))

def ish(k, ticker):
    m = re.search(rf'(?<![A-Z]){ticker}\s+.+?CAD [\d,]+\.\d+\s+([\d.]+)\s', page(k))
    if not m:
        raise SystemExit(f'{k} missing holding {ticker}')
    return D(m.group(1))

def grab(k, rx):
    m = re.search(rx, page(k))
    if not m:
        raise SystemExit(f'{k} missing {rx}')
    return D(m.group(1).replace(',', ''))

F = {}
for k in ('veqt', 'vgro', 'vbal', 'vcns'):
    for code, name in VG_NAME.items():
        if k == 'veqt' and code in ('CAB', 'GXB', 'USB'):
            continue
        F[f'{k}.{code}'] = vg(k, name)
    F[k + '.MER'] = grab(k, r'Management Expense Ratio \(MER\)\s*([\d.]+)%')
    F[k + '.FEE'] = grab(k, r'Management Fee\s*([\d.]+)%')
for k in ('xeqt', 'xgro', 'xbal', 'xcns'):
    for tkr in ('ITOT', 'XIC', 'XEF', 'XEC', 'XBB', 'XSH', 'GOVT', 'USIG', 'XTOT'):
        if tkr == 'XTOT' and k != 'xeqt':
            continue
        if tkr in ('XBB', 'XSH', 'GOVT', 'USIG') and k == 'xeqt':
            continue
        if tkr in ('ITOT',) or True:
            try:
                F[f'{k}.{tkr}'] = ish(k, tkr)
            except SystemExit:
                if tkr in ('ITOT', 'XIC', 'XEF', 'XEC') or (k != 'xeqt' and tkr in ('XBB', 'XSH', 'GOVT', 'USIG')) or tkr == 'XTOT':
                    raise
    F[k + '.cashCAD'] = grab(k, r'CAD CASH\s+Cash and/or Derivatives\s+CAD [\d,]+\.\d+\s+([\d.]+)')
    F[k + '.cashUSD'] = grab(k, r'USD CASH\s+Cash and/or Derivatives\s+CAD [\d,]+\.\d+\s+([\d.]+)')
    F[k + '.MER'] = grab(k, r'Management Expense Ratio \(MER\)\s*([\d.]+)%')
    F[k + '.FEE'] = grab(k, r'Management Fee\s*([\d.]+)%')

def stocks(k):
    if k in ('veqt', 'vgro', 'vbal', 'vcns'):
        return F[k + '.US'] + F[k + '.CA'] + F[k + '.DEV'] + F[k + '.EM']
    parts = [F[k + '.ITOT'], F[k + '.XIC'], F[k + '.XEF'], F[k + '.XEC']]
    if k == 'xeqt':
        parts.append(F[k + '.XTOT'])
    return sum(parts, D(0))

def label_value(label):
    label = label.strip()
    m = re.fullmatch(r'(\w+)\.(\w+)/stocks\*100', label)
    if m:
        return F[f'{m.group(1)}.{m.group(2)}'] / stocks(m.group(1)) * 100
    m = re.fullmatch(r'(\w+) stocks sum', label)
    if m:
        return stocks(m.group(1))
    m = re.fullmatch(r'(\w+) CAD bonds XBB\+XSH', label)
    if m:
        k = m.group(1)
        return F[k + '.XBB'] + F[k + '.XSH']
    m = re.fullmatch(r'(\w+) foreign bonds GOVT\+USIG', label)
    if m:
        k = m.group(1)
        return F[k + '.GOVT'] + F[k + '.USIG']
    m = re.fullmatch(r'(\w+) bonds sum', label)
    if m:
        k = m.group(1)
        return F[k + '.XBB'] + F[k + '.XSH'] + F[k + '.GOVT'] + F[k + '.USIG']
    m = re.fullmatch(r'(\w+) cash', label)
    if m:
        k = m.group(1)
        return F[k + '.cashCAD'] + F[k + '.cashUSD']
    m = re.fullmatch(r'(\w+) foreign bonds', label)
    if m:
        k = m.group(1)
        return F[k + '.GXB'] + F[k + '.USB']
    m = re.fullmatch(r'(\w+)\.(\w+) \$ in 100k', label)
    if m:
        return F[f'{m.group(1)}.{m.group(2)}'] * 1000
    m = re.fullmatch(r'(\w+) MER \$ per 100k', label)
    if m:
        return F[m.group(1) + '.MER'] * 1000
    m = re.fullmatch(r'(\w+) FEE \$ per 100k', label)
    if m:
        return F[m.group(1) + '.FEE'] * 1000
    m = re.fullmatch(r'(\w+) MER \$100k', label)
    if m:
        return F[m.group(1) + '.MER'] * 1000
    m = re.fullmatch(r'(\w+) MER \$(25k|100k|250k)', label)
    if m:
        amt = {'25k': 25000, '100k': 100000, '250k': 250000}[m.group(2)]
        return F[m.group(1) + '.MER'] / 100 * amt
    m = re.fullmatch(r'(\w+) FEE \$(25k|100k|250k)', label)
    if m:
        amt = {'25k': 25000, '100k': 100000, '250k': 250000}[m.group(2)]
        return F[m.group(1) + '.FEE'] / 100 * amt
    m = re.fullmatch(r'MER gap (\w+)-(\w+)', label)
    if m:
        return F[m.group(1) + '.MER'] - F[m.group(2) + '.MER']
    m = re.fullmatch(r'MER gap \$100k (\w+)-(\w+)', label)
    if m:
        return (F[m.group(1) + '.MER'] - F[m.group(2) + '.MER']) * 1000
    m = re.fullmatch(r'MER gap \$(25k|100k|250k) (\w+)-(\w+)', label)
    if m:
        amt = {'25k': 25000, '100k': 100000, '250k': 250000}[m.group(1)]
        return (F[m.group(2) + '.MER'] - F[m.group(3) + '.MER']) / 100 * amt
    if label in BT:
        return BT[label]
    raise KeyError(label)

# ---------- balance-transfer schedule, monthly interest not rounded until the end ----------
def r2(x):
    return q(x, 2)

def card(bal, apr, pay, promo_months=0, promo_apr=D(0), fee_pct=D(0)):
    bal = D(bal)
    fee = r2(bal * fee_pct / 100)
    bal += fee
    interest = D(0)
    m = 0
    while bal > D('0.005') and m < 600:
        a = promo_apr if m < promo_months else apr
        i = bal * a / 100 / 12
        interest += i
        bal += i
        p = min(D(pay), bal)
        bal -= p
        m += 1
    return m, r2(interest), fee, r2(interest + fee)

def loan_payment(bal, apr, n):
    r = D(apr) / 100 / 12
    return r2(D(bal) * r / (1 - (1 + r) ** (-n)))

def loan_interest(bal, apr, n):
    pay = loan_payment(bal, apr, n)
    b = D(bal)
    r = D(apr) / 100 / 12
    interest = D(0)
    for i in range(n):
        intr = b * r
        interest += intr
        b = D(0) if i == n - 1 else b + intr - pay
    return pay, r2(interest)

B = D(8000)
def cst(pay, promo, fee, apr=D('22.99')):
    return card(B, apr, D(pay), promo, D(0), D(fee))

BT = {}
m, i, f, t = cst(400, 10, 3)
BT['BT 10m 3% @400: total cost'] = t
BT['BT 10m 3% months'] = D(m)
BT['BT 10m fee'] = f
m, i, f, t = cst(400, 12, 3)
BT['BT 12m 3% @400: total cost'] = t
BT['BT 12m months'] = D(m)
BT['BT 12m fee'] = f
m5, i5, f5, t5 = cst(400, 10, 5)
BT['BT 10m 5% total'] = t5
BT['BT 10m 5% months'] = D(m5)
BT['BT 10m 5% fee'] = f5
BT['5% vs 3% extra'] = t5 - cst(400, 10, 3)[3]
m4, i4, f4, t4 = cst(400, 4, 3)
BT['promo lost after 4: total'] = t4
BT['promo lost extra vs 10m'] = t4 - cst(400, 10, 3)[3]
BT['promo lost months'] = D(m4)
m3, i3, f3, t3 = cst(300, 10, 3)
BT['BT 10m @300 total'] = t3
BT['BT 10m @300 months'] = D(m3)
ms, istay, _, tstay = card(B, D('20.99'), D(400))
BT['stay @400 total'] = istay
BT['stay @400 months'] = D(ms)
ms3, is3, _, _ = card(B, D('20.99'), D(300))
BT['stay @300 total'] = is3
BT['stay @300 months'] = D(ms3)
for apr in ('12.99', '19.99'):
    pay, intr = loan_interest(B, D(apr), 24)
    BT[f'loan {apr} 24 payment'] = pay
    BT[f'loan {apr} 24 interest'] = intr
    BT[f'loan {apr} 24 months'] = D(24)
BT['loan 19.99/24 cheaper than stay'] = istay - loan_interest(B, D('19.99'), 24)[1]
fee3 = r2(B * 3 / 100)
BT['3% fee'] = fee3
BT['amount to clear incl 3% fee'] = B + fee3
for n in (6, 10, 12, 18):
    BT[f'clear in {n} months'] = (B + fee3) / n
for n in (10, 12):
    BT[f'months for payment {n}'] = D(n)

def matches(value, amount):
    parsed = shown_decimal(value)
    if parsed is None:
        return False
    want, nd = parsed
    return q(amount, nd) == want

def needle_ok(key, rx):
    if not rx:
        return False
    return re.search(rx, page(key), re.I) is not None

def check_row(f):
    kind = f['kind']
    if kind == 'sourced':
        key = f.get('needleSource') or ''
        rx = f.get('needle') or ''
        if not key or not needle_ok(key, rx):
            return False, f'sourced needle missed on {key or "?"} / {rx[:80]}'
        return True, f'cited {key} page states this value (needle matched)'
    if kind == 'derived':
        formula = f.get('formula') or ''
        if formula.startswith('same value stated'):
            pairs = []
            if f.get('needleSource') and f.get('needle'):
                pairs.append((f['needleSource'], f['needle']))
            pairs += list(f.get('combo') or [])
            if not pairs:
                return False, 'combo row has no pages'
            bad = [k for k, rx in pairs if not needle_ok(k, rx)]
            if bad:
                return False, 'combo needle missed on ' + ','.join(bad)
            return True, 'each cited page states this figure for the claim (' + ','.join(k for k, _ in pairs) + ')'
        if formula.startswith('recomputed from page numbers:'):
            labels = [x.strip() for x in formula.split(':', 1)[1].split(';')]
            ok = []
            missing = []
            for lab in labels:
                try:
                    amt = label_value(lab)
                except KeyError:
                    missing.append(lab)
                    continue
                if matches(f['value'], amt):
                    ok.append(lab)
            if ok:
                return True, 'recomputed today from page figures: ' + ok[0]
            return False, 'recompute failed ' + (','.join(missing) or 'no label matched ' + f['value'])
        return False, 'derived row has no formula'
    if kind == 'example':
        note = (f.get('note') or '') + ' ' + ((f.get('verify') or {}).get('note') or '')
        ctx = f.get('context') or ''
        labelled = bool(re.search(r'example|illustrat|our own|not offers|declared', note + ' ' + ctx, re.I))
        if 'review date' in note or re.search(r'read November 30, 2026|reviewed November 30, 2026', ctx):
            labelled = True
        if not labelled:
            return False, 'example row is not labelled as an example in the note or sentence'
        return True, 'labelled example or review date, not a published product figure'
    return False, 'unclassified'

def main():
    write = '--write' in sys.argv
    if '--facts' in sys.argv:
        for k in sorted(F):
            print(k, F[k])
        return
    problems = []
    for slug in SLUGS:
        fp = ROOT / 'content/figures' / f'{slug}.json'
        d = json.loads(fp.read_text())
        counts = {'sourced': 0, 'derived': 0, 'example': 0}
        matched = {'sourced': 0, 'derived': 0, 'example': 0}
        for f in d['figures']:
            counts[f['kind']] = counts.get(f['kind'], 0) + 1
            ok, note = check_row(f)
            if ok:
                matched[f['kind']] = matched.get(f['kind'], 0) + 1
            else:
                problems.append((slug, f['id'], f['value'], note, f['context'][:100]))
            if write:
                f['verify'] = {
                    'status': 'match' if ok else 'mismatch',
                    'checkedOn': TODAY,
                    'verifier': VERIFIER,
                    'note': note,
                }
                f['asOf'] = TODAY
        print(slug, counts, 'match', matched)
        if write:
            fp.write_text(json.dumps(d, indent=2) + '\n')
    print('PROBLEMS', len(problems))
    for row in problems:
        print(' | '.join(row))
    sys.exit(1 if problems else 0)

if __name__ == '__main__':
    main()
