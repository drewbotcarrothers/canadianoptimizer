#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-04 part-b independent check.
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
    ("fhsa-close", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/closing-your-fhsa.html"),
    ("fhsa-out", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/withdrawals-transfers-out-your-fhsas.html"),
    ("fhsa-into", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/transfers-into-your-fhsas.html"),
    ("fhsa-excess", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/what-happens-contribute-transfer-too-much.html"),
    ("fhsa-deduct", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/tax-deductions-fhsa-contributions.html"),
    ("fhsa-defs", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/definitions.html"),
    ("fhsa-main", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"),
    ("fhsa-report", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/reporting-fhsa-activities-income-benefit-return.html"),
    ("ita-146-6", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-146.6.html"),
    ("tfsa-before", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html"),
    ("cap-losses", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html"),
    ("cap-defs", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html"),
    ("t4040", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html"),
    ("folio-c3", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-10-registered-plans-individuals/income-tax-folio-s3-f10-c3-advantages-rrsps-rrifs-tfsas.html"),
    ("ita-40", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-40.html"),
    ("ita-54", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-54.html"),
    ("ita-38", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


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
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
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
                err = str(e)[:400]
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
