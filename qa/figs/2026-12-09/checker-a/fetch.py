#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-09 independent check (part a).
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
    ("on", "https://www.ontario.ca/page/get-coverage-prescription-drugs"),
    ("ohip", "https://www.ontario.ca/page/learn-about-ohip-plus"),
    ("tdp", "https://www.ontario.ca/page/get-help-high-prescription-drug-costs"),
    ("bc-fair", "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan"),
    ("ab-seniors", "https://www.alberta.ca/coverage-for-seniors-program"),
    ("ab-nongroup", "https://www.alberta.ca/non-group-coverage"),
    ("sk", "https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/extended-benefits-and-drug-plan"),
    ("mb", "https://www.gov.mb.ca/health/pharmacare/index.html"),
    ("qc", "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance"),
    ("qc-pay", "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance/amount-pay-prescription-drugs"),
    ("nb", "https://www.gnb.ca/en/topic/health-wellness/nb-drug-plans/premiums-payments.html"),
    ("ns", "https://www.novascotia.ca/register-family-pharmacare-program"),
    ("pe", "https://www.princeedwardisland.ca/en/information/health-and-wellness/seniors-drug-program"),
    ("nl", "https://www.gov.nl.ca/hcs/prescription/nlpdp-plan-overview/"),
    ("yt", "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"),
    ("nt", "https://www.hss.gov.nt.ca/en/services/extended-health-benefits"),
    ("nu", "https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage"),
    ("who", "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/whos-covered.html"),
    ("act", "https://laws-lois.justice.gc.ca/eng/acts/P-13.2/FullText.html"),
    ("about", "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/about.html"),
    ("what", "https://www.canada.ca/en/health-canada/services/health-services-benefits/national-pharmacare/whats-covered.html"),
    ("index", "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements.html"),
    ("bc-agr", "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/british-columbia.html"),
    ("mb-agr", "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/manitoba.html"),
    ("pe-agr", "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/prince-edward-island.html"),
    ("yt-agr", "https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements/yukon.html"),
    ("yt-news", "https://yukon.ca/en/news/yukon-launches-national-pharmacare-program-improving-access-contraception-and-diabetes-medication"),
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
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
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
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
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
                # canada.ca sometimes returns a shell. Retry once if the body is tiny.
                if len(text.strip()) < 400:
                    pg.wait_for_timeout(6000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                    full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                    final = pg.url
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
            print(k, status, "chars", len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
