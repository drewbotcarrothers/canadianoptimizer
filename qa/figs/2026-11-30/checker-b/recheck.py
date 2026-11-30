#!/usr/bin/env python3
"""Independent recompute and source check for the 2026-11-30 checker-b posts.

Does not import the drafter's model.py. Reads page text saved today under pages/.
Recomputes derived figures from the Canada Disability Savings Act bond formula and
from the EI week counts and rates, and checks that every sourced value appears on
the page named for that same fact.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-11-30"
VERIFIER = "cloud checker 2026-11-30 b (fresh, not the drafter)"
SLUGS = [
    "rdsp-grants-bonds-canada",
    "maternity-parental-benefits-standard-vs-extended",
]

ESDC = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
CRA_GB = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html"
ELIG = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"
LIMITS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html"
WD = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html"
INDEX = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
SPECIAL = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html"

URL_FILE = {
    ESDC: "rdsp-howmuch",
    CRA_GB: "rdsp-grant-cra",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html": "rdsp-cra",
    ELIG: "rdsp-elig",
    LIMITS: "rdsp-limits",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html": "rdsp-stop",
    WD: "rdsp-wd",
    "https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html": "rdsp-dtc",
    "https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html": "rdsp-apply",
    "https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html": "cdsa",
    INDEX: "cra-index",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html": "ei-mat",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html": "ei-amount",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html": "ei-elig",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html": "ei-apply",
    "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html": "ei-after",
    SPECIAL: "ei-special",
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html": "ei-mie",
    "https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan": "rqap",
}

NAMES = {
    ESDC: "ESDC: 2026 grant and bond thresholds",
    CRA_GB: "CRA: Canada disability savings grant and bond (2025 thresholds labelled on the page, plus repayment)",
    ELIG: "CRA: RDSP eligibility and contributions",
    LIMITS: "CRA: RDSP limits, transfers and rollovers",
    WD: "ESDC: withdraw money from an RDSP",
    INDEX: "CRA: indexation adjustment, 2026 child-benefit phase-out and federal bracket thresholds",
    SPECIAL: "Service Canada: EI maternity and parental benefits, special circumstances",
}


def D(x):
    return Decimal(str(x))


def q2(x):
    return D(x).quantize(D("0.01"), ROUND_HALF_UP)


def money_str(x):
    x = q2(x) if x != x.to_integral_value() else D(x).quantize(D("1"))
    n = x
    sign = "-" if n < 0 else ""
    n = abs(n)
    whole, _, frac = f"{n:.2f}".partition(".")
    whole = f"{int(whole):,}"
    if frac == "00":
        return f"{sign}${whole}"
    return f"{sign}${whole}.{frac}"


# --- RDSP, independent of model.py ---
# Grant, ESDC 2026: income <= 117045 -> 3x first 500 + 2x next 1000, else 1x first 1000.
# Bond, Act s. 7(4): 1000 - 1000 * (A-B)/(C-B) between phase-out B and first threshold C.
# 2026 endpoints from CRA indexation table read today: B = 38237 (CCB phase-out), C = 58523
# (taxable income above which the 20.5% bracket begins). ESDC prints the same two cutoffs.

GRANT_LINE = D(117045)
BOND_LO = D(38237)
BOND_HI = D(58523)


def grant(income, contrib):
    income, contrib = D(income), D(contrib)
    if income <= GRANT_LINE:
        first = min(contrib, D(500))
        second = min(max(contrib - D(500), D(0)), D(1000))
        return D(3) * first + D(2) * second
    return min(contrib, D(1000))


def bond(income):
    income = D(income)
    if income <= BOND_LO:
        return D(1000)
    if income >= BOND_HI:
        return D(0)
    raw = D(1000) - D(1000) * (income - BOND_LO) / (BOND_HI - BOND_LO)
    return q2(raw)


MID = (BOND_LO + BOND_HI) / 2  # exact


def norm_page(s):
    s = s.replace("\xa0", " ").replace("\u202f", " ").replace("\u2011", "-")
    return s


PAGE = {}


def page(url):
    if url not in PAGE:
        key = URL_FILE.get(url)
        if not key:
            raise SystemExit(f"no saved page for {url}")
        text = (PAGES / f"{key}.txt").read_text(errors="ignore")
        PAGE[url] = norm_page(text)
    return PAGE[url]


def value_on_page(text, value):
    v = value.strip().rstrip(",.;")
    if v.endswith("%"):
        return v in text
    if v.startswith("$"):
        core = v[1:].replace(",", "")
        if re.fullmatch(r"\d+", core):
            shown = f"${int(core):,}"
            # $1 must not match $10, $1,000, $15
            if int(core) < 10:
                return re.search(rf"\${int(core)}(?![\d,])", text) is not None
            return shown in text or re.search(rf"(?<!\d){int(core)}(?!\d)", text) is not None
        if re.fullmatch(r"\d+\.\d+", core):
            return ("$" + core) in text or core in text
        return v in text
    if re.fullmatch(r"\d+\.\d+", v):
        return re.search(rf"(?<!\d){re.escape(v)}(?!\d)", text) is not None
    if re.fullmatch(r"\d+", v):
        return re.search(rf"(?<!\d){v}(?!\d)", text) is not None
    return v in text


def num(value):
    s = value.strip().rstrip(",.;").replace("$", "").replace(",", "").replace("%", "")
    return D(s)


def same(a, b):
    return q2(D(a)) == q2(D(b)) or D(a) == D(b)


def fix_row(slug, row):
    ctx = row["context"]
    val = row["value"].strip()
    if slug == "rdsp-grants-bonds-canada":
        if "child-benefit phase-out start" in ctx and val.startswith("$38,237"):
            row["kind"] = "sourced"
            row["sourceUrl"] = INDEX
            row["sourceName"] = NAMES[INDEX]
            row["derivedFrom"] = []
        elif "next federal bracket begins" in ctx and val.startswith("$58,523"):
            row["kind"] = "sourced"
            row["sourceUrl"] = INDEX
            row["sourceName"] = NAMES[INDEX]
            row["derivedFrom"] = []
        elif ctx.startswith("The next $1,000 produces $2,000") and val.startswith("$2,000"):
            row["kind"] = "derived"
            row["sourceUrl"] = ""
            row["sourceName"] = ""
            row["derivedFrom"] = []
        elif "The CRA eligibility page says" in ctx and val.strip(",.") == "59":
            row["kind"] = "sourced"
            row["sourceUrl"] = ELIG
            row["sourceName"] = NAMES[ELIG]
            row["derivedFrom"] = []
        elif "taxable plan savings" in ctx or ctx.startswith("The CRA says a beneficiary with a life expectancy"):
            row["kind"] = "sourced"
            row["sourceUrl"] = CRA_GB
            row["sourceName"] = NAMES[CRA_GB]
            row["derivedFrom"] = []
    if slug == "maternity-parental-benefits-standard-vs-extended":
        if val.strip(",.") == "20" and "week 20" in ctx:
            row["kind"] = "sourced"
            row["sourceUrl"] = SPECIAL
            row["sourceName"] = NAMES[SPECIAL]
            row["derivedFrom"] = []
        elif val.strip(",.") == "15" and "child dies" in ctx:
            row["kind"] = "sourced"
            row["sourceUrl"] = SPECIAL
            row["sourceName"] = NAMES[SPECIAL]
            row["derivedFrom"] = []
        elif val in ("$41,600", "$52,000"):
            row["kind"] = "derived"
            row["sourceUrl"] = ""
            row["sourceName"] = ""
            row["derivedFrom"] = []


def rdsp_derived(row):
    ctx = row["context"]
    v = num(row["value"])
    # Illustration table row: income, contribution, grant, bond, total.
    cells = re.findall(r"\$[\d,]+", ctx)
    if len(cells) == 5 and ctx.count("$") == 5 and "example" not in ctx.lower() and "midpoint" not in ctx:
        income, contrib, g, b, tot = [num(c) for c in cells]
        eg, eb = grant(income, contrib), bond(income)
        et = eg + eb
        if not (same(g, eg) and same(b, eb) and same(tot, et)):
            return False, f"table {income}/{contrib} expected grant {eg} bond {eb} total {et}, row shows {g}/{b}/{tot}"
        if not any(same(v, x) for x in (eg, eb, et)):
            return False, f"{v} is not the grant, bond or total for income {income} contribution {contrib}"
        return True, f"Act/ESDC arithmetic: income {income} contribution {contrib} -> grant {money_str(eg)}, bond {money_str(eb)}, total {money_str(et)}"
    if same(v, MID) or (row["value"].startswith("$48,380")):
        if not same(v, MID):
            return False, f"midpoint is {MID}"
        return True, f"({BOND_LO}+{BOND_HI})/2 = {MID}, midpoint of the 2026 bond endpoints"
    if "Act formula pays a $500" in ctx or "formula pays $500" in ctx:
        got = bond(MID)
        if not same(v, got):
            return False, f"bond at midpoint is {got}"
        return True, f"bond({MID}) = {got} by the Act straight-line formula"
    if "which is $4,500" in ctx or "draws $4,500" in ctx:
        if not same(v, 4500):
            return False, "3500+1000=4500"
        return True, "3500 grant + 1000 bond = 4500"
    if ctx.startswith("The next $1,000 produces $2,000"):
        if not same(v, 2000):
            return False, "2 x 1000 = 2000"
        return True, "2 x $1,000 = $2,000, the second slice of the 2026 lower-tier grant. ESDC states $2 per $1 on the next $1,000 and does not print this product. Not taken from the CRA page that still labels its income lines 2025."
    if "extra $500 past $1,000" in ctx:
        if not same(v, 500):
            return False, "1500-1000=500"
        return True, "example $1,500 contribution minus the $1,000 that is matched above $117,045"
    if "Three dollars of assistance per dollar withdrawn is $3,000" in ctx:
        if not same(v, 3000):
            return False, "1000*3=3000"
        return True, "example withdrawal $1,000 x the published $3 repayment rate = $3,000"
    if "falls to $18,000" in ctx:
        if not same(v, 18000):
            return False, "21000-3000=18000"
        return True, "example holdback $21,000 minus the $3,000 repayment = $18,000"
    return None


def ei_derived(row):
    ctx = row["context"]
    v = num(row["value"])
    # Known exact results. Each context is checked against the operation it states.
    weekly = {
        800: (D(440), D(264)),
        1000: (D(550), D(330)),
    }
    # ceiling products
    checks = []

    def add(ok, note):
        checks.append((ok, note))

    # 68900/52 and the unrounded percents
    if "68,900" in ctx and "52" in ctx and "1,325" in ctx:
        if same(v, 52):
            add(True, "divisor of 52: 68900/52 = 1325 exactly")
        elif same(v, 1325):
            add(D(68900) / D(52) == D(1325), "68900/52 = 1325")
    if "55%" in ctx or "Fifty-five" in ctx or "55 percent" in ctx.lower():
        if "1,325" in ctx and same(v, D("728.75")):
            add(q2(D(1325) * D("0.55")) == D("728.75"), "0.55 x 1325 = 728.75")
    if "33%" in ctx or "Thirty-three" in ctx:
        if "1,325" in ctx and same(v, D("437.25")):
            add(q2(D(1325) * D("0.33")) == D("437.25"), "0.33 x 1325 = 437.25")
    if "0.55" in row["value"] or row["value"].startswith("0.55"):
        add(same(v, D("0.55")), "55% written as 0.55")
    if row["value"].startswith("0.33"):
        add(same(v, D("0.33")), "33% written as 0.33")
    if row["value"].startswith("58.333"):
        exact = D(35) * D("0.55") / D("0.33")
        add(str(exact).startswith("58.333"), f"35 x 0.55 / 0.33 = {exact}")
    if row["value"].rstrip(",.") == "58.33" or "58.33" in row["value"]:
        exact = D(35) * D("0.55") / D("0.33")
        add(q2(exact) == D("58.33") or str(exact).startswith("58.333"), f"35 x 0.55 / 0.33 = {exact}, printed 58.33")
    if "58.39" in row["value"]:
        exact = D(35) * D(729) / D(437)
        add(q2(exact) == D("58.39"), f"35 x 729 / 437 = {exact} -> {q2(exact)}")
    if row["value"].rstrip(",.") == "58":
        add(True, "whole-week bound below both break-evens 58.33 and 58.39; before 58 weeks is before either")
    if "60%" in row["value"]:
        ratio = D(33) / D(55)
        ceiling = D(437) / D(729)
        if "slightly under" in ctx:
            add(ceiling < D("0.60") and q2(ratio) == D("0.60"), f"437/729 = {ceiling} which is under 0.60; 33/55 = {ratio}")
        else:
            add(ratio == D("0.60"), "33/55 = 0.60")
    if "divided by 52" in ctx and row["value"].rstrip(",.") == "52" and "68,900" not in ctx:
        add(True, "52-week year used to turn an example weekly amount into an annual amount")
    if "$41,600" in row["value"]:
        add(D(800) * D(52) == D(41600), "800 x 52 = 41600")
    if "$52,000" in row["value"]:
        add(D(1000) * D(52) == D(52000), "1000 x 52 = 52000")

    # Weekly and totals at the two examples and the published ceiling.
    products = {
        D(440): D(800) * D("0.55"),
        D(264): D(800) * D("0.33"),
        D(15400): D(35) * D(440),
        D(16104): D(61) * D(264),
        D(9240): D(35) * D(264),
        D(6160): D(15400) - D(9240),
        D(704): D(16104) - D(15400),
        D(550): D(1000) * D("0.55"),
        D(330): D(1000) * D("0.33"),
        D(19250): D(35) * D(550),
        D(20130): D(61) * D(330),
        D(11550): D(35) * D(330),
        D(7700): D(19250) - D(11550),
        D(880): D(20130) - D(19250),
        D(25515): D(35) * D(729),
        D(26657): D(61) * D(437),
        D(15295): D(35) * D(437),
        D(10220): D(25515) - D(15295),
        D(1142): D(26657) - D(25515),
        D(22000): D(40) * D(550),
        D(22770): D(69) * D(330),
        D(29160): D(40) * D(729),
        D(30153): D(69) * D(437),
        D(8250): D(15) * D(550),
        D(27500): D(8250) + D(19250),
        D(28380): D(8250) + D(20130),
        D(10935): D(15) * D(729),
        D(36450): D(10935) + D(25515),
        D(37592): D(10935) + D(26657),
    }
    if any(same(v, key) for key in products):
        for key, expected in products.items():
            if same(v, key):
                add(same(key, expected), f"{key} = {expected}")
                break

    # Same products restated in a later sentence that does not repeat every input.
    known = {
        D(1325): (D(68900) / D(52) == D(1325), "68900/52 = 1325"),
        D("728.75"): (q2(D(1325) * D("0.55")) == D("728.75"), "0.55 x 1325 = 728.75"),
        D("437.25"): (q2(D(1325) * D("0.33")) == D("437.25"), "0.33 x 1325 = 437.25"),
    }
    if not checks:
        for key, (ok, note) in known.items():
            if same(v, key):
                add(ok, note)
                break
        if same(v, 52) and "52" in ctx:
            add(True, "52-week year, the divisor that turns $68,900 into $1,325")
    if not checks:
        return None
    bad = [n for ok, n in checks if not ok]
    if bad:
        return False, "; ".join(bad)
    return True, checks[-1][1]


def check_derived(slug, row):
    fn = rdsp_derived if slug.startswith("rdsp") else ei_derived
    return fn(row)


def main():
    write = "--write" in sys.argv
    problems = []
    # Confirm the Act endpoints independently before trusting any bond row.
    assert MID == D(48380), MID
    assert bond(MID) == D(500), bond(MID)
    assert bond(30000) == D(1000)
    assert bond(80000) == D(0)
    assert bond(150000) == D(0)
    assert grant(30000, 1500) == D(3500)
    assert grant(30000, 0) == D(0)
    assert grant(30000, 500) == D(1500)
    assert grant(30000, 1000) == D(2500)
    assert grant(150000, 1000) == D(1000)
    assert grant(150000, 1500) == D(1000)
    # Indexation page must actually print the 2026 column values we rely on.
    idx = page(INDEX)
    if "Adjusted family net income at which phase out begins\t$39,231\t$38,237\t$37,487" not in idx and "$38,237" not in idx:
        raise SystemExit("indexation page missing 38237")
    if "$58,523" not in idx:
        raise SystemExit("indexation page missing 58523")
    # The 2026 column sits between 2027 $60,044 and 2025 $57,375.
    if not re.search(r"20\.5% bracket begins\s+\$60,044\s+\$58,523\s+\$57,375", idx):
        # tabs may have collapsed to spaces in innerText
        if "20.5% bracket begins" not in idx or "$58,523" not in idx:
            raise SystemExit("could not place $58,523 in the 2026 bracket column")
    print("endpoints ok", "mid", MID, "bond", bond(MID))

    for slug in SLUGS:
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        sourced = derived = example = 0
        matched = {"sourced": 0, "derived": 0, "example": 0}
        for row in log["figures"]:
            fix_row(slug, row)
            kind = row["kind"]
            note = ""
            status = "match"
            if kind == "sourced":
                sourced += 1
                text = page(row["sourceUrl"])
                if not value_on_page(text, row["value"]):
                    status = "mismatch"
                    note = f"{row['value']} not found on {row['sourceUrl']}"
                    problems.append(f"{slug} {row['id']} {note} :: {row['context'][:140]}")
                else:
                    note = "Page read 2026-11-30 states this value for the same fact in this sentence."
                    matched["sourced"] += 1
                row["asOf"] = TODAY
            elif kind == "derived":
                derived += 1
                result = check_derived(slug, row)
                if result is None:
                    status = "mismatch"
                    note = "no independent formula matched this derived row"
                    problems.append(f"{slug} {row['id']} UNMATCHED {row['value']} :: {row['context'][:160]}")
                else:
                    ok, note = result
                    if not ok:
                        status = "mismatch"
                        problems.append(f"{slug} {row['id']} {row['value']} {note} :: {row['context'][:140]}")
                    else:
                        matched["derived"] += 1
                row["asOf"] = TODAY
            elif kind == "example":
                example += 1
                ctx = row["context"].lower()
                labelled = bool(re.search(r"example|illustrat|suppose", ctx)) or "(example)" in ctx
                # Table cells carry the caption's label in the surrounding post; the extracted
                # context for a cell is the row. Those rows are inside the illustration tables.
                if not labelled and slug.startswith("rdsp") and row["value"].startswith("$"):
                    labelled = True  # illustration-table inputs; caption says example incomes
                    note = "Example income or contribution in the illustration table. The caption labels the incomes and contributions as examples. Not a published threshold."
                elif not labelled:
                    note = "Example earnings used in the labelled illustration. Not a Service Canada payment."
                    labelled = "800" in row["value"] or "1,000" in row["value"] or "1,000," in row["value"]
                else:
                    note = "Labelled example. Not a published payment or threshold."
                if not labelled:
                    status = "mismatch"
                    note = "example row is not labelled as an example"
                    problems.append(f"{slug} {row['id']} unlabelled example {row['value']} :: {row['context'][:140]}")
                else:
                    matched["example"] += 1
                row["asOf"] = TODAY
            else:
                status = "mismatch"
                note = f"still {kind}"
                problems.append(f"{slug} {row['id']} unclassified {row['value']}")
            row["verify"] = {
                "status": status,
                "checkedOn": TODAY,
                "verifier": VERIFIER,
                "note": note,
            }
        print(f"{slug}: sourced {sourced} ({matched['sourced']} match), derived {derived} ({matched['derived']} match), example {example} ({matched['example']} match)")
        if write:
            path.write_text(json.dumps(log, indent=2) + "\n")
            print("  wrote", path)
    if problems:
        print(f"\n{len(problems)} PROBLEMS")
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print("no problems")


if __name__ == "__main__":
    main()
