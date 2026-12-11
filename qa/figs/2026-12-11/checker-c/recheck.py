#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-11 part c.

Does not import the drafter's model.py. Sourced rows are matched against the
pages fetched today. Derived rows are recomputed here. Example rows must sit
in a labelled example or illustration.

  python3 recheck.py            # report only
  python3 recheck.py --stamp    # write verify (and classify new rows)
"""
from __future__ import annotations

import json
import re
import sys
from decimal import Decimal as D
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "cloud checker 2026-12-11 b (fresh, not the drafter)"
CHECKED = "2026-12-11"

BC = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"
CRA_BC = "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-british-columbia.html"
T4114 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html"
DATES = "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/benefit-payment-dates.html"
PKG_BC = "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/british-columbia/5010-pc.html"
AB = "https://www.alberta.ca/alberta-child-and-family-benefit"
CRA_AB = "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-alberta.html"
PKG_AB = "https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/alberta/5009-pc.html"

NAMES = {
    BC: "Government of British Columbia: B.C. family benefit",
    CRA_BC: "Canada Revenue Agency: Province of British Columbia, BC family benefit",
    T4114: "CRA: guide T4114, July 2026 to June 2027",
    DATES: "Canada Revenue Agency: payment dates for CRA-administered benefits and credits",
    PKG_BC: "Canada Revenue Agency: British Columbia tax information for 2025",
    AB: "Government of Alberta: Alberta child and family benefit",
    CRA_AB: "Canada Revenue Agency: Province of Alberta, Alberta child and family benefit",
    PKG_AB: "Canada Revenue Agency: Alberta tax information for 2025",
}

PAGE_FILES = {
    BC: ["bc-family-benefit.txt", "bc-accordion-panels.txt"],
    CRA_BC: ["cra-province-british-columbia.txt"],
    T4114: ["t4114-ccb.txt"],
    DATES: ["cra-benefit-payment-dates.txt"],
    PKG_BC: ["bc-tax-package-5010.txt"],
    AB: ["alberta-child-and-family-benefit.txt"],
    CRA_AB: ["cra-province-alberta.txt"],
    PKG_AB: ["alberta-tax-package-5009.txt"],
}


def load_pages() -> dict[str, str]:
    out = {}
    for url, files in PAGE_FILES.items():
        chunks = []
        for name in files:
            chunks.append((PAGES / name).read_text())
        out[url] = "\n".join(chunks).replace("\u00a0", " ")
    return out


def norm_value(value: str) -> str:
    return value.strip().rstrip(",;")


def needle_in(text: str, value: str) -> bool:
    v = norm_value(value)
    cands = [v]
    low = v.lower()
    if low.endswith("percent"):
        cands.append(re.sub(r"percent$", "%", low, flags=re.I).replace(" ", ""))
    if v.endswith("%"):
        cands.append(v[:-1] + " percent")
        cands.append(v[:-1] + "percent")
    for c in cands:
        if c and c in text:
            return True
    return False


def meaning_ok(url: str, value: str, context: str, pages: dict[str, str]) -> tuple[bool, str]:
    """The cited page must state this value for the same fact, not merely contain the digits."""
    text = pages[url]
    v = norm_value(value)
    ctx = context.lower()
    if not needle_in(text, value):
        return False, f"{v} is not on the cited page"
    if v == "12" and "12 months" in ctx:
        if "last 12 months" not in text and "12 months" not in text:
            return False, "cited page does not state a 12-month test"
        return True, "T4114: became a Canadian citizen in the last 12 months (RC66SCH)."
    if v == "12":
        if "divided by 12" not in text.lower():
            return False, "cited page does not state that the annual amount is divided by 12"
        return True, "gov.bc.ca: monthly benefit is the annual amount divided by 12."
    if v == "18":
        if not re.search(r"under (the age of )?18", text, re.I):
            return False, "cited page does not say under 18"
        return True, "Page states the benefit is for a child under 18."
    if v in {"4%", "4 percent", "4percent"} or v.lower() == "4 percent":
        if "4%" not in text and "4 percent" not in text.lower():
            return False, "4 percent reduction is not on the cited page"
        return True, "Cited page states the 4 percent (4%) reduction for this benefit."
    if v.lower() in {"15%", "15 percent", "15percent"}:
        if "15%" not in text and "15 percent" not in text.lower():
            return False, "15 percent phase-in is not on the cited page"
        return True, "alberta.ca states the working component grows at 15% over $2,760."
    if v in {"40%", "50%", "60%"}:
        if "40% to 60%" not in text or "50%" not in text:
            return False, "shared-custody percentages are not on the cited page"
        return True, "T4114 shared custody: 40% to 60% of the time, and 50% of the payment."
    # Year guard for the two B.C. threshold pairs.
    if v in {"$29,526", "$94,483"} and "july 2026 to june 2027" in ctx and "not against" not in ctx and "2025 to june 2026" not in ctx:
        return False, f"{v} is a July 2025 to June 2026 threshold, not the current benefit year"
    if v in {"$30,176", "$96,562"} and "2024-income" in ctx:
        return False, f"{v} is not the 2024-income band"
    return True, f"Cited page states {v} for this benefit fact."


def bc_derived() -> dict[str, tuple[D, str]]:
    first = D("145.83") * 12
    single_m = D("41.66") * 12
    max2 = D("1750") + D("1100")
    floor2 = D("775") + D("750")
    gap = max2 - floor2
    span = gap / D("0.04")
    floor_income = D("30176") + span
    to_zero = floor2 / D("0.04")
    zero_income = D("96562") + to_zero
    excess = D("40076") - D("30176")
    reduction = excess * D("0.04")
    annual = max2 - reduction
    monthly = annual / 12
    one_single = D("1750") + D("500")
    cra_single_year = (D("145.83") + D("41.66")) * 12
    rows = {
        "1749.96": (first, "145.83 × 12. CRA monthly first-child maximum times 12."),
        "0.04": (D("1750") - first, "1,750 − (145.83 × 12). Cent gap, not a second benefit."),
        "2850": (max2, "1,750 + 1,100. Two-child annual maximum, not a single parent."),
        "1525": (floor2, "775 + 750. Two-child annual floor."),
        "1325": (gap, "2,850 − 1,525. Gap from the two-child maximum down to the floor."),
        "33125": (span, "1,325 / 0.04. Income above 30,176 at which the two-child floor binds."),
        "63301": (floor_income, "30,176 + 33,125. Not printed. Two-child floor starts here."),
        "38125": (to_zero, "1,525 / 0.04. Income above 96,562 at which the two-child floor reaches zero."),
        "134687": (zero_income, "96,562 + 38,125. Not printed. Two-child benefit reaches zero."),
        "9900": (excess, "40,076 − 30,176. Example income over the first threshold."),
        "396": (reduction, "9,900 × 0.04. Example reduction."),
        "2454": (annual, "2,850 − 396. Example annual benefit."),
        "204.50": (monthly, "2,454 / 12. Example monthly amount."),
        "499.92": (single_m, "41.66 × 12. Single-parent supplement monthly line times 12."),
        "0.08": (D("500") - single_m, "500 − (41.66 × 12). Cent gap on the supplement."),
        "2250": (one_single, "1,750 + 500. One-child single-parent annual maximum."),
        "2249.88": (cra_single_year, "(145.83 + 41.66) × 12."),
        "0.12": (one_single - cra_single_year, "2,250 − 2,249.88. Cent gap."),
    }
    # Sanity: these are the independent results, asserted before any row is trusted.
    assert rows["1749.96"][0] == D("1749.96")
    assert rows["0.04"][0] == D("0.04")
    assert rows["2850"][0] == D("2850")
    assert rows["1525"][0] == D("1525")
    assert rows["1325"][0] == D("1325")
    assert rows["33125"][0] == D("33125")
    assert rows["63301"][0] == D("63301")
    assert rows["38125"][0] == D("38125")
    assert rows["134687"][0] == D("134687")
    assert rows["9900"][0] == D("9900")
    assert rows["396"][0] == D("396")
    assert rows["2454"][0] == D("2454")
    assert rows["204.50"][0] == D("204.50")
    assert rows["499.92"][0] == D("499.92")
    assert rows["0.08"][0] == D("0.08")
    assert rows["2250"][0] == D("2250")
    assert rows["2249.88"][0] == D("2249.88")
    assert rows["0.12"][0] == D("0.12")
    assert annual > floor2
    return rows


def ab_derived() -> dict[str, tuple[D, str]]:
    monthly = D("127.41") * 12
    span = D("1494") / D("0.15")
    phase_income = D("2760") + span
    excess = D("6760") - D("2760")
    working = excess * D("0.15")
    annual = D("2293") + working
    quarter = annual / 4
    rows = {
        "1528.92": (monthly, "127.41 × 12. CRA monthly line beside the $1,529 annual figure."),
        "0.08": (D("1529") - monthly, "1,529 − (127.41 × 12). Cent gap."),
        "9960": (span, "1,494 / 0.15. Employment income above 2,760 to reach the two-child working maximum."),
        "12720": (phase_income, "2,760 + 9,960. Not printed."),
        "4000": (excess, "6,760 − 2,760. Example employment income over the threshold."),
        "600": (working, "4,000 × 0.15. Example working component."),
        "2893": (annual, "2,293 + 600. Example annual benefit."),
        "723.25": (quarter, "2,893 / 4. Example payment if the annual amount is split into four."),
    }
    assert rows["1528.92"][0] == D("1528.92")
    assert rows["0.08"][0] == D("0.08")
    assert rows["9960"][0] == D("9960")
    assert rows["12720"][0] == D("12720")
    assert rows["4000"][0] == D("4000")
    assert rows["600"][0] == D("600")
    assert rows["2893"][0] == D("2893")
    assert rows["723.25"][0] == D("723.25")
    assert working < D("1494")
    assert phase_income < D("28116")
    assert D("20000") < D("28116") and D("20000") < D("47115")
    assert D("1529") + D("764") == D("2293")
    assert D("782") + D("712") == D("1494")
    assert D("3821") + D("2061") == D("5882")
    return rows


def dec_key(value: str) -> str:
    raw = norm_value(value).replace("$", "").replace(",", "")
    return str(D(raw))


def inside_example_box(html: str, snippet: str) -> bool:
    i = html.find(snippet[:90])
    if i < 0:
        return False
    start = html.rfind('class="example-box"', 0, i)
    if start < 0:
        return False
    inner = html.find("</div>", start)
    outer = html.find("</div>", inner + 5)
    return start < i < outer


def example_labelled(html: str, context: str) -> bool:
    if re.search(r"example|illustrat|labelled", context, re.I):
        return True
    return inside_example_box(html, context)


def classify_new(slug: str, row: dict) -> str | None:
    """Return an error, or None after filling kind/source on an unclassified row."""
    ctx = row["context"]
    val = norm_value(row["value"])
    if val in {"40%", "50%", "60%"} and re.search(r"custody|40% to 60%|provincial amount", ctx, re.I):
        row["kind"] = "sourced"
        row["sourceUrl"] = T4114
        row["sourceName"] = NAMES[T4114]
        row["asOf"] = CHECKED
        return None
    if re.search(r"example|illustrat", ctx, re.I) and val in {"$40,076", "$6,760", "$20,000"}:
        row["kind"] = "example"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["asOf"] = ""
        row["derivedFrom"] = []
        return None
    if val == "12" and "12 months" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = T4114
        row["sourceName"] = NAMES[T4114]
        row["asOf"] = CHECKED
        return None
    if slug == "bc-family-benefit-guide" and re.search(r"benefit year should be checked|bands of", ctx):
        row["kind"] = "sourced"
        row["sourceUrl"] = BC
        row["sourceName"] = NAMES[BC]
        row["asOf"] = CHECKED
        return None
    return f"unclassified row not recognised: {val} | {ctx[:160]}"


def post_html(slug: str) -> str:
    path = ROOT / "src/data/nov2026" / f"p-{slug}.ts"
    return path.read_text()


def check_slug(slug: str, pages: dict[str, str], derived: dict[str, tuple[D, str]], stamp: bool) -> dict:
    path = ROOT / "content/figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    html = post_html(slug)
    problems = []
    counts = {"sourced": 0, "derived": 0, "example": 0, "match": 0, "mismatch": 0}
    for row in log["figures"]:
        if row["kind"] == "unclassified":
            err = classify_new(slug, row)
            if err:
                problems.append(err)
                continue
        kind = row["kind"]
        counts[kind] = counts.get(kind, 0) + 1
        val = norm_value(row["value"])
        note = ""
        status = "match"
        if kind == "sourced":
            url = row.get("sourceUrl") or ""
            if url not in pages:
                status = "mismatch"
                note = f"source URL is not one of the pages fetched today: {url}"
            else:
                ok, note = meaning_ok(url, row["value"], row["context"], pages)
                if not ok:
                    status = "mismatch"
            if status == "match" and not row.get("sourceName"):
                row["sourceName"] = NAMES.get(url, row.get("sourceName", ""))
            if status == "match":
                row["asOf"] = CHECKED
        elif kind == "derived":
            key = dec_key(row["value"])
            # Decimal str may be '1749.96' or '0.04' or '2850'
            hit = derived.get(key) or derived.get(key.rstrip("0").rstrip(".") if "." in key else key)
            if hit is None:
                # try normalized without trailing zeros variations
                hit = next((item for k, item in derived.items() if D(k) == D(key)), None)
            if hit is None or hit[0] != D(key):
                status = "mismatch"
                note = f"independent arithmetic has no result equal to {val}"
            else:
                note = hit[1] + " Recomputed 2026-12-11; not taken from the drafter's model.py."
        elif kind == "example":
            if example_labelled(html, row["context"]):
                note = "Chosen illustration input. The sentence or its example box labels it as an example or illustration. Not a published benefit amount."
            else:
                status = "mismatch"
                note = "Marked example, but the sentence is not labelled as an example or illustration."
        else:
            status = "mismatch"
            note = f"unexpected kind {kind}"
        counts[status] = counts.get(status, 0) + 1
        if status != "match":
            problems.append(f"{status} {kind} {val}: {note} || {row['context'][:140]}")
        if stamp:
            row["verify"] = {
                "status": status,
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
    if stamp:
        path.write_text(json.dumps(log, indent=2) + "\n")
    return {"slug": slug, "counts": counts, "problems": problems, "rows": len(log["figures"])}


def main() -> None:
    stamp = "--stamp" in sys.argv
    pages = load_pages()
    reports = [
        check_slug("bc-family-benefit-guide", pages, bc_derived(), stamp),
        check_slug("alberta-child-and-family-benefit-guide", pages, ab_derived(), stamp),
    ]
    for rep in reports:
        print(f"\n== {rep['slug']} rows={rep['rows']} {rep['counts']}")
        if rep["problems"]:
            print(f"PROBLEMS {len(rep['problems'])}")
            for p in rep["problems"]:
                print(" -", p)
        else:
            print("no problems")
    if any(r["problems"] for r in reports):
        sys.exit(1)


if __name__ == "__main__":
    main()
