#!/usr/bin/env python3
"""Second pass: expand collapsed help content the first fetch left closed.
YouTube FAQs, KDP Non-US Person tab, CRA barter example."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
TOR = ZoneInfo("America/Toronto")


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def save(key, requested, final, status, started, text, extra=""):
    (PAGES / f"{key}.txt").write_text(text)
    lines = [requested, final, str(status), f"started {started}", f"fetched {now()}", f"chars {len(text)}"]
    if extra:
        lines.append(extra)
    (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
    print(key, status, "chars", len(text), flush=True)


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )

        # YouTube FAQs
        started = now()
        url = "https://support.google.com/youtube/answer/10391362?hl=en"
        pg = ctx.new_page()
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(4000)
        # Click every visible FAQ-like control
        labels = pg.evaluate(
            """() => [...document.querySelectorAll('button, [role=button], h2, h3, a')].map(e => (e.innerText||'').trim()).filter(t => t && t.length < 160)"""
        )
        (PAGES / "yt-tax.controls.txt").write_text("\n".join(labels))
        print("yt controls", len(labels), flush=True)
        pg.evaluate(
            """() => {
              const want = ['withholding','income','refund','reporting','earn revenue','criteria','taxed both','AdSense'];
              const nodes = [...document.querySelectorAll('button, [role=button], summary, h2, h3')];
              for (const n of nodes) {
                const t = (n.innerText || '').toLowerCase();
                if (want.some(w => t.includes(w))) {
                  try { n.click(); } catch (e) {}
                }
              }
            }"""
        )
        pg.wait_for_timeout(2500)
        # second click pass in case answers are nested
        pg.evaluate(
            """() => {
              document.querySelectorAll('[aria-expanded="false"]').forEach(e => { try { e.click(); } catch (x) {} });
            }"""
        )
        pg.wait_for_timeout(2000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        save("yt-tax", url, pg.url, r.status if r else None, started, text, "expanded faqs")
        pg.close()

        # KDP Non-US tab
        started = now()
        url = "https://kdp.amazon.com/en_US/help/topic/G201274690"
        pg = ctx.new_page()
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(5000)
        clicked = pg.evaluate(
            """() => {
              const nodes = [...document.querySelectorAll('button, a, [role=tab], li, span, div')];
              let n = 0;
              for (const e of nodes) {
                const t = (e.innerText || '').trim();
                if (t === 'Non-US Person' || t === 'Non-US person') {
                  try { e.click(); n++; } catch (x) {}
                }
              }
              return n;
            }"""
        )
        print("kdp clicks", clicked, flush=True)
        pg.wait_for_timeout(4000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        # also dump textContent length in case the article is hidden
        tc = pg.evaluate("() => document.body ? document.body.textContent.length : 0")
        save("kdp-withhold", url, pg.url, r.status if r else None, started, text, f"clicks {clicked} textContentLen {tc}")
        pg.close()

        # GST barter example via textContent of main
        started = now()
        url = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-special-cases.html"
        pg = ctx.new_page()
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(4000)
        pg.evaluate(
            """() => {
              document.querySelectorAll('details').forEach(d => d.open = true);
              const nodes = [...document.querySelectorAll('button, summary, h3, h4, a')];
              for (const n of nodes) {
                const t = (n.innerText || '');
                if (/barter/i.test(t) || /example/i.test(t)) { try { n.click(); } catch (e) {} }
              }
            }"""
        )
        pg.wait_for_timeout(2000)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
        full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
        (PAGES / "cra-gst-barter.full.txt").write_text(full)
        save("cra-gst-barter", url, pg.url, r.status if r else None, started, text, f"fullchars {len(full)}")
        pg.close()
        b.close()


if __name__ == "__main__":
    main()
