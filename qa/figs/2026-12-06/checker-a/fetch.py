#!/usr/bin/env python3
"""Fetch source pages for the 2026-12-06 part-a re-check.

Canada.ca and other JS-heavy hosts go through headless Chrome (Playwright).
Static hosts are fetched with curl. Each page is saved as pages/<key>.txt
plus pages/<key>.url (URL, final URL, HTTP status, fetch time).
"""
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
CHROME = "/usr/local/bin/google-chrome"
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

# key, url, method (curl|pw)
JOBS = [
    ("clc-s166", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-166.html", "curl"),
    ("clc-s167", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-167.html", "curl"),
    ("clc-s168", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-168.html", "curl"),
    ("clc-s183", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-183.html", "curl"),
    ("clc-s184", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-184.html", "curl"),
    ("clc-s18401", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-184.01.html", "curl"),
    ("clc-s185", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-185.html", "curl"),
    ("clc-s186", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-186.html", "curl"),
    ("clc-s187", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-187.html", "curl"),
    ("clc-s188", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-188.html", "curl"),
    ("clc-s230", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-230.html", "curl"),
    ("clc-s231", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-231.html", "curl"),
    ("clc-s232", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-232.html", "curl"),
    ("clc-s235", "https://laws-lois.justice.gc.ca/eng/acts/L-2/section-235.html", "curl"),
    ("clsr-full", "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._986/FullText.html", "curl"),
    ("labour", "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html", "pw"),
    ("on-vacation", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/vacation", "pw"),
    ("on-termination", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment", "pw"),
    ("on-severance", "https://www.ontario.ca/document/your-guide-employment-standards-act-0/severance-pay", "pw"),
    ("bc-vacation", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/vacation", "pw"),
    ("bc-quit", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/termination/quit-fired", "pw"),
    ("bc-s63", "https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/forms-resources/igm/esa-part-8-section-63", "pw"),
    ("ab-vacation", "https://www.alberta.ca/vacation-pay", "curl"),
    ("ab-termination", "https://www.alberta.ca/employment-standards-termination-and-lay-off", "curl"),
    ("mb-vacation", "https://www.gov.mb.ca/labour/standards/doc,vacations,factsheet.html", "curl"),
    ("sk-vacation", "https://www.saskatchewan.ca/business/employment-standards/vacations-and-vacation-pay", "curl"),
    ("ns-vacation", "https://novascotia.ca/lae/employmentrights/vacation.asp", "curl"),
    ("cra-vacation", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/special-payments/vacation-pay-public-holidays.html", "pw"),
    ("cra-t4", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/completing-filing-information-returns/t4-information-employers/t4-slip.html", "pw"),
    ("ei-earnings", "https://www.canada.ca/en/services/benefits/ei/various-types-earnings.html", "pw"),
    # Pages the drafter left out. Loaded only to see whether an official rate is now readable.
    ("pei-vacation", "https://www.princeedwardisland.ca/en/information/workforce-and-advanced-learning/annual-vacation", "curl"),
    ("qc-vacation", "https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/annual-vacation", "pw"),
    ("nb-es", "https://www2.gnb.ca/content/gnb/en/departments/post-secondary_education_training_and_labour/People/content/EmploymentStandards.html", "curl"),
    ("nl-vacation", "https://www.gov.nl.ca/ecc/labour/nonunion/vacation/", "curl"),
    ("yt-es", "https://yukon.ca/en/employment/find-out-about-employment-standards", "curl"),
    ("nwt-es", "https://www.ece.gov.nt.ca/en/services/employment-standards", "curl"),
    ("nu-es", "https://www.gov.nu.ca/en/employment/employment-standards", "curl"),
]


def now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def write_url(key, requested, final, status, nbytes, method):
    (PAGES / f"{key}.url").write_text(
        "\n".join(
            [
                f"URL: {requested}",
                f"Final-URL: {final}",
                f"HTTP status: {status}",
                f"Fetched: {now()}",
                f"Bytes: {nbytes}",
                f"Method: {method}",
                "",
            ]
        )
    )


def html_to_text(html: str) -> str:
    # Strip scripts/styles, then tags. Good enough for statute and guide text.
    import re

    html = re.sub(r"(?is)<script[^>]*>.*?</script>", " ", html)
    html = re.sub(r"(?is)<style[^>]*>.*?</style>", " ", html)
    html = re.sub(r"(?is)<br\s*/?>", "\n", html)
    html = re.sub(r"(?is)</(p|div|li|tr|h1|h2|h3|h4|section)>", "\n", html)
    html = re.sub(r"(?is)<[^>]+>", " ", html)
    html = (
        html.replace("&nbsp;", " ")
        .replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&#160;", " ")
        .replace("&quot;", '"')
    )
    html = re.sub(r"[ \t]+", " ", html)
    html = re.sub(r"\n{3,}", "\n\n", html)
    return html.strip()


def fetch_curl(key, url):
    dest = PAGES / f"{key}.html"
    proc = subprocess.run(
        [
            "curl",
            "-sS",
            "-L",
            "--max-time",
            "60",
            "-A",
            UA,
            "-o",
            str(dest),
            "-w",
            "%{http_code} %{url_effective}",
            url,
        ],
        capture_output=True,
        text=True,
    )
    meta = (proc.stdout or "").strip().split(" ", 1)
    status = meta[0] if meta else "ERR"
    final = meta[1] if len(meta) > 1 else url
    raw = dest.read_bytes() if dest.exists() else b""
    text = html_to_text(raw.decode("utf-8", "replace")) if raw else ""
    (PAGES / f"{key}.txt").write_text(text)
    write_url(key, url, final, status, len(text), "curl")
    print(f"curl {key} {status} bytes={len(text)} final={final[:90]}", flush=True)
    if proc.returncode != 0:
        print(f"  curl-err {key} {(proc.stderr or '')[:200]}", flush=True)
    return status, len(text)


def fetch_pw(browser, key, url):
    page = browser.new_page()
    status = None
    final = url
    try:
        resp = page.goto(url, wait_until="domcontentloaded", timeout=70000)
        page.wait_for_timeout(6000)
        try:
            page.evaluate(
                """() => {
                  document.querySelectorAll('details').forEach(d => d.open = true);
                }"""
            )
            page.wait_for_timeout(800)
        except Exception:
            pass
        status = resp.status if resp else None
        final = page.url
        text = page.evaluate("() => document.body ? document.body.innerText : ''")
        text = (text or "").replace("\xa0", " ")
        (PAGES / f"{key}.txt").write_text(text)
        write_url(key, url, final, status, len(text), "playwright")
        print(f"pw {key} {status} bytes={len(text)} final={final[:90]}", flush=True)
    except Exception as e:
        (PAGES / f"{key}.txt").write_text("")
        write_url(key, url, final, f"ERR {e}"[:180], 0, "playwright")
        print(f"pw {key} ERR {str(e)[:180]}", flush=True)
    finally:
        page.close()


def main():
    only = set(sys.argv[1:])
    curl_jobs = [(k, u) for k, u, m in JOBS if m == "curl" and (not only or k in only)]
    pw_jobs = [(k, u) for k, u, m in JOBS if m == "pw" and (not only or k in only)]
    for k, u in curl_jobs:
        st, n = fetch_curl(k, u)
        if n < 400:
            pw_jobs.append((k, u))
    if pw_jobs:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=CHROME,
                args=["--no-sandbox", "--disable-blink-features=AutomationControlled"],
            )
            context = browser.new_context(
                locale="en-CA",
                viewport={"width": 1400, "height": 2400},
                user_agent=UA,
            )
            # rebind so new_page uses the context
            for k, u in pw_jobs:
                fetch_pw(context, k, u)
            context.close()
            browser.close()


if __name__ == "__main__":
    main()
