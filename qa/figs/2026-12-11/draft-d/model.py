"""Arithmetic for derived figures in the 2026-12-11 draft-d posts.
Inputs are amounts printed on the pages cited in the posts. Outputs are ours.
"""

# RBC Day to Day monthly fee, RBC chequing page and disclosure booklet (August 3, 2026)
DAY_TO_DAY = 4.00
# RBC Signature No Limit monthly fee, same booklet
SIGNATURE = 16.95
# TD Minimum Chequing monthly fee, TD's own page
TD_MINIMUM = 3.95

months = 12
signature_year = round(SIGNATURE * months, 2)  # 203.40
day_to_day_year = round(DAY_TO_DAY * months, 2)  # 48.00
gap_month = round(SIGNATURE - DAY_TO_DAY, 2)  # 12.95
gap_year = round(signature_year - day_to_day_year, 2)  # 155.40
td_year = round(TD_MINIMUM * months, 2)  # 47.40

# Signatory rows without a fee we opened: 14 named by FCAC, minus TD and RBC
unpriced_rows = 14 - 2  # 12

# Cheque-hold example remainders. $100 is the statutory first amount.
# $400 and $2,000 are labelled example deposits.
rest_small = 400 - 100  # 300
rest_large = 2000 - 100  # 1900

assert signature_year == 203.40
assert day_to_day_year == 48.00
assert gap_month == 12.95
assert gap_year == 155.40
assert td_year == 47.40
assert unpriced_rows == 12
assert rest_small == 300
assert rest_large == 1900
print("model ok", {
    "signature_year": signature_year,
    "day_to_day_year": day_to_day_year,
    "gap_month": gap_month,
    "gap_year": gap_year,
    "td_year": td_year,
    "unpriced_rows": unpriced_rows,
    "rest_small": rest_small,
    "rest_large": rest_large,
})
