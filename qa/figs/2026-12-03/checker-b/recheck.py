#!/usr/bin/env python3
"""Independent recompute for the 2026-12-03 part-b EI posts.

Does not import the drafter's model.py. Official inputs are the dollars
printed on the CRA pages fetched today (2026-12-03). Derived rows in the
figures log must equal this arithmetic. Sourced needles must appear in the
page text saved beside this script.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
FIGS = ROOT / "content" / "figures"

# CRA payroll table, read 2026-12-03: maximum annual insurable earnings.
MIE = {2025: 65_700, 2026: 68_900, 2027: 70_800}
RATE = 0.30
# CRA line 23500, benefits received in 2025.
CRA_2025_THRESHOLD = 82_125


def money(n):
    return round(float(n) + 0, 2)


def threshold(year):
    return money(MIE[year] * 1.25)


def repayment(income, regular_benefits, year_threshold):
    """Section 145: 30% of the lesser of included benefits and income over the threshold.
    Zero when income is not over the threshold or there are no included benefits.
    """
    income = money(income)
    regular_benefits = money(regular_benefits)
    year_threshold = money(year_threshold)
    if income <= year_threshold or regular_benefits <= 0:
        return 0.0
    excess = money(income - year_threshold)
    base = min(regular_benefits, excess)
    return money(base * RATE)


def parse_amount(value):
    cleaned = value.replace("$", "").replace(",", "").strip()
    return money(cleaned)


def main():
    errors = []
    t2025 = threshold(2025)
    t2026 = threshold(2026)
    t2027 = threshold(2027)
    if t2025 != CRA_2025_THRESHOLD:
        errors.append(f"1.25 x {MIE[2025]} = {t2025}, CRA page prints {CRA_2025_THRESHOLD}")
    expected = {
        "t2025": t2025,
        "t2026": t2026,
        "t2027": t2027,
        "b_excess": money(90_000 - t2025),
        "b_repay": repayment(90_000, 8_000, t2025),
        "c_excess": money(100_000 - t2025),
        "c_repay": repayment(100_000, 20_000, t2025),
        "d_repay": repayment(100_000, 4_000, t2025),
        "a_repay": repayment(70_000, 8_000, t2025),
        "b2026_excess": money(90_000 - t2026),
        "b2026_repay": repayment(90_000, 8_000, t2026),
    }
    print("independent arithmetic")
    for k, v in expected.items():
        print(f"  {k} = {v}")

    # Hand checks the post's printed results must satisfy.
    must = {
        "t2025": 82125.0,
        "t2026": 86125.0,
        "t2027": 88500.0,
        "b_excess": 7875.0,
        "b_repay": 2362.50,
        "c_excess": 17875.0,
        "c_repay": 5362.50,
        "d_repay": 1200.0,
        "a_repay": 0.0,
        "b2026_excess": 3875.0,
        "b2026_repay": 1162.50,
    }
    for k, v in must.items():
        if expected[k] != v:
            errors.append(f"{k}: computed {expected[k]} != {v}")

    allowed_derived = {must[k] for k in must}
    log = json.loads((FIGS / "ei-overpayment-benefit-repayment-canada.json").read_text())
    derived = [f for f in log["figures"] if f["kind"] == "derived"]
    for f in derived:
        amount = parse_amount(f["value"])
        note = (f.get("verify") or {}).get("note") or ""
        if amount not in allowed_derived:
            errors.append(f"derived {f['id']} {f['value']} is not an independent result")
            continue
        # Re-evaluate the row's own formula. Only the official inputs and
        # the illustration incomes already labelled in the post are allowed.
        formula = note.split(";")[0].strip()
        if not re.fullmatch(r"[0-9.+\-*/\s]+", formula):
            errors.append(f"derived {f['id']} note is not a plain formula: {note!r}")
            continue
        try:
            got = money(eval(formula, {"__builtins__": {}}, {}))  # noqa: S307 — digits and operators only
        except Exception as e:
            errors.append(f"derived {f['id']} formula failed: {e}")
            continue
        if got != amount:
            errors.append(f"derived {f['id']} formula {formula} = {got}, row says {amount}")

    needles = {
        "temp": ["October 11, 2026", "October 9, 2027", "most recent reason for separation"],
        "recon": ["30 days", "April 1, 2026", "Employment Insurance Board of Appeal"],
        "act-30": ["2026-11-12", "2026-06-18", "section 7 or 7.1"],
        "act-112": ["30 days"],
        "act-145": ["1.25", "30%", "June 30, 1996", "April 30", "less than one week"],
        "act-38": ["three times the claimant", "145(2)"],
        "cra-23500": ["$82,125", "box 15", "box 7", "30%", "box 30", "line 23200"],
        "cra-prem": ["$65,700", "$68,900", "$70,800"],
        "over": ["36 months", "72 months", "50%", "1-866-864-5823"],
        "repay": ["10 business days", "1-866-864-5823", "Receiver General for Canada"],
        "leave": ["within 3 weeks", "only reasonable alternative"],
        "act-29": ["no reasonable alternative", "any other reasonable circumstances that are prescribed"],
    }
    for key, phrases in needles.items():
        text = (PAGES / f"{key}.txt").read_text()
        for phrase in phrases:
            if phrase not in text:
                errors.append(f"page {key} does not contain {phrase!r}")

    # Line 23500 must NOT already print the 2026 or 2027 products.
    cra = (PAGES / "cra-23500.txt").read_text()
    for unpublished in ("$86,125", "$88,500", "86125", "88500"):
        if unpublished in cra.replace(",", ""):
            errors.append(f"line 23500 now prints {unpublished}; the post must stop calling it unpublished")

    print(f"derived rows checked: {len(derived)}")
    if errors:
        print("FAIL")
        for e in errors:
            print(" -", e)
        sys.exit(1)
    print("recheck ok")


if __name__ == "__main__":
    main()
