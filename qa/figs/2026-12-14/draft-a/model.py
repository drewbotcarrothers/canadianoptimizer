"""Arithmetic for the cottage illustration in cottage-tax-succession-canada.

The dollars and the year counts are labelled example inputs, not CRA statistics.
The formula is Income Tax Folio S1-F3-C2 paragraph 2.20: reduction = A * (B / C).
B is 1 plus designated years when the owner was resident in Canada in the
acquisition year. A negative result of gain minus reduction is treated as zero,
which the folio states under section 257. The one-half step is the 2025
inclusion rate the CRA losses page prints for 2001 through 2025. It is not a
2026 rate. These products are illustration results, logged as example figures.
"""

def remaining(gain: int, designated: int, years_owned: int, resident_in_acquisition_year: bool = True) -> int:
    extra = 1 if resident_in_acquisition_year else 0
    b = extra + designated
    reduction = gain * b / years_owned
    left = gain - reduction
    return 0 if left < 0 else int(left)


def main() -> None:
    city_gain, city_years = 360_000, 18
    cottage_gain, cottage_years = 240_000, 8

    # City designated every year. Cottage never designated, so the formula is not applied.
    city_all = remaining(city_gain, 18, city_years)
    assert city_all == 0  # B=19, C=18, reduction 380_000 > gain
    only_city_total = city_all + cottage_gain
    assert only_city_total == 240_000
    assert only_city_total // 2 == 120_000

    # Cottage gets all 8 overlap years. City keeps the first 10 only.
    city_ten = remaining(city_gain, 10, city_years)
    cottage_eight = remaining(cottage_gain, 8, cottage_years)
    assert city_ten == 140_000  # 11/18 * 360_000 = 220_000 removed
    assert cottage_eight == 0  # B=9, C=8, reduction 270_000 > gain
    assert city_ten // 2 == 70_000

    # Overlap split 4 and 4. City designated years = 10 + 4 = 14. Cottage designated = 4.
    city_fourteen = remaining(city_gain, 14, city_years)
    cottage_four = remaining(cottage_gain, 4, cottage_years)
    assert city_fourteen == 60_000  # 15/18 * 360_000 = 300_000 removed
    assert cottage_four == 90_000  # 5/8 * 240_000 = 150_000 removed
    assert city_fourteen + cottage_four == 150_000
    assert (city_fourteen + cottage_four) // 2 == 75_000

    # Marginal year, stated in the prose after the table.
    assert city_gain // city_years == 20_000
    assert cottage_gain // cottage_years == 30_000

    # Ontario's own worked estate, not recomputed onto the cottage.
    # $0 on the first $50,000 and $15 per $1,000 on the rest of $240,000.
    assert (240_000 - 50_000) // 1_000 * 15 == 2_850
    print("model ok")


if __name__ == "__main__":
    main()
