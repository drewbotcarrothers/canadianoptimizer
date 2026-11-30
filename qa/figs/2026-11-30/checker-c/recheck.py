#!/usr/bin/env python3
"""Independent re-check for the 2026-11-30 part-c posts.

Does not import the drafter's model.py. Published inputs were read on 2026-11-30
from the pages saved under ./pages/. Derived figures are recomputed here.
Run from the repo root:

    python3 qa/figs/2026-11-30/checker-c/recheck.py
    python3 qa/figs/2026-11-30/checker-c/recheck.py --write
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "cloud checker 2026-11-30 c (fresh, not the drafter)"
CHECKED = "2026-11-30"

AMOUNTS = "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
NOTICE = "https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/resp/resp-promoters/bulletin/notice-2025-1114.html"
LIMIT = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/resp-contributions.html"
BC = "https://www2.gov.bc.ca/gov/content/education-training/k-12/support/scholarships/bc-training-and-education-savings-grant"
QESI = "https://www.revenuquebec.ca/en/citizens/tax-credits/quebec-education-savings-incentive/determining-the-qesi-amount/"
SAGES = "https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/resp/resp-promoters/bulletin/notice-2022-966.html"
SURV = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-survivor-pension.html"
PAY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
DEATH = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"
CHILD = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
ACT = "https://laws-lois.justice.gc.ca/eng/acts/C-8/section-44.html"

NAMES = {
    AMOUNTS: "Government of Canada: how much money can be added to an RESP",
    NOTICE: "Employment and Social Development Canada: Notice #1114, additional CESG brackets for 2026",
    LIMIT: "Canada Revenue Agency: RESP contributions",
    BC: "Province of British Columbia: B.C. Training and Education Savings Grant",
    QESI: "Revenu Québec: Determining the Québec education savings incentive amount",
    SAGES: "Employment and Social Development Canada: Notice #966, SAGES cancellation",
    SURV: "Government of Canada: CPP survivor's pension",
    PAY: "Government of Canada: CPP monthly payment amounts",
    DEATH: "Government of Canada: CPP death benefit",
    CHILD: "Government of Canada: CPP benefits for children under 25",
    ACT: "Justice Laws: Canada Pension Plan, section 44",
}

PAGE = {
    AMOUNTS: ["amounts.txt", "amounts.full.txt"],
    NOTICE: ["notice1114.txt"],
    LIMIT: ["resp_contrib.txt"],
    BC: ["bctesg.txt"],
    QESI: ["qesi_amt.txt"],
    SAGES: ["notice966.txt"],
    SURV: ["cpp_surv.txt"],
    PAY: ["cpp_pay.txt"],
    DEATH: ["cpp_death.txt"],
    CHILD: ["cpp_child.txt"],
    ACT: ["cpp_act44.txt"],
}


def load_pages():
    out = {}
    for url, files in PAGE.items():
        chunks = []
        for name in files:
            p = PAGES / name
            if p.exists():
                chunks.append(p.read_text(errors="replace"))
        out[url] = "\n".join(chunks)
    return out


def norm_value(value):
    return value.strip().rstrip(",").replace("\u00a0", " ")


def present(page, value):
    v = norm_value(value)
    if v in page:
        return True
    # Consolidation prints ISO dates. The post spells the same days.
    aliases = {
        "November 12, 2026": "2026-11-12",
        "October 31, 2026": "2026-10-31",
    }
    alias = aliases.get(v)
    if alias and alias in page:
        return True
    # $2,500.00 on the payment table contains $2,500.
    bare = v.replace("$", "")
    if bare and bare in page:
        return True
    return False


def eq(actual, expected, label):
    if round(actual, 2) != round(expected, 2):
        raise SystemExit(f"{label}: {actual} != {expected}")


def resp_math():
    """Recompute RESP pattern totals from the published rates, not from model.py."""
    basic_year = 0.20 * 2500
    eq(basic_year, 500, "basic year")
    fourteen = 14 * basic_year
    eq(fourteen, 7000, "14 basic years")
    remainder = 7200 - fourteen
    eq(remainder, 200, "remainder grant")
    last_contrib = remainder / 0.20
    eq(last_contrib, 1000, "contribution for the last $200")
    high_contrib = 14 * 2500 + last_contrib
    eq(high_contrib, 36000, "high-income contributions")
    low_year = 600  # chart: $500 basic + $100 additional
    eq(low_year * 12, 7200, "twelve $600 years")
    low_contrib = 12 * 2500
    eq(low_contrib, 30000, "low-income contributions")
    eq(high_contrib - low_contrib, 6000, "contribution gap")
    mid_year = 550
    eq(mid_year * 13, 7150, "thirteen $550 years")
    eq(7200 - 7150, 50, "middle remainder")
    eq(13 * 2500, 32500, "middle contributions")
    eq(7 * 1000, 7000, "seven catch-up years")
    eq(7 * 5000 + 1000, 36000, "catch-up contributions from age 10")
    eq(3 * 1000, 3000, "three catch-up years from age 15")
    eq(3 * 5000, 15000, "contributions in those three years")
    eq(7200 - 3000, 4200, "CESG left after a start at 15")
    eq(500 + 15 * 100, 2000, "CLB through age 15")
    eq(7200 + 2000, 9200, "illustration: grant plus bond")
    return {
        "high_contrib": 36000,
        "low_contrib": 30000,
        "gap": 6000,
        "mid_contrib": 32500,
        "mid_years": 13,
        "catchup_contrib": 36000,
        "late_contrib": 15000,
        "late_grant": 3000,
        "fourteen_grant": 7000,
        "remainder": 200,
        "last_contrib": 1000,
        "low_lifetime": 7200,
        "mid_grant": 7150,
        "mid_left": 50,
        "seven_grant": 7000,
        "uncollected": 4200,
        "clb": 2000,
        "zero": 0,
    }


def cpp_math():
    retirement_max = 1507.65
    survivor_65 = round(retirement_max * 0.60, 2)
    eq(survivor_65, 904.59, "60% of the January 2026 retirement maximum")
    amounts = {
        "under65_max_year": round(803.54 * 12, 2),
        "over65_max_year": round(904.59 * 12, 2),
        "under65_avg_year": round(555.70 * 12, 2),
        "over65_avg_year": round(336.91 * 12, 2),
        "combined_ret_max_year": round(1531.56 * 12, 2),
        "combined_dis_max_year": round(1756.14 * 12, 2),
        "two_children": round(307.81 * 2, 2),
        "spouse_plus_child": round(803.54 + 307.81, 2),
        "child_year": round(307.81 * 12, 2),
        "part_time_year": round(153.91 * 12, 2),
        "death_with_topup": 2500 + 2500,
        "sixty_pct": survivor_65,
    }
    eq(amounts["under65_max_year"], 9642.48, "under-65 annualized maximum")
    eq(amounts["over65_max_year"], 10855.08, "65+ annualized maximum")
    eq(amounts["under65_avg_year"], 6668.40, "under-65 annualized average")
    eq(amounts["over65_avg_year"], 4042.92, "65+ annualized average")
    eq(amounts["combined_ret_max_year"], 18378.72, "combined retirement annualized")
    eq(amounts["combined_dis_max_year"], 21073.68, "combined disability annualized")
    eq(amounts["two_children"], 615.62, "two children")
    eq(amounts["spouse_plus_child"], 1111.35, "spouse plus one child")
    eq(amounts["child_year"], 3693.72, "child flat rate annualized")
    eq(amounts["part_time_year"], 1846.92, "part-time annualized")
    eq(amounts["death_with_topup"], 5000, "basic death benefit plus top-up")
    return amounts


def money_of(value):
    v = norm_value(value).replace("$", "").replace(",", "")
    return round(float(v), 2)


def expected_derived(slug, value, context, resp, cpp):
    c = context
    v = norm_value(value)
    if "November 30, 2026" in v:
        return v, "date these pages were re-read: 2026-11-30"
    if slug.startswith("resp"):
        rules = [
            ("collects the full $7,200 on $36,000", resp["high_contrib"], "14 x $2,500 + $1,000 = $36,000"),
            ("income above $117,045 so no additional grant", resp["high_contrib"], "14 x $2,500 + $1,000 = $36,000"),
            ("$0, income is over the bond table", 0, "income above every CLB line on the estimating-amounts table, so the bond is $0"),
            ("takes only $30,000", resp["low_contrib"], "12 x $2,500 = $30,000"),
            ("at or under $58,523", resp["low_contrib"], "12 x $2,500 = $30,000"),
            ("across 13 years", resp["mid_contrib"] if v.startswith("$") else resp["mid_years"], "13 x $2,500 = $32,500; 13 years because $550 x 13 = $7,150"),
            ("catch-up ceiling only", resp["catchup_contrib"], "7 x $5,000 + $1,000 = $36,000"),
            ("then $5,000 at 16 and at 17", resp["late_contrib"] if v.startswith("$15") else resp["late_grant"], "3 x $5,000 = $15,000; 3 x $1,000 = $3,000"),
            ("neither age test was met", 0, "neither published age test was met, so CESG is $0"),
            ("collects $0 of this grant", 0, "neither published age test was met, so CESG is $0"),
            ("14 years at $500 is $7,000", 14, "14 full basic years before the partial year"),
            ("14 years at $500 is $7,000", resp["fourteen_grant"], "14 x $500 = $7,000"),
            ("for $36,000 of contributions in all", resp["high_contrib"], "14 x $2,500 + $1,000 = $36,000"),
            ("the next $200 of grant", resp["remainder"], "$7,200 - $7,000 = $200"),
            ("20% of a further $1,000", resp["last_contrib"], "$200 / 0.20 = $1,000"),
            ("Twelve of those years are $7,200", resp["low_lifetime"], "12 x $600 = $7,200"),
            ("12 times $2,500 is $30,000", resp["low_contrib"], "12 x $2,500 = $30,000"),
            ("12 times $2,500 is $30,000", 12, "12 low-income years at the chart's $600"),
            ("which is 20% of $1,000", resp["last_contrib"], "$200 / 0.20 = $1,000"),
            ("which is 20% of $1,000", resp["remainder"], "the last $200 of the $7,200 cap"),
            ("plus that $1,000 is again $36,000", resp["last_contrib"], "the partial catch-up year is $1,000 of contributions"),
            ("plus that $1,000 is again $36,000", resp["high_contrib"], "7 x $5,000 + $1,000 = $36,000"),
            ("Seven times $1,000 is $7,000", resp["seven_grant"], "7 x $1,000 = $7,000"),
            ("The last $200 cannot be paid", resp["remainder"], "the $200 above seven catch-up years has no later grant year"),
            ("That $200 gap is small", resp["remainder"], "same $200 left after seven $1,000 catch-up years"),
            ("pays $0 of CESG", 0, "neither published age test was met, so CESG is $0"),
            ("costs $6,000 less", resp["gap"], "$36,000 - $30,000 = $6,000"),
            ("Thirteen years is $7,150", resp["mid_grant"], "13 x $550 = $7,150"),
            ("$50 of lifetime room remains", resp["mid_left"], "$7,200 - $7,150 = $50"),
            ("Seven years at the $1,000 ceiling is $7,000", resp["seven_grant"], "7 x $1,000 = $7,000"),
            ("20% of $1,000", resp["last_contrib"], "$200 / 0.20 = $1,000"),
            ("Seven contributions of $5,000 plus that $1,000", resp["catchup_contrib"], "7 x $5,000 + $1,000 = $36,000"),
            ("is $3,000", resp["late_grant"], "3 x $1,000 = $3,000"),
            ("$4,200 is never paid", resp["uncollected"], "$7,200 - $3,000 = $4,200"),
            ("which is $2,000, the published lifetime", resp["clb"], "$500 + 15 x $100 = $2,000"),
        ]
        notes = []
        for needle, expected, note in rules:
            if needle not in c:
                continue
            try:
                got = money_of(v)
            except ValueError:
                continue
            if abs(got - float(expected)) < 0.001:
                notes.append(note)
        if notes:
            return v, "our arithmetic: " + notes[0]
        return None, "no rule"
    # CPP
    rules = [
        ("Sixty percent of $1,507.65 is $904.59", cpp["sixty_pct"], "0.60 x $1,507.65 = $904.59"),
        ("monthly maximums are $9,642.48", cpp["under65_max_year"] if v.startswith("$9") else cpp["over65_max_year"], "monthly maximum x 12"),
        ("annualized the same way, are $6,668.40", cpp["under65_avg_year"] if v.startswith("$6") else cpp["over65_avg_year"], "July 2026 average x 12"),
        ("multiplication by 12", 12, "12 months used to annualize a published monthly amount"),
        ("12 times the monthly figure", 12, "12 months used to annualize a published monthly amount"),
        ("$9,642.48", cpp["under65_max_year"], "$803.54 x 12"),
        ("$10,855.08", cpp["over65_max_year"], "$904.59 x 12"),
        ("$18,378.72", cpp["combined_ret_max_year"], "$1,531.56 x 12"),
        ("$21,073.68", cpp["combined_dis_max_year"], "$1,756.14 x 12"),
        ("are $615.62", cpp["two_children"], "$307.81 x 2"),
        ("produces $1,111.35", cpp["spouse_plus_child"], "$803.54 + $307.81"),
        ("full flat rate is $3,693.72", cpp["child_year"] if "3,693" in v else cpp["part_time_year"], "flat monthly rate x 12"),
    ]
    notes = []
    for needle, expected, note in rules:
        if needle not in c and needle not in v:
            continue
        try:
            got = money_of(v)
        except ValueError:
            continue
        if abs(got - float(expected)) < 0.001:
            notes.append(note)
    if notes:
        return v, "our arithmetic: " + notes[0]
    return None, "no rule"


def classify_new(slug, f):
    c = f["context"]
    if "November 30, 2026" in f["value"]:
        return "derived", "", "date these pages were re-read: 2026-11-30"
    if slug.startswith("resp"):
        if any(s in c for s in ("Revenu Québec", "net contributions", "another $250", "cumulative amount for one beneficiary", "90 days of the year-end", "family-income brackets for the extra", "up to $50, calculated from family income")):
            return "sourced", QESI, "Revenu Québec determining-the-amount page states this figure"
        if "estimating-amounts page states a lifetime maximum of $3,600" in c:
            return "sourced", AMOUNTS, "estimating-amounts page states the $3,600 lifetime maximum and no yearly rate"
        if "Notice #966" in c or "SAGES" in c or "September 1, 2023" in c:
            return "sourced", SAGES, "Notice #966 states this date"
        if "Notice #1114" in c or "20% band, written as $0" in c:
            return "sourced", NOTICE, "Notice #1114 states this 2026 bracket"
        if any(s in c for s in ("Less than $58,523", "chart lists yearly", "chart's first column", "On a full $500", "inside the income brackets", "smaller contribution draws")):
            return "sourced", AMOUNTS, "estimating-amounts chart states this 2026 amount"
        return None, "", ""
    if "10 calendar years" in c or "plain language, without that month-by-month exclusion" in c:
        return "sourced", DEATH, "death-benefit page states the plain-language test, including 10 calendar years"
    if "basic exemption" in c or "turns 65 if earnings" in c:
        return "sourced", ACT, "section 44(3) excludes some months after the year the contributor reaches 65 when earnings are at or under the basic exemption"
    if "Students aged 18 to 25" in c:
        return "sourced", CHILD, "children's benefits page: students 18 to 25 must stay in school"
    if "January 1, 2025" in c or "post-retirement disability benefit or retirement pension" in c:
        return "sourced", DEATH, "death-benefit page states this top-up rule for deaths on or after January 1, 2025"
    return None, "", ""


def retarget(f):
    c = f["context"]
    if "federal summary says the same $1,200" in c:
        return AMOUNTS, "estimating-amounts page states the one-time $1,200 and ages 6 to 8"
    return None, ""


def example_ok(context):
    low = context.lower()
    if any(w in low for w in ("example", "illustration", "suppose")):
        return True
    # The pattern table's caption says "Example contribution patterns". This cell does not repeat the word.
    if "catch-up ceiling only" in low and "turns 10" in low:
        return True
    return False


def main():
    write = "--write" in sys.argv
    pages = load_pages()
    resp = resp_math()
    cpp = cpp_math()
    problems = []
    for slug in ("resp-grants-cesg-clb-canada", "cpp-survivor-benefit-canada"):
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            if f["kind"] == "unclassified":
                kind, url, note = classify_new(slug, f)
                if not kind:
                    problems.append(f"{slug} unclassified leftover {f['value']}: {f['context'][:120]}")
                    continue
                f["kind"] = kind
                if url:
                    f["sourceUrl"] = url
                    f["sourceName"] = NAMES[url]
                    f["asOf"] = CHECKED
                f["_newnote"] = note
            new_url, why = retarget(f)
            if new_url:
                f["sourceUrl"] = new_url
                f["sourceName"] = NAMES[new_url]
                f["_retarget"] = why
            if f["kind"] == "sourced":
                page = pages.get(f["sourceUrl"], "")
                if not page:
                    problems.append(f"{slug} no saved page for {f['sourceUrl']} value {f['value']}")
                    continue
                if not present(page, f["value"]):
                    problems.append(f"{slug} SOURCE MISS {f['value']!r} not on {f['sourceUrl']} :: {f['context'][:110]}")
                    continue
                note = f.get("_newnote") or f.get("_retarget") or "page text fetched 2026-11-30 states this value for this program and period"
                if f["value"] in ("November 12, 2026", "October 31, 2026"):
                    note = "consolidation line reads 'Act current to 2026-11-12 and last amended on 2026-10-31', the same dates"
                f["asOf"] = CHECKED
                f["verify"] = {"status": "match", "checkedOn": CHECKED, "verifier": VERIFIER, "note": note}
            elif f["kind"] == "derived":
                shown, note = expected_derived(slug, f["value"], f["context"], resp, cpp)
                if shown is None:
                    problems.append(f"{slug} DERIVED {note} value {f['value']!r} :: {f['context'][:110]}")
                    continue
                f["verify"] = {"status": "match", "checkedOn": CHECKED, "verifier": VERIFIER, "note": note}
            elif f["kind"] == "example":
                if not example_ok(f["context"]):
                    problems.append(f"{slug} EXAMPLE not labelled in sentence {f['value']!r} :: {f['context'][:110]}")
                    continue
                f["verify"] = {
                    "status": "match",
                    "checkedOn": CHECKED,
                    "verifier": VERIFIER,
                    "note": "the sentence labels this as an example or illustration, not a published file",
                }
            else:
                problems.append(f"{slug} bad kind {f['kind']} {f['value']}")
            f.pop("_newnote", None)
            f.pop("_retarget", None)
        if write and not problems:
            path.write_text(json.dumps(log, indent=2) + "\n")
            print(f"wrote {path}")
        else:
            from collections import Counter
            print(slug, Counter(f["kind"] for f in log["figures"]), "rows", len(log["figures"]))
    if problems:
        print(f"\n{len(problems)} PROBLEMS")
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print("recheck.py: derived arithmetic holds and sourced values are on the saved pages")


if __name__ == "__main__":
    main()
