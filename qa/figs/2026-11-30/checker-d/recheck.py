#!/usr/bin/env python3
"""Independent arithmetic for the 2026-11-30 part D check.

Does not import the drafter's model.py. Rates are the ones read from the
Playwright captures under pages/ on 2026-11-30. This script recomputes the
RRIF example and the CPP contribution example and checks that the captured
pages still contain the sourced thresholds.
"""
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

PAGES = Path(__file__).resolve().parent / "pages"


def money(value: Decimal) -> Decimal:
    return value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def bracket_tax(income: Decimal, brackets):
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


def need(path: Path, needles):
    text = path.read_text(errors="replace")
    missing = [n for n in needles if n not in text]
    print(f"{path.name}: {'OK' if not missing else 'MISSING ' + ', '.join(missing)}")
    return not missing


def rrsp():
    income = Decimal("300000")
    fed, fed_rows = bracket_tax(income, FED)
    ont, ont_rows = bracket_tax(income, ONT)
    base = ont
    # Each surtax term rounded to the nearest cent, then added.
    # T4032-ON 2026: 20% of basic provincial tax over $5,818, plus 36% over $7,446.
    over_low = base - Decimal("5818")
    over_high = base - Decimal("7446")
    part20 = money(over_low * Decimal("0.20"))
    part36 = money(over_high * Decimal("0.36"))
    surtax = money(part20 + part36)
    # Taxable income over $200,000: lesser of $900 and $750 + 25% of the excess.
    excess = income - Decimal("200000")
    ohp_formula = Decimal("750") + excess * Decimal("0.25")
    ohp = min(Decimal("900"), ohp_formula)
    combined_brackets = money(fed + ont)
    combined = money(fed + ont + surtax + ohp)
    print("RRIF example")
    print(" federal", fed)
    for row in fed_rows:
        print("  ", row)
    print(" ontario bracket", ont)
    for row in ont_rows:
        print("  ", row)
    print(" surtax parts", part20, part36, "surtax", surtax)
    print(" ohp formula", ohp_formula, "ohp", ohp)
    print(" bracket combined", combined_brackets)
    print(" full combined", combined)
    print(" top bracket marginal", money((Decimal("0.33") + Decimal("0.1316")) * Decimal("100")))
    assert fed == Decimal("72976.05")
    assert ont == Decimal("31403.99")
    assert part20 == Decimal("5117.20")
    assert part36 == Decimal("8624.88")
    assert surtax == Decimal("13742.08")
    assert ohp == Decimal("900")
    assert combined_brackets == Decimal("104380.04")
    assert combined == Decimal("119022.12")


def cpp():
    earnings = Decimal("40000")
    exemption = Decimal("3500")
    rate = Decimal("0.0595")
    employee = money((earnings - exemption) * rate)
    self_employed = money(employee * 2)
    maximum_employee = Decimal("4230.45")
    pct = money(employee / maximum_employee * Decimal("100"))
    band = Decimal("85000") - Decimal("74600")
    cpp2 = money(band * Decimal("0.04"))
    print("CPP example")
    print(" employee", employee)
    print(" self-employed", self_employed)
    print(" percent of max", pct)
    print(" cpp2 band", band, "cpp2 max check", cpp2)
    assert employee == Decimal("2171.75")
    assert self_employed == Decimal("4343.50")
    assert pct == Decimal("51.34")
    assert band == Decimal("10400")
    assert cpp2 == Decimal("416.00")


def main():
    rrsp()
    cpp()
    ok = True
    ok &= need(PAGES / "rates2026.txt", ["$58,523", "14%", "$117,045", "20.5%", "$181,440", "26%", "$258,482", "29%", "33%", "$53,891", "5.05%", "$107,785", "9.15%", "$150,000", "11.16%", "$220,000", "12.16%", "13.16%", "2026"])
    ok &= need(PAGES / "t4032on.txt", ["$5,818", "$7,446", "20%", "36%", "$12,989", "$900", "$750", "$200,000", "25%", "$300", "For 2026"])
    ok &= need(PAGES / "cpprates.txt", ["$74,600", "$3,500", "$71,100", "5.95", "$4,230.45", "$8,460.90", "2026"])
    ok &= need(PAGES / "cpp2.txt", ["$85,000", "4%", "$416", "$832", "2026"])
    ok &= need(PAGES / "prb-amount.txt", ["$26.25", "$54.69", "July 2026", "at age 65"])
    ok &= need(PAGES / "cpp-payments.txt", ["$26.25", "$54.69", "January 2026", "July 2026"])
    ok &= need(PAGES / "prb-receive.txt", ["automatically added", "after age 70", "January 1"])
    ok &= need(PAGES / "work.txt", ["60 to 70", "CPT30", "July 1, 2026", "June 15, 2027", "at least 65"])
    ok &= need(PAGES / "rc4177.txt", ["immediately before death", "$200,000", "box 28", "box 34", "18 years", "60 days", "71 years", "December 31"])
    ok &= need(PAGES / "rc4178.txt", ["immediately before death", "box 22", "box 18", "box 16", "box 24", "$200,000", "successor annuitant"])
    ok &= need(PAGES / "t4rsp.txt", ["box 18", "box 34", "Quebec"])
    print("PAGE NEEDLES", "PASS" if ok else "FAIL")


if __name__ == "__main__":
    main()
