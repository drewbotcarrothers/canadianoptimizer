#!/usr/bin/env python3
"""Independent recompute for the 2026-12-14 part-c checker.
Does not import the drafter's model.py. Rounding is half-up to the cent,
which is the rule the raise post states ("nearest cent" on each slice).
"""
from decimal import Decimal, ROUND_HALF_UP


def money(x):
    return Decimal(x).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def pct(part, whole, places="0.01"):
    return (Decimal(part) / Decimal(whole) * Decimal(100)).quantize(Decimal(places), rounding=ROUND_HALF_UP)


def main():
    fails = []

    def check(label, got, expected):
        got_s = f"{got}"
        exp_s = f"{expected}"
        ok = got_s == exp_s
        print(("OK " if ok else "FAIL "), label, got_s, "expected", exp_s)
        if not ok:
            fails.append(label)

    # Published 2026 inputs, confirmed on the fetched CRA pages.
    fed_cut = Decimal("58523")
    on_cut = Decimal("53891")
    fed_r1, fed_r2 = Decimal("0.14"), Decimal("0.205")
    on_r1, on_r2 = Decimal("0.0505"), Decimal("0.0915")
    cpp_rate, cpp_exempt = Decimal("0.0595"), Decimal("3500")
    ei_rate = Decimal("0.0163")
    bpa = Decimal("16452")
    sal_lo, sal_hi = Decimal("50000"), Decimal("62000")
    raise_amt = sal_hi - sal_lo

    def federal(income):
        base = min(income, fed_cut)
        over = max(income - fed_cut, 0)
        return money(base * fed_r1) + money(over * fed_r2)

    def ontario(income):
        base = min(income, on_cut)
        over = max(income - on_cut, 0)
        return money(base * on_r1) + money(over * on_r2)

    def cpp(income):
        return money((income - cpp_exempt) * cpp_rate)

    def ei(income):
        return money(income * ei_rate)

    f_lo, f_hi = federal(sal_lo), federal(sal_hi)
    o_lo, o_hi = ontario(sal_lo), ontario(sal_hi)
    c_lo, c_hi = cpp(sal_lo), cpp(sal_hi)
    e_lo, e_hi = ei(sal_lo), ei(sal_hi)
    check("federal 62k", f_hi, "8906.01")
    check("federal avg %", pct(f_hi, sal_hi), "14.36")
    check("ontario 62k", o_hi, "3463.47")
    check("ontario avg %", pct(o_hi, sal_hi), "5.59")
    check("fed+on 62k", f_hi + o_hi, "12369.48")
    check("combined avg %", pct(f_hi + o_hi, sal_hi), "19.95")
    check("marginal fed+on", money((fed_r2 + on_r2) * 100), "29.65")
    credit = money(bpa * fed_r1)
    check("bpa credit", credit, "2303.28")
    extra_f, extra_o = f_hi - f_lo, o_hi - o_lo
    extra_c, extra_e = c_hi - c_lo, e_hi - e_lo
    extra = extra_f + extra_o + extra_c + extra_e
    kept = raise_amt - extra
    check("extra federal", extra_f, "1906.01")
    check("extra ontario", extra_o, "938.47")
    check("cpp 50k", c_lo, "2766.75")
    check("cpp 62k", c_hi, "3480.75")
    check("extra cpp", extra_c, "714.00")
    check("ei 50k", e_lo, "815.00")
    check("ei 62k", e_hi, "1010.60")
    check("extra ei", extra_e, "195.60")
    check("four items", extra, "3754.08")
    check("kept", kept, "8245.92")
    left_lo = sal_lo - f_lo - o_lo - c_lo - e_lo
    left_hi = sal_hi - f_hi - o_hi - c_hi - e_hi
    check("left 50k", left_lo, "36893.25")
    check("left 62k", left_hi, "45139.17")
    check("left delta", left_hi - left_lo, "8245.92")
    check("after credit 50k", left_lo + credit, "39196.53")
    check("after credit 62k", left_hi + credit, "47442.45")
    in_fed = fed_cut - sal_lo
    over_fed = sal_hi - fed_cut
    check("still in 14%", in_fed, "8523")
    check("in 20.5%", over_fed, "3477")
    in_on = on_cut - sal_lo
    over_on = sal_hi - on_cut
    check("still in 5.05%", in_on, "3891")
    check("in 9.15%", over_on, "8109")
    myth_f = money(raise_amt * fed_r2)
    myth_o = money(raise_amt * on_r2)
    check("myth federal", myth_f, "2460.00")
    check("myth ontario", myth_o, "1098.00")
    check("myth total", myth_f + myth_o, "3558.00")
    brackets = extra_f + extra_o
    check("brackets", brackets, "2844.48")
    check("myth gap", myth_f + myth_o - brackets, "713.52")
    check("all-in %", pct(extra, raise_amt), "31.28")
    check("next dollar %", money((fed_r2 + on_r2 + cpp_rate + ei_rate) * 100), "37.23")
    ded = Decimal("2000")
    d_f, d_o = money(ded * fed_r2), money(ded * on_r2)
    check("deduction federal", d_f, "410.00")
    check("deduction ontario", d_o, "183.00")
    check("deduction total", d_f + d_o, "593.00")
    # Published additions the raise post states beside the groceries figures.
    check("445+234", Decimal("445") + Decimal("234"), "679")
    check("445*2", Decimal("445") * 2, "890")
    # Disability credit: 2026 disability amount times the 2026 first federal rate.
    check("dtc credit", money(Decimal("10341") * Decimal("0.14")), "1447.74")

    print("FAILS", len(fails))
    return 1 if fails else 0


if __name__ == "__main__":
    raise SystemExit(main())
