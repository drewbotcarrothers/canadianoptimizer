#!/usr/bin/env python3
"""Independent recomputation of the payment-arrangement illustration.

This is not the drafter's model.py. The CRA pages fetched on 2026-12-02
state a 7% annual overdue rate for October 1 to December 31, 2026 and
that interest on a 2025 balance is compounded daily. They do not print
a day-count divisor or these dollar amounts.

The post's labelled method, checked here:
- example principal $4,800
- daily factor (1 + 0.07/365); 365 is this illustration's divisor
- a day is charged while the balance is unpaid, and not on the day a
  payment is treated as received
- full precision along the path; half-up to the cent once, at the end
"""
from datetime import date
from decimal import Decimal, ROUND_HALF_UP, getcontext

getcontext().prec = 60

RATE = Decimal("0.07")
DAYS_IN_YEAR = Decimal(365)
DAILY = Decimal(1) + (RATE / DAYS_IN_YEAR)
PRINCIPAL = Decimal("4800")
CENT = Decimal("0.01")


def grow(balance: Decimal, days: int) -> Decimal:
    return balance * (DAILY ** days)


def cents(amount: Decimal) -> Decimal:
    return amount.quantize(CENT, rounding=ROUND_HALF_UP)


def december_31_interest() -> tuple[int, Decimal, Decimal]:
    """October 1 through December 30, 2026, inclusive."""
    days = (date(2026, 12, 30) - date(2026, 10, 1)).days + 1
    accrued = grow(PRINCIPAL, days) - PRINCIPAL
    return days, accrued, cents(accrued)


def three_payment_interest() -> tuple[Decimal, Decimal, Decimal]:
    """30 days, pay 1600; 29 days, pay 1600; 30 days, then clear.

    October 1-30, payment October 31.
    November 1-29, payment November 30.
    December 1-30, payment December 31.
    """
    balance = PRINCIPAL
    accrued = Decimal(0)
    for days, payment in ((30, Decimal("1600")), (29, Decimal("1600")), (30, None)):
        before = balance
        balance = grow(balance, days)
        accrued += balance - before
        if payment is not None:
            balance -= payment
    rounded = cents(accrued)
    # The last withdrawal has to clear what is still unpaid. After two
    # $1,600 payments the example principal left is $1,600, and the
    # rounded interest sits on top of it.
    clearing = cents(Decimal("1600") + rounded)
    return accrued, rounded, clearing


def main() -> None:
    days, raw_end, interest_end = december_31_interest()
    raw_three, interest_three, clearing = three_payment_interest()
    gap = cents(interest_end - interest_three)
    print(f"days_oct1_through_dec30 {days}")
    print(f"dec31_raw {raw_end}")
    print(f"dec31_interest {interest_end}")
    print(f"three_raw {raw_three}")
    print(f"three_interest {interest_three}")
    print(f"clearing_payment {clearing}")
    print(f"gap {gap}")
    print(f"pay_october_1 {cents(Decimal(0))}")
    expected = {
        "days": 91,
        "dec31": Decimal("84.50"),
        "three": Decimal("55.19"),
        "clearing": Decimal("1655.19"),
        "gap": Decimal("29.31"),
    }
    ok = (
        days == expected["days"]
        and interest_end == expected["dec31"]
        and interest_three == expected["three"]
        and clearing == expected["clearing"]
        and gap == expected["gap"]
    )
    print("match_post" if ok else "MISMATCH")
    if not ok:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
