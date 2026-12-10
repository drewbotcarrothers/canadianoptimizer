"""Arithmetic for the 2026-12-10 draft-a illustrations.

Published inputs are copied from CRA pages read December 10, 2026.
Illustration inputs are labelled assumed slip amounts, not payroll formulas.
"""

# --- T4: Nadia, two slips, 2025 employee CPP ---
# CRA CPP rates table, 2025 row: maximum annual employee and employer contribution.
CPP_2025_EMPLOYEE_MAX = 4034.10
# Assumed box 16 amounts on the illustration slips.
NADIA_BOX16_CEDAR = 2800.00
NADIA_BOX16_BIRCH = 2100.00
NADIA_BOX14_CEDAR = 48000
NADIA_BOX14_BIRCH = 39000

nadia_box16_total = NADIA_BOX16_CEDAR + NADIA_BOX16_BIRCH  # 4900.00
nadia_box14_total = NADIA_BOX14_CEDAR + NADIA_BOX14_BIRCH  # 87000
nadia_cpp_difference = round(nadia_box16_total - CPP_2025_EMPLOYEE_MAX, 2)  # 865.90

assert nadia_box16_total == 4900.00
assert nadia_box14_total == 87000
assert nadia_cpp_difference == 865.90

# --- T4A: Evan, fee and part-time scholarship ---
# CRA line 13010 part-time chart: basic scholarship exemption.
BASIC_SCHOLARSHIP_EXEMPTION = 500.00
EVAN_BOX048 = 6400
EVAN_EXPENSES = 1100
EVAN_BOX105 = 2400
EVAN_TUITION_MATERIALS = 900

evan_net = EVAN_BOX048 - EVAN_EXPENSES  # 5300
# Chart structure on the line 13010 page:
# costs piece = lesser of the award and the fees/materials
costs_piece = min(EVAN_BOX105, EVAN_TUITION_MATERIALS)  # 900
above_costs = EVAN_BOX105 - EVAN_TUITION_MATERIALS  # 1500
basic_applied = min(above_costs, BASIC_SCHOLARSHIP_EXEMPTION)  # 500
evan_exemption = costs_piece + basic_applied  # 1400
evan_taxable = EVAN_BOX105 - evan_exemption  # 1000

assert evan_net == 5300
assert costs_piece == 900
assert above_costs == 1500
assert basic_applied == 500.00
assert evan_exemption == 1400
assert evan_taxable == 1000

# CRA's own Sofia example on the same page, quoted in the post, not reused as ours.
sofia_award = 2000
sofia_fees = 1300
sofia_costs = min(sofia_award, sofia_fees)
sofia_above = sofia_award - sofia_fees
sofia_basic = min(sofia_above, BASIC_SCHOLARSHIP_EXEMPTION)
sofia_exemption = sofia_costs + sofia_basic
sofia_taxable = sofia_award - sofia_exemption
assert sofia_exemption == 1800
assert sofia_taxable == 200

# CRA RC4120's own two-province EI example, quoted in the T4 post.
assert 65700 - 30000 == 35700

print("model ok")
print("nadia cpp difference", nadia_cpp_difference)
print("evan net", evan_net, "exemption", evan_exemption, "taxable", evan_taxable)
