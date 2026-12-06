#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-06 part-c independent check.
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
    ("bank-act-438", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-438.html"),
    ("bank-act-439", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-439.html"),
    ("bank-act-558", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-558.html"),
    ("boc-act-22", "https://laws-lois.justice.gc.ca/eng/acts/b-2/section-22.html"),
    ("bank-act-627-43", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.43.html"),
    ("bank-act-627-49", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.49.html"),
    ("fcpf-reg-14", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-14.html"),
    ("boc-info-source", "https://www.bankofcanada.ca/about/contact-information/atip/info-source/"),
    ("upo-resources", "https://www.unclaimedproperties.bankofcanada.ca/app/resources-for-claimants"),
    ("upo-search", "https://www.unclaimedproperties.bankofcanada.ca/app/claim-search"),
    ("upo-fi", "https://www.unclaimedproperties.bankofcanada.ca/app/fi-bank-balances"),
    ("upo-inquiry", "https://www.unclaimedproperties.bankofcanada.ca/app/online-inquiry/email"),
    ("alberta-unclaimed", "https://www.alberta.ca/unclaimed-property"),
    ("quebec-claim", "https://www.revenuquebec.ca/en/unclaimed-property/claiming-financial-assets-succession-property-and-other-property/claiming-a-financial-asset/"),
    ("bc-unclaimed", "https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/central-government-agencies/office-of-the-comptroller-general/unclaimed-property-program"),
    ("bc-act", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/99048_01"),
    ("fcac-file", "https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html"),
    ("fcac-ecb", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/external-complaint-bodies.html"),
    ("fcac-rights", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-banking/make-complaint.html"),
    ("fcac-single-ecb", "https://www.canada.ca/en/financial-consumer-agency/news/2024/10/canadians-now-have-a-single-external-complaints-body-for-banking.html"),
    ("fcac-guideline", "https://www.canada.ca/en/financial-consumer-agency/services/industry/commissioner-guidance/complaint-handling-procedures-banks.html"),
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
                pg.wait_for_timeout(7000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate(
                    "() => document.body ? document.body.innerText : ''"
                ).replace("\xa0", " ")
                full = pg.evaluate(
                    "() => document.body ? document.body.textContent : ''"
                ).replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                (PAGES / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", full))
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
            ]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(
                k,
                status,
                "chars",
                len(text),
                final[:90],
                fetched,
                flush=True,
            )
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
