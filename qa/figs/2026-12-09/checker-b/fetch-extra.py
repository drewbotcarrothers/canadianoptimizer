#!/usr/bin/env python3
"""Second fetch: Yukon tabs, Nunavut Cloudflare, PEI health-card page, NL MCP page.
PDFs via curl. Date stamp America/Toronto 2026-12-09.
"""
import subprocess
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
    print(key, status, "chars", len(text or ""), flush=True)


def pdf(key, url):
    started = now()
    dest = PAGES / f"{key}.pdf"
    proc = subprocess.run(
        ["curl", "-fsSL", "-A", "Mozilla/5.0", "-o", str(dest), "-w", "%{http_code}", "--max-time", "90", url],
        capture_output=True, text=True, timeout=120,
    )
    status = (proc.stdout or "").strip()
    text = ""
    err = (proc.stderr or "")[:300] if proc.returncode else ""
    if proc.returncode == 0:
        t = subprocess.run(["pdftotext", "-layout", str(dest), "-"], capture_output=True, text=True)
        text = t.stdout or ""
        if t.returncode:
            err = (t.stderr or "")[:300]
    save(key, url, url, status, text, started, err)


def main():
    pdf("nl-regs", "https://www.gov.nl.ca/hcs/files/mcp-regs-3.pdf")
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = b.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        # Yukon tabs
        started = now()
        pg = ctx.new_page()
        url = "https://yukon.ca/en/health-and-wellness/care-services/apply-health-care-card"
        r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(3000)
        chunks = []
        for label in ["About the card", "Eligibility", "Apply", "Waiting period", "Appeal process"]:
            try:
                pg.get_by_role("tab", name=label).click(timeout=8000)
                pg.wait_for_timeout(1200)
            except Exception as e:
                chunks.append(f"\n## TAB FAIL {label}: {e}\n")
                continue
            body = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            chunks.append(f"\n\n===== TAB {label} =====\n" + body)
        save("yt-apply", url, pg.url, r.status if r else None, "\n".join(chunks), started)
        pg.close()

        # Nunavut: wait out Cloudflare
        for key, url in [
            ("nu-about", "https://www.gov.nu.ca/en/health/about-nunavut-health-care-plan"),
            ("nu-travel", "https://www.gov.nu.ca/en/health/travelling-outside-canada"),
        ]:
            started = now()
            pg = ctx.new_page()
            err = ""
            status = None
            text = ""
            final = url
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                for _ in range(8):
                    pg.wait_for_timeout(4000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                    if "security verification" not in text.lower() and "just a moment" not in text.lower() and len(text) > 800:
                        break
                final = pg.url
            except Exception as e:
                err = str(e)[:300]
            save(key, url, final, status, text, started, err)
            pg.close()

        for key, url in [
            ("pei-cards", "https://www.princeedwardisland.ca/en/topic/health-cards"),
            ("pei-card", "https://www.princeedwardisland.ca/en/information/health-pei/pei-health-card"),
            ("nl-mcp", "https://www.gov.nl.ca/hcs/mcp/"),
        ]:
            started = now()
            pg = ctx.new_page()
            err = ""
            text = ""
            status = None
            final = url
            try:
                r = pg.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(5000)
                try:
                    pg.evaluate("""() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }""")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                final = pg.url
            except Exception as e:
                err = str(e)[:300]
            save(key, url, final, status, text, started, err)
            pg.close()
        b.close()


if __name__ == "__main__":
    main()
