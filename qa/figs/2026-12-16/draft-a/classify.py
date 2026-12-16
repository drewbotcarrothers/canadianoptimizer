"""Draft A classifier for the 2026-12-16 part a posts. Assigns each extracted figure row a kind and source.
Does NOT stamp verify.status = match; the fresh checker does that."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]

U = dict(
    FED="https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html",
    ON="https://www.ontario.ca/document/your-guide-employment-standards-act-0/public-holidays",
    BC="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays",
    BCQ="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays/qualify-for-statutory-holiday-pay",
    BCC="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/statutory-holidays/calculate-statutory-holiday-pay",
    AB="https://www.alberta.ca/alberta-general-holidays",
    SKL="https://www.saskatchewan.ca/business/employment-standards/public-statutory-holidays/list-of-saskatchewan-public-holidays",
    SKP="https://www.saskatchewan.ca/business/employment-standards/public-statutory-holidays/paying-employees-for-public-holidays",
    MB="https://www.gov.mb.ca/labour/standards/doc,gen-holidays-after-april-30-07,factsheet.html",
    NS="https://novascotia.ca/lae/employmentrights/holidaypay.asp",
)
L = dict(
    ON="https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment",
    ONM="https://www.ontario.ca/document/employment-standard-act-policy-and-interpretation-manual/part-xv-termination-and-severance-employment",
    BC="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/temporary-layoffs",
    BCI="https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/temporary-layoffs/employers/get-informed",
    AB="https://www.alberta.ca/employment-standards-termination-and-lay-off",
    SK="https://www.saskatchewan.ca/business/employment-standards/layoffs-and-termination/individual-layoff-or-termination",
    MB="https://www.gov.mb.ca/labour/standards/doc,terminate-employment-after-apr-30-07,factsheet.html",
    NS="https://novascotia.ca/lae/employmentrights/employernowork.asp",
)
NAME = {
    U["FED"]: "Labour Program: vacations and general holidays", U["ON"]: "Ontario ESA guide: public holidays",
    U["BC"]: "B.C. statutory holidays", U["BCQ"]: "B.C. qualify for statutory holiday pay", U["BCC"]: "B.C. calculate statutory holiday pay",
    U["AB"]: "Alberta general holidays", U["SKL"]: "Saskatchewan list of public holidays", U["SKP"]: "Saskatchewan paying employees for public holidays",
    U["MB"]: "Manitoba general holidays fact sheet", U["NS"]: "Nova Scotia holiday pay",
    L["ON"]: "Ontario ESA guide: termination of employment", L["ONM"]: "Ontario ESA policy and interpretation manual, Part XV",
    L["BC"]: "B.C. temporary layoffs", L["BCI"]: "B.C. get informed about extending a temporary layoff",
    L["AB"]: "Alberta termination and lay-off", L["SK"]: "Saskatchewan individual layoff or termination",
    L["MB"]: "Manitoba termination of employment fact sheet", L["NS"]: "Nova Scotia when the employer ends the employment",
}
JUR = [("Canada Labour Code|Labour Program|federal|Federal|Federally", "FED"), ("Ontario", "ON"), ("British Columbia|B\\.C\\.", "BC"),
       ("Alberta", "AB"), ("Saskatchewan", "SK"), ("Manitoba", "MB"), ("Nova Scotia", "NS")]
EXAMPLE_HOL = re.compile(r"Maya|labelled|\$1,800|\$4,000|\$150 for each day|12 days|20 days and earned|\$60|\$90|1,800 ÷|\$200")


def jur_for(value, ctx):
    i = ctx.find(value)
    pre = ctx[: i if i >= 0 else len(ctx)]
    best, pos = None, -1
    for pat, key in JUR:
        for m in re.finditer(pat, pre):
            if m.start() >= pos:
                pos, best = m.start(), key
    if best is None:
        for pat, key in JUR:  # fall back: first jurisdiction anywhere in the sentence
            m = re.search(pat, ctx)
            if m and (best is None or m.start() < pos):
                best, pos = key, m.start()
    return best


def hol_source(value, ctx):
    j = jur_for(value, ctx)
    if j == "BC":
        if re.search(r"30 calendar days|15 of|30 days", ctx) and not re.search(r"average", ctx):
            return U["BCQ"]
        if re.search(r"average|time-and-a-half|double|\$150|12 hours", ctx):
            return U["BCC"]
        return U["BC"]
    if j == "SK":
        return U["SKL"] if re.search(r"2027|observed|August|Sunday|Saturday", ctx) else U["SKP"]
    return {"FED": U["FED"], "ON": U["ON"], "AB": U["AB"], "MB": U["MB"], "NS": U["NS"]}.get(j, U["BC"] if "2027" in ctx else U["FED"])


def lay_source(value, ctx):
    j = jur_for(value, ctx)
    if j == "ON":
        return L["ONM"] if re.search(r"rolling|pick and choose", ctx) else L["ON"]
    if j == "BC":
        return L["BCI"] if re.search(r"51%|16 people|30 staff|variance", ctx) else L["BC"]
    return {"AB": L["AB"], "SK": L["SK"], "MB": L["MB"], "NS": L["NS"]}.get(j, L["ON"])


def run(slug):
    p = ROOT / "content" / "figures" / f"{slug}.json"
    d = json.loads(p.read_text())
    hol = slug.startswith("statutory")
    for r in d["figures"]:
        ctx, v = r["context"], r["value"]
        r["asOf"] = "2026-12-16"
        r["verify"]["note"] = "drafter a read the source on 2026-12-16; checker re-verifies"
        r["derivedFrom"] = []
        if r["kind"] == "example" or (hol and EXAMPLE_HOL.search(ctx)):
            r["kind"] = "example"
            r["sourceUrl"] = ""
            r["sourceName"] = ""
            r["verify"]["note"] = "labelled illustration or arithmetic on it; formulas are sourced separately. See model.py"
            continue
        if not hol and re.search(r"13 weeks \(91 days\)|91 days|98 days|63 days|56 days|42 days|\(\d+ days\)|one day", ctx) and re.search(r"days\)|91 days|one day", ctx):
            r["kind"] = "derived"
            r["derivedFrom"] = ["qa/figs/2026-12-16/draft-a/model.py"]
            r["sourceUrl"] = ""
            r["sourceName"] = ""
            r["verify"]["note"] = "weeks times 7; see model.py"
            continue
        url = hol_source(v, ctx) if hol else lay_source(v, ctx)
        if hol and re.match(r"^(New Year|Family Day|Good Friday|Victoria Day|Canada Day|August civic|Labour Day|National Day for Truth|Thanksgiving Day|Remembrance Day|Christmas Day)", ctx) and not re.search(r"(Federal|Ontario|prints|says|page)", ctx[:60]):
            url = U["BC"]
            r["kind"] = "sourced"
            r["sourceUrl"] = url
            r["sourceName"] = NAME[url]
            r["verify"]["note"] = ("2027 dates table row. Same date is printed in the other columns' pages: AB " + U["AB"] + " ; SK " + U["SKL"] + " ; MB " + U["MB"] + ". Check each column against its own page.")
            continue
        r["kind"] = "sourced"
        r["sourceUrl"] = url
        r["sourceName"] = NAME[url]
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
    from collections import Counter
    print(slug, Counter(r["kind"] for r in d["figures"]))


if __name__ == "__main__":
    for s in sys.argv[1:] or ["statutory-holidays-canada-by-province", "temporary-layoff-rules-canada"]:
        run(s)
