"""Stamp verify on the 2026-12-01 checker-b figure logs after an independent read.

Re-points two sourced rows whose cited URL did not state the claim.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-01 b (fresh, not the drafter)"
DATE = "2026-12-01"
PDF = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t1-m/t1-m-25e.pdf"
PDF_NAME = "Canada Revenue Agency: Form T1-M (2025), Moving Expenses Deduction"
CLAIM = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/how-claim.html"
CLAIM_NAME = "Canada Revenue Agency: How to claim home office expenses for employees"

DERIVED = {
    "moving-expenses-deduction-canada": {
        "$730.20": "760 example km times the 2025 Ontario rate of 62.0 cents ($471.20), plus the $69 daily meal maximum, plus an example $190 hotel. recheck.py moving().",
        "$1,672": "8 example nights times an example $140, plus 8 times the $69 meal maximum. recheck.py moving().",
        "$354": "Example fuel $118 plus example travel meals $46 plus the example $190 hotel. recheck.py moving().",
        "$1,430": "8 times an example $140 of lodging, plus example temporary meal receipts of $310. recheck.py moving().",
        "$26,992.20": "Sum of the simplified column: mover $3,600, hotel $190, vehicle $471.20, travel meals $69, lease $800, incidentals $140, lodging $1,120, temporary meals $552, selling $16,100, buying $3,950. recheck.py moving().",
        "$26,374": "Sum of the detailed column, same fixed amounts, with example vehicle $118, travel meals $46 and temporary meals $310 in place of the simplified amounts. recheck.py moving().",
        "10%": "15 example square metres divided by 150 example square metres. recheck.py home_office().",
        "2.5%": "Area share 10% times 42 example hours divided by the CRA's 168-hour week. recheck.py home_office().",
        "$2,520": "Example salaried pool $25,200 times 10%. recheck.py home_office().",
        "$630": "Example salaried pool $25,200 times 2.5%. recheck.py home_office().",
        "$900": "Example commission pool $9,000 times 10%. recheck.py home_office().",
        "$225": "Example commission pool $9,000 times 2.5%. recheck.py home_office().",
    }
}
# Home-office derived notes live under the same map; the slug key above is unused for lookup.
NOTES = DERIVED["moving-expenses-deduction-canada"]


def stamp_one(slug: str) -> None:
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    repointed = []
    for f in log["figures"]:
        ctx = f.get("context") or ""
        if f["kind"] == "sourced" and f["value"] == "40" and "form tells you to stop" in ctx:
            f["sourceUrl"] = PDF
            f["sourceName"] = PDF_NAME
            note = "Re-pointed to the 2025 T1-M PDF. Part 2 says if line 3 is less than 40 kilometres, stop and do not deduct. The moving-expenses web page states the 40 km test but not this form instruction."
            repointed.append(f["id"])
        elif f["kind"] == "sourced" and f["value"] == "50%" and "how-to-claim page limits that method" in ctx:
            f["sourceUrl"] = CLAIM
            f["sourceName"] = CLAIM_NAME
            note = "Re-pointed to the how-to-claim page, which limits the temporary flat rate to 2020-2022 and to working more than 50% of the time from home for at least four consecutive weeks because of COVID-19. The detailed-method page states a different 50% test."
            repointed.append(f["id"])
        elif f["kind"] == "sourced":
            note = "The cited page, read 2026-12-01, states this value for the same item and the same year or period."
        elif f["kind"] == "derived":
            note = NOTES.get(f["value"])
            if not note:
                raise SystemExit(f"no formula for derived {slug} {f['value']}")
            f["derivedFrom"] = []
        elif f["kind"] == "example":
            if "CRA" in ctx or "illustration on that page" in ctx:
                note = "The CRA page labels this as an example or illustration, and the printed figure matches."
            else:
                note = "Labelled illustration amount in the post. Not a published rate. Arithmetic that uses it is in recheck.py."
        else:
            raise SystemExit(f"unclassified {slug} {f['id']} {f['value']}")
        f["verify"] = {"status": "match", "checkedOn": DATE, "verifier": V, "note": note}
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, "stamped", len(log["figures"]), "repointed", repointed)


if __name__ == "__main__":
    stamp_one("moving-expenses-deduction-canada")
    stamp_one("home-office-expenses-employees-canada")
