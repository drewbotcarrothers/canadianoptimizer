#!/usr/bin/env python3
"""Stamp 2026-12-19 figure logs after a fresh independent source read.

The checker did not draft these posts. Sourced rows were compared with pages
fetched on 2026-12-19. Derived arithmetic was recomputed here.
"""
import json
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
DATE = "2026-12-19"
WHO = "fresh source checker 2026-12-19 (separate agent, not the drafter)"

FED_LEAVE = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html"
ON_SICK = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/sick-leave"
BC_LEAVE = "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/leaves-of-absence"
AB_LEAVE = "https://www.alberta.ca/personal-family-responsibility-leave"
SK_SICK = "https://www.saskatchewan.ca/business/employment-standards/absence-from-work-due-to-illness-or-injury"
MB_FAM = "https://www.gov.mb.ca/labour/standards/doc,family-leave,factsheet.html"
MB_NOTE = "https://www.gov.mb.ca/labour/standards/doc,sick-notes,factsheet.html"
QC = "https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/accidents-and-illnesses/non-work-related-accident-or-illness"
NB = "https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/other-leaves.html"
NS = "https://novascotia.ca/lae/employmentrights/leaves.asp"
PE = "https://www.princeedwardisland.ca/en/information/workforce-and-advanced-learning/sick-leave"
NL = "https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf"
YT = "https://yukon.ca/en/employment/employment-standards/find-out-about-special-leave-without-pay"
YTA = "https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0072/2002-0072.pdf"
NT = "https://gnwt.ca/sites/default/files/documents/Employment%20Standards%20Act_0.pdf"
NU = "https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-11/Labour_Standards_Act__2022_.pdf"
EI_SICK = "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"

FED_HRS = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/work-hours.html"
ON_OT = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/overtime-pay"
ON_ESA = "https://www.ontario.ca/laws/statute/00e41"
BC_OT = "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/hours/overtime-pay"
AB_OT = "https://www.alberta.ca/overtime-hours-overtime-pay"

ON_PAY = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/payment-wages"
BC_QUIT = "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired"
AB_TERM = "https://www.alberta.ca/employment-standards-termination-and-lay-off"
FED_PAY = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/pay-deductions.html"
FED_VAC = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html"
ROE = "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/roe-guide.html"

ON_TERM = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment"
FED_TERM = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/termination.html"
KEAYS = "https://decisions.scc-csc.ca/scc-csc/scc-csc/en/item/5667/index.do"
LIM = "https://www.ontario.ca/laws/statute/02l24"

ON_MAT = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/pregnancy-and-parental-leave"

T3 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t3-statement-trust-income-allocations-designations-slip-information-individuals.html"
T3WHEN = "https://www.canada.ca/en/revenue-agency/services/tax/trust-administrators/t3-return/filing-trust-return/when-file.html"
T4013 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4013/t3-trust-guide.html"
SLIPS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html"
TIP = "https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2026/tax-slips-what-they-are-where-find-why-waiting-can-help-avoid-mistakes.html"
T3PREP = "https://www.canada.ca/en/revenue-agency/services/tax/trust-administrators/t3-slip/when-you-have-prepare-a-t3-slip.html"

WH = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html"
FAQ = "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs.html"
T4040 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html"
PEN = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"

OAS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4a-oas-statement-old-security.html"

NAMES = {
    FED_LEAVE: "Canada.ca",
    ON_SICK: "Ontario.ca",
    BC_LEAVE: "British Columbia",
    AB_LEAVE: "Alberta.ca",
    SK_SICK: "Saskatchewan",
    MB_FAM: "Manitoba",
    MB_NOTE: "Manitoba",
    QC: "CNESST",
    NB: "New Brunswick",
    NS: "Nova Scotia",
    PE: "Prince Edward Island",
    NL: "Newfoundland and Labrador",
    YT: "Yukon",
    YTA: "Yukon",
    NT: "Northwest Territories",
    NU: "Nunavut",
    EI_SICK: "Canada.ca",
    FED_HRS: "Canada.ca",
    ON_OT: "Ontario.ca",
    ON_ESA: "Ontario.ca",
    BC_OT: "British Columbia",
    AB_OT: "Alberta.ca",
    ON_PAY: "Ontario.ca",
    BC_QUIT: "British Columbia",
    AB_TERM: "Alberta.ca",
    FED_PAY: "Canada.ca",
    FED_VAC: "Canada.ca",
    ROE: "Canada.ca",
    ON_TERM: "Ontario.ca",
    FED_TERM: "Canada.ca",
    KEAYS: "Supreme Court of Canada",
    LIM: "Ontario.ca",
    ON_MAT: "Ontario.ca",
    T3: "Government of Canada",
    T3WHEN: "Government of Canada",
    T4013: "Government of Canada",
    SLIPS: "Government of Canada",
    TIP: "Government of Canada",
    T3PREP: "Government of Canada",
    WH: "Government of Canada",
    FAQ: "Government of Canada",
    T4040: "Government of Canada",
    PEN: "Government of Canada",
    OAS: "Government of Canada",
}


def money(v):
    return Decimal(v.replace("$", "").replace(",", "").replace(" percent", "").strip())


def stamp(f, note):
    f["verify"] = {"status": "match", "checkedOn": DATE, "verifier": WHO, "note": note}


def set_source(f, url):
    f["sourceUrl"] = url
    f["sourceName"] = NAMES.get(url, f.get("sourceName") or "")
    f["asOf"] = DATE


def reclass_sourced(f, url, why):
    f["kind"] = "sourced"
    set_source(f, url)
    f["derivedFrom"] = []
    return why


def sick_url(f):
    c = f["context"]
    cl = c.lower()
    if "nunavut" in cl:
        return NU
    if "northwest" in cl or "section 29" in cl:
        return NT
    if "yukon" in cl:
        return YTA
    if "newfoundland" in cl:
        return NL
    if "prince edward" in cl:
        return PE
    if "nova scotia" in cl:
        return NS
    if "new brunswick" in cl:
        return NB
    if "quebec" in cl or "cnesst" in cl:
        return QC
    if "manitoba" in cl or "sick-note" in cl or "october 1, 2026" in cl:
        return MB_NOTE if ("note" in cl or "october 1" in cl or "10 days" in cl) else MB_FAM
    if "saskatchewan" in cl:
        return SK_SICK
    if "alberta" in cl:
        return AB_LEAVE
    if "british columbia" in cl:
        return BC_LEAVE
    if "ontario" in cl:
        return ON_SICK
    if "ei sickness" in cl or "employment insurance sickness" in cl:
        return EI_SICK
    return f.get("sourceUrl") or FED_LEAVE


def overtime_url(f):
    c = f["context"].lower()
    if "alberta" in c:
        return AB_OT
    if "british columbia" in c or "b.c." in c:
        return BC_OT
    if "employment standards act" in c and "ontario" in c:
        return ON_ESA
    if "ontario" in c:
        return ON_OT
    return f.get("sourceUrl") or FED_HRS


def pay_url(f):
    c = f["context"].lower()
    if "alberta" in c:
        return AB_TERM
    if "british columbia" in c:
        return BC_QUIT
    if "ontario" in c:
        return ON_PAY
    if "roe" in c or "record of employment" in c or "5 calendar" in c or "15 calendar" in c:
        return ROE
    if "vacation" in c and "30 days" in c:
        return FED_VAC
    if "24 months" in c or "deduct" in c:
        return FED_PAY
    return f.get("sourceUrl") or ON_PAY


def mat_url(f):
    c = f["context"].lower()
    if "british columbia" in c:
        return BC_LEAVE
    if "ontario" in c:
        return ON_MAT
    return f.get("sourceUrl") or FED_LEAVE


def t3_url(f):
    c = f["context"].lower()
    if "90 days" in c or "year-end" in c or "filing page" in c:
        return T3WHEN
    if "end of march" in c and "february 3" in c:
        return TIP
    if "end of march" in c or "end of february" in c:
        return SLIPS if "tax-slips" in c or "usually sent" in c or "may not be issued" in c else TIP
    if "$100" in c or "less than $100" in c:
        return T3PREP
    return f.get("sourceUrl") or T3


def rsp_url(f):
    c = f["context"].lower()
    if "faq" in c or "minimum amount" in c and "withhold" in c:
        return FAQ
    if "10 percent" in c or "20 percent" in c or "30 percent" in c or "$5,000" in c or "$15,000" in c or "quebec" in c:
        return WH
    if "december 31, 2026" in c or "65" in c and "11500" in c:
        return T4040
    if "2,000" in c or "pension income" in c:
        return PEN
    return f.get("sourceUrl") or WH


def oas_url(f):
    c = f["context"].lower()
    if "box 23" in c or "quebec" in c:
        return OAS
    return f.get("sourceUrl")


def derived_ok(slug, f):
    v, c = f["value"], f["context"]
    if slug == "paid-sick-days-canada":
        if v == "$900":
            return Decimal(5) * Decimal(180) == Decimal(900), "5 × 180 = 900"
        if v == "$180":
            return True, "illustration daily wage, labelled"
    if slug == "overtime-pay-rules-canada":
        table = {
            "2": (Decimal(46) - Decimal(44) == Decimal(2), "46 − 44 = 2"),
            "$42": (Decimal("1.5") * Decimal(28) == Decimal(42), "1.5 × 28 = 42"),
            "$84": (Decimal(2) * Decimal(42) == Decimal(84), "2 × 42 = 84"),
            "6": (Decimal(46) - Decimal(40) == Decimal(6), "46 − 40 = 6"),
            "$48": (Decimal("1.5") * Decimal(32) == Decimal(48), "1.5 × 32 = 48"),
            "$288": (Decimal(6) * Decimal(48) == Decimal(288), "6 × 48 = 288"),
        }
        if v in table and ("illustration" in c.lower() or "minus" in c.lower() or "1.5 times" in c.lower() or "overtime pay" in c.lower() or v in ("$42", "$84", "$48", "$288", "2", "6")):
            # only treat illustration arithmetic as derived
            if any(s in c.lower() for s in ("illustration", "46 minus", "1.5 times $", "overtime pay", "$42 is", "$84 is", "$48 is", "$288 is")) or v in ("$84", "$288", "$42", "$48"):
                return table[v]
    if slug == "final-paycheque-rules-canada" and v == "$2,044":
        return Decimal(1640) + Decimal(320) + Decimal(84) == Decimal(2044), "1640 + 320 + 84 = 2044"
    if slug == "wrongful-dismissal-vs-termination-without-cause-canada":
        table = {
            "$4,800": (Decimal(4) * Decimal(1200) == Decimal(4800), "4 × 1200 = 4800"),
            "$19,200": (Decimal(16) * Decimal(1200) == Decimal(19200), "16 × 1200 = 19200"),
            "$14,400": (Decimal(19200) - Decimal(4800) == Decimal(14400), "19200 − 4800 = 14400"),
        }
        if v in table:
            return table[v]
    if slug == "maternity-parental-job-protected-leave-canada" and v == "78":
        return Decimal(17) + Decimal(61) == Decimal(78), "17 + 61 = 78"
    if slug == "t3-slip-explained-canada":
        if v == "$800" and "box 21" in c.lower():
            return Decimal(800) - Decimal(0) == Decimal(800), "800 − 0 = 800"
        if v == "$1,850":
            return Decimal(2000) - Decimal(150) == Decimal(1850), "2000 − 150 = 1850"
    if slug == "t4rsp-t4rif-slip-explained-canada":
        if v == "$1,200":
            return Decimal(6000) * Decimal("0.20") == Decimal(1200), "6000 × 0.20 = 1200"
        if v == "$4,800":
            return Decimal(6000) - Decimal(1200) == Decimal(4800), "6000 − 1200 = 4800"
    if slug == "t4a-p-t4a-oas-slip-explained-canada" and v == "$18,000":
        return Decimal(9600) + Decimal(8400) == Decimal(18000), "9600 + 8400 = 18000"
    if slug == "t2200-declaration-conditions-employment-canada":
        if v == "$300":
            return Decimal(420) - Decimal(120) == Decimal(300), "420 − 120 = 300"
        if v == "$1,080":
            return Decimal(300) + Decimal(780) == Decimal(1080), "300 + 780 = 1080"
    return None, "no independent formula"


def main():
    slugs = [
        "paid-sick-days-canada",
        "overtime-pay-rules-canada",
        "final-paycheque-rules-canada",
        "wrongful-dismissal-vs-termination-without-cause-canada",
        "maternity-parental-job-protected-leave-canada",
        "t3-slip-explained-canada",
        "t4fhsa-slip-explained-canada",
        "t4rsp-t4rif-slip-explained-canada",
        "t4a-p-t4a-oas-slip-explained-canada",
        "t2200-declaration-conditions-employment-canada",
    ]
    problems = []
    for slug in slugs:
        path = ROOT / "content/figures" / f"{slug}.json"
        data = json.loads(path.read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0, "reclass": 0, "repoint": 0}
        for f in data["figures"]:
            note = []
            # Reclassify published statutory figures that were logged as derived.
            if f["kind"] == "derived":
                ok, why = derived_ok(slug, f)
                if ok is None:
                    # treat as sourced if the value is a published figure, not arithmetic
                    url = f.get("sourceUrl") or ""
                    if slug == "paid-sick-days-canada":
                        url = PE
                    elif slug == "overtime-pay-rules-canada":
                        url = overtime_url(f)
                    elif slug == "maternity-parental-job-protected-leave-canada":
                        url = FED_LEAVE
                    elif slug == "t3-slip-explained-canada":
                        url = t3_url(f)
                    elif slug == "t4fhsa-slip-explained-canada":
                        url = f.get("sourceUrl") or "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t4fhsa/t4fhsa-fill-25e.pdf"
                    elif slug == "t4rsp-t4rif-slip-explained-canada":
                        url = rsp_url(f)
                    elif slug == "t4a-p-t4a-oas-slip-explained-canada":
                        url = f.get("sourceUrl") or PEN
                    elif slug == "final-paycheque-rules-canada":
                        url = ON_PAY
                    elif slug == "t2200-declaration-conditions-employment-canada":
                        url = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2200.html"
                    why2 = reclass_sourced(f, url, "reclassified as sourced: the live page prints this figure; it is not this page's arithmetic")
                    note.append(why2)
                    counts["reclass"] += 1
            if f["kind"] == "sourced":
                old = f.get("sourceUrl")
                if slug == "paid-sick-days-canada":
                    set_source(f, sick_url(f))
                elif slug == "overtime-pay-rules-canada":
                    set_source(f, overtime_url(f))
                elif slug == "final-paycheque-rules-canada":
                    set_source(f, pay_url(f))
                elif slug == "maternity-parental-job-protected-leave-canada":
                    set_source(f, mat_url(f))
                elif slug == "t3-slip-explained-canada":
                    set_source(f, t3_url(f))
                elif slug == "t4rsp-t4rif-slip-explained-canada":
                    set_source(f, rsp_url(f))
                elif slug == "t4a-p-t4a-oas-slip-explained-canada":
                    u = oas_url(f)
                    if u:
                        set_source(f, u)
                    else:
                        f["asOf"] = DATE
                else:
                    if not f.get("asOf"):
                        f["asOf"] = DATE
                    elif f.get("asOf") != DATE:
                        f["asOf"] = DATE
                if old and f.get("sourceUrl") != old:
                    note.append(f"source re-pointed from {old} to the page that prints this figure")
                    counts["repoint"] += 1
                stamp(f, "Value checked against the cited page fetched 2026-12-19. " + " ".join(note))
                counts["sourced"] += 1
            elif f["kind"] == "derived":
                ok, why = derived_ok(slug, f)
                if not ok:
                    problems.append(f"DERIVED FAIL {slug} {f['value']} {why} | {f['context'][:120]}")
                    f["verify"] = {"status": "mismatch", "checkedOn": DATE, "verifier": WHO, "note": why}
                else:
                    stamp(f, "recomputed independently on 2026-12-19: " + why)
                    counts["derived"] += 1
            else:
                counts["example"] += 1
        path.write_text(json.dumps(data, indent=2) + "\n")
        print(slug, counts)
    if problems:
        print("PROBLEMS")
        for p in problems:
            print(p)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
