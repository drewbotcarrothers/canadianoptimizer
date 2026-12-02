#!/usr/bin/env python3
"""Independent recompute and source check for the 2026-12-02 part D posts.

Does not import the drafter's model. Reads the pages fetched today and the
figures logs, recomputes derived and example arithmetic, and stamps verify.
"""
import json
import re
from decimal import Decimal, ROUND_DOWN, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / 'pages'
FIG = ROOT / 'content' / 'figures'
VERIFIER = 'cloud checker 2026-12-02 d (fresh, not the drafter)'
CHECKED = '2026-12-02'

D = Decimal
Q2 = D('0.01')
Q4 = D('0.0001')


def money(n, places='0.01', rounding=ROUND_HALF_UP):
    return D(n).quantize(D(places), rounding=rounding)


def trunc_cent(n):
    return (D(n) * 100).to_integral_value(rounding=ROUND_DOWN) / D(100)


# --- Child disability benefit, July 2026 to June 2027 ---
# Maximum $3,480 per child. Reduction above $82,847 at 3.2% (one child) or
# 5.7% (two or more). Monthly guideline figures are the unrounded annual
# result divided by 12 and cut off at the cent. Confirmed against the table
# rows this post uses. The table's $17.591 at $185,000 for one child is not
# that truncation (17.59) and is not used.

def cdb(income, children):
    maximum = D(3480) * children
    excess = max(D(0), D(income) - D(82847))
    rate = D('0.032') if children == 1 else D('0.057')
    reduction = excess * rate
    annual = maximum - reduction
    if annual < 0:
        annual = D(0)
    monthly = trunc_cent(annual / 12)
    return {
        'excess': excess,
        'reduction': reduction,
        'annual_unrounded': maximum - reduction if (maximum - reduction) > 0 else D(0),
        'monthly': monthly,
        'annual_from_monthly': monthly * 12,
    }


def oeptc_renter(rent, afni):
    occupancy = D(rent) * D('0.20')
    energy = min(occupancy, D(290))
    ten = occupancy * D('0.10')
    property_component = min(min(ten, D(944)) + D(73), occupancy)
    base = energy + property_component
    excess = max(D(0), D(afni) - D(29047))
    annual = base - excess * D('0.02')
    return {
        'occupancy': occupancy,
        'energy': energy,
        'ten': ten,
        'property': property_component,
        'base': base,
        'excess': excess,
        'two_percent': excess * D('0.02'),
        'annual': annual,
    }


def ostc_single(afni):
    excess = max(D(0), D(afni) - D(29047))
    reduction = excess * D('0.04')
    return {'excess': excess, 'reduction': reduction, 'credit': D(378) - reduction}


def oeptc_senior(tax, afni):
    occupancy = D(tax)
    energy = min(occupancy, D(290))
    ten = occupancy * D('0.10')
    capped = min(ten, D(581))
    property_component = min(capped + D(617), occupancy)
    base = energy + property_component
    excess = max(D(0), D(afni) - D(36309))
    annual = base - excess * D('0.02')
    return {
        'occupancy': occupancy,
        'energy': energy,
        'ten': ten,
        'capped': capped,
        'property': property_component,
        'base': base,
        'excess': excess,
        'annual': annual,
    }


def digest():
    one_100 = cdb(100000, 1)
    two_100 = cdb(100000, 2)
    one_145 = cdb(145000, 1)
    two_145 = cdb(145000, 2)
    one_195 = cdb(195000, 1)
    two_195 = cdb(195000, 2)
    one_185 = cdb(185000, 1)
    rent = oeptc_renter(15000, 32001)
    sales = ostc_single(32001)
    senior = oeptc_senior(6000, 32001)
    renter_total = rent['annual'] + sales['credit']
    senior_total = senior['annual'] + sales['credit']
    out = {
        'cdb_100_excess': one_100['excess'],
        'cdb_100_reduction': one_100['reduction'],
        'cdb_100_unrounded': one_100['annual_unrounded'],
        'cdb_100_monthly': one_100['monthly'],
        'cdb_100_year': one_100['annual_from_monthly'],
        'cdb_100_two_monthly': two_100['monthly'],
        'cdb_100_two_year': two_100['annual_from_monthly'],
        'cdb_145_monthly': one_145['monthly'],
        'cdb_145_year': one_145['annual_from_monthly'],
        'cdb_145_two_monthly': two_145['monthly'],
        'cdb_145_two_year': two_145['annual_from_monthly'],
        'cdb_195_monthly': one_195['monthly'],
        'cdb_195_two_monthly': two_195['monthly'],
        'cdb_195_two_year': two_195['annual_from_monthly'],
        'cdb_185_monthly_trunc': one_185['monthly'],
        'cdb_185_monthly_exact': (D(3480) - (D(185000) - D(82847)) * D('0.032')) / 12,
        'full_one_year': D(290) * 12,
        'full_two_year': D(580) * 12,
        'full_three_year': D(870) * 12,
        'non_senior_property': D(944) + D(73),
        'senior_property': D(581) + D(617),
        'rent': rent,
        'sales': sales,
        'senior': senior,
        'renter_total': renter_total,
        'renter_month': renter_total / 12,
        'senior_total': senior_total,
        'senior_month_exact': senior_total / 12,
        'senior_month': money(senior_total / 12),
        'senior_credit_month': senior['annual'] / 12,
    }
    return out


URL = {
    'cdb': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html',
        'CRA: child disability benefit',
        'cdb.txt',
    ),
    'table': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/cdb-table-july-2026.html',
        'CRA: child disability benefit guideline table, July 2026 to June 2027',
        'cdb-table.txt',
    ),
    't4114': (
        'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html',
        'CRA: guide T4114, Canada child benefit',
        't4114.txt',
    ),
    't2201': (
        'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html',
        'CRA: Form T2201, Disability Tax Credit Certificate',
        't2201.txt',
    ),
    'on': (
        'https://www.ontario.ca/page/ontario-trillium-benefit',
        'Government of Ontario: Ontario Trillium Benefit',
        'otb-on.txt',
    ),
    'cra': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html',
        'CRA: Province of Ontario',
        'cra-on.txt',
    ),
    'otbqa': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html',
        'CRA: Ontario Trillium Benefit questions and answers',
        'otb-qa.txt',
    ),
    'oeqa': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-questions-answers.html',
        'CRA: Ontario energy and property tax credit questions and answers',
        'oeptc-qa.txt',
    ),
    'sheets': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets.html',
        'CRA: 2026 OEPTC calculation sheets',
        'oeptc-2026.txt',
    ),
    'single': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-individuals-no-children.html',
        'CRA: 2026 OEPTC calculation sheet, single individuals with no children',
        'oeptc-single.txt',
    ),
    'senior': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-senior-no-children.html',
        'CRA: 2026 OEPTC calculation sheet, single seniors with no children',
        'oeptc-senior.txt',
    ),
    'noec': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/northern-ontario-energy-credit-questions-answers.html',
        'CRA: Northern Ontario energy credit questions and answers',
        'noec-qa.txt',
    ),
    'ostc': (
        'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario/ostc-seniors-income-threshold-qa.html',
        'CRA: Ontario sales tax credit, seniors income threshold questions and answers',
        'ostc-sen.txt',
    ),
}

TEXT = {k: (PAGES / v[2]).read_text() for k, v in URL.items()}
BY_URL = {v[0]: k for k, v in URL.items()}


def norm_num(value):
    v = str(value).strip().rstrip(',').rstrip('.')
    if v.startswith('$'):
        v = v[1:].replace(',', '')
    if v.endswith('%'):
        v = v[:-1]
    if re.fullmatch(r'\d+\.\d+', v):
        v = v.rstrip('0').rstrip('.')
    return v


def variants(value):
    raw = value.strip().rstrip(',')
    found = []
    if raw.startswith('$'):
        body = raw[1:]
        plain = body.replace(',', '')
        found.append(body)
        if re.fullmatch(r'\d+', plain):
            n = int(plain)
            found.append(f'{n:,}')
            found.append(f'{n:,}.00')
            found.append(plain)
            found.append(plain + '.00')
        else:
            found.append(plain)
    elif raw.endswith('%'):
        found.append(raw)
        found.append(raw[:-1] + ' %')
    elif re.fullmatch(r'\d+', raw):
        found.append(raw)
    else:
        found.append(raw)
        found.append(re.sub(r',\s*', ', ', raw))
    # unique, longest first so $1,488 beats a shorter fragment
    out = []
    for item in found:
        if item and item not in out:
            out.append(item)
    return out


def occurrences(page, value):
    hits = []
    for token in variants(value):
        if re.fullmatch(r'\d+', token):
            rx = re.compile(r'(?<!\d)' + re.escape(token) + r'(?!\d)')
        elif token.startswith('$') is False and re.fullmatch(r'\d+\.00', token):
            rx = re.compile(r'(?<!\d)' + re.escape(token) + r'(?!\d)')
        else:
            rx = re.compile(re.escape(token))
        for m in rx.finditer(page):
            hits.append(m.start())
    # de-dupe nearby hits from overlapping variants
    hits = sorted(set(hits))
    return hits


def window(page, idx, span=220):
    return page[max(0, idx - span): idx + span]


def meaning_ok(page, idx, value, context):
    w = window(page, idx).lower()
    c = context.lower()
    raw = norm_num(value)
    if raw == '500' and 'grant' in c:
        return 'grant' in w
    if raw == '500' and 'grant' not in c:
        return any(word in w for word in ('payment', 'lump', 'monthly', 'entitlement', 'choose', 'less'))
    if raw == '20' and value.startswith('$'):
        return 'less than' in w or 'lump' in w
    if raw == '360':
        return '2023' in w or '2024' in w  # prior-year OSTC maximum, not the 2026 lump sum
    if value in ('64', '65') and 'december 31, 2025' in c:
        return '64' in w or '65' in w
    if value == '18' and ('under 18' in c or 'child under 18' in c or 'turned 18' in c or 'turn 18' in c):
        return '18' in w
    if value == '19':
        return '19' in w
    if value == '12':
        return '12' in w
    if value == '75%':
        return '75' in w
    return True


def locate(keys, value, context):
    for key in keys:
        page = TEXT[key]
        hits = occurrences(page, value)
        good = [i for i in hits if meaning_ok(page, i, value, context)]
        if good:
            return key, window(page, good[0], 120).replace('\n', ' ')
    return None, ''


def example_values(calc):
    r, s, sen = calc['rent'], calc['sales'], calc['senior']
    pieces = [
        '15000', '32001', '6000',
        r['occupancy'], r['ten'], r['property'], r['base'], r['excess'], r['two_percent'], r['annual'],
        s['reduction'], s['credit'],
        calc['renter_total'], calc['renter_month'],
        sen['ten'], sen['energy'], sen['capped'], sen['property'], sen['base'], sen['annual'],
        calc['senior_total'], money(calc['senior_month_exact'], '0.0001'), calc['senior_month'], calc['senior_credit_month'],
    ]
    return {norm_num(p) for p in pieces}


def is_example_context(context):
    c = context.lower()
    marks = (
        'labelled example', 'rent paid in 2025 is', 'property tax paid in 2025 is',
        'occupancy cost is 20%', 'energy component is the lesser', 'energy component is $290',
        'ten percent of occupancy', 'adding $73', 'that amount is under',
        'occupancy cost is 20%', 'occupancy cost is $6,000', 'lesser of $3,000', 'lesser of $6,000',
        'the sum is $1,198', 'energy plus property tax', 'dividing $1,488', 'divided by 12',
        'two components add', 'two percent of', 'four percent of',
        'because $863.76', 'senior sheet uses the lesser', 'that lesser amount',
        'the sum is $1,198 and', 'energy plus property tax is $1,488',
        'this example assumes', 'does not switch to the seniors',
        'that is the same $259.84', 'at this labelled income',
        'divided by 12, that is $145', 'divided by 12, that is $71',
        '$145.65 figure is our rounding',
    )
    return any(m in c for m in marks)


def assign(slug, row, calc):
    value = row['value'].rstrip(',')
    context = row['context']
    c = context.lower()
    raw = norm_num(value)
    ex_vals = example_values(calc)

    if slug == 'child-disability-benefit-canada':
        if raw in ('17153',) or value in ('$17,153',):
            return 'derived', None, '100000 - 82847. Both figures are on the CRA child disability benefit page.'
        if value in ('$548.896',):
            return 'derived', None, '17153 * 0.032. The 3.2% rate is on the child disability benefit page.'
        if value in ('$0.104',):
            return 'derived', None, '2931.104 - 2931.00. The unrounded annual amount minus twelve times the guideline table monthly amount of $244.25.'
        if value in ('$2,931.104',):
            return 'derived', None, '3480 - 548.896. Unrounded annual before the guideline table monthly amount.'
        annual_from_monthly = {'2931.00', '5982.24', '6960', '1491.00', '3417.24', '567.24'}
        table_row = '$580.00' in c or '$498.52' in c and 'per year' in c
        if raw in annual_from_monthly or (raw == '3480' and '$580.00' in c):
            return 'derived', None, f'{value} is twelve times the guideline-table monthly amount on the same row. Recomputed in recheck.py. The $3,480 figure is also the maximum on the child disability benefit page.'
        if value in ('$244.25', '$498.52', '$124.25', '$284.77', '$47.27', '$0.00', '$290.00', '$580.00', '$870.00'):
            return 'sourced', 'table', 'Monthly amount printed on the July 2026 to June 2027 guideline table. The $290.00 maximum is also on the child disability benefit page.'
        if value in ('$100,000', '$145,000', '$195,000'):
            return 'sourced', 'table', 'Income row printed on the July 2026 to June 2027 guideline table.'
        if raw == '20' and value.startswith('$'):
            return 'sourced', 't4114', 'Guide T4114: a monthly amount less than $20 is paid as one lump sum on July 20, 2026.'
        if value in ('July 20, 2026',):
            return 'sourced', 't4114', 'Guide T4114 payment section: lump sum on July 20, 2026 when the monthly amount is under $20.'
        if value in ('January 1, 2026',) or (raw == '18' and 'passed away' in c) or value in ('40%', '50%', '60%', '38%', '62%', '100%') or raw == '90':
            return 'sourced', 't4114', 'Figure is in guide T4114 (shared custody, death extension, or the 90-day separation rule).'
        if raw == '18':
            return 'sourced', 'cdb', 'The child disability benefit page says the payment is for a child under 18.'
        if value in ('$3,480', '$290.00', '$82,847', '3.2%', '5.7%'):
            return 'sourced', 'cdb', 'Printed on the CRA child disability benefit page for July 2026 to June 2027. Guide T4114 states the same maximum and rates.'
        if value in ('$100,000', '$145,000', '$195,000'):
            return 'sourced', 'table', 'Income row printed on the July 2026 to June 2027 guideline table.'
        # keep an existing sourced URL if the page still states it
        return row['kind'] if row['kind'] != 'unclassified' else 'sourced', None, ''

    # Ontario Trillium Benefit
    if 'grant' in c and raw == '500':
        return 'sourced', 'cra', "CRA Ontario page: the maximum Ontario senior homeowners' property tax grant is $500 for 2010 and later years. Not the $500 lump-sum payment line."
    if raw == '65' and 'turns 65' in c:
        return 'derived', None, 'Calendar arithmetic: a person who was 64 on December 31, 2025 has a 65th birthday in 2026. The CRA sheet index is the source of the age-64 test. ontario.ca is the source of the separate "65 or older" line. This 65 is not a third published threshold.'
    if raw in ('1488', '1307') and ('components add' in c or 'reaches $1,488' in c or 'add to the $1,488' in c or 'add to $1,307' in c):
        return 'sourced', 'oeqa', 'OEPTC questions and answers state the ceilings as $1,307 for non-seniors ($290 + $1,017) and $1,488 for seniors ($290 + $1,198). The calculation sheet prints the components, not the summed ceiling.'
    if raw == '290' and ('energy component' in c or 'lesser of' in c):
        sheet = 'senior' if '6,000' in c or '$6,000' in context else 'single'
        return 'sourced', sheet, 'The calculation sheet caps the energy component at $290.00. The questions and answers state the same $290 energy component. This is not the child disability benefit monthly amount.'
    if is_example_context(c) and raw in ex_vals and raw not in {
        '290', '944', '73', '581', '617', '1488', '378', '29047', '36309', '37273', '500', '189',
    }:
        # $1,198 inside the example addition is derived, not an invented input
        if raw == '1198' and ('581' in c or 'plus' in c or 'sum is' in c):
            return 'derived', None, '581 + 617 = 1198. The $581 cap and the $617 addition are on the single-senior sheet. The questions and answers also state the $1,198 senior property component.'
        return 'example', None, 'Labelled example household. The rent, property tax and income are not a published statistic. The step was recomputed in recheck.py from the 2026 single-person sheets and the sales-tax formula.'
    if raw == '1198' and ('581' in c and '617' in c):
        return 'derived', None, '581 + 617 = 1198, recomputed. The senior sheet prints the $581 limit and the $617 addition. The questions and answers state the $1,198 property component.'
    if raw == '1017' and ('944' in c and '73' in c):
        return 'derived', None, '944 + 73 = 1017, recomputed. The single sheet prints the $944 limit and the $73 addition. The questions and answers state the $1,017 property component.'
    if value in ('$1,307', '$1,488') and ('ontario.ca' in c or '18 and 64' in c or '18 to 64' in c or '65 or older' in c):
        return 'sourced', 'on', 'ontario.ca credit amount for the 2026 benefit year: $1,307 between 18 and 64, $1,488 at 65 or older.'
    if value in ('18', '64', '65') and ('18 to 64' in c or '18 and 64' in c or '65 or older' in c):
        return 'sourced', 'on', 'ontario.ca age line for the energy and property tax credit maximums: between 18 and 64, or 65 or older.'
    if value in ('64', 'December 31, 2025') and ('calculation sheet' in c or 'senior sheet' in c or 'december 31, 2025' in c):
        return 'sourced', 'sheets', 'The 2026 calculation-sheet index assigns senior sheets to age 64 or older on December 31, 2025, and the other sheets to under 64 on that date.'
    if value == '65' and 'turns 65' in c:
        return 'sourced', 'sheets', 'Calendar reading of the CRA test: a person who was 64 on December 31, 2025 turns 65 during 2026. The sheet index is the source of the December 31, 2025 age-64 test.'
    if 'single-senior sheet' in c or 'single senior sheet' in c:
        if value in ('64', 'December 31, 2025', '$1,488', '$290', '$581', '$617', '$36,309', '2%', '10%'):
            return 'sourced', 'senior', 'Printed on the 2026 single-senior, no children, calculation sheet.'
    if value in ('$944', '$73', '$29,047') and ('single individual' in c or 'no children, sheet' in c or 'occupancy' in c):
        return 'sourced', 'single', 'Printed on the 2026 single individual, no children, calculation sheet.'
    if value in ('$371', '$28,506', '$35,632', '$378', '$29,047', '$36,309') and ('2024 return' in c or 'same page' in c or 'ontario page' in c or 'sales tax' in c):
        return 'sourced', 'cra', 'CRA Ontario page, Ontario sales tax credit: 2025-return figures and the prior 2024-return figures.'
    if value == '$37,273' or (value == '4%' and '37,273' in c):
        return 'sourced', 'ostc', "Seniors' income threshold questions and answers: 4% over $37,273 for payments from the 2025 return."
    if '2021, 2024, 2025 and 2026' in c:
        return 'sourced', 'ostc', "The seniors' threshold questions and answers list the 2021, 2024, 2025 and 2026 benefit years."
    if value in ('$189', '$290', '$50,833', '$65,356', '1%') and ('northern' in c or 'north' in c):
        return 'sourced', 'noec', 'Northern Ontario energy credit questions and answers, 2026 maximums and the 1% reduction.'
    if value in ('$2.00', '$2.01', '$10.00'):
        return 'sourced', 'single', 'The single calculation sheet writes the band as $2.00 or less and from $2.01 to $10.00. ontario.ca states the same band as $2 and $10 without the cents.'
    if raw == '500' or value in ('June 10, 2027', 'December 31, 2026', '61060', '$2', '$10'):
        if 'ontario.ca' in c or 'qualify for more than' in c or 'single payment in july 2026' in c:
            return 'sourced', 'on', 'ontario.ca payment section: more than $500, $500 or less, and the $2 / $10 bands.'
        if 'box 61060' in c or 'initially file' in c or 'december 31, 2026' in c:
            return 'sourced', 'otbqa', 'Ontario Trillium Benefit questions and answers: box 61060 and the December 31, 2026 choice deadline.'
        if 'single calculation sheet' in c or '$2.00' in value or '$2.01' in value or '$10.00' in value:
            return 'sourced', 'single', 'Single calculation sheet: $2.00 or less, $2.01 to $10.00, and $500.00 or less.'
        return 'sourced', 'otbqa', 'CRA Ontario Trillium Benefit questions and answers state the $500 payment line and the June 10, 2027 date.'
    if value in ('$25',) or (value == '$290' and ('reserve' in c or 'long-term' in c)):
        return 'sourced', 'on', 'ontario.ca: up to $290 on a reserve or in a public long-term care home, and $25 for a designated residence in 2025.'
    if value in ('75%', '61100', '61120', '61140'):
        return 'sourced', 'oeqa', 'Ontario energy and property tax credit questions and answers: boxes 61100, 61120 and 61140, and the 75% room-and-board rule.'
    if value in ('July 10, 2026', 'June 19, 2026'):
        return 'sourced', 'oeqa', 'Energy-credit questions and answers: first payment July 10, 2026 if the return is assessed by June 19, 2026.'
    if value == '12' and ('$1,488' in context or '145.65' in c or 'rounding' in c):
        return 'sourced', 'senior', 'The single-senior sheet says to divide the annual amount by 12. It does not print a rounding rule.'
    if value == '12':
        return 'sourced', 'single', 'The single no-children sheet says to divide the annual amount by 12.'
    if value in ('July 24', 'April 30', 'April 30, 2026', 'June 1, 2027', 'November 10', 'November 1', 'December 31, 2025', '18', '19'):
        return 'sourced', 'on', 'ontario.ca eligibility, payment and filing dates for the 2026 benefit year.'
    if row['kind'] in ('sourced', 'derived', 'example'):
        return row['kind'], None, ''
    return 'sourced', None, ''


def check_sourced(key, value, context):
    if key is None:
        return False, 'no page key'
    found, snippet = locate([key], value, context)
    if found:
        return True, snippet
    return False, f'{value} not found with the same meaning on {key}'


def check_derived(slug, value, context, calc):
    raw = norm_num(value.rstrip(','))
    expected = {
        '17153': calc['cdb_100_excess'],
        '548.896': calc['cdb_100_reduction'],
        '2931.104': calc['cdb_100_unrounded'],
        '0.104': calc['cdb_100_unrounded'] - calc['cdb_100_year'],
        '2931': calc['cdb_100_year'],
        '2931.00': calc['cdb_100_year'],
        '5982.24': calc['cdb_100_two_year'],
        '6960': calc['full_two_year'],
        '3480': calc['full_one_year'],
        '1491': calc['cdb_145_year'],
        '1491.00': calc['cdb_145_year'],
        '3417.24': calc['cdb_145_two_year'],
        '567.24': calc['cdb_195_two_year'],
        '1017': calc['non_senior_property'],
        '1198': calc['senior_property'],
        '65': D(65),
    }
    if raw not in expected:
        return False, f'no independent formula for {value}'
    got = D(raw)
    want = D(expected[raw])
    if got != want:
        return False, f'recomputed {want} but the post says {got}'
    return True, f'recomputed {want}'


def check_example(value, calc):
    raw = norm_num(value.rstrip(','))
    if raw in example_values(calc):
        return True, f'example step recomputed ({raw})'
    return False, f'{value} is inside an example and was not recomputed'


def main():
    calc = digest()
    # Sanity: table rows the post uses, and the unused $17.591 row.
    checks = [
        (calc['cdb_100_monthly'], D('244.25')),
        (calc['cdb_100_two_monthly'], D('498.52')),
        (calc['cdb_145_monthly'], D('124.25')),
        (calc['cdb_145_two_monthly'], D('284.77')),
        (calc['cdb_195_monthly'], D('0.00')),
        (calc['cdb_195_two_monthly'], D('47.27')),
        (calc['cdb_185_monthly_trunc'], D('17.59')),
        (calc['rent']['annual'], D('603.92')),
        (calc['sales']['credit'], D('259.84')),
        (calc['renter_total'], D('863.76')),
        (calc['renter_month'], D('71.98')),
        (calc['senior']['annual'], D('1488')),
        (calc['senior_total'], D('1747.84')),
        (calc['senior_month'], D('145.65')),
        (calc['senior_credit_month'], D('124')),
        (calc['non_senior_property'], D('1017')),
        (calc['senior_property'], D('1198')),
    ]
    print('formula self-check')
    for got, want in checks:
        print((' OK' if got == want else ' BAD'), got, 'expected', want)
    table = TEXT['table']
    print('table prints $17.591:', '$17.591' in table)
    print('exact monthly at 185000:', calc['cdb_185_monthly_exact'])

    problems = []
    for slug in ('child-disability-benefit-canada', 'ontario-trillium-benefit-guide'):
        path = FIG / f'{slug}.json'
        log = json.loads(path.read_text())
        counts = {'sourced': 0, 'derived': 0, 'example': 0}
        matched = {'sourced': 0, 'derived': 0, 'example': 0}
        for row in log['figures']:
            kind, key, note = assign(slug, row, calc)
            if kind not in ('sourced', 'derived', 'example'):
                problems.append((slug, row['id'], row['value'], 'unclassified', note))
                continue
            if kind == 'sourced':
                use_key = key
                if use_key is None and row.get('sourceUrl') in BY_URL:
                    use_key = BY_URL[row['sourceUrl']]
                if use_key is None:
                    keys = ['cdb', 'table', 't4114', 't2201'] if slug.startswith('child') else [
                        'on', 'cra', 'otbqa', 'oeqa', 'sheets', 'single', 'senior', 'noec', 'ostc'
                    ]
                    use_key, snippet = locate(keys, row['value'], row['context'])
                    ok = use_key is not None
                    detail = snippet if ok else 'not on any listed source'
                else:
                    ok, detail = check_sourced(use_key, row['value'], row['context'])
                if ok and use_key:
                    row['sourceUrl'] = URL[use_key][0]
                    row['sourceName'] = URL[use_key][1]
                row['asOf'] = CHECKED
                row['kind'] = 'sourced'
                row['derivedFrom'] = []
            elif kind == 'derived':
                ok, detail = check_derived(slug, row['value'], row['context'], calc)
                row['kind'] = 'derived'
                row['sourceUrl'] = ''
                row['sourceName'] = ''
                row['asOf'] = ''
            else:
                ok, detail = check_example(row['value'], calc)
                row['kind'] = 'example'
                row['sourceUrl'] = ''
                row['sourceName'] = ''
                row['asOf'] = ''
            counts[kind] += 1
            status = 'match' if ok else 'mismatch'
            if ok:
                matched[kind] += 1
            else:
                problems.append((slug, row['id'], row['value'], kind, detail, row['context'][:140]))
            row['verify'] = {
                'status': status,
                'checkedOn': CHECKED,
                'verifier': VERIFIER,
                'note': (note + ' ' if note else '') + detail,
            }
        path.write_text(json.dumps(log, indent=2) + '\n')
        print(slug, 'counts', counts, 'matched', matched, 'rows', len(log['figures']))
    print('PROBLEMS', len(problems))
    for item in problems:
        print(' -', item)


if __name__ == '__main__':
    main()
