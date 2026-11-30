#!/usr/bin/env python3
"""Fetch primary sources for the 2026-11-30 checker-b pass.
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
    ("rdsp-howmuch", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"),
    ("rdsp-grant-cra", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html"),
    ("rdsp-cra", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"),
    ("rdsp-elig", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"),
    ("rdsp-limits", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html"),
    ("rdsp-stop", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html"),
    ("rdsp-wd", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html"),
    ("rdsp-dtc", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html"),
    ("rdsp-apply", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html"),
    ("cdsa", "https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html"),
    ("ei-mat", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"),
    ("ei-amount", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html"),
    ("ei-elig", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"),
    ("ei-apply", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"),
    ("ei-after", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html"),
    ("ei-special", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html"),
    ("ei-mie", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("rqap", "https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan"),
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
                pg.wait_for_timeout(4000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        const main = document.querySelector('main') || document.body;
                        if (main) main.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            try { e.click(); } catch (x) {}
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1200)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''")
                text = text.replace("\xa0", " ").replace("\u202f", " ")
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
