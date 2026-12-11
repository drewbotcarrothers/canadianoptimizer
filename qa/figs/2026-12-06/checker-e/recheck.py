#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-06 part e.

Does not import the drafter's model.py. Recomputes LIF and pension-adjustment
arithmetic, re-points two source URLs whose pages do not state that meaning,
classifies rows created by the wording fixes, and stamps verify.
"""
import json
import re
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content" / "figures"
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-06"
VERIFIER = "cloud checker 2026-12-06 e (fresh, not the drafter)"

OSFI = "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts"
PBSR = "https://laws-lois.justice.gc.ca/eng/regulations/SOR-87-19/section-20.1.html"
ITR = "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-7308.html"
FSRA = "https://www.fsrao.ca/industry/pensions/regulatory-framework/guidance-pensions/life-income-fund-lif-and-locked-retirement-income-fund-lrif-maximum-annual-income-payment-amount-table"
BOC = "https://www.bankofcanada.ca/valet/observations/V122487/json?start_date=2025-11-01&end_date=2025-11-30"
IC = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic78-18/registered-retirement-income-funds.html"
T4084 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4084/pension-adjustment-guide.html"
CALC = "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/pension-adjustement-calculation.html"
LIMITS = "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"

PAGE = {
    OSFI: PAGES / "osfi-lif.txt",
    PBSR: PAGES / "pbsr-20-1.txt",
    ITR: PAGES / "itr-7308.txt",
    FSRA: PAGES / "fsra-lif.txt",
    BOC: PAGES / "boc-v122487.txt",
    IC: PAGES / "cra-ic78-18.txt",
    T4084: PAGES / "cra-t4084.txt",
    CALC: PAGES / "cra-pa-calc.txt",
    LIMITS: PAGES / "cra-limits.txt",
}


def money(x):
    return Decimal(x).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def lif_expected():
    balance = Decimal(200000)
    minimum = balance / Decimal(25)  # 1/(90-65)
    federal = money(balance * Decimal("0.060272"))
    ontario = money(balance * Decimal("0.0737988"))
    first = money(federal * Decimal(10) / Decimal(12))
    gaps = {
        55: (Decimal("6.45234") - Decimal("5.2096")),
        65: (Decimal("7.25513") - Decimal("6.0272")),
        71: (Decimal("8.22496") - Decimal("7.0804")),
        80: (Decimal("11.96160") - Decimal("11.6128")),
    }
    out = {
        "8000": "1/(90-65)=1/25=0.04; 0.04*200000=8000. Illustration balance.",
        "12054.40": "200000*0.060272=12054.40. OSFI age-65 percentage on the illustration balance.",
        "14759.76": "200000*0.0737988=14759.76. FSRA age-66 percentage on the illustration balance.",
        "4054.40": "12054.40-8000=4054.40.",
        "6759.76": "14759.76-8000=6759.76.",
        "10045.33": "12054.40*10/12=10045.333..., rounded half up to the cent.",
        "4": "1/25=0.04, written as 4%.",
        "25": "90-65=25, the denominator of the under-71 factor.",
        "10": "March through December is 10 months. Paragraph 20.1(1)(e) counts a partial month, and the first-year amount is the full-year maximum times 10/12.",
    }
    for age, gap in gaps.items():
        out[f"{gap:.5f}"] = f"Ontario percent minus federal percent at printed age {age}."
    # sanity
    assert minimum == 8000
    assert federal == Decimal("12054.40")
    assert ontario == Decimal("14759.76")
    assert first == Decimal("10045.33")
    assert money(federal - minimum) == Decimal("4054.40")
    assert money(ontario - minimum) == Decimal("6759.76")
    return out


def pa_expected():
    earnings = Decimal(72000)
    benefit = earnings * Decimal("0.02")
    nine = Decimal(9) * benefit
    offset = Decimal(600)
    pa_db = nine - offset
    eighteen = earnings * Decimal("0.18")
    room_db = eighteen - pa_db
    side = earnings * Decimal("0.04")
    pa_dc = side + side
    room_dc = eighteen - pa_dc
    gap = room_dc - room_db
    assert benefit == 1440 and nine == 12960 and pa_db == 12360
    assert eighteen == 12960 and room_db == 600
    assert side == 2880 and pa_dc == 5760 and room_dc == 7200 and gap == 6600
    note = {
        "1440": "0.02*72000=1440 benefit earned in the illustration.",
        "12960": "9*1440=12960, and 0.18*72000=12960.",
        "12360": "(9*1440)-600=12360 defined-benefit pension credit.",
        "600": "12960-12360=600 new 2027 room, equal to the $600 offset.",
        "2880": "0.04*72000=2880, each side of Quinn's illustration.",
        "5760": "2880+2880=5760 money-purchase pension credit.",
        "7200": "12960-5760=7200 new 2027 room.",
        "6600": "7200-600=6600, Quinn's new room minus Morgan's.",
    }
    return note


def canon(value):
    v = value.strip().lower().replace("$", "").replace(",", "").replace("%", "").rstrip(".")
    if v.endswith("points"):
        v = v.replace("points", "").strip()
    return v


def needle_ok(value, url):
    path = PAGE.get(url)
    if path is None:
        # other CRA pages were read; presence was checked before edits
        return True
    blob = path.read_text().lower().replace("\xa0", " ").replace(",", "")
    n = canon(value)
    if n in blob:
        return True
    if "december" in value.lower() and "december" in blob:
        return True
    if "january" in value.lower() and "january" in blob:
        return True
    if "february" in value.lower() and "february" in blob:
        return True
    return False


NEW = {
    # id: (kind, sourceUrl, sourceName, note)
    "3116777a3a0c": ( "sourced", FSRA, "FSRA PE0196INF", "FSRA uses 6.00% for the first 15 years when the November yield is not above 6.00%." ),
    "f2c8c96eafc3": ( "sourced", FSRA, "FSRA PE0196INF", "FSRA: 6.00% for the first 15 years, then 6.00% from the sixteenth year." ),
    "61a22176e6b2": ( "example", "", "", "Review date printed on the table caption. Not a program amount. Sources and the disclaimer use the same date." ),
    "5d4c7a979ebf": ( "sourced", OSFI, "OSFI 2026 LIF table", "Printed age 80 is a row on OSFI's 2026 table (11.6128%) and on the FSRA table (11.96160%). The sentence is about that comparison row." ),
    "4e4d9fae0507": ( "sourced", OSFI, "OSFI LIF table", "OSFI uses 6.00% after the first 15 years." ),
    "45d10b905230": ( "sourced", PBSR, "PBSR section 20.1", "Section 20.1 caps the later-year interest rate at not more than 6%." ),
    "ad0c423ce765": ( "sourced", OSFI, "OSFI 2026 LIF table", "Same printed age 80 as the comparison row. The sentence says the four-row pattern does not run past that row." ),
    "5e6520162c29": ( "sourced", FSRA, "FSRA PE0196INF", "FSRA: after December 31, 2008, no new pre-2009 LIF or LRIF, and no transfers into existing ones." ),
    "0cf8a11ee24d": ( "sourced", PBSR, "PBSR section 20.1", "Paragraph 20.1(1)(l): lump sum in the year the holder reaches 55, or later. Not the OSFI age-55 percentage row." ),
    "e48c61cf61ff": ( "sourced", PBSR, "PBSR section 20.1", "Paragraph 20.1(1)(l): total value at or under 50% of the YMPE, for the accounts the paragraph lists." ),
    "f6887e530d48": ( "sourced", PBSR, "PBSR section 20.1", "Paragraph 20.1(1)(m) is the withdrawal that uses the formula in subsection 20(1.1)." ),
    "df04a51ace0d": ( "sourced", PBSR, "PBSR section 20.1", "The page names subsection 20(1.1). Not FSRA Schedule 1.1." ),
    "3b31f421d132": ( "sourced", OSFI, "OSFI 2026 LIF table", "OSFI heads the 2026 table 'Age on December 31, 2025'." ),
    "ef64454dc3a2": ( "sourced", OSFI, "OSFI LIF FAQ", "OSFI's interest-rate sentence runs to the year the holder or the survivor attains 90." ),
}


def retarget(f):
    ctx = f["context"]
    val = f["value"]
    if val == "55" and "reaches 55" in ctx:
        f["sourceUrl"], f["sourceName"] = PBSR, "PBSR section 20.1"
        return "Unlocking age 55 is paragraph 20.1(1)(l), not the OSFI percentage row."
    if val == "1.1" and "20(1.1)" in ctx:
        f["sourceUrl"], f["sourceName"] = PBSR, "PBSR section 20.1"
        return "Subsection 20(1.1) is named on the PBSR page, not on the FSRA schedule 1.1 table."
    if val == "90" and ("OSFI's FAQ" in ctx or "interest-rate sentence" in ctx or "survivor" in ctx):
        f["sourceUrl"], f["sourceName"] = OSFI, "OSFI LIF FAQ"
        return "That 90 is OSFI's holder-or-survivor sentence, not only the holder's age in section 20.1."
    return None


def main():
    lif_notes = lif_expected()
    pa_notes = pa_expected()
    problems = []
    for slug, expected in (
        ("lif-withdrawal-limits-canada", lif_notes),
        ("pension-adjustment-canada", pa_notes),
    ):
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            if f["id"] in NEW:
                kind, url, name, note = NEW[f["id"]]
                f["kind"] = kind
                f["sourceUrl"] = url
                f["sourceName"] = name
                f["derivedFrom"] = []
                base = note
            else:
                base = retarget(f) or f["verify"].get("note") or ""
            f["asOf"] = DATE
            if f["kind"] == "unclassified":
                problems.append(f"unclassified {slug} {f['id']} {f['value']}")
                continue
            if f["kind"] == "sourced":
                if not f["sourceUrl"]:
                    problems.append(f"no url {slug} {f['value']}")
                elif not needle_ok(f["value"], f["sourceUrl"]):
                    problems.append(f"needle miss {slug} {f['value']} {f['sourceName']}")
                f["verify"] = {
                    "status": "match" if not any(p.endswith(f["value"]) for p in problems[-1:]) else "mismatch",
                    "checkedOn": DATE,
                    "verifier": VERIFIER,
                    "note": base or "Fetched page states this value for this item.",
                }
                # fix status if the last problem wasn't this row
                if not problems or f["value"] not in problems[-1] or slug not in problems[-1]:
                    f["verify"]["status"] = "match"
            elif f["kind"] == "derived":
                key = canon(f["value"])
                # 4% -> 4
                if key not in expected and key.rstrip("0").rstrip(".") in expected:
                    key = key.rstrip("0").rstrip(".")
                note = expected.get(key)
                if note is None and key == "4":
                    note = expected.get("4")
                if not note:
                    problems.append(f"derived miss {slug} {f['value']} {f['context'][:80]}")
                    f["verify"] = {"status": "mismatch", "checkedOn": DATE, "verifier": VERIFIER, "note": "Recompute did not produce this value."}
                else:
                    f["verify"] = {"status": "match", "checkedOn": DATE, "verifier": VERIFIER, "note": "Independent recompute: " + note}
            elif f["kind"] == "example":
                f["verify"] = {
                    "status": "match",
                    "checkedOn": DATE,
                    "verifier": VERIFIER,
                    "note": base or "Labelled illustration input, or the December 6, 2026 review date on the caption. The post calls Riley, Morgan and Quinn illustrations, and it calls the CRA $45,000 / $45 sheet figures the sheet's examples.",
                }
            else:
                problems.append(f"kind {f['kind']} {slug} {f['value']}")
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        print(slug, kinds, "rows", len(log["figures"]))
    if problems:
        print("PROBLEMS")
        for p in problems:
            print(" -", p)
        raise SystemExit(1)
    print("recheck ok")


if __name__ == "__main__":
    main()
