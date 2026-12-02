#!/usr/bin/env python3
"""Click the in-page control, not a duplicate in the menu, and save the opened text."""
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


JS_CLICK = """
(label) => {
  const main = document.querySelector('main') || document.body;
  const nodes = [...main.querySelectorAll('a, button, summary, [role="tab"]')];
  const hits = nodes.filter(el => (el.innerText || '').trim() === label);
  const info = hits.map(el => ({
    tag: el.tagName,
    href: el.getAttribute('href'),
    id: el.id,
    cls: el.className && String(el.className).slice(0, 80),
  }));
  if (hits.length) hits[hits.length - 1].click();
  return { n: hits.length, info };
}
"""


def run(pg, key, url, labels, needle):
    started = now()
    r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
    pg.wait_for_timeout(3500)
    for label in labels:
        info = pg.evaluate(JS_CLICK, label)
        print(key, "click", label, info, flush=True)
        pg.wait_for_timeout(2000)
    # If a tab href is an anchor, also force those panes open.
    pg.evaluate(
        """() => {
          document.querySelectorAll('main .tab-pane, main [role="tabpanel"], main details').forEach(el => {
            el.classList.add('active', 'in', 'show');
            if (el.tagName === 'DETAILS') el.open = true;
            el.hidden = false;
            el.style.display = 'block';
          });
        }"""
    )
    pg.wait_for_timeout(1500)
    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
    full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
    html = pg.content()
    (PAGES / f"{key}.html").write_text(html)
    (PAGES / f"{key}.txt").write_text(text)
    (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
    found = needle in text or needle in full or needle in html
    lines = [
        url,
        pg.url,
        str(r.status if r else None),
        f"started {started}",
        f"fetched {now()}",
        "pass expand2",
        f"needle {needle} {'FOUND' if found else 'MISSING'}",
    ]
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, "chars", len(text), "needle", found, flush=True)


def main():
    jobs = [
        (
            "sep-benefits-marital",
            "https://www.canada.ca/en/revenue-agency/services/child-family-benefits/update-your-marital-status-canada-revenue-agency.html",
            ["By phone", "By mail or fax", "On your tax return"],
            "1-800-959-8281",
        ),
        (
            "sep-amount-claim",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/support-payments/what-amount-claim-report.html",
            ["Read full text"],
            "line 12799",
        ),
        (
            "sep-line-30400",
            "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html",
            ["View text version"],
            "$2,687",
        ),
    ]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 4000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for job in jobs:
            pg = ctx.new_page()
            try:
                run(pg, *job)
            except Exception as e:
                print(job[0], "ERR", str(e)[:300], flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
