#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-01 part-e independent check.

Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
Canada.ca is loaded in headless Chrome. Does not trust the drafter's saved pages.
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
    ("cppd-overview", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html"),
    ("cppd-elig", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/eligibility.html"),
    ("cppd-amount", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html"),
    ("cpp-pay", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"),
    ("cppd-apply", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html"),
    ("cppd-after", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html"),
    ("cppd-recv", "https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html"),
    ("prdb", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-post-retirement-disability-benefit.html"),
    ("cpp-child", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"),
    ("toolkit", "https://www.canada.ca/en/employment-social-development/programs/pension-plan-disability-benefits/reports/toolkit.html"),
    ("recon", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/request-reconsideration.html"),
    ("sst", "https://www.sst-tss.gc.ca/en"),
    ("line11400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html"),
    ("cpp-act-42", "https://laws-lois.justice.gc.ca/eng/acts/C-8/section-42.html"),
    ("cdb-amount", "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html"),
    ("cdb-payments", "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/payments.html"),
    ("dtc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html"),
    ("oas-pay", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"),
    ("allow", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance.html"),
    ("allow-elig", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/eligibility.html"),
    ("allow-amount", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/benefit-amount.html"),
    ("allow-apply", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/apply.html"),
    ("allow-while", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance/while-receiving.html"),
    ("allow-surv", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor.html"),
    ("surv-elig", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/eligibility.html"),
    ("surv-apply", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/apply.html"),
    ("surv-while", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/allowance-survivor/while-receiving.html"),
    ("line14600", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-14600-net-federal-supplements.html"),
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
                pg.wait_for_timeout(7000)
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
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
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
