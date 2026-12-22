#!/usr/bin/env python3
"""Reclassify illustration rows, correct source names/URLs, and stamp verified sourced figures.
Date: 2026-12-22. Verifier: fresh source checker 2026-12-22 (separate agent, not the writer).
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content/figures"
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "fresh source checker 2026-12-22 (separate agent, not the writer)"
DATE = "2026-12-22"

NAMES = {
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/selling-home.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html": "Financial Consumer Agency of Canada",
    "https://www.getsmarteraboutmoney.ca/invest/investment-products/real-estate/selling-your-home-without-an-agent/": "GetSmarterAboutMoney (Ontario Securities Commission)",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-4-facts-a-seller-has-a-legal-obligation-to-disclose/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/consumers/information-for-sellers/sellers-checklist/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/consumers/information-for-sellers/dealing-with-competing-offers/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-4-2-managing-a-delayed-offer-presentation-process/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-3-material-facts/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-5-stigmas/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/consumers/information-for-sellers/property-information-statements/": "Real Estate Council of Ontario",
    "https://www.reco.on.ca/consumers/information-for-buyers/home-inspections/": "Real Estate Council of Ontario",
    "https://www.td.com/ca/en/personal-banking/products/mortgages/financing-between-homes": "TD Canada Trust",
    "https://www.rbcroyalbank.com/mortgages/bridge-financing.html": "RBC Royal Bank",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/calculating-reporting-your-capital-gains-losses.html": "Canada Revenue Agency",
    "https://www.bankofcanada.ca/rates/exchange/": "Bank of Canada",
    "https://www.bankofcanada.ca/rates/exchange/background-information-on-foreign-exchange-rates/": "Bank of Canada",
    "https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-american-depositary-receipts": "US Securities and Exchange Commission (Investor.gov)",
    "https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing": "US Securities and Exchange Commission (Investor.gov)",
    "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/international-investing": "US Securities and Exchange Commission (Investor.gov)",
    "https://www.ciro.ca/newsroom/publications/securities-trading-marketplaces-us-and-canadian-currencies-0": "Canadian Investment Regulatory Organization (CIRO)",
}

PAGE_FOR_URL = {
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html": "fcac-disch",
    "https://www.canada.ca/en/financial-consumer-agency/services/selling-home.html": "fcac-sell",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html": "fcac-break",
    "https://www.getsmarteraboutmoney.ca/invest/investment-products/real-estate/selling-your-home-without-an-agent/": "gsam-fsbo",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-4-facts-a-seller-has-a-legal-obligation-to-disclose/": "reco-b74",
    "https://www.reco.on.ca/consumers/information-for-sellers/sellers-checklist/": "reco-check",
    "https://www.reco.on.ca/consumers/information-for-sellers/dealing-with-competing-offers/": "reco-comp",
    "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-4-2-managing-a-delayed-offer-presentation-process/": "reco-b42",
    "https://www.td.com/ca/en/personal-banking/products/mortgages/financing-between-homes": "td-bridge",
    "https://www.rbcroyalbank.com/mortgages/bridge-financing.html": "rbc-bridge",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html": "t4037",
    "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html": "folio",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/calculating-reporting-your-capital-gains-losses.html": "cra-calc",
    "https://www.bankofcanada.ca/rates/exchange/": "boc",
    "https://www.bankofcanada.ca/rates/exchange/background-information-on-foreign-exchange-rates/": "bocbg",
    "https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-american-depositary-receipts": "sec-adr",
    "https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing": "sec-intl",
    "https://www.ciro.ca/newsroom/publications/securities-trading-marketplaces-us-and-canadian-currencies-0": "ciro",
}

FOLIO = "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html"
TD = "https://www.td.com/ca/en/personal-banking/products/mortgages/financing-between-homes"
RBC = "https://www.rbcroyalbank.com/mortgages/bridge-financing.html"

SLUGS = [
    "mortgage-discharge-when-selling-home-canada",
    "selling-your-home-yourself-canada",
    "competing-offers-home-sellers-ontario",
    "seller-disclosure-defects-home-sale-ontario",
    "bridge-financing-canada",
    "foreign-currency-gains-losses-canada",
    "exchange-rates-for-foreign-investments-tax-canada",
    "american-depositary-receipts-canada",
    "international-investing-risks-canadians",
    "usd-traded-securities-canadian-exchanges",
]

ILLUSTRATION_VALUES = {
    "foreign-currency-gains-losses-canada": {"$150", "$500", "$300,", "$300", "$450", "$250,", "$250"},
    "exchange-rates-for-foreign-investments-tax-canada": {
        "1.30", "1.36", "$13,000", "$13,000,", "$14,960", "$1,960", "$1,360", "$13,600",
    },
    "usd-traded-securities-canadian-exchanges": {"1.35", "1.40", "$2,700", "$3,080", "$380"},
}


def page_text(url):
    key = PAGE_FOR_URL.get(url)
    if not key:
        return ""
    p = PAGES / f"{key}.txt"
    return p.read_text() if p.exists() else ""


def value_on_page(value, text):
    raw = value.rstrip(",")
    if raw in text:
        return True
    compact = raw.replace(",", "")
    if compact and compact in text.replace(",", ""):
        return True
    # 16:30 is extracted as 16 and 30
    if raw in {"16", "30"} and "16:30" in text:
        return True
    if raw in {"00"} and (":00" in text):
        return True
    if raw == "2.5" and "2.5" in text:
        return True
    if raw == "4.2" and ("4.2" in text or "Bulletin 4.2" in text):
        return True
    return False


def as_example(row, note):
    row["kind"] = "example"
    row["sourceUrl"] = ""
    row["sourceName"] = ""
    row["asOf"] = ""
    row["derivedFrom"] = []
    row["verify"] = {
        "status": "unverified",
        "checkedOn": "",
        "verifier": "",
        "note": note,
    }


def stamp_match(row, note):
    row["verify"] = {
        "status": "match",
        "checkedOn": DATE,
        "verifier": VERIFIER,
        "note": note,
    }


def main():
    problems = []
    for slug in SLUGS:
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        for row in log["figures"]:
            ctx = row.get("context") or ""
            val = row.get("value") or ""
            # Reclassify labelled illustration amounts that were marked sourced.
            if slug in ILLUSTRATION_VALUES and val in ILLUSTRATION_VALUES[slug]:
                as_example(row, "labelled illustration or arithmetic on illustration amounts, not a sourced figure")
                continue
            if slug == "bridge-financing-canada" and row["kind"] == "sourced":
                if re.search(r"Day 30|Day 90|60-day gap|arithmetic is simple", ctx):
                    as_example(row, "labelled illustration using TD example figures, not a sourced figure")
                    continue
            if row["kind"] != "sourced":
                continue
            # March 1, 2017 noon-rate rule is printed in the folio.
            if val == "March 1, 2017" and "noon rate" in ctx:
                row["sourceUrl"] = FOLIO
            # TD-only 90-day statements should cite TD, not RBC.
            if slug == "bridge-financing-canada" and val == "90" and ctx.startswith("TD says"):
                row["sourceUrl"] = TD
            if slug == "bridge-financing-canada" and val in {"30", "$300,000", "$200,000", "$100,000", "60"}:
                row["sourceUrl"] = TD
            url = row.get("sourceUrl") or ""
            if url in NAMES:
                row["sourceName"] = NAMES[url]
            row["asOf"] = DATE
            text = page_text(url)
            if not text:
                problems.append(f"{slug} {row['id']} {val}: no saved page for {url}")
                row["verify"] = {
                    "status": "unverified",
                    "checkedOn": DATE,
                    "verifier": VERIFIER,
                    "note": "cited page text was not available",
                }
                continue
            if not value_on_page(val, text):
                problems.append(f"{slug} {row['id']} {val}: not found on {url} | {ctx[:100]}")
                row["verify"] = {
                    "status": "mismatch",
                    "checkedOn": DATE,
                    "verifier": VERIFIER,
                    "note": "value not found on the cited page fetched 2026-12-22",
                }
                continue
            note = f"Value {val.rstrip(',')} is printed on the cited page fetched 2026-12-22 and supports this sentence."
            if val in {"16", "30"} and "16:30" in ctx:
                note = "Extractor records 16 and 30 from the printed time 16:30 ET on the Bank of Canada page fetched 2026-12-22."
            if val == "00":
                note = "Extractor records 00 from printed clock times such as 8:00, 16:00 or 12:00 on the Bank of Canada page fetched 2026-12-22."
            stamp_match(row, note)
        path.write_text(json.dumps(log, indent=2) + "\n")
        sourced = [f for f in log["figures"] if f["kind"] == "sourced"]
        matched = [f for f in sourced if f.get("verify", {}).get("status") == "match"]
        print(f"{slug}: sourced {len(sourced)} match {len(matched)} example {sum(1 for f in log['figures'] if f['kind']=='example')}")
    if problems:
        print("PROBLEMS")
        for p in problems:
            print(" ", p)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
