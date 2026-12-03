#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-03 part-d independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
Canada.ca is read with headless Chrome. Do not invent page text.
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
    ("payments", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"),
    ("benefit-amount", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"),
    ("when-start", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"),
    ("eligibility", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"),
    ("intl-qualify", "https://www.canada.ca/en/services/benefits/publicpensions/international/qualify.html"),
    ("intl-agreements", "https://www.canada.ca/en/services/benefits/publicpensions/international/agreements.html"),
    ("intl-taxes", "https://www.canada.ca/en/services/benefits/publicpensions/international/taxes.html"),
    ("intl-manage", "https://www.canada.ca/en/services/benefits/publicpensions/international/after-apply.html"),
    ("apply", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html"),
    ("while-receiving", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/while-receiving.html"),
    ("gis-while", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/guaranteed-income-supplement/while-receiving.html"),
    ("recovery-tax", "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html"),
    ("nr-canada", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/non-residents-canada.html"),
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
            title = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                page.wait_for_timeout(4000)
                try:
                    page.evaluate(
                        """() => {
                            document.querySelectorAll('details').forEach(d => { d.open = true; });
                            document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                                if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                            });
                        }"""
                    )
                    page.wait_for_timeout(1500)
                except Exception:
                    pass
                try:
                    page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    page.wait_for_timeout(1000)
                except Exception:
                    pass
                final = page.url
                title = page.title()
                text = page.evaluate("() => document.body ? document.body.innerText : ''")
                text = text.replace("\xa0", " ").replace("\u200b", "")
            except Exception as exc:
                err = str(exc)[:500]
                print(key, "ERR", err, flush=True)
            fetched = now()
            (PAGES / f"{key}.txt").write_text(text)
            lines = [
                url,
                final,
                str(status),
                f"started {started}",
                f"fetched {fetched}",
                f"title {title}",
                f"chars {len(text)}",
            ]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
            print(key, status, "chars", len(text), fetched, flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
