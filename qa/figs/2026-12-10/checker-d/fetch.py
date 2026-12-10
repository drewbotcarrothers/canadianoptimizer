#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-10 part-d independent check.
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
CHROME = "/usr/local/bin/google-chrome"

JOBS = [
    ("reco-contract", "https://www.reco.on.ca/consumers/things-you-need-to-know/signing-a-contract-with-a-real-estate-brokerage/"),
    ("reco-choose", "https://www.reco.on.ca/consumers/information-for-sellers/how-do-i-choose-a-real-estate-agent-as-a-seller/"),
    ("reco-62", "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-6-2-remuneration-clause-in-an-agreement-of-purchase-and-sale/"),
    ("tresa", "https://www.ontario.ca/laws/statute/02r30"),
    ("gst-rates", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html"),
    ("type-of-supply", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-type-supply.html"),
    ("place-of-supply", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html"),
    ("fcac-prepay", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html"),
    ("cra-pre", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/principal-residence-other-real-estate.html"),
    ("cra-defs", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html"),
    ("cra-flip", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/residential-property-flipping-rule.html"),
    ("cra-move", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21900-moving-expenses.html"),
    ("cra-t2091", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2091ind.html"),
    ("ont-ltt", "https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax"),
    ("oas-recovery", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html"),
    ("cra-23500", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html"),
    ("cra-tfsa-benefits", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/impact-on-your-government-benefits-credits.html"),
    ("cra-tfsa-limits", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"),
    ("cra-rrif-min", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/payments/minimum-amount-a-rrif.html"),
    ("cra-rrif-recv", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-retirement-income-fund-rrif/receiving-income-a-rrif.html"),
    ("cra-hatc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html"),
    ("cra-rates-2026", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=CHROME,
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
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(800)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                (PAGES / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", full))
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
