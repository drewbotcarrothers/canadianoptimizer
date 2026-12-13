"""Arithmetic for the 2026-12-13 draft-e illustrations.

Rates are the CRA figures cited in the posts. Dollar balances are labelled
illustrations, not a reader's assessment.

TFSA excess tax (CRA examples page): 1% of the highest excess in each month
the excess remains, including a month in which the excess is contributed and
withdrawn. No $2,000 grace amount.

Illustration: Nia, no unused TFSA room, $18,000 moved in April.
April through December inclusive is 9 months.
"""

RATE = 0.01
BALANCE = 18_000
MONTHS_APRIL_THROUGH_DECEMBER = 9

monthly = BALANCE * RATE
nine_month_tax = monthly * MONTHS_APRIL_THROUGH_DECEMBER
same_month_tax = monthly * 1
nine_month_rate = RATE * MONTHS_APRIL_THROUGH_DECEMBER

# RRSP cash-out withholding for a resident, amount over $15,000: 30%.
# Withholding is not the final tax. The full withdrawal is income.
RRSP_WITHHOLDING_OVER_15000 = 0.30
withholding = BALANCE * RRSP_WITHHOLDING_OVER_15000

assert monthly == 180
assert nine_month_tax == 1_620
assert same_month_tax == 180
assert nine_month_rate == 0.09
assert withholding == 5_400

print("monthly TFSA tax", monthly)
print("nine-month TFSA tax", nine_month_tax)
print("same-month TFSA tax", same_month_tax)
print("nine-month rate", nine_month_rate)
print("RRSP withholding illustration", withholding)
