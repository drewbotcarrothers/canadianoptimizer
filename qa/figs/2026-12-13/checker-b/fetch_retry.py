#!/usr/bin/env python3
"""Second fetch for pages the first pass did not fully render on 2026-12-13.

Justice Laws and the AMF sit behind a browser check. LégisQuébec, CIPF and
Assuris hide the operative text behind a click. This script waits those out
and saves the rendered text plus a .url file.
"""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(key, url, final, status, started, text, extra=""):
    fetched = now()
    (PAGES / f"{key}.txt").write_text(text)
    lines = [url, final, str(status), f"started {started}", f"fetched {fetched}", "via fetch_retry.py"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text), fetched, flush=True)


def launch():
    p = sync_playwright().start()
    b = p.chromium.launch(
        executable_path="/usr/local/bin/google-chrome",
        args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
    )
    ctx = b.new_context(
        locale="en-CA",
        viewport={"width": 1400, "height": 2400},
        user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    ctx.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
    return p, b, ctx


def wait_body(pg, needle, seconds=25):
    for _ in range(seconds):
        pg.wait_for_timeout(1000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''") or ""
        if needle in text and "validating your web browser" not in text.lower() and "security verification" not in text.lower():
            return text
    return pg.evaluate("() => document.body ? document.body.innerText : ''") or ""


def main():
    p, b, ctx = launch()

    # Justice Laws: the 403 page says the browser is being validated.
    laws = [
        ("ita-148", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-148.html", "148 (1)"),
        ("ita-12-2", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-12.2.html", "12.2"),
        ("itr-306", "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-306.html", "306"),
    ]
    for key, url, needle in laws:
        pg = ctx.new_page()
        started = now()
        status = None
        try:
            r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
            status = r.status if r else None
            text = wait_body(pg, needle, 30)
            text = text.replace("\xa0", " ")
            save(key, url, pg.url, status, started, text, f"needle {needle}")
        except Exception as e:
            save(key, url, url, status, started, "", f"error {e}"[:400])
        pg.close()

    # AMF
    pg = ctx.new_page()
    started = now()
    url = "https://lautorite.qc.ca/en/general-public/investments/funds/segregated-funds"
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        text = wait_body(pg, "segregated", 35)
        text = text.replace("\xa0", " ")
        save("amf-seg-funds", url, pg.url, status, started, text)
    except Exception as e:
        save("amf-seg-funds", url, url, None, started, "", f"error {e}"[:400])
    pg.close()

    # Assuris how-am-i-protected: expand each benefit.
    pg = ctx.new_page()
    started = now()
    url = "https://assuris.ca/how-am-i-protected/"
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(3000)
        for label in ["Death Benefit", "Health Expense", "Monthly Income", "Cash Value", "Accumulated Value", "Segregated Fund Guarantee"]:
            try:
                loc = pg.get_by_text(label, exact=True)
                if loc.count():
                    loc.first.click(timeout=4000)
                    pg.wait_for_timeout(700)
            except Exception:
                pass
        text = (pg.evaluate("() => document.body ? document.body.innerText : ''") or "").replace("\xa0", " ")
        save("assuris-how-protected", url, pg.url, status, started, text, "clicked benefit rows")
    except Exception as e:
        save("assuris-how-protected", url, url, None, started, "", f"error {e}"[:400])
    pg.close()

    # LégisQuébec: open the current consolidation text.
    for key, url in [
        ("ccq-2449", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2449&langCont=en"),
        ("ccq-2457", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2457&langCont=en"),
        ("ccq-2458", "https://www.legisquebec.gouv.qc.ca/en/version/cs/CCQ-1991?code=se:2458&langCont=en"),
    ]:
        pg = ctx.new_page()
        started = now()
        try:
            r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
            status = r.status if r else None
            pg.wait_for_timeout(2500)
            # Prefer the English "Show" control; the French label is the fallback.
            clicked = False
            for sel in [
                "text=Show the full text at this date",
                "text=Afficher le texte complet à cette date",
                "text=Display the full text",
            ]:
                loc = pg.locator(sel)
                if loc.count():
                    loc.first.click(timeout=5000)
                    clicked = True
                    break
            pg.wait_for_timeout(2500)
            text = (pg.evaluate("() => document.body ? document.body.innerText : ''") or "").replace("\xa0", " ")
            save(key, url, pg.url, status, started, text, f"clicked {clicked}")
        except Exception as e:
            save(key, url, url, None, started, "", f"error {e}"[:400])
        pg.close()

    # CIPF FAQ: open every collapsed item.
    pg = ctx.new_page()
    started = now()
    url = "https://www.cipf.ca/faq"
    try:
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(2500)
        pg.evaluate("""() => {
            document.querySelectorAll('details').forEach(d => d.open = true);
            document.querySelectorAll('button, [role="button"], .accordion, .faq-question, h3, h4').forEach(e => {
                const t = (e.innerText || '').toLowerCase();
                if (t.includes('mutual fund') || t.includes('etf') || t.includes('what does cipf') || t.includes('coverage') || t.includes('québec') || t.includes('quebec')) {
                    try { e.click(); } catch (x) {}
                }
            });
        }""")
        pg.wait_for_timeout(2000)
        # Click the visible question links that match the post's claims.
        for q in [
            "Are ETFs",
            "Are mutual funds",
            "What does CIPF cover",
            "What is CIPF",
        ]:
            try:
                loc = pg.get_by_text(q, exact=False)
                if loc.count():
                    loc.first.click(timeout=3000)
                    pg.wait_for_timeout(500)
            except Exception:
                pass
        text = (pg.evaluate("() => document.body ? document.body.innerText : ''") or "").replace("\xa0", " ")
        save("cipf-faq", url, pg.url, status, started, text, "expanded faq items")
    except Exception as e:
        save("cipf-faq", url, url, None, started, "", f"error {e}"[:400])
    pg.close()

    b.close()
    p.stop()


if __name__ == "__main__":
    main()
