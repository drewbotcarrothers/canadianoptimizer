"""Arithmetic for the 2026-12-15 draft-c illustrations.

Official inputs (read 2026-12-15):
- Eligible gross-up 38% of the actual amount; federal credit 15.0198% of the taxable
  amount or 6/11 of the gross-up. Guide T4015, dividends paid in 2012 and later.
- Other-than-eligible gross-up 15% of the actual amount; federal credit 9.0301% of
  the taxable amount or 9/13 of the gross-up. Guide T4015, dividends paid in 2019 or later.
- No-slip factors 138% and 115%. CRA lines 12000 and 12010.
- EI chart: line 2 = income test minus 82125; line 4 = 30% of the lesser of
  (box 15 minus box 30) and line 2. 2025 T4E repayment chart.

Illustration inputs are labelled as examples in the posts. They are not a real slip.
"""

from decimal import Decimal, ROUND_HALF_UP


def cents(amount: Decimal) -> Decimal:
    return amount.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


# --- T5 labelled slip ---
box24 = Decimal("1000")
gross_eligible = box24 * Decimal("0.38")
box25 = box24 + gross_eligible
credit_eligible_fraction = gross_eligible * Decimal(6) / Decimal(11)
credit_eligible_percent = box25 * Decimal("0.150198")

box10 = Decimal("200")
gross_other = box10 * Decimal("0.15")
box11 = box10 + gross_other
credit_other_fraction = gross_other * Decimal(9) / Decimal(13)
credit_other_percent = box11 * Decimal("0.090301")

line_12010 = box11
line_12000 = box11 + box25
line_40425 = cents(credit_other_fraction) + cents(credit_eligible_fraction)

box13 = Decimal("240")
box15 = Decimal("80")
line_12100_illustration = box13 + box15  # other worksheet lines zero in the example
joint_half = box15 / 2  # the split the line 12100 page does not require; box 15 here is the $80 joint example only when reused. The post's joint example is a separate $80.

print("eligible gross-up", gross_eligible)
print("box 25", box25)
print("6/11 credit", credit_eligible_fraction, "cents", cents(credit_eligible_fraction))
print("15.0198% credit", credit_eligible_percent, "cents", cents(credit_eligible_percent))
print("other gross-up", gross_other)
print("box 11", box11)
print("9/13 credit", credit_other_fraction, "cents", cents(credit_other_fraction))
print("9.0301% credit", credit_other_percent, "cents", cents(credit_other_percent))
print("line 12010", line_12010)
print("line 12000", line_12000)
print("line 40425", line_40425)
print("line 12100 illustration", line_12100_illustration)

# no-slip factors
print("138% of 1000", box24 * Decimal("1.38"))
print("115% of 200", box10 * Decimal("1.15"))

# --- T4E labelled chart ---
box14 = Decimal("12400")
box18 = Decimal("0")
line_11900 = box14 - box18
box15_ei = Decimal("8000")
box30 = Decimal("0")
line0 = box15_ei - box30
line1 = Decimal("90000")  # illustration line 23400; other adjustments zero
threshold = Decimal("82125")
line2 = line1 - threshold
line3 = min(line0, line2)
line4 = line3 * Decimal("0.30")
print("line 11900", line_11900)
print("line 0", line0)
print("line 2", line2)
print("line 3", line3)
print("line 4", line4)

# alternate mentioned in prose, not reduced to a second dollar result
print("30% of 4000", Decimal("4000") * Decimal("0.30"))
