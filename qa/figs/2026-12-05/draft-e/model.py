"""Arithmetic for the 2026-12-05 draft-e example figures.

Reverse-mortgage balances use a labelled example principal and a labelled
example rate. They are not FCAC rates. Closed form, rounded to the cent:

    balance(n) = round(100_000 * (1.07 ** n), 2)

Margin shortfall uses the CIRO client rate of 50 percent for a long equity
at $2.00 or more that is not on the reduced-margin list, applied to labelled
example prices. After-tax interest uses labelled example inputs only.
"""

def balance(n: int) -> float:
    return round(100_000 * (1.07 ** n), 2)


EXPECTED_BALANCES = {
    1: 107_000.00,
    2: 114_490.00,
    3: 122_504.30,
    4: 131_079.60,
    5: 140_255.17,
    6: 150_073.04,
    7: 160_578.15,
    8: 171_818.62,
    9: 183_845.92,
    10: 196_715.14,
}

SHARES = 100
PRICE_OPEN = 20
PRICE_FALL = 12
CLIENT_MARGIN = 0.50  # section 5310, other long positions of $2.00 or more
PRINCIPAL = 10_000
EXAMPLE_RATE = 0.08
EXAMPLE_MARGINAL = 0.30


def main() -> None:
    for year, expected in EXPECTED_BALANCES.items():
        got = balance(year)
        assert got == expected, (year, got, expected)
    market_open = SHARES * PRICE_OPEN
    loan_open = (1 - CLIENT_MARGIN) * market_open
    debit = loan_open
    market_fall = SHARES * PRICE_FALL
    loan_fall = (1 - CLIENT_MARGIN) * market_fall
    shortfall = debit - loan_fall
    assert market_open == 2_000
    assert loan_open == 1_000
    assert market_fall == 1_200
    assert loan_fall == 600
    assert shortfall == 400
    interest = PRINCIPAL * EXAMPLE_RATE
    after_tax = interest * (1 - EXAMPLE_MARGINAL)
    assert interest == 800
    assert after_tax == 560
    print("reverse balances", EXPECTED_BALANCES[5], EXPECTED_BALANCES[10])
    print("margin shortfall", shortfall)
    print("after-tax interest", after_tax)


if __name__ == "__main__":
    main()
