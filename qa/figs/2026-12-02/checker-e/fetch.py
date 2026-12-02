#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-02 part-e check.

Headless Chrome via Playwright. Writes pages/<key>.txt (visible text),
pages/<key>.full.txt (textContent), and pages/<key>.url
(requested URL, final URL, HTTP status, fetch time UTC).
"""
import re
import sys
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

jobs = [a.split("=", 1) for a in sys.argv[1:]]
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
    for k, u in jobs:
        pg = ctx.new_page()
        started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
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
            t = pg.evaluate("()=>document.body.innerText").replace("\xa0", " ")
            tc = pg.evaluate("()=>document.body.textContent").replace("\xa0", " ")
            status = r.status if r else None
            final = pg.url
            open(f"pages/{k}.txt", "w").write(t)
            open(f"pages/{k}.full.txt", "w").write(re.sub(r"\s+", " ", tc))
            open(f"pages/{k}.url", "w").write(f"{u}\n{final}\n{status}\n{started}\n")
            print(k, status, final, len(t), started)
        except Exception as e:
            open(f"pages/{k}.url", "w").write(f"{u}\n\nERR\n{started}\n{e}\n")
            print(k, "ERR", str(e)[:200])
        pg.close()
    b.close()
