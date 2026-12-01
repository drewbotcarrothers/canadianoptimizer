#!/usr/bin/env python3
"""Fresh fetch of every source for the 2026-12-01 part-c posts.
Adapted from qa/figs/2026-12-01/checker-templates/26-fetch.py.
Writes pages/<key>.txt, pages/<key>.full.txt, and pages/<key>.url
(URL, final URL, HTTP status, fetch time in America/Toronto).
"""
import sys
from datetime import datetime
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

JOBS = [a.split("=", 1) for a in sys.argv[1:]]
TZ = ZoneInfo("America/Toronto")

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
        started = datetime.now(TZ).isoformat(timespec="seconds")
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
            t = pg.evaluate("()=>document.body ? document.body.innerText : ''").replace("\xa0", " ")
            tc = pg.evaluate("()=>document.body ? document.body.textContent : ''").replace("\xa0", " ")
            status = r.status if r else None
            final = pg.url
            open(f"pages/{k}.txt", "w").write(t)
            open(f"pages/{k}.full.txt", "w").write(tc)
            open(f"pages/{k}.url", "w").write(
                f"{u}\n{final}\n{status}\n{started}\n"
            )
            print(k, status, len(t), final[:120], started)
            if len(t) < 400:
                print("  SHORT", t[:300].replace("\n", " "))
        except Exception as e:
            open(f"pages/{k}.url", "w").write(f"{u}\nERR\n{started}\n{e}\n")
            print(k, "ERR", str(e)[:200])
        pg.close()
    b.close()
