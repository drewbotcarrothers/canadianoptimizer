"""Arithmetic for the December 2, 2026 draft-a illustrations.

Official inputs (read December 2, 2026):
- 2025 inclusion: one-half (CRA capital-losses page; Income Tax Act s. 38).
- 2025 first federal bracket: 14.5% on taxable income from $0 to $57,375.
- 2026 first federal bracket: 14% on taxable income from $0 to $58,523.
- 2022, 2023, 2024 first federal bracket: 15%
  (ceilings $50,197, $53,359, and $55,867).
- Act s. 111(1.1): claim = A * B / C.
  1990-1999 inclusion on the CRA table: 75% (three-quarters).
  2025 section 38 fraction: one-half.
- Folio S1-F3-C2: reduction = A * (B / C), B = 1 + designated years
  when resident in the acquisition year. A negative result is nil.

Illustration inputs are labelled as examples in the posts. They are not
assessments.
"""


def money(n: float) -> str:
    return f"{n:,.2f}"


def loss_post() -> None:
    capital_loss = 20_000
    allowable = capital_loss * 0.5
    assert allowable == 10_000
    same_year = allowable * 145 / 1000
    carry_back = allowable * 15 / 100
    carry_forward = allowable * 14 / 100
    assert same_year == 1_450
    assert carry_back == 1_500
    assert carry_forward == 1_400
    # Older-rate illustration: $6,000 net capital loss from 1995.
    # Factor is (1/2) / (3/4) = 2/3.
    restated = 6_000 * (1 / 2) / (3 / 4)
    assert restated == 4_000
    print("loss allowable", money(allowable))
    print("loss same-year federal", money(same_year))
    print("loss carryback federal", money(carry_back))
    print("loss carryforward federal", money(carry_forward))
    print("1995 loss restated", money(restated))
    for ceiling in (57_375, 58_523, 55_867, 53_359, 50_197):
        assert allowable <= ceiling


def pre_row(house_years: int, cottage_years: int, designate_cottage: bool) -> tuple:
    house_gain = 200_000
    cottage_gain = 80_000
    years_owned = 10
    house_b = 1 + house_years
    house_reduction = house_gain * house_b // years_owned
    house_left = house_gain - house_reduction
    if house_left < 0:
        house_left = 0
    if designate_cottage:
        cottage_b = 1 + cottage_years
        cottage_exempt = cottage_gain * cottage_b // years_owned
        cottage_left = cottage_gain - cottage_exempt
    else:
        cottage_left = cottage_gain
    remaining = house_left + cottage_left
    included = remaining // 2
    tax = included * 145 // 1000
    assert included <= 57_375
    return house_left, cottage_left, included, tax


def pre_post() -> None:
    rows = {
        "9 and 1": pre_row(9, 1, True),
        "8 and 2": pre_row(8, 2, True),
        "5 and 5": pre_row(5, 5, True),
        "10 and none": pre_row(10, 0, False),
    }
    expected = {
        "9 and 1": (0, 64_000, 32_000, 4_640),
        "8 and 2": (20_000, 56_000, 38_000, 5_510),
        "5 and 5": (80_000, 32_000, 56_000, 8_120),
        "10 and none": (0, 80_000, 40_000, 5_800),
    }
    for name, got in rows.items():
        print(name, tuple(money(x) for x in got))
        assert got == expected[name]


if __name__ == "__main__":
    loss_post()
    pre_post()
    print("ok")
