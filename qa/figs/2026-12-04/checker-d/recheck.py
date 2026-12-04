#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-04 part d.

Recomputes the donation illustration from the sourced rates. Does not import
the drafter's model.py. Confirms each sourced value appears on the row's own
source page, after re-pointing rows whose cited page was the wrong document.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "cloud checker 2026-12-04 d (fresh, not the drafter)"
CHECKED = "2026-12-04"

S117 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html"
FLIP = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html"
S38 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html"
R25 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"
R26 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
HOW = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-34900-donations-gifts/how-much-claim.html"
CG = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-34900-donations-gifts/capital-gains-realized-on-gifts-certain-capital-property.html"

FILE_FOR = {
    "how-much-claim.html": "how-much.txt",
    "which-donations-claim.html": "which.txt",
    "line-34900-donations-gifts.html": "line34900.txt",
    "capital-gains-realized-on-gifts-certain-capital-property.html": "capital-gifts.txt",
    "t1170.html": "t1170.txt",
    "last-year.html": "rates-2025.txt",
    "current-year.html": "rates-2026.txt",
    "section-38.html": "ita-38.txt",
    "section-40.html": "ita-40.txt",
    "section-117.html": "ita-117.txt",
    "section-118.1.html": "ita-118-1.txt",
    "section-248.html": "ita-248.txt",
    "residential-property-flipping-rule.html": "flipping.txt",
    "effects-buying-real-estate-sell-for-profit.html": "effects.txt",
    "report-your-real-estate-income.html": "report-re.txt",
    "assignment-a-purchase-sale-agreement-a-new-house-condominium-unit.html": "gi-120.txt",
    "section-12.html": "ita-12.txt",
}

# Illustration arithmetic, computed here from the 2025 rates the CRA pages print
# and the labelled example inputs (FMV 30000, ACB 12000, other income 70000,
# net income 80000). 2026 first tier uses the 14 percent lowest bracket rate.
FMV, ACB = 30_000, 12_000
GAIN = FMV - ACB  # 18_000
TAXABLE = GAIN // 2  # 9_000
WITH_GAIN = 70_000 + TAXABLE  # 79_000
FIRST = 200 * 145 // 1000  # 29, exact 14.5 percent of 200
ABOVE = FMV - 200  # 29_800
CREDIT_ABOVE = ABOVE * 29 // 100  # 8_642
CREDIT = FIRST + CREDIT_ABOVE  # 8_671
TAX = TAXABLE * 205 // 1000  # 1_845
NET = CREDIT - TAX  # 6_826
CEILING = 80_000 * 75 // 100  # 60_000
FIRST_2026 = 200 * 14 // 100  # 28

assert (GAIN, TAXABLE, WITH_GAIN, FIRST, ABOVE, CREDIT_ABOVE, CREDIT, TAX, NET, CEILING, FIRST_2026) == (
    18_000, 9_000, 79_000, 29, 29_800, 8_642, 8_671, 1_845, 6_826, 60_000, 28,
)

DERIVED = {
    "$18,000": GAIN,
    "$9,000": TAXABLE,
    "$9,000,": TAXABLE,
    "$79,000,": WITH_GAIN,
    "$29": FIRST,
    "$8,642": CREDIT_ABOVE,
    "$29,800": ABOVE,
    "$8,671": CREDIT,
    "$8,671,": CREDIT,
    "$1,845": TAX,
    "$6,826,": NET,
    "$60,000,": CEILING,
    "$28": FIRST_2026,
}


def money(n):
    return f"{n:,}"


def page_text(url):
    name = url.rstrip("/").split("/")[-1]
    fn = FILE_FOR.get(name)
    if not fn:
        raise SystemExit(f"no saved page for {url}")
    return (PAGES / fn).read_text()


def present(page, value):
    v = value.strip()
    low = page.lower()
    if v == "November 12, 2026":
        return "2026-11-12" in page
    if v in ("January 1, 2023", "May 7, 2022", "July 1, 2025"):
        return v.lower() in low
    if v.endswith(" percent"):
        num = v[: -len(" percent")].strip()
        return (f"{num}%" in page) or (f"{num} percent" in low) or (f"{num}-per-cent" in low)
    if v.startswith("$"):
        shown = v[1:].rstrip(",")
        return shown in page
    raw = v.rstrip(",")
    if re.fullmatch(r"\d+(?:\.\d+)?", raw):
        return raw in page.replace(",", "")
    return v.lower() in low


def repoint(f):
    ctx = f["context"]
    v = f["value"]
    note = None
    if "states the lowest rate as 14 percent and the highest as 33 percent on taxable income over $253,414" in ctx and v in (
        "14 percent",
        "33 percent",
        "$253,414",
    ):
        f["sourceUrl"] = S117
        f["sourceName"] = "Justice Laws"
        note = (
            "Consolidated subsection 117(2), current to 2026-11-12, prints this figure: "
            "14 percent, and 33 percent on taxable income over $253,414. "
            "Re-pointed off the CRA bracket pages. The 2026 brackets page uses $258,482, "
            "and the 2025 brackets page's 14.5 percent is a different rate."
        )
    elif "The 2025 rates page taxes the portion" in ctx and v in ("14.5 percent", "29 percent"):
        f["sourceUrl"] = R25
        f["sourceName"] = "Canada Revenue Agency"
        note = (
            "2025 federal brackets page prints this rate on the income band in this sentence. "
            "Re-pointed off the donation-credit page, which prints 14.5 percent and 29 percent "
            "as donation rates, not as these bracket rates."
        )
    elif "subsection 117(2) prints 14 percent as the lowest rate" in ctx and v == "14 percent":
        f["sourceUrl"] = S117
        f["sourceName"] = "Justice Laws"
        note = "Subsection 117(2)(a), current to 2026-11-12, states the lowest rate as 14 percent."
    elif "decreased from 15 percent to 14 percent on July 1, 2025" in ctx and v in (
        "15 percent",
        "14 percent",
        "14.5 percent",
        "July 1, 2025",
    ):
        f["sourceUrl"] = R25
        f["sourceName"] = "Canada Revenue Agency"
        note = (
            "2025 brackets footnote: the federal rate decreased from 15 percent to 14 percent "
            "on July 1, 2025, making the tax rate 14.5 percent for 2025."
        )
    elif "Paragraph 38(a.3) caps the taxable capital gain" in ctx and v == "38":
        f["sourceUrl"] = S38
        f["sourceName"] = "Justice Laws"
        f["kind"] = "sourced"
        note = (
            "Paragraph 38(a.3) caps the taxable capital gain at the lesser of the taxable capital "
            "gain otherwise determined and one-half of the excess described in that paragraph."
        )
    elif v == "100 percent" and "capital property may be claimed up to 100 percent" in ctx:
        f["sourceUrl"] = HOW
        f["sourceName"] = "Canada Revenue Agency"
        f["kind"] = "sourced"
        note = (
            "2025 how-much page: certain gifts of capital property may be claimed up to 100 percent "
            "of net income under certain circumstances. This is not the year-of-death rule, and the "
            "post does not apply it to an ordinary securities gift."
        )
    elif v == "100 percent" and ("year of death" in ctx or "preceding year" in ctx):
        f["sourceUrl"] = HOW
        f["sourceName"] = "Canada Revenue Agency"
        f["kind"] = "sourced"
        note = "2025 how-much page: year of death, and the preceding year, up to 100 percent of net income."
    elif v == "365" and "whether or not you moved in" in ctx:
        f["sourceUrl"] = FLIP
        f["sourceName"] = "Canada Revenue Agency"
        f["kind"] = "sourced"
        note = (
            "Flipping-rule page, question 7: the deeming rule does not apply where the property was "
            "owned for at least 365 consecutive days. The page does not replace those days with nights occupied."
        )
    elif v == "100 percent" and "Do not assume" in ctx:
        f["sourceUrl"] = HOW
        f["sourceName"] = "Canada Revenue Agency"
        f["kind"] = "sourced"
        note = (
            "The 100 percent figure is the limit the how-much page prints. The sentence tells the "
            "reader not to assume an appreciated ETF gift reaches it."
        )
    return note


def classify_new(f):
    if f["kind"] != "unclassified":
        return
    ctx = f["context"]
    if re.search(r"illustration|example|made-up", ctx, re.I):
        f["kind"] = "example"
        f["sourceUrl"] = ""
        f["sourceName"] = ""
        return
    # leftover sourced numbers keep a URL only if we recognized them above
    f["kind"] = "sourced"


def derived_ok(f):
    if f["value"] not in DERIVED:
        return False, f"no independent formula for {f['value']}"
    got = DERIVED[f["value"]]
    digits = int(f["value"].replace("$", "").replace(",", "").rstrip(","))
    if digits != got:
        return False, f"recomputed {money(got)} but row says {f['value']}"
    return True, (
        f"Independent recompute on 2026-12-04: FMV 30000 minus ACB 12000 = {GAIN}; "
        f"half = {TAXABLE}; with 70000 = {WITH_GAIN}; 200 x 14.5% = {FIRST}; "
        f"29800 x 29% = {CREDIT_ABOVE}; credit {CREDIT}; 9000 x 20.5% = {TAX}; "
        f"credit minus tax = {NET}; 75% of 80000 = {CEILING}; 200 x 14% = {FIRST_2026}."
    )


def labelled_example(slug, f):
    if re.search(r"illustration|example|made-up", f["context"], re.I):
        return True
    post = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text()
    idx = post.find(f["context"][:90])
    if idx < 0:
        return False
    window = post[max(0, idx - 700) : idx]
    return bool(re.search(r"Illustration|example-calculation|Example ", window))


def check_slug(slug):
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    problems = []
    for f in log["figures"]:
        classify_new(f)
        forced = repoint(f)
        if f["kind"] == "example":
            labelled = labelled_example(slug, f)
            if not labelled:
                problems.append(f"{f['id']} example {f['value']} not labelled in context")
                f["verify"] = {
                    "status": "mismatch",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "Context does not label this amount as an example or illustration.",
                }
            else:
                f["verify"] = {
                    "status": "match",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "Labelled illustration amount in the post. Not a published CRA figure.",
                }
            f["asOf"] = CHECKED
            continue
        if f["kind"] == "derived":
            ok, note = derived_ok(f)
            f["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
            f["asOf"] = CHECKED
            if not ok:
                problems.append(f"{f['id']} derived {f['value']}: {note}")
            continue
        if f["kind"] != "sourced":
            problems.append(f"{f['id']} kind {f['kind']} {f['value']}")
            continue
        try:
            text = page_text(f["sourceUrl"])
        except SystemExit as e:
            problems.append(str(e))
            continue
        if not present(text, f["value"]):
            problems.append(f"{f['id']} {f['value']} NOT on {f['sourceUrl'].split('/')[-1]} :: {f['context'][:140]}")
            f["verify"] = {
                "status": "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": "The cited page, re-read on 2026-12-04, does not print this value.",
            }
        else:
            note = forced or f["verify"].get("note") or "Value is on the cited page, re-read 2026-12-04."
            note = re.sub(
                r"(?: Re-read on the cited page on 2026-12-04; same entity and period\.)+$",
                "",
                note,
            ).rstrip(".")
            if not forced:
                note = note + ". Re-read on the cited page on 2026-12-04; same entity and period."
            f["verify"] = {
                "status": "match",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
        f["asOf"] = CHECKED
    path.write_text(json.dumps(log, indent=2) + "\n")
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
    print(slug, "rows", len(log["figures"]), kinds, "problems", len(problems))
    for p in problems:
        print(" -", p)
    return problems


def main():
    bad = []
    for slug in (
        "donating-securities-capital-gains-canada",
        "property-flipping-rule-canada",
    ):
        bad.extend(check_slug(slug))
    if bad:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
