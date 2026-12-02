"""Arithmetic for the payment-arrangement illustration.

CRA sources, read 2026-12-02:
- Overdue rate 7% from October 1, 2026 to December 31, 2026
  (fourth calendar quarter page).
- Interest on a 2025 balance is compounded daily from the day after
  the due date (late-tax page). That page does not print a divisor.

This model, labelled as an illustration in the post:
- Example principal $4,800 outstanding at the opening of October 1, 2026.
- Daily factor (1 + 0.07/365).
- A day is charged while the balance is unpaid, and not on the day the
  payment is treated as received.
- Full precision during the path. Interest is rounded half-up to the
  cent once, at the end. The clearing payment is principal plus that
  rounded interest, minus the two $1,600 payments.
"""

from decimal import Decimal, ROUND_HALF_UP, getcontext

getcontext().prec = 50

RATE = Decimal("0.07")
DIVISOR = Decimal(365)
DAILY = Decimal(1) + RATE / DIVISOR
START = Decimal("4800")


def compound(balance: Decimal, days: int) -> Decimal:
    return balance * (DAILY ** days)


def money(amount: Decimal) -> Decimal:
    return amount.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def pay_december_31() -> Decimal:
    """October 1 through December 30 inclusive = 91 days."""
    end = compound(START, 91)
    return money(end - START)


def pay_in_three() -> tuple[Decimal, Decimal]:
    """30 days, pay 1600; 29 days, pay 1600; 30 days, then clear.

    Interest is the sum of the three compounding increments. The last
    payment is whatever is still unpaid after the two $1,600 payments,
    which is the remaining principal plus that interest.
    """
    balance = START
    interest = Decimal(0)
    for days, pay in ((30, Decimal("1600")), (29, Decimal("1600")), (30, None)):
        before = balance
        balance = compound(balance, days)
        interest += balance - before
        if pay is not None:
            balance -= pay
    interest = money(interest)
    # Remaining principal after two $1,600 payments is $1,600. The last
    # withdrawal has to cover that principal and the rounded interest.
    final_payment = money(Decimal("1600") + interest)
    return interest, final_payment


if __name__ == "__main__":
    interest_end = pay_december_31()
    interest_three, final_pay = pay_in_three()
    gap = money(interest_end - interest_three)
    print("dec31_interest", interest_end)
    print("three_interest", interest_three)
    print("final_payment", final_pay)
    print("gap", gap)
    assert interest_end == Decimal("84.50")
    assert interest_three == Decimal("55.19")
    assert final_pay == Decimal("1655.19")
    assert gap == Decimal("29.31")
    print("ok")
