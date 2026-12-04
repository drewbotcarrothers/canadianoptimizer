#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-04 part-b check.

Does not import the drafter's model.py. Two clocks:

CRA closing page: December 31 of the earliest of
  opening year + 15,
  opening year + (71 - age in the opening year),
  and (first qualifying-withdrawal year + 1), if any.

Income Tax Act s. 146.6: end of the year following the year of the earliest of
  the 14th anniversary (opening year + 14),
  the year the holder attains 70 (opening year + (70 - age)),
  and the first qualifying withdrawal, if any.

Section 38, current to 2026-11-12: taxable capital gain is one-half of the capital gain.
"""

from __future__ import annotations


def cra_close_year(open_year: int, age_in_open_year: int, first_qw_year: int | None = None) -> int:
    candidates = [open_year + 15, open_year + (71 - age_in_open_year)]
    if first_qw_year is not None:
        candidates.append(first_qw_year + 1)
    return min(candidates)


def act_close_year(open_year: int, age_in_open_year: int, first_qw_year: int | None = None) -> int:
    events = [open_year + 14, open_year + (70 - age_in_open_year)]
    if first_qw_year is not None:
        events.append(first_qw_year)
    return min(events) + 1


def main() -> None:
    holders = [
        ("A", 2024, 28, None, 2039),
        ("B", 2026, 62, None, 2035),
        ("C", 2025, 35, 2030, 2031),
    ]
    for name, year, age, qw, expect in holders:
        cra = cra_close_year(year, age, qw)
        act = act_close_year(year, age, qw)
        assert cra == act == expect, (name, cra, act, expect)
        print(f"holder {name}: CRA {cra} Act {act} December 31, {expect}")

    gain = 6000 - 4000
    taxable = gain // 2
    assert gain == 2000 and taxable == 1000
    print(f"path 1 gain {gain} taxable half {taxable} contribution 6000")

    denied_difference = 6000 - 4000
    claimable = 0
    assert denied_difference == 2000 and claimable == 0
    print(f"path 2 difference {denied_difference} claimable {claimable} contribution 4000")

    sale_loss = 6000 - 4000
    assert sale_loss == 2000
    print(f"path 3 capital loss {sale_loss} cash contribution 4000")
    print("recheck ok 2026-12-04")


if __name__ == "__main__":
    main()
