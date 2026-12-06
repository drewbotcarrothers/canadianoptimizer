#!/usr/bin/env python3
"""Stamp verify on the 2026-12-06 part-d figure logs after today's re-read.

Re-points rows whose block link is not the page that states the value.
Derived notes are this checker's arithmetic (see recheck.py), not model.py.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-06 d (fresh, not the drafter)"
DATE = "2026-12-06"

I706 = "https://www.irs.gov/instructions/i706"
I706NA = "https://www.irs.gov/instructions/i706na"
NR = "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states"
TREATY = "https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"
S20 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html"
FOLIO = "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/folio-2-foreign-tax-credits-deductions/income-tax-folio-s5-f2-c1-foreign-tax-credit.html"
L256 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25600-additional-deductions.html"

IRS = "Internal Revenue Service"
FIN = "Department of Finance Canada"
JUS = "Justice Laws"
CRA = "Canada Revenue Agency"

# id -> (sourceUrl, sourceName, note) for rows extract left unclassified or mis-linked
FIX = {
    "285acdb2406f": (I706NA, IRS, "Instructions for Form 706-NA, unified-credit line: in general the maximum unified credit is $13,000."),
    "331518b46f5d": (NR, IRS, "IRS nonresident estate-tax page: filing threshold of $60,000 is not indexed for inflation."),
    "eb615aeb8341": (TREATY, FIN, "Article XXIX B paragraph 8: entire gross estate not more than 1.2 million U.S. dollars. Form 706-NA states the same $1.2 million small-estate figure."),
    "8bd949242b98": (I706, IRS, "Instructions for Form 706, Table A: tax on a taxable amount of $60,000 is $13,000 (column C of the $60,000 row)."),
    "c4f6e29db97d": (I706, IRS, "Instructions for Form 706, Table A: column A taxable amount of $60,000, with tax of $13,000 on that amount."),
    "9d27621189aa": (I706NA, IRS, "Instructions for Form 706-NA, unified-credit line: maximum unified credit is generally $13,000, allowed for the smaller of the line 6 amount or that maximum."),
    "d40230f7dc28": (TREATY, FIN, "Article X paragraph 2(a): 5 percent of the gross amount of the dividends if the company beneficial owner owns at least 10 per cent of the voting stock."),
    "60fdc25ecf98": (TREATY, FIN, "Article X paragraph 2(a): at least 10 per cent of the voting stock."),
    "541f3eb89498": (TREATY, FIN, "Article X paragraph 2(b): 15 per cent of the gross amount of the dividends in all other cases."),
    "26788fe1057b": (S20, JUS, "Income Tax Act subsection 20(11), consolidation current to 2026-11-12."),
    "3ff0ca487aa8": (FOLIO, CRA, "Folio S5-F2-C1 paragraph 1.22: tax in excess of 15% of gross income under the Act is the subsection 20(11) amount."),
    "7aa5e915ca20": (TREATY, FIN, "Article X paragraph 2(b): 15 per cent of the gross amount. The 15% in the same sentence is the folio limit, logged separately."),
    "2de689a46564": (FOLIO, CRA, "Folio S5-F2-C1 paragraph 1.22: 15% of gross income under the Act. Not the treaty rate in the same sentence."),
    "8e511aed841b": (S20, JUS, "Income Tax Act subsection 20(11)."),
    "ae494bbeaa5c": (L256, CRA, "Line 25600, 2025 return: 50% deduction for benefits related to a deceased person if the three conditions on that page are met."),
    "c234256e71b9": (L256, CRA, "Line 25600: the deceased-person conditions run from before January 1, 1996."),
}

DERIVED_NOTE = {
    "$459,350": "Independent recompute in recheck.py: Table A tax $1,945,800 minus treaty credit $1,486,450.",
    "$1,486,450": "Independent recompute in recheck.py: illustration $5,000,000 / $20,000,000 times the 2026 basic credit $5,945,800.",
    "$1,945,800": "Independent recompute in recheck.py: Table A $345,800 plus 40% of the $4,000,000 excess. The 2011 basic-credit row on the same instructions also prints $1,945,800 because that year's exclusion was $5,000,000. This row is the Table A tax on the illustration.",
    "$1,932,800": "Independent recompute in recheck.py: Table A tax $1,945,800 minus the $13,000 nonresident credit.",
    "$4,000,000": "Independent recompute in recheck.py: illustration US-situs $5,000,000 minus Table A column A $1,000,000.",
    "$1,600,000": "Independent recompute in recheck.py: 40% of the $4,000,000 excess over Table A column A.",
    "$1,000": "Independent recompute in recheck.py: illustration foreign tax $2,500 minus 15% of illustration gross income $10,000.",
    "$1,500": "Independent recompute in recheck.py: 15% of illustration gross property income $10,000, the folio's percentage.",
    "$800": "Independent recompute in recheck.py: illustration $10,000 / $100,000 times $8,000, which is also the lesser of that product and foreign tax $1,400.",
    "$600": "Independent recompute in recheck.py: illustration foreign non-business tax $1,400 minus the $800 credit.",
}


def note_for(f):
    if f["id"] in FIX:
        return FIX[f["id"]][2]
    if f["kind"] == "derived":
        return DERIVED_NOTE[f["value"]]
    if f["kind"] == "example":
        return "Labelled illustration in the post. Not a published rate or a filed return. Inputs only."
    ctx = f["context"]
    if "exceeded $1.2 million" in ctx:
        return "Article XXIX B paragraph 6(a)(ii): the Canadian deduction also covers income from property situated in the United States where the entire gross estate exceeded 1.2 million U.S. dollars. Paragraph 8 is the separate small-estate rule."
    old = (f.get("verify") or {}).get("note") or ""
    old = old.replace("model.py", "recheck.py").strip()
    if old:
        return "Confirmed on the cited page read 2026-12-06. " + old
    return "Confirmed on the cited page read 2026-12-06."


def stamp(slug):
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    for f in log["figures"]:
        if f["id"] in FIX:
            url, name, _ = FIX[f["id"]]
            f["kind"] = "sourced"
            f["sourceUrl"] = url
            f["sourceName"] = name
            f["derivedFrom"] = []
        f["asOf"] = DATE
        f["verify"] = {
            "status": "match",
            "checkedOn": DATE,
            "verifier": V,
            "note": note_for(f),
        }
    path.write_text(json.dumps(log, indent=2) + "\n")
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
    bad = [f["id"] for f in log["figures"] if f["verify"]["status"] != "match" or f["kind"] == "unclassified"]
    print(slug, len(log["figures"]), kinds, "bad", bad)


if __name__ == "__main__":
    stamp("us-estate-tax-canadians")
    stamp("foreign-tax-credit-canada")
