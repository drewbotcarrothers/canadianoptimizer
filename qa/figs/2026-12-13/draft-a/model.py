"""Arithmetic for derived figures in the 2026-12-13 draft-a posts.

Inputs are the CRA limits table (read 2026-12-13) and Guide T4084's
defined-benefit pension credit: (9 × benefit earned) − 600.
"""

db_2026 = 3932.22  # defined benefit limit, 2026 row
mp_2026 = 35390.00
ympe_2026 = 74600
ympe_2027 = 76700
offset = 600

nine_times = round(db_2026 * 9, 2)
credit = round(nine_times - offset, 2)
earnings_2026 = ympe_2026 * 2.5
earnings_2027 = ympe_2027 * 2.5

assert nine_times == 35389.98
assert credit == 34789.98
assert abs((mp_2026 - nine_times) - 0.02) < 1e-9
assert earnings_2026 == 186500
assert earnings_2027 == 191750

print("nine_times", nine_times)
print("pension_credit", credit)
print("specified_individual_2026", earnings_2026)
print("specified_individual_2027", earnings_2027)
