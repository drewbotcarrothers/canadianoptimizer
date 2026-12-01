#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-01 independent check (part d).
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
    ("sick-offer", "https://www.canada.ca/en/services/benefits/ei/ei-sickness.html"),
    ("sick-qualify", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/qualify.html"),
    ("sick-amount", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html"),
    ("sick-apply", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/apply.html"),
    ("sick-after", "https://www.canada.ca/en/services/benefits/ei/ei-sickness/after-applying.html"),
    ("care-offer", "https://www.canada.ca/en/services/benefits/ei/caregiving.html"),
    ("care-elig", "https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html"),
    ("care-amount", "https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html"),
    ("care-apply", "https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html"),
    ("care-after", "https://www.canada.ca/en/services/benefits/ei/caregiving/after-applying.html"),
    ("care-med", "https://www.canada.ca/en/services/benefits/ei/caregiving/individuals-medical-professionals.html"),
    ("temp-meas", "https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html"),
    ("wwc", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html"),
    ("wwc-exc", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim-exception.html"),
    ("sub", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-supplemental-unemployment-benefit.html"),
    ("topup", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-maternity-parental-benefits.html"),
    ("mie", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("self-emp", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html"),
    ("self-elig", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html"),
    ("clc", "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html"),
    ("act12", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html"),
    ("reg-while", "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html"),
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
                pg.wait_for_timeout(5000)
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
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                if len(text.strip()) < 400:
                    pg.wait_for_timeout(6000)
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
