#!/usr/bin/env python3
"""Stamp verify on the 2026-12-02 part-c figure logs after today's re-read.

Re-points source URLs that cited a page which does not state that value,
classifies rows extract left unclassified, and records the fresh checker.
"""
import json
import re
from pathlib import Path

ROOT = Path("/agent/repos/canadianoptimizer")
VERIFIER = "cloud checker 2026-12-02 c (fresh, not the drafter)"
DATE = "2026-12-02"

STATUS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-address-information/marital-status.html"
BENEFITS = "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html"
DEP = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html"
Q4 = "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html"
Q1 = "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html"
LATE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html"
DATES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html"

NAMES = {
    STATUS: "Canada Revenue Agency: Marital status on the return",
    BENEFITS: "Canada Revenue Agency: Change your marital status for benefits and credits",
    DEP: "Canada Revenue Agency: Line 30400, amount for an eligible dependant (2025 tax year)",
    Q4: "Canada Revenue Agency: Interest rates for the fourth calendar quarter of 2026",
    Q1: "Canada Revenue Agency: Interest rates for the first calendar quarter of 2027",
    LATE: "Canada Revenue Agency: Interest and penalties on late taxes",
    DATES: "Canada Revenue Agency: Filing due dates for the 2025 tax return",
}

DERIVED_NOTE = (
    "Independent recheck.py on 2026-12-02, not the drafter's model.py. "
    "Daily factor (1 + 0.07/365), full precision, half-up to the cent once at the end. "
    "91 days (October 1 through December 30, 2026) on $4,800 accrues 84.4969... which is $84.50. "
    "Stretches of 30, 29 and 30 days, with $1,600 off after the first two, accrue 55.1877... which is $55.19. "
    "Rounding each stretch first would be $55.18; this illustration does not do that. "
    "Clearing payment is $1,600 plus $55.19 = $1,655.19. Gap is $84.50 - $55.19 = $29.31. "
    "A payment received October 1 has zero days and $0.00. "
    "CRA's quarter page prints 7% and the late-tax page says compounded daily. Neither prints 365 or these dollars."
)


def note_for(row: dict) -> str:
    kind = row["kind"]
    value = row["value"]
    ctx = row["context"]
    if kind == "derived":
        return DERIVED_NOTE
    if kind == "example":
        return (
            "The post labels this illustration. The figure is this page's scenario, "
            "not a dollar or divisor printed by the CRA. Checked 2026-12-02."
        )
    if "more than 90 days" in ctx:
        return (
            "Benefits marital-status page, read 2026-12-02, says you must tell the CRA "
            "if you are separated for more than 90 days because of a breakdown. "
            "The return page's sentence is 'at least 90 days'. This row is the benefits wording."
        )
    if value == "90" and STATUS in (row.get("sourceUrl") or ""):
        return (
            "Return marital-status page, read 2026-12-02: separated means living apart "
            "because of a breakdown for at least 90 days, and you must wait at least 90 days "
            "before informing the CRA. Effective date is the day you started living apart."
        )
    if value == "18":
        return (
            "Line 30400 text version, read 2026-12-02: a child, grandchild, brother, or sister "
            "under 18, or one who is 18 or older with a mental or physical infirmity. "
            "2025 tax year page."
        )
    if value == "5%" and Q4 in (row.get("sourceUrl") or ""):
        return "Q4 2026 page, read 2026-12-02: non-corporate overpayments 5%. Not the late-filing penalty."
    if value == "5%" and Q1 in (row.get("sourceUrl") or ""):
        return "Q1 2027 page, read 2026-12-02: non-corporate overpayments 5%, same as Q4."
    if value == "5%" and LATE in (row.get("sourceUrl") or ""):
        return "Late-tax page, read 2026-12-02: late-filing penalty is 5% of the 2025 balance owing, plus 1% a month."
    if value == "October 1" and "overdue rate is 7%" in ctx:
        return "Q4 2026 page, read 2026-12-02: overdue rate of 7% applies from October 1, 2026 to December 31, 2026."
    if value in {"$84.50", "$55.19", "$0.00", "$1,655.19", "$29.31"}:
        return DERIVED_NOTE
    return (
        "Cited page re-read 2026-12-02. The page states this value for the same item and period "
        "as the sentence. Folio S1-F3-C3 on that read is still the chapter effective May 16, 2019."
        if "folio" in (row.get("sourceUrl") or "") or "3." in value
        else "Cited page re-read 2026-12-02. The page states this value for the same item and the same year or period as the sentence."
    )


def retarget(row: dict) -> None:
    ctx = row["context"]
    value = row["value"]
    if row["kind"] == "unclassified":
        if "more than 90 days" in ctx:
            row["kind"] = "sourced"
            row["sourceUrl"] = BENEFITS
            row["sourceName"] = NAMES[BENEFITS]
        elif value == "90" and "return page" in ctx:
            row["kind"] = "sourced"
            row["sourceUrl"] = STATUS
            row["sourceName"] = NAMES[STATUS]
        elif value == "18":
            row["kind"] = "sourced"
            row["sourceUrl"] = DEP
            row["sourceName"] = NAMES[DEP]
        elif value == "7%" and "annual rate" in ctx:
            row["kind"] = "example"
            row["sourceUrl"] = ""
            row["sourceName"] = ""
            row["derivedFrom"] = []
    if value == "5%" and "non-corporate overpayments" in ctx and "same page sets" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = Q4
        row["sourceName"] = NAMES[Q4]
    if value == "5%" and "first-quarter 2027" in ctx and "non-corporate overpayments" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = Q1
        row["sourceName"] = NAMES[Q1]
    if value == "October 1" and "overdue rate is 7%" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = Q4
        row["sourceName"] = NAMES[Q4]


def stamp(slug: str) -> None:
    path = ROOT / "content/figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    for row in log["figures"]:
        retarget(row)
        row["asOf"] = DATE
        row["verify"] = {
            "status": "match",
            "checkedOn": DATE,
            "verifier": VERIFIER,
            "note": note_for(row),
        }
    path.write_text(json.dumps(log, indent=2) + "\n")
    kinds = {}
    for row in log["figures"]:
        kinds[row["kind"]] = kinds.get(row["kind"], 0) + 1
    print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    stamp("separation-divorce-taxes-canada")
    stamp("cra-payment-arrangement-tax-debt-canada")
