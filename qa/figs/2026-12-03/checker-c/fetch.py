"""Fetch Canada.ca pages with headless Chrome for the 2026-12-03 part-c check.

Writes pages/<key>.txt (visible text), pages/<key>.full.txt (textContent) and
pages/<key>.url (requested URL, final URL, HTTP status, fetch time).
"""
import re
import sys
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

JOBS = [
    ("ei-rates", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("ei-benefits", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html"),
    ("ei-premiums", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/premiums.html"),
    ("ei-eligibility", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html"),
    ("cpp-rates", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html"),
    ("cpp2-rates", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html"),
    ("cpp-about", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp.html"),
    ("line-22215", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22215-deduction-for-cpp-or-qpp-enhanced-contributions-on-employment-income.html"),
    ("line-22200", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22200-deduction-cpp-qpp-contributions-on-self-employment-other-earnings.html"),
    ("line-30800", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30800-cpp-qpp-contributions-through-employment.html"),
]

EXPAND = """() => {
  document.querySelectorAll('details').forEach(d => { d.open = true; });
  document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e => {
    if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
  });
}"""


def fetch_one(ctx, key, url):
    pg = ctx.new_page()
    started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(8000)
        try:
            pg.evaluate(EXPAND)
            pg.wait_for_timeout(2000)
        except Exception:
            pass
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        status = r.status if r else None
        final = pg.url
        if len(text.strip()) < 800:
            pg.wait_for_timeout(6000)
            try:
                pg.evaluate(EXPAND)
            except Exception:
                pass
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
            final = pg.url
        open(f"pages/{key}.txt", "w").write(text)
        open(f"pages/{key}.full.txt", "w").write(re.sub(r"\s+", " ", full))
        open(f"pages/{key}.url", "w").write(f"{url}\n{final}\n{status}\n{started}\n")
        print(key, status, len(text), final[:90], started)
        return status, len(text)
    except Exception as e:
        open(f"pages/{key}.url", "w").write(f"{url}\n\nERR\n{started}\n{e}\n")
        print(key, "ERR", str(e)[:200])
        return None, 0
    finally:
        pg.close()


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for k, u in jobs:
            fetch_one(ctx, k, u)
        b.close()


if __name__ == "__main__":
    main()
