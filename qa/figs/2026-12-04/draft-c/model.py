"""Arithmetic for derived figures in the 2026-12-04 draft-c posts.

Federal rates are the 2026 brackets on the CRA current-year page:
14, 20.5, 26, 29, and 33 percent.
The 4 percent yield and the $10,000 principal are illustrations.
"""

RATE = 0.04
FEDERAL = (0.14, 0.205, 0.26, 0.29, 0.33)

def yields():
    for r in FEDERAL:
        kept_pct = RATE * (1 - r) * 100
        tax_on_100 = round(100 * r, 2)
        kept_on_100 = round(100 - tax_on_100, 2)
        print(f"federal {r:.3%} -> yield {kept_pct:.2f}% | tax on $100 ${tax_on_100:.2f} | kept ${kept_on_100:.2f}")

def gic():
    principal = 10_000
    year1 = principal * RATE
    balance = principal + year1
    year2 = balance * RATE
    print(f"year1 ${year1:.2f} balance ${balance:.2f} year2 ${year2:.2f}")

def late_form():
    daily = 25
    days = 10
    floor = 100
    print("10-day 162(7)", max(floor, daily * days))
    print("cap 24 months knowing", 500 * 24 * 1)
    print("cap 24 months demand", 500 * 24 * 2)

if __name__ == "__main__":
    yields()
    gic()
    late_form()
