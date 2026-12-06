#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-06 part-c posts.

Does not import the drafter's model.py. Illustration dates are calendar
counts from made-up start dates, using the periods the statutes name.
"""
from datetime import date, timedelta

# Unclaimed-balance illustration. Last activity is made up, labelled as such.
last = date(2016, 6, 1)
two = last.replace(year=last.year + 2)
five = last.replace(year=last.year + 5)
nine = last.replace(year=last.year + 9)
ten = last.replace(year=last.year + 10)
pay_by = date(ten.year, 12, 31)
forty = last.replace(year=last.year + 40)
year_end_40 = date(forty.year, 12, 31)
hundred = date(pay_by.year + 100, pay_by.month, pay_by.day)

assert two == date(2018, 6, 1)
assert five == date(2021, 6, 1)
assert nine == date(2025, 6, 1)
assert ten == date(2026, 6, 1)
assert pay_by == date(2026, 12, 31)
assert forty == date(2056, 6, 1)
assert year_end_40 == date(2056, 12, 31)
assert hundred == date(2126, 12, 31)
# January next following a June anniversary is the next calendar January.
assert (two.year + 1, 1) == (2019, 1)
assert (five.year + 1, 1) == (2022, 1)
assert (nine.year + 1, 1) == (2026, 1)

# Complaint illustration. Receipt date is made up, labelled as such.
# Regulations s. 14: 56 days after the day the complaint is received.
received = date(2026, 1, 6)
prescribed_end = received + timedelta(days=56)
assert prescribed_end == date(2026, 3, 3)

print("recheck ok")
print("unclaimed", two, five, nine, ten, pay_by, forty, year_end_40, hundred)
print("complaint", received, prescribed_end)
