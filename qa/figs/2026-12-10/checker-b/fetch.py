#!/usr/bin/env python3
"""Fetch official pages for the 2026-12-10 part-b source check.

Saves body text and a .url sidecar (requested URL, final URL, HTTP status, fetch time).
Uses system Chrome through Playwright. Does not invent page text.
"""
import datetime as dt
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ("fcac-debt-help", "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html"),
    ("osb-compare", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/compare-debt-solutions"),
    ("osb-help", "https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/your-debts-are-getting-out-control"),
    ("equifax-qa", "https://www.equifax.ca/personal/education/debt-management/articles/-/learn/credit-counselling-q-a/"),
    ("equifax-stay", "https://www.equifax.ca/personal/dispute-credit-report/"),
    ("transunion-faq", "https://www.transunion.ca/consumer/support/faqs"),
    ("ontario-collection", "https://www.ontario.ca/page/stop-collection-agency-calls"),
    ("ontario-limitations", "https://www.ontario.ca/laws/statute/02l24"),
    ("fcac-collection", "https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html"),
    ("fcac-rights", "https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/debt-collection.html"),
    ("bc-collection-act", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/04002_09"),
    ("bc-cpbc", "https://www.consumerprotectionbc.ca/2022/06/the-rules-debt-collectors-must-follow-in-bc/"),
    ("bc-limitation", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/00_12013_01"),
    ("quebec-opc", "https://www.opc.gouv.qc.ca/en/consumer/good-service/credit-collection-of-debts-and-personal-finances/collection-agency/communication"),
    ("quebec-ccq-2925", "https://www.legisquebec.gouv.qc.ca/fr/version/lc/ccq-1991?code=se%3A2925&langCont=en"),
    ("manitoba-collection", "https://www.gov.mb.ca/cp/cpo/info/collection_practices.html"),
    ("saskatchewan-fcaa", "https://fcaa.gov.sk.ca/consumers-investors-pension-plan-members/consumers/purchasing-goods-and-services/debt-collectors"),
    ("nova-scotia", "https://www.novascotia.ca/collection-agencies-your-rights"),
    ("new-brunswick-fcnb", "https://fcnb.ca/en/personal-finances/managing-credit/collection-agencies"),
    ("pei", "https://www.princeedwardisland.ca/en/information/justice-and-public-safety/collection-agencies-prohibited-activities"),
    ("newfoundland", "https://www.gov.nl.ca/gs/consumer/collection/"),
]

CHROME = "/usr/bin/google-chrome"
only = set(sys.argv[1:])


def stamp():
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat()


def main():
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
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
            status = None
            final = url
            err = ""
            fetched = stamp()
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=70000)
                page.wait_for_timeout(7000)
                status = resp.status if resp else None
                final = page.url
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => d.open = true);
                          document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                          });
                        }"""
                    )
                    page.wait_for_timeout(1500)
                except Exception:
                    pass
                text = page.evaluate("() => document.body ? document.body.innerText : ''")
                text = (text or "").replace("\xa0", " ")
            except Exception as e:
                err = str(e)[:400]
                text = ""
            (OUT / f"{key}.txt").write_text(text, encoding="utf-8")
            (OUT / f"{key}.url").write_text(
                "\n".join(
                    [
                        url,
                        final,
                        str(status),
                        fetched,
                        f"bytes={len(text)}",
                        f"error={err}" if err else "error=",
                        "",
                    ]
                ),
                encoding="utf-8",
            )
            flag = ""
            low = text.lower()
            if len(text) < 400 or "just a moment" in low or "access denied" in low or "attention required" in low:
                flag = " SHORT_OR_CHALLENGE"
            print(f"{key} status={status} bytes={len(text)} final={final[:110]}{flag}", flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
