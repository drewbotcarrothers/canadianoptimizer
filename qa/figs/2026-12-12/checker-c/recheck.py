#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-12 part-c checker.
Does not import or call the drafter's model.py.
Money is integer cents. The half-rate check stays in mills (tenth of a cent)
because $307.81 / 2 is $153.905 before the page's printed cent.
"""
from decimal import Decimal, ROUND_HALF_UP

# Printed on the Canada.ca children's-benefit page, 2026 column, read 2026-12-12.
FULL = Decimal("307.81")
PART = Decimal("153.91")

# Printed on the Canada.ca death-benefit page for deaths on or after January 1, 2025.
BASE = Decimal("2500")
TOPUP = Decimal("2500")
CAP = Decimal("5000")


def yearly(monthly: Decimal) -> Decimal:
    return (monthly * 12).quantize(Decimal("0.01"))


def main() -> None:
    full_year = yearly(FULL)
    part_year = yearly(PART)
    half = FULL / 2
    two = (FULL + FULL).quantize(Decimal("0.01"))
    two_year = yearly(two)
    cpp_sum = BASE + TOPUP

    expect = {
        "full_year": Decimal("3693.72"),
        "part_year": Decimal("1846.92"),
        "half": Decimal("153.905"),
        "two_benefits_month": Decimal("615.62"),
        "two_benefits_year": Decimal("7387.44"),
        "cpp_base_plus_topup": Decimal("5000"),
    }
    got = {
        "full_year": full_year,
        "part_year": part_year,
        "half": half,
        "two_benefits_month": two,
        "two_benefits_year": two_year,
        "cpp_base_plus_topup": cpp_sum,
    }
    for key, value in got.items():
        if value != expect[key]:
            raise SystemExit(f"MISMATCH {key}: got {value} expected {expect[key]}")
        print(f"match {key} {value}")
    if cpp_sum != CAP:
        raise SystemExit("CPP base + top-up does not equal the printed $5,000 maximum")
    # Half-up, the usual money rounding. 153.905 -> 153.91, which is the cent the page prints.
    rounded = half.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    if rounded != PART:
        raise SystemExit(f"half rounded {rounded} != printed {PART}")
    print("recheck.py PASS 2026-12-12")


if __name__ == "__main__":
    main()
