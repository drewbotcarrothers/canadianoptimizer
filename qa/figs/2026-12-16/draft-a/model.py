"""Arithmetic for the 2026-12-16 part a posts (statutory holidays, temporary layoffs)."""
from decimal import Decimal

wages, days_worked = Decimal("1800"), 12
assert wages / 20 == Decimal("90")          # federal and Ontario: one-twentieth / divided by 20
assert wages * Decimal("0.05") == Decimal("90")  # Saskatchewan, Manitoba (hours vary) 5%
assert wages / days_worked == Decimal("150")     # BC, AB, NS average day's pay
assert Decimal("150") - Decimal("90") == Decimal("60")

# Temporary layoff windows: weeks times seven.
for weeks, expected in [(13, 91), (26, 182), (52, 364), (35, 245), (78, 546)]:
    print(weeks, weeks * 7, "(post may not use every row)")
assert 13 * 7 == 91   # 13 weeks is 91 days, so Alberta's 90 days trips one day earlier
