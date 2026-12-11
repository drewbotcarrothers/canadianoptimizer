#!/usr/bin/env python3
"""Second fetch for pages that were blocked, collapsed, or empty on 2026-12-09."""
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(key, url, final, status, text, extra=""):
    fetched = now()
    (PAGES / f"{key}.txt").write_text(text)
    (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", text))
    lines = [url, final, str(status), f"started {fetched}", f"fetched {fetched}", "pass retry"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text), final[:100], flush=True)


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-http2"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        # Alberta accordions
        for key, url, clicks in [
            (
                "ab-seniors",
                "https://www.alberta.ca/coverage-for-seniors-program",
                ["Expand all", "Prescription drugs", "Diabetes supplies"],
            ),
            (
                "ab-nongroup",
                "https://www.alberta.ca/non-group-coverage",
                ["Expand all", "Prescription drugs", "Diabetes coverage", "Eligibility for premium assistance"],
            ),
        ]:
            pg = ctx.new_page()
            r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
            pg.wait_for_timeout(2500)
            for label in clicks:
                try:
                    loc = pg.get_by_text(label, exact=False).first
                    if loc.count() if False else True:
                        loc.click(timeout=4000)
                        pg.wait_for_timeout(800)
                except Exception as e:
                    print(key, "click-fail", label, str(e)[:80], flush=True)
            # also open every details element
            pg.evaluate(
                """() => {
                document.querySelectorAll('details').forEach(d => d.open = true);
                document.querySelectorAll('button, a, summary, [role=button]').forEach(e => {
                    const t = (e.innerText || '').trim();
                    if (/expand all|prescription|diabetes|premium assistance|eligibility for premium/i.test(t) && t.length < 80) {
                        try { e.click(); } catch (x) {}
                    }
                });
            }"""
            )
            pg.wait_for_timeout(2000)
            text = pg.evaluate("() => document.body.innerText").replace("\xa0", " ")
            save(key, url, pg.url, r.status if r else None, text, "expanded accordions")
            pg.close()

        # Yukon program tabs
        pg = ctx.new_page()
        url = "https://yukon.ca/en/health-and-wellness/care-services/learn-about-yukon-national-pharmacare-program"
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(2500)
        html = pg.content()
        (PAGES / "yt.html").write_text(html)
        chunks = []
        for label in [
            "Find out what’s covered",
            "Find out what's covered",
            "Get your prescription filled",
            "Medication and travel supply limits",
            "Check if you’re eligible",
            "Check if you're eligible",
        ]:
            try:
                pg.get_by_role("button", name=label).first.click(timeout=3000)
                pg.wait_for_timeout(700)
            except Exception:
                try:
                    pg.get_by_text(label, exact=True).first.click(timeout=3000)
                    pg.wait_for_timeout(700)
                except Exception as e:
                    print("yt click-fail", label, str(e)[:60], flush=True)
            chunks.append(pg.evaluate("() => document.body.innerText"))
        text = "\n\n----- TAB -----\n\n".join(chunks).replace("\xa0", " ")
        # date modified often sits in a time element
        meta = pg.evaluate(
            """() => {
            const t = document.querySelector('time');
            return (t ? t.outerHTML : '') + ' | ' + (document.body.innerHTML.match(/2026-10-19|October 19, 2026|Last updated[^<]{0,40}/i) || [''])[0];
        }"""
        )
        save("yt", url, pg.url, r.status if r else None, text + "\n\nMETA " + meta, "clicked section tabs")
        pg.close()

        # BC Fair PharmaCare, with one retry
        url = "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan"
        pg = ctx.new_page()
        status = None
        text = ""
        err = ""
        try:
            r = pg.goto(url, wait_until="load", timeout=90000)
            status = r.status if r else None
            pg.wait_for_timeout(4000)
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        except Exception as e:
            err = str(e)[:300]
            print("bc ERR", err, flush=True)
        save("bc-fair", url, pg.url, status, text, err)
        pg.close()

        # RAMQ overview: warm up on the payment page, then open the overview and wait out Cloudflare
        pg = ctx.new_page()
        pay = "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance/amount-pay-prescription-drugs"
        overview = "https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance"
        r1 = pg.goto(pay, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(3000)
        r = pg.goto(overview, wait_until="domcontentloaded", timeout=90000)
        for _ in range(8):
            body = pg.evaluate("() => document.body ? document.body.innerText : ''")
            if "security verification" not in body.lower() and len(body) > 1500:
                break
            pg.wait_for_timeout(3000)
        text = pg.evaluate("() => document.body.innerText").replace("\xa0", " ")
        save("qc", overview, pg.url, r.status if r else None, text, f"warmup payment status {r1.status if r1 else None}")
        pg.close()

        # Nunavut seniors page, then the policy PDF through the same browser
        pg = ctx.new_page()
        nu = "https://www.gov.nu.ca/en/health/extended-health-benefits-ehb-seniors-coverage"
        r = pg.goto(nu, wait_until="domcontentloaded", timeout=90000)
        for _ in range(8):
            body = pg.evaluate("() => document.body ? document.body.innerText : ''")
            if "security verification" not in body.lower() and len(body) > 800:
                break
            pg.wait_for_timeout(3000)
        text = pg.evaluate("() => document.body.innerText").replace("\xa0", " ")
        save("nu", nu, pg.url, r.status if r else None, text, "cloudflare wait")
        pdf_url = "https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-04/Extended_Health_Benefits_Policy_03__25.pdf"
        try:
            resp = ctx.request.get(pdf_url, timeout=90000)
            body = resp.body()
            (PAGES / "nu-policy.pdf").write_bytes(body)
            (PAGES / "nu-policy-http.txt").write_text(f"{resp.status} bytes {len(body)} ctype {resp.headers.get('content-type','')}\n")
            print("pdf", resp.status, len(body), resp.headers.get("content-type"), flush=True)
        except Exception as e:
            print("pdf ERR", str(e)[:200], flush=True)
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
