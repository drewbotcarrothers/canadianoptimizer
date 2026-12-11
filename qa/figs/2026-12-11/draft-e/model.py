"""Arithmetic for the 2026-12-11 draft-e posts.

Inputs are the tiers and rates read on December 11, 2026 from:
- FCAC down-payment table (5% / 5%+10% / 20%)
- CMHC Purchase premium schedule (4.00% and 4.50% in the 90.01%–95% band)
- CMHC Home Start premium schedule (4.20% in that band) — rate only, not a second dollar column
- OSFI / FCAC / CMHC qualifying rate: greater of contract + 2 percentage points or 5.25%
- CMHC GDS 39% and TDS 44%

Canadian mortgage payments use semi-annual compounding:
monthly rate i = (1 + annual/2) ** (1/6) - 1
payment = P * i * (1+i)^n / ((1+i)^n - 1), n = years * 12
"""

from decimal import Decimal, ROUND_HALF_UP


def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def min_down_payment(price: Decimal) -> Decimal:
    """FCAC tiers. The 20% row is for a price of $1.5 million or more.
    These illustration prices are all below that line.
    """
    if price <= Decimal(500_000):
        return money(price * Decimal("0.05"))
    if price < Decimal(1_500_000):
        return money(Decimal(25_000) + (price - Decimal(500_000)) * Decimal("0.10"))
    return money(price * Decimal("0.20"))


def ltv_4dp(loan: Decimal, price: Decimal) -> Decimal:
    pct = (loan / price) * Decimal(100)
    return pct.quantize(Decimal("0.0001"), rounding=ROUND_HALF_UP)


PRICES = [
    Decimal(350_000),
    Decimal(500_000),
    Decimal(650_000),
    Decimal(760_000),
    Decimal(875_000),
    Decimal(1_000_000),
    Decimal(1_250_000),
    Decimal(1_400_000),
]


def down_payment_table():
    rows = []
    for price in PRICES:
        dp = min_down_payment(price)
        loan = price - dp
        ltv = ltv_4dp(loan, price)
        # Every row is inside 90.01%–95%, so Purchase traditional is 4.00%
        # and non-traditional is 4.50% of the base loan (premium on total loan amount).
        prem_400 = money(loan * Decimal("0.04"))
        prem_450 = money(loan * Decimal("0.045"))
        rows.append(
            {
                "price": price,
                "down_payment": dp,
                "base_loan": loan,
                "ltv_pct": ltv,
                "premium_4_00": prem_400,
                "premium_4_50": prem_450,
                "loan_if_4_00_added": loan + prem_400,
            }
        )
    return rows


def monthly_rate(annual: Decimal) -> Decimal:
    return (1 + annual / 2) ** (Decimal(1) / Decimal(6)) - 1


def payment(principal: Decimal, annual: Decimal, years: int) -> Decimal:
    i = monthly_rate(annual)
    n = years * 12
    return principal * i * (1 + i) ** n / ((1 + i) ** n - 1)


def principal_for_payment(pmt: Decimal, annual: Decimal, years: int) -> Decimal:
    i = monthly_rate(annual)
    n = years * 12
    return pmt * ((1 + i) ** n - 1) / (i * (1 + i) ** n)


def preapproval_example():
    """Illustration household. Income, debts, tax and heat are examples.
    39%, 44%, 5.25% and the +2 point buffer are published.
    The 4% contract rate is the rate FCAC assumed in its $400,000 cost table,
    used here as an illustration rate, not an offer.
    """
    income = Decimal(144_000)
    gds = Decimal("0.39")
    tds = Decimal("0.44")
    other_debt = Decimal(800)
    tax = Decimal(400)
    heat = Decimal(175)
    contract = Decimal("0.04")
    floor = Decimal("0.0525")
    buffer = contract + Decimal("0.02")
    qualifying = max(buffer, floor)
    monthly_income = income / 12
    gds_cap = gds * monthly_income
    tds_cap = tds * monthly_income
    tds_housing = tds_cap - other_debt
    housing_cap = min(gds_cap, tds_housing)
    max_pi = housing_cap - tax - heat
    raw_principal = principal_for_payment(max_pi, qualifying, 25)
    principal = raw_principal.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    return {
        "monthly_income": monthly_income,
        "buffer": buffer,
        "floor": floor,
        "qualifying": qualifying,
        "gds_cap": gds_cap,
        "tds_cap": tds_cap,
        "tds_housing": tds_housing,
        "housing_cap": housing_cap,
        "max_pi": max_pi,
        "raw_principal": raw_principal,
        "principal_nearest_dollar": principal,
        "qualifying_payment": payment(principal, qualifying, 25),
        "contract_payment": payment(principal, contract, 25),
    }


if __name__ == "__main__":
    for row in down_payment_table():
        print(
            f"{row['price']:>10} dp={row['down_payment']} loan={row['base_loan']} "
            f"ltv={row['ltv_pct']}% p4={row['premium_4_00']} p45={row['premium_4_50']} "
            f"added={row['loan_if_4_00_added']}"
        )
    print("--- preapproval ---")
    ex = preapproval_example()
    for k, v in ex.items():
        print(f"{k}: {v}")
