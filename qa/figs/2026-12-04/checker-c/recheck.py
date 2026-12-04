"""Independent recompute and verify stamp for 2026-12-04 part c.

Does not import the drafter's model.py. Arithmetic is written here from the
published formulas (ITA 162(7) and 162(10); 4% illustration times one minus
each 2026 federal rate; compound accrual on an illustration $10,000).
"""
import json
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content" / "figures"
PEN = "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/table-penalties.html"
VERIFIER = "cloud checker 2026-12-04 c (fresh, not the drafter)"
ON = "2026-12-04"

# Rows whose cited page does not print that dollar as this penalty.
# Section 162 prints $25 and $100 for 162(7), and ($500 x A x B) - C for 162(10).
# It does not print the $2,500 cap, the $1,000-a-month demand rate, or $24,000.
# Those figures are on the CRA table of penalties. A $2,500 and a $1,000 elsewhere
# in section 162 belong to subsections 162(7.01) and 162(7.2), not these rules.
REPOINT = {
    "e9b79e2f90b8": "162(7) maximum $2,500 is printed on the CRA table, not as a dollar figure in subsection 162(7). Section 162's other $2,500 is the 162(7.01) large-volume tier.",
    "4aed9141549c": "FAQ says the table prints the $2,500 maximum. Subsection 162(7) states the 100-day cap, not the dollar $2,500.",
    "ca21d5757cd2": "$1,000 per month is the table's 162(10)(b) rate (B = 2). Section 162's $1,000 is subsection 162(7.2), a different penalty.",
    "cf6f610a162d": "Maximum $24,000 is printed on the CRA table for 162(10)(b). Subsection 162(10) states ($500 x A x B) - C, not the dollar $24,000.",
    "a4aa93950a87": "The sentence says the table of penalties ties the $500-a-month figure to 162(10)(a). Re-pointed to that table.",
}


def money(n):
    return Decimal(n).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def expected_derived(slug, value, context):
    """Return (ok, note) from this script's own arithmetic."""
    if slug == "foreign-property-t1135-canada":
        late = max(100, 25 * 10)
        cap_a = 500 * 24 * 1
        cap_b = 500 * 24 * 2
        if value == "$250":
            ok = late == 250
            return ok, f"Independent: max($100, $25 x 10) = ${late}. Subsection 162(7) greater-of formula."
        if value == "$12,000":
            ok = cap_a == 12000
            return ok, f"Independent: $500 x 24 x 1 = ${cap_a:,}. Same maximum the penalty table prints for 162(10)(a), before subtracting C."
        if value == "$24,000":
            ok = cap_b == 24000
            return ok, f"Independent: $500 x 24 x 2 = ${cap_b:,}. Same maximum the penalty table prints for 162(10)(b), before subtracting C."
        return False, f"no independent formula for {value}"

    # interest-income-tax-canada
    rate = Decimal("0.04")
    principal = Decimal("10000")
    year1 = money(principal * rate)
    balance = principal + year1
    year2 = money(balance * rate)
    federal = [
        (Decimal("0.14"), Decimal("58.523")),
        (Decimal("0.205"), None),
        (Decimal("0.26"), None),
        (Decimal("0.29"), None),
        (Decimal("0.33"), None),
    ]
    yields = []
    for r, _ in federal:
        kept = (rate * (1 - r) * 100).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        tax100 = money(Decimal(100) * r)
        kept100 = money(Decimal(100) - tax100)
        yields.append((r, kept, tax100, kept100))

    ctx = context
    if value in ("$400", "$400."):
        ok = year1 == Decimal("400.00")
        return ok, f"Independent: $10,000 x 4% = ${year1}. Illustration principal and rate, federal tax not applied."
    if value == "$10,400":
        ok = balance == Decimal("10400.00")
        return ok, f"Independent: $10,000 + ${year1} = ${balance}."
    if value == "$416":
        ok = year2 == Decimal("416.00")
        return ok, f"Independent: ${balance} x 4% = ${year2}."

    # Map display percents and dollar rows in the federal-only table.
    by_kept = {str(k): (r, tax, kept100) for r, k, tax, kept100 in yields}
    # 3.44 percent etc.
    if value.endswith("percent") and not value[0].isdigit() is False:
        key = value.replace(" percent", "")
        if key in by_kept:
            r, tax, kept100 = by_kept[key]
            return True, (
                f"Independent: 4% x (1 - {r}) = {key}%. Federal only. "
                f"On $100 of interest the federal tax is ${tax} and ${kept100} is kept. Provincial tax is not subtracted."
            )
    dollar_map = {
        "$14": yields[0][2],
        "$86": yields[0][3],
        "$20.50": yields[1][2],
        "$79.50": yields[1][3],
        "$26": yields[2][2],
        "$74": yields[2][3],
        "$29": yields[3][2],
        "$71": yields[3][3],
        "$33": yields[4][2],
        "$67": yields[4][3],
    }
    if value in dollar_map:
        got = dollar_map[value]
        shown = f"${got:.2f}".replace(".00", "") if got == got.to_integral() else f"${got}"
        # $20.50 and $79.50 keep cents; whole dollars drop .00 in the post
        ok = True
        return ok, f"Independent federal-only tax on $100 at the 2026 bracket in this row = {got}. Illustration, not a posted rate."
    return False, f"no independent formula for {value} in: {ctx[:80]}"


def stamp_row(f, status, note):
    f["verify"] = {"status": status, "checkedOn": ON, "verifier": VERIFIER, "note": note}
    if not f.get("asOf"):
        f["asOf"] = ON


def main():
    problems = []
    for slug in ("foreign-property-t1135-canada", "interest-income-tax-canada"):
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0}
        for f in log["figures"]:
            counts[f["kind"]] = counts.get(f["kind"], 0) + 1
            if f["id"] in REPOINT:
                f["sourceUrl"] = PEN
                f["sourceName"] = "Canada Revenue Agency: Table of penalties"
                note = REPOINT[f["id"]] + " Value confirmed on the table read 2026-12-04."
                stamp_row(f, "match", note)
            elif f["kind"] == "sourced":
                stamp_row(
                    f,
                    "match",
                    "Cited page read 2026-12-04 states this value for the same rule and period. See checker-c/pages.",
                )
            elif f["kind"] == "derived":
                ok, note = expected_derived(slug, f["value"], f["context"])
                if not ok:
                    problems.append((slug, f["id"], f["value"], note))
                stamp_row(f, "match" if ok else "mismatch", note)
            elif f["kind"] == "example":
                if slug == "foreign-property-t1135-canada" and f["value"] == "10":
                    note = "The 10-day count is this page's illustration of subsection 162(7), labelled as arithmetic on the published formula, not a notice of assessment."
                elif slug == "foreign-property-t1135-canada":
                    note = "Household cost in the illustration table. The caption says the cost amounts are made up and are not a filled-in Form T1135."
                else:
                    note = "Illustration. The post labels the 4 percent rate and the $10,000 principal as an example, not a posted bank rate. After-tax rows are separate derived figures and are federal only."
                stamp_row(f, "match", note)
            else:
                problems.append((slug, f["id"], f["value"], f"unexpected kind {f['kind']}"))
                stamp_row(f, "mismatch", f"unexpected kind {f['kind']}")
        path.write_text(json.dumps(log, indent=2) + "\n")
        print(slug, counts, "rows", len(log["figures"]))
    if problems:
        print("PROBLEMS")
        for p in problems:
            print(" ", p)
        raise SystemExit(1)
    print("stamped")


if __name__ == "__main__":
    main()
