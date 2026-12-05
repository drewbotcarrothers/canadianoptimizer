#!/usr/bin/env python3
"""Fresh fetch of every source cited by the 2026-12-05 part-b posts.

Playwright + system Chrome for HTML. PDFs are fetched separately with curl.
Each page is saved as pages/<key>.txt plus pages/<key>.url
(URL, final URL, HTTP status, fetch time in America/Toronto).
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
CHROME = "/usr/local/bin/google-chrome"

JOBS = [
    ("fcac-down", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html"),
    ("fin-bg", "https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html"),
    ("cmhc-purchase", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase"),
    ("osfi-b20", "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017"),
    ("cra-notax", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/amounts-that-taxed.html"),
    ("ita-741", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html"),
    ("ita-742", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.2.html"),
    ("fhsa-contrib", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html"),
    ("hbp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html"),
    ("sagen", "https://www.sagen.ca/"),
    ("canadaguaranty", "https://www.canadaguaranty.ca/"),
    ("bank-418", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-418.html"),
    ("osfi-clp", "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20"),
    ("osfi-mqr", "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"),
    ("cmhc-refi", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance"),
    ("fcac-penalty", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html"),
    ("fcac-prep", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html"),
    ("fcac-break", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html"),
    ("fcac-discharge", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html"),
    ("fcac-renew", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html"),
    ("fcac-heloc", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html"),
    ("fcac-debt", "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html"),
    ("fcac-rights", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html"),
    ("interest-10", "https://laws-lois.justice.gc.ca/eng/acts/I-15/section-10.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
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
                pg.wait_for_timeout(4000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('main button[aria-expanded="false"]').forEach(e => {
                          try { e.click(); } catch (x) {}
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate(
                    "() => document.querySelector('main') ? document.querySelector('main').innerText : (document.body ? document.body.innerText : '')"
                )
                if text is None:
                    text = ""
                text = text.replace("\xa0", " ")
                # canada.ca sometimes paints late
                if len(text) < 400:
                    pg.wait_for_timeout(5000)
                    text = pg.evaluate(
                        "() => document.body ? document.body.innerText : ''"
                    ).replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
            except Exception as e:
                err = str(e)[:500]
                print(k, "ERR", err, flush=True)
            fetched = now()
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(k, status, "chars", len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
