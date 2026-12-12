#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-12 part-d independent check.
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
    ("cra-died", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died.html"),
    ("cra-deadlines", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/filing-deadlines.html"),
    ("cra-what", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/what-to-file.html"),
    ("cra-file", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/file-final-return.html"),
    ("cra-clear", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/clearance-certificate.html"),
    ("cra-rep", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/represent-deceased.html"),
    ("cra-tx19", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/tx19.html"),
    ("sc-death", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"),
    ("sc-cancel", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cancel-cpp.html"),
    ("gc-death", "https://www.canada.ca/en/services/life-events/death.html"),
    ("on-poa", "https://www.ontario.ca/page/make-power-attorney"),
    ("bc-incapacity", "https://www2.gov.bc.ca/gov/content/health/managing-your-health/incapacity-planning"),
    ("ab-epoa", "https://www.alberta.ca/enduring-power-of-attorney"),
    ("ab-pd", "https://www.alberta.ca/personal-directive"),
    ("sk-adults", "https://www.saskatchewan.ca/residents/justice-crime-and-the-law/power-of-attorney-guardianship-and-trusts/powers-of-attorney-for-adults"),
    ("mb-hc", "https://www.gov.mb.ca/health/livingwill.html"),
    ("qc-mandat", "https://www.quebec.ca/justice-et-etat-civil/protection-legale/mandat-de-protection"),
    ("nb-act", "https://laws.gnb.ca/en/document/cs/2019-c.30"),
    ("nb-legal", "https://www.gnb.ca/en/topic/health-wellness/manage-health-disease/dementia/legal-planning.html"),
    ("ns-pd", "https://novascotia.ca/just/pda/"),
    ("nl-epoa", "https://www.assembly.nl.ca/legislation/sr/statutes/e11.htm"),
    ("nl-ahcd", "https://www.assembly.nl.ca/legislation/sr/statutes/a04-1.htm"),
    ("yt-epa", "https://yukon.ca/en/enduring-power-of-attorney"),
    ("yt-advance", "https://yukon.ca/en/advance-directives"),
    ("nt-pd", "https://www.hss.gov.nt.ca/en/services/personal-directives"),
    ("cra-aut01", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/aut-01.html"),
    ("cra-how", "https://www.canada.ca/en/revenue-agency/services/tax/representative-authorization/how.html"),
    ("cra-rc59", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc59.html"),
    ("nu-search", "https://www.nunavutlegislation.ca/en/consolidated-law/current?title=Powers%20of%20Attorney"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    chrome = "/usr/local/bin/google-chrome"
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=chrome,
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
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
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
            title = text.split("\n", 1)[0][:80] if text else ""
            print(k, status, "chars", len(text), title, fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
