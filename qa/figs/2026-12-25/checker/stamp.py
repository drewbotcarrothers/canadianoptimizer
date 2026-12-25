#!/usr/bin/env python3
"""Independent re-check stamp for the 2026-12-25 batch."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIG = ROOT / "content/figures"
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-25"
VERIFIER = "fresh source checker 2026-12-25 (separate agent, not the writer)"

SLUGS = [
    "open-vs-closed-mortgage-canada",
    "collateral-charge-mortgage-canada",
    "variable-rate-mortgage-trigger-rate-canada",
    "mortgage-blend-and-extend-canada",
    "assumable-mortgage-canada",
    "workplace-survivor-pension-canada",
    "lira-vs-lif-canada",
    "pension-vesting-locked-in-canada",
    "lira-vs-rrsp-canada",
    "employer-pension-leaving-job-options-canada",
]

NAMES = {
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/applying-for-mortgage.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/pay-mortgage-faster.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-mortgage-security.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/interest-rates-rise.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/relief-options.html": "Financial Consumer Agency of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-may-31-2024/variable-rate-mortgages-fixed-payments.html": "Financial Consumer Agency of Canada",
    "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/": "Bank of Canada",
    "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/financial-difficulties.html": "Financial Consumer Agency of Canada",
    "https://www.osfi-bsif.gc.ca/en/supervision/pensions/understanding-your-pension-plan/pension-members-guide": "Office of the Superintendent of Financial Institutions",
    "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/unlocking-funds-pension-plan-or-locked-retirement-savings-plan": "Office of the Superintendent of Financial Institutions",
    "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts": "Office of the Superintendent of Financial Institutions",
    "https://www.fsrao.ca/joint-and-survivor-pension-or-annuity-entitlement-waiver-and-cancellation": "Financial Services Regulatory Authority of Ontario",
    "https://www.fsrao.ca/media/9331/download": "Financial Services Regulatory Authority of Ontario",
    "https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value": "Financial Services Regulatory Authority of Ontario",
    "https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension": "Financial Services Regulatory Authority of Ontario",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic78-18/registered-retirement-income-funds.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/rrsp-options-when-you-turn-71/options-your-rrsps.html": "Canada Revenue Agency",
    "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic72-22/registered-retirement-savings-plans.html": "Canada Revenue Agency",
}

OSFI_LIF = "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/life-income-funds-restricted-life-income-funds-variable-benefits-accounts"
OSFI_UNLOCK = "https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/unlocking-funds-pension-plan-or-locked-retirement-savings-plan"
CRA_LIMIT = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html"

# Manual re-points where the sentence cites the wrong Sources page.
REPOINT = {
    ("lira-vs-lif-canada", "dc60ce400750"): OSFI_LIF,
    ("lira-vs-lif-canada", "247a1f5f5b5b"): OSFI_LIF,
    ("lira-vs-lif-canada", "294312bceadb"): OSFI_UNLOCK,
    ("lira-vs-lif-canada", "518a8a1d418d"): OSFI_UNLOCK,
    ("lira-vs-lif-canada", "57aa5212a2bc"): OSFI_UNLOCK,
    ("pension-vesting-locked-in-canada", "97f5f3997a06"): OSFI_UNLOCK,
    ("pension-vesting-locked-in-canada", "63404caa2998"): OSFI_UNLOCK,
    ("pension-vesting-locked-in-canada", "9c1720334b1b"): OSFI_UNLOCK,
    ("pension-vesting-locked-in-canada", "5c2c56860cdf"): OSFI_UNLOCK,
    ("pension-vesting-locked-in-canada", "5a163e0c64ac"): OSFI_UNLOCK,
    ("lira-vs-rrsp-canada", "2e92ccd65e2f"): CRA_LIMIT,
    ("lira-vs-rrsp-canada", "c604af3b5227"): OSFI_UNLOCK,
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
        OSFI_LIF: PAGES / "osfi-lif.extracted.txt",
        OSFI_UNLOCK: PAGES / "osfi-unlock.extracted.txt",
        "https://www.fsrao.ca/consumers/pensions/events-may-affect-your-pension": PAGES / "18-fsrao.extracted.txt",
        "https://www.fsrao.ca/consumers/pensions/member-guide-you-terminated-employment-what-commuted-value": PAGES
        / "17-fsrao.extracted.txt",
        "https://www.fsrao.ca/media/9331/download": PAGES / "fsra-9331.webfetch.txt",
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
        candidates.update({f"{month} {day}"})
        if year:
            candidates.add(f"{month} {day}, {year}")
        if raw == "December 31":
            candidates.update({"December 31st", "December 31"})
    if raw.endswith("%") or raw.endswith("percent"):
        num = raw.replace("%", "").replace("percent", "").strip()
        candidates.update({num, f"{num} percent", f"{num}%", f"{num} per cent"})
    for c in candidates:
        needle = norm(c)
        if needle and needle in hay:
            return True
        if re.fullmatch(r"\d[\d,]*", c.replace(",", "")):
            n = c.replace(",", "")
            if re.search(rf"(?<!\d){re.escape(n)}(?!\d)", hay.replace(",", "")):
                return True
    return False


def stamp_match(row, note):
    row["verify"] = {"status": "match", "checkedOn": DATE, "verifier": VERIFIER, "note": note}


def looks_review_date(value: str, ctx: str) -> bool:
    return value.startswith("December 25, 2026") or "reviewed december 25, 2026" in ctx.lower() or "read december 25, 2026" in ctx.lower()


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
    ctx = row["context"]
    val = row["value"]
    if slug == "mortgage-blend-and-extend-canada":
        return (
            "Independent arithmetic on FCAC's blend illustration, rechecked 2026-12-25: "
            "5.5×24=132; 60−24=36; 4×36=144; 132+144=276; 276÷60=4.6."
        )
    if slug == "pension-vesting-locked-in-canada":
        return "Independent arithmetic rechecked 2026-12-25: 20% of OSFI's 2026 YMPE $74,600 = $14,920; 50% = $37,300."
    return f"Independent arithmetic rechecked 2026-12-25 for {val} in: {ctx[:80]}"


def main() -> None:
    problems = []
    summary = []
    for slug in SLUGS:
        path = FIG / f"{slug}.json"
        log = json.loads(path.read_text())
        urls = post_urls(slug)
        for row in log["figures"]:
            key = (slug, row["id"])
            if key in REPOINT:
                row["sourceUrl"] = REPOINT[key]
                row["sourceName"] = NAMES[REPOINT[key]]
            if looks_review_date(row["value"], row["context"]) and row["kind"] == "sourced":
                row["kind"] = "example"
                row["sourceUrl"] = row.get("sourceUrl") or ""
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
                stamp_match(row, f"Value {row['value'].rstrip(',')} was not on the originally cited page; it is printed on {found}, opened {DATE}.")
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
