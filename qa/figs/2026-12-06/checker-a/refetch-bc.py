#!/usr/bin/env python3
"""Second fetch of the BC pages that came back empty or collapsed."""
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"
CHROME = "/usr/local/bin/google-chrome"
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

JOBS = [
    ("bc-vacation", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/vacation"),
    ("bc-quit", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired"),
]


def now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            headless=True,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        context = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent=UA,
        )
        for key, url in JOBS:
            page = context.new_page()
            resp = page.goto(url, wait_until="networkidle", timeout=90000)
            page.wait_for_timeout(4000)
            # Expand every collapsed control the BC theme uses.
            page.evaluate(
                """() => {
                  document.querySelectorAll('details').forEach(d => { d.open = true; });
                  const nodes = [...document.querySelectorAll('button, a, span')];
                  for (const n of nodes) {
                    const t = (n.innerText || '').trim().toLowerCase();
                    if (t === 'expand all' || t.startsWith('expand all')) {
                      try { n.click(); } catch (e) {}
                    }
                  }
                }"""
            )
            page.wait_for_timeout(2500)
            # Click remaining collapsed accordion buttons.
            buttons = page.locator("button[aria-expanded='false']")
            count = buttons.count()
            print(key, "collapsed buttons", count, flush=True)
            for i in range(min(count, 30)):
                try:
                    buttons.nth(i).click(timeout=2000)
                    page.wait_for_timeout(200)
                except Exception as e:
                    print("  click", i, str(e)[:80], flush=True)
            page.wait_for_timeout(1500)
            text = page.evaluate("() => document.body ? document.body.innerText : ''") or ""
            html = page.content()
            status = resp.status if resp else None
            (PAGES / f"{key}.txt").write_text(text.replace("\xa0", " "))
            (PAGES / f"{key}.html").write_text(html)
            (PAGES / f"{key}.url").write_text(
                "\n".join(
                    [
                        f"URL: {url}",
                        f"Final-URL: {page.url}",
                        f"HTTP status: {status}",
                        f"Fetched: {now()}",
                        f"Bytes: {len(text)}",
                        f"HTML bytes: {len(html)}",
                        "Method: playwright-expand",
                        "",
                    ]
                )
            )
            print(key, status, "text", len(text), "html", len(html), "title", page.title()[:80], flush=True)
            page.close()
        context.close()
        browser.close()


if __name__ == "__main__":
    main()
