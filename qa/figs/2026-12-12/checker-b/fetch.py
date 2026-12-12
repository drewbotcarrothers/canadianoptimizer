#!/usr/bin/env python3
"""Fetch source pages with headless Chrome on 2026-12-12. Writes pages/<key>.txt, .full.txt, .url."""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)

jobs = [a.split("=", 1) for a in sys.argv[1:]]


def main() -> None:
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
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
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
                (PAGES / f"{k}.txt").write_text(t)
                (PAGES / f"{k}.full.txt").write_text(re.sub(r"\s+", " ", tc))
                (PAGES / f"{k}.url").write_text(
                    f"{u}\n{pg.url}\nstatus={status}\nfetched={fetched}\n"
                )
                print(k, status, len(t), pg.url[:90], flush=True)
                if len(t) < 400:
                    print("  SHORT", t[:200].replace("\n", " "), flush=True)
            except Exception as e:
                (PAGES / f"{k}.url").write_text(f"{u}\nERR\nstatus=ERR\nfetched={fetched}\n{e}\n")
                print(k, "ERR", str(e)[:200], flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
