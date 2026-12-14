#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-14 part-c independent check.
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
    ("rates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
    ("index", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"),
    ("cpp", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html"),
    ("cpp2", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html"),
    ("ei", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"),
    ("ccb", "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html"),
    ("cgeb", "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html"),
    ("rc4210", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210/canada-groceries-essentials-benefit.html"),
    ("rrsp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html"),
    ("limits", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"),
    ("cppd", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"),
    ("elig", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/eligibility.html"),
    ("amt", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html"),
    ("apply", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"),
    ("after", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html"),
    ("recv", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"),
    ("dtc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"),
    ("who", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/eligible-dtc.html"),
    ("t2201", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html"),
    ("l316", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html"),
    ("rdsp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html"),
    ("cdbe", "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html"),
    ("cdba", "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"),
    ("l104", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-10400-other-employment-income.html"),
    ("l114", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html"),
    ("fcac", "https://www.canada.ca/en/financial-consumer-agency/services/insurance/disability.html"),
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
                pg.wait_for_timeout(6000)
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
            print(k, status, final, "chars", len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
