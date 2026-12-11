#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-11 part-b independent check.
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
    ("bank-act-s627-34", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.34.html"),
    ("bank-act-s627-01", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.01.html"),
    ("bank-act-s627-35", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.35.html"),
    ("cbp-sor-2009-257", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2009-257/page-1.html"),
    ("fcpf-page-4", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/page-4.html"),
    ("fcpf-index", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/index.html"),
    ("cob-banks-repealed", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2001-101/page-1.html"),
    ("fcac-pay-off", "https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html"),
    ("fcac-rights", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html"),
    ("qc-cpa", "https://www.legisquebec.gouv.qc.ca/en/document/cs/P-40.1"),
    ("fcac-calculator", "http://itools-ioutils.fcac-acfc.gc.ca/CCPC-CPCC/CCPC-CPCC-eng.aspx"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        for key, url in jobs:
            page = ctx.new_page()
            started = now()
            status = None
            final = url
            err = ""
            text = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                page.wait_for_timeout(5000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => { d.open = true; });
                        }"""
                    )
                except Exception:
                    pass
                # LegisQuebec renders the statute after a spinner.
                if "legisquebec" in url:
                    try:
                        page.wait_for_function(
                            "() => (document.body && document.body.innerText || '').includes('127.1')",
                            timeout=45000,
                        )
                    except Exception as e:
                        err = (err + " wait127 " + str(e)[:180]).strip()
                    page.wait_for_timeout(2000)
                if "canada.ca" in url or "fcac" in url:
                    page.wait_for_timeout(3000)
                final = page.url
                text = page.evaluate(
                    "() => document.body ? document.body.innerText : ''"
                ).replace("\xa0", " ")
                (PAGES / f"{key}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = (err + " " + str(e)[:400]).strip()
                fetched = now()
                print(key, "ERR", err, flush=True)
            lines = [
                url,
                final,
                str(status),
                f"started {started}",
                f"fetched {fetched}",
            ]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
            print(
                key,
                status,
                "chars",
                len(text),
                "final",
                final[:90],
                fetched,
                flush=True,
            )
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
