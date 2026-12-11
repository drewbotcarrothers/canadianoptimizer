#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-11 part-d posts.
Does not import or copy the drafter's model.py. Inputs are the amounts
printed on the pages fetched today. Outputs are this checker's own.
"""
from datetime import date, timedelta

# RBC disclosure booklet, August 3, 2026, and the RBC chequing page: cents.
SIGNATURE = 1695  # $16.95 Signature No Limit monthly fee
DAY_TO_DAY = 400  # $4.00 Day to Day monthly fee
TD_MINIMUM = 395  # $3.95 TD Minimum Chequing, TD's own page
MONTHS = 12

signature_year = SIGNATURE * MONTHS  # 20340 cents = $203.40
day_to_day_year = DAY_TO_DAY * MONTHS  # 4800 cents = $48.00
gap_month = SIGNATURE - DAY_TO_DAY  # 1295 cents = $12.95
gap_year = signature_year - day_to_day_year  # 15540 cents = $155.40
td_year = TD_MINIMUM * MONTHS  # 4740 cents = $47.40
unpriced_rows = 14 - 2  # FCAC named 14 signatories; this page priced TD and RBC

# Example cheque remainders. $100 is the first amount on FCAC, s. 627.22 and ATF s. 4.
# $400 and $2,000 are labelled example deposits, not published fees.
rest_small = 400 - 100
rest_large = 2000 - 100

def add_weekdays(start: date, n: int) -> date:
    """n weekdays after start, skipping Saturday and Sunday. No holiday in this window."""
    d = start
    left = n
    while left:
        d += timedelta(days=1)
        if d.weekday() < 5:
            left -= 1
    return d

deposit = date(2026, 12, 14)
assert deposit.weekday() == 0  # Monday
day4 = add_weekdays(deposit, 4)
day5 = add_weekdays(deposit, 5)
day7 = add_weekdays(deposit, 7)
day8 = add_weekdays(deposit, 8)

assert signature_year == 20340
assert day_to_day_year == 4800
assert gap_month == 1295
assert gap_year == 15540
assert td_year == 4740
assert unpriced_rows == 12
assert rest_small == 300
assert rest_large == 1900
assert day4 == date(2026, 12, 18)
assert day5 == date(2026, 12, 21)
assert day7 == date(2026, 12, 23)
assert day8 == date(2026, 12, 24)

print("recheck ok", {
    "signature_year": signature_year / 100,
    "day_to_day_year": day_to_day_year / 100,
    "gap_month": gap_month / 100,
    "gap_year": gap_year / 100,
    "td_year": td_year / 100,
    "unpriced_rows": unpriced_rows,
    "rest_small": rest_small,
    "rest_large": rest_large,
    "day4": day4.isoformat(),
    "day5": day5.isoformat(),
    "day7": day7.isoformat(),
    "day8": day8.isoformat(),
})
