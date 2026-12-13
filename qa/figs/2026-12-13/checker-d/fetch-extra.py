"""Second fetch: T4002 (business guide) and another try at Income Tax Act s.67.7."""
import re
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"

JOBS = [
    ("t4002", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-1.html"),
    ("t2125", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2125.html"),
    ("ita-67-7-xml", "https://laws-lois.justice.gc.ca/eng/XML/I-3.3.xml"),
    ("ita-67-7-b", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.7.html"),
]

def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
        )
        context = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        context.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        for key, url in JOBS:
            page = context.new_page()
            status = None
            err = ""
            text = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                if key.startswith("ita"):
                    page.wait_for_timeout(20000)
                else:
                    page.wait_for_timeout(5000)
                text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            except Exception as exc:
                err = str(exc)[:300]
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            (PAGES / f"{key}.txt").write_text(text)
            (PAGES / f"{key}.url").write_text(f"{url}\n{page.url}\n{status}\n{fetched}\n{err}\n")
            print(key, status, len(text), page.url[:120], err[:80])
            page.close()
        browser.close()

if __name__ == "__main__":
    main()
