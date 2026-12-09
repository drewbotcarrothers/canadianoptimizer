#!/usr/bin/env python3
"""Expand the FSRA Q&A and standard-policy pages, and download the fact-sheet PDF. 2026-12-09."""
import base64
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

PAGES = Path(__file__).resolve().parent / "pages"
TOR = ZoneInfo("America/Toronto")

def now():
    return datetime.now(TOR).isoformat(timespec="seconds")

JOBS = [
    ("fsra-qa", "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers"),
    ("fsra-standard", "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/what-standard-auto-insurance-policy"),
]
PDF = "https://www.fsrao.ca/media/29826/download"

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled"],
        ignore_default_args=["--enable-automation"],
    )
    context = browser.new_context(
        locale="en-CA",
        viewport={"width": 1400, "height": 2400},
        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    for key, url in JOBS:
        page = context.new_page()
        started = now()
        resp = page.goto(url, wait_until="domcontentloaded", timeout=120000)
        status = resp.status if resp else None
        page.wait_for_timeout(4000)
        # Open details and aria-expanded buttons only. Do not click anchors (they navigate away).
        page.evaluate(
            """() => {
                document.querySelectorAll('details').forEach(d => { d.open = true; });
                document.querySelectorAll('button[aria-expanded="false"]').forEach(b => { try { b.click(); } catch (e) {} });
            }"""
        )
        page.wait_for_timeout(1500)
        text = page.evaluate("() => document.body ? document.body.innerText : ''")
        full = page.evaluate("() => document.body ? document.body.textContent : ''")
        html = page.evaluate("() => { const m = document.querySelector('main') || document.body; return m.innerHTML; }")
        fetched = now()
        (PAGES / f"{key}.txt").write_text(text if len(text) >= len(full) else full)
        (PAGES / f"{key}.full.txt").write_text(full)
        (PAGES / f"{key}.main.html").write_text(html)
        (PAGES / f"{key}.url").write_text(
            f"URL: {url}\nFinal: {page.url}\nHTTP status: {status}\nStarted: {started}\nFetched: {fetched}\n"
            f"Kind: html-textContent\nChars innerText: {len(text)}\nChars textContent: {len(full)}\n"
            f"Note: collapsed accordion text is in textContent. Anchors were not clicked.\n"
        )
        print(key, status, page.url, "inner", len(text), "full", len(full), "july" in full.lower(), fetched)
        page.close()

    page = context.new_page()
    started = now()
    # Land on FSRA first so any challenge cookie is set, then fetch the PDF from the page.
    page.goto("https://www.fsrao.ca/consumers/auto-insurance", wait_until="domcontentloaded", timeout=120000)
    page.wait_for_timeout(3000)
    result = page.evaluate(
        """async (url) => {
            const res = await fetch(url, {credentials: 'include'});
            const buf = await res.arrayBuffer();
            const bytes = new Uint8Array(buf);
            let binary = '';
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
            }
            return {status: res.status, type: res.headers.get('content-type'), len: bytes.length, head: binary.slice(0, 8), b64: btoa(binary)};
        }""",
        PDF,
    )
    fetched = now()
    raw = base64.b64decode(result["b64"]) if result.get("b64") else b""
    (PAGES / "fsra-fact-sheet.pdf").write_bytes(raw)
    text = ""
    err = ""
    if raw[:4] == b"%PDF":
        from pypdf import PdfReader
        import io
        reader = PdfReader(io.BytesIO(raw))
        text = "\n".join((pg.extract_text() or "") for pg in reader.pages)
        (PAGES / "fsra-fact-sheet.txt").write_text(text)
    else:
        err = f"not a pdf, head={raw[:20]!r}"
        (PAGES / "fsra-fact-sheet.txt").write_text(raw.decode("utf-8", "replace")[:5000])
    (PAGES / "fsra-fact-sheet.url").write_text(
        f"URL: {PDF}\nHTTP status: {result.get('status')}\nContent-Type: {result.get('type')}\n"
        f"Started: {started}\nFetched: {fetched}\nKind: pdf\nPDF bytes: {len(raw)}\nChars: {len(text)}\n"
        + (f"Error: {err}\n" if err else "")
    )
    print("pdf", result.get("status"), result.get("type"), len(raw), result.get("head"), "chars", len(text), err)
    page.close()
    browser.close()
