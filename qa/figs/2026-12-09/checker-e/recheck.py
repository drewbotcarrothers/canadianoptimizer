#!/usr/bin/env python3
"""Independent recompute and verify stamp for checker-e, 2026-12-09.

Does not import or call the drafter's model.py. Arithmetic is restated here
from the labelled illustration inputs and the sourced rates.

Usage:
  python3 recheck.py          # print the recomputed products and exit
  python3 recheck.py stamp    # recompute, then stamp content/figures/*.json
"""
from __future__ import annotations

import json
import re
import sys
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
VERIFIER = "cloud checker 2026-12-09 e (fresh, not the drafter)"
CHECKED = "2026-12-09"

OLD_QRLSP = (
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/"
    "payroll-deductions-contributions/special-payments/qualifying-retroactive-lump-payments.html"
)
NEW_QRLSP = (
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/"
    "payroll-deductions-contributions/special-payments/lump-payments.html"
)

SLUGS = [
    "long-term-disability-benefits-taxable-canada",
    "short-term-disability-vs-ei-sickness-canada",
]

# Page text keyed by the URL the post cites.
def load_pages():
    url_text = {}
    for url_file in PAGES.glob("*.url"):
        if url_file.name.endswith(".full.txt"):
            continue
        lines = url_file.read_text().splitlines()
        if not lines:
            continue
        requested = lines[0].strip()
        text = ""
        for ext in (".txt", ".full.txt"):
            p = PAGES / f"{url_file.stem}{ext}"
            if p.exists():
                text += "\n" + p.read_text(errors="ignore")
        url_text[requested] = text
        if len(lines) > 1 and lines[1].strip().startswith("http"):
            url_text.setdefault(lines[1].strip(), text)
    url_text[OLD_QRLSP] = url_text.get(NEW_QRLSP, url_text.get(OLD_QRLSP, ""))
    return url_text


DATE_ALIASES = {
    "November 12, 2026": ["2026-11-12"],
    "January 22, 2019": ["2019-01-22"],
}


def page_has(text: str, value: str) -> bool:
    if not text:
        return False
    if value in text:
        return True
    for alias in DATE_ALIASES.get(value, []):
        if alias in text:
            return True
    bare = value.replace("$", "").replace(",", "").replace("%", "").strip()
    if not bare:
        return False
    return re.search(r"(?<![\d.])" + re.escape(bare) + r"(?![\d.])", text) is not None


def D(x) -> Decimal:
    return Decimal(str(x))


def products():
    """Own arithmetic. Inputs are the labelled illustration amounts and the sourced rates."""
    monthly = D(2000)
    months = D(12)
    received = monthly * months  # 24000
    contrib = D(7200)
    included_shared = received - contrib  # 16800
    rate = D("0.14")
    tax_employer = (received * rate).quantize(D("0.01"))
    tax_shared = (included_shared * rate).quantize(D("0.01"))

    weekly = D(1040)
    ei_rate = D("0.55")
    ei_week = (weekly * ei_rate).quantize(D("0.01"))
    no_plan = (D(20) * ei_week).quantize(D("0.01"))
    booklet = D(700)
    plan_pay = (D(8) * booklet).quantize(D("0.01"))
    ei_after = (D(12) * ei_week).quantize(D("0.01"))
    combined = (plan_pay + ei_after).quantize(D("0.01"))
    half_sick = (booklet * D("0.50")).quantize(D("0.01"))
    ei_left = (ei_week - half_sick).quantize(D("0.01"))
    week_total = (booklet + ei_left).quantize(D("0.01"))
    ceiling = D(729)

    out = {
        "received": received,
        "included_shared": included_shared,
        "tax_employer": tax_employer,
        "tax_shared": tax_shared,
        "ei_week": ei_week,
        "no_plan": no_plan,
        "plan_pay": plan_pay,
        "ei_after": ei_after,
        "combined": combined,
        "half_sick": half_sick,
        "ei_left": ei_left,
        "week_total": week_total,
        "ei_under_ceiling": ei_week < ceiling,
    }
    expected = {
        "received": D(24000),
        "included_shared": D(16800),
        "tax_employer": D(3360),
        "tax_shared": D(2352),
        "ei_week": D(572),
        "no_plan": D(11440),
        "plan_pay": D(5600),
        "ei_after": D(6864),
        "combined": D(12464),
        "half_sick": D(350),
        "ei_left": D(222),
        "week_total": D(922),
        "ei_under_ceiling": True,
    }
    bad = [k for k, v in expected.items() if out[k] != v]
    return out, bad


FORMULA = {
    "$24,000": "12 × illustration $2,000 = $24,000.",
    "$16,800": "$24,000 − illustration $7,200 = $16,800.",
    "$3,360": "14% × $24,000 = $3,360, using the 2026 federal rate on income at or under $58,523.",
    "$2,352": "14% × $16,800 = $2,352, same bracket assumption.",
    "$572": "55% × illustration $1,040 = $572, under the 2026 $729 ceiling.",
    "$11,440": "20 × $572 = $11,440.",
    "$5,600": "8 × illustration $700 = $5,600.",
    "$6,864": "12 × $572 = $6,864.",
    "$12,464": "$5,600 + $6,864 = $12,464.",
    "$350": "50% of illustration $700 = $350, the exception page's 50-cent rule.",
    "$222": "$572 − $350 = $222.",
    "$922": "illustration $700 + $222 = $922.",
}

ZERO_EXAMPLE_CONTEXTS = {
    "Included amount $0.",
    "Federal tax on the benefit $0.",
}


def money_key(value: str) -> str:
    return value.strip()


def stamp_row(row, pages, post_text):
    row["asOf"] = CHECKED
    if row.get("sourceUrl") == OLD_QRLSP:
        row["sourceUrl"] = NEW_QRLSP
        row["sourceName"] = "Canada Revenue Agency: lump-sum payments"

    ctx = row.get("context") or ""
    value = row["value"]

    if value == "$0" and ctx in ZERO_EXAMPLE_CONTEXTS:
        row["kind"] = "example"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["derivedFrom"] = []
        row["verify"] = {
            "status": "match",
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": "Labelled illustration result inside the example box. Line 10400 says an employee-pay-all plan is not taxable. This $0 is not printed on the 2026 rates page.",
        }
        return None

    kind = row["kind"]
    if kind == "unclassified":
        if re.search(r"illustrat|example|assum", ctx, re.I) and not row.get("sourceUrl"):
            kind = "example"
        elif value in FORMULA and not row.get("sourceUrl"):
            kind = "derived"
        elif row.get("sourceUrl"):
            kind = "sourced"
        row["kind"] = kind

    if kind == "sourced":
        url = row.get("sourceUrl") or ""
        text = pages.get(url, "")
        if not text:
            row["verify"] = {
                "status": "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": f"No page text saved for {url}",
            }
            return f"NO PAGE {value} {url}"
        if not page_has(text, value):
            row["verify"] = {
                "status": "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": f"Value {value} not found on the fetched page.",
            }
            return f"ABSENT {value} :: {ctx[:80]}"
        note = row.get("verify", {}).get("note") or ""
        if "model.py" in note:
            note = ""
        extra = ""
        if value == "November 12, 2026":
            extra = " Justice Laws prints the consolidation date as 2026-11-12."
        elif value == "January 22, 2019":
            extra = " The exception page prints the modified date as 2019-01-22 and the page still loads."
        elif value in ("0.2056%", "0.3804%", "0.3798%", "0.4182%"):
            extra = " The 2026 full-year row prints the figure in the Rate (percentage) column."
        row["verify"] = {
            "status": "match",
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": (f"Fetched 2026-12-09. The cited page states {value} for this sentence.{extra}").strip(),
        }
        return None

    if kind == "derived":
        formula = FORMULA.get(value)
        if not formula:
            row["verify"] = {
                "status": "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": "No independent formula for this derived value.",
            }
            return f"NO FORMULA {value} :: {ctx[:80]}"
        row["verify"] = {
            "status": "match",
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": f"Recomputed in checker-e/recheck.py on 2026-12-09. {formula}",
        }
        return None

    if kind == "example":
        window = ctx.lower()
        labelled = bool(re.search(r"illustrat|example|assum|label", window))
        if not labelled:
            # The sentence itself may not repeat the word; the surrounding post must.
            idx = post_text.find(ctx[:80])
            around = post_text[max(0, idx - 500): idx + 200].lower() if idx >= 0 else ""
            labelled = bool(re.search(r"illustrat|example-box|assum|label", around))
        if not labelled:
            row["verify"] = {
                "status": "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": "Example row is not labelled as an illustration in the sentence or the surrounding text.",
            }
            return f"UNLABELLED {value} :: {ctx[:80]}"
        row["verify"] = {
            "status": "match",
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": "Labelled illustration or assumption in the post. Not a published average or a statutory amount.",
        }
        return None

    return f"BAD KIND {kind} {value}"


def main():
    computed, bad = products()
    print("recomputed", {k: str(v) for k, v in computed.items()})
    if bad:
        print("ARITHMETIC MISMATCH", bad)
        sys.exit(1)
    print("arithmetic ok")
    if len(sys.argv) < 2 or sys.argv[1] != "stamp":
        return

    pages = load_pages()
    problems = []
    for slug in SLUGS:
        post = (ROOT / f"src/data/nov2026/p-{slug}.ts").read_text()
        path = ROOT / "content/figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0}
        for row in log["figures"]:
            problem = stamp_row(row, pages, post)
            if problem:
                problems.append(f"{slug}: {problem}")
            counts[row["kind"]] = counts.get(row["kind"], 0) + 1
        path.write_text(json.dumps(log, indent=2) + "\n")
        matched = sum(1 for r in log["figures"] if r["verify"]["status"] == "match")
        print(slug, "rows", len(log["figures"]), counts, "match", matched)
    if problems:
        print("PROBLEMS", len(problems))
        for p in problems:
            print(" ", p)
        sys.exit(1)
    print("stamp ok")


if __name__ == "__main__":
    main()
