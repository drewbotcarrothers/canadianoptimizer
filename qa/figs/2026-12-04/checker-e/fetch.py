"""Fetch primary sources for the 2026-12-04 part-e check.

Canada.ca and Revenu Québec are opened in headless Chrome. Each page is saved
as pages/<key>.txt plus pages/<key>.url (requested URL, final URL, HTTP status,
fetch time). Do not invent page text.
"""
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)

JOBS = [
    ("line-31270", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31270-home-buyers-amount.html"),
    ("cra-rates-2025", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"),
    ("cra-rates-2026", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
    ("cra-rc4028", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4028/gst-hst-new-housing-rebate.html"),
    ("rq-rrif", "https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/special-cases-source-deductions-and-employer-contributions/payments-from-an-rrsp-a-vrsp-a-prpp-or-a-rrif/"),
    ("cra-rrsp-rrif-faq", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs.html"),
    ("cra-rc4157", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4157/deducting-income-tax-on-pension-other-income-filing-t4a-slip-summary.html"),
    ("cra-t4079", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4079/t4rsp-t4rif-guide.html"),
    ("cra-prescribed-factors", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/chart-prescribed-factors.html"),
    ("cra-receiving-rrif", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif/receiving-income-a-rrif.html"),
    ("cra-t4061", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4061/nr4-non-resident-tax-withholding-remitting-reporting.html"),
    ("cra-t4058", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4058/non-residents-income-tax.html"),
    ("cra-pension-splitting", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/pension-income-splitting/eligible-pension-income.html"),
    ("cra-line-31400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html"),
]

def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for key, url in jobs:
            page = ctx.new_page()
            t0 = time.time()
            status = None
            final = url
            err = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                page.wait_for_timeout(4000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => { d.open = true; });
                          document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                          });
                        }"""
                    )
                    page.wait_for_timeout(1500)
                except Exception:
                    pass
                text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                final = page.url
                if len(text.strip()) < 400:
                    page.wait_for_timeout(5000)
                    text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                    final = page.url
            except Exception as e:
                err = str(e)[:300]
                text = ""
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            (PAGES / f"{key}.txt").write_text(text)
            (PAGES / f"{key}.url").write_text(
                f"{url}\n{final}\nstatus={status}\nfetched={fetched}\nchars={len(text)}\nelapsed_s={time.time()-t0:.1f}\n{err}\n"
            )
            print(f"{key} status={status} chars={len(text)} {time.time()-t0:.1f}s {final[:90]} {err}")
            page.close()
        browser.close()

if __name__ == "__main__":
    main()
