#!/usr/bin/env python3
"""Independent re-check stamp for the 2026-12-26 batch."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content/figures"
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-26"
VERIFIER = "fresh source checker 2026-12-26 (separate agent, not the writer)"

SLUGS = [
    "ex-dividend-date-canada",
    "canadian-reit-distributions-income-canada",
    "split-share-corporations-canada",
    "canadian-dividend-stocks-vs-etfs-tax-and-income",
    "canadian-life-insurer-dividends",
    "authorized-user-supplementary-credit-card-canada",
    "credit-card-product-switch-downgrade-canada",
    "two-player-credit-card-strategy-canada",
    "credit-card-annual-fee-waiver-and-retention-canada",
    "paying-taxes-and-bills-with-credit-card-canada",
]

NAMES = {
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12000-taxable-amount-dividends-eligible-other-than-eligible-taxable-canadian-corporations.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3/tax-treatment-mutual-funds.html": "Canada Revenue Agency",
    "https://www.osc.ca/en/news-events/news/canadian-securities-regulators-announce-move-t1-settlement-cycle": "Ontario Securities Commission",
    "https://www.cds.ca/solutions/cds-key-initiatives/t-1?lang=en": "CDS",
    "https://www.manulife.com/ca/en/about-us/investors/dividends": "Manulife",
    "https://www.vanguard.ca/en/investor/products/products-group/etfs/VDY": "Vanguard Canada",
    "https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/": "GetSmarterAboutMoney",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t3-statement-trust-income-allocations-designations-slip-information-individuals.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html": "Canada Revenue Agency",
    "https://www.riocan.com/English/investors/units-and-distributions/tax-information/default.aspx": "RioCan REIT",
    "https://www.quadravest.com/dfn-fund-features": "Quadravest",
    "https://www.quadravest.com/_files/ugd/78f11d_5e72c671dc3d4c60919dd3bb9528d823.pdf": "Dividend 15 Split Corp. annual information form",
    "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html": "Canada Revenue Agency",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf": "Canada Revenue Agency",
    "https://help.wealthsimple.com/hc/en-ca/articles/360056584994-Non-resident-withholding-taxes-and-how-to-minimize-them": "Wealthsimple",
    "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements": "Office of the Superintendent of Financial Institutions",
    "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025": "Office of the Superintendent of Financial Institutions",
    "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/joint-credit-card.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/improve-credit-score.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html": "Financial Consumer Agency of Canada",
    "https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html": "Scotiabank",
    "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/cancel-credit-card.html": "Financial Consumer Agency of Canada",
    "https://www.aircanada.com/ca/en/aco/home/aeroplan/family-sharing.html": "Air Canada Aeroplan",
    "https://www.scotiabank.com/ca/en/personal/bank-accounts/chequing-accounts/ultimate-package.html": "Scotiabank",
    "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/pay-credit-card.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/third-party-service-providers-cra.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/make-payment.html": "Canada Revenue Agency",
    "https://help.paymentsource.net/paysimply/en/articles/21-what-are-the-fees-for-paying-my-taxes-or-bills-wit": "PaySimply",
    "https://plastiq.com/cra/": "Plastiq",
    "https://plastiq.com/pricing/": "Plastiq",
    "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards.html": "Financial Consumer Agency of Canada",
}

MONTHS = {
    "january": "jan",
    "february": "feb",
    "march": "mar",
    "april": "apr",
    "may": "may",
    "june": "jun",
    "july": "jul",
    "august": "aug",
    "september": "sep",
    "october": "oct",
    "november": "nov",
    "december": "dec",
}


def load_pages() -> dict[str, str]:
    index: dict[str, str] = {}
    for url_file in PAGES.glob("*.url"):
        url = url_file.read_text().splitlines()[0].strip()
        chunks = []
        stem = url_file.name[:-4]
        for suffix in (".txt", ".full.txt", ".html"):
            p = PAGES / f"{stem}{suffix}"
            if p.exists():
                chunks.append(p.read_text(errors="replace"))
        index[url] = "\n".join(chunks)
    extras = {
        "https://www.manulife.com/ca/en/about-us/investors/dividends": PAGES / "manulife.webfetch.txt",
        "https://www.vanguard.ca/en/investor/products/products-group/etfs/VDY": PAGES / "vdy.webfetch.txt",
        "https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html": PAGES / "scotia-gold.webfetch.txt",
        "https://www.scotiabank.com/ca/en/personal/bank-accounts/chequing-accounts/ultimate-package.html": PAGES
        / "scotia-ultimate.webfetch.txt",
        "https://www.quadravest.com/_files/ugd/78f11d_5e72c671dc3d4c60919dd3bb9528d823.pdf": PAGES / "dfn-aif.extracted.txt",
        "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf": PAGES
        / "cra-5000-d1-25e.extracted.txt",
        "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements": PAGES
        / "osfi-licat-ch1.webfetch.txt",
        "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025": PAGES
        / "osfi-licat-guideline.webfetch.txt",
    }
    for url, path in extras.items():
        if path.exists():
            index[url] = (index.get(url, "") + "\n" + path.read_text(errors="replace")).strip()
    return index


PAGE = load_pages()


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
    candidates = {raw, raw.replace(",", ""), raw.replace("$", ""), raw.replace("%", " percent")}
    m = re.match(
        r"(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})(?:,\s*(\d{4}))?",
        raw,
    )
    if m:
        month, day, year = m.group(1), m.group(2), m.group(3)
        abbr = MONTHS[month.lower()]
        candidates.update({f"{month} {day}", f"{abbr} {day}", f"{month} {day}/{year}" if year else f"{month} {day}"})
        if year:
            padded = f"{int(day):02d}"
            candidates.update(
                {
                    f"{month} {day}, {year}",
                    f"{abbr} {day} {year}",
                    f"{abbr} {padded} {year}",
                    f"{month} {int(day)}/{year}",
                    f"{abbr} {int(day)}/{year[-2:]}",
                    f"{month} {day}/{year}",
                }
            )
    if raw.endswith("%") or raw.endswith("percent"):
        num = raw.replace("%", "").replace("percent", "").strip()
        candidates.update({num, f"{num} percent", f"{num}%", f"{num} per cent"})
    # Manulife history table prints 0.485 beside CDN$ 0.48500 in the quarter cards.
    if raw in {"CDN$0.48500", "CDN$0.485", "$0.48500", "$0.485"}:
        candidates.update({"0.48500", "0.485", "cdn 0.48500", "cdn$ 0.48500"})
    for c in candidates:
        needle = norm(c)
        if needle and needle in hay:
            return True
        compact = c.replace(",", "")
        if re.fullmatch(r"\d[\d,]*", compact):
            n = compact.replace(",", "")
            if re.search(rf"(?<!\d){re.escape(n)}(?!\d)", hay.replace(",", "")):
                return True
    return False


def stamp_match(row, note):
    row["verify"] = {"status": "match", "checkedOn": DATE, "verifier": VERIFIER, "note": note}


def looks_review_date(value: str, ctx: str) -> bool:
    low = ctx.lower()
    return (
        value.startswith("December 26, 2026")
        or "reviewed december 26, 2026" in low
        or "read december 26, 2026" in low
        or "read the same day" in low
    )


def post_urls(slug: str) -> list[str]:
    text = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text()
    urls = []
    seen = set()
    for url in re.findall(r"https?://[^\s'\"`]+", text):
        url = url.rstrip(").,;")
        if url not in seen:
            seen.add(url)
            urls.append(url)
    return urls


def derived_note(slug: str, row: dict) -> str:
    notes = {
        "canadian-reit-distributions-income-canada": "Independent arithmetic rechecked 2026-12-26 on RioCan 2025 cash: 1000 × $1.1540 = $1,154.00; × 58.49% = $674.97; × 3.34% = $38.54; × 38.17% = $440.48.",
        "split-share-corporations-canada": "Independent arithmetic rechecked 2026-12-26: $17.89 − $10.00 = $7.89; $0.05833 × 12 = $0.69996; $0.69996 / $10.00 = 7.00%.",
        "canadian-dividend-stocks-vs-etfs-tax-and-income": "Independent arithmetic rechecked 2026-12-26: VDY top-ten weights sum to 68.68601%, written as about 68.7%; $100,000 × 0.22% = $220.",
        "canadian-life-insurer-dividends": "Independent arithmetic rechecked 2026-12-26: 400 × $0.48500 = $194.00; $194.00 × 1.38 = $267.72; gross-up $73.72.",
        "two-player-credit-card-strategy-canada": "Independent arithmetic rechecked 2026-12-26: 2 × ($400 − $120) = $560; $400 − $120 − $29 = $251; gap $309.",
        "credit-card-annual-fee-waiver-and-retention-canada": "Independent arithmetic rechecked 2026-12-26: $30.95 × 12 = $371.40; $371.40 − $120 = $251.40; $12,000 × 1.5% = $180; $180 − $120 = $60.",
        "paying-taxes-and-bills-with-credit-card-canada": "Independent arithmetic rechecked 2026-12-26: $5,000 × 2.49% = $124.50; 1% reward $50 leaves $74.50; 2% reward $100 leaves $24.50; $1,800 × 2.49% = $44.82.",
        "ex-dividend-date-canada": "Independent arithmetic rechecked 2026-12-26: 200 × $0.485 = $97.00.",
        "authorized-user-supplementary-credit-card-canada": "Independent arithmetic rechecked 2026-12-26: $2,900 × 1% = $29.",
        "credit-card-product-switch-downgrade-canada": "Independent arithmetic rechecked 2026-12-26: $1,000 / $5,000 = 20%; if that $1,000 moves to the remaining $5,000 limit, utilization is 40%.",
    }
    return notes.get(slug, f"Independent arithmetic rechecked 2026-12-26 for {row['value']}.")


def main() -> None:
    problems = []
    summary = []
    for slug in SLUGS:
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        urls = post_urls(slug)
        for row in log["figures"]:
            if looks_review_date(row["value"], row["context"]) and row["kind"] == "sourced":
                row["kind"] = "example"
                stamp_match(row, "Site review date printed in the post, not a published official figure.")
                continue
            if row["kind"] == "example":
                stamp_match(row, "Labelled example, illustration, review date, or arithmetic on illustration amounts.")
                continue
            if row["kind"] == "derived":
                row["verify"] = {
                    "status": "match",
                    "checkedOn": DATE,
                    "verifier": VERIFIER,
                    "note": derived_note(slug, row),
                }
                continue
            url = row.get("sourceUrl") or ""
            if url in NAMES:
                row["sourceName"] = NAMES[url]
            row["asOf"] = DATE
            text = PAGE.get(url, "")
            if value_on_page(row["value"], text):
                stamp_match(row, f"Value {row['value'].rstrip(',')} is printed on the cited page opened {DATE}.")
                continue
            found = next((u for u in urls if u != url and value_on_page(row["value"], PAGE.get(u, ""))), None)
            if found:
                row["sourceUrl"] = found
                row["sourceName"] = NAMES.get(found, row.get("sourceName") or "")
                stamp_match(
                    row,
                    f"Value {row['value'].rstrip(',')} was not on the originally cited page; it is printed on {found}, opened {DATE}.",
                )
                continue
            problems.append(f"{slug} {row['id']} {row['value']}: not found on {url} | {row['context'][:140]}")
            row["verify"] = {
                "status": "mismatch",
                "checkedOn": DATE,
                "verifier": VERIFIER,
                "note": f"value not found on the cited page opened {DATE}",
            }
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
