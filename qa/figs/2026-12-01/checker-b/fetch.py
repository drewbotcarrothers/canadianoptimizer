"""Fetch 2026-12-01 checker-b sources with headless Chrome via Playwright.

Writes pages/<key>.txt (visible text), pages/<key>.full.txt (textContent),
and pages/<key>.url (requested URL, final URL, HTTP status, fetch time ISO).
"""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(parents=True, exist_ok=True)

# key=url pairs on argv, or the default set for this batch.
DEFAULTS = [
    ("line-21900", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21900-moving-expenses.html"),
    ("meal-vehicle-rates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions/meal-vehicle-rates-used-calculate-travel-expenses.html"),
    ("t1-m-form", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-m.html"),
    ("home-office", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses.html"),
    ("eligibility-detailed", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/who-claim/detailed-method.html"),
    ("work-space-use", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/work-space-use.html"),
    ("how-claim", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/how-claim.html"),
    ("expenses-can-claim", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/expenses-can-claim.html"),
    ("t4044", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4044/employment-expenses.html"),
]


def jobs():
    if len(sys.argv) > 1:
        return [a.split("=", 1) for a in sys.argv[1:]]
    return DEFAULTS


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for key, url in jobs():
            page = ctx.new_page()
            status = None
            final = url
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                page.wait_for_timeout(4000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => d.open = true);
                        }"""
                    )
                    page.wait_for_timeout(1500)
                except Exception:
                    pass
                status = resp.status if resp else None
                final = page.url
                visible = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = page.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                (PAGES / f"{key}.txt").write_text(visible)
                (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
                (PAGES / f"{key}.url").write_text(f"{url}\n{final}\n{status}\n{fetched}\n")
                print(key, status, final, len(visible), fetched, flush=True)
            except Exception as e:
                (PAGES / f"{key}.url").write_text(f"{url}\n{final}\n{status}\n{fetched}\nERROR {e}\n")
                print(key, "ERR", str(e)[:300], flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
