#!/usr/bin/env python3
"""Open collapsed previous-year sections on the B.C. family benefit page."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
URL = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"
TOR = ZoneInfo("America/Toronto")

def main():
    started = datetime.now(TOR).isoformat(timespec="seconds")
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        pg = ctx.new_page()
        r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(3000)
        # Click every collapsed control, including the previous-year headings.
        clicked = pg.evaluate(
            """() => {
                const hits = [];
                const nodes = Array.from(document.querySelectorAll('button, summary, [role="button"], a, h2, h3, h4, .accordion, details'));
                for (const e of nodes) {
                    const t = (e.innerText || e.textContent || '').replace(/\\s+/g, ' ').trim();
                    if (/July 2025|July 2024|Expand all|Previous benefit/i.test(t) && t.length < 180) {
                        hits.push(t.slice(0, 160));
                        try { e.click(); } catch (x) {}
                    }
                }
                document.querySelectorAll('details').forEach(d => { d.open = true; });
                return hits;
            }"""
        )
        pg.wait_for_timeout(2000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        html_snip = pg.evaluate(
            """() => {
                const all = document.body ? document.body.innerText : '';
                const i = all.indexOf('Previous benefit');
                return i >= 0 ? all.slice(i, i + 6000) : 'NO PREVIOUS BENEFIT HEADING';
            }"""
        )
        fetched = datetime.now(TOR).isoformat(timespec="seconds")
        (OUT / "bc-family-benefit-expanded.txt").write_text(text)
        (OUT / "bc-previous-years.txt").write_text(html_snip)
        (OUT / "bc-family-benefit-expanded.url").write_text(
            "\n".join([URL, pg.url, str(status), f"started {started}", f"fetched {fetched}", f"clicked {clicked}"]) + "\n"
        )
        print("status", status, "chars", len(text), "clicked", clicked)
        print("--- snippet ---")
        print(html_snip[:4000])
        b.close()

if __name__ == "__main__":
    main()
