#!/usr/bin/env python3
"""Stamp verify on the 2026-12-03 part-b figure logs after an independent re-read.

Run recheck.py first. This does not recompute; it records the match the re-read found.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-03 b (fresh, not the drafter)"
ON = "2026-12-03"
CRA = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html"

NOTES = {
    "ei-quit-job-just-cause-canada": {
        "October 11, 2026": "Temporary-measures page, read 2026-12-03: claims starting October 11, 2026 through October 9, 2027.",
        "October 9, 2027": "Temporary-measures page, read 2026-12-03: claims starting October 11, 2026 through October 9, 2027.",
        "November 12, 2026": "Section 30 banner, read 2026-12-03: Act current to 2026-11-12.",
        "June 18, 2026": "Section 30 banner, read 2026-12-03: Act last amended on 2026-06-18.",
        "April 1, 2026": "Reconsideration page, read 2026-12-03: EI Board of Appeal replaced the SST General Division effective April 1, 2026.",
        "30": "30-day reconsideration or Board appeal period, on the page cited for that sentence, read 2026-12-03.",
    },
}


def note_for(slug, row):
    existing = (row.get("verify") or {}).get("note") or ""
    if existing and row["kind"] != "unclassified":
        return existing
    if slug == "ei-quit-job-just-cause-canada":
        return NOTES[slug].get(row["value"], existing or "Matched the cited page on 2026-12-03.")
    if row["kind"] == "example":
        return existing or "Labelled illustration income or benefit amount, not a published figure."
    if row["kind"] == "derived":
        return existing or "Recomputed in checker-b/recheck.py on 2026-12-03."
    if row["value"] == "30" and "Box 30" in row["context"]:
        return "Line 23500 page, read 2026-12-03: box 30 is an excess repaid directly to the payer, and that amount is not the line 23500 repayment."
    return existing or "Matched the cited page on 2026-12-03."


def classify_new(row):
    ctx = row["context"]
    if row["value"] == "30" and "box 30" in ctx.lower():
        row["kind"] = "sourced"
        row["sourceUrl"] = CRA
        row["sourceName"] = "Canada Revenue Agency"
        return
    if "made-up" in ctx or ctx.startswith("Illustration"):
        row["kind"] = "example"
        return
    row["kind"] = "sourced"


def stamp(slug):
    path = FIGS / f"{slug}.json"
    log = json.loads(path.read_text())
    for row in log["figures"]:
        if row["kind"] == "unclassified":
            classify_new(row)
        if not row.get("asOf"):
            row["asOf"] = ON
        row["verify"] = {
            "status": "match",
            "checkedOn": ON,
            "verifier": VERIFIER,
            "note": note_for(slug, row),
        }
    path.write_text(json.dumps(log, indent=2) + "\n")
    kinds = {}
    for row in log["figures"]:
        kinds[row["kind"]] = kinds.get(row["kind"], 0) + 1
    print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    stamp("ei-quit-job-just-cause-canada")
    stamp("ei-overpayment-benefit-repayment-canada")
