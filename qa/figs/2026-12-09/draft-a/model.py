"""Arithmetic behind labelled examples in the 2026-12-09 draft-a posts.

These are not extra published rates. The Trillium dollars apply the
phrase "about 4 percent" to a labelled income. The RAMQ and Fair
PharmaCare lines re-check the invoices those pages already print.
"""

def trillium_illustration(line_23600=40_000, line_12500=0):
    """Ontario says the deductible is usually about 4 percent of
    after-tax household income (line 23600 minus line 12500).
    The confirmation letter is the real deductible. This is the
    illustration on provincial-drug-plans-canada.
    """
    base = line_23600 - line_12500
    annual = base * 0.04
    quarterly = annual / 4
    return annual, quarterly


def ramq_invoice(cost="60.00", deductible="21.25"):
    """RAMQ's published invoice for July 1, 2026 to June 30, 2027.
    30 percent of 38.75 is 11.625, which half-up rounding prints as
    $11.63. The plan's printed $27.12 is 38.75 minus that $11.63,
    not a second half-up of 27.125 (that would be $27.13).
    21.25 + 11.63 = 32.88.
    """
    from decimal import Decimal, ROUND_HALF_UP
    cost, deductible = Decimal(cost), Decimal(deductible)
    remainder = cost - deductible
    you = (remainder * Decimal("0.30")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    # 38.75 * 0.70 is 27.125, which half-up would make 27.13. The page
    # prints $27.12, which is the remainder after the patient's rounded
    # 30 percent: 38.75 - 11.63. That is the figure this model checks.
    ramq = remainder - you
    paid = deductible + you
    return remainder, you, ramq, paid


def garcia(eligible=833, rate=0.70, deductible=650):
    """B.C.'s published Garcia walk-through. 70 percent of 833 is
    583.1; the page prints $583. The family share is 833 - 583 = 250.
    650 + 250 = 900, the printed family maximum.
    """
    plan_exact = eligible * rate
    plan_printed = 583
    family = eligible - plan_printed
    total = deductible + family
    return plan_exact, plan_printed, family, total


if __name__ == "__main__":
    from decimal import Decimal
    annual, quarterly = trillium_illustration()
    assert annual == 1_600
    assert quarterly == 400
    remainder, you, ramq, paid = ramq_invoice()
    assert remainder == Decimal("38.75")
    assert you == Decimal("11.63")
    assert ramq == Decimal("27.12")
    assert paid == Decimal("32.88")
    exact, printed, family, total = garcia()
    assert abs(exact - 583.1) < 0.001
    assert family == 250
    assert total == 900
    print("trillium", annual, quarterly)
    print("ramq", remainder, you, ramq, paid)
    print("garcia exact", exact, "printed", printed, "family", family, "max", total)
