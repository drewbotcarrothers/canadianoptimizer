"""Arithmetic for the December 1, 2026 draft-c illustrations.

Rates and caps are the published figures. Fees, tax owing, and credit limits
in the stories are labelled examples. This file does not estimate a 2027 rate.
"""

# Published
RATE_2025 = 0.145  # CRA 2025 federal first bracket
RATE_2026 = 0.14   # CRA 2026 federal first bracket
TRANSFER_CAP = 5_000
CTC_ANNUAL = 250
CTC_LIFETIME = 5_000

# --- Tuition illustration (Priya), federal amounts only ---
fees_2025 = 8_000
used_2025 = 0  # example federal tax before the credit is zero
transfer_2025 = min(TRANSFER_CAP, fees_2025 - used_2025)
carry_2025 = fees_2025 - used_2025 - transfer_2025
parent_credit_2025 = round(transfer_2025 * RATE_2025, 2)  # 725

fees_2026 = 1_000
available_2026 = carry_2025 + fees_2026
credit_2026 = round(available_2026 * RATE_2026, 2)  # 560
# example federal tax before the credit equals that credit, so the amount is fully used
assert credit_2026 == 560

# Short training-credit illustration inside the tuition article, 2026 rate
ill_fees = 2_000
ill_ctc = 1_000
ill_tuition_before = round(ill_fees * RATE_2026, 2)  # 280
ill_reduction = round(ill_ctc * RATE_2026, 2)  # 140
ill_tuition_left = round(ill_tuition_before - ill_reduction, 2)  # 140
ill_together = round(ill_ctc + ill_tuition_left, 2)  # 1140

# --- Canada training credit room, nothing ever claimed ---
room = {years: min(years * CTC_ANNUAL, CTC_LIFETIME) for years in (1, 4, 8, 20)}
# {1: 250, 4: 1000, 8: 2000, 20: 5000}

# One claim, then a qualifying next year
limit_before = 1_000
claim = 400
next_limit = limit_before + CTC_ANNUAL - claim  # 850
lifetime_left = CTC_LIFETIME - claim  # 4600
next_limit_capped = min(next_limit, lifetime_left)

# --- $2,400 course, 2026 rate ---
course = 2_400
half = course * 0.5  # 1200

def row(limit: int) -> dict:
    ctc = min(limit, half)
    base = course - ctc
    tuition_credit = round(base * RATE_2026, 2)
    net_if_used = round(course - ctc - tuition_credit, 2)
    net_if_not = round(course - ctc, 2)
    return {
        "limit": limit,
        "ctc": ctc,
        "tuition_credit": tuition_credit,
        "net_if_used": net_if_used,
        "net_if_not": net_if_not,
    }

rows = [row(n) for n in (0, 400, 1_000, 1_200, 2_000)]

if __name__ == "__main__":
    print("parent_credit_2025", parent_credit_2025)
    print("carry_2025", carry_2025)
    print("credit_2026", credit_2026)
    print("ill", ill_tuition_before, ill_reduction, ill_tuition_left, ill_together)
    print("room", room)
    print("next", next_limit, lifetime_left, next_limit_capped)
    for r in rows:
        print(r)
