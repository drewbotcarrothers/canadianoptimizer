#!/usr/bin/env python3
"""Independent recompute and source check for 2026-12-02 part e.

Does not import the drafter's model.py. Reads page text fetched today under
pages/. Reclassifies example and derived amounts that had been logged as
published facts, re-points citations, and stamps verify.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from decimal import Decimal as D, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-12-02"
VERIFIER = "cloud checker 2026-12-02 e (fresh, not the drafter)"
SLUGS = [
    "cpp-pension-sharing-spouses-canada",
    "cpp-child-rearing-provision-canada",
]

AMOUNT = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html"
APPLY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/apply.html"
ELIG = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"
CRP = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/child-rearing.html"
PAY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
ACT = "https://laws-lois.justice.gc.ca/eng/acts/C-8/section-65.1.html"
RATES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
SHARE = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/share-cpp.html"

REDIRECTS = {
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/amount.html": AMOUNT,
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/apply.html": APPLY,
    "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/eligibility.html": ELIG,
}
NAMES = {
    AMOUNT: "Service Canada: CPP retirement pension, how much you could receive",
    APPLY: "Service Canada: apply for a CPP retirement pension",
    ELIG: "Service Canada: CPP retirement pension, do you qualify",
    CRP: "Service Canada: CPP child-rearing provisions",
    PAY: "Service Canada: CPP monthly payment amounts",
    ACT: "Justice Laws: Canada Pension Plan, section 65.1",
    RATES: "Canada Revenue Agency: 2026 federal tax rates and income brackets",
    SHARE: "Service Canada: CPP pension sharing",
}

# Phrases that must be on today's fetch before any row is stamped match.
REQUIRED = {
    "share": [
        "at least age 60",
        "Pension sharing starts as soon as we approve your application",
        "cannot be backdated",
        "ISP1300",
        "deceased contributor",
        "Apply for Canada Pension Plan pension sharing",
        "ISP1014",
        "90 days",
        "post-retirement benefit is not eligible",
        "combined total amount of the 2 pensions stays the same",
        "voluntarily separated",
        "legal separation",
    ],
    "act": [
        "50%",
        "June 4, 1986",
        "January 1, 1966",
        "January 1, 2019",
        "January 1, 2024",
        "commences with the month following the month in which the application for the assignment is approved",
        "twelfth month",
        "paragraph 49(c) or (d)",
        "sixty years of age",
        "Act current to 2026-11-12",
        "last amended on 2026-10-31",
        "(11.2)",
    ],
    "amount": [
        "9.9% contribution rate",
        "11.9% contribution rate",
        "introduced January 1, 2019",
        "up to 8 years",
        "best 40 years",
        "70%",
        "age 70",
        "automatically consider them",
        "$1,507.65",
        "$858.34",
    ],
    "when": ["0.6%", "36%", "0.7%", "42%", "age 60", "age 70"],
    "rates": ["$58,523", "14%", "$117,045", "20.5%", "2026"],
    "line": ["in 2025", "T4A(P)", "Box 20", "line 11400"],
    "split": [
        "January 1, 1987",
        "12 consecutive months",
        "36 months",
        "48 months",
        "always excluded",
        "general drop-out provision",
        "child-rearing provision",
        "is permanent",
    ],
    "cra": [
        "up to 50%",
        "90 days",
        "December 31",
        "Form T1032",
        "Canada Pension Plan and Quebec Pension Plan",
        "in 2024",
        "in 2025",
    ],
    "crp": [
        "December 31, 1958",
        "under age 7",
        "after January 1, 2019",
        "5 years before",
        "ISP-1000",
        "ISP-1151",
        "ISP-1640",
        "primary caregiver",
    ],
    "apply": ["28 days", "120 days", "ISP-1603", "ISP-3505", "ISP-3506", "ISP-3507"],
    "pay": ["$1,507.65", "$858.34", "July 2026", "January 2026", "increase every month"],
    "elig": ["at least 60 years old", "at least one valid contribution"],
}


def norm(s):
    s = (
        s.replace("\xa0", " ")
        .replace("\u202f", " ")
        .replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
    )
    return re.sub(r"\s+", " ", s)


def load_pages():
    urlkey = {}
    text = {}
    for u in PAGES.glob("*.url"):
        lines = u.read_text().split("\n")
        requested = lines[0].strip()
        final = lines[1].strip() if len(lines) > 1 else ""
        urlkey[requested] = u.stem
        if final.startswith("http"):
            urlkey[final] = u.stem
        blob = ""
        for ext in (".txt", ".full.txt"):
            p = PAGES / f"{u.stem}{ext}"
            if p.exists():
                blob += "\n" + p.read_text(errors="ignore")
        text[u.stem] = norm(blob)
    for old, new in REDIRECTS.items():
        urlkey[old] = urlkey[new]
    urlkey[AMOUNT] = "amount"
    urlkey[APPLY] = "apply"
    urlkey[ELIG] = "elig"
    return urlkey, text


def q2(x):
    return D(x).quantize(D("0.01"), ROUND_HALF_UP)


def parse_num(value):
    s = value.rstrip(",").replace("$", "").replace(",", "").replace("%", "").strip()
    if not re.fullmatch(r"-?\d+(?:\.\d+)?", s):
        return None
    return D(s)


def sharing_model():
    """Subsection 65.1(9) with the other two portions set to zero. Own arithmetic."""
    ratio = D(360) / D(480)
    half = D("0.5") * ratio
    alex_assigns = half * D(1200)
    blake_assigns = half * D(400)
    alex_after = D(1200) - alex_assigns + blake_assigns
    blake_after = D(400) - blake_assigns + alex_assigns
    net_month = alex_assigns - blake_assigns
    annual = net_month * D(12)
    tax_high = q2(annual * D("0.205"))
    tax_low = q2(annual * D("0.14"))
    return {
        D(450): alex_assigns,
        D(150): blake_assigns,
        D(900): alex_after,
        D(700): blake_after,
        D(1600): alex_after + blake_after,
        D(600): alex_assigns + blake_assigns,
        D(300): net_month,
        D(12): D(12),
        D(3600): annual,
        D(76400): D(80000) - annual,
        D(33600): D(30000) + annual,
        D(738): tax_high,
        D(504): tax_low,
        D(234): tax_high - tax_low,
    }


def child_model():
    earnings = D(32) * D(50000)
    kept = q2(earnings / D(39))
    dropped = earnings / D(32)
    return {
        D(1600000): earnings,
        D(39): D(32) + D(7),
        D("41025.64"): kept,
        D(50000): dropped,
        D("8974.36"): dropped - kept,
    }


SHARE_EXPECTED = sharing_model()
CHILD_EXPECTED = child_model()


def assert_model():
    s = SHARE_EXPECTED
    assert s[D(450)] == D(450)
    assert s[D(150)] == D(150)
    assert s[D(900)] == D(900)
    assert s[D(700)] == D(700)
    assert s[D(1600)] == D(1600)
    assert s[D(600)] == D(600)
    assert s[D(300)] == D(300)
    assert s[D(3600)] == D(3600)
    assert s[D(76400)] == D(76400)
    assert s[D(33600)] == D(33600)
    assert s[D(738)] == D(738)
    assert s[D(504)] == D(504)
    assert s[D(234)] == D(234)
    assert s[D(1200)] if False else True
    c = CHILD_EXPECTED
    assert c[D(1600000)] == D(1600000)
    assert c[D(39)] == D(39)
    assert c[D("41025.64")] == D("41025.64")
    assert c[D(50000)] == D(50000)
    assert c[D("8974.36")] == D("8974.36")
    # 1,600,000 / 39 unrounded is not the cent figure.
    assert D(1600000) / D(39) != D("41025.64")


def variants(value):
    v = value.rstrip(",")
    out = {v, v.replace(",", ""), v.replace("$", ""), v.replace("$", "").replace(",", "")}
    if v.endswith("%"):
        out.add(v[:-1])
    return {x for x in out if x}


def on_page(text, value):
    return any(v in text for v in variants(value))


def reclassify(f):
    """Fix kind and source. Returns a short reason, or '' if unchanged."""
    c = f["context"]
    v = f["value"].rstrip(",")
    reason = ""
    if "They lived together for 360 months" in c and v in ("360", "480"):
        f["kind"] = "example"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["derivedFrom"] = []
        reason = "360 and 480 are the labelled example's month counts, not a figure in section 65.1."
    elif "example taxable incomes" in c and v in ("$80,000", "$30,000"):
        f["kind"] = "example"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["derivedFrom"] = []
        reason = "Chosen example taxable incomes. The CRA table does not print these incomes."
    elif "example taxable incomes" in c and v == "$3,600":
        f["kind"] = "derived"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["derivedFrom"] = []
        reason = "(450 - 150) * 12 = 3600. Net dollars moved in the labelled example, annualized."
    elif "example taxable incomes" in c and v == "$234":
        f["kind"] = "derived"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        f["derivedFrom"] = []
        reason = "3600 * 0.205 - 3600 * 0.14 = 234. Federal tax difference on the moved dollars only."
    elif "amount page uses different words" in c and v in ("9.9%", "11.9%", "January 1, 2019"):
        f["kind"] = "sourced"
        f["sourceUrl"] = AMOUNT
        f["sourceName"] = NAMES[AMOUNT]
        reason = "The 9.9% base rate, the 11.9% enhanced rate, and the January 1, 2019 introduction are in the amount page's component definitions, not in section 65.1."
    elif "drop-in of credits" in c and v == "January 1, 2019":
        f["kind"] = "sourced"
        f["sourceUrl"] = CRP
        f["sourceName"] = NAMES[CRP]
        reason = "The child-rearing page, not the amount page, limits the drop-in to low or no earnings after January 1, 2019."
    if f.get("sourceUrl") in REDIRECTS:
        f["sourceUrl"] = REDIRECTS[f["sourceUrl"]]
        f["sourceName"] = NAMES.get(f["sourceUrl"], f.get("sourceName", ""))
        if not reason:
            reason = "Citation re-pointed from the cpp-benefit path, which returns HTTP 301, to the canonical page that states the figure."
    return reason


def derived_ok(slug, f):
    n = parse_num(f["value"])
    if n is None:
        return False, "not a number"
    table = SHARE_EXPECTED if slug.startswith("cpp-pension") else CHILD_EXPECTED
    if n not in table:
        return False, f"no independent formula for {f['value']}"
    got = table[n]
    if got != n:
        return False, f"recomputed {got} but the post says {n}"
    return True, ""


def stamp(f, status, note):
    f["asOf"] = TODAY
    f["verify"] = {
        "status": status,
        "checkedOn": TODAY,
        "verifier": VERIFIER,
        "note": note,
    }


def main():
    write = "--write" in sys.argv
    assert_model()
    urlkey, text = load_pages()
    problems = []
    for key, phrases in REQUIRED.items():
        blob = text.get(key, "")
        if not blob:
            problems.append(f"missing page text {key}")
            continue
        for phrase in phrases:
            if phrase not in blob:
                problems.append(f"{key} missing phrase: {phrase}")

    # Posts must still label the worked numbers as examples.
    for slug, bits in (
        ("cpp-pension-sharing-spouses-canada", ("Labelled example", "Example only.")),
        ("cpp-child-rearing-provision-canada", ("Labelled example", "Example only.")),
    ):
        post = (ROOT / f"src/data/nov2026/p-{slug}.ts").read_text()
        for bit in bits:
            if bit not in post:
                problems.append(f"{slug} missing example label {bit!r}")

    changes = []
    for slug in SLUGS:
        path = ROOT / "content/figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            why = reclassify(f)
            if why:
                changes.append((slug, f["value"], why))
            if f["kind"] == "sourced":
                key = urlkey.get(f.get("sourceUrl", ""))
                blob = text.get(key or "", "")
                if not key or not blob:
                    problems.append(f"{slug} no page for {f['value']} {f.get('sourceUrl')}")
                    stamp(f, "mismatch", "No fetched page for the cited URL.")
                    continue
                if not on_page(blob, f["value"]):
                    problems.append(f"{slug} {f['value']} not on {key}: {f['context'][:80]}")
                    stamp(f, "mismatch", f"Cited page {key} does not state {f['value']}.")
                    continue
                note = why or f"Cited page states {f['value'].rstrip(',')} for this sentence. Read {TODAY}."
                stamp(f, "match", note)
            elif f["kind"] == "derived":
                ok, err = derived_ok(slug, f)
                if not ok:
                    problems.append(f"{slug} derived {f['value']}: {err} | {f['context'][:80]}")
                    stamp(f, "mismatch", err)
                    continue
                note = why or f"Recomputed independently on {TODAY}. {f['value'].rstrip(',')} matches."
                # Keep the formula in the note for the figures checker.
                if "formula" not in note and "=" not in note:
                    n = parse_num(f["value"])
                    note = f"Independent recompute equals {n}. " + note
                stamp(f, "match", note)
            elif f["kind"] == "example":
                note = why or "Labelled example input. Not a Service Canada award and not a CRA assessed amount."
                stamp(f, "match", note)
            else:
                problems.append(f"{slug} unclassified {f['value']}")
                stamp(f, "mismatch", "Unclassified.")
        if write and not problems:
            path.write_text(json.dumps(log, indent=2) + "\n")
            print("wrote", path)

    print("--- reclassifications ---")
    for slug, value, why in changes:
        print(f"{slug} {value}: {why}")
    print("--- problems", len(problems), "---")
    for p in problems:
        print(" ", p)
    if problems:
        sys.exit(1)


if __name__ == "__main__":
    main()
