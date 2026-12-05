#!/usr/bin/env python3
"""Save official page text for the 2026-12-05 drafter B posts."""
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
    ("fcac-prep", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html"),
    ("fcac-down", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html"),
    ("fcac-mli", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-loan-insurance.html"),
    ("fcac-index", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages.html"),
    ("fcac-penalty", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html"),
    ("fcac-rights-prepay", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html"),
    ("fcac-heloc", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html"),
    ("fcac-renew", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renewing-mortgage.html"),
    ("fcac-switch", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renewing-switching-mortgage.html"),
    ("fin-bg", "https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html"),
    ("cmhc-purchase", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase"),
    ("cmhc-prem", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans"),
    ("cmhc-programs", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs"),
    ("osfi-mqr", "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"),
    ("osfi-b20", "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017"),
    ("osfi-clp", "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20"),
    ("osfi-65", "https://www.osfi-bsif.gc.ca/en/news/osfi-takes-focused-action-reduce-systemic-banking-system-risk"),
    ("bank-418", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-418.html"),
    ("ita-741", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html"),
    ("ita-742", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.2.html"),
    ("interest-10", "https://laws-lois.justice.gc.ca/eng/acts/I-15/section-10.html"),
    ("cra-notax", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html"),
    ("fhsa-contrib", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html"),
    ("fhsa-main", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"),
    ("hbp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html"),
    ("fintrac-sof", "https://fintrac-canafe.canada.ca/guidance-directives/client-clientele/client/sof-eng"),
    ("fintrac-mortgage", "https://fintrac-canafe.canada.ca/guidance-directives/transaction-operation/mortgage/1-eng"),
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
                pg.wait_for_timeout(3500)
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
