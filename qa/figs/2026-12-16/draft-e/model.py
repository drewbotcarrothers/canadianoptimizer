"""Arithmetic for the 2026-12-15 draft-e Canada child benefit posts.

Official inputs are the CRA how-much page figures read December 15, 2026
(July 2026 to June 2027, one child under 6, 2025 adjusted family net income).
Halves are rounded half-up to the nearest cent.
"""

from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")


def money(value: Decimal) -> Decimal:
    return value.quantize(CENT, rounding=ROUND_HALF_UP)


# CRA published example: AFNI $45,000, one child under 6.
AFNI = Decimal("45000")
THRESHOLD = Decimal("38237")
RATE = Decimal("0.07")
MAX_UNDER_6 = Decimal("8157")

income_over = AFNI - THRESHOLD  # 6763
reduction = income_over * RATE  # 473.41
full_at_45000 = MAX_UNDER_6 - reduction  # 7683.59

assert income_over == Decimal("6763")
assert reduction == Decimal("473.41")
assert full_at_45000 == Decimal("7683.59")

# Shared custody: 50% of each parent's own full-time amount.
rowan_half = money(full_at_45000 / 2)  # 3841.80
priya_full = MAX_UNDER_6  # income under the threshold, no reduction
priya_half = money(priya_full / 2)  # 4078.50
combined_shared = rowan_half + priya_half  # 7920.30

assert rowan_half == Decimal("3841.80")
assert priya_half == Decimal("4078.50")
assert combined_shared == Decimal("7920.30")

if __name__ == "__main__":
    print("income_over", income_over)
    print("reduction", reduction)
    print("full_at_45000", full_at_45000)
    print("rowan_half", rowan_half)
    print("priya_half", priya_half)
    print("combined_shared", combined_shared)
