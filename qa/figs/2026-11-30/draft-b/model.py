"""Arithmetic for the 2026-11-30 draft-b posts.
Inputs are figures read on official pages on 2026-11-30.
Outputs are what the posts print as our own calculations.
"""

# --- RDSP grant, 2026, ESDC how-much page ---
# Income <= 117045: $3 per $1 on first $500, $2 per $1 on next $1000. Annual max $3500.
# Income > 117045: $1 per $1 on first $1000. Annual max $1000.
# Bond, ESDC cutoffs + Canada Disability Savings Act s. 7(4):
#   <= 38237: 1000
#   > 38237 and < 58523: 1000 - 1000 * (A-38237)/(58523-38237), nearest cent, ties up
#   >= 58523: 0

def grant(income, contribution):
    if income <= 117_045:
        first = min(contribution, 500)
        second = min(max(contribution - 500, 0), 1000)
        return 3 * first + 2 * second
    return min(contribution, 1000)


def bond(income):
    lo, hi = 38_237, 58_523
    if income <= lo:
        return 1000.0
    if income >= hi:
        return 0.0
    raw = 1000 - 1000 * (income - lo) / (hi - lo)
    # Act: fraction of a cent rounds to nearest cent, ties to the higher
    cents = raw * 100
    import math
    if abs(cents - math.floor(cents) - 0.5) < 1e-9:
        return (math.floor(cents) + 1) / 100
    return round(raw + 1e-12, 2)


print("midpoint", (38237 + 58523) / 2)
print("span", 58523 - 38237)
rows = [
    (30_000, 0),
    (30_000, 500),
    (30_000, 1_000),
    (30_000, 1_500),
    (48_380, 1_500),
    (80_000, 1_500),
    (150_000, 1_000),
    (150_000, 1_500),
]
for inc, contrib in rows:
    g, b = grant(inc, contrib), bond(inc)
    print(f"income {inc} contrib {contrib} grant {g} bond {b} total {g + b}")

print("lifetime grant years", 70_000 / 3_500)
print("lifetime bond years", 20_000 / 1_000)
print("repay example", 1_000 * 3, 21_000 - 1_000 * 3)

# --- EI parental, 2026 ---
mie = 68_900
weekly_cap_base = mie / 52
print("weekly insurable max", weekly_cap_base)
print("55% and 33% of that", round(weekly_cap_base * 0.55, 2), round(weekly_cap_base * 0.33, 2))
print("published weekly maximums used in totals: 729 and 437")

def line(label, weekly_standard, weekly_extended):
    std35 = 35 * weekly_standard
    ext61 = 61 * weekly_extended
    ext35 = 35 * weekly_extended
    mat = 15 * weekly_standard
    shared_std = 40 * weekly_standard
    shared_ext = 69 * weekly_extended
    be = std35 / weekly_extended
    print(
        f"{label}: wk {weekly_standard}/{weekly_extended} | "
        f"35std {std35} | 61ext {ext61} | 35ext {ext35} | "
        f"gap same35 {std35 - ext35} | be weeks {be:.4f} | "
        f"mat15 {mat} | birth std {mat + std35} | birth ext {mat + ext61} | "
        f"share {shared_std} vs {shared_ext}"
    )

line("example 800", 800 * 0.55, 800 * 0.33)
line("example 1000", 1000 * 0.55, 1000 * 0.33)
line("published max", 729, 437)
print("below-cap breakeven weeks", 35 * 0.55 / 0.33)
