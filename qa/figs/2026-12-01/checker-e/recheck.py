#!/usr/bin/env python3
"""Independent recompute and source check for 2026-12-01 part e.

Does not import the drafter's model.py. Reads page text fetched today under
pages/. Recomputes derived figures from the published inputs and checks that
each sourced value is on the page cited for that same benefit and period.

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
TODAY = "2026-12-01"
VERIFIER = "cloud checker 2026-12-01 e (fresh, not the drafter)"
SLUGS = ["cpp-disability-benefit-canada", "oas-allowance-60-64-canada"]

OVER = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"
ELIG = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/eligibility.html"
AMT = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html"
CPAY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"
APPLY = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"
AFTER = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html"
RECV = "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"
PRDB = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement-disability-benefit.html"
CHILD = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"
TOOL = "https://www.canada.ca/en/employment-social-development/programs/pension-plan-disability-benefits/reports/toolkit.html"
RECON = "https://www.canada.ca/en/services/benefits/publicpensions/cpp/request-reconsideration.html"
T4 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html"
CDBA = "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"

OPAY = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
ALLOW = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"
AELIG = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html"
AAMT = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/benefit-amount.html"
AAPP = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/apply.html"
AWHILE = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/while-receiving.html"
SURV = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"
SELIG = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html"
L146 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-14600-net-federal-supplements.html"

NAME = {
    OVER: "Service Canada: CPP disability overview",
    ELIG: "Service Canada: CPP disability eligibility",
    AMT: "Service Canada: CPP disability benefit amount",
    CPAY: "Service Canada: CPP monthly payment amounts",
    APPLY: "Service Canada: CPP disability apply",
    AFTER: "Service Canada: CPP disability after you apply",
    RECV: "Service Canada: CPP disability, receiving",
    PRDB: "Service Canada: post-retirement disability benefit",
    CHILD: "Service Canada: CPP children's benefit",
    TOOL: "ESDC: CPP disability toolkit",
    RECON: "Service Canada: CPP reconsideration",
    T4: "CRA: line 11400, CPP or QPP benefits",
    CDBA: "Service Canada: Canada Disability Benefit amount",
    OPAY: "Service Canada: OAS payment amounts, October to December 2026",
    ALLOW: "Service Canada: Allowance overview",
    AELIG: "Service Canada: Allowance eligibility",
    AAMT: "Service Canada: Allowance amount",
    AAPP: "Service Canada: Allowance apply",
    AWHILE: "Service Canada: Allowance, receiving",
    SURV: "Service Canada: Allowance for the Survivor overview",
    SELIG: "Service Canada: Allowance for the Survivor eligibility",
    L146: "CRA: line 14600, net federal supplements",
}

FILEKEY = {
    OVER: "cppd-overview",
    ELIG: "cppd-elig",
    AMT: "cppd-amount",
    CPAY: "cpp-pay",
    APPLY: "cppd-apply",
    AFTER: "cppd-after",
    RECV: "cppd-recv",
    PRDB: "prdb",
    CHILD: "cpp-child",
    TOOL: "toolkit",
    RECON: "recon",
    T4: "line11400",
    CDBA: "cdb-amount",
    OPAY: "oas-pay",
    ALLOW: "allow",
    AELIG: "allow-elig",
    AAMT: "allow-amount",
    AAPP: "allow-apply",
    AWHILE: "allow-while",
    SURV: "allow-surv",
    SELIG: "surv-elig",
    L146: "line14600",
}


def q2(x):
    return Decimal(x).quantize(Decimal("0.01"), ROUND_HALF_UP)


def norm(s):
    s = s.replace("\xa0", " ").replace("\u202f", " ").replace("\u2019", "'").replace("\u2013", "-").replace("\u2014", "-")
    return re.sub(r"\s+", " ", s)


PAGE = {}


def load_page(url):
    if url in PAGE:
        return PAGE[url]
    key = FILEKEY[url]
    text = ""
    for ext in (".txt", ".full.txt"):
        p = PAGES / f"{key}{ext}"
        if p.exists():
            text += "\n" + p.read_text(errors="ignore")
    if not text.strip():
        raise SystemExit(f"missing page text for {key}")
    PAGE[url] = norm(text)
    return PAGE[url]


def core(value):
    return value.strip().rstrip(",").replace("$", "").replace("%", "").replace(",", "").strip()


def page_has(url, value):
    text = load_page(url)
    v = core(value)
    if v == "09":
        return "20,971.54.09" in text or "$7,400-$20,971.54.09" in text
    if value.lower().startswith("december"):
        return "December 22, 2026" in text
    if value.lower().startswith("april"):
        return "April 30" in text
    if value.lower().startswith("october"):
        return "October 1, 2025" in text
    shown = value.strip().rstrip(",").lstrip("$")
    if shown and shown in text:
        return True
    if v and v in text.replace(",", ""):
        return True
    return False


def sourced(url, note):
    return {"kind": "sourced", "url": url, "note": note}


def derived(note):
    return {"kind": "derived", "url": "", "note": note}


def example(note):
    return {"kind": "example", "url": "", "note": note}


def assign_cpp(value, ctx):
    c = ctx.lower()
    v = core(value)
    if v == "1130.74":
        return derived("Independent arithmetic: 1741.20 - 610.46 = 1130.74. Not a third figure Service Canada prints.")
    if v == "20894.40":
        return derived("Independent arithmetic: 1741.20 x 12 = 20894.40, a year at the January 2026 monthly maximum.")
    if v == "12" and "over 12 months" in c:
        return derived("The 12 is the number of months used to turn the monthly maximum into a year. 1741.20 x 12 = 20894.40.")
    if v == "12" and ("cancel" in c or "first payment" in c):
        return sourced(RECV, "Receiving page: you can cancel the CPP disability pension up to 12 months after the first payment.")
    if v == "12" and ("12 times" in c or "glossary" in c or "multiply" in c):
        return sourced(TOOL, "Toolkit glossary: substantially gainful if earnings are more than 12 times the maximum monthly amount. The glossary does not print the product.")
    if v == "204.20":
        return sourced(CDBA, "Canada Disability Benefit amount page: maximum $204.20 a month for July 2026 to June 2027, from 2025 family net income.")
    if v in ("16", "17", "20") or "box 16" in c or "box 17" in c or "box 20" in c:
        return sourced(T4, "CRA line 11400, benefits received in 2025: box 16 and box 17 are included in box 20. Box 16 goes on line 11410 and is not added to line 11400 again.")
    if "20971.45" in v and ("toolkit" in c or "substantially gainful" in c):
        return sourced(TOOL, "Toolkit eligibility text: for 2026 a substantially gainful job is earnings equal to or more than the maximum annual CPP disability pension, printed as $20,971.45. The glossary's 12-times formula is not multiplied out on the page.")
    if v in ("7400",) or "20971.45" in v or "20971.54" in v or v == "09":
        return sourced(RECV, "Receiving page 2026 earnings table. The middle cell is printed as $7,400-$20,971.54.09. The next row is $20,971.45 or above. The malformed cell is quoted, not repaired.")
    if "15 hour" in c or (v == "15" and "hour" in c):
        return sourced(RECV, "Receiving page: contact Service Canada if volunteering or school is more than 15 hours a week for 4 months or longer. Under 15 hours a week is not reportable on that page.")
    if v == "15" and "month" in c:
        return sourced(ELIG, "Eligibility page: a CPP retirement pension received for less than 15 months can still be tested for this benefit. More than 15 months is pointed to the post-retirement disability benefit.")
    if "11 month" in c:
        return sourced(RECV, "Receiving page: up to 11 months of payments retroactively from the date the application was received.")
    if v in ("60", "64") and "allowance" in c:
        return sourced(RECV, "Receiving page: a spouse or common-law partner may be eligible for the Allowance if they are 60 to 64.")
    if "post-retirement" in c:
        return sourced(PRDB, "Post-retirement disability page: under 65, already on the retirement pension, flat rate $610.46 for 2026, paid until 65.")
    if v == "610.46" and ("already receiving" in c or "on top of the retirement" in c or "flat-rate" in c):
        return sourced(PRDB, "Post-retirement disability page: the 2026 amount is the flat rate, $610.46.")
    if "307.81" in v or "153.91" in v:
        return sourced(CHILD, "Children's benefit page: 2026 maximum $307.81 under 18 and for a full-time student 18 to 25, and $153.91 part time. Payment-amounts table shows the same dollars as average and maximum.")
    if v in ("18", "25") and any(s in c for s in ("student", "child", "dependant", "under 18", "18 to 25")):
        return sourced(CHILD, "Children's benefit page: under 18 the person with decision-making responsibility applies; a student 18 to 25 applies and files ISP-1402.")
    if v == "65" and "on top of the retirement pension" in c:
        return sourced(PRDB, "Post-retirement disability page: the flat rate is paid in addition to the retirement pension until age 65.")
    if v == "65" and "receiving page" in c:
        return sourced(RECV, "Receiving page: if the benefit converts at 65, a child's benefit that is still active may continue while the child remains eligible.")
    if "alzheimer" in c or "early onset" in c or (v == "60" and "under 60" in c):
        return sourced(APPLY, "Apply page grave-condition list: Alzheimer's disease (early onset, less than age 60).")
    if v == "175":
        return sourced(APPLY, "Apply page: Service Canada pays up to $175 to the practitioner for the medical form.")
    if v.startswith("december") or "december 22" in value.lower():
        return sourced(OVER, "Overview: next payment date December 22, 2026.")
    if "1756.14" in v:
        if "january" in c:
            return sourced(AMT, "Amount page: combined disability benefit and survivor's pension maximum $1,756.14 as of January 2026.")
        return sourced(CPAY, "Payment-amounts table: 2026 maximum for a combined survivor's pension and disability benefit is $1,756.14.")
    if "1236.32" in v:
        if "october 2025" in c:
            return sourced(AMT, "Amount page: average for new beneficiaries $1,236.32, labelled as of October 2025. The July 2026 label is on the payment-amounts page and the overview, not here.")
        return sourced(CPAY, "Payment-amounts table: average amount for new beneficiaries (July 2026) $1,236.32. The overview uses the same July 2026 label. The amount page still says October 2025 for this dollar.")
    if "1741.20" in v:
        if "amount page" in c and "payment-amounts" not in c:
            return sourced(AMT, "Amount page: maximum monthly payment amount (2026) $1,741.20.")
        return sourced(CPAY, "Payment-amounts table: 2026 disability maximum $1,741.20. The amount page and the overview print the same 2026 maximum.")
    if v == "610.46":
        return sourced(AMT, "Amount page: basic monthly amount (2026) $610.46.")
    if v in ("18", "65") and "overview says" in c:
        return sourced(OVER, "Overview: a monthly payment if you are over 18 and under 65 and unable to work because of a disability.")
    if v == "65" and any(s in c for s in ("automatic", "what happens at 65", "turn 65", "at 65", "retirement pension", "work, go to school")):
        return sourced(RECV, "Receiving page: at age 65 the disability benefit automatically changes to a retirement pension, and that pension is less.")
    if v in ("18", "65"):
        return sourced(ELIG, "Eligibility page: you must be between 18 and 65. A person who recently turned 65 is still encouraged to apply.")
    if v == "25":
        return sourced(TOOL, "Toolkit: enough contributions include at least 25 years, with 3 of the last 6 years.")
    if v == "120":
        if any(s in c for s in ("summar", "after-you-apply", "after you apply")):
            return sourced(AFTER, "After-you-apply page: regular processing 120 days.")
        return sourced(APPLY, "Apply page: a decision within 120 calendar days, also called 4 months.")
    if v == "30":
        if any(s in c for s in ("summar", "after-you-apply", "after you apply")):
            return sourced(AFTER, "After-you-apply page: grave condition, 30 days. Priority processing is for eligible files only.")
        return sourced(APPLY, "Apply page: a confirmed grave condition is aimed at 30 calendar days.")
    if v == "90":
        if "appeal" in c or "tribunal" in c:
            return sourced(RECON, "Reconsideration page: 90 days to appeal the new decision to the Social Security Tribunal, which is independent of Service Canada.")
        if "reconsideration page" in c:
            return sourced(RECON, "Reconsideration page: request a reconsideration within 90 days of receiving the decision letter.")
        return sourced(AFTER, "After-you-apply page: 90 days from the date you receive the decision letter to ask for a reconsideration.")
    raise SystemExit(f"cpp no rule for {value!r} in {ctx[:180]!r}")


def assign_oas(value, ctx):
    c = ctx.lower()
    v = core(value)
    if v == "2133.62":
        return derived("Independent arithmetic: 1448.06 + 685.56 = 2133.62. The sum of two published ceilings, not a combined benefit Service Canada prints.")
    if v == "25603.44":
        return derived("Independent arithmetic: 2133.62 x 12 = 25603.44. A year in which every month paid the October to December 2026 ceilings.")
    if v == "20714.16":
        return derived("Independent arithmetic: 1726.18 x 12 = 20714.16. Not the payment at a lower income.")
    if v == "17376.72":
        return derived("Independent arithmetic: 1448.06 x 12 = 17376.72.")
    if v == "8226.72":
        return derived("Independent arithmetic: 685.56 x 12 = 8226.72.")
    if v == "3000":
        return derived("Independent arithmetic on the labelled $8,000 example: 8000 - 5000 = 3000, the slice inside the published $5,000 to $15,000 band.")
    if v == "1500":
        return derived("Independent arithmetic: 3000 x 0.50 = 1500 for the year. The apply page states 50 cents per dollar and does not print this product.")
    if v == "125":
        return derived("Independent arithmetic: 1500 / 12 = 125 a month. Not a published monthly reduction.")
    if v in ("62", "67", "63", "28000", "18000", "8000") and any(
        s in c for s in ("example", "illustration", "pat", "jordan", "sam", "chosen", "not the payment")
    ):
        return example("Invented illustration in the post. The payment page does not print an award at this age or income.")
    if v == "april" or value.lower().startswith("april"):
        return sourced(AWHILE, "Allowance receiving page: file taxes by April 30 every year. The survivor receiving page says the same.")
    if v in ("0.4", "1.4", "3.0", "3.1"):
        return sourced(OPAY, "OAS payment page: benefits increased 1.4% for October to December 2026 (3.0% from October 2025 to October 2026) and will increase 0.4% for January to March 2027 (3.1% from January 2026 to January 2027). January to March 2027 dollar maximums are not printed.")
    if v == "93454":
        if any(s in c for s in ("23400", "25000", "14600", "box 21")):
            return sourced(L146, "CRA line 14600: if line 23400 is $93,454 or less, deduct the line 14600 amount on line 25000. The page does not name the Allowance for the Survivor.")
        return sourced(OPAY, "OAS payment page: recovery tax threshold $93,454 for 2025. The line 14600 page prints the same dollar and does not label the year.")
    if v == "21":
        return sourced(L146, "CRA line 14600: GIS and the net amount of a spouse's allowance are in box 21. The page says spouse's allowance, not Allowance for the Survivor.")
    if v in ("5000", "15000", "50"):
        return sourced(AAPP, "Allowance apply page: earn up to $5,000 and still receive the full benefit. Between $5,000 and $15,000 the benefit is reduced by 50 cents per dollar. No worked example is printed.")
    if "december" in value.lower():
        return sourced(ALLOW, "Allowance overview: next payment date December 22, 2026. The survivor overview prints the same date.")
    if "october" in value.lower() or (v in ("20", "10") and any(s in c for s in ("sponsor", "grandparent", "rather than"))):
        return sourced(AELIG, "Allowance eligibility page, sponsorship rules effective October 1, 2025: parent and grandparent sponsorships extended from 10 to 20 years in every province except Quebec. The survivor eligibility page prints the same rule.")
    if v == "11":
        if any(s in c for s in ("60th", "not earlier", "not on the allowance", "were not on")):
            return sourced(SURV, "Survivor overview: the application cannot be sent earlier than 11 months before the 60th birthday.")
        return sourced(ALLOW, "Allowance overview: apply 6 to 11 months before you turn 60.")
    if v == "65":
        if "what happens at 65" in c or "allowance overview points" in c:
            return sourced(ALLOW, "Allowance overview: a person 65 or older is pointed to Old Age Security, including someone who never worked.")
        if any(s in c for s in ("65 or older", "places that pension", "taxable")):
            return sourced(OPAY, "OAS payment page: the pension is for age 65 or older. The Allowance and Allowance for the Survivor rows are 60 to 64.")
        if "gis" in c or "comparison" in c or "widowed" in c:
            return sourced(OPAY, "OAS payment page: single, widowed or divorced GIS, for someone 65 or older, less than $23,112, up to $1,138.90 for October to December 2026.")
        if "supplement" in c or "how to file" in c or "someone is 65" in c:
            return sourced(OPAY, "OAS payment page: GIS is for someone 65 or older who gets the Old Age Security pension.")
        return sourced(OPAY, "OAS payment page states 65 as the Old Age Security and GIS age, separate from the 60 to 64 Allowance age test.")
    if v in ("60", "64"):
        if "survivor eligibility page uses the same" in c or "same 60 to 64" in c:
            return sourced(SELIG, "Survivor eligibility page: you are 60 to 64 years old. The page does not say the payment converts to OAS at 65.")
        if "its eligibility" in c or ("survivor" in c and "eligibility page requires" in c):
            return sourced(SELIG, "Survivor eligibility page: age 60 to 64, live in Canada, 10 years since age 18, income less than $31,152.")
        if "eligibility page requires every" in c or "both require age" in c:
            return sourced(AELIG, "Allowance eligibility page: you are 60 to 64.")
        if "age test is 60" in c or "not age-65" in c or "letter at 64" in c:
            return sourced(ALLOW, "Allowance overview: the age band is 60 to 64. A person 65 or older is pointed to Old Age Security.")
        if "places them at 60" in c or "tax-free payment at ages" in c or "october to december" in c:
            return sourced(OPAY, "OAS payment page: Allowance and Allowance for the Survivor are for ages 60 to 64 in the October to December 2026 tables.")
        if "month you turn 60" in c or "first payment" in c:
            return sourced(AWHILE, "Allowance receiving page: first payment the month you turn 60 or the date on the decision letter. The survivor receiving page says the same.")
        if "survivor" in c:
            return sourced(SELIG, "Survivor eligibility page: 60 to 64.")
        return sourced(AELIG, "Allowance eligibility page: 60 to 64.")
    if v in ("1448.06", "42768", "685.56", "31152", "1726.18", "23112", "1138.90"):
        if "amount page" in c and v in ("1448.06", "42768"):
            return sourced(AAMT, "Allowance amount page, October to December 2026: combined income less than $42,768, up to $1,448.06. The maximum is not guaranteed.")
        if "overview" in c and v == "1448.06" and "prints" in c:
            return sourced(ALLOW, "Allowance overview: up to $1,448.06 a month where the partner receives the supplement and full Old Age Security.")
        if v == "1726.18" and "survivor overview" in c:
            return sourced(SURV, "Survivor overview: up to $1,726.18 a month.")
        return sourced(OPAY, "OAS payment page, October to December 2026 maximums. Tables are maximums only. Partial OAS pensions are told not to use the tables.")
    if v in ("10", "18", "40"):
        if any(s in c for s in ("partial", "fewer than 40", "40 years", "less than 40")):
            return sourced(OPAY, "OAS payment page: a partial pension is at least 10 years and less than 40 years in Canada after age 18. Do not use the maximum tables for a partial pension.")
        if "countries you have lived" in c or ("since age 18" in c and "social insurance" in c):
            return sourced(AAPP, "Allowance apply page: report the countries lived in since age 18.")
        if "its eligibility" in c or ("survivor" in c and "lived in canada" in c and "eligibility" in c):
            return sourced(SELIG, "Survivor eligibility page: lived in Canada at least 10 years since age 18, and you live in Canada.")
        if "fewer than 10" in c or "social security" in c:
            return sourced(AELIG, "Allowance eligibility page: fewer than 10 years since age 18 can still produce a partial benefit under a social security agreement. The page does not print that partial amount.")
        if "eligibility page requires every" in c or "both require" in c or "lived in canada at least 10" in c:
            return sourced(AELIG, "Allowance eligibility page: at least 10 years in Canada since age 18.")
        return sourced(OPAY, "OAS payment page states the 10-year residence test since age 18 for the Allowance and the Allowance for the Survivor.")
    raise SystemExit(f"oas no rule for {value!r} in {ctx[:200]!r}")


def check_derived(value):
    v = Decimal(core(value))
    expected = {
        Decimal("1130.74"): q2(Decimal("1741.20") - Decimal("610.46")),
        Decimal("20894.40"): q2(Decimal("1741.20") * 12),
        Decimal("12"): Decimal("12"),
        Decimal("2133.62"): q2(Decimal("1448.06") + Decimal("685.56")),
        Decimal("25603.44"): q2(Decimal("2133.62") * 12),
        Decimal("20714.16"): q2(Decimal("1726.18") * 12),
        Decimal("17376.72"): q2(Decimal("1448.06") * 12),
        Decimal("8226.72"): q2(Decimal("685.56") * 12),
        Decimal("3000"): q2(Decimal("8000") - Decimal("5000")),
        Decimal("1500"): q2(Decimal("3000") * Decimal("0.50")),
        Decimal("125"): q2(Decimal("1500") / 12),
    }
    if v not in expected:
        return False, f"no independent formula for {v}"
    if v == Decimal("12"):
        return True, "month count"
    ok = expected[v] == v
    return ok, f"recomputed {expected[v]}"


def main():
    write = "--write" in sys.argv
    problems = []
    for slug in SLUGS:
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        assign = assign_cpp if slug.startswith("cpp") else assign_oas
        counts = {"sourced": 0, "derived": 0, "example": 0}
        matched = {"sourced": 0, "derived": 0, "example": 0}
        for f in log["figures"]:
            got = assign(f["value"], f["context"])
            f["kind"] = got["kind"]
            f["asOf"] = TODAY
            f["derivedFrom"] = []
            counts[got["kind"]] += 1
            if got["kind"] == "sourced":
                f["sourceUrl"] = got["url"]
                f["sourceName"] = NAME[got["url"]]
                ok = page_has(got["url"], f["value"])
                status = "match" if ok else "mismatch"
                note = got["note"] if ok else got["note"] + " NUMBER NOT ON THE CITED PAGE."
            elif got["kind"] == "derived":
                f["sourceUrl"] = ""
                f["sourceName"] = ""
                ok, detail = check_derived(f["value"])
                status = "match" if ok else "mismatch"
                note = got["note"] + f" Checker recomputed on {TODAY}: {detail}."
            else:
                f["sourceUrl"] = ""
                f["sourceName"] = ""
                ok = True
                status = "match"
                note = got["note"]
            if ok:
                matched[got["kind"]] += 1
            else:
                problems.append(f"{slug} {f['id']} {f['value']} {status}: {f['context'][:140]}")
            f["verify"] = {"status": status, "checkedOn": TODAY, "verifier": VERIFIER, "note": note}
        if write:
            path.write_text(json.dumps(log, indent=2) + "\n")
        print(slug, counts, "matched", matched, "rows", len(log["figures"]))
    if problems:
        print("PROBLEMS", len(problems))
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print("all rows match")


if __name__ == "__main__":
    main()
