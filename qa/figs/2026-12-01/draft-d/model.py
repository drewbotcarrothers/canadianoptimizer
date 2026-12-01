#!/usr/bin/env python3
"""Arithmetic for derived figures in the 2026-12-01 drafter D posts.

Published inputs, read December 1, 2026:
- Sickness and caregiving rate: 55%
- 2026 weekly maximum: $729
- Week caps: sickness 26; compassionate care 26; child 35; adult 15
- Working while on claim: keep 50 cents per dollar earned, up to 90% of previous weekly earnings
- Premium Reduction Program, same week: deduct the sick pay in full

Illustration inputs (not from a file): weekly earnings $900; sick pay $200;
caregiver split 18 and 8 weeks; rejected splits 16+16, 20+20, and 10+10.
"""


def money(n):
    return round(n, 2)


E = 900  # example average insurable weekly earnings
RATE = 0.55
CAP = 729
WEEK = money(RATE * E)  # 495
assert WEEK == 495

SICK_WEEKS = 26
CHILD_WEEKS = 35
ADULT_WEEKS = 15

assert money(WEEK * SICK_WEEKS) == 12870
assert money(WEEK * CHILD_WEEKS) == 17325
assert money(WEEK * ADULT_WEEKS) == 7425
assert money(CAP * SICK_WEEKS) == 18954
assert money(CAP * CHILD_WEEKS) == 25515
assert money(CAP * ADULT_WEEKS) == 10935

SICK_PAY = 200
CAP90 = money(0.90 * E)  # 810
assert CAP90 == 810
assert SICK_PAY < CAP90
HALF = money(SICK_PAY * 0.50)  # 100
assert HALF == 100
NON_PRP = money(WEEK - HALF)  # 395
assert NON_PRP == 395
NON_PRP_CASH = money(NON_PRP + SICK_PAY)  # 595
assert NON_PRP_CASH == 595
PRP = money(WEEK - SICK_PAY)  # 295
assert PRP == 295

A_WEEKS = 18
B_WEEKS = 8
assert A_WEEKS + B_WEEKS == SICK_WEEKS
assert money(WEEK * A_WEEKS) == 8910
assert money(WEEK * B_WEEKS) == 3960
assert money(WEEK * A_WEEKS + WEEK * B_WEEKS) == 12870

assert 16 + 16 == 32
assert 32 - 26 == 6
assert 20 + 20 == 40
assert 40 > 35
assert 10 + 10 == 20
assert 20 > 15

print("model ok")
print(
    {
        "week": WEEK,
        "26_at_495": 12870,
        "35_at_495": 17325,
        "15_at_495": 7425,
        "26_at_729": 18954,
        "35_at_729": 25515,
        "15_at_729": 10935,
        "non_prp_ei": NON_PRP,
        "non_prp_cash": NON_PRP_CASH,
        "prp_ei": PRP,
        "share_18": 8910,
        "share_8": 3960,
    }
)
