#!/usr/bin/env python3
"""Classify figure rows for the 2026-11-30 draft-b posts.
Does not set verify.status to match. The fresh checker does that.
Derived formulas are the ones in model.py.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
ASOF = "2026-11-30"

ESDC = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"
CRA_GB = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html"
CRA = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"
ELIG_R = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"
LIMITS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html"
STOP = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html"
WD = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html"
DTC = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html"
APPLY_R = "https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html"
ACT = "https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html"

OFFER = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"
AMOUNT = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html"
ELIG_E = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"
APPLY_E = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"
AFTER = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html"
SPECIAL = "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html"
MIE = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"

UNVER = {"status": "unverified", "checkedOn": "", "verifier": "", "note": ""}


def norm(v):
    return v.strip().rstrip(",")


def pack(kind, url="", name="", note=""):
    vfy = dict(UNVER)
    vfy["note"] = note
    return {
        "kind": kind,
        "sourceUrl": url,
        "sourceName": name,
        "asOf": ASOF if kind == "sourced" else "",
        "derivedFrom": [],
        "verify": vfy,
    }


def apply(fig, spec):
    fig["kind"] = spec["kind"]
    fig["sourceUrl"] = spec["sourceUrl"]
    fig["sourceName"] = spec["sourceName"]
    fig["asOf"] = spec["asOf"]
    fig["derivedFrom"] = []
    fig["verify"] = spec["verify"]


def rdsp_row(v, context):
    if not re.fullmatch(r"(?:\$[\d,]+\s+){3,}\$[\d,]+", context.strip()):
        return None
    toks = context.split()
    idxs = [i for i, t in enumerate(toks) if norm(t) == v]
    if not idxs:
        return None
    if 0 in idxs:
        return pack("example", note="Labelled example family income in the illustration table.")
    if any(i >= 2 for i in idxs) and not (len(idxs) == 1 and idxs[0] == 1):
        # grant, bond, or total column (or a value that also appears there)
        if any(i >= 2 for i in idxs):
            return pack(
                "derived",
                note="Illustration-table grant, bond or total from model.py grant() and bond() using ESDC 2026 tiers and the Canada Disability Savings Act bond formula. qa/figs/2026-11-30/draft-b/model.py",
            )
    return pack("example", note="Labelled example contribution in the illustration table.")


def classify_rdsp(v, c):
    row = rdsp_row(v, c)
    if row and not (v == "$500" and "48,380" in c and c.strip().startswith("$48")):
        # $500 in the midpoint row is the bond result (column 4), handled as derived by row()
        return row
    cl = c.lower()
    if v == "$48,380":
        return pack("derived", note="(38237 + 58523) / 2 = 48380, the midpoint of ESDC's 2026 bond cutoffs. model.py")
    if v in {"$30,000", "$80,000", "$150,000"}:
        return pack("example", note="Labelled example family income. Not a published threshold.")
    if v == "$21,000":
        return pack("example", note="Labelled example assistance-holdback balance used only to show the $3 repayment rule.")
    if v in {"$4,500", "$4,000", "$2,500"}:
        return pack("derived", note="Grant plus bond, or the two-tier grant, from model.py for the labelled example income and contribution.")
    if v == "$3,000":
        return pack("derived", note="Example withdrawal of $1,000 times the published $3 repayment rate. model.py")
    if v == "$18,000":
        return pack("derived", note="Example holdback of $21,000 minus the $3,000 repayment. model.py")
    if v == "$500":
        if "midpoint" in cl or "act formula" in cl or "pays a $500" in cl or "pays $500" in cl:
            return pack("derived", note="Act formula at the midpoint of $38,237 and $58,523 pays half of $1,000. model.py")
        if "extra $500" in c:
            return pack("derived", note="$1,500 contribution minus the $1,000 matched above the $117,045 line.")
        return pack("sourced", ESDC, "ESDC: 2026 grant, first $500 matched at $3 per $1")
    if v == "$0":
        if c.strip().startswith("$"):
            return pack("derived", note="Table cell: grant on a $0 contribution, or bond when income is at or above $58,523. model.py")
        return pack("example", note="Labelled example of a zero contribution, to show the bond does not require one.")
    if v in {"$114,750", "$37,487", "$57,375"}:
        return pack("sourced", CRA_GB, "CRA: 2025 grant and bond income thresholds, labelled 2025 on the page")
    if v == "$2,000":
        return pack("sourced", CRA_GB, "CRA: up to $2,000 of grant on the next $1,000 of contributions")
    if v == "$10,000":
        if "esdc" in cl or "includes grants" in cl or "medical" in cl:
            return pack("sourced", WD, "ESDC: up to $10,000 a year when life expectancy is five years or less")
        return pack("sourced", CRA_GB, "CRA: up to $10,000 of taxable plan savings a year under a specified disability savings plan election")
    if v == "$200,000":
        return pack("sourced", LIMITS, "CRA: RDSP lifetime contribution limit of $200,000")
    if v in {"$117,045", "$38,237", "$58,523", "$3,500", "$70,000", "$20,000", "$11,000", "$10,500"}:
        return pack("sourced", ESDC, "ESDC: 2026 grant and bond amounts and income thresholds")
    if v in {"$1,000", "$1,500"}:
        return pack("sourced", ESDC, "ESDC: 2026 annual bond maximum, or the contribution that draws the maximum grant")
    if v in {"$1", "$2", "$3"}:
        if any(w in cl for w in ("repay", "withdraw", "holdback", "assistance", "per dollar withdrawn")):
            url, name = (CRA_GB, "CRA: proportional repayment, $3 of grant and bond per $1 withdrawn") if "cra" in cl and "esdc" not in cl else (WD, "ESDC: $3 of grant and bond repaid per $1 withdrawn")
            return pack("sourced", url, name)
        return pack("sourced", ESDC, "ESDC: 2026 matching grant of $3, $2 or $1 per $1 contributed")
    if v == "49":
        return pack("sourced", ESDC, "ESDC: grants and bonds paid until the end of the year the beneficiary turns 49")
    if v == "59":
        if "between 50 and 59" in cl or "50 and 59" in c:
            return pack("sourced", WD, "ESDC: repayment window from age 50 to 59 when DTC approval was lost")
        return pack("sourced", LIMITS, "CRA: contributions allowed until the end of the year the beneficiary turns 59")
    if v == "60":
        if "eligibility" in cl or "under 60" in cl:
            return pack("sourced", ELIG_R, "CRA: a plan can be opened for a person under 60, until the end of the year they turn 59")
        return pack("sourced", WD, "ESDC: withdrawals must start by the end of the year the beneficiary turns 60; repayment rules change at that age")
    if v == "50":
        return pack("sourced", WD, "ESDC: ages 50 to 59 change which years of grant and bond are repayable after DTC approval is lost")
    if v == "51":
        return pack("sourced", WD, "ESDC example: in the year the beneficiary turns 51 the repayment window is nine years")
    if v == "17":
        return pack("sourced", ESDC, "ESDC: the beneficiary files a return every year beginning in the year they turn 17")
    if v == "18":
        if "majority" in cl:
            return pack("sourced", APPLY_R, "ESDC: age of majority for who can open a plan is 18 or 19, by province")
        return pack("sourced", ESDC, "ESDC: parents' income is used until the end of the year the beneficiary turns 18")
    if v == "19":
        if "majority" in cl:
            return pack("sourced", APPLY_R, "ESDC: age of majority for who can open a plan is 18 or 19, by province")
        return pack("sourced", ESDC, "ESDC: from the year the beneficiary turns 19, income is the beneficiary's plus a spouse's")
    if v == "10":
        if any(w in cl for w in ("withdraw", "repay", "holdback", "death", "closure", "assistance", "paid in the last", "preceding")):
            if "cra" in cl and "esdc" not in cl:
                return pack("sourced", CRA_GB, "CRA: assistance holdback is grants and bonds paid in the preceding 10 years")
            return pack("sourced", WD, "ESDC: repayment looks back 10 years of grants and bonds")
        return pack("sourced", ESDC, "ESDC: unused grant and bond entitlements carry forward for 10 years")
    return None


EI_DERIVED = {
    "$728.75", "$437.25", "$1,325",
    "$440", "$264", "$550", "$330",
    "$15,400", "$16,104", "$19,250", "$20,130",
    "$25,515", "$26,657", "$9,240", "$6,160",
    "$11,550", "$7,700", "$15,295", "$10,220",
    "$880", "$704", "$1,142",
    "$22,000", "$22,770", "$29,160", "$30,153",
    "$8,250", "$27,500", "$28,380",
    "$10,935", "$36,450", "$37,592",
    "58.33", "58.333", "58.39", "58",
    "60%", "0.55", "0.33",
}
EI_EXAMPLE = {"$800", "$1,000", "$41,600", "$52,000"}


def classify_ei(v, c):
    cl = c.lower()
    if v in EI_EXAMPLE:
        return pack("example", note="Labelled example earnings. Not a Service Canada payment.")
    if v in EI_DERIVED:
        return pack(
            "derived",
            note="Our arithmetic in qa/figs/2026-11-30/draft-b/model.py: weekly = earnings x 0.55 or 0.33 (or the published $729/$437 at the ceiling); totals = weeks x weekly; break-even = 35 x standard weekly / extended weekly. $1,325 = 68900/52; $728.75 and $437.25 are 55% and 33% of that, distinct from the $729 and $437 Service Canada prints.",
        )
    if v in {"55%", "33%"}:
        return pack("sourced", AMOUNT, "Service Canada: 55% for maternity and standard parental benefits, 33% for extended")
    if v in {"$729", "$437"}:
        return pack("sourced", AMOUNT, "Service Canada: 2026 weekly maximums of $729 and $437")
    if v == "$68,900":
        return pack("sourced", MIE, "CRA: 2026 maximum insurable earnings of $68,900")
    if v == "$25,921":
        return pack("sourced", AMOUNT, "Service Canada: family supplement if annual net family income is $25,921 or less")
    if v in {"15", "35", "40", "61", "69", "78"}:
        return pack("sourced", OFFER, "Service Canada: maternity and parental week limits and the 52- and 78-week windows")
    if v == "52":
        if any(w in cl for w in ("divided", "over 52", "by 52", "gives $1,325")):
            return pack("derived", note="Divisor of 52 used to turn the annual maximum insurable earnings into a weekly amount. model.py")
        if any(w in cl for w in ("hour", "insured", "before the claim", "qualify", "600")):
            return pack("sourced", ELIG_E, "Service Canada: 600 insured hours in the 52 weeks before the claim")
        return pack("sourced", OFFER, "Service Canada: standard parental benefits are taken within 52 weeks")
    if v == "12":
        if "month" in cl:
            return pack("sourced", OFFER, "Service Canada: the standard window is 52 weeks, described as 12 months")
        return pack("sourced", ELIG_E, "Service Canada: maternity benefits can start as early as 12 weeks before the due date or birth")
    if v == "18":
        if "month" in cl:
            return pack("sourced", OFFER, "Service Canada: the extended window is 78 weeks, described as 18 months")
        return pack("sourced", AMOUNT, "Service Canada: family supplement requires at least one child under 18")
    if v in {"14", "22"}:
        return pack("sourced", AMOUNT, "Service Canada: best weeks used in the average are between 14 and 22")
    if v == "17":
        return pack("sourced", ELIG_E, "Service Canada: maternity benefits cannot be paid more than 17 weeks after the due date or birth")
    if v == "4":
        return pack("sourced", APPLY_E, "Service Canada: applying more than 4 weeks after the last day of work may cost benefits")
    if v == "28":
        return pack("sourced", AFTER, "Service Canada: first payment about 28 days after you apply")
    if v == "20":
        return pack("sourced", SPECIAL, "Service Canada: pregnancy ending before week 20, or in week 20 or later")
    if v == "600":
        return pack("sourced", ELIG_E, "Service Canada: 600 insured hours to qualify")
    if v == "40%":
        return pack("sourced", ELIG_E, "Service Canada: regular weekly earnings must have fallen by more than 40%")
    return None


def run(slug, fn):
    path = ROOT / "content" / "figures" / f"{slug}.json"
    data = json.loads(path.read_text())
    missed = []
    for fig in data["figures"]:
        v = norm(fig["value"])
        spec = fn(v, fig["context"])
        if spec is None:
            missed.append((fig["value"], fig["context"][:140]))
            continue
        apply(fig, spec)
    path.write_text(json.dumps(data, indent=2) + "\n")
    print(slug, "rows", len(data["figures"]), "unclassified", len(missed))
    for val, ctx in missed:
        print("  MISS", val, "|", ctx.replace("\n", " "))


if __name__ == "__main__":
    run("rdsp-grants-bonds-canada", classify_rdsp)
    run("maternity-parental-benefits-standard-vs-extended", classify_ei)
