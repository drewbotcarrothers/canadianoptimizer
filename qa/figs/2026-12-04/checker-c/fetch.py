"""Fetch 2026-12-04 part-c sources with headless Chrome. Records URL, status, fetch time."""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)

# Canada.ca pages. Justice Laws is fetched with curl in fetch-laws.sh (statute HTML).
JOBS = [
    ("fivs", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/foreign-income-verification-statement.html"),
    ("t1135-qa", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html"),
    ("t1135-penalties", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/table-penalties.html"),
    ("t1135-form", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1135.html"),
    ("rc4288", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc4288.html"),
    ("vdp", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html"),
    ("line-12100", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html"),
    ("line-22100", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html"),
    ("rates-2026", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"),
    ("t5-guide", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4015/t5-guide-return-investment-income.html"),
    ("tfsa", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html"),
    ("rrsp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html"),
    ("fhsa", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"),
    ("fhsa-reporting", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/reporting-fhsa-activities-income-benefit-return.html"),
]


def stamp(url, final, status):
    fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    return f"{url}\n{final}\n{status}\n{fetched}\n"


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
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(7000)
                try:
                    pg.evaluate(
                        """()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                        document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav')){try{e.click()}catch(x){}}});}"""
                    )
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                t = pg.evaluate("()=>document.body ? document.body.innerText : ''").replace("\xa0", " ")
                status = r.status if r else None
                (PAGES / f"{k}.txt").write_text(t)
                (PAGES / f"{k}.url").write_text(stamp(u, pg.url, status))
                print(k, status, pg.url, len(t), flush=True)
                if not t.strip():
                    print("  EMPTY BODY", k, flush=True)
            except Exception as e:
                (PAGES / f"{k}.url").write_text(stamp(u, "", f"ERR {e}"))
                print(k, "ERR", str(e)[:200], flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
