#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-14 part-b independent check.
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
    ("t4130", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html"),
    ("t4037", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html"),
    ("t1135", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/foreign-income-verification-statement.html"),
    ("t4002-c1", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-3.html"),
    ("t4002-c2", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-4.html"),
    ("t4002-c3", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-5.html"),
    ("t2125", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2125.html"),
    ("gst-register", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html"),
    ("gst-exports", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html"),
    ("platform-who", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms/who-is-affected.html"),
    ("instalments", "https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/income-tax-instalments.html"),
    ("records", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html"),
    ("business-records", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-records.html"),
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
                pg.wait_for_timeout(6000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                if len(text.strip()) < 400:
                    pg.wait_for_timeout(8000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                    full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                    final = pg.url
                (PAGES / f"{k}.txt").write_text(text)
                (PAGES / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", full))
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, "ERR", err, flush=True)
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(k, status, final, "chars", len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
