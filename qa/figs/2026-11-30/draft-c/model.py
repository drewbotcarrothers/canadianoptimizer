"""Arithmetic behind the derived figures in the 2026-11-30 draft-c posts.

Inputs are figures read on November 30, 2026 from:
- Government of Canada, estimating-amounts (CESG 20% of the first $2,500 = $500,
  catch-up 20% of contributions up to $5,000 = $1,000, lifetime $7,200,
  additional $100 or $50, chart years $600 and $550, CLB $500 + $100 through age 15 = $2,000)
- Government of Canada, CPP payment amounts (January 2026 maximums and July 2026 averages)
"""

def eq(actual, expected, label):
    if round(actual, 2) != round(expected, 2):
        raise SystemExit(f"{label}: {actual} != {expected}")


# RESP grant patterns
eq(14 * 500, 7000, "basic years before remainder")
eq(7200 - 7000, 200, "basic remainder")
eq(200 / 0.20, 1000, "contribution that earns the last $200")
eq(14 * 2500 + 1000, 36000, "high-income contributions to collect $7,200")
eq(600 * 12, 7200, "low-income chart year times 12")
eq(12 * 2500, 30000, "low-income contributions")
eq(36000 - 30000, 6000, "contribution difference")
eq(550 * 13, 7150, "middle-band full years")
eq(7200 - 7150, 50, "middle-band remainder")
eq(13 * 2500, 32500, "middle-band contributions before the partial year")
eq(7 * 1000, 7000, "seven catch-up years")
eq(7 * 5000 + 1000, 36000, "catch-up contributions from the year the child turns 10")
eq(3 * 1000, 3000, "three open years at the catch-up ceiling")
eq(3 * 5000, 15000, "contributions in those three years")
eq(7200 - 3000, 4200, "CESG left uncollected after a start at 15")
eq(500 + 15 * 100, 2000, "CLB from the first year through age 15")
eq(7200 + 2000, 9200, "example low-income federal total, grant plus bond")

# CPP survivor amounts
eq(1507.65 * 0.60, 904.59, "60% of the January 2026 retirement maximum")
eq(803.54 * 12, 9642.48, "under-65 survivor maximum, annualized")
eq(904.59 * 12, 10855.08, "65+ survivor maximum, annualized")
eq(555.70 * 12, 6668.40, "under-65 average, annualized")
eq(336.91 * 12, 4042.92, "65+ average, annualized")
eq(1531.56 * 12, 18378.72, "combined retirement maximum, annualized")
eq(1756.14 * 12, 21073.68, "combined disability maximum, annualized")
eq(1086.16 * 12, 13033.92, "combined retirement average, annualized; not printed in the post")
eq(307.81 * 2, 615.62, "two children at the flat rate")
eq(803.54 + 307.81, 1111.35, "spouse maximum under 65 plus one child")
eq(307.81 * 12, 3693.72, "child flat rate, annualized")
eq(153.91 * 12, 1846.92, "part-time student rate, annualized")
eq(2500 + 2500, 5000, "death benefit basic plus top-up, as the page states")

print("model.py: all derived figures match")
