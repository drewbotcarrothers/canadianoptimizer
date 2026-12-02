"""Arithmetic for the 2026-12-02 draft-e worked examples.

Pension sharing uses subsection 65.1(9): multiply one pension portion by
50% of (cohabitation months / joint-period months). The example sets the
other two portions to zero. Tax uses the 2026 federal rates only.

Child-rearing uses an average of labelled earnings. It is not a CPP formula.
"""

def sharing():
    ratio = 360 / 480
    assign = 0.5 * ratio
    alex_assigns = assign * 1200
    blake_assigns = assign * 400
    assert alex_assigns == 450
    assert blake_assigns == 150
    alex_after = 1200 - alex_assigns + blake_assigns
    blake_after = 400 - blake_assigns + alex_assigns
    assert alex_after == 900
    assert blake_after == 700
    assert 1200 + 400 == alex_after + blake_after == 1600
    monthly_move = alex_assigns - blake_assigns
    assert monthly_move == 300
    annual_move = monthly_move * 12
    assert annual_move == 3600
    alex_taxable_after = 80000 - annual_move
    blake_taxable_after = 30000 + annual_move
    assert alex_taxable_after == 76400
    assert blake_taxable_after == 33600
    tax_high = round(annual_move * 0.205, 2)
    tax_low = round(annual_move * 0.14, 2)
    assert tax_high == 738
    assert tax_low == 504
    assert tax_high - tax_low == 234
    return {
        "alex_after": alex_after,
        "blake_after": blake_after,
        "annual_move": annual_move,
        "federal_tax_saved": tax_high - tax_low,
    }


def child_rearing():
    years_at_rate = 32
    zero_years = 7
    rate = 50_000
    total_years = years_at_rate + zero_years
    earnings_sum = years_at_rate * rate
    assert total_years == 39
    assert earnings_sum == 1_600_000
    kept = round(earnings_sum / total_years, 2)
    dropped = earnings_sum / years_at_rate
    assert kept == 41_025.64
    assert dropped == 50_000
    gap = round(dropped - kept, 2)
    assert gap == 8_974.36
    return {"kept": kept, "dropped": dropped, "gap": gap}


if __name__ == "__main__":
    print(sharing())
    print(child_rearing())
