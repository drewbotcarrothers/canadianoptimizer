#!/usr/bin/env python3
"""Second pass for pages the first Playwright fetch did not return as real text.

Uses system Chrome. Clicks through Légis Québec's article viewer. Saves PDFs
through the browser context after any challenge page. Does not invent text.
"""
import datetime as dt
from pathlib import Path

from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent / "pages"
OUT.mkdir(parents=True, exist_ok=True)
CHROME = "/usr/bin/google-chrome"


def stamp():
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat()


def save(key, url, final, status, text, err=""):
    (OUT / f"{key}.txt").write_text(text or "", encoding="utf-8")
    (OUT / f"{key}.url").write_text(
        "\n".join([url, final or url, str(status), stamp(), f"bytes={len(text or '')}", f"error={err}", ""]),
        encoding="utf-8",
    )
    low = (text or "").lower()
    flag = ""
    if len(text or "") < 500 or "just a moment" in low or "security verification" in low or "502" in (text or "")[:400]:
        flag = " SHORT_OR_CHALLENGE"
    print(f"{key} status={status} bytes={len(text or '')}{flag}", flush=True)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled", "--disable-dev-shm-usage"],
        )
        ctx = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 2400},
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
            accept_downloads=True,
        )
        page = ctx.new_page()

        # Civil Code article 2925: open the viewer and reveal the provision.
        url = "https://www.legisquebec.gouv.qc.ca/fr/version/lc/ccq-1991?code=se%3A2925&langCont=en"
        try:
            resp = page.goto(url, wait_until="domcontentloaded", timeout=70000)
            page.wait_for_timeout(4000)
            for label in (
                "Afficher le texte complet",
                "Afficher toutes les versions",
                "Show the full text",
            ):
                loc = page.get_by_text(label, exact=False)
                if loc.count():
                    try:
                        loc.first.click(timeout=4000)
                        page.wait_for_timeout(2500)
                    except Exception:
                        pass
            text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            save("quebec-ccq-2925", url, page.url, resp.status if resp else None, text)
        except Exception as e:
            save("quebec-ccq-2925", url, page.url, None, "", str(e)[:300])

        # English consolidated point, same article.
        url2 = "https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991#se:2925"
        try:
            resp = page.goto(url2, wait_until="domcontentloaded", timeout=70000)
            page.wait_for_timeout(8000)
            text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
            # keep a window around article 2925 if the whole code loaded
            idx = text.find("2925")
            snippet = text if idx < 0 else text[max(0, idx - 400) : idx + 1200]
            save("quebec-ccq-2925-en", url2, page.url, resp.status if resp else None, snippet if len(text) > 20000 else text)
            (OUT / "quebec-ccq-2925-en.fullchars").write_text(str(len(text)), encoding="utf-8")
        except Exception as e:
            save("quebec-ccq-2925-en", url2, "", None, "", str(e)[:300])

        html_jobs = [
            ("transunion-faq", "https://www.transunion.ca/consumer/support/faqs"),
            ("bc-collection-act", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/04002_09"),
            ("bc-limitation", "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/00_12013_01"),
            ("canlii-bc-lim", "https://www.canlii.org/en/bc/laws/stat/sbc-2012-c-13/latest/sbc-2012-c-13.html"),
            ("canlii-bc-act", "https://www.canlii.org/en/bc/laws/stat/sbc-2004-c-2/latest/sbc-2004-c-2.html"),
            ("new-brunswick-fcnb", "https://fcnb.ca/en/personal-finances/managing-credit/collection-agencies"),
        ]
        for key, u in html_jobs:
            try:
                resp = page.goto(u, wait_until="domcontentloaded", timeout=80000)
                page.wait_for_timeout(12000)
                text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                save(key, u, page.url, resp.status if resp else None, text)
            except Exception as e:
                save(key, u, "", None, "", str(e)[:300])

        pdfs = [
            (
                "alberta-tips",
                "https://open.alberta.ca/dataset/6ae58d1b-6d85-40f7-91e7-886b60329bb8/resource/ecc5bdb2-dcf3-41bb-8d31-52b35ca33af0/download/sa-bill-collection-and-debt-repayment-2022-10.pdf",
            ),
            (
                "yukon-act",
                "https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0040/2002-0040_1.pdf",
            ),
        ]
        for key, u in pdfs:
            dest = OUT / f"{key}.pdf"
            err = ""
            status = None
            try:
                resp = page.goto(u, wait_until="domcontentloaded", timeout=80000)
                page.wait_for_timeout(8000)
                status = resp.status if resp else None
                body = page.evaluate("() => document.body ? document.body.innerText : ''")
                # If a challenge cleared, retry the bytes through the same cookie jar.
                r2 = ctx.request.get(u, timeout=80000)
                data = r2.body()
                status = r2.status
                dest.write_bytes(data)
                (OUT / f"{key}.url").write_text(
                    "\n".join([u, u, str(status), stamp(), f"bytes={len(data)}", "error=", "via=playwright-request", ""]),
                    encoding="utf-8",
                )
                print(f"{key} pdf status={status} bytes={len(data)} head={data[:8]!r} page_text={body[:80]!r}", flush=True)
            except Exception as e:
                err = str(e)[:300]
                (OUT / f"{key}.url").write_text("\n".join([u, u, str(status), stamp(), "bytes=0", f"error={err}", ""]), encoding="utf-8")
                print(key, "PDF ERR", err, flush=True)

        browser.close()


if __name__ == "__main__":
    main()
