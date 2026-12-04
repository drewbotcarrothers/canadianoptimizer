"""Arithmetic for derived figures in the 2026-12-04 part E posts.

Sources read 2026-12-04:
- Home buyers' amount base: Income Tax Act s. 118.05(3) and CRA line 31270 ($10,000).
- Lowest federal rate: CRA 2025 table 14.5 percent; CRA 2026 table 14 percent.
- Pension income amount: CRA line 31400 for 2025, lesser of $2,000 and eligible pension.
- RRIF factor age 71, all other RRIFs: CRA prescribed-factor chart 0.0528.
- Minimum = FMV at start of year × factor (CRA Guide T4079, Appendix D).
- Resident composite bands: CRA Guide RC4157 and the RRIF FAQ.
- Regulation 103(4) other-province band over $5,000 and not over $15,000: 13 percent.
- Quebec single-payment provincial rate on the excess: Revenu Québec 14 percent.
"""

def home_credit(amount=10_000, rate=0.145):
    return round(amount * rate, 2)

def pension_credit(amount=2_000, rate=0.145):
    return round(amount * rate, 2)

def rrif_minimum(fmv, factor):
    return round(fmv * factor, 2)

def withhold(excess, rate):
    return round(excess * rate, 2)

def quebec_single(federal, provincial=0.14):
    return round(federal + provincial, 4)

if __name__ == "__main__":
    assert home_credit(10_000, 0.145) == 1450
    assert home_credit(10_000, 0.14) == 1400
    assert pension_credit() == 290
    minimum = rrif_minimum(200_000, 0.0528)
    assert minimum == 10560
    assert withhold(8_000, 0.20) == 1600
    assert withhold(8_000, 0.13) == 1040
    assert withhold(8_000, 0.10) + withhold(8_000, 0.14) == 1920
    gross = minimum + 8_000
    assert gross == 18560
    assert withhold(gross, 0.30) == 5568
    assert withhold(gross, 0.30) - 1600 == 3968
    assert withhold(gross, 0.20) == 3712
    assert withhold(gross, 0.20) - 1600 == 2112
    assert withhold(18_000, 0.30) == 5400
    assert withhold(4_000, 0.10) == 400
    assert quebec_single(0.05) == 0.19
    assert quebec_single(0.10) == 0.24
    assert quebec_single(0.15) == 0.29
    print("model ok")
