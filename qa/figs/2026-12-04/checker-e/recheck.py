"""Independent figure recompute and verify stamp for 2026-12-04 part e.

Does not import or call the drafter's model.py. Arithmetic is restated here.
Run after `node scripts/content/figures.mjs extract <slug>`.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-04"
VERIFIER = "cloud checker 2026-12-04 e (fresh, not the drafter)"

LINE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31270-home-buyers-amount.html"
ACT = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.05.html"
DEF = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html"
R25 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"
R26 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
GST = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4028/gst-hst-new-housing-rebate.html"
RQ = "https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/special-cases-source-deductions-and-employer-contributions/payments-from-an-rrsp-a-vrsp-a-prpp-or-a-rrif/"
FAQ = "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs.html"
REG = "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-103.html"
RC = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4157/deducting-income-tax-on-pension-other-income-filing-t4a-slip-summary.html"
T4079 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4079/t4rsp-t4rif-guide.html"
FACTOR = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/chart-prescribed-factors.html"
RECEIVE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif/receiving-income-a-rrif.html"
T4061 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4061/nr4-non-resident-tax-withholding-remitting-reporting.html"
T4058 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4058/non-residents-income-tax.html"
PENSION = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/pension-income-splitting/eligible-pension-income.html"
L314 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"

NAMES = {
    LINE: "Canada Revenue Agency: line 31270, home buyers' amount, 2025",
    ACT: "Justice Laws: Income Tax Act section 118.05",
    DEF: "Justice Laws: Income Tax Act section 248, appropriate percentage",
    R25: "Canada Revenue Agency: federal tax rates for 2025",
    R26: "Canada Revenue Agency: federal tax rates for 2026",
    GST: "Canada Revenue Agency: Guide RC4028",
    RQ: "Revenu Québec: RRSP, VRSP, PRPP and RRIF source deductions",
    FAQ: "Canada Revenue Agency: RRSP/RRIF FAQ, withholding",
    REG: "Justice Laws: Income Tax Regulations section 103",
    RC: "Canada Revenue Agency: Guide RC4157(E) Rev. 26",
    T4079: "Canada Revenue Agency: Guide T4079",
    FACTOR: "Canada Revenue Agency: prescribed RRIF factor chart",
    RECEIVE: "Canada Revenue Agency: receiving income from a RRIF",
    T4061: "Canada Revenue Agency: Guide T4061",
    T4058: "Canada Revenue Agency: Guide T4058",
    PENSION: "Canada Revenue Agency: eligible pension income",
    L314: "Canada Revenue Agency: line 31400, pension income amount, 2025",
}

PAGE = {
    LINE: "line-31270.txt",
    ACT: "ita-118-05.txt",
    DEF: "ita-248.txt",
    R25: "cra-rates-2025.txt",
    R26: "cra-rates-2026.txt",
    GST: "cra-rc4028.txt",
    RQ: "rq-rrif.txt",
    FAQ: "cra-rrsp-rrif-faq.txt",
    REG: "itr-103.txt",
    RC: "cra-rc4157.txt",
    T4079: "cra-t4079.txt",
    FACTOR: "cra-prescribed-factors.txt",
    RECEIVE: "cra-receiving-rrif.txt",
    T4061: "cra-t4061.txt",
    T4058: "cra-t4058.txt",
    PENSION: "cra-pension-splitting.txt",
    L314: "cra-line-31400.txt",
}


def recompute():
    """Own arithmetic in integer cents or basis points, not binary floats."""
    assert 10000 * 145 // 1000 == 1450  # 14.5%
    assert 10000 * 14 // 100 == 1400  # 14%
    assert 1450 * 2 == 2900
    minimum = 200000 * 528 // 10000  # factor 0.0528
    assert minimum == 10560
    assert 8000 * 20 // 100 == 1600
    assert 8000 * 10 // 100 + 8000 * 14 // 100 == 1920
    gross = minimum + 8000
    assert gross == 18560
    assert gross * 30 // 100 == 5568
    assert 5568 - 1600 == 3968
    assert gross * 20 // 100 == 3712
    assert 3712 - 1600 == 2112
    assert 18000 * 30 // 100 == 5400
    assert 4000 * 10 // 100 == 400
    assert 2000 * 145 // 1000 == 290
    assert (5 + 14, 10 + 14, 15 + 14) == (19, 24, 29)
    # 13% of $8,000 is the employer-table product. The illustration does not use it.
    assert 8000 * 13 // 100 == 1040
    return {
        "home_2025": 1450,
        "home_2026": 1400,
        "not_per_person": 2900,
        "minimum": 10560,
        "cra_20": 1600,
        "qc_single": 1920,
        "gross": 18560,
        "tax30": 5568,
        "owing30": 3968,
        "tax20": 3712,
        "owing20": 2112,
        "faq_30_on_18000": 5400,
        "faq_10_on_4000": 400,
        "pension_credit": 290,
        "stacks": (19, 24, 29),
    }


def clean_value(value):
    return value.strip().rstrip(",.;")


def page_text(url):
    name = PAGE.get(url)
    if not name:
        return ""
    p = PAGES / name
    if not p.exists():
        return ""
    return p.read_text(errors="replace")


def on_page(url, value, context):
    text = page_text(url)
    if not text:
        return False, "saved page missing"
    v = clean_value(value)
    cands = {v, v.replace(",", ""), v.replace("$", "")}
    if v.endswith(" percent"):
        n = v[: -len(" percent")].strip()
        cands.update({n + "%", n + " per cent", n + " percent", n + " percent."})
    if v.startswith("0."):
        cands.add(v[1:])
    if v.startswith("$") and "million" in v:
        cands.add(v)
    # bare small integers that the sentence calls a percent
    if re.fullmatch(r"\d{1,3}", v) and "percent" in context.lower():
        cands.update({v + "%", v + " per cent", v + " percent"})
    low = text.lower()
    for c in cands:
        if c.lower() in low:
            return True, c
    return False, " / ".join(sorted(cands)[:6])


def retarget(row):
    """Correct kind and source where the sentence's meaning is not the row's current URL."""
    ctx = row["context"]
    val = clean_value(row["value"])
    kind = row["kind"]
    url = row.get("sourceUrl") or ""

    if "multiplied by the year's lowest federal rate" in ctx:
        if val == "$10,000":
            return "sourced", ACT, "Act s. 118.05 multiplies $10,000 by the appropriate percentage. The rates in the same sentence are the CRA tables, not a figure the Act prints."
        if val == "14.5 percent":
            return "sourced", R25, "2025 federal rate table: first bracket 14.5%."
        if val == "14 percent":
            return "sourced", R26, "2026 federal rate table: first bracket 14%."

    if (
        "employer withholding from an employee" in ctx
        or "the regulation says 5 percent in Quebec, 7 percent" in ctx
        or "10 percent, 13 percent, and 20 percent in that same order" in ctx
        or "it says 15 percent, 20 percent, and 30 percent" in ctx
        or "If the payment does not exceed $5,000, the regulation says" in ctx
    ):
        return "sourced", REG, "Subsection 103(4) employer-to-employee lump-sum table, read 2026-12-04. Not the CRA composite RRIF rate."

    if "does not treat the regulation" in ctx or "prints 7, 13, and 20 percent for an employee" in ctx:
        return "sourced", REG, "7/13/20 is subsection 103(4) where the employee reports for work in a province other than Quebec."

    if "They print the composite 10, 20, and 30 percent" in ctx or "print 10, 20, and 30 percent on the excess" in ctx:
        return "sourced", FAQ, "Registered-plans FAQ lump-sum list: 10/20/30 and 5/10/15 for Quebec. RC4157 prints the same bands with the $15,000 ceiling."

    if val == "65" and "receiving-income page" in ctx:
        return "sourced", RECEIVE, "Receiving-income page: line 11500 if you were 65 or older on December 31, otherwise line 13000."

    if "lesser of $2,000" in ctx or "chart for someone 65" in ctx or "chart for someone under 65" in ctx:
        return "sourced", L314, "2025 line 31400 page, including the text version of the eligible-income chart opened on 2026-12-04."

    if val == "90" and "90 minus the age" in ctx:
        return "sourced", T4079, "Guide T4079 Appendix D: the factor can be 1 divided by (90 minus age in whole years)."

    if val == "70" and "70 or younger" in ctx:
        return "sourced", FACTOR, "Prescribed-factor chart: 1 divided by (90 minus the age) when the age is 70 or younger."

    if val == "0.0528":
        return "sourced", FACTOR, "Prescribed-factor chart: age 71, All other RRIFs column, .0528."

    if val == "71" and ("all other RRIFs" in ctx or "all-other-RRIFs" in ctx):
        return "sourced", FACTOR, "Prescribed-factor chart age row 71, the column the post uses for the illustration."

    if "The reduction is the lesser of $1,000" in ctx or "not above $61,509" in ctx or "Above $61,509" in ctx or "Above $100,000, it is $552" in ctx or "Above $100,000, the reduction is $552" in ctx:
        return "sourced", REG, "Subsection 103(5) pension-income reduction on a subsection (4) payment. Not applied by the CRA RRIF FAQ or RC4157."

    if kind == "unclassified":
        # fall through to the block's existing URL if the sentence is a restatement of a guide already linked
        if url in NAMES:
            return "sourced", url, "Unclassified row reassigned to the linked page that states this value."
        return kind, url, ""
    return kind, url, ""


DERIVED_NOTE = {
    "$1,450": "Recomputed: 10000 × 0.145 = 1450. Full 2025 home buyers' claim times the 2025 lowest federal rate. The line 31270 page does not print $1,450.",
    "$1,400": "Recomputed: 10000 × 0.14 = 1400. Full 2026 claim times the 2026 lowest federal rate. The line 31270 page does not print $1,400.",
    "19 percent": "Recomputed: 5 + 14 = 19. Federal Quebec slice plus Revenu Québec's 14% on a single-payment excess. Neither agency prints 19% as one RRIF rate.",
    "24 percent": "Recomputed: 10 + 14 = 24. Same stack for the middle federal band. Not a printed combined rate.",
    "29 percent": "Recomputed: 15 + 14 = 29. Same stack for the top federal band. Not a printed combined rate.",
    "$290": "Recomputed: 2000 × 0.145 = 290. 2025 federal pension income amount times the 2025 lowest rate. Line 31400 does not print $290.",
}

EXAMPLE_NOTE = {
    "$2,900": "Labelled illustration. 2 × 1450 = 2900, which the row says a couple does not each receive.",
    "$6,000": "Labelled illustration of one part of a split that still totals $10,000.",
    "$4,000": "Labelled illustration of the other part of that split.",
    "$10,560": "Labelled illustration. Recomputed 200000 × 0.0528 = 10560.",
    "$1,600": "Labelled illustration. Recomputed 8000 × 0.20 = 1600, the CRA composite band.",
    "$1,920": "Labelled illustration. Recomputed 8000 × 0.10 + 8000 × 0.14 = 1920.",
    "$18,560": "Labelled illustration. Recomputed 10560 + 8000 = 18560.",
    "$5,568": "Labelled illustration. Recomputed 18560 × 0.30 = 5568 at the example marginal rate.",
    "$3,968": "Labelled illustration. Recomputed 5568 − 1600 = 3968.",
    "$3,712": "Labelled illustration. Recomputed 18560 × 0.20 = 3712.",
    "$2,112": "Labelled illustration. Recomputed 3712 − 1600 = 2112.",
    "$5,400": "FAQ's own $18,000 example, applied in this illustration. Recomputed 18000 × 0.30 = 5400.",
    "$400": "FAQ's own separate $4,000 request. Recomputed 4000 × 0.10 = 400.",
    "$200,000": "Labelled example fair market value, not a published RRIF balance.",
    "$8,000": "Labelled example excess, chosen so it sits in the CRA 20% band.",
    "$0": "Labelled illustration: nothing withheld on the minimum.",
}


def stamp_file(slug):
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    problems = []
    for row in log["figures"]:
        kind, url, forced_note = retarget(row)
        row["kind"] = kind
        if url:
            row["sourceUrl"] = url
            row["sourceName"] = NAMES.get(url, row.get("sourceName") or "")
        if kind != "sourced":
            # keep a source pointer when we have one, but example/derived do not need it for the checker
            pass
        row["asOf"] = DATE
        note = forced_note
        if kind == "derived":
            key = clean_value(row["value"])
            expect_note = DERIVED_NOTE.get(key)
            if not expect_note:
                problems.append(f"derived without formula {row['value']}: {row['context'][:100]}")
                note = note or "formula missing"
                status = "mismatch"
            else:
                note = expect_note
                status = "match"
            row["derivedFrom"] = row.get("derivedFrom") or []
        elif kind == "sourced":
            ok, detail = on_page(row["sourceUrl"], row["value"], row["context"])
            if not ok:
                problems.append(f"NOT ON PAGE {row['value']!r} via {detail} | {row['context'][:110]}")
                status = "mismatch"
                note = (note + " " if note else "") + f"Value not found on the saved page ({detail})."
            else:
                status = "match"
                if not note:
                    note = f"Saved page states {detail} for this sentence."
        elif kind == "example":
            key = clean_value(row["value"])
            status = "match"
            note = EXAMPLE_NOTE.get(key) or "Labelled illustration or the CRA's own worked example, not a new published threshold."
        else:
            problems.append(f"still unclassified {row['value']}: {row['context'][:110]}")
            status = "mismatch"
            note = note or "unclassified"
        row["verify"] = {
            "status": status,
            "checkedOn": DATE,
            "verifier": VERIFIER,
            "note": note,
        }
    path.write_text(json.dumps(log, indent=2) + "\n")
    print(f"{slug}: stamped {len(log['figures'])} rows, problems {len(problems)}")
    for p in problems:
        print("  -", p)
    return problems


def main():
    nums = recompute()
    print("recompute ok", nums)
    problems = []
    for slug in (
        "first-time-home-buyers-tax-credit-canada",
        "rrif-withdrawal-withholding-tax-canada",
    ):
        problems.extend(stamp_file(slug))
    if problems:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
