#!/usr/bin/env python3
"""Dump the DOM around the previous-year accordions on gov.bc.ca."""
from playwright.sync_api import sync_playwright

URL = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
    )
    ctx = b.new_context(
        locale="en-CA",
        user_agent=(
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
            "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        ),
    )
    pg = ctx.new_page()
    pg.goto(URL, wait_until="networkidle", timeout=90000)
    pg.wait_for_timeout(2000)
    info = pg.evaluate(
        """() => {
            const out = [];
            const walker = document.querySelectorAll('*');
            for (const e of walker) {
                const own = Array.from(e.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').replace(/\\s+/g,' ').trim();
                if (/July 2025 to June 2026 benefit period|July 2024 to June 2025 benefit period|bonus/i.test(own) || /July 2025 to June 2026 benefit period/i.test(e.getAttribute('aria-label') || '')) {
                    out.push({
                        tag: e.tagName,
                        id: e.id,
                        cls: (e.className || '').toString().slice(0, 180),
                        aria: e.getAttribute('aria-expanded'),
                        role: e.getAttribute('role'),
                        text: (e.innerText || '').replace(/\\s+/g,' ').trim().slice(0, 200),
                        html: e.outerHTML.slice(0, 800),
                    });
                }
            }
            return out.slice(0, 12);
        }"""
    )
    print("matches", len(info))
    for i, row in enumerate(info):
        print("\n====", i, row["tag"], "aria", row["aria"], "cls", row["cls"][:80])
        print("TEXT", row["text"][:180])
        print("HTML", row["html"][:700])
    b.close()
