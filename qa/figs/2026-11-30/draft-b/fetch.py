#!/usr/bin/env python3
"""Fetch primary pages for the 2026-11-30 draft-b posts.
Saves visible text as <name>.txt and a <name>.url sidecar:
requested URL, final URL, HTTP status, fetch time (America/Toronto).
"""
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
    ("rdsp-cra", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"),
    ("rdsp-grant-cra", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/canada-disability-savings-grant-canada-disability-savings-bond.html"),
    ("rdsp-esdc", "https://www.canada.ca/en/employment-social-development/programs/disability/savings.html"),
    ("rdsp-howmuch", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/how-much.html"),
    ("rdsp-grant-esdc", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/grant.html"),
    ("rdsp-bond-esdc", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/bond.html"),
    ("rdsp-withdraw", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/withdrawals-rdsp.html"),
    ("rdsp-open", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/opening-rdsp.html"),
    ("rdsp-limits", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/rdsp-limits-transfers-rollovers.html"),
    ("ei-mat", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html"),
    ("ei-amount", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html"),
    ("ei-elig", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html"),
    ("ei-apply", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html"),
    ("ei-special", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html"),
    ("ei-max", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("ei-rates", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/premium/rates.html"),
    ("ei-mie-2026", "https://www.canada.ca/en/employment-social-development/news/2025/09/employment-insurance-maximum-insurable-earnings-for-2026.html"),
    ("rqap", "https://www.rqap.gouv.qc.ca/en/about-the-plan"),
    ("rdsp-elig", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/eligibility-contributions.html"),
    ("rdsp-stop", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/cessation-disability-death-a-beneficiary.html"),
    ("rdsp-pay", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp/payments-rules.html"),
    ("rdsp-wd", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/withdraw.html"),
    ("rdsp-dtc", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/dtc-approval.html"),
    ("rdsp-apply", "https://www.canada.ca/en/employment-social-development/programs/disability/savings/apply.html"),
    ("ei-regular", "https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit.html"),
    ("ei-after", "https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html"),
    ("ei-wait", "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/reports/digest/chapter-1/waiting-period.html"),
    ("cdsa", "https://laws-lois.justice.gc.ca/eng/acts/C-3.5/FullText.html"),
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
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for k, u in jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ""
            text = ""
            links = ""
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(6000)
                try:
                    pg.evaluate("""() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }""")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                links = pg.evaluate("""() => [...document.querySelectorAll('a')].map(a => (a.href||'') + ' | ' + (a.innerText||'').trim().slice(0,120)).join('\\n')""")
            except Exception as e:
                err = str(e)[:400]
            (PAGES / f"{k}.txt").write_text(text or f"FETCH ERROR: {err}\n")
            (PAGES / f"{k}.links.txt").write_text(links or "")
            (PAGES / f"{k}.url").write_text(f"{u}\n{final}\n{status}\n{started}\n")
            print(f"{k}\t{status}\t{len(text)}\t{final}")
            pg.close()
        b.close()

if __name__ == "__main__":
    main()
