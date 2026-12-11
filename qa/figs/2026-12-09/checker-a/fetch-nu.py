#!/usr/bin/env python3
"""One more pass at Nunavut, plus the Yukon 'last updated' line, on 2026-12-09."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"


def now():
    return datetime.now(ZoneInfo("America/Toronto")).isoformat(timespec="seconds")


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1280, "height": 2000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        pg = ctx.new_page()
        yt = "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"
        r = pg.goto(yt, wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_timeout(2500)
        date = pg.evaluate(
            """() => {
            const n = document.querySelector('.node-date-modified');
            return (n ? n.innerText : '') + ' | ' + (document.body.innerText.match(/Last updated:[^\\n]+/) || [''])[0];
        }"""
        )
        print("YT DATE", r.status if r else None, date, flush=True)
        (PAGES / "yt-date.txt").write_text(date + "\n")

        urls = [
            "https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage",
            "https://www.gov.nu.ca/health/information/extended-health-benefits",
        ]
        for i, url in enumerate(urls):
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=60000)
            except Exception as e:
                print("goto err", url, str(e)[:120], flush=True)
                continue
            pg.wait_for_timeout(12000)
            body = pg.evaluate("() => document.body ? document.body.innerText : ''")
            print("NU", i, r.status if r else None, pg.url, len(body), body[:180].replace("\n", " "), flush=True)
            if "security verification" not in body.lower() and len(body) > 800:
                key = "nu" if i == 0 else "nu-alt"
                fetched = now()
                (PAGES / f"{key}.txt").write_text(body.replace("\xa0", " "))
                (PAGES / f"{key}.url").write_text(
                    f"{url}\n{pg.url}\n{r.status if r else None}\nstarted {fetched}\nfetched {fetched}\ncloudflare wait 12s\n"
                )
        pdf = "https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-04/Extended_Health_Benefits_Policy_03__25.pdf"
        try:
            resp = ctx.request.get(pdf, timeout=60000)
            data = resp.body()
            (PAGES / "nu-policy.pdf").write_bytes(data)
            fetched = now()
            (PAGES / "nu-policy.url").write_text(
                f"{pdf}\n{pdf}\n{resp.status}\nstarted {fetched}\nfetched {fetched}\n"
                f"method browser request\nbytes {len(data)}\ncontent-type {resp.headers.get('content-type','')}\n"
            )
            print("PDF", resp.status, len(data), resp.headers.get("content-type"), flush=True)
        except Exception as e:
            print("PDF ERR", str(e)[:160], flush=True)
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
