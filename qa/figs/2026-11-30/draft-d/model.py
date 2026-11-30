"""Arithmetic for the 2026-11-30 drafter D posts.

Rates and thresholds are copied from CRA pages read on 2026-11-30.
This file does not introduce a rate the pages did not print.
"""

from decimal import Decimal, ROUND_HALF_UP


def money(value: Decimal) -> Decimal:
    return value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def bracket_tax(income: Decimal, brackets: list[tuple[Decimal, Decimal]]) -> tuple[Decimal, list[tuple]]:
    """brackets are (top_of_bracket, rate). The last top may be above income."""
    tax = Decimal("0")
    prev = Decimal("0")
    rows = []
    for top, rate in brackets:
        slice_top = income if income < top else top
        if slice_top > prev:
            width = slice_top - prev
            piece = money(width * rate)
            rows.append((prev, slice_top, width, rate, piece))
            tax += piece
        if income <= top:
            break
        prev = top
    return money(tax), rows


FED = [
    (Decimal("58523"), Decimal("0.14")),
    (Decimal("117045"), Decimal("0.205")),
    (Decimal("181440"), Decimal("0.26")),
    (Decimal("258482"), Decimal("0.29")),
    (Decimal("100000000"), Decimal("0.33")),
]
ONT = [
    (Decimal("53891"), Decimal("0.0505")),
    (Decimal("107785"), Decimal("0.0915")),
    (Decimal("150000"), Decimal("0.1116")),
    (Decimal("220000"), Decimal("0.1216")),
    (Decimal("100000000"), Decimal("0.1316")),
]


def rrsp_example() -> None:
    income = Decimal("300000")
    fed, fed_rows = bracket_tax(income, FED)
    ont, ont_rows = bracket_tax(income, ONT)
    print("RRIF example taxable income", income)
    print("federal")
    for row in fed_rows:
        print(" ", row)
    print(" federal total", fed)
    print("ontario")
    for row in ont_rows:
        print(" ", row)
    print(" ontario total", ont)
    print(" combined", money(fed + ont))
    print(" top combined marginal", money((Decimal("0.33") + Decimal("0.1316")) * Decimal("100")))


def cpp_example() -> None:
    earnings = Decimal("40000")
    exemption = Decimal("3500")
    rate = Decimal("0.0595")
    employee = money((earnings - exemption) * rate)
    self_employed = money(employee * 2)
    maximum_employee = Decimal("4230.45")
    pct = money(employee / maximum_employee * Decimal("100"))
    yampe = Decimal("85000")
    ympe = Decimal("74600")
    cpp2_band = yampe - ympe
    cpp2_max = money(cpp2_band * Decimal("0.04"))
    print("employee contribution", employee)
    print("self-employed contribution", self_employed)
    print("percent of max employee contribution", pct)
    print("cpp2 band", cpp2_band, "times 4%", cpp2_max)


if __name__ == "__main__":
    rrsp_example()
    cpp_example()
