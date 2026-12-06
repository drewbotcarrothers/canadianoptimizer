"""Arithmetic for derived figures in the 2026-12-06 draft-d posts.

Illustration inputs are labelled on the page. IRS and CRA amounts are sourced.
Run: python3 qa/figs/2026-12-06/draft-d/model.py
"""


def estate():
    # Instructions for Form 706, decedents dying in 2026.
    citizen_credit = 5_945_800
    nonresident_credit = 13_000
    # Illustration inputs, not a real estate.
    us = 5_000_000
    world = 20_000_000
    assert world != 0
    ratio_credit = us / world * citizen_credit
    assert ratio_credit == 1_486_450
    treaty_credit = max(ratio_credit, nonresident_credit)
    assert treaty_credit == 1_486_450
    # Table A row: taxable amount over $1,000,000; tax $345,800; 40% on the excess.
    table_base = 1_000_000
    table_tax = 345_800
    excess = us - table_base
    assert excess == 4_000_000
    tax_on_excess = int(0.40 * excess)
    assert tax_on_excess == 1_600_000
    tentative = table_tax + tax_on_excess
    assert tentative == 1_945_800
    # Form 706-NA: unified credit allowed is the smaller of the tax and the maximum credit.
    credit_used = min(tentative, treaty_credit)
    assert credit_used == 1_486_450
    tax_due = tentative - credit_used
    assert tax_due == 459_350
    tax_with_floor_only = tentative - nonresident_credit
    assert tax_with_floor_only == 1_932_800
    return {
        "ratio_credit": ratio_credit,
        "excess": excess,
        "tax_on_excess": tax_on_excess,
        "tentative": tentative,
        "tax_due": tax_due,
        "tax_with_floor_only": tax_with_floor_only,
    }


def foreign_tax_credit():
    # Folio reading: 15% of gross property income (not real property).
    gross = 10_000
    foreign_tax = 2_500
    cap = int(0.15 * gross)
    assert cap == 1_500
    excess = foreign_tax - cap
    assert excess == 1_000
    # Second illustration. Inputs are not a bracket calculation.
    wi = 100_000
    fnbi = 10_000
    ctop = 8_000
    ftp = 1_400
    assert ftp < cap  # 1,400 is under 15% of the $10,000 income in this illustration
    limit = fnbi / wi * ctop
    assert limit == 800
    credit = min(ftp, limit)
    assert credit == 800
    unused = ftp - credit
    assert unused == 600
    return {"cap": cap, "excess": excess, "limit": limit, "credit": credit, "unused": unused}


if __name__ == "__main__":
    print("estate", estate())
    print("ftc", foreign_tax_credit())
