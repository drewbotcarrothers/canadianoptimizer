"""Arithmetic for the December 5, 2026 draft-d illustrations.

Official inputs are not recomputed here. The only derived results are
subtractions and the one-half inclusion applied to labelled example amounts,
plus one addition that ties two printed deduction figures together.
"""

# Departure tax illustration. Example inputs, not a real portfolio.
acb = 40_000
fmv = 90_000
outlays = 0
deemed_gain = fmv - acb - outlays  # 50_000
taxable_gain = deemed_gain * 1 / 2  # 25_000
assert deemed_gain == 50_000
assert taxable_gain == 25_000

# LCGE illustration. Example sale of qualified shares in the 2025 tax year.
proceeds = 1_000_000
cost = 200_000
capital_gain = proceeds - cost  # 800_000
taxable = capital_gain * 1 / 2  # 400_000
formula_room = 625_000  # section 110.6 formula, fraction E = 1
cnil_zero = 0
cnil_alt = 50_000  # assumed illustration balance, not a real T936

def deduction(cnil: int) -> tuple[int, int, int]:
    annual = taxable - 0  # no allowable business investment loss
    cumulative = taxable - cnil
    claim = min(formula_room, annual, cumulative, taxable)
    left_in_income = taxable - claim
    room_left = formula_room - claim
    return claim, left_in_income, room_left

claim0, left0, room0 = deduction(cnil_zero)
claim1, left1, room1 = deduction(cnil_alt)
assert (claim0, left0, room0) == (400_000, 0, 225_000)
assert (claim1, left1, room1) == (350_000, 50_000, 275_000)
further_gains = room0 * 2  # one-half inclusion
assert further_gains == 450_000

# Printed figures. CRA Period 1 deduction plus the Act's transition-year addition.
period1 = 508_418  # line 25400 table, quoted as printed
additional = 116_582  # subsection 110.6(2.2)
assert period1 + additional == 625_000

print("model ok", deemed_gain, taxable_gain, claim0, claim1, further_gains)
