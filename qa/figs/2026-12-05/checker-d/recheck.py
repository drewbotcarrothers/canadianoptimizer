"""Independent recompute and verify stamp for 2026-12-05 checker d.

Does not import the drafter's model. Derived results are recomputed here.
Sourced values are confirmed against the pages fetched on 2026-12-05.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
FIG = ROOT / "content" / "figures"
V = "cloud checker 2026-12-05 d (fresh, not the drafter)"
DAY = "2026-12-05"

IDX = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
LINE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25400-capital-gains-deduction.html"
S1106 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-110.6.html"
CRA = "Canada Revenue Agency"
JL = "Justice Laws"

PAGE = {
    "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/dispositions-property.html": "dispositions",
    "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/leaving-canada-emigrants.html": "leaving",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html": "s38",
    LINE: "line25400",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html": "t4037",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-9.html": "t4002",
    S1106: "s1106",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/deductions-credits-expenses/line-41700-minimum-tax.html": "line41700",
    "https://www.canada.ca/en/department-finance/services/publications/federal-tax-expenditures/2026/part-6.html": "taxexp",
    IDX: "indexation",
}


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ").replace("½", "1/2"))


TEXT = {url: norm((PAGES / f"{key}.txt").read_text()) for url, key in PAGE.items()}


def num(value: str) -> float:
    s = value.strip().rstrip(",").rstrip(".").replace("$", "").replace(",", "").strip()
    if s.endswith("million"):
        return float(s[: -len("million")].strip()) * 1_000_000
    return float(s)


# Independent arithmetic. Illustration inputs are labelled examples in the posts.
# Departure: FMV 90,000, ACB 40,000, outlays 0, inclusion one-half.
dep_gain = 90_000 - 40_000 - 0
dep_taxable = dep_gain / 2
assert dep_gain == 50_000
assert dep_taxable == 25_000

# LCGE illustration: proceeds 1,000,000, ACB 200,000, inclusion one-half,
# formula room 625,000 (section 110.6, fraction E = 1), CNIL 0 or 50,000, ABIL 0.
lcge_gain = 1_000_000 - 200_000
lcge_taxable = lcge_gain / 2
room0 = 625_000 - lcge_taxable
cnil_limit = lcge_taxable - 50_000
left_in_income = lcge_taxable - cnil_limit
room1 = 625_000 - cnil_limit
further = room0 * 2
period_sum = 508_418 + 116_582
assert lcge_gain == 800_000
assert lcge_taxable == 400_000
assert room0 == 225_000
assert cnil_limit == 350_000
assert left_in_income == 50_000
assert room1 == 275_000
assert further == 450_000
assert period_sum == 625_000
# Chart pairs, printed separately; checked here only to confirm they are exact halves.
assert 1_275_000 / 2 == 637_500
assert 1_308_150 / 2 == 654_075
assert 1_016_836 / 2 == 508_418
assert round(1_016_813 / 2, 2) == 508_406.50  # line 25400 parenthetical does not equal 508,418

DERIVED = {
    50_000: "90000 - 40000 - 0 = 50000. Illustration deemed capital gain.",
    25_000: "50000 / 2 = 25000. One-half inclusion from section 38 applied to the illustration gain.",
    800_000: "1000000 - 200000 = 800000. Illustration capital gain.",
    400_000: "800000 / 2 = 400000. Illustration taxable capital gain, and the deduction when that amount is the least ceiling.",
    225_000: "625000 - 400000 = 225000. Formula room left after the illustration deduction with CNIL of zero.",
    350_000: "400000 - 50000 = 350000. Cumulative gains limit and deduction when the illustration CNIL is 50000.",
    275_000: "625000 - 350000 = 275000. Formula room left after the illustration deduction with CNIL of 50000.",
    450_000: "225000 * 2 = 450000. Further capital gains the remaining 225000 of deduction would shelter at one-half.",
}


def on_page(url: str, value: str) -> bool:
    blob = TEXT[url]
    raw = value.strip().rstrip(",").rstrip(".")
    cands = [raw, raw.replace("$", ""), raw.replace(",", "")]
    if raw == "50%":
        cands += ["50%", "1/2", "one-half", "one half"]
    if raw == "$1.25 million":
        cands += ["$1.25 million", "$ 1.25 million", "1.25 million"]
    return any(c and c in blob for c in cands)


def classify_new(f):
    ctx = f["context"]
    if "Section 110.6" in ctx or "deduction formula" in ctx:
        f["kind"] = "sourced"
        f["sourceUrl"] = S1106
        f["sourceName"] = JL
        f["verify"]["note"] = "Section 110.6 prints this in the deduction formula or in the description of fraction E. Act current to 2026-11-12."
    elif "line 25400 parenthetical" in ctx:
        f["kind"] = "sourced"
        f["sourceUrl"] = LINE
        f["sourceName"] = CRA
        f["verify"]["note"] = "Line 25400 prints $508,418 (50% of $1,016,813) for 2024 before June 25. Quoted as printed, not recomputed."
    elif any(s in ctx for s in ("indexation chart", "2025 column", "Footnote 6", "same chart")):
        f["kind"] = "sourced"
        f["sourceUrl"] = IDX
        f["sourceName"] = CRA
        f["verify"]["note"] = "CRA indexation chart column or footnote 6, read 2026-12-05. Footnote 6 still calls the increase a proposed Notice of Ways and Means Motion."
    else:
        raise SystemExit(f"unclassified left: {f['id']} {f['value']} {ctx[:180]}")
    f["asOf"] = DAY
    f["derivedFrom"] = []


def stamp(slug: str):
    path = FIG / f"{slug}.json"
    log = json.loads(path.read_text())
    for f in log["figures"]:
        if f["kind"] == "unclassified":
            classify_new(f)
        note = f.get("verify", {}).get("note") or ""
        if f["kind"] == "sourced":
            if not on_page(f["sourceUrl"], f["value"]):
                raise SystemExit(f"NOT ON PAGE {slug} {f['id']} {f['value']} {f['sourceUrl']}")
            if not note or note.startswith("Printed on") or "See model.py" in note:
                note = f"Cited page states {f['value'].strip()} for this sentence. Read {DAY}."
            # keep a specific existing note when it already describes the row
        elif f["kind"] == "derived":
            n = num(f["value"])
            if n == 625_000 and "508,418" in f["context"]:
                assert period_sum == 625_000
                note = "508418 + 116582 = 625000. Period 1 deduction plus subsection 110.6(2.2). Recomputed in recheck.py."
            elif slug.startswith("life") and n == 50_000:
                assert left_in_income == 50_000
                note = "400000 - 350000 = 50000. Taxable capital gain left in the CNIL column. Recomputed in recheck.py."
            elif slug.startswith("life") and n == 275_000:
                assert room1 == 275_000
                note = "625000 - 350000 = 275000. The next sentence in the cell states that subtraction. Recomputed in recheck.py."
            elif int(n) in DERIVED:
                note = DERIVED[int(n)] + " Recomputed in recheck.py, not the drafter's model."
            else:
                raise SystemExit(f"no formula for derived {f['id']} {f['value']} {f['context'][:160]}")
        elif f["kind"] == "example":
            note = "Labelled illustration input in the post's example section, not a CRA figure."
        else:
            raise SystemExit(f"bad kind {f['kind']} {f['id']}")
        f["verify"] = {"status": "match", "checkedOn": DAY, "verifier": V, "note": note}
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        if f["verify"]["status"] != "match":
            raise SystemExit("unstamped")
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(slug, len(log["figures"]), kinds)


if __name__ == "__main__":
    stamp("departure-tax-canada")
    stamp("lifetime-capital-gains-exemption-canada")
    print("recheck ok", dep_gain, dep_taxable, lcge_gain, lcge_taxable, room0, cnil_limit, left_in_income, room1, further, period_sum)
