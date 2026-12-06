"""Arithmetic for the December 6, 2026 illustration figures.

Rates are the sourced percentages. The wage bases are labelled illustrations.
"""

WAGE = 52_000
assert round(WAGE * 0.04, 2) == 2_080
assert round(WAGE * 0.06, 2) == 3_120
assert round(WAGE * 0.08, 2) == 4_160
assert round(WAGE * 0.02, 2) == 1_040  # Manitoba top-up, 4% brought to 6%
assert 2_080 + 1_040 == 3_120

WEEK = 860
DAY = WEEK / 5
assert DAY == 172
NOTICE = 4 * WEEK
assert NOTICE == 3_440
FED_SEVERANCE_DAYS = 4 * 2  # two days per completed year
assert FED_SEVERANCE_DAYS == 8
FED_SEVERANCE = 8 * DAY
assert FED_SEVERANCE == 1_376
FIVE_DAYS = 5 * DAY
assert FIVE_DAYS == 860
assert FED_SEVERANCE > FIVE_DAYS
assert NOTICE + FED_SEVERANCE == 4_816
assert round(NOTICE * 0.04, 2) == 137.60  # Ontario four per cent on termination pay
EIGHT_WEEKS = 8 * WEEK
assert EIGHT_WEEKS == 6_880
assert EIGHT_WEEKS / 8 == WEEK

print("model ok")
