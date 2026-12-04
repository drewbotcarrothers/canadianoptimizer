"""Arithmetic for the 2026-12-04 draft-b illustrations.

FHSA close year, two equivalent statements:
- CRA closing page: December 31 of the earliest of
  (opening year + 15), (opening year + (71 - age in the opening year)),
  and (first qualifying-withdrawal year + 1, if any).
- Income Tax Act s. 146.6: end of the year following the year of the earliest of
  the 14th anniversary, attaining age 70, and the first qualifying withdrawal.
  That is min(event years) + 1, which is the same December 31.
"""


def cra_close_year(open_year: int, age_in_open_year: int, first_qw_year: int | None = None) -> int:
    candidates = [open_year + 15, open_year + (71 - age_in_open_year)]
    if first_qw_year is not None:
        candidates.append(first_qw_year + 1)
    return min(candidates)


def act_close_year(open_year: int, age_in_open_year: int, first_qw_year: int | None = None) -> int:
    event_years = [open_year + 14, open_year + (70 - age_in_open_year)]
    if first_qw_year is not None:
        event_years.append(first_qw_year)
    return min(event_years) + 1


def taxable_half(capital_gain: int) -> int:
    """Section 38: taxable capital gain is one-half of the capital gain."""
    return capital_gain // 2


if __name__ == "__main__":
    # Illustration holders in fhsa-transfer-to-rrsp-canada.
    assert cra_close_year(2024, 28) == 2039
    assert act_close_year(2024, 28) == 2039
    assert cra_close_year(2026, 62) == 2035
    assert act_close_year(2026, 62) == 2035
    assert cra_close_year(2025, 35, 2030) == 2031
    assert act_close_year(2025, 35, 2030) == 2031

    # Illustration holding in in-kind-contributions-tfsa-rrsp-canada.
    # Path 1: cost 4000, FMV 6000.
    gain = 6000 - 4000
    assert gain == 2000
    assert taxable_half(gain) == 1000
    assert 6000 == 6000  # contribution equals FMV
    # Path 2: cost 6000, FMV 4000. Loss is nil under paragraph 40(2)(g). Contribution is FMV.
    denied = 6000 - 4000
    assert denied == 2000
    claimable = 0
    assert claimable == 0
    assert 4000 == 4000
    # Path 3: sale at 4000, cost 6000, no rebuy. Capital loss equals the difference.
    assert 6000 - 4000 == 2000
    print("ok")
