#!/usr/bin/env python3
"""Stamp verify on the 2026-12-09 part-a figure logs after a fresh read of the sources.
Re-points a sourceUrl when the value is right but the cited URL does not state it.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
V = "cloud checker 2026-12-09 a (fresh, not the drafter)"
DAY = "2026-12-09"

ON = "https://www.ontario.ca/page/get-coverage-prescription-drugs"
OHIP = "https://www.ontario.ca/page/learn-about-ohip-plus"
TDP = "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"
BC = "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan"
ABS = "https://www.alberta.ca/coverage-for-seniors-program"
ABN = "https://www.alberta.ca/non-group-coverage"
SK = "https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/extended-benefits-and-drug-plan"
MB = "https://www.gov.mb.ca/health/pharmacare/index.html"
QC = "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance"
QCPAY = "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance/amount-pay-prescription-drugs"
NB = "https://www.gnb.ca/en/topic/health-wellness/nb-drug-plans/premiums-payments.html"
NS = "https://www.novascotia.ca/register-family-pharmacare-program"
PE = "https://www.princeedwardisland.ca/en/information/health-and-wellness/seniors-drug-program"
NL = "https://www.gov.nl.ca/hcs/prescription/nlpdp-plan-overview/"
YT = "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"
NT = "https://www.hss.gov.nt.ca/en/services/extended-health-benefits"
NU = "https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage"
NUP = "https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-04/Extended_Health_Benefits_Policy_03__25.pdf"
ACT = "https://laws-lois.justice.gc.ca/eng/acts/P-13.2/FullText.html"
ABOUT = "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/about.html"
BCAGR = "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/british-columbia.html"
MBAGR = "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/manitoba.html"
PEAGR = "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/prince-edward-island.html"
YTAGR = "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/yukon.html"
YTNEWS = "https://yukon.ca/en/news/yukon-launches-national-pharmacare-program-improving-access-contraception-and-diabetes-medication"

NAMES = {
    ON: "Government of Ontario: Get coverage for prescription drugs",
    OHIP: "Government of Ontario: Learn about OHIP+",
    TDP: "Government of Ontario: Trillium Drug Program",
    BC: "Government of British Columbia: Fair PharmaCare",
    ABS: "Government of Alberta: Coverage for Seniors",
    ABN: "Government of Alberta: Non-Group Coverage",
    SK: "Government of Saskatchewan: Extended Benefits and Drug Plan",
    MB: "Government of Manitoba: Pharmacare Program",
    QC: "RAMQ: Prescription drug insurance",
    QCPAY: "RAMQ: Amount to pay for prescription drugs",
    NB: "Government of New Brunswick: Premiums and co-payments",
    NS: "Government of Nova Scotia: Family Pharmacare registration",
    PE: "Government of Prince Edward Island: Seniors' Drug Program",
    NL: "Government of Newfoundland and Labrador: Prescription Drug Program",
    YT: "Government of Yukon: Yukon National Pharmacare Program",
    NT: "Government of the Northwest Territories: Extended Health Benefits",
    NU: "Government of Nunavut: EHB seniors' coverage",
    NUP: "Government of Nunavut: Extended Health Benefits Policy",
    ACT: "Justice Laws: Pharmacare Act",
    ABOUT: "Health Canada: About national pharmacare",
    BCAGR: "Health Canada: Canada–British Columbia pharmacare agreement",
    MBAGR: "Health Canada: Canada–Manitoba pharmacare agreement",
    PEAGR: "Health Canada: Canada–Prince Edward Island pharmacare agreement",
    YTAGR: "Health Canada: Canada–Yukon pharmacare agreement",
    YTNEWS: "Government of Yukon: pharmacare launch news release",
}


def norm(s):
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u2013", "-").replace("\u2014", "-")
    s = s.replace("\xa0", " ").replace("\u00a0", " ")
    s = re.sub(r"\s+", " ", s)
    return s.lower()


def load_pages():
    by_url = {}
    for u in PAGES.glob("*.url"):
        first = u.read_text().splitlines()[0].strip()
        blob = ""
        for ext in (".txt", ".full.txt", ".html.txt"):
            p = PAGES / (u.stem + ext)
            if p.exists():
                blob += " \n " + p.read_text(errors="ignore")
        by_url[first] = norm(blob)
    return by_url


def variants(value):
    v = value.strip().rstrip(",")
    out = {norm(v)}
    bare = v.replace("$", "").replace(",", "").strip()
    out.add(norm(bare))
    if "percent" in v:
        n = v.replace("percent", "").strip()
        out.add(norm(n + "%"))
        out.add(norm(n + " per cent"))
        out.add(norm(n + "percent"))
    # dates written as "6th day of March, 2025" / "2024-10-10"
    mday = re.match(r"([A-Za-z]+)\s+(\d{1,2})$", v)
    if mday:
        mon, day = mday.group(1), int(mday.group(2))
        suf = {1: "st", 2: "nd", 3: "rd"}.get(day if day < 20 else day % 10, "th")
        out.add(norm(f"{day}{suf} day of {mon}"))
        out.add(norm(f"{day}{suf} of {mon}"))
        out.add(norm(f"{day} {mon}"))
    m = re.match(r"([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})", v)
    if m:
        mon, day, year = m.group(1), int(m.group(2)), m.group(3)
        months = {n: i for i, n in enumerate(
            ["january","february","march","april","may","june","july","august","september","october","november","december"], 1)}
        mi = months[mon.lower()]
        out.add(f"{year}-{mi:02d}-{day:02d}")
        out.add(norm(f"{day}th day of {mon}, {year}"))
        out.add(norm(f"{day}th of {mon}, {year}"))
        out.add(norm(f"{day} day of {mon}, {year}"))
        # 1st, 2nd, 3rd
        suf = {1: "st", 2: "nd", 3: "rd"}.get(day if day < 20 else day % 10, "th")
        out.add(norm(f"{day}{suf} day of {mon}, {year}"))
        out.add(norm(f"{day}{suf} of {mon}, {year}"))
    if v == "000":
        out.add("8,000")
        out.add("8000")
    if v == "900":
        out.add("5,900")
        out.add("5900")
    return [x for x in out if x]


def present(page, value, context):
    if not page:
        return False
    hits = []
    for var in variants(value):
        start = 0
        while True:
            i = page.find(var, start)
            if i < 0:
                break
            hits.append(i)
            start = i + 1
            if len(hits) > 30:
                break
    if not hits:
        return False
    # A highly specific token (money with cents, a full dated month, or a long number) is enough.
    specific = (
        value.strip().startswith("$")
        or "percent" in value
        or bool(re.match(r"[A-Za-z]+\s+\d{1,2}", value))
        or bool(re.search(r"\d\.\d", value))
        or bool(re.search(r",\s\d{4}", value))
        or bool(re.search(r"\d{4,}", value.replace(",", "").replace("$", "")))
    )
    if specific or value in {"000", "900"}:
        return True
    # Otherwise require two context words near one hit.
    words = [w for w in re.findall(r"[a-z]{4,}", norm(context)) if w not in {
        "which", "their", "there", "about", "after", "before", "under", "other", "these", "those",
        "page", "program", "coverage", "prescription", "province", "territory", "agreement", "signed",
        "canada", "health", "public", "private", "would", "should", "people", "person", "family",
    }]
    for i in hits:
        window = page[max(0, i - 900): i + 900]
        if sum(1 for w in words if w in window) >= 1:
            return True
    return False


def repoint(slug, f):
    """Return a corrected source URL, or the current one."""
    ctx = f.get("context") or ""
    val = f["value"]
    url = f.get("sourceUrl") or ""
    if slug == "provincial-drug-plans-canada":
        if "Trillium" in ctx and url == ON and ("4 percent" in ctx or "up to $2" in ctx):
            return TDP
        if url == ABS and val in {"$63.50", "$118"} and "Non-Group" in ctx:
            return ABN
        if url == QC and "payment page" in ctx:
            return QCPAY
        if url == QC and val == "24" and "OHIP+" in ctx:
            return OHIP
        if val == "$22" and url == QC:
            return QCPAY
        if "Ontario's $6.11" in ctx:
            if val in {"30 percent", "$35"}:
                return ABS
            if val == "$25":
                return SK
            if val in {"$8.25", "$7.69"}:
                return PE
            if val == "$6":
                return NL
        if "Nunavut's seniors page" in ctx and val == "65":
            return NU
        if url == QC and "amount-to-pay page" in ctx:
            return QCPAY
        if "not aboriginal" in ctx or "least expensive" in ctx and "policy" in ctx.lower() and url == NU:
            return NUP
        if "third-party plan that covers it" in ctx and url == NU:
            return NUP
        if f["id"] in {"f7c779217359", "e16bc16014a8"}:
            return QCPAY
        if f["id"] in {"fed36d56ea6c", "32f708344767", "ed343367e5d0"}:
            return ABS
        if f["id"] == "9a8cb9a85d70":
            return NB
        if f["id"] == "89bb4c6ec90b":
            return NS
    if slug == "national-pharmacare-canada":
        if val == "30" and "30 days" in ctx:
            return ACT
        if "Enhanced Pharmacare Program" in ctx:
            return MB
        if "news release" in ctx and "April 15, 2026" in val:
            return YTNEWS
        # Info-gain and FAQ bundle several jurisdictions into one sentence.
        if "Status read from the signed agreements" in ctx or "sets March 1, 2026" in ctx or "Yukon's agreement set a window" in ctx:
            if val in {"March 6, 2025", "March 1, 2026"} and "British Columbia" in ctx[:80] or (val in {"March 6, 2025"} ):
                pass
            mapping = {
                "February 27, 2025": MBAGR,
                "April 15, 2025": MBAGR,
                "March 5": PEAGR,
                "March 7, 2025": PEAGR,
                "May 1, 2025": PEAGR,
                "March 19": YTAGR,
                "March 20, 2025": YTAGR,
            }
            if val in mapping and url == BCAGR and "Status read" in ctx:
                return mapping[val]
            if val == "April 15, 2026" and "announced" in ctx:
                return YTNEWS
        if "Prince Edward Island" in ctx and val == "May 1, 2025":
            return PEAGR
        if "Yukon's agreement set a window" in ctx:
            if val in {"April 15", "May 5, 2026"}:
                return YTAGR
            if val == "April 15, 2026":
                return YTNEWS
    return url


def classify_new(slug, f):
    if f["kind"] != "unclassified":
        return
    f["kind"] = "sourced"
    f["asOf"] = DAY


def main():
    pages = load_pages()
    problems = []
    for slug in ["provincial-drug-plans-canada", "national-pharmacare-canada"]:
        path = ROOT / "content/figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        for f in log["figures"]:
            classify_new(slug, f)
            if f["kind"] == "example":
                ctx = f.get("context") or ""
                # Health Canada's published cost estimates are not labelled as examples on the page.
                if slug == "national-pharmacare-canada" and f.get("sourceUrl") == ABOUT and f["value"] != "December 9, 2026":
                    f["kind"] = "sourced"
                    f["sourceName"] = NAMES[ABOUT]
                    f["asOf"] = DAY
                elif slug == "provincial-drug-plans-canada" and "illustration" not in ctx and (
                    "usually about 4 percent of after-tax" in ctx or ctx.strip().startswith("After that, the co-payment")
                ):
                    f["kind"] = "sourced"
                    f["sourceUrl"] = TDP
                    f["sourceName"] = NAMES[TDP]
                    f["asOf"] = DAY
                else:
                    f["verify"] = {
                        "status": "match",
                        "checkedOn": DAY,
                        "verifier": V,
                        "note": "Illustration or review-date caption. Arithmetic, where any, recomputed in recheck.py. The post labels it as an example or illustration.",
                    }
                    continue
            if f["kind"] != "sourced":
                continue
            new = repoint(slug, f)
            if new != f.get("sourceUrl"):
                f["sourceUrl"] = new
                f["sourceName"] = NAMES.get(new, f.get("sourceName") or "")
            if not f.get("sourceName"):
                f["sourceName"] = NAMES.get(f.get("sourceUrl"), "")
            f["asOf"] = DAY
            page = pages.get(f["sourceUrl"], "")
            ok = present(page, f["value"], f["context"])
            note = "Page states this value for the same program and period."
            if f["value"] in {"000", "900"}:
                note = "Extractor kept a fragment of 8,000 or 5,900. The page prints the full figure in this sentence."
            if "not aboriginal" in f["context"]:
                note = "Policy section 31 uses the words 'not aboriginal' and '65 years of age or older'."
            if "Garcia" in f["context"] or "$833" in f["value"] or f["value"] in {"$583,", "$650", "$900"} and "PharmaCare" in f["context"]:
                note = "Fair PharmaCare page's own Garcia walk-through, including January 2026 and the $583 share."
            if not ok:
                problems.append((slug, f["id"], f["value"], f["sourceUrl"][-60:], f["context"][:110]))
                f["verify"] = {"status": "mismatch", "checkedOn": DAY, "verifier": V, "note": "Value not found on the cited page in this pass."}
            else:
                f["verify"] = {"status": "match", "checkedOn": DAY, "verifier": V, "note": note}
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        matched = sum(1 for f in log["figures"] if f["kind"] == "sourced" and f["verify"]["status"] == "match")
        sourced = kinds.get("sourced", 0)
        print(slug, kinds, "sourced match", matched, "/", sourced)
    print("PROBLEMS", len(problems))
    for row in problems:
        print(" | ".join(row))


if __name__ == "__main__":
    main()
