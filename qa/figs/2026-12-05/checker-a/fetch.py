#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-05 independent check (part a).
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
Canada.ca is loaded in headless Chrome via Playwright. Justice Laws and CMHC
are fetched the same way so the status and the rendered text come from one visit.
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
    ("t4036", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html"),
    ("l127", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains.html"),
    ("sched3", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3.html"),
    ("reserve", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/claiming-a-capital-gains-reserve.html"),
    ("rates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html"),
    ("mhrtc-45355", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45355-multigenerational-home-renovation-tax-credit.html"),
    ("mhrtc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/multigenerational-home-renovation-tax-credit.html"),
    ("s38", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html"),
    ("s40", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-40.html"),
    ("s54", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-54.html"),
    ("s20", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html"),
    ("s117", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html"),
    ("s12292", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.92.html"),
    ("s248", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html"),
    ("cmhc", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income"),
    ("csslp-1", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/funding-programs/all-funding-programs/canada-secondary-suite-loan-program"),
    ("csslp-2", "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/canada-secondary-suite-loan-program"),
    ("csslp-3", "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/funding-programs/all-funding-programs/secondary-suite-loan-program"),
    ("cmhc-search", "https://www.cmhc-schl.gc.ca/search#q=Canada%20Secondary%20Suite%20Loan%20Program"),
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
            viewport={"width": 1400, "height": 2400},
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
                    }"""
                    )
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate(
                    "() => document.body ? document.body.innerText : ''"
                ).replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, "ERR", err, flush=True)
            lines = [
                u,
                final,
                str(status),
                f"started {started}",
                f"fetched {fetched}",
                f"chars {len(text)}",
            ]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            title = ""
            for line in text.splitlines():
                if line.strip():
                    title = line.strip()[:120]
                    break
            print(k, status, "chars", len(text), title, fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
