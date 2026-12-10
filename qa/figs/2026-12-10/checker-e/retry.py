#!/usr/bin/env python3
"""Second pass for pages the first fetch blocked or truncated. 2026-12-10."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")
CHROME = "/usr/local/bin/google-chrome"
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(name, url, final, status, text, method, extra=""):
    (PAGES / f"{name}.txt").write_text(text, encoding="utf-8")
    lines = [url, final, str(status), f"fetched {now()}", f"method {method}"]
    if extra:
        lines.append(extra)
    (PAGES / f"{name}.url").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(name, status, "chars", len(text), flush=True)


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
        )
        ctx = b.new_context(locale="en-CA", viewport={"width": 1400, "height": 2400}, user_agent=UA)
        # Equifax dispute: search the DOM for the Canada Post notices.
        pg = ctx.new_page()
        r = pg.goto("https://www.equifax.ca/personal/dispute-credit-report/", wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(6000)
        html = pg.content()
        (PAGES / "eq-dispute.html").write_text(html, encoding="utf-8")
        hit = "Canada Post" in html or "5961" in html or "871-3250" in html
        print("eq-dispute html", r.status if r else None, "canada_post", hit, "len", len(html), flush=True)
        pg.close()

        # BC: hidden accordion text via textContent, then click headings.
        pg = ctx.new_page()
        url = "https://www.consumerprotectionbc.ca/consumer-help/credit-reporting/"
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(3000)
        pg.evaluate(
            """() => {
                document.querySelectorAll('button, summary, [aria-expanded], .accordion, h2, h3').forEach(e => {
                    try { e.click(); } catch (x) {}
                });
            }"""
        )
        pg.wait_for_timeout(2000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''")
        save("bc-credit", url, pg.url, r.status if r else None, text, "playwright-click-accordions", f"textContent_chars {len(full)}")
        (PAGES / "bc-credit.full.txt").write_text(full, encoding="utf-8")
        pg.close()

        # TransUnion disclosure
        pg = ctx.new_page()
        url = "https://www.transunion.ca/product/consumer-disclosure"
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(8000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''")
        save("tu-disclosure-retry", url, pg.url, r.status if r else None, text, "playwright-long-wait")
        pg.close()

        # Nunavut CanLII and the territorial site
        for name, url in [
            ("nu-act", "https://www.canlii.org/en/nu/laws/stat/csnu-c-c-160/latest/csnu-c-c-160.html"),
            ("nu-leg", "https://www.nunavutlegislation.ca/en/consolidated-law/consumer-protection-act-consolidation"),
        ]:
            pg = ctx.new_page()
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                pg.wait_for_timeout(8000)
                text = pg.evaluate("() => document.body ? document.body.innerText : ''")
                status = r.status if r else None
            except Exception as e:
                text = ""
                status = f"ERR {e}"
            save(name, url, pg.url, status, text, "playwright-long-wait")
            pg.close()

        # Yukon PDF via the browser
        pg = ctx.new_page()
        url = "https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0040/2002-0040_2.pdf"
        try:
            r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
            pg.wait_for_timeout(4000)
            status = r.status if r else None
            body = pg.evaluate("() => document.body ? document.body.innerText.slice(0, 500) : ''")
        except Exception as e:
            status = f"ERR {e}"
            body = ""
        print("yt-browser", status, body[:200].replace("\n", " "), flush=True)
        (PAGES / "yt-act-browser.url").write_text(f"{url}\n{status}\nfetched {now()}\n{body}\n", encoding="utf-8")
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
