#!/usr/bin/env python3
"""Second-pass fetches: CRA how-to click-through, NWT, Nunavut, Quebec links."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")

def now():
    return datetime.now(TOR).isoformat(timespec="seconds")

def save(key, url, final, status, text, started, err=""):
    (PAGES / f"{key}.txt").write_text(text or "")
    lines = [url, final or url, str(status), f"started {started}", f"fetched {now()}"]
    if err:
        lines.append(f"error {err}")
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text or ""), (text or "")[:80].replace("\n", " "), flush=True)

def main():
    chrome = "/usr/local/bin/google-chrome"
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=chrome,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            accept_downloads=True,
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )

        # CRA how: open personal tax account branch
        pg = ctx.new_page()
        started = now()
        url = "https://www.canada.ca/en/revenue-agency/services/tax/representative-authorization/how.html"
        err = ""
        text = ""
        status = None
        final = url
        try:
            r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
            status = r.status if r else None
            pg.wait_for_timeout(2500)
            # click the personal account choice if present
            for label in ["personal tax account", "Personal tax account"]:
                loc = pg.get_by_text(label, exact=False)
                if loc.count():
                    loc.first.click(timeout=5000)
                    pg.wait_for_timeout(2500)
                    break
            # expand details
            pg.evaluate("""() => {
                document.querySelectorAll('details').forEach(d => d.open = true);
            }""")
            pg.wait_for_timeout(1000)
            final = pg.url
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        except Exception as e:
            err = str(e)[:400]
        save("cra-how", url, final, status, text, started, err)
        pg.close()

        jobs = [
            ("nt-pd", "https://www.hss.gov.nt.ca/en/services/personal-directives"),
            ("nt-competency-page", "https://gnwt.ca/resources/test-competency-power-attorney"),
            ("nu-html", "https://www.nunavutlegislation.ca/en/consolidated-law/powers-attorney-act-consolidation"),
            ("qc-homolog", "https://www.quebec.ca/justice-et-etat-civil/protection-legale/mandat-de-protection/homologation"),
        ]
        for key, url in jobs:
            pg = ctx.new_page()
            started = now()
            err = ""
            text = ""
            status = None
            final = url
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(8000)
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            except Exception as e:
                err = str(e)[:400]
            save(key, url, final, status, text, started, err)
            pg.close()

        # NWT competency PDF via browser download / response
        pg = ctx.new_page()
        started = now()
        pdf_url = "https://www.justice.gov.nt.ca/en/files/power-of-attorney/Test%20for%20Competency%20for%20a%20Power%20of%20Attorney.pdf"
        try:
            r = pg.goto(pdf_url, wait_until="domcontentloaded", timeout=90000)
            status = r.status if r else None
            pg.wait_for_timeout(4000)
            final = pg.url
            body = r.body() if r else b""
            (PAGES / "nt-competency.pdf").write_bytes(body)
            text = f"bytes {len(body)} content-type-ish final {final}"
            save("nt-competency-pdf", pdf_url, final, status, text, started)
            print("pdf magic", body[:8], "len", len(body), flush=True)
        except Exception as e:
            save("nt-competency-pdf", pdf_url, pdf_url, None, "", started, str(e)[:400])
        pg.close()
        b.close()

if __name__ == "__main__":
    main()
