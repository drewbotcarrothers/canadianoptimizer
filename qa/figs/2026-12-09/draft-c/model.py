"""Arithmetic for the 2026-12-09 draft-c illustrations.

Inputs that are not published statistics:
  employee gross annual employment income = 52_000 (illustration)
  workplace wage-loss payment = 500 per week (illustration)
  self-employed last-year business income = 78_000 (illustration)
  repair bill = 8_000 (illustration)

Published inputs used as caps or reductions:
  income-replacement cap B of 400 and optional cap of 1_000
    (FSRA customize page still prints these weekly limits)
  70 per cent and division by 52 (O. Reg. 34/10, ss. 4 and 7)
  DCPD reduction of 500 unless the contract states another amount
    (R.R.O. 1990, Reg. 664, s. 14.1(2))

The Insurance Act does not print the fault multiplication. The shares below
are this page's reading of s. 263(2) and (3): in a two-car incident the
recovery follows the other driver's percentage of fault.
"""

employee_weekly = 52_000 / 52
assert employee_weekly == 1_000
employee_base = 0.70 * employee_weekly
assert employee_base == 700
employee_after_workplace = employee_base - 500
assert employee_after_workplace == 200
employee_benefit_at_400_cap = min(employee_after_workplace, 400)
assert employee_benefit_at_400_cap == 200

self_weekly = 78_000 / 52
assert self_weekly == 1_500
self_base = 0.70 * self_weekly
assert self_base == 1_050
self_benefit_at_400 = min(self_base, 400)
assert self_benefit_at_400 == 400
self_benefit_at_1000 = min(self_base, 1_000)
assert self_benefit_at_1000 == 1_000

repair = 8_000
not_at_fault = repair * 1
half = repair * 0.5
fully = repair * 0
assert (not_at_fault, half, fully) == (8_000, 4_000, 0)
assert not_at_fault - 500 == 7_500
assert half - 500 == 3_500
assert fully == 0

print("model ok", employee_benefit_at_400_cap, self_benefit_at_400, self_benefit_at_1000, half, 7_500, 3_500)
