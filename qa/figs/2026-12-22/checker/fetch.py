#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-22 independent check.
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

HTML = [
    ("fcac-disch", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html"),
    ("fcac-sell", "https://www.canada.ca/en/financial-consumer-agency/services/selling-home.html"),
    ("fcac-break", "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html"),
    ("gsam-fsbo", "https://www.getsmarteraboutmoney.ca/invest/investment-products/real-estate/selling-your-home-without-an-agent/"),
    ("reco-b74", "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-4-facts-a-seller-has-a-legal-obligation-to-disclose/"),
    ("reco-check", "https://www.reco.on.ca/consumers/information-for-sellers/sellers-checklist/"),
    ("reco-comp", "https://www.reco.on.ca/consumers/information-for-sellers/dealing-with-competing-offers/"),
    ("reco-b42", "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-4-2-managing-a-delayed-offer-presentation-process/"),
    ("reco-b73", "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-3-material-facts/"),
    ("reco-b75", "https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-7-5-stigmas/"),
    ("reco-pis", "https://www.reco.on.ca/consumers/information-for-sellers/property-information-statements/"),
    ("reco-insp", "https://www.reco.on.ca/consumers/information-for-buyers/home-inspections/"),
    ("td-bridge", "https://www.td.com/ca/en/personal-banking/products/mortgages/financing-between-homes"),
    ("rbc-bridge", "https://www.rbcroyalbank.com/mortgages/bridge-financing.html"),
    ("t4037", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html"),
    ("folio", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html"),
    ("cra-calc", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/calculating-reporting-your-capital-gains-losses.html"),
    ("boc", "https://www.bankofcanada.ca/rates/exchange/"),
    ("bocbg", "https://www.bankofcanada.ca/rates/exchange/background-information-on-foreign-exchange-rates/"),
    ("sec-adr", "https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-american-depositary-receipts"),
    ("sec-intl", "https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing"),
    ("sec-intl2", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/international-investing"),
    ("ciro", "https://www.ciro.ca/newsroom/publications/securities-trading-marketplaces-us-and-canadian-currencies-0"),
]

PDFS = []


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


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
        # CIRO and similar sites may sit on a Cloudflare challenge before the article appears.
        for _ in range(12):
            probe = pg.evaluate("() => document.body ? document.body.innerText : ''")
            if "Performing security verification" not in probe and "Enable JavaScript and cookies" not in probe:
                break
            pg.wait_for_timeout(4000)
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
