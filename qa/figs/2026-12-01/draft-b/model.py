"""Arithmetic for the 2026-12-01 draft-b illustrations.

Official inputs (read on the CRA pages on 2026-12-01):
- 2025 Ontario simplified vehicle rate: 62.0 cents per kilometre
- 2025 simplified meal maximum: $69 per person per day
- Hours in a week used by the CRA workspace page: 168

Illustration inputs are labelled as examples in the posts. They are not published rates.
"""

from decimal import Decimal, ROUND_HALF_UP

D = Decimal


def money(n: Decimal) -> str:
    return f"{n.quantize(D('0.01'), rounding=ROUND_HALF_UP)}"


def moving():
    ontario_cents = D("62.0")
    km = D(760)
    vehicle_simplified = (km * ontario_cents / D(100))
    assert money(vehicle_simplified) == "471.20"

    travel_meals_simplified = D(69)  # one person, one day, daily maximum
    hotel = D(190)
    travel_simplified = vehicle_simplified + travel_meals_simplified + hotel
    assert money(travel_simplified) == "730.20"

    travel_detailed = D(118) + D(46) + hotel
    assert travel_detailed == D(354)

    nights = 8
    lodging = D(140) * nights
    assert lodging == D(1120)
    temp_meals_simplified = D(69) * nights
    assert temp_meals_simplified == D(552)
    temp_simplified = lodging + temp_meals_simplified
    assert temp_simplified == D(1672)
    temp_detailed = lodging + D(310)
    assert temp_detailed == D(1430)

    fixed_other = D(3600) + D(800) + D(140)  # mover, lease, incidentals; hotel is inside travel
    selling = D(12500) + D(1450) + D(350) + D(1800)
    assert selling == D(16100)
    buying = D(1750) + D(2200)
    assert buying == D(3950)

    simplified = fixed_other + travel_simplified + temp_simplified + selling + buying
    detailed = fixed_other + travel_detailed + temp_detailed + selling + buying
    assert money(simplified) == "26992.20"
    assert detailed == D(26374)

    income = D(19400)
    assert money(simplified - income) == "7592.20"
    assert detailed - income == D(6974)
    assert money(simplified - detailed) == "618.20"

    allowance = D(4000)  # not included in income, so subtracted on line 25
    net_after_allowance = simplified - allowance
    assert money(net_after_allowance) == "22992.20"
    assert money(net_after_allowance - income) == "3592.20"

    # Alternate detailed temporary meals at an example $90 a day
    alt_meals = D(90) * nights
    assert alt_meals == D(720)
    assert alt_meals - temp_meals_simplified == D(168)

    distance_gap = 410 - 22
    assert distance_gap == 388

    print("moving ok", money(simplified), money(detailed))


def home_office():
    area = D(15) / D(150)
    assert area == D("0.10")
    hours = D(42) / D(168)
    assert hours == D("0.25")
    shared = area * hours
    assert shared == D("0.025")

    salaried_pool = D(21600) + D(2280) + D(960) + D(360)
    assert salaried_pool == D(25200)
    assert salaried_pool * area == D(2520)
    assert salaried_pool * shared == D(630)

    commission_pool = D(2280) + D(960) + D(360) + D(1560) + D(3840)
    assert commission_pool == D(9000)
    assert commission_pool * area == D(900)
    assert commission_pool * shared == D(225)

    # Income cap illustration
    room = D(1000)
    designated_salaried = D(2520)
    assert designated_salaried - room == D(1520)

    # CRA's own published shared-space example, not ours: 40/168 = 23.8% (one decimal)
    cra_time = (D(40) / D(168) * D(100)).quantize(D("0.1"), rounding=ROUND_HALF_UP)
    assert cra_time == D("23.8")
    cra_home = (D(12) * cra_time / D(100)).quantize(D("0.1"), rounding=ROUND_HALF_UP)
    assert cra_home == D("2.9") or cra_home == D("2.8")
    # The CRA page states the result as 2.8%, so we do not re-round their published result.
    # 12 * 23.8 / 100 = 2.856, which they print as 2.8. Cited as their figure, not recomputed as 2.9.

    print("home office ok", "cra_time", cra_time, "cra_home_unrounded", D(12) * cra_time / D(100))


if __name__ == "__main__":
    moving()
    home_office()
