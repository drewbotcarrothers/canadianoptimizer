#!/usr/bin/env python3
"""Fresh source fetch for checker-e, 2026-12-09. Headless Chrome via Playwright."""
import sys
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)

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
            started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(6000)
                try:
                    pg.evaluate(
                        """()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                        document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav,footer')){try{e.click()}catch(x){}}});}"""
                    )
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                t = pg.evaluate("()=>document.body ? document.body.innerText : ''").replace("\xa0", " ")
                tc = pg.evaluate("()=>document.body ? document.body.textContent : ''").replace("\xa0", " ")
                status = r.status if r else None
                (PAGES / f"{k}.txt").write_text(t)
                (PAGES / f"{k}.full.txt").write_text(tc)
                (PAGES / f"{k}.url").write_text(
                    f"{u}\n{pg.url}\nstatus: {status}\nfetched: {started}\nchars: {len(t)}\n"
                )
                print(k, status, len(t), pg.url[:90])
            except Exception as e:
                (PAGES / f"{k}.url").write_text(f"{u}\nERR\nstatus: error\nfetched: {started}\n{e}\n")
                print(k, "ERR", str(e)[:200])
            pg.close()
        b.close()

if __name__ == "__main__":
    main()
