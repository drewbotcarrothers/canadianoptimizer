#!/usr/bin/env python3
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
URL = "https://www2.gov.bc.ca/gov/content/family-social-supports/affordability/family-benefit"

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox"],
    )
    ctx = b.new_context(locale="en-CA", user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
    pg = ctx.new_page()
    r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
    pg.wait_for_timeout(2000)
    html = pg.evaluate(
        """() => {
            const ps = Array.from(document.querySelectorAll('p')).filter(e =>
                /July 2025 to June 2026 benefit period, the maximum|family benefit bonus|return to the usual levels/i.test(e.textContent || '')
            );
            return ps.map(e => {
                let node = e;
                const chain = [];
                for (let i = 0; i < 6 && node; i++) {
                    chain.push(node.tagName + '#' + (node.id||'') + '.' + String(node.className||'').slice(0,60) + ' hidden=' + node.hidden + ' display=' + getComputedStyle(node).display);
                    node = node.parentElement;
                }
                // nearest ancestor that contains both the heading and the amounts
                const box = e.closest('section, .accordion, [class*=accordion], details, div') || e.parentElement;
                return {
                    chain,
                    boxTag: box.tagName,
                    boxCls: String(box.className||'').slice(0,120),
                    text: (box.innerText || box.textContent || '').replace(/\\s+/g,' ').trim().slice(0, 2500),
                };
            });
        }"""
    )
    Path('/tmp/bc-boxes.txt').write_text(str(html))
    import json
    (OUT / 'bc-prior-boxes.json').write_text(json.dumps(html, indent=2))
    print('boxes', len(html), 'status', r.status if r else None)
    for i, row in enumerate(html):
        print('\\n####', i)
        print('CHAIN', ' > '.join(row['chain']))
        print('TEXT', row['text'][:1800])
    b.close()
