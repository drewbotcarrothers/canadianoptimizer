"""Arithmetic for derived figures in the 2026-12-03 part E drafts.

Sourced inputs are copied from pages read on December 3, 2026.
Example inputs are labelled illustration earnings, not a statement of contributions.
"""

# CPP enhancement: combined employee/employer rate, CRA payroll table.
rate_2018 = 4.95
rate_2023 = 5.95
first_additional_gap = round(rate_2023 - rate_2018, 2)
assert first_additional_gap == 1.00

# Inclusive calendar years. 2019 is the first enhanced year on the Service Canada page.
years_through_2046 = 2046 - 2019 + 1
assert years_through_2046 == 28
fortieth_calendar_year = 2019 + 39
assert fortieth_calendar_year == 2058

# Credit split: twice the Year's Basic Exemption on the CRA payroll table.
ybe = 3500
twice_ybe = 2 * ybe
assert twice_ybe == 7000

# Service Canada case study, 1985 row. The after-split cell prints 18800.
john_1985 = 23400
maria_1985 = 14200
sum_1985 = john_1985 + maria_1985
half_1985 = sum_1985 / 2
assert sum_1985 == 37600
assert half_1985 == 18800

# Labelled example, Pat and Quinn. Not unadjusted pensionable earnings.
pat_2014, quinn_2014 = 40000, 20000
pat_2015, quinn_2015 = 10000, 0
pat_2016, quinn_2016 = 2000, 2000
pat_2017, quinn_2017 = 60000, 50000

def half(a, b):
    return (a + b) / 2

assert half(pat_2014, quinn_2014) == 30000
assert half(pat_2015, quinn_2015) == 5000
assert pat_2016 + quinn_2016 == 4000
assert (pat_2016 + quinn_2016) <= twice_ybe
assert half(pat_2017, quinn_2017) == 55000
assert pat_2014 - 30000 == 10000
assert pat_2015 - 5000 == 5000
assert pat_2017 - 55000 == 5000

print("model ok")
