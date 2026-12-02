#!/usr/bin/env python3
"""Second pass: open canada.ca tabs and 'Read full text' that the first fetch left closed."""
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(key, url, final, status, started, text, full, err=""):
    (PAGES / f"{key}.txt").write_text(text)
    (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
    lines = [url, final, str(status), f"started {started}", f"fetched {now()}", "pass expand"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text), now(), flush=True)


def click_texts(pg, labels):
    for label in labels:
        try:
            loc = pg.get_by_text(label, exact=True)
            n = loc.count()
            print("  click", label, "count", n, flush=True)
            if n:
                loc.first.click(timeout=5000)
                pg.wait_for_timeout(1500)
        except Exception as e:
            print("  miss", label, str(e)[:120], flush=True)


def main():
    jobs = [
        (
            "sep-benefits-marital",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html",
            ["By phone", "By mail or fax", "On your tax return", "Online"],
        ),
        (
            "sep-amount-claim",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/what-amount-claim-report.html",
            ["Read full text"],
        ),
    ]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for key, url, labels in jobs:
            pg = ctx.new_page()
            started = now()
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(4000)
                click_texts(pg, labels)
                pg.wait_for_timeout(2500)
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
                save(key, url, pg.url, r.status if r else None, started, text, full)
            except Exception as e:
                save(key, url, url, None, started, "", "", str(e)[:400])
                print(key, "ERR", str(e)[:200], flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
