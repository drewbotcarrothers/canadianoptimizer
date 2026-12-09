#!/usr/bin/env python3
"""Open the Yukon pharmacare page and click only controls inside the article."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"
URL = "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"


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
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        pg = ctx.new_page()
        r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(4000)
        info = pg.evaluate(
            """() => {
            const art = document.querySelector('article') || document.querySelector('main') || document.body;
            const controls = [...art.querySelectorAll('button, a, summary, [role=tab], h2, h3, [class*=accordion], [class*=tab]')];
            return {
              url: location.href,
              title: document.title,
              artLen: (art.innerText || '').length,
              controls: controls.slice(0, 40).map(e => ({
                tag: e.tagName,
                role: e.getAttribute('role'),
                cls: (e.className || '').toString().slice(0, 80),
                href: e.getAttribute('href'),
                text: (e.innerText || '').trim().slice(0, 90),
              })),
            };
        }"""
        )
        print("INFO", info, flush=True)
        # Click article controls whose text matches the section names, and abort if the URL changes.
        texts = pg.evaluate(
            """() => {
            const art = document.querySelector('article') || document.querySelector('main');
            return [...art.querySelectorAll('button, summary, [role=tab], a')].map(e => (e.innerText||'').trim()).filter(Boolean);
        }"""
        )
        chunks = [pg.evaluate("() => (document.querySelector('article')||document.body).innerText")]
        for lab in texts:
            if len(lab) > 90:
                continue
            before = pg.url
            try:
                loc = pg.locator("article").get_by_text(lab, exact=True).first
                loc.click(timeout=2000)
                pg.wait_for_timeout(700)
            except Exception as e:
                print("skip", lab[:40], str(e)[:50], flush=True)
                continue
            if pg.url.split("#")[0] != before.split("#")[0]:
                print("NAV", lab, pg.url, flush=True)
                pg.go_back(wait_until="domcontentloaded", timeout=30000)
                pg.wait_for_timeout(1500)
                continue
            piece = pg.evaluate("() => (document.querySelector('article')||document.body).innerText")
            chunks.append(f"\n\n----- {lab} -----\n\n" + piece)
            print("clicked", lab, "chars", len(piece), flush=True)
        text = "\n".join(chunks).replace("\xa0", " ")
        fetched = now()
        (PAGES / "yt.txt").write_text(text)
        (PAGES / "yt.url").write_text(
            f"{URL}\n{pg.url}\n{r.status if r else None}\nstarted {fetched}\nfetched {fetched}\narticle-only clicks\n"
        )
        print("SAVED", len(text), "100-day" in text, "Ozempic" in text, "66" in text, flush=True)
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
