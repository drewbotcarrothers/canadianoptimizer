"""Arithmetic for derived figures in the 2026-12-09 draft-e posts.

Illustration inputs are labelled as examples in the posts. Rates and brackets
are the sourced figures named in the comments. Run: python3 model.py
"""

# Post: long-term-disability-benefits-taxable-canada
# Illustration monthly benefit and unreported contributions (examples).
monthly = 2000
months = 12
received = monthly * months  # 24000
contrib = 7200
included_shared = received - contrib  # 16800
federal_rate = 0.14  # 2026 first bracket, CRA rates page, on taxable income up to 58523
tax_employer_paid = round(received * federal_rate, 2)  # 3360
tax_shared = round(included_shared * federal_rate, 2)  # 2352

# Post: short-term-disability-vs-ei-sickness-canada
weekly_earnings = 1040  # illustration
ei_rate = 0.55  # Service Canada sickness amount page
ei_week = round(weekly_earnings * ei_rate, 2)  # 572
weeks_off = 20
no_plan = round(weeks_off * ei_week, 2)  # 11440
booklet_week = 700  # illustration assumption
booklet_weeks = 8
plan_pay = booklet_weeks * booklet_week  # 5600
ei_weeks_after = 12
ei_after = round(ei_weeks_after * ei_week, 2)  # 6864
combined = plan_pay + ei_after  # 12464
half_sick = round(booklet_week * 0.50, 2)  # 350, exception-page 50-cent rule
ei_left = round(ei_week - half_sick, 2)  # 222
week_total = booklet_week + ei_left  # 922

assert received == 24000
assert included_shared == 16800
assert tax_employer_paid == 3360
assert tax_shared == 2352
assert ei_week == 572
assert no_plan == 11440
assert plan_pay == 5600
assert ei_after == 6864
assert combined == 12464
assert half_sick == 350
assert ei_left == 222
assert week_total == 922
assert ei_week < 729  # under the 2026 ceiling used in the post

print("model ok")
print(
    {
        "received": received,
        "included_shared": included_shared,
        "tax_employer_paid": tax_employer_paid,
        "tax_shared": tax_shared,
        "ei_week": ei_week,
        "no_plan": no_plan,
        "plan_pay": plan_pay,
        "ei_after": ei_after,
        "combined": combined,
        "half_sick": half_sick,
        "ei_left": ei_left,
        "week_total": week_total,
    }
)
