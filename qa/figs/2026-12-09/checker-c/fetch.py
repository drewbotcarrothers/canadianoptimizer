#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-09 part-c independent check.
Saves page text and a .url file (URL, final URL, HTTP status, fetch time).
"""
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

# (key, url, kind) kind is html or pdf
JOBS = [
    ("o-reg-34-10", "https://www.ontario.ca/laws/regulation/100034", "html"),
    ("fsra-changes", "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026", "html"),
    ("fsra-standard", "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy", "html"),
    ("fsra-customize", "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/customize-your-liability-and-accident-benefits-coverage", "html"),
    ("fsra-qa", "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers", "html"),
    ("fsra-fact-sheet", "https://www.fsrao.ca/media/29826/download", "pdf"),
    ("insurance-act", "https://www.ontario.ca/laws/statute/90i08", "html"),
    ("fault-determination-rules", "https://www.ontario.ca/laws/regulation/900668", "html"),
    ("reg-664", "https://www.ontario.ca/laws/regulation/900664", "html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u, kind) for k, u, kind in JOBS if not only or k in only]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=[
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--disable-blink-features=AutomationControlled",
            ],
            ignore_default_args=["--enable-automation"],
        )
        context = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
            accept_downloads=True,
        )
        context.add_init_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined});"
        )
        for key, url, kind in jobs:
            page = context.new_page()
            started = now()
            status = None
            final = url
            err = ""
            text = ""
            pdf_bytes = b""
            try:
                if kind == "pdf":
                    response = page.goto(url, wait_until="domcontentloaded", timeout=120000)
                    status = response.status if response else None
                    final = page.url
                    ctype = ""
                    body = b""
                    if response:
                        try:
                            ctype = response.headers.get("content-type", "")
                        except Exception:
                            ctype = ""
                        try:
                            body = response.body()
                        except Exception:
                            body = b""
                    if body[:4] == b"%PDF" or "pdf" in ctype.lower():
                        pdf_bytes = body
                    else:
                        # Cloudflare or HTML interstitial: wait, then retry the bytes via the page request.
                        page.wait_for_timeout(6000)
                        text = page.evaluate("() => document.body ? document.body.innerText : ''")
                        req = context.request.get(url, timeout=120000)
                        status = req.status
                        blob = req.body()
                        if blob[:4] == b"%PDF":
                            pdf_bytes = blob
                            text = ""
                    if pdf_bytes:
                        (PAGES / f"{key}.pdf").write_bytes(pdf_bytes)
                        from pypdf import PdfReader
                        import io

                        reader = PdfReader(io.BytesIO(pdf_bytes))
                        parts = []
                        for i, pg in enumerate(reader.pages):
                            parts.append(pg.extract_text() or "")
                        text = "\n".join(parts)
                        (PAGES / f"{key}.txt").write_text(text)
                else:
                    response = page.goto(url, wait_until="domcontentloaded", timeout=120000)
                    status = response.status if response else None
                    # e-Laws and FSRA hydrate after DOMContentLoaded.
                    try:
                        page.wait_for_function(
                            """() => {
                                const t = document.body ? document.body.innerText : '';
                                return t.length > 2500;
                            }""",
                            timeout=90000,
                        )
                    except Exception as wait_err:
                        err = f"wait: {wait_err}"[:300]
                    page.wait_for_timeout(2000)
                    # Open collapsed sections if the statute UI uses them.
                    try:
                        page.evaluate(
                            """() => {
                                document.querySelectorAll('details').forEach(d => { d.open = true; });
                                const buttons = Array.from(document.querySelectorAll('button, a'));
                                for (const b of buttons) {
                                    const label = (b.innerText || '').toLowerCase();
                                    if (label.includes('expand all') || label.includes('show all')) {
                                        try { b.click(); } catch (e) {}
                                    }
                                }
                            }"""
                        )
                        page.wait_for_timeout(2500)
                    except Exception:
                        pass
                    try:
                        page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                        page.wait_for_timeout(1500)
                    except Exception:
                        pass
                    final = page.url
                    text = page.evaluate(
                        "() => document.body ? document.body.innerText : ''"
                    ).replace("\xa0", " ")
                    (PAGES / f"{key}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = (err + " " + str(e)).strip()[:500]
                fetched = now()
                print(key, "ERR", err, flush=True)
            lines = [
                f"URL: {url}",
                f"Final: {final}",
                f"HTTP status: {status}",
                f"Started: {started}",
                f"Fetched: {fetched}",
                f"Kind: {kind}",
                f"Chars: {len(text)}",
            ]
            if pdf_bytes:
                lines.append(f"PDF bytes: {len(pdf_bytes)}")
            if err:
                lines.append(f"Error: {err}")
            (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
            print(
                key,
                status,
                "chars",
                len(text),
                "pdf",
                len(pdf_bytes),
                fetched,
                flush=True,
            )
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
