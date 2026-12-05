"""Arithmetic for the 2026-12-05 draft-b posts.

Official inputs are the FCAC down-payment tiers and the Bank Act 80% cap.
Illustration prices, balances and rates are labelled examples in the posts.
"""

# --- gifted down payment: illustration price on the published tiers ---
# FCAC table: 5% of the first $500,000, plus 10% of the portion above $500,000,
# for a price from $500,000 up to $1.5 million.
PRICE = 850_000
FIRST = 500_000
first_slice = 0.05 * FIRST
rest = PRICE - FIRST
second_slice = 0.10 * rest
min_down = first_slice + second_slice
base_loan = PRICE - min_down
ltv = base_loan / PRICE

assert first_slice == 25_000
assert rest == 350_000
assert second_slice == 35_000
assert min_down == 60_000
assert base_loan == 790_000
assert abs(ltv - 0.9294117647058824) < 1e-12

# FCAC's own published examples (not our arithmetic):
# $400,000 * 5% = $20,000
# $600,000: 5% of $500,000 = $25,000; 10% of $100,000 = $10,000; total $35,000
assert 400_000 * 0.05 == 20_000
assert 0.05 * 500_000 + 0.10 * 100_000 == 35_000

# Boundary on FCAC's "$1.5 million or more: 20%" row.
assert 1_500_000 * 0.20 == 300_000

# --- refinance break-even: all rates and balances are illustrations ---
HOME = 640_000
MORTGAGE = 400_000
OTHER_DEBT = 30_000
MORTGAGE_RATE = 0.05
OTHER_RATE = 0.18
# Three months' interest on the mortgage balance at the illustration rate.
# FCAC says the real charge is usually the HIGHER of this and the IRD.
three_months = MORTGAGE * MORTGAGE_RATE * 3 / 12
OTHER_COSTS = 2_000  # illustration; FCAC names fee types and prints no national dollar amount
cash_cost = three_months + OTHER_COSTS
interest_other_year = OTHER_DEBT * OTHER_RATE  # balance held flat; simple annual interest
interest_mortgage_year = OTHER_DEBT * MORTGAGE_RATE
annual_gap = interest_other_year - interest_mortgage_year
monthly_gap = annual_gap / 12
months_covered = cash_cost / monthly_gap  # not an integer

new_loan = MORTGAGE + OTHER_DEBT
new_ltv = new_loan / HOME
cap_80 = 0.80 * HOME
room_before_debts = cap_80 - MORTGAGE

assert three_months == 5_000
assert cash_cost == 7_000
assert interest_other_year == 5_400
assert interest_mortgage_year == 1_500
assert annual_gap == 3_900
assert monthly_gap == 325
assert abs(months_covered - (7000 / 325)) < 1e-12
assert 325 * 21 == 6_825
assert cash_cost - 6_825 == 175
assert new_loan == 430_000
assert abs(new_ltv - 0.671875) < 1e-12
assert cap_80 == 512_000
assert room_before_debts == 112_000

print("gift min down", min_down, "loan", base_loan, "ltv", round(ltv, 6))
print("refi cash cost", cash_cost, "monthly gap", monthly_gap, "months", round(months_covered, 4))
print("refi new ltv", new_ltv, "80% cap", cap_80, "room", room_before_debts)
