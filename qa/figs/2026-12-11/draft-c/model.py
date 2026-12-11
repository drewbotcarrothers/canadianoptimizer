"""Arithmetic for the 2026-12-11 draft-c benefit examples.

Sources (read 2026-12-11):
- gov.bc.ca B.C. family benefit: annual maximums 1750 / 1100 / 900,
  floors 775 / 750 / 725, thresholds 30176 and 96562, reduction 4 percent
  of the family total.
- CRA British Columbia page: monthly maximums 145.83, 41.66, 91.66, 75
  and monthly floors 64.58, 62.50, 60.41.
- alberta.ca: 15 percent of family employment income over 2760 until the
  working maximum; two-child July 2026-June 2027 maximums base 2293 and
  working 1494; four-or-more 3821 and 2061.
- CRA Alberta page: first-child base 1529 ($127.41 a month) and 764;
  working 782 and 712 for the first two children.
- Guide T4114: combined Alberta maximum 5882.
- Alberta 2025 tax package: the annual amount is split into four payments.

The phase-out percentage above 28116 / 47115 is not on those pages and is
not computed here. Illustration incomes are chosen inputs, not observations.
"""

from decimal import Decimal as D


def money(n: D) -> str:
    return f"{n:.2f}"


# --- B.C. family benefit, two children, not a single parent ---
bc_max = D("1750") + D("1100")  # 2850
bc_floor = D("775") + D("750")  # 1525
bc_income = D("40076")
bc_excess = bc_income - D("30176")  # 9900
bc_reduction = bc_excess * D("0.04")  # 396
bc_annual = bc_max - bc_reduction  # 2454
bc_monthly = bc_annual / 12  # 204.50
bc_gap = bc_max - bc_floor  # 1325
bc_span = bc_gap / D("0.04")  # 33125
bc_floor_income = D("30176") + bc_span  # 63301
bc_to_zero = bc_floor / D("0.04")  # 38125
bc_zero_income = D("96562") + bc_to_zero  # 134687
cra_first_annual = D("145.83") * 12  # 1749.96
cra_first_gap = D("1750") - cra_first_annual  # 0.04
cra_single_annual = D("41.66") * 12  # 499.92
cra_single_gap = D("500") - cra_single_annual  # 0.08
single_parent_one_child = D("1750") + D("500")  # 2250
cra_single_parent_monthly_sum = (D("145.83") + D("41.66")) * 12  # 2249.88
single_parent_gap = single_parent_one_child - cra_single_parent_monthly_sum  # 0.12

assert bc_max == D("2850")
assert bc_floor == D("1525")
assert bc_excess == D("9900")
assert bc_reduction == D("396")
assert bc_annual == D("2454")
assert bc_monthly == D("204.50")
assert bc_gap == D("1325")
assert bc_span == D("33125")
assert bc_floor_income == D("63301")
assert bc_to_zero == D("38125")
assert bc_zero_income == D("134687")
assert cra_first_annual == D("1749.96")
assert cra_first_gap == D("0.04")
assert cra_single_annual == D("499.92")
assert cra_single_gap == D("0.08")
assert single_parent_one_child == D("2250")
assert cra_single_parent_monthly_sum == D("2249.88")
assert single_parent_gap == D("0.12")
assert bc_annual > bc_floor

# --- Alberta, two children, below both reduction thresholds ---
ab_employment = D("6760")
ab_excess = ab_employment - D("2760")  # 4000
ab_working = ab_excess * D("0.15")  # 600
ab_working_max = D("1494")
ab_base = D("2293")
ab_annual = ab_base + ab_working  # 2893
ab_quarter = ab_annual / 4  # 723.25
ab_phase_span = ab_working_max / D("0.15")  # 9960
ab_phase_income = D("2760") + ab_phase_span  # 12720
ab_two_base_from_cra = D("1529") + D("764")  # 2293
ab_two_working_from_cra = D("782") + D("712")  # 1494
ab_combined_top = D("3821") + D("2061")  # 5882
ab_first_monthly = D("127.41") * 12  # 1528.92
ab_first_gap = D("1529") - ab_first_monthly  # 0.08

assert ab_excess == D("4000")
assert ab_working == D("600")
assert ab_working < ab_working_max
assert ab_annual == D("2893")
assert ab_quarter == D("723.25")
assert ab_phase_span == D("9960")
assert ab_phase_income == D("12720")
assert ab_two_base_from_cra == ab_base
assert ab_two_working_from_cra == ab_working_max
assert ab_combined_top == D("5882")
assert ab_first_monthly == D("1528.92")
assert ab_first_gap == D("0.08")
assert D("20000") < D("28116")
assert D("20000") < D("47115")
assert ab_phase_income < D("28116")

print("bc", money(bc_annual), money(bc_monthly), money(bc_floor_income), money(bc_zero_income))
print("ab", money(ab_annual), money(ab_quarter), money(ab_phase_income), money(ab_combined_top))
print("ok")
