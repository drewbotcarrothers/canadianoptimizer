#!/usr/bin/env python3
"""Save official page text for the 2026-12-01 drafter D posts."""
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
    ("care-cc", "https://www.canada.ca/en/services/benefits/ei/compassionate-care.html"),
    ("care-child", "https://www.canada.ca/en/services/benefits/ei/family-caregiver-children.html"),
    ("care-adult", "https://www.canada.ca/en/services/benefits/ei/family-caregiver-adults.html"),
    ("self-emp", "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html"),
    ("wwc", "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/while-receiving.html"),
    ("wwc-esdc", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html"),
    ("mie", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("clc-leaves", "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html"),
    ("sub", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-supplemental-unemployment-benefit.html"),
    ("ei-act-12", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html"),
    ("ei-act-18", "https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-18.html"),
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
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(2500)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                    }"""
                    )
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate(
                    "() => document.querySelector('main') ? document.querySelector('main').innerText : (document.body ? document.body.innerText : '')"
                ).replace("\xa0", " ")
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
            print(k, status, "chars", len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
