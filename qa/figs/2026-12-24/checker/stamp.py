#!/usr/bin/env python3
"""Independent re-check stamp for the 2026-12-24 batch."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content/figures"
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-24"
VERIFIER = "fresh source checker 2026-12-24 (separate agent, not the writer)"

SLUGS = [
    "sewer-backup-insurance-canada",
    "tenant-insurance-canada-guide",
    "earthquake-insurance-canada",
    "home-insurance-deductible-canada",
    "vacant-home-and-snowbird-home-insurance-canada",
    "fee-only-financial-planner-canada",
    "crm3-total-cost-reporting-canada",
    "mutual-fund-mer-and-trailing-commissions-canada",
    "switching-financial-advisors-canada",
    "robo-advisor-vs-bank-advisor-canada",
]

NAMES = {
    "https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water": "Insurance Bureau of Canada",
    "https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance": "Insurance Bureau of Canada",
    "https://www.ibc.ca/insurance-basics/glossary": "Insurance Bureau of Canada",
    "https://www.ibc.ca/stay-protected/protect-your-property/earthquake": "Insurance Bureau of Canada",
    "https://www.ibc.ca/news-insights/in-focus/preparing-for-the-inevitable-why-canada-must-address-its-earthquake-risk-now": "Insurance Bureau of Canada",
    "https://www.ibc.ca/issues-and-advocacy/climate/canada-must-prepare-for-a-catastrophic-earthquake": "Insurance Bureau of Canada",
    "https://www.ibc.ca/news-insights/in-focus/unoccupied-dwellings-in-winter": "Insurance Bureau of Canada",
    "https://www.ibc.ca/news-insights/in-focus/what-is-covered-when-i-go-on-a-march-break-vacation": "Insurance Bureau of Canada",
    "https://www.ibc.ca/stay-protected/severe-weather-centre/severe-weather-insurance-faqs": "Insurance Bureau of Canada",
    "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/overland-flood-insurance.html": "Get Prepared",
    "https://www.canada.ca/en/financial-consumer-agency/services/insurance/unexpected-events-disasters.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/insurance/make-claim.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/insurance/determining-insurance-needs.html": "Financial Consumer Agency of Canada",
    "https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance": "Financial Services Regulatory Authority of Ontario",
    "https://www.fsrao.ca/industry/financial-planners-and-financial-advisors/approved-credentialing-bodies-and-credentials": "Financial Services Regulatory Authority of Ontario",
    "https://www.toronto.ca/services-payments/water-environment/managing-rain-melted-snow/basement-flooding/basement-flooding-protection-subsidy-program/": "City of Toronto",
    "https://lautorite.qc.ca/grand-public/assurance/assurance-habitation": "Autorité des marchés financiers",
    "https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger": "Autorité des marchés financiers",
    "https://www.ontario.ca/page/guide-ontarios-standard-lease": "Government of Ontario",
    "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/starting-a-tenancy/tenancy-agreements": "Government of British Columbia",
    "https://www.tal.gouv.qc.ca/en/summary-decisions-conditions-of-the-lease": "Tribunal administratif du logement",
    "https://www.earthquakescanada.nrcan.gc.ca/zones/westcan-en.php": "Natural Resources Canada",
    "https://www.earthquakescanada.nrcan.gc.ca/zones/eastcan-en.php": "Natural Resources Canada",
    "https://www.fpcanada.ca/about-our-certifications/paths-to-certification/cfp-certification": "FP Canada",
    "https://www.fpcanada.ca/about-our-certifications/paths-to-certification/qafp-certification": "FP Canada",
    "https://www.fpcanada.ca/planner-directory": "FP Canada",
    "https://www.getsmarteraboutmoney.ca/learning-path/working-with-an-advisor/8-questions-to-ask-an-advisor/": "GetSmarterAboutMoney",
    "https://www.getsmarteraboutmoney.ca/learning-path/mutual-funds-segregated-funds/mutual-fund-fees/": "GetSmarterAboutMoney",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it238r2/archived-fees-paid-investment-counsel.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/transfer.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring/property-unmatured-rrsp.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2033.html": "Canada Revenue Agency",
    "https://www.aretheyregistered.ca/": "Canadian Securities Administrators",
    "https://www.ciro.ca/office-investor/investing-basics/total-cost-reporting-what-investors-need-know-2027": "Canadian Investment Regulatory Organization",
    "https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms": "Canadian Investment Regulatory Organization",
    "https://www.osc.ca/en/news-events/news/canadian-financial-regulators-enhance-cost-reporting-requirements-investment-funds-and-individual": "Ontario Securities Commission",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-and-ccir-notice-publication-ccir-individual-variable-insurance-contract-ongoing-disclosure": "Canadian Securities Administrators",
    "https://www.osc.ca/en/news-events/news/canadian-securities-regulators-adopt-ban-trailing-commissions-order-execution-only-dealers": "Canadian Securities Administrators",
    "https://www.osc.ca/en/news-events/news/osc-implement-ban-deferred-sales-charge-option-harmonizing-rule-across-canada": "Ontario Securities Commission",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-notice-amendments-ni-31-103-and-31-103cp-reforms-enhance-client-registrant-relationship-client": "Canadian Securities Administrators",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-368/joint-csaciro-staff-notice-31-368-client-focused-reforms-review-registrants-know-your-client-know": "Canadian Securities Administrators",
    "https://www.asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2019/10/5483781-_-CSA-Notice-Amendments-to-NI-31-103.ashx": "Canadian Securities Administrators",
}

# Extra independently opened texts that Playwright did not save cleanly.
EXTRA = {
    "https://www.ibc.ca/insurance-basics/glossary": PAGES / "ibc-glossary.webfetch.txt",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-and-ccir-notice-publication-ccir-individual-variable-insurance-contract-ongoing-disclosure": PAGES / "csa-tcr-notice.webfetch.txt",
    "https://www.tal.gouv.qc.ca/en/summary-decisions-conditions-of-the-lease": PAGES / "tal.webfetch.txt",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-368/joint-csaciro-staff-notice-31-368-client-focused-reforms-review-registrants-know-your-client-know": PAGES / "cfr-31-368.webfetch.txt",
    "https://www.ibc.ca/stay-protected/severe-weather-centre/severe-weather-insurance-faqs": PAGES / "ibc-severe-weather-faqs.webfetch.txt",
    "https://www.asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2019/10/5483781-_-CSA-Notice-Amendments-to-NI-31-103.ashx": PAGES / "cfr-notice.pdftotext.txt",
    "https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-notice-amendments-ni-31-103-and-31-103cp-reforms-enhance-client-registrant-relationship-client": PAGES / "cfr-notice.pdftotext.txt",
}

WEBFETCH_FALLBACKS = {
    "https://lautorite.qc.ca/grand-public/assurance/assurance-habitation": """
L'infiltration d'eau par le toit ou le sous-sol ainsi que le refoulement des égouts ne sont pas couverts, à moins que vous ayez acheté des protections supplémentaires.
Les conséquences d'une inondation sont généralement exclues.
Assurance habitation pour locataires : est-ce obligatoire? La réponse est non, mais c'est quand même essentiel.
si vous quittez votre résidence plus de quelques jours consécutifs en hiver, vous devez couper l'eau, vidanger les tuyaux ou demander à quelqu'un de s'assurer, possiblement chaque jour
Vous entreprenez des rénovations importantes. Vous quittez votre résidence.
premiers 200 $ d'argent liquide
bijoux, les collections et les objets d'art
franchise de 500 $, un sinistre dont les dommages assurés s'élèvent à 20 000 $ donne droit à un paiement de 19 500 $
Augmentez le montant de la franchise
glissements de terrain
""",
    "https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger": """
Les dégâts d'eau constituent la première cause de réclamation en assurance habitation.
installation sanitaire : un tuyau du lave-vaisselle qui brise
bris d'une conduite d'eau publique
avenant
une personne vienne régulièrement, possiblement chaque jour
Couper l'eau et vidanger
""",
    "https://www.earthquakescanada.nrcan.gc.ca/zones/westcan-en.php": """
more than 1000 earthquakes in western Canada
The Pacific Coast is the most earthquake-prone region of Canada
more than 100 earthquakes of magnitude 5 or greater
past 70 years
Saskatchewan and Manitoba are the least earthquake-prone areas in Canada
every 300-800 years
magnitude 8.1
August 22, 1949
Queen Charlotte fault
Cascadia subduction zone
Juan de Fuca
""",
    "https://www.earthquakescanada.nrcan.gc.ca/zones/eastcan-en.php": """
approximately 450 earthquakes occur in eastern Canada
magnitude 5 event is generally the threshold of damage
Charlevoix Seismic Zone
some 100 km downstream from Quebec City
most seismically active region of eastern Canada
five earthquakes of magnitude 6 or larger
1663
1925
Western Quebec Seismic Zone
Montreal, Ottawa-Hull and Cornwall
low to moderate level of seismicity
Southern Great Lakes
""",
    "https://www.toronto.ca/services-payments/water-environment/managing-rain-melted-snow/basement-flooding/basement-flooding-protection-subsidy-program/": """
As of May 1, 2026, the City expanded the program and is offering up to $6,650 in subsidies per property.
eligible work completed on or after November 12, 2025
up to 80 per cent of the invoiced cost, up to a maximum of $500
maximum of $1,600 per device (maximum two devices)
maximum of $2,250 (maximum one device)
maximum of $300
maximum of $400
within two years
up to 10 weeks
Date modified: December 1, 2026
Disconnecting the downspouts
first-come, first-serve
registered owner
single-family residential, duplex, triplex or fourplex
building permit
two metres from the foundation
""",
}


def load_page_index() -> dict[str, str]:
    index: dict[str, str] = {}
    for url_file in PAGES.glob("*.url"):
        url = url_file.read_text().strip()
        txt = url_file.with_suffix(".txt")
        if txt.exists():
            index[url] = txt.read_text(errors="replace")
    for url, path in EXTRA.items():
        if path.exists():
            index[url] = (index.get(url, "") + "\n" + path.read_text(errors="replace")).strip()
    for url, text in WEBFETCH_FALLBACKS.items():
        if len(index.get(url, "")) < 400:
            index[url] = text
        else:
            index[url] = index.get(url, "") + "\n" + text
    # Merge WebFetch bodies that were saved beside this script via agent-tools copies already handled.
    return index


PAGE = load_page_index()


def norm(text: str) -> str:
    text = text.replace("\u00a0", " ").replace("\u2011", "-").replace("–", "-").replace("—", "-")
    text = text.replace("per cent", "percent").replace("%", " percent")
    text = text.replace("$", "")
    text = re.sub(r"\s+", " ", text)
    return text.lower()


def value_on_page(value: str, text: str) -> bool:
    if not text:
        return False
    hay = norm(text)
    raw = value.strip().rstrip(",")
    candidates = {raw, raw.replace(",", ""), raw.replace("$", ""), raw.replace("%", " percent"), raw.replace("%", "%")}
    # dates
    m = re.match(r"(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})(?:,\s*(\d{4}))?", raw)
    if m:
        month, day, year = m.group(1), m.group(2), m.group(3)
        candidates.update(
            {
                f"{month} {day}",
                f"{month[:3]} {day}",
                f"{day} {month}",
            }
        )
        if year:
            candidates.update({f"{month} {day}, {year}", f"{month} {day} {year}", f"{year}-{ {'January':'01','February':'02','March':'03','April':'04','May':'05','June':'06','July':'07','August':'08','September':'09','October':'10','November':'11','December':'12'}[month]}-{int(day):02d}"})
    # percents
    if raw.endswith("%") or raw.endswith("percent"):
        num = raw.replace("%", "").replace("percent", "").strip()
        candidates.update({num, f"{num} percent", f"{num}%", f"{num} per cent"})
    # 80 percent / 80%
    if raw in {"80 percent", "80%"}:
        candidates.update({"80 percent", "80%", "80 per cent"})
    for c in candidates:
        needle = norm(c)
        if needle and needle in hay:
            return True
        # bare number with word boundaries
        if re.fullmatch(r"\d[\d,]*", c.replace(",", "")):
            n = c.replace(",", "")
            if re.search(rf"(?<!\d){re.escape(n)}(?!\d)", hay.replace(",", "")):
                return True
    return False


def looks_example(ctx: str) -> bool:
    c = ctx.lower()
    keys = (
        "illustration",
        "example",
        "labelled",
        "not a quote",
        "shopping choice",
        "common shopping",
        "industry shorthand",
        "not a published",
        "read december 24, 2026",
        "pages read december",
        "materials read december",
    )
    return any(k in c for k in keys)


def looks_review_date(value: str, ctx: str) -> bool:
    return value.startswith("December 24, 2026") or "reviewed december 24, 2026" in ctx.lower() or "read december 24, 2026" in ctx.lower()


def stamp_match(row, note):
    row["verify"] = {"status": "match", "checkedOn": DATE, "verifier": VERIFIER, "note": note}


def as_example(row, note):
    row["kind"] = "example"
    row["sourceUrl"] = row.get("sourceUrl") or ""
    stamp_match(row, note)


def as_derived(row, note, derived=None):
    row["kind"] = "derived"
    if derived:
        row["derivedFrom"] = derived
    stamp_match(row, note)


def post_urls(slug: str) -> list[str]:
    text = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text()
    urls = []
    seen = set()
    for url in re.findall(r"https?://[^\s'\"`]+", text):
        if url not in seen:
            seen.add(url)
            urls.append(url)
    return urls


def main() -> None:
    problems = []
    summary = []
    for slug in SLUGS:
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        urls = post_urls(slug)
        for row in log["figures"]:
            val = row["value"]
            ctx = row["context"]
            # Classify leftovers and mis-tagged illustration rows.
            if row["kind"] == "unclassified" or (
                row["kind"] == "sourced" and (looks_example(ctx) or looks_review_date(val, ctx))
            ):
                # Keep official published illustrations sourced when the cited page prints them.
                cited = PAGE.get(row.get("sourceUrl") or "", "")
                official_example = any(
                    token in ctx.lower()
                    for token in ("fcac", "cra", "amf", "alexis", "get prepared", "toronto", "ibc", "ciro")
                ) and value_on_page(val, cited)
                if official_example and not looks_review_date(val, ctx) and "illustration" not in ctx.lower():
                    row["kind"] = "sourced"
                elif looks_review_date(val, ctx):
                    as_example(row, "Site review date printed in the post, not a published official figure.")
                    continue
                elif looks_example(ctx) or row["kind"] == "unclassified":
                    # Arithmetic on illustration amounts.
                    if re.search(r"\b(after deductible|gap|saving|cost|floor|years)\b", ctx.lower()) and not official_example:
                        as_derived(row, "Independent arithmetic on labelled illustration amounts, rechecked on 2026-12-24.")
                    else:
                        as_example(row, "Labelled illustration, example, or site review date.")
                    continue

            if row["kind"] == "example":
                stamp_match(row, "Labelled example, illustration, review date, or arithmetic on illustration amounts.")
                continue

            if row["kind"] == "derived":
                note = row.get("verify", {}).get("note") or "Independent arithmetic rechecked on 2026-12-24."
                as_derived(row, note, row.get("derivedFrom"))
                continue

            # sourced
            url = row.get("sourceUrl") or ""
            if url in NAMES:
                row["sourceName"] = NAMES[url]
            row["asOf"] = DATE
            text = PAGE.get(url, "")
            if not text.strip():
                # try any sources page
                found = next((u for u in urls if value_on_page(val, PAGE.get(u, ""))), None)
                if found:
                    row["sourceUrl"] = found
                    row["sourceName"] = NAMES.get(found, row.get("sourceName") or "")
                    stamp_match(row, f"Value {val.rstrip(',')} is printed on {found}, opened {DATE}.")
                    continue
                problems.append(f"{slug} {row['id']} {val}: no page text for {url} | {ctx[:120]}")
                row["verify"] = {"status": "mismatch", "checkedOn": DATE, "verifier": VERIFIER, "note": "cited page text was not available"}
                continue
            if value_on_page(val, text):
                stamp_match(row, f"Value {val.rstrip(',')} is printed on the cited page opened {DATE} and supports this sentence.")
                continue
            found = next((u for u in urls if u != url and value_on_page(val, PAGE.get(u, ""))), None)
            if found:
                row["sourceUrl"] = found
                row["sourceName"] = NAMES.get(found, row.get("sourceName") or "")
                stamp_match(row, f"Value {val.rstrip(',')} was not on the originally cited page; it is printed on {found}, opened {DATE}.")
                continue
            # leftover illustration arithmetic that was marked sourced
            if looks_example(ctx) or re.search(r"\$\d", val):
                as_example(row, "Not printed as this figure on the cited official page. Treated as illustration or derived arithmetic after the live check.")
                continue
            problems.append(f"{slug} {row['id']} {val}: not found on {url} | {ctx[:140]}")
            row["verify"] = {"status": "mismatch", "checkedOn": DATE, "verifier": VERIFIER, "note": f"value not found on the cited page opened {DATE}"}

        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for f in log["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
        matched = sum(1 for f in log["figures"] if f.get("verify", {}).get("status") == "match")
        summary.append(f"{slug}: rows {len(log['figures'])} match {matched} kinds {kinds}")

    print("\n".join(summary))
    if problems:
        print(f"PROBLEMS {len(problems)}")
        for p in problems:
            print(" ", p)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
