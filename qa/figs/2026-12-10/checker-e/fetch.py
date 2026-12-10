#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-10 part-e independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
PDFs: curl + pdftotext. HTML: Playwright against system Chrome.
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
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

HTML = [
    ("fcac-order", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/order-credit-report.html"),
    ("fcac-basics", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/credit-report-score-basics.html"),
    ("fcac-stay", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/information-credit-report.html"),
    ("fcac-errors", "https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/check-errors.html"),
    ("eq-how", "https://www.equifax.ca/personal/education/credit-report/articles/-/learn/how-to-get-a-free-credit-report/"),
    ("eq-what", "https://www.equifax.ca/personal/education/credit-report/articles/-/learn/what-information-is-in-a-credit-report/"),
    ("eq-hard", "https://www.equifax.ca/personal/education/credit-report/articles/-/learn/understanding-hard-inquiries-on-credit-report/"),
    ("eq-dispute", "https://www.equifax.ca/personal/dispute-credit-report/"),
    ("tu-disclosure", "https://www.transunion.ca/product/consumer-disclosure"),
    ("tu-disputes", "https://www.transunion.ca/consumer/credit-disputes"),
    ("on-credit", "https://www.ontario.ca/page/credit-reports"),
    ("on-complaint", "https://www.ontario.ca/page/filing-consumer-complaint"),
    ("on-act", "https://www.ontario.ca/laws/statute/90c33"),
    ("ab-consumers", "https://www.alberta.ca/financial-institutions-information-consumers"),
    ("ns-rights", "https://www.novascotia.ca/credit-reports-your-rights"),
    ("amf-credit", "https://lautorite.qc.ca/en/general-public/personal-finances/credit-report"),
    ("qc-act", "https://www.legisquebec.gouv.qc.ca/fr/document/lc/A-8.2?langCont=en"),
    ("bc-credit", "https://www.consumerprotectionbc.ca/consumer-help/credit-reporting/"),
    ("sk-fcaa", "https://fcaa.gov.sk.ca/regulated-businesses-persons/businesses/credit-reporting-agencies/general-information"),
    ("mb-pia", "https://manitoba.ca/cp/cpo/acts/pia.html"),
    ("nb-fcnb", "https://fcnb.ca/en/credit-reporting-agencies"),
    ("nl-act", "https://www.assembly.nl.ca/legislation/sr/statutes/c31-1.htm"),
    ("nt-leg", "https://www.maca.gov.nt.ca/en/services/consumer-affairs/consumer-affairs-legislation"),
    ("nu-act", "https://www.canlii.org/en/nu/laws/stat/csnu-c-c-160/latest/csnu-c-c-160.html"),
    ("cafc-report", "https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm"),
    ("cafc-home", "https://antifraudcentre-centreantifraude.ca/index-eng.htm"),
]

PDFS = [
    ("pei-act", "https://www.princeedwardisland.ca/sites/default/files/legislation/C-20-Consumer%20Reporting%20Act.pdf"),
    ("yt-act", "https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0040/2002-0040_2.pdf"),
    ("nt-guide", "https://www.maca.gov.nt.ca/sites/maca/files/resources/consumer_affairs_guide_1.pdf"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def fetch_pdf(name, url):
    started = now()
    pdf = PAGES / f"{name}.pdf"
    proc = subprocess.run(
        ["curl", "-sL", "--http1.1", "-A", UA, "--max-time", "60", "-o", str(pdf), "-w", "%{http_code} %{url_effective}", url],
        capture_output=True,
        text=True,
    )
    meta_line = (proc.stdout or "").strip()
    parts = meta_line.split(" ", 1)
    status = parts[0] if parts else "000"
    final = parts[1] if len(parts) > 1 else url
    text = ""
    err = ""
    if pdf.exists() and pdf.stat().st_size > 100 and status.startswith("2"):
        r = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True)
        text = r.stdout or ""
        if r.returncode != 0:
            err = (r.stderr or "")[:300]
    else:
        err = f"pdf bytes {pdf.stat().st_size if pdf.exists() else 0}"
    fetched = now()
    (PAGES / f"{name}.txt").write_text(text, encoding="utf-8")
    lines = [url, final, status, f"started {started}", f"fetched {fetched}", "method curl+pdftotext"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{name}.url").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(name, status, "chars", len(text), fetched, flush=True)


def fetch_html(ctx, name, url):
    pg = ctx.new_page()
    started = now()
    status = None
    final = url
    err = ""
    text = ""
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(3500)
        try:
            pg.evaluate(
                """() => {
                    document.querySelectorAll('details').forEach(d => d.open = true);
                    document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                        if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                    });
                }"""
            )
            pg.wait_for_timeout(1200)
        except Exception:
            pass
        final = pg.url
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        if len(text) < 400:
            pg.wait_for_timeout(4000)
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
    except Exception as e:
        err = str(e)[:400]
        print(name, "ERR", err, flush=True)
    fetched = now()
    (PAGES / f"{name}.txt").write_text(text, encoding="utf-8")
    lines = [url, final, str(status), f"started {started}", f"fetched {fetched}", "method playwright-chrome"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{name}.url").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(name, status, final[:90], "chars", len(text), fetched, flush=True)
    pg.close()


def main():
    only = set(sys.argv[1:])
    for name, url in PDFS:
        if only and name not in only:
            continue
        fetch_pdf(name, url)
    jobs = [(n, u) for n, u in HTML if not only or n in only]
    if not jobs:
        return
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=UA,
        )
        for name, url in jobs:
            fetch_html(ctx, name, url)
        b.close()


if __name__ == "__main__":
    main()
