#!/usr/bin/env python3
"""Independent arithmetic for derived figures, 2026-12-02 part B.
Not the drafter's model.py. Prints each derived value the posts use.
"""
from datetime import date, timedelta

def money(n):
    return f"${n:,.0f}" if float(n).is_integer() else f"${n:,.2f}"

# LLP illustration: one $10,000 withdrawal, one-tenth rule, then the
# repayment page's instruction to divide the remaining balance by years left.
withdrawal = 10_000
minimum = withdrawal / 10
assert minimum == 1_000
extra = 2_800
balance_after_extra = withdrawal - extra
assert balance_after_extra == 7_200
years_left_after_first = 9
later = balance_after_extra / years_left_after_first
assert later == 800
assert extra + years_left_after_first * later == withdrawal

missed = 1_000
balance_after_miss = withdrawal - missed
assert balance_after_miss == 9_000
assert balance_after_miss / years_left_after_first == 1_000

# GST illustration quarters. Four-quarter windows, not a rolling 12-month guess.
q = {
    "2025-Q4": 4_200,
    "2026-Q1": 6_800,
    "2026-Q2": 7_400,
    "2026-Q3": 8_900,
    "2026-Q4": 5_600,
    "2027-Q1": 9_100,
}
order = list(q)
windows = {}
for i, key in enumerate(order):
    window = order[max(0, i - 3) : i + 1]
    windows[key] = sum(q[k] for k in window)
assert windows["2026-Q1"] == 11_000
assert windows["2026-Q2"] == 18_400
assert windows["2026-Q3"] == 27_300
assert windows["2026-Q4"] == 28_700  # calendar 2026, still not over 30,000
assert windows["2027-Q1"] == 31_000  # first total over 30,000
assert max(q.values()) < 30_000

# Single-quarter illustration, separate from the four-quarter path.
assert 18_000 + 13_500 == 31_500
may27 = date(2027, 5, 27)
assert may27 + timedelta(days=29) == date(2027, 6, 25)

# Four-quarter path: effective date May 4, 2027, then the examples' 29-day
# registration sentence counted from that date.
may4 = date(2027, 5, 4)
assert may4 + timedelta(days=29) == date(2027, 6, 2)

print("LLP minimum", money(minimum))
print("LLP extra path", money(balance_after_extra), money(later))
print("LLP missed path", money(balance_after_miss))
print("GST windows", {k: money(v) for k, v in windows.items()})
print("single-quarter total", money(31_500), "register by", date(2027, 6, 25).isoformat())
print("four-quarter register by", date(2027, 6, 2).isoformat())
print("recheck ok")
