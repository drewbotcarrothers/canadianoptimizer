#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-09 part-e independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
"""
import re
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

JOBS = [
    ("ita-s6", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-6.html"),
    ("ita-110-2", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-110.2.html"),
    ("ita-120-31", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.31.html"),
    ("line10400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-10400-other-employment-income.html"),
    ("it428", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428.html"),
    ("rates2026", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
    ("qrlsp", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/special-payments/qualifying-retroactive-lump-payments.html"),
    ("t1198", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1198.html"),
    ("fcac", "https://www.canada.ca/en/financial-consumer-agency/services/insurance/disability.html"),
    ("line11400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html"),
    ("ei-offer", "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"),
    ("ei-qual", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html"),
    ("ei-amt", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html"),
    ("ei-act-s12", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html"),
    ("ei-temp", "https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html"),
    ("prp", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program.html"),
    ("prp2026", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2026-rates-multiples.html"),
    ("prp-exc", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html"),
]

def now():
    return datetime.now(TOR).isoformat(timespec="seconds")

def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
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
        for k, u in jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ""
            text = ""
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(4000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(800)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:400]
                fetched = now()
                print(k, "ERR", err, flush=True)
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(k, status, "chars", len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()

if __name__ == "__main__":
    main()
