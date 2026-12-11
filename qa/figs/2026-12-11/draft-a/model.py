"""Arithmetic for derived figures in the 2026-12-11 draft-a posts.

Sources of inputs are named in the posts. This file only multiplies them.
"""

from decimal import Decimal, ROUND_HALF_UP

def money(n: Decimal) -> str:
    return str(n.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))

# Federal basic personal amount credit at the reduced 2026 amount.
# Indexation chart: $14,829 once net income is at the 33% threshold.
# Lowest rate: 14% (CRA 2026 rates page and Income Tax Act s.117(2) for years after 2024).
reduced_bpa = Decimal("14829")
rate = Decimal("0.14")
reduced_credit = reduced_bpa * rate
assert reduced_credit == Decimal("2076.06")

# Full amount, shown because it matches claim-code K1 of $2,303.28.
full_bpa = Decimal("16452")
full_credit = full_bpa * rate
assert full_credit == Decimal("2303.28")

# Ontario illustration: TD1ON / Table 8.2 basic amount $12,989 times Ontario's lowest 2026 rate 5.05%.
on_bpa = Decimal("12989")
on_rate = Decimal("0.0505")
on_credit = on_bpa * on_rate
assert on_credit == Decimal("655.9445")
assert money(on_credit) == "655.94"

# Quebec abatement illustration.
# 2026 rates page: 14% on taxable income up to $58,523.
# Claim-code K1 for the maximum federal basic personal amount: $2,303.28.
# T2203 Part 2 rate: 16.5%.
bracket_tax = Decimal("58523") * rate
assert bracket_tax == Decimal("8193.22")
basic_federal_tax = bracket_tax - full_credit
assert basic_federal_tax == Decimal("5889.94")
abatement_exact = basic_federal_tax * Decimal("0.165")
assert abatement_exact == Decimal("971.8401")
assert money(abatement_exact) == "971.84"
after = basic_federal_tax - Decimal("971.84")
assert after == Decimal("4918.10")

# Gap the indexation chart prints as the 2026 maximum enhanced amount.
assert full_bpa - reduced_bpa == Decimal("1623")

print("reduced credit", reduced_credit)
print("full credit", full_credit)
print("ontario credit exact", on_credit, "cents", money(on_credit))
print("bracket", bracket_tax)
print("basic federal tax", basic_federal_tax)
print("abatement exact", abatement_exact, "cents", money(abatement_exact))
print("after rounded abatement", after)
