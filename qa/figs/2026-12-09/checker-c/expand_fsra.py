#!/usr/bin/env python3
"""Re-fetch FSRA pages with hidden text and expanded sections. 2026-12-09."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"
TOR = ZoneInfo("America/Toronto")
URLS = {
    "fsra-customize": "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage",
    "fsra-standard": "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy",
}

def now():
    return datetime.now(TOR).isoformat(timespec="seconds")

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled"],
        ignore_default_args=["--enable-automation"],
    )
    context = browser.new_context(
        locale="en-CA",
        viewport={"width": 1400, "height": 2400},
        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    for key, url in URLS.items():
        page = context.new_page()
        started = now()
        resp = page.goto(url, wait_until="domcontentloaded", timeout=120000)
        status = resp.status if resp else None
        page.wait_for_timeout(4000)
        # Click anything that looks like an accordion or coverage toggle.
        page.evaluate(
            """() => {
                document.querySelectorAll('details').forEach(d => { d.open = true; });
                const nodes = Array.from(document.querySelectorAll('button, summary, [aria-expanded], .accordion, .collapsible, h2, h3, a'));
                for (const n of nodes) {
                    const label = (n.innerText || '').trim().slice(0, 120);
                    const expanded = n.getAttribute && n.getAttribute('aria-expanded');
                    if (expanded === 'false') {
                        try { n.click(); } catch (e) {}
                    }
                }
            }"""
        )
        page.wait_for_timeout(2000)
        # Click coverage headings by visible text.
        for label in [
            "Medical, rehabilitation",
            "Caregiver",
            "Housekeeping",
            "Income replacement",
            "Death and funeral",
            "Dependant care",
            "Indexation",
            "Statutory accident benefits",
            "Income replacement benefit",
            "Medical, rehabilitation and attendant care",
            "Direct compensation",
            "Liability",
        ]:
            try:
                loc = page.get_by_text(label, exact=False)
                count = min(loc.count(), 4)
                for i in range(count):
                    try:
                        loc.nth(i).click(timeout=2000)
                        page.wait_for_timeout(400)
                    except Exception:
                        pass
            except Exception:
                pass
        page.wait_for_timeout(1500)
        text = page.evaluate("() => document.body ? document.body.innerText : ''")
        full = page.evaluate("() => document.body ? document.body.textContent : ''")
        html = page.evaluate(
            """() => {
                const main = document.querySelector('main') || document.querySelector('#main') || document.body;
                return main ? main.innerHTML : '';
            }"""
        )
        fetched = now()
        (PAGES / f"{key}.expanded.txt").write_text(text)
        (PAGES / f"{key}.full.txt").write_text(full)
        (PAGES / f"{key}.main.html").write_text(html)
        # Overwrite the checker page text with the fuller innerText if it grew.
        if len(text) > len((PAGES / f"{key}.txt").read_text()):
            (PAGES / f"{key}.txt").write_text(text)
        note = (
            f"URL: {url}\nFinal: {page.url}\nHTTP status: {status}\n"
            f"Started: {started}\nFetched: {fetched}\nKind: html-expanded\n"
            f"Chars innerText: {len(text)}\nChars textContent: {len(full)}\nChars mainHTML: {len(html)}\n"
        )
        (PAGES / f"{key}.expanded.url").write_text(note)
        print(key, status, "inner", len(text), "full", len(full), "html", len(html), "400" in full, "65000" in full.replace(",", ""), fetched)
        page.close()
    browser.close()
