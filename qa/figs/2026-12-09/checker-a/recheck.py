#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-09 part-a posts.
Does not import or call the drafter's model. There are no derived rows.
Example arithmetic is recomputed here and must match the labelled illustrations.
"""
from decimal import Decimal, ROUND_HALF_UP

def money(x):
    return Decimal(x).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

# Trillium illustration: about 4 percent of a labelled $40,000, split into four quarters.
income = Decimal("40000")
annual = money(income * Decimal("0.04"))
quarter = money(annual / 4)
assert annual == Decimal("1600.00"), annual
assert quarter == Decimal("400.00"), quarter

# RAMQ published invoice: $60, deductible $21.25, 30 percent of the remainder.
cost = Decimal("60")
ded = Decimal("21.25")
rest = money(cost - ded)
yours = money(rest * Decimal("0.30"))
# 70 percent of 38.75 is 27.125, which rounds to 27.13 on its own.
# The invoice prints 27.12, which is the remainder after the rounded 30 percent share.
independent_70 = money(rest * Decimal("0.70"))
ramq = rest - yours
total = money(ded + yours)
assert rest == Decimal("38.75"), rest
assert yours == Decimal("11.63"), yours
assert independent_70 == Decimal("27.13"), independent_70
assert ramq == Decimal("27.12"), ramq
assert total == Decimal("32.88"), total

# B.C. Garcia walk-through, as the page prints it: 70 percent of $833 is $583.
# 833 * 0.70 = 583.10, and the page rounds that share to $583.
share = money(Decimal("833") * Decimal("0.70"))
assert share == Decimal("583.10")
page_share = Decimal("583")  # the figure the ministry prints
family = Decimal("250") + Decimal("650")
assert family == Decimal("900")

# Newfoundland and Labrador's own example: 5 percent of $30,000.
nl = money(Decimal("30000") * Decimal("0.05"))
assert nl == Decimal("1500.00")

print("recheck.py 2026-12-09 a")
print("derived rows: 0 (nothing to recompute as a derived figure)")
print(f"trillium illustration: {annual} a year, {quarter} a quarter")
print(f"ramq invoice: remainder {rest}, you {yours}, complement {ramq}, independent 70 percent {independent_70}, total {total}")
print(f"bc garcia: exact 70 percent of 833 is {share}; page prints {page_share}; 250+650={family}")
print(f"nl example: 5 percent of 30000 is {nl}")
print("OK")
