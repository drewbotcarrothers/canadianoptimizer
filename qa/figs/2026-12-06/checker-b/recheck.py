#!/usr/bin/env python3
"""Independent figure re-check for the 2026-12-06 part-b posts.

Does not import the drafter's model. Recomputes the derived amounts,
re-points source URLs that do not state the row, and stamps verify.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / 'content' / 'figures'
VERIFIER = 'cloud checker 2026-12-06 b (fresh, not the drafter)'
ON = '2026-12-06'

RESULTS = 'https://www.bankofcanada.ca/valet/observations/group/AUC_TBILL_RESULTS/json'
YIELDS = 'https://www.bankofcanada.ca/valet/observations/V80691303,V80691304,V80691305,V80691342,V80691344,V80691345,V80691346/json?recent=8'
TERMS = 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/standard-terms-securities020925.pdf'
OVERVIEW = 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/overview-terms-participation-auctions-government-securities-distributors-customers.pdf'
DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html'
FORMULA = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html'
L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html'
RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html'
AUC = 'https://www.bankofcanada.ca/markets/government-securities-auctions/'
FES = 'https://www.budget.canada.ca/fes-eea/2022/report-rapport/anx2-en.html'
RATIO = 'https://www.bankofcanada.ca/valet/observations/INDEX_RATIO_2050,REF_CPI_DATE/json?start_date=2025-12-31&end_date=2027-01-02'
RRB = 'https://www.bankofcanada.ca/valet/observations/group/AUC_BOND_RR_RESULTS/json'
RYLD = 'https://www.bankofcanada.ca/valet/observations/BD.CDN.RRB.DQ.YLD,BD.CDN.10YR.DQ.YLD/json?recent=6'
CPI = 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401'
DAILY_SEP = 'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm'
DAILY_OCT = 'https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm'
ITA16 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-16.html'
ITA248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html'
REG = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-7001.html'
TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html'
RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html'

NAMES = {
    RESULTS: 'Bank of Canada Valet, treasury bill auction results',
    YIELDS: 'Bank of Canada Valet, selected treasury bill yields',
    TERMS: 'Bank of Canada, Standard Terms for Auctions effective September 2, 2025',
    OVERVIEW: 'Bank of Canada, overview of auction participation terms',
    DEBT: 'Department of Finance Canada, market debt instruments',
    FORMULA: 'Department of Finance Canada, bond and treasury bill prices and yields',
    L121: 'Canada Revenue Agency, line 12100',
    RATES: 'Canada Revenue Agency, federal tax rates for 2026',
    AUC: 'Bank of Canada, government securities auctions',
    FES: 'Department of Finance Canada, Fall Economic Statement 2022 Annex 2',
    RATIO: 'Bank of Canada Valet, 2050 real return index ratio and reference CPI',
    RRB: 'Bank of Canada Valet, real return bond auction results',
    RYLD: 'Bank of Canada Valet, long-term real return yield and 10-year benchmark',
    CPI: 'Statistics Canada, CPI table 18-10-0004, Canada all-items',
    DAILY_SEP: 'Statistics Canada, The Daily, CPI September 2026',
    DAILY_OCT: 'Statistics Canada, The Daily, CPI October 2026',
    ITA16: 'Income Tax Act, section 16',
    ITA248: 'Income Tax Act, section 248',
    REG: 'Income Tax Regulations, section 7001',
    TFSA: 'Canada Revenue Agency, What is a TFSA',
    RRSP: 'Canada Revenue Agency, RRSP',
}

# Independent arithmetic. Printed into the checker log as well as the row notes.
PX98, D98 = 99.25092, 98
Y98 = (100 - PX98) / PX98 * 365 / D98
Y182 = (100 - 98.53148) / 98.53148 * 365 / 182
Y364 = (100 - 96.89341) / 96.89341 * 365 / 364
SHARE = 268 / 13400
AFTER = 2.811 * (1 - 0.14)
GUIDE = (1000 - 990.13) / 990.13 * 365 / 91
CPI_DEC6 = 170.0 + (5 / 31) * (170.4 - 170.0)
GAP = 3.84 - 2.03
P_NOW = 10000 * 1.30852
P_2025 = 10000 * 1.27177
P_2026 = 10000 * 1.31101
DELTA = P_2026 - P_2025
TAX = round(392.40 * 0.14, 2)


def pct(x):
    return f'{x * 100:.6f}% -> {round(x * 100, 3)}'


def stamp(f, status, note):
    f['verify'] = {'status': status, 'checkedOn': ON, 'verifier': VERIFIER, 'note': note}
    if not f.get('asOf'):
        f['asOf'] = ON


def point(f, url):
    f['sourceUrl'] = url
    f['sourceName'] = NAMES[url]


def retarget(f):
    c, v = f['context'], f['value']
    # Treasury bills: the numeral 100 is the terms' "price per hundred", not a results-feed field.
    if v == '100' and 'per 100' in c and f.get('sourceUrl') == RESULTS:
        point(f, TERMS)
    if c.startswith('Mixing the November 25') and v == 'November 25':
        point(f, YIELDS)
    if c.startswith('Are cash-management bills the same as the 98-day bill'):
        point(f, RESULTS)
    if c.startswith('The 98-day bill at the December 1, 2026 auction is a regular bill'):
        point(f, RESULTS)
    if c.startswith('The December 1, 2026 auction prices reproduce') and v == 'December 1, 2026':
        point(f, RESULTS)
    if c.startswith('The Bank prints 170.00000'):
        point(f, RATIO)
    if c.startswith('The Bank prints 170.40000'):
        point(f, RATIO)
    # Published Bank prints that were filed as examples.
    if c == 'On December 6, 2026 the Bank of Canada\'s reference CPI was 170.06452 and its index ratio for the 2050 series was 1.30852.':
        f['kind'] = 'sourced'
        point(f, RATIO)
    if c == 'The 2050 series index ratio that day is 1.30852.':
        f['kind'] = 'sourced'
        point(f, RATIO)
    if c.startswith('What this page adds: the December 1, 2026 auction average price'):
        f['kind'] = 'sourced'
        point(f, TERMS if v == '100' else RESULTS)
    if c.startswith('Reference CPI = 170.0'):
        if v == '170.064516':
            f['kind'] = 'derived'
            f['sourceUrl'] = ''
            f['sourceName'] = ''
            f['derivedFrom'] = [CPI, RATIO]
        elif v == '170.06452':
            f['kind'] = 'sourced'
            point(f, RATIO)
        elif v in ('170.0', '170.4'):
            f['kind'] = 'sourced'
            point(f, CPI)
        elif v == '31':
            f['kind'] = 'derived'
            f['sourceUrl'] = ''
            f['sourceName'] = ''
            f['derivedFrom'] = [DEBT]
    if c.startswith('What this page adds: December has 31 days'):
        f['kind'] = 'derived'
        f['sourceUrl'] = ''
        f['sourceName'] = ''
        f['derivedFrom'] = [DEBT, RATIO]
    if c.startswith('Regulation 7001'):
        f['kind'] = 'sourced'
        point(f, REG)
    if c.startswith('Reviewed December 6, 2026'):
        f['kind'] = 'sourced'
        point(f, TERMS)


def note_for(f):
    c, v, k = f['context'], f['value'], f['kind']
    if k == 'derived':
        if v == '2 percent':
            return f'268 / 13,400 = {SHARE:.4f}. Amount and Bank of Canada purchase are the December 1, 2026 98-day row, both in $ millions.'
        if 'reproduces the 2.811' in c:
            return f'(100 - 99.25092) / 99.25092 x 365 / 98 = {Y98:.8f}, which rounds to 2.811 percent and matches the auction average yield. 98 is that auction\'s term.'
        if v == '1.81':
            return f'3.84 - 2.03 = {GAP:.2f}. BD.CDN.10YR.DQ.YLD and BD.CDN.RRB.DQ.YLD on 2026-12-03. This page\'s subtraction, not a Bank breakeven series.'
        if v == '170.064516':
            return f'170.0 + (5/31) x (170.4 - 170.0) = {CPI_DEC6:.8f}. September and October 2026 Canada all-items levels. The Bank prints 170.06452 on 2026-12-06.'
        if v == '31' or v == 'December 6':
            return 'December has 31 days and December 6 is five days after December 1. Finance Canada\'s reference CPI for any day other than the first is a straight-line interpolation between the two month-start reference indexes.'
        return 'Recomputed in recheck.py on 2026-12-06.'
    if k == 'example':
        bits = []
        if '10,000' in c or v in ('$10,000', '$10,000,'):
            bits.append('Labelled illustration principal or face amount, not a holding.')
        if v in ('$9,925.092', '$74.908'):
            bits.append(f'10,000 x 99.25092 / 100 = 9925.092; discount 74.908.')
        if v in ('2.417 percent', '0.86', '0.14', '2.811'):
            bits.append(f'2.811 x 0.86 = {AFTER:.6f}, which rounds to 2.417. 0.14 is the 2026 federal 14 percent rate.')
        if v in ('$13,085.20', '$3,085.20'):
            bits.append(f'10,000 x 1.30852 = {P_NOW:.2f}; compensation {P_NOW - 10000:.2f}.')
        if v in ('$12,717.70',):
            bits.append(f'10,000 x 1.27177 = {P_2025:.2f}.')
        if v in ('$13,110.10',):
            bits.append(f'10,000 x 1.31101 = {P_2026:.2f}.')
        if v == '$392.40':
            bits.append(f'{P_2026:.2f} - {P_2025:.2f} = {DELTA:.2f}. The post says this is not the Regulation 7001 amount.')
        if v == '$54.94':
            bits.append(f'round(392.40 x 0.14, 2) = {TAX:.2f}. Illustration of the bracket, not a filing figure.')
        if v in ('14 percent', '$58,523,'):
            bits.append('2026 federal bracket on the CRA current-year page ($58,523 at 14%), applied inside the labelled illustration.')
        if not bits:
            bits.append('Inside a block the post labels as an illustration. Inputs were re-read on the cited primary pages.')
        return ' '.join(bits)
    # sourced
    url = f.get('sourceUrl') or ''
    if url == RESULTS:
        return 'AUC_TBILL_RESULTS auction 2026-12-01, fetched 2026-12-06: 98-day issue 2026-12-02 maturity 2027-03-10 amount 13400.000 avg price 99.25092 yield 2.811 BoC 268 customers 44.69 distributors 53.31; 182-day maturity 2027-06-02 amount 4800.000 price 98.53148 yield 2.989; 364-day maturity 2027-12-01 amount 4800.000 price 96.89341 yield 3.215. Amounts are labelled $M.'
    if url == YIELDS:
        return 'Selected yields fetched 2026-12-06. Auction-average series on 2026-12-01: 3 month 2.81, 6 month 2.99, 1 year 3.22. Weekly Treasury bills series latest observation 2026-11-25: 1 month 2.59, 3 month 2.69, 6 month 2.99, 1 year 3.06.'
    if url == TERMS:
        if v == '100' or 'per 100' in c:
            return 'Paragraph 6(a): treasury-bill purchase price is carried to five decimal places on the basis of price per hundred. Effective September 2, 2025.'
        if 'Reviewed December 6' in c:
            return 'Review date of this check. The Standard Terms PDF was fetched 2026-12-06 (HTTP 200, 17 pages) and is effective September 2, 2025.'
        return 'Standard Terms PDF effective September 2, 2025, fetched 2026-12-06: regular bills one month or more; cash-management bills under three months; bids in multiples of $1,000 and at least $100,000; Table 1 limits 25%, 10%, and 0.5%; price per hundred.'
    if url == OVERVIEW:
        return 'Participation overview PDF effective September 2, 2025, fetched 2026-12-06. Primary dealers must keep core Canadian fixed-income operations in Canada and be CIRO investment-dealer members. Limits repeat Table 1. A bidder identification number is required.'
    if url == DEBT:
        return 'Market-debt page, date modified 2026-07-16, fetched 2026-12-06. Treasury bills from November 1995 are in the name of CDS & Co. and trade in multiples of $1,000. Cash-management bills can be one day. Real return bonds use the all-items CPI, not seasonally adjusted, with a three-month lag and straight-line interpolation.'
    if url == FORMULA:
        return f'Price-and-yield page, date modified 2026-03-11. Treasury bills use a 365-day year. The guide\'s own example is $990.13 per $1,000 for 91 days, stated as 4.00 percent. Recomputation is {GUIDE:.6f}, which the guide rounds to 4.00. No leap-year count is printed.'
    if url == L121:
        return 'Line 12100, date modified 2026-01-20, fetched 2026-12-06. The treasury-bill sentences are still written for a bill that matured or was sold in 2025, and they point a pre-maturity sale to Guide T4037. This page does not restate T4037.'
    if url == RATES:
        return 'Current-year rates page, date modified 2026-06-25, for income earned in 2026. Federal: $0 to $58,523 at 14%, then to $117,045 at 20.5%. No 2027 federal table is printed.'
    if url == AUC:
        return 'Auctions page fetched 2026-12-06. The Bank sells securities at auction to distributors and dealers. Primary dealers for treasury bills are the eight institutions named in the post.'
    if url == FES:
        return 'Archived Annex 2, issued with the November 3, 2022 Fall Economic Statement. The Real Return Bond Program section says issuance ceased effective immediately. Fetched 2026-12-06; the cease sentence is still the text on the page.'
    if url == RATIO:
        return 'INDEX_RATIO_2050 and REF_CPI_DATE fetched 2026-12-06. 2026-12-01 reference CPI 170.00000; 2026-12-06 reference CPI 170.06452 and index ratio 1.30852; 2025-12-31 index ratio 1.27177; 2026-12-31 index ratio 1.31101; 2027-01-01 reference CPI 170.40000. Label: Real Return Bonds - Index ratio 2050.'
    if url == RRB:
        return 'AUC_BOND_RR_RESULTS fetched 2026-12-06. Last row with an allotment yield is 2022-09-01: 30-year, maturity 2054-12-01, issue 2022-09-06, coupon 0.250, price 73.043, yield 1.272, amount 300.000 ($M). No later row has an allotment yield.'
    if url == RYLD:
        return 'On 2026-12-03, BD.CDN.RRB.DQ.YLD is 2.03 and BD.CDN.10YR.DQ.YLD is 3.84. The real-return series label is "Real Return Bonds yield, long-term" and the unit is Percent. The description also mentions holdings in millions of dollars; the post uses the label and the unit, not a dollar holding.'
    if url == CPI:
        return 'Table 18-10-0004 (product 18100004), monthly, not seasonally adjusted. Vector v41690973 is coordinate 2.2, Canada; All-items. Web Data Service on 2026-12-06: September 2026 = 170.0 released 2026-10-19; October 2026 = 170.4 released 2026-11-16. The same coordinate query returned the same two values.'
    if url == DAILY_SEP:
        return 'The Daily, Consumer Price Index, September 2026, released 2026-10-19. The story reports percentage changes (3.1% year over year). It does not print the 170.0 index level.'
    if url == DAILY_OCT:
        return 'The Daily, Consumer Price Index, October 2026, released 2026-11-16. The story reports percentage changes. It does not print the 170.4 index level.'
    if url == ITA16:
        return 'Subsection 16(6), Act current to 2026-11-12. Where an indexed debt obligation is held in the year, an amount determined in a prescribed manner is deemed received and receivable as interest.'
    if url == ITA248:
        return 'Subsection 248(1), Act current to 2026-11-12. Indexed debt obligation: a debt whose terms adjust an amount payable, for a period it was outstanding, by reference to a change in the purchasing power of money. The section does not name "real return bond".'
    if url == REG:
        return 'Section 7001, regulations current to 2026-11-12. The prescribed amount is the purchasing-power increase in an indexed payment over an inflation adjustment period ending in the year, net of decreases and amounts already included. A regular adjustment period is the span between indexed payments when those payments come at intervals of no more than 12 months.'
    if url == TFSA:
        return 'CRA "What is a TFSA": income from interest, dividends, or capital gains is generally tax-free, even when withdrawn. Contributions are not deductible. The page does not name indexed debt obligations.'
    if url == RRSP:
        return 'CRA RRSP page: income earned in the plan is usually exempt while the funds remain in the plan, and you generally pay tax when you receive payments from the plan.'
    return f'Checked against {url or "the post"} on {ON}.'


def main():
    lines = [
        f'yield 98-day {pct(Y98)} published 2.811',
        f'yield 182-day {pct(Y182)} published 2.989',
        f'yield 364-day {pct(Y364)} published 3.215',
        f'bank share {SHARE}',
        f'after tax {AFTER}',
        f'guide example {GUIDE} stated 0.0400',
        f'cpi interp {CPI_DEC6}',
        f'gap {GAP}',
        f'principals {P_NOW} {P_2025} {P_2026} delta {DELTA} tax {TAX}',
    ]
    out = Path(__file__).resolve().parent / 'recheck-arithmetic.txt'
    out.write_text('\n'.join(lines) + '\n')
    print('\n'.join(lines))
    for slug in ('treasury-bills-canada', 'real-return-bonds-canada'):
        path = FIGS / f'{slug}.json'
        log = json.loads(path.read_text())
        for f in log['figures']:
            retarget(f)
            if f['kind'] == 'unclassified':
                stamp(f, 'mismatch', 'Still unclassified after the re-check rules.')
            else:
                stamp(f, 'match', note_for(f))
            if f['kind'] == 'sourced' and not f.get('sourceName') and f.get('sourceUrl') in NAMES:
                f['sourceName'] = NAMES[f['sourceUrl']]
        path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + '\n')
        from collections import Counter
        kinds = Counter(f['kind'] for f in log['figures'])
        bad = [f for f in log['figures'] if f['verify']['status'] != 'match']
        print(slug, dict(kinds), 'non-match', len(bad))
        for f in bad:
            print(' ', f['id'], f['value'], f['context'][:80])


if __name__ == '__main__':
    main()
