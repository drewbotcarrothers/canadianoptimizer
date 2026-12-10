"""Illustration arithmetic for debt-management-plan-canada.

Rates, balances, the 3 percent minimum and the $250 payment are labelled
example inputs, not published card terms. Interest is one-twelfth of the
annual rate, rounded to the cent, on the balance at the start of the month.
The minimum is the greater of 3 percent of that starting balance (rounded to
the cent) and $10, capped at the balance plus that month's interest.
"""

def run(balance: float, annual: float):
    rate = annual / 12
    interest_total = 0.0
    month = 0
    snaps = {}
    while balance > 0.005 and month < 800:
        month += 1
        interest = round(balance * rate, 2)
        interest_total = round(interest_total + interest, 2)
        due = round(balance + interest, 2)
        minimum = max(round(0.03 * balance, 2), 10)
        payment = min(due, minimum)
        balance = round(due - payment, 2)
        if month in (1, 12) or balance == 0:
            snaps[month] = (interest, payment, balance, interest_total)
    return month, interest_total, snaps


if __name__ == "__main__":
    a_months, a_interest, a_snaps = run(6000, 0.1999)
    b_months, b_interest, b_snaps = run(4000, 0.2299)
    print("card A", a_months, a_interest, a_snaps)
    print("card B", b_months, b_interest, b_snaps)
    print("month-12 balances", round(a_snaps[12][2] + b_snaps[12][2], 2))
    print("month-12 interest", round(a_snaps[12][3] + b_snaps[12][3], 2))
    print("lifetime interest", round(a_interest + b_interest, 2))
    print("first minimums", round(a_snaps[1][1] + b_snaps[1][1], 2))
    print("alberta 15 percent of 10000", round(0.15 * 10000, 2))
    print("alberta 15 percent of 250", round(0.15 * 250, 2))
    print("fee ceiling", round(0.15 * 10000 + 250, 2))
    print("plan months", 10000 / 250)
    print("paid in 12 plan months", 250 * 12)
    print("remaining", 10000 - 250 * 12)
