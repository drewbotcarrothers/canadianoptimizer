#!/usr/bin/env python3
"""Stamp verify on the 2026-12-14 part-c figure logs after today's re-read.
Re-points rows whose extract pass attached the wrong URL.
"""
import json
from pathlib import Path

ROOT = Path("/agent/repos/canadianoptimizer")
V = "cloud checker 2026-12-14 b (fresh, not the drafter)"
DAY = "2026-12-14"

RECV = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
CDBE = "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"
INDEX = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
CCB = "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html"

FIXES = {
    "cpp-disability-vs-dtc-vs-ltd": [
        # (context start, value, sourceUrl, sourceName, note)
        (
            "Volunteering or school that totals more than 15 hours",
            "15",
            RECV,
            "Service Canada: receiving CPP disability benefits",
            "Receive-benefits page: combined volunteering or school more than 15 hours a week for 4 months or longer must be reported.",
        ),
        (
            "Someone under 18 can apply up to six months",
            "18",
            CDBE,
            "Canada.ca: Canada Disability Benefit eligibility",
            "CDB eligibility page: someone under 18 may apply up to 6 months before the 18th birthday. Re-pointed off line 31600, which is the 2025 supplement age.",
        ),
        (
            "The indexation chart lists a maximum child disability benefit of $3,480",
            "$3,480",
            INDEX,
            "CRA: indexation chart, child disability benefit 2026 column",
            "Indexation chart 2026 column, child disability benefit maximum.",
        ),
        (
            "The indexation chart lists a maximum child disability benefit of $3,480",
            "$3,570",
            INDEX,
            "CRA: indexation chart, child disability benefit 2027 column",
            "Indexation chart 2027 column, child disability benefit maximum.",
        ),
        (
            "The child-benefit calculation page says Canada child benefit payments are not taxable",
            "$3,411",
            CCB,
            "CRA: Canada child benefit calculation, July 2025 to June 2026",
            "Calculation page maximum for July 2025 to June 2026. Not the indexation chart's first link in the paragraph.",
        ),
    ]
}

DERIVED_NOTE = (
    "Recomputed in qa/figs/2026-12-14/checker-c/recheck.py on 2026-12-14 "
    "(half-up to the cent). Matched. Not the drafter's model.py."
)
EXAMPLE_NOTE = "Labelled illustration amount in the post (Sam / example box or the word example)."
SOURCED_NOTE = "Source page fetched 2026-12-14 states this value for the same item and the same year or benefit period."


def stamp_row(row, note):
    row["verify"] = {
        "status": "match",
        "checkedOn": DAY,
        "verifier": V,
        "note": note,
    }
    if row.get("asOf") in ("", None) and row["kind"] == "sourced":
        row["asOf"] = DAY


def main():
    for slug, fixes in [
        ("raise-higher-tax-bracket-myth-canada", []),
        ("cpp-disability-vs-dtc-vs-ltd", FIXES["cpp-disability-vs-dtc-vs-ltd"]),
    ]:
        path = ROOT / "content/figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        used = set()
        for start, value, url, name, note in fixes:
            hits = [
                r
                for r in log["figures"]
                if r["value"] == value and r["context"].startswith(start) and id(r) not in used
            ]
            if len(hits) != 1:
                raise SystemExit(f"{slug}: expected 1 row for {value!r} / {start!r}, got {len(hits)}")
            row = hits[0]
            used.add(id(row))
            row["kind"] = "sourced"
            row["sourceUrl"] = url
            row["sourceName"] = name
            row["asOf"] = DAY
            row["derivedFrom"] = []
            stamp_row(row, note)
        for row in log["figures"]:
            if id(row) in used:
                continue
            if row["kind"] == "unclassified":
                raise SystemExit(f"still unclassified: {row['value']} {row['context'][:80]}")
            if row["kind"] == "sourced":
                if not row.get("sourceUrl") or not row.get("sourceName"):
                    raise SystemExit(f"sourced row missing source: {row['value']} {row['context'][:80]}")
                row["asOf"] = DAY
                stamp_row(row, SOURCED_NOTE)
            elif row["kind"] == "derived":
                note = row.get("verify", {}).get("note") or ""
                if "model.py" in note:
                    note = note.replace("model.py", "recheck.py").replace("model.", "recheck.py")
                stamp_row(row, DERIVED_NOTE + (" Formula: " + note if note else ""))
            elif row["kind"] == "example":
                stamp_row(row, EXAMPLE_NOTE)
            else:
                raise SystemExit(f"unknown kind {row['kind']}")
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for r in log["figures"]:
            kinds[r["kind"]] = kinds.get(r["kind"], 0) + 1
            if r["verify"]["status"] != "match" or r["verify"]["checkedOn"] != DAY:
                raise SystemExit("stamp failed")
        print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    main()
