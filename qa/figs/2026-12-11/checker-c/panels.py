#!/usr/bin/env python3
"""Save every collapsed accordion panel on the B.C. family benefit page."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
URL = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"
TOR = ZoneInfo("America/Toronto")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/local/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(locale="en-CA", user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
    pg = ctx.new_page()
    r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
    pg.wait_for_timeout(2000)
    started = datetime.now(TOR).isoformat(timespec="seconds")
    panels = pg.evaluate(
        """() => {
            const nodes = Array.from(document.querySelectorAll('.panel, .accordion-container .collapse'));
            const seen = new Set();
            const rows = [];
            for (const n of nodes) {
                const t = (n.textContent || '').replace(/\\u00a0/g, ' ').replace(/[ \\t]+/g, ' ').replace(/\\n{3,}/g, '\\n\\n').trim();
                if (!t || seen.has(t) || t.length < 40) continue;
                seen.add(t);
                const head = (n.querySelector('h2,h3,.panel-title,button') || {}).textContent || t.slice(0, 80);
                rows.push('### ' + head.replace(/\\s+/g, ' ').trim().slice(0, 120) + '\\n' + t);
            }
            return rows.join('\\n\\n');
        }"""
    )
    fetched = datetime.now(TOR).isoformat(timespec="seconds")
    (OUT / "bc-accordion-panels.txt").write_text(panels)
    (OUT / "bc-accordion-panels.url").write_text("\n".join([
        URL, pg.url, str(r.status if r else None), f"started {started}", f"fetched {fetched}",
        "method textContent of .panel and .collapse (collapsed accordions)",
    ]) + "\n")
    print("chars", len(panels))
    print(panels[:5000])
    b.close()
