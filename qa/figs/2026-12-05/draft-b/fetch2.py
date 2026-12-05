#!/usr/bin/env python3
"""Second-wave fetches: product pages, link discovery, FINTRAC, insurers."""
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

DISCOVER = [
    ("links-fcac-index", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages.html"),
    ("links-cmhc-purchase", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase"),
    ("links-cmhc-programs", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs"),
]

JOBS = [
    ("cmhc-refi", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance"),
    ("fcac-break", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/breaking-mortgage-contract.html"),
    ("fcac-discharge", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/discharging-mortgage.html"),
    ("fcac-renew2", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html"),
    ("fcac-debt", "https://www.canada.ca/en/financial-consumer-agency/services/debt/plan-debt-free/debt-consolidation.html"),
    ("fcac-debt2", "https://www.canada.ca/en/financial-consumer-agency/services/debt.html"),
    ("fintrac-home", "https://fintrac-canafe.canada.ca/intro-eng"),
    ("fintrac-re", "https://fintrac-canafe.canada.ca/guidance-directives/transaction-operation/real-estate/1-eng"),
    ("sagen", "https://www.sagen.ca/"),
    ("cg", "https://www.canadaguaranty.ca/"),
    ("folio-gifts", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/folio-9-miscellaneous-payments-receipts/income-tax-folio-s3-f9-c1-lottery-winnings-miscellaneous-receipts-income-losses-crime.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(k, u, status, final, text, started, fetched, err=""):
    (PAGES / f"{k}.txt").write_text(text or "")
    lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
    print(k, status, "chars", len(text or ""), fetched, flush=True)


def main():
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
        for k, u in DISCOVER:
            pg = ctx.new_page()
            started = now()
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(3000)
                hrefs = pg.evaluate(
                    """() => [...document.querySelectorAll('a')].map(a => (a.href || '') + ' | ' + (a.innerText || '').replace(/\\s+/g,' ').trim()).filter(s => /pdf|refinance|down|gift|discharge|break|renew|traditional|fact/i.test(s))"""
                )
                text = "\n".join(hrefs)
                save(k, u, r.status if r else None, pg.url, text, started, now())
            except Exception as e:
                save(k, u, None, u, "", started, now(), str(e)[:400])
            pg.close()
        for k, u in JOBS:
            pg = ctx.new_page()
            started = now()
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(3000)
                text = pg.evaluate(
                    "() => document.querySelector('main') ? document.querySelector('main').innerText : (document.body ? document.body.innerText : '')"
                ).replace("\xa0", " ")
                save(k, u, r.status if r else None, pg.url, text, started, now())
            except Exception as e:
                save(k, u, None, u, "", started, now(), str(e)[:400])
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
