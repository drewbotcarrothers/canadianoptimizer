#!/usr/bin/env python3
"""Classify rows the 2026-12-02 re-extract left unclassified, re-point
the common-law months to the definitions page, and stamp verify.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-02 b (fresh, not the drafter)"
ON = "2026-12-02"
DEFS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/lifelong-learning-plan/definition-for-llp.html"
TFSA = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html"
LOANTAX = "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/information.html"
R26 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
R25 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"
REG = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html"

# id -> (kind, sourceUrl, sourceName, note)
LLP_NEW = {
    "21053144cf25": ("sourced", TFSA, "Canada Revenue Agency", "Withdrawal page: the amount is added back as contribution room on January 1 of the next calendar year."),
    "b6fa5cedd767": ("sourced", LOANTAX, "Canada.ca", "Tax-information page: 'You receive a 15% tax credit on any interest you pay.' The page does not name a tax year."),
    "509a0ffb7fb6": ("sourced", LOANTAX, "Canada.ca", "Same 15% sentence on the student-aid tax page, which does not name a tax year."),
    "ef1430d40dd2": ("sourced", R26, "Canada Revenue Agency", "2026 federal table: $0 to $58,523 is taxed at 14%, the lowest federal rate, for the 2026 return."),
    "04767f9cff5c": ("sourced", R26, "Canada Revenue Agency", "2026 federal table: the first bracket is 14%."),
    "55cb81ae3321": ("sourced", R25, "Canada Revenue Agency", "2025 federal table: $0 to $57,375 is taxed at 14.5%."),
    "ded5ccb6e144": ("sourced", R25, "Canada Revenue Agency", "2025 table footnote: the federal rate decreased from 15% to 14% on July 1, 2025."),
    "5e20fdca3916": ("sourced", R25, "Canada Revenue Agency", "2025 table footnote: the federal rate decreased from 15% to 14% on July 1, 2025."),
    "ee8594bba22d": ("sourced", R25, "Canada Revenue Agency", "2025 table footnote: decreased from 15% to 14% on July 1, 2025."),
}

GST_NEW = {
    "1fb002429755": ("sourced", REG, "Canada Revenue Agency", "Example 2: register within 29 days of the effective date."),
    "5ed4e167d06a": ("sourced", REG, "Canada Revenue Agency", "Examples 3 and 4 also say register within 29 days of the effective date."),
    "6f2e29cc4096": ("sourced", REG, "Canada Revenue Agency", "Examples 3 and 4: register within 29 days of the effective date."),
    "6857640b0718": ("sourced", REG, "Canada Revenue Agency", "Example 2: register within 29 days of the effective date."),
    "d9ca50f8789a": ("sourced", REG, "Canada Revenue Agency", "Examples 3 and 4 use the same 29-day sentence."),
    "5b85b2a944d7": ("example", "", "", "Illustration date for the four-quarter effective date, labelled as an illustration."),
    "2f748bc6c1a6": ("example", "", "", "Illustration invoice date for the single-quarter path, labelled as an illustration."),
    "739f7be60c87": ("derived", "", "", "date(2027, 5, 4) + 29 days = 2027-06-02. recheck.py. Counted from the illustration's four-quarter effective date."),
    "fbfab80769b1": ("derived", "", "", "Same date: 2027-05-04 + 29 days = 2027-06-02. recheck.py."),
}

DERIVED_NOTE = {
    "$1,000": "10,000 / 10. recheck.py.",
    "$1,000,": "10,000 / 10. recheck.py.",
    "$800": "7,200 / 9. recheck.py.",
    "$800,": "7,200 / 9. recheck.py.",
    "$7,200": "10,000 - 2,800. recheck.py.",
    "$7,200,": "10,000 - 2,800. recheck.py.",
    "$9,000": "10,000 - 1,000. recheck.py.",
    "$9,000,": "10,000 - 1,000. recheck.py.",
    "$11,000": "4,200 + 6,800. recheck.py.",
    "$18,400": "4,200 + 6,800 + 7,400. recheck.py.",
    "$27,300": "4,200 + 6,800 + 7,400 + 8,900. recheck.py.",
    "$28,700": "6,800 + 7,400 + 8,900 + 5,600. recheck.py.",
    "$28,700,": "6,800 + 7,400 + 8,900 + 5,600. recheck.py.",
    "$31,000": "7,400 + 8,900 + 5,600 + 9,100. recheck.py.",
    "$31,500": "18,000 + 13,500. recheck.py.",
    "June 25, 2027": "date(2027, 5, 27) + 29 days. recheck.py. Single-quarter illustration only.",
}


def stamp_row(f, note):
    f["verify"] = {
        "status": "match",
        "checkedOn": ON,
        "verifier": V,
        "note": note,
    }


def apply(slug, fixes):
    path = ROOT / "content/figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    for f in log["figures"]:
        if f["id"] in fixes:
            kind, url, name, note = fixes[f["id"]]
            f["kind"] = kind
            f["sourceUrl"] = url
            f["sourceName"] = name
            f["asOf"] = ON if kind == "sourced" else f.get("asOf") or ""
            if kind != "sourced":
                f["sourceUrl"] = ""
                f["sourceName"] = ""
                f["asOf"] = ""
            f["derivedFrom"] = []
            stamp_row(f, note)
            continue
        # Common-law months were cited to the participation page. The definitions page states them.
        if f["kind"] == "sourced" and f["value"].rstrip(",") in {"12", "90"} and "who-participate" in f.get("sourceUrl", ""):
            f["sourceUrl"] = DEFS
            f["sourceName"] = "Canada Revenue Agency"
            f["asOf"] = ON
            stamp_row(f, "Definitions page: a common-law partner includes 12 continuous months, and a separation of less than 90 days does not restart that period.")
            continue
        if f["kind"] == "sourced" and f["value"] == "November 12, 2026":
            stamp_row(f, "The Act header says current to 2026-11-12, which is November 12, 2026.")
            continue
        if f["kind"] == "sourced":
            stamp_row(f, "Cited page states this value for the same rule and period. Read 2026-12-02.")
        elif f["kind"] == "derived":
            note = DERIVED_NOTE.get(f["value"])
            if not note:
                raise SystemExit(f"no formula for derived {f['id']} {f['value']}")
            stamp_row(f, note)
        elif f["kind"] == "example":
            stamp_row(f, "Illustration amount. The post labels the surrounding table or paragraph as an illustration, not a CRA figure.")
        else:
            raise SystemExit(f"still unclassified {slug} {f['id']} {f['value']}")
    path.write_text(json.dumps(log, indent=2) + "\n")
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
    print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    apply("lifelong-learning-plan-llp-canada", LLP_NEW)
    apply("gst-hst-registration-small-supplier-canada", GST_NEW)
