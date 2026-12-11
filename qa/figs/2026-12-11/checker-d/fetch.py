#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-11 independent check (part d).
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
HTML via Playwright + system Chrome. PDFs via curl + pdftotext.
"""
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")
CHROME = "/usr/local/bin/google-chrome"

HTML = [
    ("fcac-low-cost", "https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/low-cost-no-cost.html"),
    ("fcac-commitment", "https://www.canada.ca/en/financial-consumer-agency/services/industry/laws-regulations/low-cost-no-cost-accounts.html"),
    ("fcac-news", "https://www.canada.ca/en/financial-consumer-agency/news/2025/11/canadians-can-now-access-free-and-low-cost-bank-accounts-featuring-more-monthly-transactions.html"),
    ("fcac-fina-2026-04-13", "https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-april-13-2026.html"),
    ("fcac-opening", "https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html"),
    ("abbs-regs", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2003-184/FullText.html"),
    ("ba-627-18", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.18.html"),
    ("ba-627-19", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.19.html"),
    ("ba-627-21", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.21.html"),
    ("ba-627-22", "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.22.html"),
    ("fcpf-regs", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/FullText.html"),
    ("atf-regs", "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2012-24/FullText.html"),
    ("fcac-complain", "https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html"),
    ("fcac-complain-hub", "https://www.canada.ca/en/financial-consumer-agency/services/complaints.html"),
    ("fcac-cashing", "https://www.canada.ca/en/financial-consumer-agency/services/banking/cashing-cheques.html"),
    ("td-minimum", "https://www.td.com/ca/en/personal-banking/products/bank-accounts/chequing-accounts/minimum-chequing-account"),
    ("rbc-chequing", "https://www.rbcroyalbank.com/bank-accounts/chequing-accounts/index.html"),
]

PDFS = [
    ("rbc-pda-pdf", "https://www.rbcroyalbank.com/onlinebanking/servicech/pdf/PDA_Account_Disclosure_Booklet.pdf"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def html_to_text(html: str) -> str:
    html = re.sub(r"(?is)<script[^>]*>.*?</script>", " ", html)
    html = re.sub(r"(?is)<style[^>]*>.*?</style>", " ", html)
    html = re.sub(r"(?is)<[^>]+>", " ", html)
    html = html.replace("\xa0", " ")
    html = re.sub(r"[ \t]+", " ", html)
    html = re.sub(r"\n{3,}", "\n\n", html)
    return html.strip()


def fetch_html(only):
    jobs = [(k, u) for k, u in HTML if not only or k in only]
    if not jobs:
        return
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        for key, url in jobs:
            page = ctx.new_page()
            started = now()
            status = None
            final = url
            err = ""
            text = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                page.wait_for_timeout(4000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => { d.open = true; });
                          document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                          });
                        }"""
                    )
                    page.wait_for_timeout(1500)
                except Exception:
                    pass
                final = page.url
                text = page.evaluate("() => document.body ? document.body.innerText : ''") or ""
                text = text.replace("\xa0", " ")
                if len(text) < 400:
                    html = page.content()
                    text = html_to_text(html)
                (PAGES / f"{key}.txt").write_text(text)
            except Exception as e:
                err = str(e)[:500]
                print(key, "ERR", err, flush=True)
            fetched = now()
            lines = [url, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
            print(key, status, "chars", len(text), final[:90], fetched, flush=True)
            page.close()
        browser.close()


def fetch_pdfs(only):
    jobs = [(k, u) for k, u in PDFS if not only or k in only]
    for key, url in jobs:
        started = now()
        dest = PAGES / f"{key}.pdf"
        proc = subprocess.run(
            [
                "curl", "-fsSL", "-A",
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "-o", str(dest), "-w", "%{http_code}", url,
            ],
            capture_output=True,
            text=True,
            timeout=120,
        )
        status = (proc.stdout or "").strip() or "curl-fail"
        err = ""
        text = ""
        if proc.returncode != 0 or not dest.exists() or dest.stat().st_size < 1000:
            err = (proc.stderr or "")[:400] or f"exit {proc.returncode} size {dest.stat().st_size if dest.exists() else 0}"
        else:
            txt = subprocess.run(["pdftotext", "-layout", str(dest), "-"], capture_output=True, text=True)
            text = txt.stdout or ""
            (PAGES / f"{key}.txt").write_text(text)
            if txt.returncode != 0:
                err = (txt.stderr or "")[:300]
        fetched = now()
        lines = [url, url, status, f"started {started}", f"fetched {fetched}", "method curl+pdftotext"]
        if err:
            lines.append(f"error {err}")
        (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
        print(key, status, "chars", len(text), "bytes", dest.stat().st_size if dest.exists() else 0, fetched, flush=True)


def main():
    only = set(sys.argv[1:])
    fetch_pdfs(only)
    fetch_html(only)


if __name__ == "__main__":
    main()
