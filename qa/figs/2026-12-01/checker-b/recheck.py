"""Independent arithmetic for the 2026-12-01 checker-b posts.

Does not import the drafter's model. Official inputs were read from the CRA
pages and the 2025 T1-M PDF on 2026-12-01. Illustration inputs are the labelled
example amounts in the posts.
"""
from decimal import Decimal, ROUND_HALF_UP

D = Decimal


def money(n: Decimal) -> Decimal:
    return n.quantize(D("0.01"), rounding=ROUND_HALF_UP)


def moving():
    ontario_cents = D("62.0")  # CRA 2025 simplified rate, travel beginning in Ontario
    km = D(760)  # example kilometres driven on moving day
    vehicle = money(km * ontario_cents / D(100))
    assert vehicle == D("471.20")

    hotel = D(190)  # example
    travel_meals = D(69)  # 2025 daily maximum, one person, one day
    travel_simplified = vehicle + travel_meals + hotel
    assert travel_simplified == D("730.20")

    travel_detailed = D(118) + D(46) + hotel  # example fuel, example meals, same hotel
    assert travel_detailed == D("354")

    nights = 8  # example, inside the 15-day maximum
    lodging = D(140) * nights
    assert lodging == D("1120")
    temp_meals_simplified = D(69) * nights
    assert temp_meals_simplified == D("552")
    temp_simplified = lodging + temp_meals_simplified
    assert temp_simplified == D("1672")
    temp_detailed = lodging + D(310)  # example meal receipts
    assert temp_detailed == D("1430")

    mover = D(3600)
    lease = D(800)
    incidentals = D(140)
    selling = D(12500) + D(1450) + D(350) + D(1800)
    assert selling == D("16100")
    buying = D(1750) + D(2200)
    assert buying == D("3950")

    simplified = mover + hotel + vehicle + travel_meals + lease + incidentals + lodging + temp_meals_simplified + selling + buying
    detailed = mover + hotel + D(118) + D(46) + lease + incidentals + lodging + D(310) + selling + buying
    assert simplified == D("26992.20")
    assert detailed == D("26374")

    income = D(19400)  # example T4 income at the new workplace
    assert simplified - income == D("7592.20")
    assert detailed - income == D("6974")
    assert simplified - detailed == D("618.20")

    allowance = D(4000)  # example, not included in income
    net_after = simplified - allowance
    assert net_after == D("22992.20")
    assert net_after - income == D("3592.20")

    alt_meals = D(90) * nights
    assert alt_meals == D("720")
    assert alt_meals - temp_meals_simplified == D("168")

    assert 410 - 22 == 388

    # CRA's own vehicle illustration is a ratio, not a dollar amount.
    assert D(10000) / 2 == D(5000)

    print("moving ok", simplified, detailed)


def home_office():
    area = D(15) / D(150)  # example square metres
    assert area == D("0.10")
    hours = D(42) / D(168)  # 42 example hours, 168 from the CRA workspace page
    assert hours == D("0.25")
    shared = area * hours
    assert shared == D("0.025")

    salaried_pool = D(21600) + D(2280) + D(960) + D(360)
    assert salaried_pool == D("25200")
    assert money(salaried_pool * area) == D("2520")
    assert money(salaried_pool * shared) == D("630")

    commission_pool = D(2280) + D(960) + D(360) + D(1560) + D(3840)
    assert commission_pool == D("9000")
    assert money(commission_pool * area) == D("900")
    assert money(commission_pool * shared) == D("225")

    # Income-limit illustration. $1,000 left after other employment expenses.
    designated = D(2520)
    left = D(1000)
    carry = designated - left
    assert carry == D("1520")

    # CRA flat-rate illustration on the how-to-claim page: 261 - 12 - 10 - 3 = 236; 236 * 2 = 472.
    days = 261 - 12 - 10 - 3
    assert days == 236
    assert days * 2 == 472

    # CRA prints 12% x 23.8% as 2.8%. 12 * 23.8 / 100 = 2.856, which the page rounds to 2.8.
    # This checker does not replace the CRA's printed 2.8% with 2.856.
    raw = D(12) * D("23.8") / D(100)
    assert raw == D("2.856")

    print("home office ok", salaried_pool, commission_pool)


if __name__ == "__main__":
    moving()
    home_office()
    print("recheck ok")
