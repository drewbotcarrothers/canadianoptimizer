#!/usr/bin/env python3
"""Extract hidden previous-year benefit sections via textContent, not innerText."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
URL = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"
TOR = ZoneInfo("America/Toronto")

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
    )
    ctx = b.new_context(
        locale="en-CA",
        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    pg = ctx.new_page()
    r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
    status = r.status if r else None
    pg.wait_for_timeout(2500)
    started = datetime.now(TOR).isoformat(timespec="seconds")
    text = pg.evaluate(
        """() => {
            const heads = Array.from(document.querySelectorAll('h2'));
            const wanted = heads.filter(h => /July 2025|July 2024|Previous benefit/i.test(h.textContent || ''));
            const chunks = [];
            for (const h of wanted) {
                let node = h;
                const parts = [h.textContent];
                // walk following siblings until next h2 that is a different period, within the parent
                let sib = h.nextElementSibling;
                let guard = 0;
                while (sib && guard < 40) {
                    if (sib.tagName === 'H2') break;
                    parts.push(sib.textContent || '');
                    sib = sib.nextElementSibling;
                    guard++;
                }
                chunks.push(parts.join('\\n').replace(/\\u00a0/g, ' '));
            }
            return chunks.join('\\n\\n=====\\n\\n');
        }"""
    )
    fetched = datetime.now(TOR).isoformat(timespec="seconds")
    (OUT / "bc-prior-years-text.txt").write_text(text)
    (OUT / "bc-prior-years-text.url").write_text(
        "\n".join([URL, pg.url, str(status), f"started {started}", f"fetched {fetched}", "method textContent of collapsed sections"]) + "\n"
    )
    print(text)
    b.close()
