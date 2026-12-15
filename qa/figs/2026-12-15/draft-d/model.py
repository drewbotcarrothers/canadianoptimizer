"""Arithmetic for the 2026-12-15 draft-d posts.

Sourced inputs are named in the comments. Illustration inputs are not market quotes.
Do not treat a result here as a figure the publisher printed unless the comment says so.
"""

from decimal import Decimal, ROUND_HALF_UP, getcontext

getcontext().prec = 50


def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def bond_price(coupon_percent: Decimal, yield_percent: Decimal, years: int, face: Decimal = Decimal("100")) -> Decimal:
    """Semi-annual Canadian convention: coupon/2 and yield/2, face at the last period.

    Finance Canada, Determining bond and treasury bill prices and yields:
    yield is divided by 200, cash flow is coupon/2, and maturity cash flow is coupon/2 + 100.
    """
    n = years * 2
    c = (coupon_percent / Decimal("100")) * face / 2
    y = yield_percent / Decimal("100") / 2
    total = Decimal("0")
    for k in range(1, n + 1):
        cf = c + (face if k == n else Decimal("0"))
        total += cf / (1 + y) ** k
    return total


def macaulay_modified(coupon_percent: Decimal, yield_percent: Decimal, years: int, face: Decimal = Decimal("100")):
    n = years * 2
    c = (coupon_percent / Decimal("100")) * face / 2
    y = yield_percent / Decimal("100") / 2
    price = bond_price(coupon_percent, yield_percent, years, face)
    weighted = Decimal("0")
    for k in range(1, n + 1):
        cf = c + (face if k == n else Decimal("0"))
        pv = cf / (1 + y) ** k
        weighted += Decimal(k) * pv
    mac_years = (weighted / price) / 2
    modified = mac_years / (1 + y)
    return price, mac_years, modified


def finance_teaching_bond():
    """Guide's cash flows: 4, 4, 4, 104 discounted at 1.03. Result is ours, not a printed price."""
    flows = [Decimal("4"), Decimal("4"), Decimal("4"), Decimal("104")]
    factor = Decimal("1.03")
    total = sum(cf / factor ** (i + 1) for i, cf in enumerate(flows))
    return total


def strip_price(yield_percent: Decimal, years: int, maturity: Decimal = Decimal("100")) -> Decimal:
    """CIRO footnote: Price = Maturity / (1 + y/2) ** (2n). Yields in the statement are semi-annual."""
    y = yield_percent / Decimal("100")
    return maturity / (1 + y / 2) ** (2 * years)


def strip_accrual():
    """Illustration only. Face 1000, price 900, three annual compounds. Not a CIRO or CRA figure."""
    face = Decimal("1000")
    price = Decimal("900")
    r = (face / price) ** (Decimal(1) / Decimal(3)) - 1
    value = price
    rows = []
    for year in range(1, 4):
        nxt = face if year == 3 else price * (1 + r) ** year
        # Use the unrounded compound path, then round the accrual to the cent for display.
        accrued = money(nxt - value) if year < 3 else money(face - value)
        # Recompute year 3 from the rounded prior value so the cents sum to 100.
        rows.append(accrued)
        value = money(value + accrued) if year < 3 else face
    return r, rows, sum(rows)


if __name__ == "__main__":
    taught = finance_teaching_bond()
    print("finance 8pct 2yr at 6pct", taught, "rounded", money(taught))

    p, mac, mod = macaulay_modified(Decimal("4"), Decimal("4"), 10)
    p5, _, _ = macaulay_modified(Decimal("4"), Decimal("5"), 10)
    p3, _, _ = macaulay_modified(Decimal("4"), Decimal("3"), 10)
    print("illustration price at 4", p)
    print("illustration price at 5", p5, "drop", p - p5)
    print("illustration price at 3", p3, "rise", p3 - p)
    print("mac years", mac)
    print("modified years", mod)
    print("duration estimate of a 1-point rise", mod)

    print("CIRO 25y 5.5pct", strip_price(Decimal("5.5"), 25))
    print("CIRO 1y 5.5pct", strip_price(Decimal("5.5"), 1))
    print("CIRO 1y 5.229pct", strip_price(Decimal("5.229"), 1))
    print("CIRO 5y strip at 6", strip_price(Decimal("6"), 5))
    print("CIRO 5y strip at 7", strip_price(Decimal("7"), 5))
    print("CIRO 5y strip at 5", strip_price(Decimal("5"), 5))
    print("CIRO 20y strip at 6", strip_price(Decimal("6"), 20))
    print("CIRO 20y strip at 7", strip_price(Decimal("7"), 20))
    print("CIRO 20y strip at 5", strip_price(Decimal("5"), 20))

    rate, rows, total = strip_accrual()
    print("illustration annual rate", rate, "percent", rate * 100)
    print("illustration accruals", rows, "sum", total)
