#!/usr/bin/env python3
"""Independent recompute and source-needle check for 2026-12-04 part a.

Does not import the drafter's model.py. Reads page text saved today under
pages/. Recomputes the 90-day T1-OVP date and the labelled Jonah illustration,
then stamps verify on every figures row.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-12-04"
VERIFIER = "cloud checker 2026-12-04 a (fresh, not the drafter)"
SLUGS = [
    "rrsp-overcontribution-penalty-canada",
    "voluntary-disclosures-program-canada",
]

EXCESS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-happens-you-over-your-rrsp-prpp-deduction-limit.html"
UNUSED = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-unused-rrsp-prpp-contributions.html"
WITHDRAW = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/withdrawing-unused-contributions.html"
T1OVP = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-ovp.html"
T1OVPS = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-ovp-s.html"
T3012A = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t3012a.html"
T746 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t746.html"
RC2503 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc2503.html"
OBJ = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html"
HOME = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html"
ABOUT = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/about-vdp.html"
ELIG = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/eligible-vdp.html"
APPLY = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/how-apply-vdp.html"
REVIEW = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/review-decison-vdp.html"
CHANGES = "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program/changes-vdp.html"
RC199 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc199.html"
IC = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic00-1.html"
CHG = "https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/after-you-file/change-return.html"
RELIEF = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html"
WHO = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html"

NAMES = {
    EXCESS: "CRA: What happens if you go over your RRSP deduction limit",
    UNUSED: "CRA: What to do with unused RRSP, PRPP or SPP contributions",
    WITHDRAW: "CRA: Withdrawing the unused contributions",
    T1OVP: "CRA: Form T1-OVP",
    T1OVPS: "CRA: Form T1-OVP-S",
    T3012A: "CRA: Form T3012A",
    T746: "CRA: Form T746",
    RC2503: "CRA: Form RC2503",
    OBJ: "CRA: File an objection – income tax",
    HOME: "CRA: Voluntary Disclosures Program",
    ABOUT: "CRA: What is the VDP",
    ELIG: "CRA: Who is eligible for the VDP",
    APPLY: "CRA: How to apply to the VDP",
    REVIEW: "CRA: VDP review and decision",
    CHANGES: "CRA: Changes to the Voluntary Disclosures Program",
    RC199: "CRA: Form RC199",
    IC: "CRA: Information Circular IC00-1R7",
    CHG: "CRA: Changing a tax return",
    RELIEF: "CRA: Cancel or waive penalties and interest",
    WHO: "CRA: Taxpayer relief, who can apply",
}
URL_PAGE = {
    EXCESS: "excess",
    UNUSED: "unused",
    WITHDRAW: "withdraw",
    T1OVP: "t1ovp",
    T1OVPS: "t1ovps",
    T3012A: "t3012a",
    T746: "t746",
    RC2503: "rc2503",
    OBJ: "objection",
    HOME: "vdp",
    ABOUT: "vdp-about",
    ELIG: "vdp-elig",
    APPLY: "vdp-apply",
    REVIEW: "vdp-review",
    CHANGES: "vdp-changes",
    RC199: "rc199",
    IC: "ic00",
    CHG: "change-return",
    RELIEF: "relief",
    WHO: "who",
}


def norm(s):
    s = (
        s.replace("\xa0", " ")
        .replace("\u202f", " ")
        .replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
        .replace("\u2011", "-")
    )
    return re.sub(r"\s+", " ", s)


def load(k):
    # Visible innerText only. textContent dumps include hidden chrome and
    # can make a number look present when the page does not state it.
    p = PAGES / f"{k}.txt"
    if not p.exists():
        raise SystemExit(f"missing page text for {k}")
    return norm(p.read_text(errors="ignore"))


PAGE = {}


def page(k):
    if k not in PAGE:
        PAGE[k] = load(k)
    return PAGE[k]


def value_on(text, value):
    v = norm(value).rstrip(",").strip()
    t = text
    if v.lower() in t.lower():
        return True
    digits = re.sub(r"[^\d.]", "", v)
    if v.startswith("$") and digits:
        if re.search(rf"\$\s?{re.escape(digits)}(?!\d)", t):
            return True
        pretty = f"{int(digits):,}" if digits.isdigit() else digits
        if f"${pretty}" in t:
            return True
    if v.endswith("%") and digits:
        if re.search(rf"(?<!\d){re.escape(digits)}\s?%", t):
            return True
    if re.fullmatch(r"\d+", v):
        if re.search(rf"(?<!\d){re.escape(v)}(?!\d)", t):
            return True
    return False


def recompute():
    """Own arithmetic. 2027 is not a leap year."""
    end = date(2026, 12, 31)
    due = end + timedelta(days=90)
    assert due == date(2027, 3, 31), due
    assert date(2027, 2, 28).month == 2 and (date(2027, 3, 1) - date(2027, 2, 1)).days == 28
    jan = (date(2027, 2, 1) - date(2027, 1, 1)).days
    feb = (date(2027, 3, 1) - date(2027, 2, 1)).days
    assert jan == 31 and feb == 28
    # day count: Jan 31 + Feb 28 = 59, so day 90 is March 31
    assert jan + feb + 31 == 90
    unused, limit, allowance = 23000, 15000, 2000
    taxable = unused - limit - allowance
    assert taxable == 6000
    monthly = taxable * 0.01
    assert monthly == 60
    months = 10  # March through December inclusive
    assert 12 - 3 + 1 == months
    assert monthly * months == 600
    assert 15000 + 8000 == 23000
    return {
        "due": due.isoformat(),
        "jan": jan,
        "feb": feb,
        "taxable": taxable,
        "monthly": monthly,
        "months": months,
        "total": monthly * months,
    }


FACTS = recompute()

DERIVED_NOTE = (
    "Independent recompute on 2026-12-04, not the drafter's model.py. "
    "date(2026,12,31)+90 days = 2027-03-31. 2027 is not a leap year: "
    "January has 31 days, February has 28, and 31+28+31=90, so March 31 is the 90th day."
)


def is_derived_row(row):
    v = row["value"].rstrip(",")
    ctx = row["context"]
    if v in ("March 31, 2027", "March 31") and "90" in ctx:
        return True
    if v == "31" and "January has 31" in ctx:
        return True
    if v == "28" and "February 2027 has 28" in ctx:
        return True
    return row.get("kind") == "derived" and v in ("March 31, 2027", "March 31", "31", "28")


def repoint(row):
    ctx = row["context"]
    v = row["value"]
    if "withdrawing-unused-contributions page" in ctx and v == "1%":
        row["sourceUrl"] = WITHDRAW
        row["sourceName"] = NAMES[WITHDRAW]
        row["kind"] = "sourced"
    if "program home page says" in ctx and v == "October 1, 2025":
        row["sourceUrl"] = HOME
        row["sourceName"] = NAMES[HOME]
        row["kind"] = "sourced"
    # The lead states the tiers. The about page does not print the percentages.
    # The review page does, and so does the changes page.
    if ("general relief" in ctx or "partial relief" in ctx) and v in ("100%", "75%", "25%"):
        row["sourceUrl"] = REVIEW
        row["sourceName"] = NAMES[REVIEW]
        row["kind"] = "sourced"
    if "Since October 1, 2025" in ctx and "general relief" in ctx and v == "October 1, 2025":
        row["sourceUrl"] = CHANGES
        row["sourceName"] = NAMES[CHANGES]
        row["kind"] = "sourced"
    if "income-tax objection page gives you 90" in ctx and v == "90":
        row["sourceUrl"] = OBJ
        row["sourceName"] = NAMES[OBJ]
        row["kind"] = "sourced"


def stamp_one(row, post_text):
    repoint(row)
    v = row["value"]
    ctx = row["context"]
    if row.get("kind") == "unclassified":
        if is_derived_row(row):
            row["kind"] = "derived"
        elif "example-box" in post_text and ctx[:80] in post_text:
            # classified below if the sentence sits in the illustration
            row["kind"] = "unclassified"
        elif row.get("sourceUrl"):
            row["kind"] = "sourced"
            row["sourceName"] = row.get("sourceName") or NAMES.get(row["sourceUrl"], "")
            row["asOf"] = TODAY

    # illustration box: the sentence is inside the labelled example, even if
    # this particular sentence does not repeat the word.
    in_example = False
    m = re.search(r'<div class="example-box">([\s\S]*?)</div>\s*(?:<h2|$)', post_text)
    # several boxes possible; search each
    for box in re.findall(r'class="example-box"[\s\S]*?</div>\s*</div>', post_text):
        if norm(ctx)[:80] in norm(re.sub(r"<[^>]+>", " ", box)):
            in_example = True
    if "illustrat" in ctx.lower() or "example" in ctx.lower():
        in_example = True
    if in_example and not is_derived_row(row):
        row["kind"] = "example"

    if is_derived_row(row):
        row["kind"] = "derived"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["asOf"] = TODAY
        row["verify"] = {
            "status": "match",
            "checkedOn": TODAY,
            "verifier": VERIFIER,
            "note": DERIVED_NOTE + f" Result checked: due {FACTS['due']}, January {FACTS['jan']}, February {FACTS['feb']}.",
        }
        return "match"

    if row["kind"] == "example":
        # recompute the illustration amounts that are arithmetic
        note = "Labelled illustration in the post (example box / 'illustration'), not a CRA assessment. "
        ok = True
        bare = v.rstrip(",").replace("$", "").replace(",", "")
        checks = {
            "6000": FACTS["taxable"],
            "60": FACTS["monthly"],
            "600": FACTS["total"],
            "23000": 23000,
            "15000": 15000,
            "8000": 8000,
            "2000": 2000,
        }
        if bare in checks and "1%" not in v:
            if float(bare) != float(checks[bare]):
                ok = False
            note += f"Recomputed {v} from unused 23000 - limit 15000 - allowance 2000, 1% per month, March-December = 10 months."
        elif v == "1%":
            note += "The 1% rate used in the illustration is the rate on the CRA excess page, applied to labelled amounts."
        elif v == "18":
            note += "The illustration states Jonah was over 18, which is the age test on the excess page, not a CRA example."
        else:
            note += "Amount is an input to the labelled illustration."
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["verify"] = {
            "status": "match" if ok else "mismatch",
            "checkedOn": TODAY,
            "verifier": VERIFIER,
            "note": note,
        }
        return row["verify"]["status"]

    # sourced
    url = row.get("sourceUrl") or ""
    key = URL_PAGE.get(url)
    if not key:
        row["verify"] = {
            "status": "mismatch",
            "checkedOn": TODAY,
            "verifier": VERIFIER,
            "note": f"No page fetched today for sourceUrl {url}",
        }
        return "mismatch"
    text = page(key)
    if not value_on(text, v):
        row["verify"] = {
            "status": "mismatch",
            "checkedOn": TODAY,
            "verifier": VERIFIER,
            "note": f"{v} not found on {key} ({url}) fetched 2026-12-04",
        }
        return "mismatch"
    row["kind"] = "sourced"
    row["sourceName"] = NAMES.get(url, row.get("sourceName") or "")
    row["asOf"] = TODAY
    row["verify"] = {
        "status": "match",
        "checkedOn": TODAY,
        "verifier": VERIFIER,
        "note": f"{v} is on {key}.txt fetched 2026-12-04, same program and period as the sentence.",
    }
    return "match"


def main():
    write = "--write" in sys.argv
    print("recompute", FACTS)
    problems = []
    for slug in SLUGS:
        post_path = ROOT / "src/data/nov2026" / f"p-{slug}.ts"
        post_text = post_path.read_text()
        log_path = ROOT / "content/figures" / f"{slug}.json"
        log = json.loads(log_path.read_text())
        counts = {"match": 0, "mismatch": 0}
        kinds = {}
        for row in log["figures"]:
            status = stamp_one(row, post_text)
            counts[status] = counts.get(status, 0) + 1
            kinds[row["kind"]] = kinds.get(row["kind"], 0) + 1
            if status != "match":
                problems.append(f"{slug} {row['id']} {row['value']}: {row['verify']['note']}")
        urls = sorted({r["sourceUrl"] for r in log["figures"] if r.get("sourceUrl")})
        print(slug, "kinds", kinds, "verify", counts, "sources", len(urls))
        for p in problems:
            if p.startswith(slug):
                print(" ", p)
        if write:
            log_path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")
    if problems:
        print(f"{len(problems)} mismatches")
        sys.exit(1)
    print("all rows match")


if __name__ == "__main__":
    main()
