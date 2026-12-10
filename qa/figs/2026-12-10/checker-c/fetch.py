#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-10 checker-c pass.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
HTML via headless Chrome (Playwright). PDFs via curl + pdftotext.
"""
import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

HTML = [
    ("irs-treaty-tables", "https://www.irs.gov/individuals/international-taxpayers/tax-treaty-tables"),
    ("fin-treaty", "https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"),
    ("yt-tax", "https://support.google.com/youtube/answer/10391362?hl=en"),
    ("kdp-withhold", "https://kdp.amazon.com/en_US/help/topic/G201274690"),
    ("cra-ftc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html"),
    ("cra-sin", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-address-information/social-insurance-number.html"),
    ("cra-influencer", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/social-media-influencers.html"),
    ("cra-influencer-tip", "https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2022/are-you-a-social-media-influencer-heres-what-you-need-to-know.html"),
    ("cra-it490", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it490/archived-barter-transactions.html"),
    ("cra-gst-barter", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-special-cases.html"),
    ("cra-records", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records.html"),
]

PDFS = [
    ("irs-fw8ben-pdf", "https://www.irs.gov/pub/irs-pdf/fw8ben.pdf"),
    ("irs-iw8ben-pdf", "https://www.irs.gov/pub/irs-pdf/iw8ben.pdf"),
    ("irs-treaty-table-1", "https://www.irs.gov/pub/irs-lbi/tax-treaty-table-1.pdf"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def write_url(key, requested, final, status, started, fetched, extra=""):
    lines = [requested, final, str(status), f"started {started}", f"fetched {fetched}"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")


def fetch_html():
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
        for key, url in HTML:
            pg = ctx.new_page()
            started = now()
            status = None
            final = url
            err = ""
            text = ""
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(6000)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                if len(text.strip()) < 400:
                    # canada.ca sometimes paints late
                    pg.wait_for_timeout(5000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                (PAGES / f"{key}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(key, "ERR", err, flush=True)
            write_url(key, url, final, status, started, fetched, f"error {err}" if err else f"chars {len(text)}")
            print(key, status, "chars", len(text), fetched, flush=True)
            pg.close()
        b.close()


def fetch_pdfs():
    for key, url in PDFS:
        started = now()
        pdf = PAGES / f"{key}.pdf"
        proc = subprocess.run(
            ["curl", "-fsSL", "-A", "Mozilla/5.0", "-o", str(pdf), "-w", "%{http_code}", url],
            capture_output=True,
            text=True,
            timeout=120,
        )
        status = proc.stdout.strip() or "000"
        fetched = now()
        err = ""
        if proc.returncode != 0 or not pdf.exists() or pdf.stat().st_size < 1000:
            err = (proc.stderr or "")[:300]
            write_url(key, url, url, status, started, fetched, f"error {err} size {pdf.stat().st_size if pdf.exists() else 0}")
            print(key, "PDF FAIL", status, err, flush=True)
            continue
        txt = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True)
        (PAGES / f"{key}.txt").write_text(txt.stdout)
        write_url(key, url, url, status, started, fetched, f"bytes {pdf.stat().st_size} chars {len(txt.stdout)}")
        print(key, status, "bytes", pdf.stat().st_size, "chars", len(txt.stdout), fetched, flush=True)


if __name__ == "__main__":
    fetch_pdfs()
    fetch_html()
