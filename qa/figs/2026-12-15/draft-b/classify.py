"""Classify figure rows. Does not stamp verify.status = match."""
import json
from pathlib import Path

FED = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/pay-deductions.html"
FEDNEWS = "https://www.canada.ca/en/employment-social-development/news/2026/03/government-of-canada-raises-the-federal-minimum-wage.html"
ON = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/minimum-wage"
BC = "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/wages/minimum-wage"
AB = "https://www.alberta.ca/minimum-wage"
SK = "https://www.saskatchewan.ca/business/employment-standards/payment-of-wages-payroll-administration-benefits-and-time-sheets/minimum-wage-and-reporting-for-duty-pay"
SKNEWS = "https://www.saskatchewan.ca/government/news-and-media/2026/june/29/protecting-jobs-and-increasing-workers-wages"
MB = "https://www.gov.mb.ca/labour/standards/doc,minimum-wage,factsheet.html"
MBNEWS = "https://news.gov.mb.ca/news/?item=73242"
QC = "https://www.cnesst.gouv.qc.ca/en/working-conditions/wage-and-pay/wages"
NS = "https://novascotia.ca/lae/employmentrights/minimumwage.asp"
NSNEWS = "https://news.novascotia.ca/en/2026/10/01/minimum-wage-rises-17"
NB = "https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/wage-pay.html"
PEI = "https://www.princeedwardisland.ca/sites/default/files/legislation/e06-2-4-minimum_wage_order.pdf"
NL = "https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf"
YT = "https://yukon.ca/en/doing-business/employer-responsibilities/find-minimum-wage-yukon"
NT = "https://www.ece.gov.nt.ca/en/minimum-wage"
NU = "https://www.gov.nu.ca/en/employment-training-and-career-development/labour-and-employment-standards-nunavut"
CLC = "https://laws-lois.justice.gc.ca/eng/acts/l-2/section-239.html"
FEDS = "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html"
ONS = "https://www.ontario.ca/document/your-guide-employment-standards-act-0/sick-leave"
BCS = "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/paid-sick-leave"
ABS = "https://www.alberta.ca/personal-family-responsibility-leave"
SKS = "https://www.saskatchewan.ca/business/employment-standards/absence-from-work-due-to-illness-or-injury"
MBS = "https://web2.gov.mb.ca/laws/statutes/ccsm/e110.php"
QCS = "https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/accidents-and-illnesses/non-work-related-accident-or-illness"
NSS = "https://novascotia.ca/lae/employmentrights/leaves.asp"
NBS = "https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/other-leaves.html"
PEIS = "https://www.princeedwardisland.ca/en/information/workforce-and-advanced-learning/sick-leave"
NLS = "https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf"
YTS = "https://yukon.ca/sites/default/files/cs/cs-special-leave-without-pay-fact-sheet.pdf"
NTS = "https://www.ece.gov.nt.ca/sites/ece/files/resources/2025-09_-employment_standards_fact_sheet.pdf"
NUS = "https://www.gov.nu.ca/en/employment-training-and-career-development/labour-and-employment-standards-nunavut"

NAMES = {
    FED: "Labour Program: pay and minimum wage",
    FEDNEWS: "ESDC news release, federal minimum wage, March 24, 2026",
    ON: "Ontario minimum wage guide",
    BC: "British Columbia minimum wage",
    AB: "Alberta minimum wage",
    SK: "Saskatchewan minimum wage",
    SKNEWS: "Saskatchewan news release, June 29, 2026",
    MB: "Manitoba minimum wage fact sheet",
    MBNEWS: "Manitoba news bulletin, minimum wage to $16.40",
    QC: "CNESST wages",
    NS: "Nova Scotia minimum wage",
    NSNEWS: "Nova Scotia news release, minimum wage rises to $17",
    NB: "New Brunswick minimum wage",
    PEI: "Prince Edward Island Minimum Wage Order",
    NL: "Newfoundland and Labrador, Your Rights at Work",
    YT: "Yukon minimum wage",
    NT: "Northwest Territories minimum wage",
    NU: "Nunavut labour standards",
    CLC: "Canada Labour Code section 239",
    FEDS: "Labour Program leaves",
    ONS: "Ontario sick leave guide",
    BCS: "British Columbia paid sick leave",
    ABS: "Alberta personal and family responsibility leave",
    SKS: "Saskatchewan illness and injury",
    MBS: "Manitoba Employment Standards Code",
    QCS: "CNESST non-work-related illness",
    NSS: "Nova Scotia leaves",
    NBS: "New Brunswick other leaves",
    PEIS: "Prince Edward Island sick leave",
    NLS: "Newfoundland and Labrador, Your Rights at Work",
    YTS: "Yukon special leave without pay fact sheet",
    NTS: "Northwest Territories employment standards fact sheet",
    NUS: "Nunavut labour standards",
}

WEEKLY = {
    "$680.63", "$562.50", "$684.38", "$615.00", "$596.25", "$613.13", "$645.00",
    "$637.50", "$756.38", "$673.13", "$648.75", "$622.50", "$588.75", "$694.13",
}
UNROUNDED = {"$680.625", "$613.125", "$756.375"}
FORMULA = "Hourly general rate × 37.5, rounded half up to the nearest cent. See model.py."


def guess_wage(value, ctx, existing):
    cl = ctx.lower()
    if value == "December 15, 2026":
        return "example", "", "Article review date stated in the text, not a government rate."
    if value == "37.5":
        return "example", "", "Labelled illustration hours, not a statutory work week."
    if value in UNROUNDED or value in WEEKLY:
        return "derived", "", FORMULA
    if "march 24, 2026" in cl or "2.1%" in ctx or (value == "$0.05" and "news release" in cl):
        return "sourced", FEDNEWS, ""
    if "40 cents" in cl or (value in {"40", "$16"} and "bulletin" in cl):
        return "sourced", MBNEWS, ""
    if "$16.75" in ctx or ("news release" in cl and "october 1, 2026 news release" in cl):
        return "sourced", NSNEWS, ""
    if "june 29, 2026" in cl or "equal weight" in cl:
        return "sourced", SKNEWS, ""
    rules = [
        ("prince edward", PEI), ("p.e.i", PEI), ("nunavut", NU), ("yukon", YT),
        ("northwest territories", NT), ("newfoundland", NL), ("new brunswick", NB),
        ("nova scotia", NS), ("manitoba", MB), ("saskatchewan", SK),
        ("british columbia", BC), ("b.c.", BC), ("liquor server", BC),
        ("alberta", AB), ("ontario", ON), ("homeworker", ON), ("wilderness", ON),
        ("hunting", ON), ("student minimum", ON), ("quebec", QC), ("cnesst", QC),
        ("tipped", QC), ("strawberry", QC), ("raspberry", QC), ("federal", FED),
        ("labour program", FED), ("50 cents", FED), ("60 cents", FED),
    ]
    for needle, url in rules:
        if needle in cl:
            return "sourced", url, ""
    if existing:
        return "sourced", existing, ""
    return "sourced", "", "UNMAPPED"


def guess_sick(value, ctx, existing):
    cl = ctx.lower()
    if value == "December 15, 2026":
        return "example", "", "Article review date stated in the text, not a government day count."
    rules = [
        ("prince edward", PEIS), ("nunavut", NUS), ("yukon", YTS),
        ("northwest territories", NTS), ("newfoundland", NLS), ("new brunswick", NBS),
        ("nova scotia", NSS), ("manitoba", MBS), ("division 8.1", MBS),
        ("saskatchewan", SKS), ("british columbia", BCS), ("alberta", ABS),
        ("ontario", ONS), ("october 28, 2024", ONS), ("quebec", QCS), ("cnesst", QCS),
        ("section 239", CLC), ("canada labour code", CLC), ("federal", CLC), ("january 1", CLC),
    ]
    for needle, url in rules:
        if needle in cl:
            return "sourced", url, ""
    if existing:
        return "sourced", existing, ""
    return "sourced", "", "UNMAPPED"


def apply(path, guess):
    data = json.loads(Path(path).read_text())
    bad = []
    counts = {}
    for f in data["figures"]:
        kind, url, note = guess(f["value"], f["context"], f.get("sourceUrl") or "")
        f["kind"] = kind
        f["derivedFrom"] = []
        if kind == "sourced":
            f["sourceUrl"] = url
            f["sourceName"] = NAMES.get(url, "")
            f["asOf"] = "2026-12-15"
            f["verify"] = {
                "status": "unverified",
                "checkedOn": "",
                "verifier": "",
                "note": "Drafter read the page on 2026-12-15. Not stamped match; the fresh checker does that.",
            }
            if not url:
                bad.append((f["value"], f["context"][:180]))
        else:
            f["sourceUrl"] = ""
            f["sourceName"] = ""
            f["asOf"] = ""
            f["verify"] = {"status": "unverified", "checkedOn": "", "verifier": "", "note": note}
        counts[kind] = counts.get(kind, 0) + 1
    Path(path).write_text(json.dumps(data, indent=2) + "\n")
    print(Path(path).name, counts, "unmapped", len(bad))
    for item in bad:
        print(" ", item)


if __name__ == "__main__":
    root = Path("content/figures")
    apply(root / "minimum-wage-by-province-canada.json", guess_wage)
    apply(root / "paid-sick-days-canada.json", guess_sick)
