"""Fetch official pages for the 2026-12-13 checker-d pass.

Uses headless Chrome. Writes pages/<key>.txt (visible text), pages/<key>.full.txt
(textContent), and pages/<key>.url (requested URL, final URL, HTTP status, fetch time).
"""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)

JOBS = [
    ("t4036", "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html"),
    ("t776", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t776.html"),
    ("folio-s1f3c2", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c2-principal-residence.html"),
    ("folio-cca", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plans-folio-4-capital-cost-allowance/income-tax-folio-s3-f4-c1-general-discussion-capital-cost-allowance.html"),
    ("gst-travel", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-specific-situations/gst-hst-information-travel-convention-industry.html"),
    ("gst-register", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html"),
    ("cra-str-tip", "https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2025/changes-rules-eligible-deductions-short-term-rental-income.html"),
    ("platform", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms.html"),
    ("platform-who", "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms/who-is-affected.html"),
    ("ita-67-7", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.7.html"),
]

# Optional extra keys from argv: key=url
for arg in sys.argv[1:]:
    k, u = arg.split("=", 1)
    JOBS.append((k, u))


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
        )
        context = browser.new_context(
            locale="en-CA",
            viewport={"width": 1400, "height": 3000},
            user_agent=(
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
        )
        for key, url in JOBS:
            page = context.new_page()
            status = None
            final = url
            err = ""
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=90000)
                status = resp.status if resp else None
                # Justice Laws serves a browser-check interstitial. Wait for real text.
                if key.startswith("ita"):
                    try:
                        page.wait_for_function(
                            "() => document.body && document.body.innerText.length > 1500",
                            timeout=25000,
                        )
                    except Exception:
                        page.wait_for_timeout(12000)
                else:
                    page.wait_for_timeout(6000)
                try:
                    page.evaluate(
                        """() => {
                          document.querySelectorAll('details').forEach(d => { d.open = true; });
                          document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                          });
                        }"""
                    )
                    page.wait_for_timeout(2000)
                except Exception:
                    pass
                final = page.url
                text = page.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                full = page.evaluate("() => document.body ? document.body.textContent : ''").replace("\xa0", " ")
            except Exception as exc:
                text = ""
                full = ""
                err = str(exc)[:300]
            fetched = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            (PAGES / f"{key}.txt").write_text(text)
            (PAGES / f"{key}.full.txt").write_text(re.sub(r"\s+", " ", full))
            (PAGES / f"{key}.url").write_text(
                f"{url}\n{final}\n{status}\n{fetched}\n{err}\n"
            )
            print(f"{key} status={status} bytes={len(text)} final={final[:110]} {err}")
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
