"""Fetch 2026-12-05 checker-e sources with headless Chrome via Playwright.

Writes pages/<key>.txt (visible text), pages/<key>.full.txt (textContent),
and pages/<key>.url (requested URL, final URL, HTTP status, fetch time UTC).
"""
import datetime as dt
import re
import sys
from playwright.sync_api import sync_playwright

OUT = "qa/figs/2026-12-05/checker-e/pages"
JOBS = [a.split("=", 1) for a in sys.argv[1:]]

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
    )
    ctx = b.new_context(
        locale="en-CA",
        viewport={"width": 1400, "height": 3000},
        user_agent=(
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
            "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        ),
    )
    for k, u in JOBS:
        pg = ctx.new_page()
        fetched = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        try:
            r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
            pg.wait_for_timeout(8000)
            try:
                pg.evaluate(
                    """()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                    document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav')){try{e.click()}catch(x){}}});}"""
                )
                pg.wait_for_timeout(2000)
            except Exception:
                pass
            status = r.status if r else None
            final = pg.url
            t = pg.evaluate("()=>document.body ? document.body.innerText : ''").replace("\xa0", " ")
            tc = pg.evaluate("()=>document.body ? document.body.textContent : ''").replace("\xa0", " ")
            open(f"{OUT}/{k}.txt", "w").write(t)
            open(f"{OUT}/{k}.full.txt", "w").write(re.sub(r"\s+", " ", tc))
            open(f"{OUT}/{k}.url", "w").write(f"{u}\n{final}\n{status}\n{fetched}\n")
            print(k, status, final, "chars", len(t), "fetched", fetched)
        except Exception as e:
            open(f"{OUT}/{k}.url", "w").write(f"{u}\nERR\n{type(e).__name__}\n{fetched}\n{e}\n")
            print(k, "ERR", str(e)[:200])
        pg.close()
    b.close()
