"""Fetch Canada.ca pages with headless Chrome via Playwright.

Writes pages/<key>.txt (visible text), pages/<key>.full.txt (textContent),
and pages/<key>.url (requested URL, final URL, HTTP status, UTC fetch time).
"""
import datetime
import re
import sys

from playwright.sync_api import sync_playwright

jobs = [a.split("=", 1) for a in sys.argv[1:]]
stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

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
            "(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
        ),
    )
    for k, u in jobs:
        pg = ctx.new_page()
        try:
            r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
            pg.wait_for_timeout(6000)
            try:
                pg.evaluate(
                    """()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                    document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav')){try{e.click()}catch(x){}}});}"""
                )
                pg.wait_for_timeout(1500)
            except Exception:
                pass
            t = pg.evaluate("()=>document.body.innerText").replace("\xa0", " ")
            tc = pg.evaluate("()=>document.body.textContent").replace("\xa0", " ")
            html = pg.content()
            open(f"pages/{k}.txt", "w").write(t)
            open(f"pages/{k}.full.txt", "w").write(re.sub(r"\s+", " ", tc))
            open(f"pages/{k}.html", "w").write(html)
            status = r.status if r else None
            open(f"pages/{k}.url", "w").write(
                f"{u}\n{pg.url}\n{status}\n{stamp}\n"
            )
            print(k, status, pg.url, len(t), flush=True)
        except Exception as e:
            open(f"pages/{k}.url", "w").write(f"{u}\nERR\n\n{stamp}\n{e}\n")
            print(k, "ERR", str(e)[:200], flush=True)
        pg.close()
    b.close()
