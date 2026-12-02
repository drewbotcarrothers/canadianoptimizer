"""Arithmetic for derived figures in the December 2, 2026 part B drafts.

LLP illustration: one $10,000 withdrawal in 2026, minimum repayment is one-tenth.
GST illustration: uneven quarters; four-quarter totals; a single-quarter crossing date.
"""
from datetime import date, timedelta

withdrawal = 10_000
minimum = withdrawal / 10
assert minimum == 1_000

extra = 2_800
balance_after_extra = withdrawal - extra
assert balance_after_extra == 7_200
later = balance_after_extra / 9
assert later == 800
assert extra + 9 * later == withdrawal

missed_inclusion = 1_000
balance_after_miss = withdrawal - missed_inclusion
assert balance_after_miss == 9_000
assert balance_after_miss / 9 == 1_000

# CRA's own early-repayment example, stated on the repayment page: 1000 - 600 = 400.
assert 1_000 - 600 == 400

# Freelancer quarters, revenue before GST.
q4_2025 = 4_200
q1_2026 = 6_800
q2_2026 = 7_400
q3_2026 = 8_900
q4_2026 = 5_600
q1_2027 = 9_100

through_q1_2026 = q4_2025 + q1_2026
assert through_q1_2026 == 11_000
through_q2_2026 = through_q1_2026 + q2_2026
assert through_q2_2026 == 18_400
through_q3_2026 = through_q2_2026 + q3_2026
assert through_q3_2026 == 27_300

calendar_2026 = q1_2026 + q2_2026 + q3_2026 + q4_2026
assert calendar_2026 == 28_700

ending_march_2027 = q2_2026 + q3_2026 + q4_2026 + q1_2027
assert ending_march_2027 == 31_000
assert calendar_2026 - q1_2026 + q1_2027 == ending_march_2027

# Single-quarter illustration.
assert 18_000 + 13_500 == 31_500
# 29 days after May 27, 2027.
assert date(2027, 5, 27) + timedelta(days=29) == date(2027, 6, 25)

print("model ok")
