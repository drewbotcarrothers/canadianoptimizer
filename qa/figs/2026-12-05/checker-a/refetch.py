#!/usr/bin/env python3
"""Second-pass fetches: full textContent, dateModified, CMHC text version, rates page."""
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
    (PAGES / f"{key}.txt").write_text(text)
    lines = [url, final, str(status), f"fetched {now()}", f"chars {len(text)}"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, len(text), text.strip().splitlines()[0][:100] if text.strip() else "", flush=True)


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )

        # Line 12700: wait until definitions are in the DOM.
        pg = ctx.new_page()
        u = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains.html"
        r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
        try:
            pg.wait_for_function(
                "() => (document.body.innerText||'').includes('inclusion rate') || (document.body.textContent||'').includes('inclusion rate')",
                timeout=25000,
            )
        except Exception as e:
            print("l127 wait", e, flush=True)
        pg.wait_for_timeout(2000)
        meta = pg.evaluate(
            """() => {
                const m = document.querySelector('meta[property="dcterms.modified"], meta[name="dcterms.modified"], time[property="dateModified"]');
                const t = document.querySelector('time');
                return {
                  meta: m ? (m.getAttribute('content') || m.textContent) : '',
                  time: t ? t.getAttribute('datetime') || t.textContent : '',
                  dates: Array.from(document.querySelectorAll('time')).map(x => x.getAttribute('datetime') || x.textContent).slice(0, 8)
                };
            }"""
        )
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        (PAGES / "l127.full.txt").write_text(full)
        save("l127", u, pg.url, r.status if r else None, text if len(text) > len(full) else full, f"meta {meta}")
        pg.close()

        # Rates page: dismiss invitation popup if present.
        pg = ctx.new_page()
        u = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/canadian-income-tax-rates-individuals-current-previous-years.html"
        r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(3000)
        try:
            pg.evaluate(
                """() => {
                    const btns = Array.from(document.querySelectorAll('button, a'));
                    for (const b of btns) {
                      const t = (b.innerText || '').toLowerCase();
                      if (t.includes('no thanks') || t.includes('close') || t.includes('dismiss') || t === '×') {
                        try { b.click(); } catch (e) {}
                      }
                    }
                }"""
            )
        except Exception:
            pass
        try:
            pg.wait_for_function(
                "() => (document.body.innerText||'').toLowerCase().includes('federal tax') || (document.body.innerText||'').includes('14')",
                timeout=20000,
            )
        except Exception as e:
            print("rates wait", e, flush=True)
        pg.wait_for_timeout(2000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        save("rates", u, pg.url, r.status if r else None, text)
        pg.close()

        # CMHC rental income: accept cookies, open text version, save textContent.
        pg = ctx.new_page()
        u = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income"
        r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(2500)
        try:
            pg.get_by_role("button", name="Accept All").click(timeout=4000)
            pg.wait_for_timeout(1000)
        except Exception as e:
            print("cookie", e, flush=True)
        try:
            pg.get_by_text("Text Version", exact=False).first.click(timeout=5000)
            pg.wait_for_timeout(1500)
        except Exception as e:
            print("text version click", e, flush=True)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        (PAGES / "cmhc.full.txt").write_text(full)
        save("cmhc", u, pg.url, r.status if r else None, text if "100 percent" in text or "100%" in text else full)
        # search result links
        pg2 = ctx.new_page()
        u2 = "https://www.cmhc-schl.gc.ca/search#q=Canada%20Secondary%20Suite%20Loan%20Program"
        r2 = pg2.goto(u2, wait_until="domcontentloaded", timeout=90000)
        pg2.wait_for_timeout(4000)
        links = pg2.evaluate(
            """() => Array.from(document.querySelectorAll('a')).map(a => [a.innerText.trim().slice(0,140), a.href]).filter(x => x[1] && x[0]).slice(0, 40)"""
        )
        (PAGES / "cmhc-search-links.txt").write_text("\n".join(f"{t}\t{h}" for t, h in links))
        print("search links", len(links), flush=True)
        pg.close()
        pg2.close()
        b.close()


if __name__ == "__main__":
    main()
