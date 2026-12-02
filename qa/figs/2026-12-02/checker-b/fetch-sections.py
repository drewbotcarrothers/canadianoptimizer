#!/usr/bin/env python3
"""Open the CRA registration-page sections that sit behind in-page tabs."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
URL = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html"
LABELS = [
    "Charities and public institutions",
    "Public service bodies",
    "Non-residents",
    "Taxi operator or commercial ride-sharing driver",
]

def now():
    return datetime.now(ZoneInfo("America/Toronto")).isoformat(timespec="seconds")

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = b.new_context(locale="en-CA", viewport={"width": 1400, "height": 2400})
        pg = ctx.new_page()
        r = pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(3000)
        # dump candidate controls
        info = pg.evaluate("""() => {
            const out = [];
            document.querySelectorAll('a, button, summary, h2, h3').forEach(e => {
                const t = (e.innerText || '').trim().slice(0, 120);
                if (!t) return;
                if (/charit|public service|non-resident|taxi|ride/i.test(t)) {
                    out.push({tag: e.tagName, href: e.getAttribute('href') || '', text: t});
                }
            });
            return out;
        }""")
        (PAGES / "gst-reg-controls.json").write_text(__import__("json").dumps(info, indent=2))
        print("controls", len(info), r.status if r else None)
        chunks = []
        for label in LABELS:
            clicked = pg.evaluate("""(label) => {
                const nodes = [...document.querySelectorAll('a, button, summary, h2, h3, [role=tab]')];
                const el = nodes.find(e => (e.innerText || '').trim().startsWith(label));
                if (!el) return 'missing';
                el.click();
                return el.tagName + ' ' + (el.getAttribute('href') || '');
            }""", label)
            pg.wait_for_timeout(1500)
            text = pg.evaluate("() => document.body.innerText").replace("\xa0", " ")
            safe = label.lower().split()[0]
            (PAGES / f"gst-reg-{safe}.txt").write_text(text)
            print(label, clicked, "chars", len(text))
            chunks.append(f"\n\n===== {label} ({clicked}) =====\n\n")
            # keep a slice around the heading
            idx = text.find(label)
            if idx >= 0:
                chunks.append(text[idx:idx+8000])
            else:
                chunks.append("(heading not in innerText)\n")
        fetched = now()
        (PAGES / "gst-reg-sections.txt").write_text("".join(chunks))
        (PAGES / "gst-reg-sections.url").write_text(f"{URL}\n{pg.url}\n{r.status if r else None}\nfetched {fetched}\n")
        b.close()

if __name__ == "__main__":
    main()
