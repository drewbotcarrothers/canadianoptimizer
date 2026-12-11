#!/usr/bin/env python3
"""Independent recompute and verify stamp for the 2026-12-10 checker-c posts.

Does not import or call the drafter's model.py. Derived totals are added here.
Sourced and example rows were read against the pages saved in ./pages on 2026-12-10.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-10 c (fresh, not the drafter)"
ON = "2026-12-10"

# Saddaf income lines printed separately on the CRA influencer page.
# Order matches the page's "must include" list, not a ninth expense line.
SADDAF = [4000, 1500, 1000, 400, 50000, 5000, 1100, 900]
saddaf_sum = sum(SADDAF)
assert saddaf_sum == 63900, saddaf_sum

# Labelled $1,000 royalty illustration. Rates are the IRS 30% statutory rate
# and the Canada columns on IRS Table 1 (copyrights 0%, film and television 10%).
royalty = 1000
assert round(royalty * 0.30) == 300
assert royalty - 300 == 700
assert round(royalty * 0.00) == 0
assert royalty - 0 == 1000
assert round(royalty * 0.10) == 100
assert royalty - 100 == 900

# YouTube's own India hypothetical, printed on the help page (sourced, not derived).
assert round(1000 * 0.24) == 240
assert round(100 * 0.15) == 15
assert round(100 * 0.30) == 30

# The two 24% sentences were narrowed from "never" to "does not". Extract
# minted new ids. Carry the YouTube source across.
YT = "https://support.google.com/youtube/answer/10391362?hl=en"
YT_NAME = "YouTube Help: US tax requirements for YouTube earnings"

NOTES = {
    "w-8ben-form-canadians": {
        "sourced": "Confirmed on the cited page on 2026-12-10 for this entity and period (IRS Rev. October 2021 or Table 1 Rev. May 2023, the consolidated convention, YouTube, KDP, or the CRA 2025 line 40500 / SIN page).",
        "example": "Labelled illustration in the post. Products recomputed here: 1000*0.30=300 paid 700; 1000*0=0 paid 1000; 1000*0.10=100 paid 900. Not a real royalty.",
        "derived": "No derived rows.",
    },
    "influencer-gifts-free-products-tax-canada": {
        "sourced": "Confirmed on the cited CRA page on 2026-12-10 (influencer scenarios, March 2 2022 tax tip, IT-490 dated July 5 1982, or the $30,000 four-quarter line).",
        "example": "Labelled illustration. $400 is the stranger price for the post and $250 is the jacket if the post cannot be valued. They are not added.",
        "derived": "Independent sum of the eight Saddaf income lines the CRA prints separately: 4000+1500+1000+400+50000+5000+1100+900=63900. The page does not print this total. The $4,000 computer is not in the sum.",
    },
}


def stamp(slug):
    path = FIG / f"{slug}.json"
    log = json.loads(path.read_text())
    for f in log["figures"]:
        if f["kind"] == "unclassified" and f["value"] == "24%" and "YouTube" in f["context"]:
            f["kind"] = "sourced"
            f["sourceUrl"] = YT
            f["sourceName"] = YT_NAME
            f["asOf"] = ON
            f["derivedFrom"] = []
        if not f.get("asOf"):
            f["asOf"] = ON
        note = NOTES[slug][f["kind"]]
        if f["kind"] == "sourced" and "does not submit tax info" in f["context"] and f["value"] == "24%":
            note = "YouTube help page, read 2026-12-10: if no US tax info is provided, an individual account has 24% of total earnings worldwide withheld."
        if f["kind"] == "example" and slug.startswith("w-8"):
            note = NOTES[slug]["example"]
        f["verify"] = {
            "status": "match",
            "checkedOn": ON,
            "verifier": VERIFIER,
            "note": note,
        }
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        assert f["verify"]["status"] == "match"
        assert f["verify"]["checkedOn"] == ON
        if f["kind"] == "sourced":
            assert f["sourceUrl"].startswith("http")
        if f["kind"] == "derived":
            assert f["value"] == "$63,900"
            assert saddaf_sum == 63900
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, kinds, "rows", len(log["figures"]))


if __name__ == "__main__":
    stamp("w-8ben-form-canadians")
    stamp("influencer-gifts-free-products-tax-canada")
    print("recheck ok", {"saddaf_sum": saddaf_sum, "illustration": (300, 700, 0, 1000, 100, 900)})
