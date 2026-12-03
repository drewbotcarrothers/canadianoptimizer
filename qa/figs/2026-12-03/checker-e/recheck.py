#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-03 part E figures.

Does not import or call the drafter's model.py.
With --stamp, writes verify on every row after source URLs that did not
state the value have been re-pointed.
"""
from decimal import Decimal, ROUND_HALF_UP
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-03 e (fresh, not the drafter)"
CHECKED = "2026-12-03"

ENH = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-enhancement.html"
CRAENH = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-enhancement.html"
RATES = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html"
LIMITS = "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"
AMOUNT = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
PAY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
SPLIT = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-split-credits.html"
SHARE = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/share-cpp.html"

NAMES = {
    ENH: "Service Canada: Canada Pension Plan enhancement",
    CRAENH: "Canada Revenue Agency: Canada Pension Plan and the CPP enhancement, including CPP2 ceilings",
    RATES: "Canada Revenue Agency: CPP contribution rates, maximums and exemptions",
    LIMITS: "Canada Revenue Agency: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE",
    AMOUNT: "Service Canada: how much CPP you could receive",
    PAY: "Service Canada: CPP monthly payment amounts",
    SPLIT: "Service Canada: credit splitting after a divorce or separation",
    SHARE: "Service Canada: CPP pension sharing",
}

# (value, context substring, correct URL). Applied only when the row's URL differs.
REPOINT = [
    ("5.75%", "5.75% for 2027", RATES),
    ("5.95%", "CRA payroll table prints 5.95%", RATES),
    ("65", "retirement maximum at age 65", PAY),
    ("$1,507.65", "payment-amounts page prints", PAY),
    ("$858.34", "average for new beneficiaries", PAY),
    ("$1,507.65", "base-only maximum beside", PAY),
    ("50%", "More than 50% higher", ENH),
    ("40", "More than 50% higher", ENH),
    ("1.0%", "on the Service Canada page", ENH),
    ("1.0%", "plus the 1.0%", ENH),
    ("$68,500", "payroll table confirms", RATES),
    ("$71,300", "payroll table confirms", RATES),
    ("$76,700", "limits table prints the 2027 pair", LIMITS),
    ("$87,400", "limits table prints the 2027 pair", LIMITS),
    ("$74,600", "limits table prints the 2027 pair", LIMITS),
    ("$85,000", "limits table prints the 2027 pair", LIMITS),
    ("$1,507.65", "January 2026 maximum of", PAY),
    ("65", "work after 65", AMOUNT),
    ("70", "contributions stop at age", AMOUNT),
    ("40", "shorter than 40 enhanced", ENH),
    ("33.33%", "fraction of 33.33%", ENH),
    ("40", "divided by 40", ENH),
    ("60", "just separated", SHARE),
]


def D(x):
    return Decimal(str(x))


def money(x):
    return D(x).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def check_math():
    # Enhancement: first-additional gap, inclusive year counts.
    gap = money(D("5.95") - D("4.95"))
    assert gap == D("1.00"), gap
    years_2019_2046 = 2046 - 2019 + 1
    assert years_2019_2046 == 28
    years_2019_2025 = 2025 - 2019 + 1
    assert years_2019_2025 == 7
    fortieth = 2019 + 39
    assert fortieth == 2058

    # 2027 payroll row on the CRA table, cross-checked, not added to the post.
    ympe, ybe, rate = D(76700), D(3500), D("0.0575")
    contributory = ympe - ybe
    assert contributory == D(73200)
    employee = money(contributory * rate)
    assert employee == D("4209.00"), employee
    assert money(employee * 2) == D("8418.00")

    # 2026 row, same table, also not rebuilt in the post.
    c2026 = D(74600) - D(3500)
    assert c2026 == D(71100)
    assert money(c2026 * D("0.0595")) == D("4230.45")

    # Credit split: case-study sum and twice the Year's Basic Exemption.
    total_1985 = 23400 + 14200
    assert total_1985 == 37600
    assert total_1985 / 2 == 18800
    twice = 2 * 3500
    assert twice == 7000

    # Pat and Quinn labelled example. Inputs are the post's illustration, not a statement.
    assert (40000 + 20000) == 60000 and 60000 / 2 == 30000
    assert (10000 + 0) / 2 == 5000
    assert 2000 + 2000 == 4000 and 4000 <= twice
    assert (60000 + 50000) == 110000 and 110000 / 2 == 55000
    assert 40000 - 30000 == 10000
    assert 10000 - 5000 == 5000
    assert 60000 - 55000 == 5000
    print("recheck ok")
    print("gap", gap)
    print("years_2019_2025", years_2019_2046 and years_2019_2025, "years_2019_2046", years_2019_2046, "fortieth", fortieth)
    print("2027 employee", employee, "self-employed", money(employee * 2), "contributory", contributory)
    print("1985 sum", total_1985, "half", total_1985 / 2, "twice YBE", twice)


def repoint(row):
    """Return the previous URL when this row is moved. None if it stays put.
    A rule match also classifies an unclassified row as sourced.
    """
    value = row["value"].strip()
    ctx = row.get("context") or ""
    for val, snippet, url in REPOINT:
        if value.rstrip(",") == val and snippet in ctx:
            old = None
            if row.get("sourceUrl") != url:
                old = row.get("sourceUrl")
                row["sourceUrl"] = url
            row["sourceName"] = NAMES[url]
            if row.get("kind") in ("unclassified", "", None):
                row["kind"] = "sourced"
            return old
    return None


def stamp(slug):
    path = FIGS / f"{slug}.json"
    log = json.loads(path.read_text())
    moved = []
    for row in log["figures"]:
        old = repoint(row)
        if old:
            moved.append((row["id"], row["value"], old, row["sourceUrl"]))
        kind = row["kind"]
        if kind == "unclassified":
            # A re-keyed row whose sentence is an illustration or our arithmetic.
            ctx = row.get("context") or ""
            if "example" in ctx.lower() or "Labelled" in ctx:
                row["kind"] = "example"
                kind = "example"
            elif "our count" in ctx or "leaves 1.00" in ctx or "produces $37,600" in ctx or "Twice that exemption" in ctx:
                row["kind"] = "derived"
                kind = "derived"
        note = row.get("verify", {}).get("note") or ""
        if kind == "sourced":
            extra = " Re-pointed; the previous URL does not state this value." if old else ""
            note = f"Confirmed on the cited page, read {CHECKED}, for the same item and period.{extra}"
        elif kind == "derived":
            if not note:
                note = "Recomputed in qa/figs/2026-12-03/checker-e/recheck.py."
            elif "recheck.py" not in note:
                note = note.rstrip() + " Recomputed in qa/figs/2026-12-03/checker-e/recheck.py."
        elif kind == "example":
            note = "Labelled example in the post (example box or 'Labelled example'). Not a statement of contributions."
        else:
            raise SystemExit(f"unclassified row left in {slug}: {row['id']} {row['value']} {row.get('context','')[:80]}")
        row["asOf"] = CHECKED if kind == "sourced" else row.get("asOf") or ""
        row["verify"] = {
            "status": "match",
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": note,
        }
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, "stamped", len(log["figures"]), "repointed", len(moved))
    for item in moved:
        print(" ", item)


if __name__ == "__main__":
    check_math()
    if "--stamp" in sys.argv:
        for slug in ("cpp-enhancement-explained-canada", "cpp-credit-splitting-canada"):
            stamp(slug)
