"""Arithmetic for derived figures in the 2026-12-14 draft-e posts.
The checker re-does this. Do not treat the output as a premium quote.
"""

# rental-property-insurance-canada
# Illustration premium, labelled in the post. Not a CRA figure and not a quote.
premium = 1500
# Guide T4036 (2025): 4 rooms of a 10-room house => 40 percent of whole-building expenses such as insurance.
rental_share_rate = 0.40
rental_deduction = premium * rental_share_rate  # 600
personal_portion = premium - rental_deduction  # 900
assert rental_deduction == 600
assert personal_portion == 900
print("rental deduction", rental_deduction)
print("personal portion", personal_portion)

# joint-vs-individual-life-insurance-canada has no derived rows.
# Assuris prints $1,350,000 as 90 percent of $1,500,000 on its term-life page.
# That product is sourced, not recomputed here.
print("assuris published check", 1_500_000 * 0.90)
