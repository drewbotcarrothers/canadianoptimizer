"""Arithmetic for ei-overpayment-benefit-repayment-canada.

Official inputs, read December 3, 2026:
- CRA line 23500: 2025 EI repayment threshold 82125; T4E box 7 rate 30 percent.
- CRA payroll table: maximum insurable earnings 65700 (2025), 68900 (2026), 70800 (2027).
- Employment Insurance Act section 145: repay 30 percent of the lesser of included
  benefits and the excess of income over 1.25 times that year's maximum insurable earnings.

Illustration incomes and benefit amounts are made up.
"""

def repayment(income, regular_benefits, threshold, rate=0.30):
    if income <= threshold or regular_benefits <= 0:
        return 0.0
    excess = income - threshold
    base = min(regular_benefits, excess)
    return round(base * rate, 2)

assert 65700 * 1.25 == 82125
assert 68900 * 1.25 == 86125
assert 70800 * 1.25 == 88500
assert 90000 - 82125 == 7875
assert repayment(90000, 8000, 82125) == 2362.50
assert 100000 - 82125 == 17875
assert repayment(100000, 20000, 82125) == 5362.50
assert repayment(100000, 4000, 82125) == 1200.00
assert repayment(70000, 8000, 82125) == 0.0
assert 90000 - 86125 == 3875
assert repayment(90000, 8000, 86125) == 1162.50
print("model ok")
