#!/usr/bin/env python3
"""Download CRA binaries via an in-page fetch from a loaded canada.ca document.

Direct curl and Playwright's APIRequestContext time out on /content/dam/.
A fetch() started from a canada.ca page returns the file. Writes the bytes
and a .url sidecar (URL, final URL, HTTP status, fetch time UTC).
"""
import base64
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
CHROME = "/usr/local/bin/google-chrome"
BOOT = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"

FILES = {
    "td1txt": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.txt",
    "t8csv": "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jul/other-rates-amounts-26e.csv",
    "cccsv": "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/cc-fd-01-26e.csv",
    "t27csv": "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/thrrtsmnts-01-27e.csv",
    "td1fd": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.pdf",
    "td1ab": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ab/td1ab-26e.pdf",
    "td1bc": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1bc/td1bc-26e.pdf",
    "td1mb": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1mb/td1mb-26e.pdf",
    "td1nb": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nb/td1nb-26e.pdf",
    "td1nl": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nl/td1nl-26e.pdf",
    "td1ns": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ns/td1ns-26e.pdf",
    "td1nt": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nt/td1nt-26e.pdf",
    "td1nu": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nu/td1nu-26e.pdf",
    "td1on": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1on/td1on-26e.pdf",
    "td1pe": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1pe/td1pe-26e.pdf",
    "td1sk": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1sk/td1sk-26e.pdf",
    "td1yt": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1yt/td1yt-26e.pdf",
    "t2203p2": "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2203/pdf-2025/t2203-e2-fill-25e.pdf",
    "t27html": "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan/t4127-jan-payroll-deductions-formulas.html",
    "t8html": "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html",
    "ccnl": "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jul/cc-nl-07-26e.csv",
}

EXT = {
    "td1txt": "td1.txt",
    "t8csv": "t8.csv",
    "cccsv": "cc.csv",
    "t27csv": "t27.csv",
    "td1fd": "td1fd.pdf",
    "td1ab": "td1ab.pdf",
    "td1bc": "td1bc.pdf",
    "td1mb": "td1mb.pdf",
    "td1nb": "td1nb.pdf",
    "td1nl": "td1nl.pdf",
    "td1ns": "td1ns.pdf",
    "td1nt": "td1nt.pdf",
    "td1nu": "td1nu.pdf",
    "td1on": "td1on.pdf",
    "td1pe": "td1pe.pdf",
    "td1sk": "td1sk.pdf",
    "td1yt": "td1yt.pdf",
    "t2203p2": "t2203p2.pdf",
    "t27html": "t27guide.html",
    "t8html": "t8guide.html",
    "ccnl": "ccnl.csv",
}


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        )
        page = ctx.new_page()
        page.goto(BOOT, wait_until="domcontentloaded", timeout=90000)
        page.wait_for_timeout(1500)
        # Confirm the January 2027 edition page actually links the CSV the post cites.
        page.goto(
            "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan.html",
            wait_until="domcontentloaded",
            timeout=90000,
        )
        page.wait_for_timeout(2000)
        hrefs = page.evaluate(
            """() => [...document.querySelectorAll('a')].map(a => a.href).filter(h => /csv|t4127-jan/i.test(h))"""
        )
        (PAGES / "t27-hrefs.txt").write_text("\n".join(hrefs), encoding="utf-8")
        print("t27 hrefs", len(hrefs), flush=True)
        for key, url in FILES.items():
            result = page.evaluate(
                """async (url) => {
                  const ctrl = new AbortController();
                  const timer = setTimeout(() => ctrl.abort(), 45000);
                  try {
                    const r = await fetch(url, {signal: ctrl.signal, credentials: 'omit'});
                    const buf = await r.arrayBuffer();
                    const bytes = new Uint8Array(buf);
                    let bin = '';
                    const chunk = 0x8000;
                    for (let i = 0; i < bytes.length; i += chunk) {
                      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
                    }
                    return {status: r.status, b64: btoa(bin), type: r.headers.get('content-type') || ''};
                  } catch (e) {
                    return {err: String(e)};
                  } finally { clearTimeout(timer); }
                }""",
                url,
            )
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            name = EXT[key]
            if result.get("err") or "b64" not in result:
                (PAGES / f"{key}.url").write_text(f"{url}\n{url}\nERR\n{fetched}\n{result.get('err','')}\n", encoding="utf-8")
                print(key, "ERR", result.get("err"), flush=True)
                continue
            data = base64.b64decode(result["b64"])
            (PAGES / name).write_bytes(data)
            (PAGES / f"{key}.url").write_text(
                f"{url}\n{url}\n{result['status']}\n{fetched}\n{result.get('type','')}\n",
                encoding="utf-8",
            )
            print(key, result["status"], len(data), result.get("type"), flush=True)
        browser.close()


if __name__ == "__main__":
    main()
