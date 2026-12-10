#!/usr/bin/env python3
"""Independent recomputation of the labelled debt-management illustration.

Rules taken from the post's own description, not from the drafter's model.py:

- Monthly interest = round(start_balance * annual_rate / 12, 2), half-up to the cent.
- Minimum = max(round(0.03 * start_balance, 2), 10.00).
- Payment = min(minimum, start_balance + interest).
- End balance = round(start_balance + interest - payment, 2).
- A 0% freeze at $250 a month pays principal only.
- Alberta ceiling uses the stated 15% of gross receipts plus an administration
  fee capped at the average monthly payment. Those percents are inputs checked
  against the Service Alberta tips, not invented here.
"""
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")


def money(x):
    return Decimal(x).quantize(CENT, rounding=ROUND_HALF_UP)


def run(start, annual, floor=Decimal("10")):
    bal = money(start)
    rate = Decimal(annual)
    month = 0
    interest_12 = Decimal("0")
    interest_all = Decimal("0")
    bal_12 = None
    first = None
    while bal > 0 and month < 2000:
        month += 1
        interest = money(bal * rate / Decimal(12))
        minimum = max(money(bal * Decimal("0.03")), floor)
        due = bal + interest
        payment = minimum if minimum < due else due
        end = money(bal + interest - payment)
        if month == 1:
            first = (interest, minimum, payment, end)
        if month <= 12:
            interest_12 += interest
            if month == 12:
                bal_12 = end
        interest_all += interest
        bal = end
        if bal == 0:
            break
    return {
        "months": month,
        "first_interest": first[0],
        "first_minimum": first[1],
        "first_end": first[3],
        "bal_12": bal_12,
        "interest_12": interest_12,
        "interest_all": interest_all,
        "cleared": bal == 0,
    }


def main():
    a = run("6000", "0.1999")
    b = run("4000", "0.2299")
    print("CARD_A", a)
    print("CARD_B", b)
    print("FIRST_MINS", a["first_minimum"] + b["first_minimum"])
    print("BAL_12", a["bal_12"] + b["bal_12"])
    print("INT_12", a["interest_12"] + b["interest_12"])
    print("INT_ALL", a["interest_all"] + b["interest_all"])
    print("LONGER_MONTH", max(a["months"], b["months"]))

    payment = money("250")
    principal = money("10000")
    months = int(principal / payment)
    print("PLAN_MONTHS", months, "exact", principal % payment == 0)
    print("PAID_12", payment * 12)
    print("LEFT_12", principal - payment * 12)
    gross = principal
    pct = money(gross * Decimal("0.15"))
    per = money(pct / Decimal(months))
    admin_cap = payment
    print("FEE_15", pct, "PER_PAYMENT", per, "ADMIN_CAP", admin_cap, "CEILING", pct + admin_cap)


if __name__ == "__main__":
    main()
