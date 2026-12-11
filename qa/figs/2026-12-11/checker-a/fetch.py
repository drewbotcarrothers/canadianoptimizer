#!/usr/bin/env python3
"""Fetch 2026-12-11 checker-a HTML sources with headless Chrome via Playwright.

Writes pages/<key>.txt (innerText), pages/<key>.full.txt (textContent),
and pages/<key>.url (requested URL, final URL, HTTP status, fetch time UTC).
"""
import sys
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
CHROME = "/usr/local/bin/google-chrome"

JOBS = [
    ("index", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"),
    ("rates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
    ("line30000", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30000-basic-personal-amount.html"),
    ("td1idx", "https://www.canada.ca/en/revenue-agency/services/forms-publications/td1-personal-tax-credits-returns/td1-forms-pay-received-on-january-1-later.html"),
    ("t8page", "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026.html"),
    ("t27page", "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan.html"),
    ("s117", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html"),
    ("s118", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html"),
    ("s248", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html"),
    ("line44000", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-44000-refundable-quebec-abatement.html"),
    ("t2203", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2203.html"),
    ("s120", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.html"),
    ("s120fr", "https://laws-lois.justice.gc.ca/fra/lois/I-3.3/section-120.html"),
]


def main():
    want = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not want or k in want]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for key, url in jobs:
            page = ctx.new_page()
            status = None
            final = url
            err = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                page.wait_for_timeout(8000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => d.open = true);
                          document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                          });
                        }"""
                    )
                    page.wait_for_timeout(2000)
                except Exception:
                    pass
                status = resp.status if resp else None
                final = page.url
                text = page.evaluate("() => document.body ? document.body.innerText : ''")
                full = page.evaluate("() => document.body ? document.body.textContent : ''")
                (PAGES / f"{key}.txt").write_text(text or "", encoding="utf-8")
                (PAGES / f"{key}.full.txt").write_text(full or "", encoding="utf-8")
            except Exception as e:
                err = str(e)[:400]
                (PAGES / f"{key}.txt").write_text("", encoding="utf-8")
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            (PAGES / f"{key}.url").write_text(
                f"{url}\n{final}\n{status}\n{fetched}\n{err}\n",
                encoding="utf-8",
            )
            n = (PAGES / f"{key}.txt").stat().st_size
            print(f"{key} status={status} bytes={n} final={final} {err}", flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
