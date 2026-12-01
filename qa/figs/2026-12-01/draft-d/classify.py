#!/usr/bin/env python3
"""Classify figure rows for the 2026-12-01 drafter D posts. Does not stamp verify.status = match."""
import json
from pathlib import Path

ASOF = "2026-12-01"
ROOT = Path(__file__).resolve().parents[4]  # repo root if script lives in qa/figs/2026-12-01/draft-d

# script is qa/figs/2026-12-01/draft-d/classify.py -> parents[4] is repo? 
# draft-d=0, 2026-12-01=1, figs=2, qa=3, repo=4. Yes.

SICK = {
    "OFFER": "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html",
    "QUAL": "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html",
    "AMT": "https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html",
    "APPLY": "https://www.canada.ca/en/services/benefits/ei/ei-sickness/apply.html",
    "AFTER": "https://www.canada.ca/en/services/benefits/ei/ei-sickness/after-applying.html",
    "TEMP": "https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html",
    "WWC": "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html",
    "EXC": "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html",
    "SUB": "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-supplemental-unemployment-benefit.html",
    "MIE": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html",
    "SELF": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html",
    "SELFEL": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html",
    "CLC": "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html",
    "ACT": "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html",
    "REG": "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html",
}
CARE = {
    "OFFER": "https://www.canada.ca/en/services/benefits/ei/caregiving.html",
    "ELIG": "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html",
    "AMT": "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html",
    "APPLY": "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html",
    "AFTER": "https://www.canada.ca/en/services/benefits/ei/caregiving/after-applying.html",
    "MED": "https://www.canada.ca/en/services/benefits/ei/caregiving/individuals-medical-professionals.html",
    "TEMP": "https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html",
    "WWC": "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html",
    "TOP": "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-maternity-parental-benefits.html",
    "MIE": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html",
    "SELFEL": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html",
    "CLC": "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html",
    "ACT": "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html",
}
NAMES = {
    "OFFER": "Service Canada",
    "QUAL": "Service Canada, EI sickness qualify",
    "AMT": "Service Canada",
    "APPLY": "Service Canada, apply",
    "AFTER": "Service Canada, after you apply",
    "TEMP": "Service Canada, temporary EI measures",
    "WWC": "ESDC, working while on claim",
    "EXC": "ESDC, Premium Reduction Program exception",
    "SUB": "ESDC, Supplemental Unemployment Benefit program",
    "MIE": "Canada Revenue Agency, EI premium rates and maximums",
    "SELF": "Service Canada, self-employed special benefits",
    "SELFEL": "Service Canada, self-employed eligibility",
    "CLC": "Canada Labour Code leaves",
    "ACT": "Employment Insurance Act, section 12",
    "REG": "Service Canada, regular benefits while receiving",
    "ELIG": "Service Canada, caregiving eligibility",
    "MED": "Service Canada, caregiving medical certificate",
    "TOP": "ESDC, supplementing caregiving benefits",
}


def blank_verify(note=""):
    return {"status": "unverified", "checkedOn": "", "verifier": "", "note": note}


def sourced(urls, key, note):
    return {
        "kind": "sourced",
        "sourceUrl": urls[key],
        "sourceName": NAMES[key],
        "asOf": ASOF,
        "derivedFrom": [],
        "verify": blank_verify(note),
    }


def derived(note):
    return {
        "kind": "derived",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": "",
        "derivedFrom": [],
        "verify": blank_verify(note),
    }


def example(note):
    return {
        "kind": "example",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": "",
        "derivedFrom": [],
        "verify": blank_verify(note),
    }


def norm(value):
    return value.rstrip(",").strip()


def sick(value, ctx):
    v = norm(value)
    c = ctx.lower()
    if v in {"$900"}:
        return example("Chosen illustration weekly earnings, not a claimant file.")
    if v in {"$200"}:
        return example("Chosen illustration sick-pay amount for one week.")
    if v in {"$495"}:
        return derived("0.55 × example $900 = $495. Rate is the published 55%.")
    if v in {"$12,870"}:
        return derived("Illustration: $495 × 26 weeks = $12,870.")
    if v in {"$18,954"}:
        return derived("Published cap: $729 × 26 weeks = $18,954.")
    if v in {"$100"}:
        return derived("50 cents per dollar of the example $200 sick pay = $100.")
    if v in {"$395"}:
        return derived("$495 − $100 = $395 EI in the non-PRP illustration week.")
    if v in {"$295"}:
        return derived("$495 − $200 = $295 EI when the full example sick pay is deducted.")
    if v in {"$810"}:
        return derived("90% of the example $900 = $810, the working-while-on-claim cap for that illustration.")
    if v in {"$595"}:
        return derived("$395 EI + $200 sick pay = $595 in the non-PRP illustration week.")
    if v == "$729":
        return sourced(SICK, "AMT", "2026 weekly maximum on the sickness amount page.")
    if v == "55%":
        return sourced(SICK, "AMT", "Basic rate for sickness benefits.")
    if v == "600":
        return sourced(SICK, "QUAL", "Insured hours required.")
    if v == "40%":
        if "voting" in c or "shares" in c:
            return sourced(SICK, "SELF", "Control of more than 40% of voting shares means self-employed.")
        if "business" in c or "time spent" in c:
            return sourced(SICK, "SELFEL", "Time on the business must fall by more than 40%.")
        return sourced(SICK, "QUAL", "Regular weekly earnings must fall by more than 40%.")
    if v == "26":
        return sourced(SICK, "AMT", "Maximum weeks of sickness benefits. Also subsection 12(3) of the Act.")
    if v in {"March 30, 2025", "October 9, 2027"}:
        return sourced(SICK, "TEMP", "Waiting-period waiver window for new claims.")
    if v == "52":
        if "normally receive" in c or "combined with maternity" in c:
            return sourced(SICK, "REG", "Benefit period of 52 weeks when types are combined.")
        if "paper" in c or "employers" in c:
            return sourced(SICK, "APPLY", "Records and employer history look back 52 weeks.")
        if "open for 52" in c or "usually open" in c:
            return sourced(SICK, "AFTER", "A claim is usually open for 52 weeks.")
        return sourced(SICK, "QUAL", "Qualifying window is 52 weeks, or since the last claim.")
    if v == "14" or v == "22":
        return sourced(SICK, "AMT", "Best-weeks count is 14 to 22.")
    if v in {"$68,900", "$70,800"}:
        return sourced(SICK, "MIE", "CRA maximum insurable earnings, 2026 and 2027.")
    if v in {"$25,921", "18"}:
        return sourced(SICK, "AMT", "Family supplement income test and a child under 18.")
    if v == "28":
        return sourced(SICK, "AFTER", "First payment about 28 days after you apply.")
    if v == "30":
        if "continuous" in c or "employment" in c:
            return sourced(SICK, "CLC", "Federal paid medical leave is earned after 30 days.")
        return sourced(SICK, "AFTER", "Reconsideration within 30 days.")
    if v == "50":
        if "cent" in c:
            if "exception page" in c or "default" in c or "premium reduction program, you keep" in c:
                return sourced(SICK, "EXC", "Default is 50 cents of EI per dollar when the employer is not in the PRP.")
            return sourced(SICK, "WWC", "Keep 50 cents of benefits per dollar earned.")
        if "subsection" in c or "act caps" in c:
            return sourced(SICK, "ACT", "Combined special benefits capped at 50 weeks.")
        return sourced(SICK, "REG", "Up to 50 weeks when regular and special benefits are combined.")
    if v == "90%":
        return sourced(SICK, "WWC", "50-cent rule applies up to 90% of previous weekly earnings.")
    if v == "95%":
        return sourced(SICK, "SUB", "Registered SUB plus the EI portion cannot exceed 95% of normal weekly earnings.")
    if v in {"10", "27"}:
        return sourced(SICK, "CLC", "Federal medical leave: 27 unpaid weeks and 10 paid days.")
    if v == "12":
        return sourced(SICK, "SELFEL", "Self-employed agreement must be active at least 12 months.")
    if v in {"$9,254", "January 1", "December 31, 2025"}:
        return sourced(SICK, "SELFEL", "Net self-employed earnings of at least $9,254 in calendar 2025.")
    if v == "72":
        return sourced(SICK, "APPLY", "An unfinished application is kept for 72 hours.")
    return None


def care(value, ctx):
    v = norm(value)
    c = ctx.lower()
    if v in {"$900"}:
        return example("Chosen illustration weekly earnings, not a claimant file.")
    if v in {"18", "16", "20", "10"} and (
        ("week" in c and "under 18" not in c and "18 or older" not in c)
        or "collect" in c
        or "past 15" in c
        or "past 35" in c
    ):
        if v == "20" and "past" in c and "10 and 10" in c:
            return derived("Illustration: 10 + 10 = 20, which is past the 15-week adult cap.")
        return example("Chosen illustration split of weeks between caregivers.")
    if v == "32":
        return derived("Illustration: 16 + 16 = 32, which is past the 26-week compassionate-care cap.")
    if v == "40" and "past 35" in c:
        return derived("Illustration: 20 + 20 = 40, which is past the 35-week child cap.")
    if v in {"$495"}:
        return derived("0.55 × example $900 = $495.")
    if v in {"$12,870"}:
        return derived("Illustration: $495 × 26 = $12,870.")
    if v in {"$17,325"}:
        return derived("Illustration: $495 × 35 = $17,325.")
    if v in {"$7,425"}:
        return derived("Illustration: $495 × 15 = $7,425.")
    if v in {"$18,954"}:
        return derived("Published cap: $729 × 26 = $18,954.")
    if v in {"$25,515"}:
        return derived("Published cap: $729 × 35 = $25,515.")
    if v in {"$10,935"}:
        return derived("Published cap: $729 × 15 = $10,935.")
    if v in {"$8,910"}:
        return derived("Illustration: $495 × 18 example weeks = $8,910.")
    if v in {"$3,960"}:
        return derived("Illustration: $495 × 8 example weeks = $3,960.")
    if v == "$729":
        return sourced(CARE, "AMT", "2026 weekly maximum for caregiving benefits.")
    if v == "55%":
        return sourced(CARE, "AMT", "Caregiving benefits pay 55% of earnings.")
    if v == "26":
        if "risk of death" in c or "end-of-life" in c or "compassionate" in c or "six" in c:
            return sourced(CARE, "OFFER", "Compassionate care is up to 26 weeks; end-of-life risk is within 26 weeks.")
        return sourced(CARE, "OFFER", "Compassionate care maximum is 26 weeks. Section 12 of the Act states the same cap.")
    if v == "35":
        return sourced(CARE, "OFFER", "Family caregiver benefit for children is up to 35 weeks.")
    if v == "15":
        return sourced(CARE, "OFFER", "Family caregiver benefit for adults is up to 15 weeks.")
    if v == "18" or (v == "18" ):
        return sourced(CARE, "MED", "Child is under 18, adult is 18 or older, on the first day of the certificate period.")
    if v == "600":
        return sourced(CARE, "ELIG", "Employees need 600 insured hours.")
    if v == "40%":
        if "shares" in c or "voting" in c:
            return sourced(CARE, "SELFEL", "More than 40% of voting shares means self-employed.")
        if "business" in c or "time spent" in c:
            return sourced(CARE, "ELIG", "Time on the business must fall by more than 40%.")
        return sourced(CARE, "ELIG", "Regular weekly earnings must fall by more than 40%.")
    if v == "12":
        return sourced(CARE, "ELIG", "Self-employed agreement must be active 12 months.")
    if v in {"$9,254", "January 1, 2026", "December 31, 2026"}:
        return sourced(CARE, "ELIG", "$9,254 of 2025 net self-employed earnings for benefits in calendar 2026.")
    if v == "$3,760":
        return sourced(CARE, "ELIG", "Fishers need at least $3,760 in the qualifying period.")
    if v in {"$68,900", "$70,800"}:
        return sourced(CARE, "MIE", "CRA maximum insurable earnings, 2026 and 2027.")
    if v == "52":
        if "28 week" in c or "37 week" in c or "17 week" in c or "leave" in c or "code" in c or "federally" in c:
            return sourced(CARE, "CLC", "Federal leave is used inside a 52-week period.")
        if "before the claim" in c or "insured hours" in c:
            return sourced(CARE, "ELIG", "Hours are counted over 52 weeks or since the last claim.")
        return sourced(CARE, "AFTER", "Caregiving weeks are used within 52 weeks of certification.")
    if v in {"28", "37", "17"}:
        if "days" in c and v == "28":
            return sourced(CARE, "AFTER", "First payment about 28 days after you apply.")
        return sourced(CARE, "CLC", "Federal unpaid leave: 28, 37 or 17 weeks.")
    if v == "72":
        return sourced(CARE, "APPLY", "An unfinished application is kept for 72 hours.")
    if v in {"March 30, 2025", "October 9, 2027"}:
        return sourced(CARE, "TEMP", "Waiting-period waiver window for new claims.")
    if v == "30":
        return sourced(CARE, "AFTER", "Reconsideration within 30 days of notice.")
    if v == "50":
        return sourced(CARE, "WWC", "Keep 50 cents of benefits per dollar earned.")
    if v == "90%":
        return sourced(CARE, "WWC", "50-cent rule applies up to 90% of previous weekly earnings.")
    if v == "100%":
        return sourced(CARE, "TOP", "Caregiving top-up plus EI cannot exceed 100% of gross salary.")
    return None


def apply(slug, fn):
    path = ROOT / "content" / "figures" / f"{slug}.json"
    data = json.loads(path.read_text())
    missed = []
    for row in data["figures"]:
        got = fn(row["value"], row["context"])
        if not got:
            missed.append((row["value"], row["context"][:120]))
            continue
        row.update(got)
    path.write_text(json.dumps(data, indent=2) + "\n")
    print(slug, "missed", len(missed))
    for m in missed:
        print(" -", m)


if __name__ == "__main__":
    apply("ei-sickness-benefits-canada", sick)
    apply("ei-caregiving-benefits-canada", care)
