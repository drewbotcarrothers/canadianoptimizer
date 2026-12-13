#!/usr/bin/env python3
"""Fresh fetch of every source URL for the 2026-12-13 checker-a pass.
Saves pages/<key>.txt, pages/<key>.full.txt, and pages/<key>.url
(URL, final URL, HTTP status, fetch time)."""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PG = HERE / "pages"
PG.mkdir(parents=True, exist_ok=True)

JOBS = [
    ("limits", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html"),
    ("t4099", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4099/registered-pension-plan-guide.html"),
    ("t4084", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4084/pension-adjustment-guide.html"),
    ("t4104", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html"),
    ("reg8503", "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-8503.html"),
    ("n14", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-14-2.html"),
    ("n21", "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html"),
    ("qualify", "https://www.canada.ca/en/services/benefits/publicpensions/international/qualify.html"),
    ("agreements", "https://www.canada.ca/en/services/benefits/publicpensions/international/agreements.html"),
    ("intltax", "https://www.canada.ca/en/services/benefits/publicpensions/international/taxes.html"),
    ("residency", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/determining-your-residency-status.html"),
    ("nr73", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/nr73.html"),
    ("leaving", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/leaving-canada-emigrants.html"),
    ("s217", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/electing-under-section-217.html"),
    ("who", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/electing-under-section-217/who-file.html"),
    ("oasreturn", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/old-security-return-income-oasri.html"),
    ("recovery", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html"),
    ("t4061", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4061/nr4-non-resident-tax-withholding-remitting-reporting.html"),
    ("ohip", "https://www.ontario.ca/page/apply-ohip-and-get-health-card"),
    ("ababsence", "https://www.alberta.ca/ahcip-absence-from-alberta"),
]

only = set(sys.argv[1:]) if len(sys.argv) > 1 else None

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for k, u in JOBS:
            if only and k not in only:
                continue
            pg = ctx.new_page()
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            status = None
            final = u
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(4000)
                try:
                    pg.evaluate(
                        """()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                        document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav,footer')){try{e.click()}catch(x){}}});}"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                status = r.status if r else None
                final = pg.url
                t = (pg.evaluate("()=>document.body ? document.body.innerText : ''") or "").replace("\xa0", " ")
                tc = (pg.evaluate("()=>document.body ? document.body.textContent : ''") or "").replace("\xa0", " ")
                (PG / f"{k}.txt").write_text(t)
                (PG / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", tc))
                (PG / f"{k}.url").write_text(
                    f"{u}\n{final}\nHTTP {status}\nFetched: {fetched}\nTool: Playwright headless Chrome\nChars: {len(t)}\n"
                )
                print(k, status, len(t), final[:90], flush=True)
            except Exception as e:
                (PG / f"{k}.url").write_text(
                    f"{u}\n{final}\nHTTP {status}\nFetched: {fetched}\nTool: Playwright headless Chrome\nERROR: {e}\n"
                )
                print(k, "ERR", str(e)[:200], flush=True)
            pg.close()
        b.close()

if __name__ == "__main__":
    main()
