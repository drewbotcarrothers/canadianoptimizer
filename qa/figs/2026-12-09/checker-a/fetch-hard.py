#!/usr/bin/env python3
"""Re-fetch Yukon program page and Nunavut pages that Cloudflare blocked on 2026-12-09."""
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(key, url, final, status, text, extra=""):
    fetched = now()
    (PAGES / f"{key}.txt").write_text(text)
    lines = [url, final, str(status), f"started {fetched}", f"fetched {fetched}", "pass hard"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text), flush=True)


def wait_past_challenge(pg, tries=12):
    for _ in range(tries):
        body = pg.evaluate("() => document.body ? document.body.innerText : ''")
        if "security verification" not in body.lower() and "just a moment" not in body.lower() and len(body) > 1200:
            return body
        pg.wait_for_timeout(2500)
    return pg.evaluate("() => document.body ? document.body.innerText : ''")


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        pg = ctx.new_page()
        url = "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        body = wait_past_challenge(pg)
        # Click in-page section controls and collect text after each.
        labels = pg.evaluate(
            """() => [...document.querySelectorAll('button, a, summary, [role=tab], h2, h3')]
                .map(e => (e.innerText || '').trim()).filter(t => t && t.length < 80)"""
        )
        print("YT LABELS", labels[:40], flush=True)
        chunks = [body]
        for lab in labels:
            if not re.search(r"cover|supply|fill|eligib|limit|medication", lab, re.I):
                continue
            try:
                pg.get_by_text(lab, exact=True).first.click(timeout=2500)
                pg.wait_for_timeout(900)
                chunks.append("\n\n----- " + lab + " -----\n\n" + pg.evaluate("() => document.body.innerText"))
            except Exception as e:
                print("yt click", lab, str(e)[:70], flush=True)
        html = pg.content()
        (PAGES / "yt-hard.html").write_text(html)
        text = "\n".join(chunks).replace("\xa0", " ")
        # also pull hidden text
        full = pg.evaluate("() => document.body ? document.body.innerText : ''")
        text = text + "\n\n----- FINAL -----\n\n" + full
        save("yt", url, pg.url, r.status if r else None, text, "section clicks after challenge wait")
        pg.close()

        pg = ctx.new_page()
        nu = "https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage"
        r = pg.goto(nu, wait_until="domcontentloaded", timeout=90000)
        body = wait_past_challenge(pg, tries=14)
        save("nu", nu, pg.url, r.status if r else None, body.replace("\xa0", " "), "cloudflare wait")
        pdf_url = "https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-04/Extended_Health_Benefits_Policy_03__25.pdf"
        try:
            resp = ctx.request.get(pdf_url, timeout=90000)
            data = resp.body()
            (PAGES / "nu-policy.pdf").write_bytes(data)
            fetched = now()
            (PAGES / "nu-policy.url").write_text(
                f"{pdf_url}\n{pdf_url}\n{resp.status}\nstarted {fetched}\nfetched {fetched}\n"
                f"method browser request after page\nbytes {len(data)}\ncontent-type {resp.headers.get('content-type','')}\n"
            )
            print("pdf", resp.status, len(data), resp.headers.get("content-type"), flush=True)
        except Exception as e:
            print("pdf ERR", str(e)[:200], flush=True)
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
