#!/usr/bin/env python3
"""Independent recompute for the 2026-12-14 checker-e rental illustration.

Does not import the drafter's model.py. The only arithmetic in these two posts
is the labelled room-method illustration: 4/10 of an illustration premium.

Guide T4036 (2025), read 2026-12-14: renting 4 rooms of a 10-room house is
40 percent (4 out of 10) of a whole-building expense such as insurance.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content" / "figures"
V = "cloud checker 2026-12-14 b (fresh, not the drafter)"
DAY = "2026-12-14"

# Illustration inputs. The $1,500 is not on the guide. The 4/10 ratio is.
PREMIUM = 1500
ROOMS_RENTED = 4
ROOMS_TOTAL = 10
RATIO = ROOMS_RENTED / ROOMS_TOTAL  # 0.4
RENTAL_SHARE = PREMIUM * RATIO  # 600
PERSONAL = PREMIUM - RENTAL_SHARE  # 900

DEEM = (
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/"
    "life-events/doing-taxes-someone-died/prepare-returns/report-income/capital-gains.html"
)
IBC = "https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage"

assert RATIO == 0.4
assert RENTAL_SHARE == 600
assert PERSONAL == 900
assert abs((PREMIUM * 40 / 100) - 600) < 1e-9


def stamp(row, note, status="match"):
    row["asOf"] = DAY
    row["verify"] = {"status": status, "checkedOn": DAY, "verifier": V, "note": note}


def main():
    print(f"ratio {ROOMS_RENTED}/{ROOMS_TOTAL} = {RATIO}")
    print(f"rental share {PREMIUM} * {RATIO} = {RENTAL_SHARE}")
    print(f"personal portion {PREMIUM} - {RENTAL_SHARE} = {PERSONAL}")

    joint = json.loads((FIG / "joint-vs-individual-life-insurance-canada.json").read_text())
    for f in joint["figures"]:
        if f["value"] == "36":
            f["sourceUrl"] = DEEM
            f["sourceName"] = "CRA: Taxable capital gains on property, investments, and belongings"
            stamp(
                f,
                "Live page (the old deemed-disposition URL returned 200 and redirected here on 2026-12-14): property must be locked-in for the spouse or common-law partner no later than 36 months after the date of death.",
            )
        elif "December 2, 1982" in f["value"]:
            stamp(
                f,
                "Archived IT-87R2: a death payment under a life policy other than an annuity is not a disposition if the policy was last acquired before December 2, 1982, or is an exempt policy, and is therefore received tax-free.",
            )
        elif f["value"] in ("$750,000", "$1,500,000", "$1,350,000") or (
            f["sourceUrl"].endswith("/term-life/") and f["value"] in ("$1,000,000,", "90 percent")
        ):
            stamp(
                f,
                "Assuris term-life page labels Example 1 ($750,000 kept in full because it is under $1,000,000) and Example 2 ($1,500,000 kept at 90 percent, printed as $1,350,000). Same entity and the same protection test.",
            )
        elif f["value"] == "$100,000":
            stamp(
                f,
                "Assuris protection table lists Cash Value at $100,000, with the column rule 'or 90%, whichever is higher'. Death benefit text on the same page uses that same 'or 90%' test at $1,000,000.",
            )
        elif f["value"] in ("$1,000,000", "90 percent"):
            stamp(
                f,
                "Assuris protection page: for a death benefit the policyholder retains up to $1,000,000 or 90% of the benefit, whichever is higher. Read 2026-12-14.",
            )
        else:
            raise SystemExit(f"unhandled joint row {f['id']} {f['value']}")
    (FIG / "joint-vs-individual-life-insurance-canada.json").write_text(json.dumps(joint, indent=2) + "\n")
    print("joint", len(joint["figures"]), "stamped")

    rent = json.loads((FIG / "rental-property-insurance-canada.json").read_text())
    id_40 = None
    id_1500 = None
    for f in rent["figures"]:
        if f["value"] == "40 percent" and "room method" in f["context"]:
            id_40 = f["id"]
        if f["value"] == "$1,500" and "Forty percent" in f["context"]:
            id_1500 = f["id"]
    if not id_40 or not id_1500:
        raise SystemExit(f"missing inputs id_40={id_40} id_1500={id_1500}")

    for f in rent["figures"]:
        ctx = f["context"]
        if f["id"] == "8236cf53180a" or ("age of 21" in ctx and "students" in ctx):
            f["kind"] = "sourced"
            f["sourceUrl"] = IBC
            f["sourceName"] = "Insurance Bureau of Canada: Types of home coverage"
            f["derivedFrom"] = []
            stamp(
                f,
                "Types of home coverage, homeowners section, read 2026-12-14: dependants under the age of 21 who are students, living in the household or temporarily away from the insured principal residence. The page says children are age-limited and does not print that age. It does not say 'at school'.",
            )
        elif f["kind"] == "derived" and f["value"].startswith("$600"):
            f["derivedFrom"] = [id_1500, id_40]
            stamp(
                f,
                f"Independent recompute 2026-12-14: illustration premium {PREMIUM} times guide ratio {ROOMS_RENTED}/{ROOMS_TOTAL} = {int(RENTAL_SHARE)}. Not the guide's Catherine example.",
            )
        elif f["kind"] == "derived" and f["value"].startswith("$900"):
            f["derivedFrom"] = [id_1500, id_40]
            stamp(
                f,
                f"Independent recompute 2026-12-14: {PREMIUM} minus rental share {int(RENTAL_SHARE)} = {int(PERSONAL)}, the personal portion of the illustration premium.",
            )
        elif f["kind"] == "example":
            stamp(
                f,
                "Labelled illustration in the post's example box (or the sentence that points at it). The $1,500 premium is not printed in Guide T4036. The 4-out-of-10 ratio it is multiplied by is the guide's.",
            )
        elif f["value"] in ("$2,100", "$700"):
            stamp(
                f,
                "Guide T4036 (2025), prepaid-expenses example, read 2026-12-14: Catherine paid $2,100 for insurance covering the current year and the two following years, and can deduct $700 in the current year and $700 in each of the following two years on the accrual method. The guide labels this Example.",
            )
        elif f["value"] in ("10", "40 percent", "100 percent") and "t4036" in f.get("sourceUrl", ""):
            stamp(
                f,
                "Guide T4036 (2025), read 2026-12-14: if you rent 4 rooms of your 10-room house, deduct 100% of expenses that relate only to the rented rooms, plus 40% (4 out of 10 rooms) of whole-building expenses such as insurance.",
            )
        elif f["value"] == "21" and "mother-in-law" in ctx or (f["value"] == "21" and "under 21" in ctx):
            stamp(
                f,
                "IBC in-law suite note (December 11, 2024), read 2026-12-14: the home policy covers personal property and liability of direct family members, for example a mother-in-law, or any person under 21 in your care.",
            )
        elif f["value"] == "30":
            stamp(
                f,
                "IBC March break note (March 12, 2026), read 2026-12-14: most homeowner, tenant, and condo policies continue on vacation, except a home unoccupied more than 30 days, which you must tell the insurer about. Away over 30 days without notice, you may not have coverage.",
            )
        elif f["value"] == "21":
            stamp(
                f,
                "Age 21 on the IBC page cited for this sentence. See the students sentence (types page) or the person-under-21 sentence (suite note).",
            )
        else:
            raise SystemExit(f"unhandled rental row {f['id']} {f['kind']} {f['value']} :: {ctx[:140]}")
    (FIG / "rental-property-insurance-canada.json").write_text(json.dumps(rent, indent=2) + "\n")
    print("rental", len(rent["figures"]), "stamped")


if __name__ == "__main__":
    main()
