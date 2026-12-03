"""Arithmetic for the 2026-12-03 draft D posts. Not a source of rates.

Inputs are figures printed on Service Canada pages read 2026-12-03.
Products are what the posts call "our arithmetic".
"""

full_65 = 762.50  # Oct-Dec 2026 full OAS, ages 65-74
full_75 = 838.75  # Oct-Dec 2026 full OAS, ages 75+

assert round(full_65 * 0.10, 2) == 76.25
assert round(full_65 + 76.25, 2) == full_75
assert round(full_65 * 12, 2) == 9150
assert round(full_75 * 12, 2) == 10065
assert round(10065 - 9150, 2) == 915
assert round(76.25 * 12, 2) == 915

# 2025 recovery period full-repayment incomes
assert 157923 - 152062 == 5861
assert round(5861 * 0.15, 2) == 879.15
# 2026 recovery period, final Oct-Dec figures
assert 161320 - 155320 == 6000
assert round(6000 * 0.15, 2) == 900.00

# partial illustration, left unrounded where the product is not a whole cent
half = full_65 * 0.5
assert half == 381.25
ten = half * 0.10
assert ten == 38.125
assert half + ten == 419.375
assert full_75 * 0.5 == 419.375

# residence histories times the 65-74 maximum
histories = {
    10: 190.625,
    12: 228.75,
    16: 305.00,
    20: 381.25,
    28: 533.75,
    40: 762.50,
}
for years, expected in histories.items():
    got = full_65 * (years / 40)
    assert got == expected, (years, got, expected)

# recovery-tax page's own reference example, restated not invented
assert 100000 - 93454 == 6546
assert round(6546 * 0.15, 2) == 981.90

print("model.py ok")
print("annual gap", 915)
print("2025 ceiling gap", 5861, "x15%", round(5861 * 0.15, 2))
print("2026 ceiling gap", 6000, "x15%", round(6000 * 0.15, 2))
print("histories", {y: full_65 * (y / 40) for y in histories})
