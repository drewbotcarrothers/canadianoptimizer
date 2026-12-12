"""Illustration arithmetic for the 2026-12-12 draft-e posts.

These inputs are labelled illustrations in the posts. They are not lender quotes.
Rounding is half-up to the cent on the displayed total, not on an intermediate day.
"""

def cents(x: float) -> float:
    return round(x + 1e-9, 2)


# --- personal line of credit: daily interest on a flat balance ---
# annual rate / 365, times days, balance unchanged (interest-only minimum).
LOC_BALANCE = 8_000
LOC_RATE = 0.08
LOC_DAYS = 30
CARD_RATE = 0.20
loc_30 = LOC_BALANCE * LOC_RATE / 365 * LOC_DAYS
card_30 = LOC_BALANCE * CARD_RATE / 365 * LOC_DAYS
assert cents(loc_30) == 52.60
assert cents(card_30) == 131.51
assert cents(cents(card_30) - cents(loc_30)) == 78.91

# --- car loan vs lease, Ontario HST illustration ---
# Lease finance charge is an average-capital illustration:
#   ((price + residual) / 2) * (annual_rate / 12)
# It is not a money factor and not a declining-balance amortization.
PRICE = 30_000
RESIDUAL = 18_000
MONTHS = 48
ANNUAL = 0.06
HST = 0.13
monthly_rate = ANNUAL / 12
depreciation = (PRICE - RESIDUAL) / MONTHS
finance = ((PRICE + RESIDUAL) / 2) * monthly_rate
pretax = depreciation + finance
lease_payment = pretax * (1 + HST)
assert depreciation == 250
assert finance == 120
assert pretax == 370
assert cents(lease_payment) == 418.10
lease_payments_total = cents(cents(lease_payment) * MONTHS)
assert lease_payments_total == 20_068.80
buyout = cents(RESIDUAL * (1 + HST))
assert buyout == 20_340.00
lease_if_buy = cents(lease_payments_total + buyout)
assert lease_if_buy == 40_408.80

amount_financed = cents(PRICE * (1 + HST))
assert amount_financed == 33_900.00
growth = (1 + monthly_rate) ** MONTHS
loan_payment_raw = amount_financed * monthly_rate * growth / (growth - 1)
loan_payment = cents(loan_payment_raw)
assert loan_payment == 796.14
loan_total = cents(loan_payment * MONTHS)
assert loan_total == 38_214.72
loan_interest = cents(loan_total - amount_financed)
assert loan_interest == 4_314.72
gap_if_buy = cents(lease_if_buy - loan_total)
assert gap_if_buy == 2_194.08

if __name__ == "__main__":
    print("loc 30-day", cents(loc_30), "card 30-day", cents(card_30), "gap", 78.91)
    print("lease payment", cents(lease_payment), "payments", lease_payments_total, "buyout", buyout, "if buy", lease_if_buy)
    print("loan payment", loan_payment, "total", loan_total, "interest", loan_interest, "gap", gap_if_buy)
