#!/usr/bin/env python3
"""Fetch official pages with headless Chrome on 2026-12-13 and save text + url metadata.

Does not reuse the drafter's saved pages. Each .url file records the URL,
HTTP status from curl -I, and the fetch time.
"""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

OUT = Path("/agent/repos/canadianoptimizer/qa/figs/2026-12-13/checker-e/pages")
CHROME = "/usr/bin/google-chrome-stable"

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
        self.skip_tags = {"script", "style", "noscript", "svg"}
    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip += 1
        if tag in {"p", "div", "li", "h1", "h2", "h3", "h4", "tr", "br", "section"}:
            self.parts.append("\n")
        if tag == "td" or tag == "th":
            self.parts.append(" | ")
    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip:
            self.skip -= 1
        if tag in {"p", "li", "h1", "h2", "h3", "tr", "section"}:
            self.parts.append("\n")
    def handle_data(self, data):
        if self.skip:
            return
        text = data.strip()
        if text:
            self.parts.append(text + " ")

def html_to_text(html: str) -> str:
    p = TextExtractor()
    p.feed(html)
    text = "".join(p.parts)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def http_status(url: str) -> str:
    try:
        r = subprocess.run(
            [
                "curl", "-sI", "-L", "--max-redirs", "5", "--max-time", "30",
                "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "-o", "/dev/null", "-w", "%{http_code} %{url_effective}",
                url,
            ],
            capture_output=True, text=True, timeout=40,
        )
        return (r.stdout or r.stderr or "000").strip()
    except Exception as e:
        return f"ERR {e}"

def fetch(name: str, url: str):
    OUT.mkdir(parents=True, exist_ok=True)
    html_path = OUT / f"{name}.html"
    started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    cmd = [
        CHROME, "--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
        "--virtual-time-budget=20000", "--timeout=45000", "--dump-dom", url,
    ]
    print(f"FETCH {name}", flush=True)
    r = subprocess.run(cmd, capture_output=True, timeout=70)
    html = r.stdout.decode("utf-8", errors="replace")
    html_path.write_text(html, encoding="utf-8")
    text = html_to_text(html)
    status = http_status(url)
    meta = (
        f"URL: {url}\n"
        f"HTTP: {status}\n"
        f"Fetched: {started}\n"
        f"Tool: google-chrome-stable headless dump-dom (real browser, 2026-12-13 checker-e)\n"
        f"HTML bytes: {len(html)}\n"
        f"Text chars: {len(text)}\n"
    )
    (OUT / f"{name}.url").write_text(meta, encoding="utf-8")
    (OUT / f"{name}.txt").write_text(meta + "\n----\n" + text, encoding="utf-8")
    flag = " SHORT" if len(text) < 800 else ""
    print(f"  DONE {name} status={status} html={len(html)} text={len(text)}{flag}", flush=True)
    return name, status, len(text)

JOBS = [
    ["tfsa-transfer", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/transfer.html"],
    ["tfsa-definitions", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/definitions-tfsa.html"],
    ["tfsa-excess", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/tax-payable-on-tfsas/examples-tax-payable-on-excess-tfsa-amount.html"],
    ["tfsa-what", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html"],
    ["rc240", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc240.html"],
    ["t2033", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2033.html"],
    ["rrsp-unmatured", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring/property-unmatured-rrsp.html"],
    ["rrsp-transferring", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring.html"],
    ["rrsp-withdrawals", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals.html"],
    ["rrsp-withholding", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html"],
    ["cipf-about", "https://www.cipf.ca/cipf-coverage/about-cipf-coverage"],
    ["cipf-faq", "https://www.cipf.ca/faq"],
    ["ciro-transfer", "https://www.ciro.ca/office-investor/investing-basics/transferring-accounts-between-firms"],
    ["folio-qi", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-10-registered-plans-individuals/income-tax-folio-s3-f10-c1-qualified-investments-rrsps-resps-rrifs-rdsps-tfsas.html"],
    ["finance-exchanges", "https://www.canada.ca/en/department-finance/services/designated-stock-exchanges.html"],
    ["cra-crypto-income", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/income-crypto-transactions.html"],
    ["cra-crypto-obligations", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/crypto-assets-tax-obligations.html"],
    ["tfsa-issuer", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/tax-free-savings-account-tfsa-issuers/taxes.html"],
    ["osc-81336", "https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-336/csa-staff-notice-81-336-guidance-crypto-asset-investment-funds-are-reporting-issuers"],
    ["osc-news", "https://www.osc.ca/en/news-events/news/canadian-securities-regulators-outline-expectations-investment-funds-holding-crypto-assets"],
    ["osc-81102", "https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-102-81-102cp/csa-notice-amendments-national-instrument-81-102-investment-funds-pertaining-crypto"],
]

if __name__ == "__main__":
    jobs = JOBS
    if len(sys.argv) > 1:
        want = set(sys.argv[1:])
        jobs = [j for j in JOBS if j[0] in want]
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(fetch, n, u) for n, u in jobs]
        for f in as_completed(futs):
            try:
                f.result()
            except Exception as e:
                print("FAIL", e, flush=True)
