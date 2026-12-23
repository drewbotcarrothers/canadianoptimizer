#!/usr/bin/env python3
"""Retry blocked or collapsed pages for the 2026-12-23 independent check."""
import re
import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save_text(key, text, url, final, status, started, method, extra=""):
    text = (text or "").replace("\xa0", " ")
    (PAGES / f"{key}.txt").write_text(text)
    (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", text))
    lines = [url, final, str(status), f"started {started}", f"fetched {now()}", f"method {method}"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(f"{key} {status} chars {len(text)} {now()}", flush=True)


def wait_challenge(pg, seconds=60):
    for _ in range(seconds // 3):
        probe = pg.evaluate("() => document.body ? document.body.innerText : ''")
        blocked = any(
            s in probe
            for s in (
                "Performing security verification",
                "Enable JavaScript and cookies",
                "Just a moment",
                "You are not authorized",
            )
        )
        if not blocked and len(probe.strip()) > 200:
            return probe
        pg.wait_for_timeout(3000)
    return pg.evaluate("() => document.body ? document.body.innerText : ''")


def expand(pg):
    try:
        pg.evaluate(
            """() => {
              document.querySelectorAll('details').forEach(d => d.open = true);
              document.querySelectorAll('[aria-expanded="false"]').forEach(el => { try { el.click(); } catch (e) {} });
              document.querySelectorAll('button, a, summary, h2, h3, .accordion, [data-toggle]').forEach(el => {
                const t = (el.innerText || '').toLowerCase();
                if (['discount', 'young', 'expand', 'optometry', 'not covered', 'medical services'].some(k => t.includes(k))) {
                  try { el.click(); } catch (e) {}
                }
              });
            }"""
        )
        pg.wait_for_timeout(1500)
    except Exception:
        pass


def fetch_html(ctx, key, url, clicks=None):
    pg = ctx.new_page()
    started = now()
    status = None
    final = url
    text = ""
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=120000)
        status = r.status if r else None
        pg.wait_for_timeout(5000)
        wait_challenge(pg, 75)
        if clicks:
            for label in clicks:
                try:
                    loc = pg.get_by_text(label, exact=False).first
                    loc.click(timeout=5000)
                    pg.wait_for_timeout(1200)
                except Exception as e:
                    print(f"  click fail {label}: {e}", flush=True)
        expand(pg)
        try:
            pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
            pg.wait_for_timeout(1500)
        except Exception:
            pass
        final = pg.url
        text = pg.evaluate("() => document.body ? document.body.innerText : ''")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''")
        save_text(key, text, url, final, status, started, "playwright-retry", f"textContent chars {len(full or '')}")
        (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", (full or "").replace("\xa0", " ")))
    except Exception as e:
        save_text(key, text, url, final, status, started, "playwright-retry", f"error {e}"[:400])
    pg.close()


def fetch_pdf_via_page(ctx, key, url):
    pg = ctx.new_page()
    started = now()
    status = None
    final = url
    dest = PAGES / f"{key}.pdf"
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=120000)
        status = r.status if r else None
        pg.wait_for_timeout(8000)
        wait_challenge(pg, 75)
        # After challenge, download via context request sharing cookies
        resp = ctx.request.get(url, timeout=90000)
        status = resp.status
        final = resp.url
        body = resp.body()
        dest.write_bytes(body)
        if body.startswith(b"%PDF"):
            txt = subprocess.run(["pdftotext", "-layout", str(dest), "-"], capture_output=True, text=True)
            save_text(key, txt.stdout, url, final, status, started, "playwright-cookie+pdftotext", f"bytes {len(body)}")
        else:
            # maybe the page itself rendered PDF text
            text = pg.evaluate("() => document.body ? document.body.innerText : ''")
            save_text(key, text or body.decode("utf-8", "replace")[:2000], url, final, status, started, "playwright-retry-pdf", f"bytes {len(body)}")
    except Exception as e:
        save_text(key, "", url, final, status, started, "playwright-retry-pdf", f"error {e}"[:400])
    pg.close()


def main():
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
        fetch_html(
            ctx,
            "03-fsrao-save-expanded",
            "https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/how-save-auto-insurance",
            clicks=["Discounts", "Tips for young drivers", "Know what coverage you need"],
        )
        fetch_html(
            ctx,
            "21-fsrao-oap1-forms-retry",
            "https://www.fsrao.ca/industry/auto-insurance/forms-auto-insurance/automobile-insurance-policy-oap-1-forms",
        )
        fetch_html(
            ctx,
            "21b-fsrao-consumer-forms",
            "https://www.fsrao.ca/consumers/auto-insurance/forms",
        )
        fetch_pdf_via_page(ctx, "20-fsrao-opcf43-form-retry", "https://www.fsrao.ca/media/14976/download")
        fetch_pdf_via_page(ctx, "28-fsrao-cert-retry", "https://www.fsrao.ca/media/14991/download")
        fetch_html(ctx, "50-ramq-covered-retry", "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/obtain-information-covered-services")
        fetch_html(ctx, "54-sunlife-retry", "https://www.sunlife.ca/en/choices/leaving-group-benefits/")
        fetch_html(ctx, "54b-sunlife-health-coverage-choice", "https://www.sunlife.ca/en/health/health-coverage-choice/")
        fetch_html(ctx, "52-ahcip-expanded", "https://www.alberta.ca/ahcip-what-is-covered", clicks=["Expand all", "Optometry (vision)", "Medical services not covered"])
        fetch_html(ctx, "24b-alberta-sef-list", "https://www.alberta.ca/automobile-insurance-forms")
        b.close()


if __name__ == "__main__":
    main()
