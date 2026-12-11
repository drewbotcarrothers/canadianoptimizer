#!/usr/bin/env python3
"""Load the KDP withholding page and save HTML plus textContent."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")
URL = "https://kdp.amazon.com/en_US/help/topic/G201274690"

def now():
    return datetime.now(TOR).isoformat(timespec="seconds")

started = now()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(locale="en-US", viewport={"width": 1440, "height": 2000},
                        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
    pg = ctx.new_page()
    r = pg.goto(URL, wait_until="networkidle", timeout=90000)
    pg.wait_for_timeout(3000)
    html = pg.content()
    (PAGES / "kdp-withhold.html").write_text(html)
    tc = pg.evaluate("() => document.body ? document.body.textContent : ''")
    (PAGES / "kdp-withhold.full.txt").write_text(tc.replace("\xa0", " "))
    print("status", r.status if r else None, "html", len(html), "textContent", len(tc), "has30", "30%" in html or "30%" in tc, "hasGlobal", "Global Fund" in html)
    # try role tab
    try:
        loc = pg.get_by_text("Non-US Person", exact=True)
        print("locator count", loc.count())
        if loc.count():
            loc.first.click(timeout=5000)
            pg.wait_for_timeout(2500)
    except Exception as e:
        print("click err", str(e)[:200])
    text = pg.evaluate("() => document.body.innerText")
    (PAGES / "kdp-withhold.txt").write_text(text.replace("\xa0", " "))
    print("inner after click", len(text), "30%" in text, "Global Fund" in text)
    fetched = now()
    (PAGES / "kdp-withhold.url").write_text(
        f"{URL}\n{pg.url}\n{r.status if r else None}\nstarted {started}\nfetched {fetched}\nhtml {len(html)} inner {len(text)}\n"
    )
    b.close()
