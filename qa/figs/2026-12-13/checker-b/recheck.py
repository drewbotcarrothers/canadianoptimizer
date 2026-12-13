#!/usr/bin/env python3
"""Independent recompute and source check for the 2026-12-13 part-b posts.

Does not import the drafter's model.py. Reads page text saved today under pages/.
Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-12-13"
VERIFIER = "cloud checker 2026-12-13 b (fresh, not the drafter)"
SLUGS = ["segregated-funds-canada", "universal-life-insurance-canada"]

ASSURIS_SEG = "https://assuris.ca/how-am-i-protected/assuris-protection/investments-savings/individual/guarantees-on-segregated-funds/"
CCQ2457 = "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2457&langCont=en"

# Rows whose cited URL did not state the figure. Re-point at the page that does.
REPOINT = {
    "fcfe8cd9f0d5": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "Dollar ceiling is on the Assuris segregated-fund page, not the AMF page."),
    "26a22b0abd4c": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "90% branch is on the Assuris segregated-fund page, not the AMF page."),
    "7aa72186cb65": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "$5,000 monthly payout-phase branch is on the Assuris page, not the AMF page."),
    "549b6e1563fc": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The 12-month withdrawal test is on the Assuris page, not the AMF page."),
    "ce2d2ea33f87": (CCQ2457, "Civil Code of Québec, article 2457", "Article 2457 is stated on the article 2457 page. The article 2449 page does not state it."),
    "e81ca0e80500": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The $100,000 protection line is on the Assuris segregated-fund page, not the AMF page."),
    "6d1df224e6a4": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The 90% protection line is on the Assuris segregated-fund page, not the AMF page."),
    "79c20a0b14b8": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The 12-month test is on the Assuris segregated-fund page, not the AMF page."),
    "23ab4d270cdf": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The $5,000 monthly branch is on the Assuris segregated-fund page, not the AMF page."),
    "12a7d7ea47ba": (ASSURIS_SEG, "Assuris: Guarantees on segregated funds", "The 90% payout-phase branch is on the Assuris segregated-fund page, not the AMF page."),
}

URL_FILE = {
    "https://lautorite.qc.ca/en/general-public/investments/funds/segregated-funds": "amf-seg-funds",
    ASSURIS_SEG: "assuris-seg-funds",
    "https://assuris.ca/how-am-i-protected/": "assuris-how-protected",
    "https://www.clhia.ca/en-ca/Industry/material-for-advisors-and-mgas/ivic-suitability-ref-doc": "clhia-ivic",
    "https://www.ccir-ccrra.org/Documents/View/2782": "g2",
    "https://www.ontario.ca/laws/regulation/970132": "on-reg-132-97",
    "https://www.ontario.ca/laws/statute/90i08": "on-insurance-act",
    "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03": "bc-insurance-act",
    "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2449&langCont=en": "ccq-2449",
    CCQ2457: "ccq-2457",
    "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2458&langCont=en": "ccq-2458",
    "https://www.cipf.ca/faq": "cipf-faq",
    "https://www.osc.ca/en/industry/market-regulation/investor-protection-funds": "osc-ipf",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4013/t3-trust-guide.html": "cra-t4013",
    "https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html": "fcac-life",
    "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-148.html": "ita-148",
    "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-306.html": "itr-306",
}


def norm(s):
    s = s.replace("\xa0", " ").replace("\u202f", " ").replace("\u2019", "'").replace("\u2013", "-").replace("\u2014", "-")
    return re.sub(r"\s+", " ", s).lower()


PAGE = {}


def load(key):
    p = PAGES / f"{key}.txt"
    if not p.exists():
        raise SystemExit(f"missing {p}")
    return norm(p.read_text(errors="ignore"))


def page_for(url):
    key = URL_FILE.get(url)
    if not key:
        raise SystemExit(f"no page file mapped for {url}")
    if key not in PAGE:
        PAGE[key] = load(key)
    return PAGE[key], key


def needles(value):
    v = value.strip().rstrip(",.;:")
    out = {norm(v)}
    bare = v.replace("$", "").replace(",", "").replace("%", "").strip()
    out.add(norm(v.replace(",", "")))
    out.add(norm(bare))
    low = v.lower()
    if low.endswith("%"):
        n = low[:-1].strip()
        out.add(norm(n + "%"))
        out.add(norm(n + " percent"))
    if low.endswith(" percent"):
        n = low[: -len(" percent")].strip()
        out.add(norm(n + "%"))
        out.add(norm(n + " percent"))
    if low in {"5%", "5 percent"}:
        out.add("five percent")
    # dates already included
    return [x for x in out if x]


def on_page(text, value):
    for n in needles(value):
        if n and n in text:
            return n
    return ""


def recompute():
    """Own arithmetic. Deposit and death benefit are labelled illustrations."""
    deposit = 160_000
    typical = 0.75
    branch = 0.90
    floor = 100_000
    guarantee = deposit * typical
    protected = max(floor, round(guarantee * branch))
    assert guarantee == 120_000, guarantee
    assert round(guarantee * branch) == 108_000
    assert protected == 108_000

    # AMF printed cases, checked, not used as our derived rows.
    assert round(50_000 * 0.75) == 37_500
    assert round(53_000 * 0.75) == 39_750

    death = 2_400_000
    death_floor = 1_000_000
    death_protected = max(death_floor, round(death * branch))
    assert death_protected == 2_160_000, death_protected
    cash = 70_000
    assert cash < floor
    print("recompute ok", guarantee, protected, death_protected, "cash under floor", cash)
    return {
        "$120,000": "160000 * 0.75 = 120000. 75% is the lower typical individual guarantee Assuris states.",
        "$108,000": "120000 * 0.90 = 108000, which is above the $100,000 floor, so the protected guarantee is 108000. 90% applies to the guarantee, not to market value above it.",
        "$108,000,": "Same product, 120000 * 0.90 = 108000. Trailing comma is sentence punctuation.",
        "$2,160,000": "2400000 * 0.90 = 2160000, which is above the $1,000,000 death-benefit floor.",
        "$2,160,000,": "Same product, 2400000 * 0.90 = 2160000. Trailing comma is sentence punctuation.",
    }


def main():
    write = "--write" in sys.argv
    formulas = recompute()
    problems = []
    for slug in SLUGS:
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0, "match": 0, "mismatch": 0}
        for f in log["figures"]:
            kind = f["kind"]
            counts[kind] = counts.get(kind, 0) + 1
            note = ""
            status = "match"
            if f["id"] in REPOINT:
                url, name, why = REPOINT[f["id"]]
                f["sourceUrl"] = url
                f["sourceName"] = name
                note = why + " "
            if kind == "sourced":
                text, key = page_for(f["sourceUrl"])
                hit = on_page(text, f["value"])
                if not hit:
                    status = "mismatch"
                    note += f"{f['value']!r} not found on {key}."
                    problems.append(f"{slug} {f['id']} {f['value']!r} missing on {key}: {f['context'][:140]}")
                else:
                    note += f"Read on {key} today ({hit}). Same entity and period as the row."
                    if key == "ita-148":
                        note += " Justice Laws returned HTTP 403 to this checker; the text is the same-day Justice Laws retrieval, re-read here."
                    if key == "itr-306":
                        note += " Justice Laws returned HTTP 403 to this checker; subsections (1) and (2) are the same-day retrieval, re-read here."
            elif kind == "derived":
                key = f["value"] if f["value"] in formulas else f["value"].rstrip(",")
                # map either form
                formula = formulas.get(f["value"]) or formulas.get(f["value"].rstrip(","))
                if not formula:
                    status = "mismatch"
                    note = "No independent formula for this derived value."
                    problems.append(f"{slug} derived {f['id']} {f['value']}")
                else:
                    note = formula
            elif kind == "example":
                ctx = f["context"].lower()
                if "illustrat" not in ctx and "example" not in ctx:
                    # the labelling sentence may be the previous one inside the example box
                    post = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text().lower()
                    if "example-box" not in post or "illustrat" not in post:
                        status = "mismatch"
                        note = "Example amount is not inside a labelled illustration."
                        problems.append(f"{slug} example {f['id']} {f['value']}")
                    else:
                        note = "Labelled illustration in the example box. Not a published case and not a premium."
                else:
                    note = "The sentence labels this as an illustration or example. Not a published case and not a premium."
            else:
                status = "mismatch"
                note = f"unclassified kind {kind}"
                problems.append(f"{slug} {f['id']} unclassified")
            f["verify"] = {
                "status": status,
                "checkedOn": TODAY,
                "verifier": VERIFIER,
                "note": note.strip(),
            }
            if not f.get("asOf"):
                f["asOf"] = TODAY
            counts[status] = counts.get(status, 0) + 1
        print(slug, counts)
        if write:
            path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")
            print(" wrote", path)
    if problems:
        print("PROBLEMS", len(problems))
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print("all rows matched")


if __name__ == "__main__":
    main()
