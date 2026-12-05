"""Arithmetic for the 2026-12-05 draft-a illustrations.

Illustration dollars are labelled examples in the posts. They are not
published CRA amounts. The only derived published-rate figure is the
multigenerational credit cap at the consolidated 14 percent rate.
"""

# --- Selling a rental: illustration sale ---
sale_price = 760_000
land_share = 30 / 100
building_share = 70 / 100
land_proceeds = sale_price * land_share  # 228_000
building_proceeds = sale_price * building_share  # 532_000
outlays = 40_000
land_outlays = outlays * land_share  # 12_000
building_outlays = outlays * building_share  # 28_000
land_acb = 180_000
building_cost = 420_000
cca_claimed = 70_000
ucc_open = building_cost - cca_claimed  # 350_000
land_gain = land_proceeds - land_acb - land_outlays  # 36_000
building_gain = building_proceeds - building_cost - building_outlays  # 84_000
total_gain = land_gain + building_gain  # 120_000
taxable_gain = total_gain / 2  # 60_000, one half under section 38
net_building_proceeds = building_proceeds - building_outlays  # 504_000
class_subtraction = min(net_building_proceeds, building_cost)  # 420_000
class_balance = ucc_open - class_subtraction  # -70_000
recapture = -class_balance  # 70_000
included = taxable_gain + recapture  # 130_000

assert land_proceeds == 228_000
assert building_proceeds == 532_000
assert land_outlays == 12_000
assert building_outlays == 28_000
assert ucc_open == 350_000
assert land_gain == 36_000
assert building_gain == 84_000
assert total_gain == 120_000
assert taxable_gain == 60_000
assert net_building_proceeds == 504_000
assert class_subtraction == 420_000
assert class_balance == -70_000
assert recapture == 70_000
assert included == 130_000

# Reserve cap in the year of sale, from section 40: (1/5) * gain * (4 - 0) = 4/5.
# Not used as a dollar in the illustration, which assumes full payment.
reserve_cap_year_of_sale = (1 / 5) * total_gain * 4
assert reserve_cap_year_of_sale == 96_000

# --- Secondary suite: floor-area illustration ---
house_m2 = 160
suite_m2 = 40
share = suite_m2 / house_m2  # 0.25
shared = 4_800 + 1_600 + 2_000 + 14_000  # 22_400
rental_share = shared * share  # 5_600
suite_only = 900
deductible = rental_share + suite_only  # 6_500
rent = 14_400
net = rent - deductible  # 7_900
assert shared == 22_400
assert rental_share == 5_600
assert deductible == 6_500
assert net == 7_900

# Consolidated subsection 117(2) lowest rate for years after 2024 is 14%.
# Section 122.92 cap is $50,000. Product is the arithmetic of those two
# sourced figures, not a CRA web-page maximum for a named benefit year.
mhrtc_cap = 50_000
lowest_rate = 14 / 100
mhrtc_at_cap = mhrtc_cap * 14 // 100  # 7_000
assert mhrtc_at_cap == 7_000

print("model ok", {"included": included, "suite_net": net, "mhrtc_at_cap": mhrtc_at_cap})
