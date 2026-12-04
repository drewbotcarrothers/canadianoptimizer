"""Arithmetic for the 2026-12-04 draft-a posts. Illustration inputs are labelled as such in the articles.

RRSP excess illustration (Jonah), using the CRA rule:
taxable excess = unused contributions at month-end - deduction limit - 2,000 allowance
monthly tax = 1% of that taxable excess
"""

# Jonah illustration
unused = 23_000
limit = 15_000
allowance = 2_000
taxable = unused - limit - allowance
assert taxable == 6_000
monthly = taxable * 0.01
assert monthly == 60
# March through December inclusive
months = 12 - 3 + 1
assert months == 10
total = monthly * months
assert total == 600

# 90 days after 2026-12-31. 2027 is not a leap year.
jan, feb, mar = 31, 28, 31
assert jan + feb + mar == 90  # March 31 is the 90th day of 2027
print("rrsp illustration ok", taxable, monthly, months, total)
print("t1-ovp due for a 2026 excess: 2027-03-31")
