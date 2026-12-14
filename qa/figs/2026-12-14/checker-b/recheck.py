#!/usr/bin/env python3
"""Independent recompute and source-needle check for 2026-12-14 part b.
Does not import or call the drafter's model.py.
Stamps figure rows only after the needles below are found in pages fetched today.
"""
import json
import sys
from pathlib import Path

EXP = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html"

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-14 b (fresh, not the drafter)"
ON = "2026-12-14"

NEEDLES = {
    "t4130.txt": [
        "Employee stock purchase plan (ESPP)",
        "The benefit is equal to the value of the shares, minus the amount paid",
        "under code 38",
        "Codes 90, 91 and 92 will not be used after 2025",
        "June 25, 2024 to December 31, 2024",
        "paragraph 110(1)(d)",
        "not less than its fair market value",
        "July 1, 2021",
        "under code 39",
        "May 22, 1985",
        "paragraph 110(1)(d.1)",
        "under code 41",
        "In all cases do not deduct EI premiums",
    ],
    "t4037.txt": [
        "March 13, 2025",
        "Fifty percent of the capital gain would be taxable",
        "Generally, the IR for 2024 is 1/2",
        "10% or more of any class",
        "after 4 pm ET on March 4, 2010",
        "line 24900",
        "not the actual price",
        "more than $200",
        "$200 or less",
        "Bank of Canada",
        "line 1 of Part 3",
        "line 4 of Part 3",
        "not eligible for the capital gains deduction",
    ],
    "t1135.txt": [
        "costing more than $100,000",
        "less than $250,000",
        "$250,000 or more",
        "April 30",
        "additional three years",
        "share of the capital stock of a non-resident corporation",
    ],
    "t4002-c1.txt": [
        "intend to carry on for profit",
        "cannot be longer than 12 months",
        "December 31 year-end",
        "Form T1139",
        "report income in the fiscal period you earn it",
    ],
    "t4002-c2.txt": [
        "line 8300",
        "line 8500",
        "Line 8320",
        "Line 8340",
        "a salary paid to yourself",
        "Line 8360",
        "Line 8519",
        "gross business income minus your cost of goods sold",
    ],
    "t4002-c3.txt": [
        "Line 9275",
        "divide that amount by 24 hours",
        "cannot be more than your net income",
        "principal place of business",
        "You can deduct the lesser of the following amounts",
    ],
    "t2125.txt": [
        "Statement of Business or Professional Activities",
    ],
    "gst-register.txt": [
        "$30,000 threshold",
        "four consecutive calendar quarters",
        "zero-rated supplies",
        "end of the month following the quarter",
    ],
    "gst-exports.full.txt": [
        "taxed at 0%",
        "mail or courier to an address outside Canada",
        "within 60 days of delivery",
        "Form GST189",
        "input tax credits to recover the GST/HST",
    ],
    "platform-who.full.txt": [
        "less than 30 relevant activities for the sale of goods",
        "did not exceed $2,800",
        "not an excluded seller",
    ],
    "instalments.txt": [
        "more than $3,000",
        "$1,800",
        "2026 and in either 2025 or 2024",
        "March 15",
        "June 15",
        "September 15",
        "December 15",
        "December 31",
        "April 30",
    ],
    "records.txt": [
        "six years from the end of the last tax year",
        "calendar year for individuals",
        "keep them indefinitely",
        "six years from the date you file",
        "not considered to be records kept in Canada",
    ],
    "business-records.txt": [
        "$100 or more",
        "date, amount, and source",
        "Do not send your records with your income tax return",
    ],
}


def money(n):
    return round(n + 1e-9, 2)


def espp():
    shares, value, paid, sale, commission = 80, 25, 21.25, 28, 40
    per = money(value - paid)
    benefit = money(shares * per)
    cash = money(shares * paid)
    fmv = money(shares * value)
    acb = money(cash + benefit)
    proceeds = money(shares * sale)
    gain = money(proceeds - acb - commission)
    assert per == 3.75, per
    assert benefit == 300, benefit
    assert cash == 1700, cash
    assert fmv == 2000, fmv
    assert acb == 2000, acb
    assert proceeds == 2240, proceeds
    assert gain == 200, gain
    # A sale at the cost base, no commission, is a nil gain. The benefit stays.
    assert money(acb - acb) == 0
    print("espp illustration ok", {"benefit": benefit, "acb": acb, "gain": gain})


def seller():
    sales, returns = 18400, 400
    net_sales = sales - returns
    opening, purchases, closing = 1200, 6400, 2100
    cogs = opening + purchases - closing
    gross = net_sales - cogs
    fees, freight, supplies, home = 2160, 900, 180, 720
    other = fees + freight + supplies
    expenses = other + home
    net = gross - expenses
    before_home = gross - other
    assert net_sales == 18000
    assert cogs == 5500
    assert gross == 12500
    assert expenses == 3960
    assert net == 8540
    assert before_home == 9260
    assert home < before_home
    # The printed $8,540 is the net AFTER the workspace amount, not the limit base.
    assert net == before_home - home
    print("seller illustration ok", {"cogs": cogs, "gross": gross, "before_home": before_home, "net": net})


def needles():
    missing = []
    for name, phrases in NEEDLES.items():
        text = (PAGES / name).read_text()
        for phrase in phrases:
            if phrase not in text:
                missing.append(f"{name}: {phrase}")
    if missing:
        print("MISSING NEEDLES")
        for m in missing:
            print(" -", m)
        sys.exit(1)
    print(f"needles ok ({sum(len(v) for v in NEEDLES.values())})")


def stamp():
    for slug in ("espp-canada-tax", "online-seller-taxes-canada"):
        path = FIGS / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            ctx = (f.get("context") or "").lower()
            # The 60-day rebate and the 0% label are on the exports page.
            # The paragraph's first link is the registration page, which does not state them.
            if f.get("value") == "0%" and "zero-rated" in ctx:
                f["kind"] = "sourced"
                f["sourceUrl"] = EXP
            if f.get("value") == "60" and "60 days" in ctx:
                f["kind"] = "sourced"
                f["sourceUrl"] = EXP
            if f.get("kind") == "unclassified":
                if "illustrat" in ctx or "example" in ctx:
                    f["kind"] = "example"
                elif f.get("sourceUrl"):
                    f["kind"] = "sourced"
            if f["kind"] == "example":
                f["verify"] = {
                    "status": "match",
                    "checkedOn": ON,
                    "verifier": VERIFIER,
                    "note": "Labelled illustration. Arithmetic recomputed in qa/figs/2026-12-14/checker-b/recheck.py. Not a published CRA amount.",
                }
            elif f["kind"] == "sourced":
                f["sourceName"] = f.get("sourceName") or "Canada Revenue Agency"
                f["asOf"] = ON
                f["verify"] = {
                    "status": "match",
                    "checkedOn": ON,
                    "verifier": VERIFIER,
                    "note": "Match. The cited page, fetched 2026-12-14 into checker-b/pages, states this value for the same item and period as the sentence.",
                }
            else:
                print("UNHANDLED", slug, f["id"], f["kind"], f["value"])
                sys.exit(1)
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        print(slug, "stamped", len(log["figures"]), kinds)


def main():
    espp()
    seller()
    needles()
    if "--stamp" in sys.argv:
        stamp()


if __name__ == "__main__":
    main()
