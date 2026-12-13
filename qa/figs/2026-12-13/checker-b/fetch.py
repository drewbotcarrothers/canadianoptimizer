#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-13 part-b independent check.

Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
HTML pages use a headless Chrome. PDFs use curl + pdftotext.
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

JOBS = [
    ("amf-seg-funds", "https://lautorite.qc.ca/en/general-public/investments/funds/segregated-funds"),
    ("assuris-seg-funds", "https://assuris.ca/how-am-i-protected/assuris-protection/investments-savings/individual/guarantees-on-segregated-funds/"),
    ("assuris-how-protected", "https://assuris.ca/how-am-i-protected/"),
    ("clhia-ivic", "https://www.clhia.ca/en-ca/Industry/material-for-advisors-and-mgas/ivic-suitability-ref-doc"),
    ("g2", "https://www.ccir-ccrra.org/Documents/View/2782"),
    ("on-reg-132-97", "https://www.ontario.ca/laws/regulation/970132"),
    ("on-insurance-act", "https://www.ontario.ca/laws/statute/90i08"),
    ("bc-insurance-act", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03"),
    ("ccq-2449", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2449&langCont=en"),
    ("ccq-2457", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2457&langCont=en"),
    ("ccq-2458", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2458&langCont=en"),
    ("cipf-faq", "https://www.cipf.ca/faq"),
    ("osc-ipf", "https://www.osc.ca/en/industry/market-regulation/investor-protection-funds"),
    ("cra-t4013", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4013/t3-trust-guide.html"),
    ("fcac-life", "https://www.canada.ca/en/financial-consumer-agency/services/insurance/life.html"),
    ("ita-148", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-148.html"),
    ("ita-12-2", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-12.2.html"),
    ("itr-306", "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-306.html"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def write_url(key, lines):
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")


def fetch_pdf(key, url):
    started = now()
    pdf = PAGES / f"{key}.pdf"
    cmd = [
        "curl", "-fsSL", "-A",
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "-o", str(pdf), "-w", "%{http_code} %{content_type} %{url_effective}",
        "--max-time", "90", url,
    ]
    try:
        out = subprocess.check_output(cmd, text=True, stderr=subprocess.STDOUT)
    except subprocess.CalledProcessError as e:
        fetched = now()
        write_url(key, [url, url, "err", f"started {started}", f"fetched {fetched}", f"error {(e.output or str(e))[:400]}"])
        print(key, "PDF ERR", (e.output or str(e))[:200], flush=True)
        return
    status = out.strip().split()[0] if out.strip() else "?"
    fetched = now()
    text = ""
    if pdf.exists() and pdf.stat().st_size > 1000 and pdf.read_bytes()[:4] == b"%PDF":
        txt = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"], text=True, errors="replace")
        text = txt
        (PAGES / f"{key}.txt").write_text(text)
    else:
        # not a pdf; keep bytes for inspection
        raw = pdf.read_bytes() if pdf.exists() else b""
        (PAGES / f"{key}.bin").write_bytes(raw[:200000])
        text = raw.decode("utf-8", "replace")
        (PAGES / f"{key}.txt").write_text(text[:500000])
    write_url(key, [url, url, status, f"started {started}", f"fetched {fetched}", f"bytes {pdf.stat().st_size if pdf.exists() else 0}", "via curl+pdftotext"])
    print(key, status, "pdf-chars", len(text), fetched, flush=True)


def looks_like_pdf_url(url):
    return url.lower().endswith(".pdf")


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    # Probe content types so PDFs skip the browser.
    html_jobs = []
    for k, u in jobs:
        if looks_like_pdf_url(u):
            fetch_pdf(k, u)
            continue
        html_jobs.append((k, u))

    if not html_jobs:
        return

    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/local/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        for k, u in html_jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ""
            text = ""
            ctype = ""
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                try:
                    ctype = r.headers.get("content-type", "") if r else ""
                except Exception:
                    ctype = ""
                pg.wait_for_timeout(4000)
                # Justice Laws and ontario.ca sometimes paint after a short settle.
                if status in (403, 503) or "Just a moment" in (pg.title() or ""):
                    pg.wait_for_timeout(8000)
                body = pg.evaluate("() => document.body ? document.body.innerText : ''") or ""
                if len(body.strip()) < 400:
                    pg.wait_for_timeout(6000)
                    body = pg.evaluate("() => document.body ? document.body.innerText : ''") or ""
                final = pg.url
                text = body.replace("\xa0", " ")
                # If the response is a PDF served inline, fall back to curl.
                if "pdf" in ctype.lower() or text.strip().startswith("%PDF"):
                    pg.close()
                    fetch_pdf(k, u)
                    continue
                (PAGES / f"{k}.txt").write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, "ERR", err, flush=True)
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}", f"content-type {ctype}"]
            if err:
                lines.append(f"error {err}")
            write_url(k, lines)
            print(k, status, "chars", len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
