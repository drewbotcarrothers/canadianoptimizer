#!/usr/bin/env python3
"""Fetch every Sources URL for the 2027-01-01 independent check."""
from __future__ import annotations

import json
import re
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
PAGES.mkdir(parents=True, exist_ok=True)
LOG = Path(__file__).resolve().parent / "fetch.log"
URLS = Path(__file__).resolve().parent / "urls.json"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"


def slugify(url: str) -> str:
    host = urlparse(url).netloc.replace("www.", "")
    path = urlparse(url).path.strip("/").replace("/", "-") or "home"
    return re.sub(r"[^a-zA-Z0-9._-]+", "-", f"{host}-{path}")[:140]


def main() -> None:
    urls = json.loads(URLS.read_text())
    selected = set(int(x) for x in sys.argv[1:])
    log_lines = [f"fetch start {datetime.now().astimezone().isoformat()} urls={len(urls)}"]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        context = browser.new_context(
            user_agent=UA,
            locale="en-CA",
            extra_http_headers={"Accept-Language": "en-CA,en;q=0.9,fr-CA;q=0.8"},
        )
        page = context.new_page()
        for i, url in enumerate(urls, 1):
            if selected and i not in selected:
                continue
            name = f"{i:02d}-{slugify(url)}"
            started = time.time()
            fetched = datetime.now().astimezone().isoformat()
            status = None
            final = url
            text = ""
            full = ""
            err = ""
            title = ""
            try:
                if urlparse(url).path.lower().endswith(".pdf"):
                    pdf_path = PAGES / f"{name}.pdf"
                    result = subprocess.run(
                        ["curl", "-sSL", "-A", UA, "-o", str(pdf_path), "-w", "%{http_code}\n%{url_effective}", url],
                        capture_output=True, text=True, timeout=90,
                    )
                    parts = result.stdout.splitlines()
                    status = int(parts[0]) if parts else None
                    final = parts[1] if len(parts) > 1 else url
                    text = subprocess.check_output(["pdftotext", "-layout", str(pdf_path), "-"], text=True)
                    full = text
                else:
                    resp = page.goto(url, wait_until="domcontentloaded", timeout=60000)
                    status = resp.status if resp else None
                    final = page.url
                    page.wait_for_timeout(1000)
                    # Include collapsed accordion content that readers can open on the page.
                    page.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
                    title = page.title()
                    full = page.inner_text("body")
                    if page.locator("main").count():
                        text = page.locator("main").first.inner_text()
                    else:
                        text = full
                    ctype = (resp.headers.get("content-type") if resp else "") or ""
                    if "pdf" in ctype.lower():
                        raise RuntimeError("PDF response; fetch with curl and pdftotext")
            except Exception as exc:
                err = str(exc)
            (PAGES / f"{name}.url").write_text(
                f"{url}\nfinal={final}\nstatus={status}\nfetched={fetched}\ntitle={title}\nerror={err}\n"
            )
            (PAGES / f"{name}.txt").write_text(text)
            (PAGES / f"{name}.full.txt").write_text(full)
            log_lines.append(
                f"{i:02d} status={status} chars={len(text)} t={time.time()-started:.1f}s url={url} final={final} err={err[:200]}"
            )
            print(log_lines[-1], flush=True)
        browser.close()
    with LOG.open("a") as f:
        f.write("\n".join(log_lines) + "\n")


if __name__ == "__main__":
    main()
