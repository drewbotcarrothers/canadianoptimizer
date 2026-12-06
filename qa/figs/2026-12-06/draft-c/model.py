"""Arithmetic for illustration dates in the 2026-12-06 draft-c posts.

These dates are not printed on a government page. They are calendar counts
from a made-up start date, using the periods the statutes name.
"""

from datetime import date, timedelta

# Unclaimed-balance illustration. Last activity is made up.
last = date(2016, 6, 1)
assert last.replace(year=last.year + 2) == date(2018, 6, 1)  # two-year period ends
assert last.replace(year=last.year + 5) == date(2021, 6, 1)  # five-year period ends
assert last.replace(year=last.year + 9) == date(2025, 6, 1)  # nine-year period ends
assert last.replace(year=last.year + 10) == date(2026, 6, 1)  # ten-year period ends
# Bank Act s. 438: pay the Bank of Canada not later than December 31 of that year.
assert date(2026, 12, 31) == date(2026, 6, 1).replace(month=12, day=31)
# Bank of Canada Act s. 22: under $1,000, 40 years from the last activity.
assert last.replace(year=last.year + 40) == date(2056, 6, 1)
# The 40-year period expires in calendar year 2056, which ends December 31, 2056.
assert date(2056, 12, 31) == date(2056, 6, 1).replace(month=12, day=31)
# $1,000 or more: 100 years from the day the Bank was paid. Illustration uses the
# latest lawful payment day, December 31, 2026.
assert date(2026, 12, 31).replace(year=2126) == date(2126, 12, 31)

# Bank-complaint illustration. Receipt date is made up.
# Regulations s. 14: 56 days after the day the complaint is received.
received = date(2026, 1, 6)
assert received + timedelta(days=56) == date(2026, 3, 3)

print("model ok")
