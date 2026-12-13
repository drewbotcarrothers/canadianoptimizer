"""Independent arithmetic for the 2026-12-13 checker-d pass.

Does not import the drafter's model.py. Room dollars are an illustration.
Short-term dollar results are the CRA tax tip's printed figures; this script
checks that those printed results follow the tip's own inputs.
"""
from decimal import Decimal, ROUND_HALF_UP

# Illustration labelled in renting-a-room-tax-canada: one room of eight.
tax = 3200
insurance = 1200
utilities = 2400
shared = tax + insurance + utilities
one_room = shared // 8
personal = shared - one_room
lock = 180
ads = 90
deductible = one_room + lock + ads
rent = 6000
net = rent - deductible

assert shared == 6800
assert one_room == 850
assert personal == 5950
assert deductible == 1120
assert net == 4880

# CRA tax tip, January 22, 2025, 2025 example. Inputs the tip prints.
nights = 300
rate = 250
revenue = nights * rate
expenses = 60_000
noncompliant_days = 181
compliant_days = 184
short_term_days = 365
# Jan 1-Jun 30 2025 is 181 days; Jul 1-Dec 31 2025 is 184. 2025 is not a leap year.
assert noncompliant_days + compliant_days == short_term_days
raw = Decimal(expenses) * Decimal(noncompliant_days) / Decimal(short_term_days)
denied_rounded = int(raw.quantize(Decimal("1"), rounding=ROUND_HALF_UP))
assert revenue == 75_000
assert denied_rounded == 29_753
assert expenses - denied_rounded == 30_247
assert revenue - (expenses - denied_rounded) == 44_753
assert revenue - expenses == 15_000
# The tip prints the product as $29,753, which is the half-up dollar of the unrounded product.
assert raw == Decimal(60000 * 181) / Decimal(365)

print("recheck ok", {
    "room_shared": shared,
    "room_one": one_room,
    "room_personal": personal,
    "room_deductible": deductible,
    "room_net": net,
    "str_raw_denied": str(raw),
    "str_denied_rounded": denied_rounded,
})
