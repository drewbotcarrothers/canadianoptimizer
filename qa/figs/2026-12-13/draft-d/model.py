"""Arithmetic for the 2026-12-13 draft-d posts.

Room-rental dollars are an illustration (example), not sourced inputs.
Short-term figures are the CRA tax tip's printed results. The products
below are a check that those printed results match the tip's own inputs.
They are not extra amounts published on the page.
"""

# Illustration: one room of eight. Labelled example in the post.
tax = 3200
insurance = 1200
utilities = 2400
shared = tax + insurance + utilities  # 6800
one_room = shared / 8  # 850
personal = shared - one_room  # 5950
lock = 180
ads = 90
deductible = one_room + lock + ads  # 1120
rent = 6000
net = rent - deductible  # 4880

assert shared == 6800
assert one_room == 850
assert personal == 5950
assert deductible == 1120
assert net == 4880

# CRA tax tip, 2025 example. Printed results, checked against the inputs the tip prints.
nights = 300
rate = 250
revenue = nights * rate  # tip prints $75,000
expenses = 60_000
noncompliant_days = 181
short_term_days = 365
raw_denied = expenses * noncompliant_days / short_term_days  # 29753.4246...
denied_as_tip_prints = 29_753
deductible_as_tip_prints = expenses - denied_as_tip_prints  # 30247
profit_as_tip_prints = revenue - deductible_as_tip_prints  # 44753
compliant_profit = revenue - expenses  # 15000
compliant_days = 184
assert revenue == 75_000
assert noncompliant_days + compliant_days == short_term_days
assert round(raw_denied) == denied_as_tip_prints
assert deductible_as_tip_prints == 30_247
assert profit_as_tip_prints == 44_753
assert compliant_profit == 15_000

print("model ok", {"room_net": net, "str_denied_unrounded": raw_denied})
