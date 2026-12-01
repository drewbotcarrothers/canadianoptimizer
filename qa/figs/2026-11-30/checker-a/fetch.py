#!/usr/bin/env python3
"""Fetch primary sources for the 2026-11-30 checker-a pass.
Saves page text and a .url file (URL, final URL, HTTP status, fetch time).
Uses Playwright against the system Chrome. Does not invent page text.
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
CHROME = "/usr/bin/google-chrome-stable"

JOBS = [
    ("obj-income", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html"),
    ("obj-tree", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax-decision-tree.html"),
    ("dates", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html"),
    ("t400a", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t400a.html"),
    ("rc592", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc592.html"),
    ("times", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/complexity-level-processing-time.html"),
    ("court", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-appeal-in-court/income-tax-gst-hst.html"),
    ("ita-165", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-165.html"),
    ("ita-1661", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-166.1.html"),
    ("ita-169", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-169.html"),
    ("ita-2251", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-225.1.html"),
    ("penalty", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html"),
    ("file-return", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/you-have-file-a-return.html"),
    ("rates-q4", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html"),
    ("rates", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html"),
    ("rates-q1-2027", "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html"),
    ("ita-162", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-162.html"),
    ("ita-161", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html"),
    ("relief-who", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html"),
    ("relief-how", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/how-to-apply.html"),
    ("relief-after", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/after-you-apply.html"),
    ("relief-limit", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/limitation-period-on-exercising-discretion-deadline-requesting-relief.html"),
    ("relief", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html"),
    ("judicial", "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/judicial-review.html"),
    ("rc4288", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc4288.html"),
    ("ita-220", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-220.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for key, url in jobs:
            page = ctx.new_page()
            started = now()
            status = None
            final = url
            err = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                final = page.url
                page.wait_for_timeout(2500)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => { d.open = true; });
                        }"""
                    )
                    page.wait_for_timeout(800)
                except Exception:
                    pass
                text = page.inner_text("body")
            except Exception as e:
                err = repr(e)
                text = ""
            finished = now()
            meta = (
                f"URL: {url}\n"
                f"Final-URL: {final}\n"
                f"HTTP: {status if status is not None else 'ERR'}\n"
                f"Fetched: {started}\n"
                f"Finished: {finished}\n"
                f"Tool: playwright chromium (google-chrome-stable)\n"
                f"Text chars: {len(text)}\n"
            )
            if err:
                meta += f"Error: {err}\n"
            (PAGES / f"{key}.url").write_text(meta, encoding="utf-8")
            (PAGES / f"{key}.txt").write_text(meta + "\n----\n" + text, encoding="utf-8")
            flag = " SHORT" if len(text) < 400 else ""
            print(f"{key} HTTP {status} chars {len(text)}{flag} final {final}", flush=True)
            if err:
                print(f"  ERR {err[:300]}", flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
