#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-23 independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
HTML via Playwright + system Chrome. PDFs via Playwright download (curl fallback) + pdftotext.
"""
import json
import re
import subprocess
from datetime import datetime
from pathlib import Path
from urllib.parse import urlparse
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(parents=True, exist_ok=True)
TOR = ZoneInfo("America/Toronto")
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
URLS = json.loads((HERE / "urls.json").read_text())


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def key_for(i, url):
    host = urlparse(url).netloc.replace("www.", "").replace("www2.", "")
    slug = re.sub(r"[^a-z0-9]+", "-", urlparse(url).path.lower()).strip("-")[:60]
    return f"{i:02d}-{host}-{slug or 'root'}"


def save_pdf_text(key, pdf_path):
    txt = subprocess.run(
        ["pdftotext", "-layout", str(pdf_path), "-"],
        capture_output=True,
        text=True,
    )
    text = txt.stdout.replace("\xa0", " ")
    (PAGES / f"{key}.txt").write_text(text)
    (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", text))
    return text


def fetch_pdf(ctx, key, url, log):
    started = now()
    dest = PAGES / f"{key}.pdf"
    status = None
    final = url
    err = ""
    text = ""
    method = "playwright+pdftotext"
    try:
        resp = ctx.request.get(url, timeout=90000)
        status = resp.status
        final = resp.url
        body = resp.body()
        dest.write_bytes(body)
        if dest.stat().st_size < 500 or not body.startswith(b"%PDF"):
            raise RuntimeError(f"not a pdf, bytes {dest.stat().st_size}")
        text = save_pdf_text(key, dest)
    except Exception as e:
        err = str(e)[:400]
        method = "curl+pdftotext"
        try:
            proc = subprocess.run(
                [
                    "curl", "-sL", "--http1.1", "-A", UA, "--max-time", "90",
                    "-o", str(dest), "-w", "%{http_code} %{url_effective}", url,
                ],
                capture_output=True,
                text=True,
            )
            parts = (proc.stdout or "").strip().split(" ", 1)
            status = parts[0] if parts else None
            final = parts[1] if len(parts) > 1 else url
            if dest.exists() and dest.stat().st_size > 500 and dest.read_bytes()[:4] == b"%PDF":
                text = save_pdf_text(key, dest)
                err = ""
            else:
                err = (err + " | curl failed").strip(" |")
        except Exception as e2:
            err = f"{err} | {e2}"[:400]
    fetched = now()
    lines = [url, final, str(status), f"started {started}", f"fetched {fetched}", f"method {method}"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    msg = f"{key} {status} chars {len(text)} {fetched}"
    print(msg, flush=True)
    log.append(msg)


def fetch_html(ctx, key, url, log):
    pg = ctx.new_page()
    started = now()
    status = None
    final = url
    err = ""
    text = ""
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        ctype = (r.headers.get("content-type") or "") if r else ""
        pg.wait_for_timeout(4000)
        for _ in range(12):
            probe = pg.evaluate("() => document.body ? document.body.innerText : ''")
            if "Performing security verification" not in probe and "Enable JavaScript and cookies" not in probe and "Just a moment" not in probe:
                break
            pg.wait_for_timeout(4000)
        if "pdf" in ctype.lower() or url.lower().endswith(".pdf") or url.lower().endswith("/download"):
            resp = ctx.request.get(url, timeout=90000)
            body = resp.body()
            dest = PAGES / f"{key}.pdf"
            dest.write_bytes(body)
            if body.startswith(b"%PDF"):
                text = save_pdf_text(key, dest)
            else:
                text = body.decode("utf-8", "replace")
                (PAGES / f"{key}.txt").write_text(text)
                (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", text))
            final = resp.url
            status = resp.status
            fetched = now()
            (PAGES / f"{key}.url").write_text(
                "\n".join([url, final, str(status), f"started {started}", f"fetched {fetched}", "method playwright-request", f"bytes {len(body)}"])
                + "\n"
            )
            msg = f"{key} {status} chars {len(text)} {fetched}"
            print(msg, flush=True)
            log.append(msg)
            pg.close()
            return
        try:
            pg.evaluate("() => document.querySelectorAll('details').forEach(d => d.open = true)")
            pg.wait_for_timeout(1000)
        except Exception:
            pass
        try:
            pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
            pg.wait_for_timeout(1500)
        except Exception:
            pass
        final = pg.url
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        if len(text.strip()) < 400:
            pg.wait_for_timeout(6000)
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        (PAGES / f"{key}.txt").write_text(text)
        (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
        fetched = now()
    except Exception as e:
        err = str(e)[:400]
        fetched = now()
        print(key, "ERR", err, flush=True)
    lines = [url, final, str(status), f"started {started}", f"fetched {fetched}"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    msg = f"{key} {status} chars {len(text)} {fetched}"
    print(msg, flush=True)
    log.append(msg)
    pg.close()


def main():
    log = []
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent=UA,
            accept_downloads=True,
        )
        for i, url in enumerate(URLS, 1):
            key = key_for(i, url)
            if url.lower().endswith(".pdf"):
                fetch_pdf(ctx, key, url, log)
            else:
                fetch_html(ctx, key, url, log)
        b.close()
    (HERE / "fetch.log").write_text("\n".join(log) + "\n")


if __name__ == "__main__":
    main()
