#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-20 independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
"""
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path("/agent/repos/canadianoptimizer/qa/figs/2026-12-20/checker")
PAGES = HERE / "pages"
PAGES.mkdir(parents=True, exist_ok=True)
TOR = ZoneInfo("America/Toronto")

JOBS = [
    ("on-hours", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/hours-work"),
    ("fed-hours", "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/work-hours.html"),
    ("bc-hours", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/hours"),
    ("ab-hours", "https://www.alberta.ca/hours-work-rest"),
    ("on-frl", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/family-responsibility-leave"),
    ("fed-leaves", "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html"),
    ("bc-leaves", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/leaves-of-absence"),
    ("ab-frl", "https://www.alberta.ca/personal-family-responsibility-leave"),
    ("on-ltil", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/long-term-illness-leave"),
    ("on-dsvl", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/domestic-or-sexual-violence-leave"),
    ("on-jsl", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/job-seeking-leave"),
    ("on-term", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment"),
    ("t2202", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t2202-tuition-enrolment-certificate.html"),
    ("l323", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts.html"),
    ("etf", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/eligible-tuition-fees.html"),
    ("s11", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/completing-schedule-11.html"),
    ("tr", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html"),
    ("slips", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html"),
    ("t5007", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/statement-benefits-t5007.html"),
    ("l144", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-144-workers-compensation-benefits.html"),
    ("l145", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-145-social-assistance-payments.html"),
    ("rrsp-rcpt", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/rrsp-contribution-receipt-slip-information-individuals.html"),
    ("l208", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html"),
    ("rrsp-limit", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html"),
    ("t5013", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t5013-statement-partnership-income.html"),
    ("t5013-inst", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t5013-inst/statement-partnership-income-instructions-recipient.html"),
    ("l122", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12200-net-partnership-income-limited-non-active-partners-only.html"),
    ("t5018", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/completing-filing-information-returns/t5018-slip-statement-contract-payments.html"),
    ("when-file", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/when-to-file.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def expand(pg):
    pg.evaluate(
        """() => {
        document.querySelectorAll('details').forEach(d => d.open = true);
        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
        });
        document.querySelectorAll('[aria-expanded="false"]').forEach(e => {
            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
        });
        document.querySelectorAll('.wb-toggle, .expand-all, a[href*="#"]').forEach(() => {});
    }"""
    )
    # Click common "show more" / accordion labels
    for sel in [
        "text=Show more",
        "text=Expand all",
        "text=Show all",
        ".btn-details",
    ]:
        try:
            loc = pg.locator(sel)
            n = min(loc.count(), 20)
            for i in range(n):
                try:
                    loc.nth(i).click(timeout=800)
                except Exception:
                    pass
        except Exception:
            pass


def main():
    log = []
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
        for k, u in JOBS:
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
                    expand(pg)
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1500)
                    expand(pg)
                    pg.wait_for_timeout(1000)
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
            msg = f"{k} {status} chars {len(text)} {fetched}"
            print(msg, flush=True)
            log.append(msg)
            pg.close()
        b.close()
    (HERE / "fetch.log").write_text("\n".join(log) + "\n")


if __name__ == "__main__":
    main()
