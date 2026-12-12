"""Arithmetic for derived figures in the 2026-12-12 draft-c CPP posts.

Inputs are the monthly flat rates printed on the Canada.ca children's-benefit
page for 2026, and the two $2,500 pieces printed on the Canada.ca death-benefit
page. This file does not fetch pages. The checker re-does the arithmetic.
"""

FULL = 307.81  # 2026 full flat rate, children's-benefit page
PART = 153.91  # 2026 part-time flat rate, children's-benefit page
BASE = 2500  # death-benefit page, basic amount
TOPUP = 2500  # death-benefit page, possible top-up

assert round(FULL * 12, 2) == 3693.72
assert round(PART * 12, 2) == 1846.92
assert FULL / 2 == 153.905
assert round(FULL + FULL, 2) == 615.62
assert round((FULL + FULL) * 12, 2) == 7387.44
assert BASE + TOPUP == 5000

print("full year", round(FULL * 12, 2))
print("part year", round(PART * 12, 2))
print("half of full", FULL / 2)
print("two benefits a month", round(FULL + FULL, 2))
print("two benefits a year", round((FULL + FULL) * 12, 2))
print("death base plus top-up", BASE + TOPUP)
