#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-05 independent check (part c).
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
    ("act-s7", "https://laws-lois.justice.gc.ca/eng/acts/S-22.7/section-7.html"),
    ("act-s92", "https://laws-lois.justice.gc.ca/eng/acts/S-22.7/section-9.2.html"),
    ("act-index", "https://laws-lois.justice.gc.ca/eng/acts/S-22.7/index.html"),
    ("reg-s19", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-19.html"),
    ("reg-s20", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-20.html"),
    ("reg-s2011", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-20.11.html"),
    ("reg-s28", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-28.html"),
    ("reg-index", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/index.html"),
    ("ita-11862", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.62.html"),
    ("ita-741", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html"),
    ("rap", "https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/assistance/rap.html"),
    ("osap", "https://www.ontario.ca/page/pay-back-osap"),
    ("line31900", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31900-interest-paid-on-your-student-loans.html"),
    ("nslsc", "https://www.csnpe-nslsc.canada.ca/en/repaying-your-loan/loan-repayment-options"),
    ("cra-ind", "https://www.canada.ca/en/revenue-agency/services/tax/individuals.html"),
    ("amounts", "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"),
    ("resp-pay", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/payments-resp.html"),
    ("resp-limit", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/resp-contributions.html"),
    ("tfsa-open", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/opening.html"),
    ("tfsa-room", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html"),
    ("it510", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it510/archived-transfers-loans-property-made-after-may-22-1985-a-related-minor.html"),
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
                pg.wait_for_timeout(5000)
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
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                (PAGES / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", full))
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
