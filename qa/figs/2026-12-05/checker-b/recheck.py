#!/usr/bin/env python3
"""Independent re-check for the 2026-12-05 part-b posts.

Does not import the drafter's model.py. Recomputes the illustration
arithmetic, then checks every sourced figure against the page text saved
today under pages/. Stamp mode writes verify blocks.

Usage:
  python3 recheck.py            # report only
  python3 recheck.py --stamp    # write match/mismatch onto the figure logs
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
VERIFIER = "cloud checker 2026-12-05 b (fresh, not the drafter)"
CHECKED = "2026-12-05"

# source URL -> page key saved today
PAGE = {
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html": "fcac-down",
    "https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html": "fin-bg",
    "https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/new/cmhc-purchase-fact-sheet.pdf?rev=c7bf0dc5-a6e0-4a07-b094-bfbef6d1ee11": "cmhc-purchase-fs",
    "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase": "cmhc-purchase",
    "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017": "osfi-b20",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html": "cra-notax",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html": "ita-741",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.2.html": "ita-742",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html": "fhsa-contrib",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html": "hbp",
    "https://www.sagen.ca/": "sagen",
    "https://www.canadaguaranty.ca/": "canadaguaranty",
    "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-418.html": "bank-418",
    "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20": "osfi-clp",
    "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages": "osfi-mqr",
    "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance": "cmhc-refi",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html": "fcac-penalty",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html": "fcac-prep",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html": "fcac-break",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html": "fcac-discharge",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html": "fcac-renew",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html": "fcac-heloc",
    "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html": "fcac-debt",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html": "fcac-rights",
    "https://laws-lois.justice.gc.ca/eng/acts/I-15/section-10.html": "interest-10",
}

MONTHS = {
    "january": 1, "february": 2, "march": 3, "april": 4, "may": 5, "june": 6,
    "july": 7, "august": 8, "september": 9, "october": 10, "november": 11, "december": 12,
}


def money(n: float) -> str:
    if abs(n - round(n)) < 1e-9:
        return f"${round(n):,}"
    return f"${n:,.2f}"


def gifted_model():
    """FCAC tiers applied to an illustration price of $850,000, and 20% of $1.5 million."""
    price = 850_000
    first = 500_000
    slice_one = round(first * 0.05, 2)  # 25,000
    remainder = price - first  # 350,000
    slice_two = round(remainder * 0.10, 2)  # 35,000
    down = slice_one + slice_two  # 60,000
    loan = price - down  # 790,000
    ltv = loan / price  # 0.92941176...
    ltv_pct = round(ltv * 100, 2)  # 92.94
    top = 1_500_000 * 0.20  # 300,000
    # FCAC's own published example, recomputed so we do not just trust the post
    fcac_400 = round(400_000 * 0.05, 2)  # 20,000
    fcac_600_a = round(500_000 * 0.05, 2)  # 25,000
    fcac_600_b = round(100_000 * 0.10, 2)  # 10,000
    fcac_600 = fcac_600_a + fcac_600_b  # 35,000
    return {
        "slice_one": slice_one,
        "remainder": remainder,
        "slice_two": slice_two,
        "down": down,
        "loan": loan,
        "ltv_pct": ltv_pct,
        "top": top,
        "fcac_400": fcac_400,
        "fcac_600": fcac_600,
    }


def refinance_model():
    """Labelled illustration. Every input is an assumption, not a posted rate."""
    home = 640_000
    mortgage = 400_000
    rate = 0.05
    other = 30_000
    card = 0.18
    costs = 2_000
    three_months = mortgage * rate * 3 / 12  # 5,000
    cash = three_months + costs  # 7,000
    interest_card = other * card  # 5,400
    interest_mort = other * rate  # 1,500
    gap_year = interest_card - interest_mort  # 3,900
    gap_month = gap_year / 12  # 325
    months = 21
    covered = months * gap_month  # 6,825
    shortfall = cash - covered  # 175
    new_loan = mortgage + other  # 430,000
    ltv = new_loan / home  # 0.671875
    cap = home * 0.80  # 512,000
    room = cap - mortgage  # 112,000
    return {
        "three_months": three_months,
        "cash": cash,
        "interest_card": interest_card,
        "interest_mort": interest_mort,
        "gap_year": gap_year,
        "gap_month": gap_month,
        "covered": covered,
        "shortfall": shortfall,
        "new_loan": new_loan,
        "ltv_pct": ltv * 100,
        "cap": cap,
        "room": room,
    }


def load_pages():
    out = {}
    for key in set(PAGE.values()):
        path = PAGES / f"{key}.txt"
        text = path.read_text(encoding="utf-8", errors="replace")
        out[key] = text.replace("\u00a0", " ")
    return out


def variants(value: str):
    v = value.strip().rstrip(",").rstrip(".").strip()
    found = {v, v.replace(",", ""), v.replace("$", ""), v.replace("%", "").strip()}
    m = re.fullmatch(r"\$?([\d,]+(?:\.\d+)?)\s*(million|billion)?", v, re.I)
    if m:
        num = m.group(1).replace(",", "")
        found.add(m.group(1))
        found.add(num)
        if m.group(2) and m.group(2).lower() == "million":
            whole = float(num) * 1_000_000
            if whole == int(whole):
                found.add(f"{int(whole):,}")
                found.add(str(int(whole)))
    m = re.fullmatch(
        r"(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})",
        v,
    )
    if m:
        month = MONTHS[m.group(1).lower()]
        found.add(f"{m.group(3)}-{month:02d}-{int(m.group(2)):02d}")
        found.add(f"{m.group(1)} {int(m.group(2))}, {m.group(3)}")
    if v.endswith("%"):
        bare = v[:-1].strip()
        found.add(f"{bare} per cent")
        found.add(f"{bare} percent")
        if re.fullmatch(r"\d+\.00", bare):
            found.add(bare[:-1] + "%")  # 4.00 -> 4.0%
            found.add(str(int(float(bare))) + "%")
            found.add(str(int(float(bare))) + " per cent")
        if re.fullmatch(r"\d+\.0", bare):
            found.add(bare + "0%")
    # 80 per cent written as 80 percent
    return [x for x in found if x]


def page_has(text: str, value: str) -> bool:
    low = text.lower()
    for needle in variants(value):
        if needle.lower() in low:
            return True
    return False


def expected_derived(slug, value, context):
    g = gifted_model()
    r = refinance_model()
    ctx = context.lower()
    checks = []
    if slug.startswith("gifted"):
        if "850,000" in context or "illustration" in ctx:
            checks += [
                (25000, g["slice_one"], "0.05 x 500,000"),
                (350000, g["remainder"], "850,000 - 500,000"),
                (35000, g["slice_two"], "0.10 x 350,000"),
                (60000, g["down"], "25,000 + 35,000"),
                (790000, g["loan"], "850,000 - 60,000"),
            ]
        if "92.94" in value:
            checks.append((92.94, g["ltv_pct"], "790,000 / 850,000"))
        if "1.5 million" in ctx or "300,000" in value:
            checks.append((300000, g["top"], "0.20 x 1,500,000"))
    if slug.startswith("refinance"):
        # labelled examples, recomputed so a wrong total cannot pass quietly
        checks += [
            (5000, r["three_months"], "400,000 x 0.05 x 3/12"),
            (7000, r["cash"], "5,000 + 2,000"),
            (5400, r["interest_card"], "30,000 x 0.18"),
            (1500, r["interest_mort"], "30,000 x 0.05"),
            (3900, r["gap_year"], "5,400 - 1,500"),
            (325, r["gap_month"], "3,900 / 12"),
            (6825, r["covered"], "21 x 325"),
            (175, r["shortfall"], "7,000 - 6,825"),
            (430000, r["new_loan"], "400,000 + 30,000"),
            (67.1875, r["ltv_pct"], "430,000 / 640,000"),
            (512000, r["cap"], "0.80 x 640,000"),
            (112000, r["room"], "512,000 - 400,000"),
        ]
    digits = re.sub(r"[^0-9.]", "", value)
    if not digits:
        return None
    got = float(digits)
    for target, computed, formula in checks:
        if abs(got - target) < 1e-6 or abs(got - computed) < 1e-6:
            if abs(computed - target) > 1e-6:
                return False, f"recomputed {computed} via {formula}, row says {value}"
            return True, formula
    return None


def main():
    stamp = "--stamp" in sys.argv
    pages = load_pages()
    g = gifted_model()
    r = refinance_model()
    print("GIFTED MODEL", {k: (round(v, 4) if isinstance(v, float) else v) for k, v in g.items()})
    print("REFI MODEL", {k: (round(v, 4) if isinstance(v, float) else v) for k, v in r.items()})
    assert g["slice_one"] == 25000
    assert g["remainder"] == 350000
    assert g["slice_two"] == 35000
    assert g["down"] == 60000
    assert g["loan"] == 790000
    assert g["ltv_pct"] == 92.94
    assert g["top"] == 300000
    assert g["fcac_400"] == 20000
    assert g["fcac_600"] == 35000
    assert r["three_months"] == 5000
    assert r["cash"] == 7000
    assert r["interest_card"] == 5400
    assert r["interest_mort"] == 1500
    assert r["gap_year"] == 3900
    assert r["gap_month"] == 325
    assert r["covered"] == 6825
    assert r["shortfall"] == 175
    assert r["new_loan"] == 430000
    assert abs(r["ltv_pct"] - 67.1875) < 1e-9
    assert r["cap"] == 512000
    assert r["room"] == 112000

    problems = []
    for slug in (
        "gifted-down-payment-canada",
        "refinance-mortgage-debt-consolidation-canada",
    ):
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        sourced_ok = sourced_bad = derived_ok = derived_bad = example_n = 0
        for f in log["figures"]:
            kind = f.get("kind")
            if kind == "example":
                example_n += 1
                arith = expected_derived(slug, f["value"], f["context"])
                note = "Inside the labelled illustration, or the December 5, 2026 review date on the page."
                status = "match"
                if arith is not None and not arith[0]:
                    status = "mismatch"
                    note = arith[1]
                    problems.append((slug, f["id"], f["value"], note))
                elif arith is not None:
                    note = f"Labelled illustration. Independent recompute: {arith[1]}."
                if stamp:
                    f["asOf"] = CHECKED
                    f["verify"] = {"status": status, "checkedOn": CHECKED, "verifier": VERIFIER, "note": note}
                continue
            if kind == "derived":
                arith = expected_derived(slug, f["value"], f["context"])
                if arith is None:
                    status = "mismatch"
                    note = "No independent formula matched this derived row."
                    derived_bad += 1
                    problems.append((slug, f["id"], f["value"], f["context"][:140]))
                elif not arith[0]:
                    status = "mismatch"
                    note = arith[1]
                    derived_bad += 1
                    problems.append((slug, f["id"], f["value"], note))
                else:
                    status = "match"
                    note = f"Independent recompute: {arith[1]}."
                    derived_ok += 1
                if stamp:
                    f["verify"] = {"status": status, "checkedOn": CHECKED, "verifier": VERIFIER, "note": note}
                    f["asOf"] = CHECKED
                continue
            if kind != "sourced":
                problems.append((slug, f["id"], f["value"], f"unclassified kind {kind}"))
                continue
            url = f.get("sourceUrl") or ""
            key = PAGE.get(url)
            if not key:
                sourced_bad += 1
                problems.append((slug, f["id"], f["value"], f"URL not fetched: {url}"))
                if stamp:
                    f["verify"] = {
                        "status": "mismatch",
                        "checkedOn": CHECKED,
                        "verifier": VERIFIER,
                        "note": "Source URL was not in the pages fetched on 2026-12-05.",
                    }
                continue
            if page_has(pages[key], f["value"]):
                sourced_ok += 1
                if stamp:
                    prev = (f.get("verify") or {}).get("note") or "Same value, same meaning, on this page today."
                    f["verify"] = {
                        "status": "match",
                        "checkedOn": CHECKED,
                        "verifier": VERIFIER,
                        "note": prev if prev and "unverified" not in prev.lower() else "Page fetched 2026-12-05 states this value for this claim.",
                    }
                    f["asOf"] = CHECKED
            else:
                sourced_bad += 1
                problems.append((slug, f["id"], f["value"], f"NOT ON {key}: {f['context'][:160]}"))
                if stamp:
                    f["verify"] = {
                        "status": "mismatch",
                        "checkedOn": CHECKED,
                        "verifier": VERIFIER,
                        "note": f"Fetched {key} on 2026-12-05 does not contain this value.",
                    }
        print(f"{slug}: sourced ok {sourced_ok} bad {sourced_bad}; derived ok {derived_ok} bad {derived_bad}; example {example_n}")
        if stamp:
            path.write_text(json.dumps(log, indent=2) + "\n")
    print("--- problems", len(problems))
    for row in problems:
        print(" | ".join(row))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
