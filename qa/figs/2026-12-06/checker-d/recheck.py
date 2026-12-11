#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-06 part-d posts.

Does not import the drafter's model.py. Inputs are the IRS and folio
figures confirmed on the pages fetched today, plus the labelled
illustration inputs in the posts.
"""
from decimal import Decimal

D = Decimal


def money(n):
    q = D(n).quantize(D("1"))
    if q != D(n):
        raise SystemExit(f"not a whole dollar: {n}")
    return int(q)


def estate():
    """2026 citizen credit and Table A, applied to the labelled illustration."""
    basic_credit_2026 = 5_945_800  # Instructions for Form 706, 2026 row
    basic_exclusion_2026 = 15_000_000
    basic_credit_2025 = 5_541_800
    basic_exclusion_2025 = 13_990_000
    nonresident_credit = 13_000  # Form 706-NA
    filing_threshold = 60_000
    # Table A: tax on the amount in column A. The $60,000 row prints $13,000.
    table_a_tax_on_60000 = 13_000
    # Table A row: over $1,000,000, tax $345,800, rate 40% of the excess.
    col_a = 1_000_000
    tax_on_col_a = 345_800
    rate = D("0.40")

    us = 5_000_000  # illustration
    world = 20_000_000  # illustration
    ratio = money(D(us) / D(world) * D(basic_credit_2026))
    excess = us - col_a
    tax_on_excess = money(rate * D(excess))
    tentative = tax_on_col_a + tax_on_excess
    tax_after_treaty = tentative - ratio
    tax_with_floor_only = tentative - nonresident_credit
    greater = max(ratio, nonresident_credit)

    expect = {
        "ratio_credit": 1_486_450,
        "excess": 4_000_000,
        "tax_on_excess": 1_600_000,
        "tentative": 1_945_800,
        "tax_after_treaty": 459_350,
        "tax_with_floor_only": 1_932_800,
        "greater": 1_486_450,
        "table_a_tax_equals_nonresident_credit": True,
    }
    got = {
        "ratio_credit": ratio,
        "excess": excess,
        "tax_on_excess": tax_on_excess,
        "tentative": tentative,
        "tax_after_treaty": tax_after_treaty,
        "tax_with_floor_only": tax_with_floor_only,
        "greater": greater,
        # Table A prints $13,000 of tax on a taxable amount of $60,000.
        # That printed tax equals the nonresident credit. The filing
        # threshold is the $60,000 amount, not the tax.
        "table_a_tax_equals_nonresident_credit": table_a_tax_on_60000 == nonresident_credit and filing_threshold == 60_000,
    }
    # sanity: 2026 credit is not the 2025 credit
    assert basic_credit_2026 != basic_credit_2025
    assert basic_exclusion_2026 != basic_exclusion_2025
    assert got == expect, (got, expect)
    return got


def ftc():
    """Folio 15% of gross income, then the non-business fraction. Illustrations."""
    gross = 10_000
    foreign_tax = 2_500
    fifteen = money(D("0.15") * D(gross))
    excess = foreign_tax - fifteen
    inside_cap = fifteen  # the part that does not exceed 15% of the income

    wi = 100_000
    fnbi = 10_000
    ctop = 8_000
    nbit = 1_400
    product = money(D(fnbi) / D(wi) * D(ctop))
    credit = min(nbit, product)
    unused = nbit - credit
    # 1,400 is under 15% of 10,000
    under_cap = nbit < fifteen

    expect = {
        "fifteen_of_gross": 1_500,
        "excess_over_fifteen": 1_000,
        "inside_cap": 1_500,
        "fraction_product": 800,
        "credit": 800,
        "unused": 600,
        "under_cap": True,
    }
    got = {
        "fifteen_of_gross": fifteen,
        "excess_over_fifteen": excess,
        "inside_cap": inside_cap,
        "fraction_product": product,
        "credit": credit,
        "unused": unused,
        "under_cap": under_cap,
    }
    assert got == expect, (got, expect)
    return got


def main():
    e = estate()
    f = ftc()
    print("estate", e)
    print("ftc", f)
    print("PASS independent recompute 2026-12-06")


if __name__ == "__main__":
    main()
