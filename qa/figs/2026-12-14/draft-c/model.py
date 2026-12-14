"""Arithmetic for the 2026-12-14 draft-c posts.

Rounding: each bracket slice, and each payroll line, is rounded to the nearest
cent with half-up (Decimal ROUND_HALF_UP) before the pieces are added.
Salaries $50,000 and $62,000 are labelled examples. Rates and thresholds are
the CRA figures read on December 14, 2026.
"""
from decimal import Decimal, ROUND_HALF_UP

def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def federal_tax(income: Decimal) -> Decimal:
    threshold = Decimal("58523")
    if income <= threshold:
        return money(income * Decimal("0.14"))
    return money(threshold * Decimal("0.14")) + money((income - threshold) * Decimal("0.205"))

def ontario_tax(income: Decimal) -> Decimal:
    threshold = Decimal("53891")
    if income <= threshold:
        return money(income * Decimal("0.0505"))
    return money(threshold * Decimal("0.0505")) + money((income - threshold) * Decimal("0.0915"))

def cpp_employee(income: Decimal) -> Decimal:
    pensionable = max(Decimal("0"), income - Decimal("3500"))
    return money(pensionable * Decimal("0.0595"))

def ei_employee(income: Decimal) -> Decimal:
    return money(income * Decimal("0.0163"))

def worksheet(income: Decimal) -> dict:
    fed = federal_tax(income)
    ont = ontario_tax(income)
    cpp = cpp_employee(income)
    ei = ei_employee(income)
    bpa = money(Decimal("16452") * Decimal("0.14"))
    left = income - fed - ont - cpp - ei
    return {
        "income": income,
        "federal": fed,
        "ontario": ont,
        "cpp": cpp,
        "ei": ei,
        "bpa_credit": bpa,
        "left_before_bpa": left,
        "left_after_bpa": left + bpa,
    }

if __name__ == "__main__":
    low = worksheet(Decimal("50000"))
    high = worksheet(Decimal("62000"))
    extra_fed = high["federal"] - low["federal"]
    extra_on = high["ontario"] - low["ontario"]
    extra_cpp = high["cpp"] - low["cpp"]
    extra_ei = high["ei"] - low["ei"]
    extra = extra_fed + extra_on + extra_cpp + extra_ei
    myth = money(Decimal("12000") * Decimal("0.205")) + money(Decimal("12000") * Decimal("0.0915"))
    actual_tax = extra_fed + extra_on
    print("low", low)
    print("high", high)
    print("extra", extra_fed, extra_on, extra_cpp, extra_ei, "total", extra, "kept", Decimal("12000") - extra)
    print("myth tax", myth, "actual tax", actual_tax, "gap", myth - actual_tax)
    print("fed slice", money(Decimal("8523") * Decimal("0.14")), money(Decimal("3477") * Decimal("0.205")))
    print("on slice", money(Decimal("3891") * Decimal("0.0505")), money(Decimal("8109") * Decimal("0.0915")))
    print("avg fed", money(high["federal"] / Decimal("62000") * Decimal("100")))
    print("avg on", money(high["ontario"] / Decimal("62000") * Decimal("100")))
    print("avg both", money((high["federal"] + high["ontario"]) / Decimal("62000") * Decimal("100")))
    print("rrsp", money(Decimal("2000") * Decimal("0.205")), money(Decimal("2000") * Decimal("0.0915")))
    print("single cgeb", Decimal("445") + Decimal("234"))
    print("couple cgeb", Decimal("445") * 2)
