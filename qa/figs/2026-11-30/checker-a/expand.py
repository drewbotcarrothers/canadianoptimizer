#!/usr/bin/env python3
"""Save hidden CRA page text the first fetch's visible innerText missed.
Decision-tree answers and the corporation deadline sit in the DOM but are not all visible."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")
CHROME = "/usr/bin/google-chrome-stable"


def meta(url, status, final, text, note):
    started = datetime.now(TOR).isoformat(timespec="seconds")
    return (
        f"URL: {url}\n"
        f"Final-URL: {final}\n"
        f"HTTP: {status}\n"
        f"Fetched: {started}\n"
        f"Tool: playwright chromium textContent (includes collapsed nodes)\n"
        f"Note: {note}\n"
        f"Text chars: {len(text)}\n\n----\n{text}"
    )


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        ctx = browser.new_context(locale="en-CA", viewport={"width": 1400, "height": 2000})
        # Decision tree: full DOM text, including responses shown after a choice.
        url = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax-decision-tree.html"
        page = ctx.new_page()
        resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(2500)
        text = page.evaluate("() => document.body.innerText")
        hidden = page.evaluate("() => document.body.textContent")
        (PAGES / "obj-tree-full.txt").write_text(
            meta(url, resp.status if resp else None, page.url, hidden, "textContent, not innerText"),
            encoding="utf-8",
        )
        (PAGES / "obj-tree-full.url").write_text(
            f"URL: {url}\nHTTP: {resp.status if resp else None}\nFetched: {datetime.now(TOR).isoformat(timespec='seconds')}\nVisible chars: {len(text)}\nTextContent chars: {len(hidden)}\n",
            encoding="utf-8",
        )
        print("tree visible", len(text), "textContent", len(hidden), "april", "April 30" in hidden)
        page.close()

        url2 = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html"
        page = ctx.new_page()
        resp = page.goto(url2, wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(2000)
        hidden = page.evaluate("() => document.body.textContent")
        (PAGES / "obj-income-full.txt").write_text(
            meta(url2, resp.status if resp else None, page.url, hidden, "textContent includes the Corporations deadline panel"),
            encoding="utf-8",
        )
        (PAGES / "obj-income-full.url").write_text(
            f"URL: {url2}\nHTTP: {resp.status if resp else None}\nFetched: {datetime.now(TOR).isoformat(timespec='seconds')}\nTextContent chars: {len(hidden)}\n",
            encoding="utf-8",
        )
        print("income textContent", len(hidden), "corp90", "Corporations" in hidden)
        page.close()
        browser.close()


if __name__ == "__main__":
    main()
