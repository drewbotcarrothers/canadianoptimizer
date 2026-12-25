#!/usr/bin/env python3
"""Fetch every Sources URL for the 2026-12-25 independent check."""
from __future__ import annotations

import json
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
PAGES.mkdir(parents=True, exist_ok=True)
LOG = Path(__file__).resolve().parent / "fetch.log"

SLUGS = [
    "open-vs-closed-mortgage-canada",
    "collateral-charge-mortgage-canada",
    "variable-rate-mortgage-trigger-rate-canada",
    "mortgage-blend-and-extend-canada",
    "assumable-mortgage-canada",
    "workplace-survivor-pension-canada",
    "lira-vs-lif-canada",
    "pension-vesting-locked-in-canada",
    "lira-vs-rrsp-canada",
    "employer-pension-leaving-job-options-canada",
]


def slugify(url: str) -> str:
    host = urlparse(url).netloc.replace("www.", "")
    path = urlparse(url).path.strip("/").replace("/", "-") or "home"
    name = re.sub(r"[^a-zA-Z0-9._-]+", "-", f"{host}-{path}")[:140]
    return name


def collect_urls() -> list[str]:
    urls = []
    seen = set()
    for slug in SLUGS:
        text = (ROOT / "src/data/nov2026" / f"p-{slug}.ts").read_text()
        for url in re.findall(r"https?://[^\s'\"`]+", text):
            url = url.rstrip(").,;")
            if url not in seen:
                seen.add(url)
                urls.append(url)
    return urls


def main() -> None:
    urls = collect_urls()
    (Path(__file__).resolve().parent / "urls.json").write_text(json.dumps(urls, indent=2) + "\n")
    log_lines = [f"fetch start {datetime.now(timezone.utc).isoformat()} urls={len(urls)}"]
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        context = browser.new_context(
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
            locale="en-CA",
            extra_http_headers={"Accept-Language": "en-CA,en;q=0.9,fr-CA;q=0.8"},
        )
        page = context.new_page()
        for i, url in enumerate(urls, 1):
            name = f"{i:02d}-{slugify(url)}"
            started = time.time()
            status = None
            final = url
            text = ""
            err = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=60000)
                status = resp.status if resp else None
                final = page.url
                page.wait_for_timeout(2500)
                ctype = (resp.headers.get("content-type") if resp else "") or ""
                if "pdf" in ctype.lower() or url.lower().endswith(".pdf") or "/download" in url:
                    body = resp.body() if resp else b""
                    pdf_path = PAGES / f"{name}.pdf"
                    pdf_path.write_bytes(body)
                    text = f"[binary {ctype} bytes={len(body)} saved={pdf_path.name}]"
                else:
                    text = page.inner_text("body")
                    html = page.content()
                    (PAGES / f"{name}.html").write_text(html)
            except Exception as exc:  # noqa: BLE001
                err = str(exc)
            elapsed = time.time() - started
            (PAGES / f"{name}.url").write_text(f"{url}\nfinal={final}\nstatus={status}\nerror={err}\n")
            (PAGES / f"{name}.txt").write_text(text)
            (PAGES / f"{name}.full.txt").write_text(text)
            log_lines.append(
                f"{i:02d} status={status} chars={len(text)} t={elapsed:.1f}s url={url} final={final} err={err[:200]}"
            )
            print(log_lines[-1], flush=True)
        browser.close()
    LOG.write_text("\n".join(log_lines) + "\n")


if __name__ == "__main__":
    main()
