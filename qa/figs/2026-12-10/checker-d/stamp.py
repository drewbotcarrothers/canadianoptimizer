#!/usr/bin/env python3
"""Stamp verify on every 2026-12-10 part-d figure row after the fresh re-check.
Reclassifies the illustration $40,000 that was logged against the GST/HST rate page.
Re-points the line 23500 threshold row to the CRA page that prints the return lines.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-10 d (fresh, not the drafter)"
ON = "2026-12-10"
LINE = (
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/"
    "about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/"
    "line-23500-social-benefits-repayment.html"
)
MOVE = (
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/"
    "about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/"
    "line-21900-moving-expenses.html"
)

SLUGS = (
    "cost-of-selling-a-house-canada",
    "downsizing-home-retirement-canada",
)


def note_for(f: dict) -> str:
    if f.get("_note"):
        return f["_note"]
    if f["kind"] == "example":
        return (
            "Labelled illustration, assumption, or the source page's own example. "
            "Not a published fee, average, or assessment. Confirmed in the post text on 2026-12-10."
        )
    if f["kind"] == "derived":
        return (
            "Recomputed in qa/figs/2026-12-10/checker-d/recheck.py on 2026-12-10 "
            "from the labelled inputs and the official rate or band. "
            + (f.get("verify", {}).get("note") or "")
        ).strip()
    return (
        "Fetched the row's sourceUrl on 2026-12-10. The page states this value "
        "for the same item and the same year or period named in the row."
    )


def main() -> None:
    for slug in SLUGS:
        path = FIGS / f"{slug}.json"
        data = json.loads(path.read_text())
        for f in data["figures"]:
            f.pop("_note", None)
            ctx = f["context"]
            if (
                f["value"].startswith("$40,000")
                and "HST is 13 percent of that $40,000" in ctx
            ):
                f["kind"] = "example"
                f["sourceUrl"] = ""
                f["sourceName"] = ""
                f["asOf"] = ""
                f["derivedFrom"] = []
                f["_note"] = (
                    "Reclassified from sourced. The $40,000 is the illustration's assumed "
                    "commission (5 percent of the assumed $800,000). The CRA charge-and-collect "
                    "page states Ontario's 13 percent HST rate and does not state $40,000."
                )
            if f["value"] == "40" and "Only if the move meets the CRA's test" in ctx:
                f["kind"] = "sourced"
                f["sourceUrl"] = MOVE
                f["sourceName"] = "Canada Revenue Agency"
                f["asOf"] = ON
                f["derivedFrom"] = []
                f["_note"] = (
                    "The FAQ sentence has no link of its own. The 40 kilometres is the line 21900 "
                    "test (shortest public route to the new work or school), confirmed on that page "
                    "on 2026-12-10. The sentence was narrowed so a student move is not described as "
                    "a deduction against employment income."
                )
            if "You may have to repay OAS if a specific result is more than $93,454" in ctx:
                f["sourceUrl"] = LINE
                f["sourceName"] = "Canada Revenue Agency"
                f["asOf"] = ON
                f["_note"] = (
                    "Re-pointed to the CRA line 23500 page, which states the resident test is "
                    "more than $93,454 using lines 23400, 11700, 12500, 21300, and 23200. "
                    "Service Canada's recovery-tax page states the same $93,454 as the 2025 "
                    "minimum threshold and does not print those return lines."
                )
            if f["kind"] in ("sourced", "derived"):
                f["asOf"] = ON
            f["verify"] = {
                "status": "match",
                "checkedOn": ON,
                "verifier": VERIFIER,
                "note": note_for(f),
            }
            f.pop("_note", None)
        path.write_text(json.dumps(data, indent=2) + "\n")
        kinds = {}
        for f in data["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        print(slug, len(data["figures"]), kinds)


if __name__ == "__main__":
    main()
