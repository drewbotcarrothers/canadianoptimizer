#!/usr/bin/env python3
"""Extra primary pages for the student-loan credit reconciliation."""
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
JOBS = [
    ("line-31900", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31900-interest-paid-on-your-student-loans.html"),
    ("ita-248", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html"),
]

def now():
    return datetime.now(ZoneInfo("America/Toronto")).isoformat(timespec="seconds")

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = b.new_context(locale="en-CA", viewport={"width": 1400, "height": 2000})
        for k, u in JOBS:
            pg = ctx.new_page()
            started = now()
            r = pg.goto(u, wait_until="domcontentloaded", timeout=120000)
            pg.wait_for_timeout(4000)
            if k == "ita-248":
                # Jump to the definition instead of saving the whole section if it is huge.
                found = pg.evaluate("""() => {
                    const t = document.body.innerText || '';
                    const i = t.toLowerCase().indexOf('appropriate percentage');
                    return i < 0 ? t.slice(0, 2000) : t.slice(Math.max(0, i-400), i+1200);
                }""")
                (PAGES / f"{k}.txt").write_text(found)
                text_len = len(found)
            else:
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
                text_len = len(text)
            fetched = now()
            (PAGES / f"{k}.url").write_text(f"{u}\n{pg.url}\n{r.status if r else None}\nstarted {started}\nfetched {fetched}\n")
            print(k, r.status if r else None, text_len, fetched)
            pg.close()
        b.close()

if __name__ == "__main__":
    main()
