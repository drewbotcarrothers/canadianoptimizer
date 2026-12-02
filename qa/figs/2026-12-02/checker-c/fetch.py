#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-02 part-c independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
canada.ca pages use headless Chrome. Justice Laws HTML uses curl, then Chrome if the body is thin.
"""
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

# key, url. Keys are stable filenames.
JOBS = [
    ("sep-marital-status", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-address-information/marital-status.html"),
    ("sep-benefits-marital", "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html"),
    ("sep-rc65", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc65.html"),
    ("sep-support-hub", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments.html"),
    ("sep-amount-claim", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/what-amount-claim-report.html"),
    ("sep-register-order", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/registering-your-court-order-written-agreement.html"),
    ("sep-lines-21999", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-21999-22000-support-payments-made.html"),
    ("sep-folio", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c3-support-payments.html"),
    ("sep-t1158", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1158.html"),
    ("sep-t1157", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1157.html"),
    ("sep-line-30400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html"),
    ("sep-shared-custody", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/shared-custody-amount-eligible-dependant.html"),
    ("sep-indexation", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"),
    ("sep-t2220", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2220.html"),
    ("sep-ita-73", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-73.html"),
    ("sep-ita-745", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.5.html"),
    ("sep-ita-146", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.html"),
    ("pay-filing-dates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html"),
    ("pay-late-penalty", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html"),
    ("pay-q4-2026", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html"),
    ("pay-q1-2027", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html"),
    ("pay-rates-index", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html"),
    ("pay-arrangements", "https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/payment-arrangements.html"),
    ("pay-contact", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/contact-canada-revenue-agency-about-your-debt.html"),
    ("pay-legal", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/personal-debt/legal-warning.html"),
    ("pay-offset", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/how-payments-applied-offset-debt.html"),
    ("pay-collections", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra.html"),
    ("pay-instalment", "https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/income-tax-instalments/interest-penalty-charges.html"),
    ("pay-waive", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html"),
    ("pay-ita-161", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def slug_file(key: str) -> str:
    return key


def write_url(key, requested, final, status, started, fetched, err=""):
    lines = [requested, final, str(status), f"started {started}", f"fetched {fetched}"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")


def curl_fetch(key, url):
    started = now()
    try:
        proc = subprocess.run(
            [
                "curl", "-sS", "-L", "--max-time", "60",
                "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "-w", "\n__HTTP__%{http_code}__URL__%{url_effective}",
                url,
            ],
            check=False,
            capture_output=True,
        )
        raw = proc.stdout.decode("utf-8", errors="replace")
        status = None
        final = url
        m = re.search(r"\n__HTTP__(\d+)__URL__(.*)$", raw, re.S)
        body = raw
        if m:
            status = int(m.group(1))
            final = m.group(2).strip()
            body = raw[: m.start()]
        text = re.sub(r"<script[\s\S]*?</script>", " ", body, flags=re.I)
        text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.I)
        text = re.sub(r"<[^>]+>", " ", text)
        text = re.sub(r"&nbsp;", " ", text)
        text = re.sub(r"&amp;", "&", text)
        text = re.sub(r"&#160;", " ", text)
        text = re.sub(r"\s+", " ", text).strip()
        fetched = now()
        if proc.returncode != 0 or not text or len(text) < 400:
            err = proc.stderr.decode("utf-8", errors="replace")[:300]
            write_url(key, url, final, status, started, fetched, err or "thin body")
            print(key, "CURL-THIN", status, len(text), flush=True)
            return False
        (PAGES / f"{key}.txt").write_text(text)
        (PAGES / f"{key}.full.txt").write_text(text)
        write_url(key, url, final, status, started, fetched)
        print(key, "CURL", status, final, "chars", len(text), fetched, flush=True)
        return True
    except Exception as e:
        fetched = now()
        write_url(key, url, url, None, started, fetched, str(e)[:300])
        print(key, "CURL-ERR", str(e)[:150], flush=True)
        return False


def chrome_fetch(ctx, key, url):
    pg = ctx.new_page()
    started = now()
    status = None
    final = url
    err = ""
    text = ""
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(6000)
        try:
            pg.evaluate(
                """() => {
                    document.querySelectorAll('details').forEach(d => d.open = true);
                    document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                        if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                    });
                }"""
            )
            pg.wait_for_timeout(2000)
        except Exception:
            pass
        final = pg.url
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        (PAGES / f"{key}.txt").write_text(text)
        (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
        fetched = now()
    except Exception as e:
        err = str(e)[:400]
        fetched = now()
        print(key, "ERR", err, flush=True)
    write_url(key, url, final, status, started, fetched, err)
    print(key, status, final, "chars", len(text), fetched, flush=True)
    pg.close()
    return len(text) > 400 and not err


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    laws = [(k, u) for k, u in jobs if "laws-lois.justice.gc.ca" in u]
    web = [(k, u) for k, u in jobs if "laws-lois.justice.gc.ca" not in u]
    retry = []
    for k, u in laws:
        if not curl_fetch(k, u):
            retry.append((k, u))
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for k, u in web + retry:
            chrome_fetch(ctx, k, u)
        b.close()


if __name__ == "__main__":
    main()
