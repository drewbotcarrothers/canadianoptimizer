#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-03 part-b independent check.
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
    ("act-29", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-29.html"),
    ("act-30", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-30.html"),
    ("act-31", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-31.html"),
    ("act-38", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-38.html"),
    ("act-43", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-43.html"),
    ("act-112", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-112.html"),
    ("act-113", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-113.html"),
    ("act-144", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-144.html"),
    ("act-145", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-145.html"),
    ("act-146", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-146.html"),
    ("act-147", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-147.html"),
    ("ei-reg", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-332/FullText.html"),
    ("leave", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/voluntary-leaving.html"),
    ("digest", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/digest/chapter-6/test-for-cause.html"),
    ("recon", "https://www.canada.ca/en/services/benefits/ei/ei-reconsideration.html"),
    ("temp", "https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html"),
    ("cra-23500", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html"),
    ("cra-prem", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("over", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/overpayments.html"),
    ("repay", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/overpayments/repayments.html"),
    ("ic13", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic13-2/ic13-2r1-government-programs-collection-policies.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    chrome = "/usr/local/bin/google-chrome"
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=chrome,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        for k, u in jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ""
            text = ""
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=120000)
                status = r.status if r else None
                pg.wait_for_timeout(4000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, "ERR", err, flush=True)
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(k, status, "chars", len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
