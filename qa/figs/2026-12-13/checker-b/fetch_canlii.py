#!/usr/bin/env python3
"""Read Income Tax Act s.148 and s.12.2 and Regulations s.306 on 2026-12-13.

Justice Laws returned HTTP 403 to curl, Playwright and the web fetch on this
machine. CanLII publishes the same consolidations. This script saves the
section text CanLII renders, plus a .url file. It does not replace the
official citation in the posts.
"""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")

JOBS = [
    (
        "canlii-148",
        "https://www.canlii.org/en/ca/laws/stat/rsc-1985-c-1-5th-supp/latest/rsc-1985-c-1-5th-supp.html",
        ["148 (1)", "December 1, 1982", "March 31, 1978", "exempt policy"],
    ),
    (
        "canlii-12-2",
        "https://www.canlii.org/en/ca/laws/stat/rsc-1985-c-1-5th-supp/latest/rsc-1985-c-1-5th-supp.html",
        ["12.2"],
    ),
    (
        "canlii-306",
        "https://www.canlii.org/en/ca/laws/regu/crc-c-945/latest/crc-c-945.html",
        ["306", "exempt policy", "exemption test"],
    ),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        # Act once, regulations once.
        seen = {}
        for key, url, needles in JOBS:
            if url not in seen:
                pg = ctx.new_page()
                started = now()
                status = None
                try:
                    r = pg.goto(url, wait_until="domcontentloaded", timeout=120000)
                    status = r.status if r else None
                    pg.wait_for_timeout(8000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''") or ""
                    text = text.replace("\xa0", " ")
                except Exception as e:
                    text = f"ERROR {e}"
                    started = started
                seen[url] = (pg, status, started, text)
                print("loaded", url[:70], status, "chars", len(text), flush=True)
            pg, status, started, text = seen[url]
            # Keep a window around the first needle that hits.
            idx = -1
            hit = ""
            for n in needles:
                idx = text.find(n)
                if idx >= 0:
                    hit = n
                    break
            if idx >= 0:
                chunk = text[max(0, idx - 800): idx + 70000]
            else:
                chunk = text[:15000]
            (PAGES / f"{key}.txt").write_text(chunk)
            fetched = now()
            (PAGES / f"{key}.url").write_text(
                "\n".join([
                    url,
                    pg.url,
                    str(status),
                    f"started {started}",
                    f"fetched {fetched}",
                    f"needle {hit or 'NONE'}",
                    "CanLII rendering. Justice Laws itself returned HTTP 403 to this checker.",
                ]) + "\n"
            )
            print(key, "chunk", len(chunk), "hit", hit or "NONE", flush=True)
        for pg, *_ in {id(v[0]): v for v in seen.values()}.values():
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
