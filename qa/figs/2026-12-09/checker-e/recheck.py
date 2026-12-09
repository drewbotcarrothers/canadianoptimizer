#!/usr/bin/env python3
"""Independent arithmetic for derived figures, 2026-12-09 checker e.

Does not import or call the drafter's model.py. Illustration inputs are the
labelled example amounts in the posts. The 14% and 55% rates are the sourced
rates confirmed on the CRA 2026 brackets page and the EI sickness amount page.
"""

def money(n):
    return round(n + 0.0, 2)

# long-term-disability-benefits-taxable-canada
monthly = 2000  # labelled illustration
months = 12
received = money(monthly * months)
contrib = 7200  # labelled illustration
included_shared = money(received - contrib)
federal = 0.14  # 2026 federal first bracket, CRA rates page
tax_employer = money(received * federal)
tax_shared = money(included_shared * federal)

assert received == 24000
assert included_shared == 16800
assert tax_employer == 3360
assert tax_shared == 2352
assert received <= 58523  # illustration slice stays inside the 14% bracket by assumption

# short-term-disability-vs-ei-sickness-canada
weekly = 1040  # labelled illustration
ei_rate = 0.55  # Service Canada sickness amount page
ei_week = money(weekly * ei_rate)
weeks_off = 20
no_plan = money(weeks_off * ei_week)
booklet = 700  # labelled illustration
booklet_weeks = 8
plan_pay = money(booklet_weeks * booklet)
ei_weeks_after = 12
ei_after = money(ei_weeks_after * ei_week)
combined = money(plan_pay + ei_after)
half_sick = money(booklet * 0.50)  # exception page: 50 cents per dollar
ei_left = money(ei_week - half_sick)
week_total = money(booklet + ei_left)

assert ei_week == 572
assert no_plan == 11440
assert plan_pay == 5600
assert ei_after == 6864
assert combined == 12464
assert half_sick == 350
assert ei_left == 222
assert week_total == 922
assert ei_week < 729  # under the 2026 ceiling on the amount page
assert weeks_off <= 26
assert booklet_weeks + ei_weeks_after == weeks_off

print("recheck ok")
print({
    "received": received,
    "included_shared": included_shared,
    "tax_employer": tax_employer,
    "tax_shared": tax_shared,
    "ei_week": ei_week,
    "no_plan": no_plan,
    "plan_pay": plan_pay,
    "ei_after": ei_after,
    "combined": combined,
    "half_sick": half_sick,
    "ei_left": ei_left,
    "week_total": week_total,
})
