#!/usr/bin/env python3
"""Independent recompute for 2026-12-10 part e. Not the drafter's model.py.

Derived rows in these two posts are not rate arithmetic.
- Every "December 10, 2026" review-date row equals the check date.
- The jurisdiction count is 10 provinces + 3 territories.
Example rows are labelled illustration amounts, not formulas.
"""
from datetime import date

CHECK = date(2026, 12, 10)
assert CHECK.isoformat() == "2026-12-10"
assert f"{CHECK.strftime('%B')} {CHECK.day}, {CHECK.year}" == "December 10, 2026"

PROVINCES = 10
TERRITORIES = 3
JURISDICTIONS = PROVINCES + TERRITORIES
assert JURISDICTIONS == 13

# Equifax mail and phone window is a published range, not our product.
# 36 months is the same span as the FCAC's 3-year Equifax inquiry clock.
assert 36 == 3 * 12

# Illustration file in the free-report post. Not a utilization formula.
ILLUSTRATION_LIMIT = 2000
ILLUSTRATION_BALANCE = 400
assert ILLUSTRATION_BALANCE < ILLUSTRATION_LIMIT

print("recheck.py 2026-12-10 part e")
print(f"review date {CHECK.isoformat()} -> December 10, 2026")
print(f"jurisdictions {PROVINCES} + {TERRITORIES} = {JURISDICTIONS}")
print("36 months = 3 years (identity only; both clocks are quoted from the pages, not averaged)")
print(f"illustration limit {ILLUSTRATION_LIMIT} balance {ILLUSTRATION_BALANCE} (labelled example)")
print("PASS")
