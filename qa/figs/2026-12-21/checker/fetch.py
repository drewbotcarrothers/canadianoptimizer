#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-21 independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
HTML via Playwright + system Chrome. PDFs via Playwright download (curl fallback) + pdftotext.
"""
import re
import subprocess
from datetime import datetime
from pathlib import Path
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

# CMF guidelines URL serves a PDF. It is listed with HTML jobs and handled when content-type is PDF.
HTML = [
    ("gc-ins", "https://travel.gc.ca/travelling/documents/travel-insurance"),
    ("gc-safe", "https://travel.gc.ca/travelling/safe-travel-planner/travel-insurance"),
    ("gc-faq", "https://travel.gc.ca/travelling/advisories/faq"),
    ("gc-adv", "https://travel.gc.ca/travelling/advisories"),
    ("gc-fact", "https://travel.gc.ca/travelling/publications/insurance-factsheet"),
    ("sv", "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html"),
    ("svreq", "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/eligibility.html"),
    ("svman", "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/visitors/super-visa.html"),
    ("svnote", "https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/change-health-insurance-requirement-makes-super-visa-more-accessible.html"),
    ("bag", "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/compensation-for-lost-damaged-and-delayed-baggage"),
    ("delay", "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation"),
    ("cb", "https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/influencer-marketing-and-competition-act"),
    ("cb2019", "https://www.canada.ca/en/competition-bureau/news/2019/12/influencer-marketing-businesses-and-influencers-must-be-transparent-when-advertising-on-social-media.html"),
    ("adsp", "https://adstandards.ca/resources/influencer-marketing/"),
    ("cbrev", "https://www.canada.ca/en/competition-bureau/news/2024/01/online-reviews-posted-by-employees-businesses-could-be-liable.html"),
    ("cbfake", "https://www.canada.ca/en/competition-bureau/news/2022/03/five-star-fake-out.html"),
    ("yt", "https://support.google.com/youtube/answer/72851?hl=en"),
    ("yto", "https://www.youtube.com/creators/earn/youtube-partner-program/"),
    ("cmf", "https://cmf-fmc.ca/program/digital-creators-pilot-program/"),
    ("cmfg", "https://cmf-fmc.ca/document/digital-creators-program-guidelines/"),
]

PDFS = [
    ("ads-pdf", "https://adstandards.ca/wp-content/uploads/Ad-Standards-Influencer-Marketing-Disclosure-Guidelines-2025-10-08.pdf"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def expand(pg):
    pg.evaluate(
        """() => {
        document.querySelectorAll('details').forEach(d => d.open = true);
        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
        });
        document.querySelectorAll('[aria-expanded="false"]').forEach(e => {
            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
        });
        document.querySelectorAll('.wb-toggle, .expand-all, a[href*="#"]').forEach(() => {});
    }"""
    )
    for sel in [
        "text=Show more",
        "text=Expand all",
        "text=Show all",
        "text=Read more",
        ".btn-details",
    ]:
        try:
            loc = pg.locator(sel)
            n = min(loc.count(), 20)
            for i in range(n):
                try:
                    loc.nth(i).click(timeout=800)
                except Exception:
                    pass
        except Exception:
            pass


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
        if dest.stat().st_size < 1000 or not body.startswith(b"%PDF"):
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
            if dest.exists() and dest.stat().st_size > 1000 and dest.read_bytes()[:4] == b"%PDF":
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
        # If this URL actually returned a PDF, download bytes and extract text.
        if "pdf" in ctype.lower() or url.lower().endswith(".pdf"):
            resp = ctx.request.get(url, timeout=90000)
            body = resp.body()
            dest = PAGES / f"{key}.pdf"
            dest.write_bytes(body)
            text = save_pdf_text(key, dest)
            final = resp.url
            status = resp.status
            fetched = now()
            (PAGES / f"{key}.url").write_text(
                "\n".join([url, final, str(status), f"started {started}", f"fetched {fetched}", "method playwright-request+pdftotext", f"bytes {len(body)}"])
                + "\n"
            )
            msg = f"{key} {status} chars {len(text)} {fetched}"
            print(msg, flush=True)
            log.append(msg)
            pg.close()
            return
        # Do not click nav toggles: on the CTA site that navigated away from the cited page.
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
        for k, u in HTML:
            fetch_html(ctx, k, u, log)
        for k, u in PDFS:
            fetch_pdf(ctx, k, u, log)
        b.close()
    (HERE / "fetch.log").write_text("\n".join(log) + "\n")


if __name__ == "__main__":
    main()
