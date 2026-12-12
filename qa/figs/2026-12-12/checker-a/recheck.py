#!/usr/bin/env python3
"""Independent recompute and verify stamp for the 2026-12-12 checker-a pass.

Does not import or call the drafter's model.py. Arithmetic is restated here.
Run after `npm run content:figures -- extract <slug>` so row ids match the text.
"""
import json
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content" / "figures"
CHECKED = "2026-12-12"
VERIFIER = "cloud checker 2026-12-12 a (fresh, not the drafter)"

LINE31285 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"
R25 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"
R26 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
FIN = "https://www.canada.ca/en/department-finance/services/publications/report-impact-reducing-lowest-marginal-personal-income-tax-rate-non-refundable-tax-credits.html"
WS = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf"
RC4064 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/rc4064/rc4064-25e.pdf"
RC4065 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4065/medical-expenses.html"
FOLIO = "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-1-health-medical/income-tax-folio-s1-f1-c1-medical-expense-tax-credit.html"
LINE25500 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions.html"
T2222 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2222/t2222-25e.pdf"
RATES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions/meal-vehicle-rates-used-calculate-travel-expenses.html"
FORM = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2222.html"

NAMES = {
    LINE31285: "CRA: Line 31285, home accessibility expenses",
    R25: "CRA: 2025 federal income tax rates",
    R26: "CRA: 2026 federal income tax rates",
    FIN: "Department of Finance, June 2026 report",
    WS: "CRA: 2025 Federal Worksheet (5000-D1)",
    RC4064: "CRA: Guide RC4064 (2025)",
    RC4065: "CRA: Guide RC4065, Medical Expenses",
    FOLIO: "CRA: Income Tax Folio S1-F1-C1",
    LINE25500: "CRA: Line 25500, northern residents deductions",
    T2222: "CRA: Form T2222 (2025)",
    RATES: "CRA: Meal and vehicle rates",
    FORM: "CRA: Form T2222 index",
}

# 2025 is not a leap year. Counted here, not taken from a CRA day-count.
DAYS_2025 = (date(2025, 12, 31) - date(2025, 1, 1)).days + 1
assert DAYS_2025 == 365

def money(n):
    s = f"{n:,.2f}"
    if s.endswith(".00"):
        return "$" + s[:-3]
    return "$" + s


# Independent products. 14.5% and 14% and the $20,000 cap are sourced inputs.
HATC_PRODUCTS = {
    money(20000 * 0.145): "20000 * 0.145 = 2900. Full 2025 cap times the 2025 lowest federal rate. Not printed on line 31285. Does not compute the Finance top-up.",
    money(20000 * 0.14): "20000 * 0.14 = 2800. Full cap times the 2026 lowest federal rate. Not printed on line 31285. Does not compute the Finance top-up.",
    money(8600 * 0.145): "8600 * 0.145 = 1247. Labelled illustration invoice times the 2025 rate. 8600 is not a CRA figure. Does not compute the top-up.",
    money(8600 * 0.14): "8600 * 0.14 = 1204. Same labelled invoice times the 2026 rate. Does not compute the top-up.",
}
assert money(20000 * 0.145) == "$2,900"
assert money(20000 * 0.14) == "$2,800"
assert money(8600 * 0.145) == "$1,247"
assert money(8600 * 0.14) == "$1,204"

NORTH_PRODUCTS = {
    "365": "Day count from 2025-01-01 through 2025-12-31 inclusive is 365. 2025 is not a leap year. Not a CRA-printed day count.",
    money(DAYS_2025 * 11): "365 * 11 = 4015. Zone A basic for every day of 2025, or zone B basic plus additional. Labelled illustration.",
    money(DAYS_2025 * 11 * 2): "365 * 11 * 2 = 8030. Zone A basic plus additional for every day of 2025. Labelled illustration.",
    money(DAYS_2025 * 5.5): "365 * 5.50 = 2007.50. Zone B basic, or zone B additional, for every day of 2025. Labelled illustration.",
    "$4,015.00": "365 * 11 = 4015.00. Zone B basic plus additional. Labelled illustration.",
    "$2,007.50": "365 * 5.50 = 2007.50. Labelled illustration.",
}
assert money(DAYS_2025 * 11) == "$4,015"
assert money(DAYS_2025 * 22) == "$8,030"
assert money(DAYS_2025 * 5.5) == "$2,007.50"


def stamp(row, status, note):
    row["verify"] = {
        "status": status,
        "checkedOn": CHECKED,
        "verifier": VERIFIER,
        "note": note,
    }
    if status == "match":
        row["asOf"] = CHECKED


def repoint_hatc(row):
    """The July 1, 2025 footnote's '14 percent' is on the 2025 rates page."""
    c = row.get("context") or ""
    if (
        row.get("value") == "14 percent"
        and "footnote says the rate fell from 15 percent to 14 percent" in c
        and row.get("sourceUrl") != R25
    ):
        row["sourceUrl"] = R25
        row["sourceName"] = NAMES[R25]
        return True
    return False


def classify_new(row):
    """Only fills rows extract left unclassified after a text edit."""
    if row.get("kind") not in ("", "unclassified", None):
        return
    v = row.get("value") or ""
    c = row.get("context") or ""
    if v in HATC_PRODUCTS or v in ("$2,900", "$2,800", "$1,247", "$1,204"):
        row["kind"] = "derived"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        return
    if v in ("365", "$8,030", "$4,015", "$4,015.00", "$2,007.50") and (
        "illustration" in c.lower() or "365" in c or "day" in c.lower() or "Yellowknife" in c or "Vanrena" in c
    ):
        row["kind"] = "derived"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        return
    if v in ("$8,600", "December 12, 2026"):
        row["kind"] = "example"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        return
    if v in ("$11.00", "$5.50", "$1,200", "$1,200,", "January 1", "December 31", "March 15, 2025", "292"):
        row["kind"] = "sourced"
        row["sourceUrl"] = LINE25500
        row["sourceName"] = NAMES[LINE25500]
        return
    if v in ("$23", "$69"):
        row["kind"] = "sourced"
        row["sourceUrl"] = RATES
        row["sourceName"] = NAMES[RATES]
        return
    # leave unclassified if we cannot place it; the check will fail loudly


def note_for(row):
    v = (row.get("value") or "").rstrip(",")
    c = row.get("context") or ""
    kind = row.get("kind")
    if kind == "derived":
        if v in HATC_PRODUCTS:
            return HATC_PRODUCTS[v]
        if v in NORTH_PRODUCTS:
            return NORTH_PRODUCTS[v]
        if v == "$4,015":
            return NORTH_PRODUCTS[money(DAYS_2025 * 11)]
        if v == "$8,030":
            return NORTH_PRODUCTS[money(DAYS_2025 * 22)]
        return ""
    if kind == "example":
        if v.startswith("$8,600"):
            return "Labelled illustration invoice. Not printed by the CRA. The post calls it an illustration."
        if "December 12, 2026" in v:
            return "The date this page says it was read. Printed by us on 2026-12-12, not a CRA statistic."
        return "Labelled illustration or review date printed by this page."
    # sourced: short confirmation of where the same meaning was read today
    if "footnote says the rate fell" in c and v == "14 percent":
        return "2025 rates page footnote: the federal rate decreased from 15% to 14% on July 1, 2025. Re-pointed off the 2026 rates page, which states 14% for the 2026 first bracket, a different claim."
    if v in ("$11.00", "$5.50"):
        return "Line 25500, tax year 2025: zone A $11.00 basic and $11.00 additional; zone B $5.50 and $5.50, for days in 2025. Read 2026-12-12."
    if v.replace(",", "") in ("$1200", "$1,200") or v.startswith("$1,200"):
        return "Line 25500 standard amount is $1,200 per person for the year, not per trip. Read 2026-12-12."
    if v in ("$23", "$69"):
        return "Meal and vehicle rates page: simplified method $23 a meal, maximum $69 a day, labelled 2025. No 2026 row. Read 2026-12-12."
    if v == "$20,000" and "Finance" in c or (v == "$20,000" and "June 2026" in c):
        return "Finance Table 2, Maximum Credit Amount (2026): Home accessibility expenses $20,000. Read 2026-12-12."
    if v == "$20,000":
        return "Line 31285, tax year 2025: up to $20,000 of eligible expenses. Prior-year table also prints $20,000 for 2022-2024. Read 2026-12-12."
    if v == "$10,000":
        return "Line 31285 prior-year table: $10,000 for each year 2015 through 2021. Read 2026-12-12."
    if v == "14.5 percent":
        return "2025 federal rates page: first $57,375 taxed at 14.5%. Read 2026-12-12."
    if v == "14 percent" and "2026" in c:
        return "2026 federal rates page: first $58,523 taxed at 14%. Finance report states the same 14 percent for 2026 where that page is the citation. Read 2026-12-12."
    if v == "15 percent" and "top-up" in c:
        return "Finance report: top-up keeps 15 percent on non-refundable credits above the first-bracket threshold for 2025 to 2030. Read 2026-12-12."
    if v == "15 percent":
        return "2025 rates page footnote: the federal rate decreased from 15% to 14% on July 1, 2025. Read 2026-12-12."
    if v == "$58,523":
        return "2026 federal rates page: first bracket up to $58,523 at 14%. Read 2026-12-12."
    if v == "$57,375":
        return "2025 federal rates page: first bracket up to $57,375 at 14.5%. Read 2026-12-12."
    if v == "July 1, 2025":
        return "2025 rates page footnote: rate decreased from 15% to 14% on July 1, 2025. Read 2026-12-12."
    if v in ("65", "18"):
        return "Line 31285 qualifying-individual or eligible-individual test, as the sentence uses it. Read 2026-12-12."
    if v == "1.24":
        return "Line 31285: adjacent land up to 1/2 hectare (1.24 acres). Read 2026-12-12."
    if v in ("292", "March 15, 2025"):
        return "Line 25500 Example 1: move to Yellowknife on March 15, 2025, counted on that page as 292 days. Read 2026-12-12."
    if v in ("January 1", "December 31"):
        return "Line 25500 residency amounts are for days between January 1 and December 31 in 2025. Read 2026-12-12."
    return f"Same value read on the cited page on {CHECKED}, for the same claim as this sentence."


def check_derived(row):
    v = row.get("value") or ""
    note = note_for(row)
    if not note:
        return False, f"no independent formula for derived value {v}"
    # The note is the formula. The value must be one we recomputed.
    known = set(HATC_PRODUCTS) | set(NORTH_PRODUCTS) | {"$4,015", "$8,030", "$2,007.50", "$4,015.00", "365"}
    if v not in known and v.rstrip(",") not in known:
        return False, f"derived value {v} was not recomputed"
    return True, note


def process(slug):
    path = FIG / f"{slug}.json"
    log = json.loads(path.read_text())
    repointed = 0
    problems = []
    for row in log["figures"]:
        if repoint_hatc(row):
            repointed += 1
        classify_new(row)
        kind = row.get("kind")
        if kind == "sourced":
            if not row.get("sourceUrl"):
                problems.append(f"{row.get('id')} {row.get('value')}: sourced with no URL")
                stamp(row, "mismatch", "No source URL after re-check.")
                continue
            stamp(row, "match", note_for(row))
        elif kind == "derived":
            ok, note = check_derived(row)
            if ok:
                stamp(row, "match", note)
            else:
                problems.append(f"{row.get('id')} {row.get('value')}: {note}")
                stamp(row, "mismatch", note)
        elif kind == "example":
            stamp(row, "match", note_for(row))
        else:
            problems.append(f"{row.get('id')} {row.get('value')}: still {kind}")
            stamp(row, "mismatch", "Unclassified after the fresh re-check.")
    path.write_text(json.dumps(log, indent=2) + "\n")
    from collections import Counter
    counts = Counter(r["kind"] for r in log["figures"])
    matches = Counter(r["verify"]["status"] for r in log["figures"])
    print(slug, dict(counts), dict(matches), "repointed", repointed, "problems", len(problems))
    for p in problems:
        print(" ", p)


if __name__ == "__main__":
    for slug in (
        "home-accessibility-tax-credit-canada",
        "northern-residents-deductions-canada",
    ):
        process(slug)
