#!/usr/bin/env python3
"""Pull the section 263 in-force line from e-Laws. 2026-12-09."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"
TOR = ZoneInfo("America/Toronto")
URL = "https://www.ontario.ca/laws/statute/90i08"

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled"],
        ignore_default_args=["--enable-automation"],
    )
    context = browser.new_context(
        locale="en-CA",
        viewport={"width": 1400, "height": 2000},
        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    page = context.new_page()
    started = datetime.now(TOR).isoformat(timespec="seconds")
    resp = page.goto(URL, wait_until="domcontentloaded", timeout=120000)
    page.wait_for_function("() => (document.body.innerText||'').includes('263 (1)')", timeout=90000)
    page.wait_for_timeout(2000)
    # Scroll the section-263 heading into view and open nearby amendment toggles.
    page.evaluate(
        """() => {
            const nodes = Array.from(document.querySelectorAll('h1,h2,h3,h4,p,div,span,button,a'));
            for (const n of nodes) {
                const t = (n.innerText || '').trim();
                if (t.startsWith('263 (1)') || t === '263' || t.includes('Accidents involving two or more insured automobiles')) {
                    n.scrollIntoView();
                    break;
                }
            }
            document.querySelectorAll('button, a, summary').forEach(n => {
                const t = (n.innerText || '').toLowerCase();
                if (t.includes('amendment') || t.includes('in force')) {
                    try { n.click(); } catch (e) {}
                }
            });
        }"""
    )
    page.wait_for_timeout(2500)
    snippet = page.evaluate(
        """() => {
            const full = document.body ? document.body.textContent : '';
            const i = full.indexOf('2021, c. 40, Sched. 14, s. 4');
            const hits = [];
            let from = 0;
            while (hits.length < 6) {
                const j = full.indexOf('2021, c. 40, Sched. 14, s. 4', from);
                if (j < 0) break;
                hits.push(full.slice(Math.max(0, j - 80), j + 180).replace(/\\s+/g, ' '));
                from = j + 10;
            }
            const dateHits = [];
            let k = 0;
            const needle = '01/01/2024';
            while (dateHits.length < 8) {
                const j = full.indexOf(needle, k);
                if (j < 0) break;
                dateHits.push(full.slice(Math.max(0, j - 120), j + 40).replace(/\\s+/g, ' '));
                k = j + 8;
            }
            return {len: full.length, hits, dateHits, has: full.includes('01/01/2024')};
        }"""
    )
    fetched = datetime.now(TOR).isoformat(timespec="seconds")
    out = PAGES / "insurance-act-inforce.txt"
    lines = [
        f"URL: {URL}",
        f"Final: {page.url}",
        f"HTTP status: {resp.status if resp else None}",
        f"Started: {started}",
        f"Fetched: {fetched}",
        f"textContent length: {snippet['len']}",
        f"contains 01/01/2024: {snippet['has']}",
        "",
        "CITATION HITS:",
        *snippet["hits"],
        "",
        "DATE HITS:",
        *snippet["dateHits"],
    ]
    out.write_text("\n".join(lines) + "\n")
    print("\n".join(lines[:20]))
    browser.close()
