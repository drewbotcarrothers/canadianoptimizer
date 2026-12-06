#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-06 part-d independent check.

Headless Chrome (system google-chrome) for HTML, including canada.ca pages that
return an empty body to curl. PDFs go through curl + pdftotext.
Writes pages/<key>.txt and pages/<key>.url (URL, final URL, HTTP status, fetch time).
"""
import subprocess
import sys
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
CHROME = "/opt/google/chrome/chrome"
TOR = ZoneInfo("America/Toronto")

JOBS = [
    ("irs-nr", "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states"),
    ("irs-i706na", "https://www.irs.gov/instructions/i706na"),
    ("irs-i706", "https://www.irs.gov/instructions/i706"),
    ("irs-whats", "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax"),
    ("treaty", "https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html"),
    ("ita-s70", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-70.html"),
    ("cra-40500", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html"),
    ("cra-t2209", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2209.html"),
    ("cra-t2036", "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2036.html"),
    ("cra-folio", "https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/folio-2-foreign-tax-credits-deductions/income-tax-folio-s5-f2-c1-foreign-tax-credit.html"),
    ("ita-s20", "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html"),
    ("cra-25600", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25600-additional-deductions.html"),
    ("cra-11500", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11500-other-pensions-superannuation.html"),
    ("cra-23200", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23200-other-deductions.html"),
    ("cra-rrsp", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html"),
    ("cra-tfsa", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html"),
    ("boc", "https://www.bankofcanada.ca/rates/exchange/"),
]


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.skip = 0
        self.skip_tags = {"script", "style", "noscript", "svg"}

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip += 1
        if tag in {"p", "div", "li", "tr", "h1", "h2", "h3", "h4", "br", "section"}:
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip:
            self.skip -= 1
        if tag in {"p", "div", "li", "tr", "h1", "h2", "h3", "h4", "section"}:
            self.parts.append("\n")

    def handle_data(self, data):
        if self.skip:
            return
        self.parts.append(data)


def now():
    return datetime.now(TOR).strftime("%Y-%m-%dT%H:%M:%S%z")


def curl_meta(url):
    r = subprocess.run(
        [
            "curl", "-sI", "-L", "--max-time", "45",
            "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "-o", "/dev/null",
            "-w", "%{http_code}\t%{url_effective}\t%{content_type}",
            url,
        ],
        capture_output=True, text=True,
    )
    line = (r.stdout or "").strip().splitlines()[-1] if r.stdout else ""
    parts = line.split("\t")
    status = parts[0] if parts else ""
    final = parts[1] if len(parts) > 1 else url
    ctype = parts[2] if len(parts) > 2 else ""
    return status, final, ctype, r.stderr[-200:]


def chrome_dom(url, key):
    profile = f"/tmp/chrome-d-{key}"
    subprocess.run(["rm", "-rf", profile], check=False)
    r = subprocess.run(
        [
            CHROME, "--headless=new", "--no-sandbox", "--disable-gpu",
            "--disable-dev-shm-usage", f"--user-data-dir={profile}",
            "--virtual-time-budget=12000", "--timeout=40000", "--dump-dom", url,
        ],
        capture_output=True, text=True, timeout=50,
    )
    return r.stdout or "", (r.stderr or "")[-300:]


def html_to_text(html):
    p = TextExtractor()
    p.feed(html)
    lines = []
    for raw in "".join(p.parts).splitlines():
        s = " ".join(raw.split())
        if s:
            lines.append(s)
    # collapse repeated nav-ish blanks already gone
    return "\n".join(lines)


UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"


def curl_get(url):
    r = subprocess.run(
        [
            "curl", "-sL", "--max-time", "70", "-A", UA,
            "-w", "\n__CURL_STATUS__%{http_code}\t%{url_effective}\t%{content_type}",
            url,
        ],
        capture_output=True, text=True,
    )
    raw = r.stdout or ""
    if "__CURL_STATUS__" in raw:
        page, meta = raw.rsplit("__CURL_STATUS__", 1)
        bits = meta.strip().split("\t")
        status = bits[0] if bits else ""
        final = bits[1] if len(bits) > 1 else url
        ctype = bits[2] if len(bits) > 2 else ""
    else:
        page, status, final, ctype = raw, "", url, ""
    return status, final, ctype, page


def fetch_one(key, url):
    started = now()
    host = url.split("/")[2]
    use_curl = host.endswith("irs.gov") or host.endswith("laws-lois.justice.gc.ca")
    if use_curl:
        status, final, ctype, html = curl_get(url)
        if "pdf" in (ctype or "").lower() or (final or "").lower().endswith(".pdf"):
            pdf = PAGES / f"{key}.pdf"
            pdf.write_bytes(html.encode("utf-8", errors="replace") if isinstance(html, str) else html)
            txt = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True)
            text = txt.stdout or ""
            note = "pdf via curl+pdftotext"
        else:
            text = html_to_text(html)
            note = "curl GET (full HTML body)"
            (PAGES / f"{key}.html").write_text(html, encoding="utf-8", errors="replace")
    else:
        html, herr = chrome_dom(url, key)
        text = html_to_text(html)
        final = url
        mcanon = None
        if 'rel="canonical"' in html:
            import re
            m = re.search(r'rel="canonical" href="([^"]+)"', html)
            if m:
                final = m.group(1)
        dead = len(text) < 800 or "Page not found" in text[:2500] or "403 Forbidden" in text[:800]
        status = "200" if not dead else "ERR"
        note = f"headless chrome {CHROME}; curl is not used for this host. rendered_chars={len(text)}. {herr[:80]}"
        (PAGES / f"{key}.html").write_text(html, encoding="utf-8", errors="replace")
    (PAGES / f"{key}.txt").write_text(text, encoding="utf-8")
    (PAGES / f"{key}.url").write_text(
        f"{url}\n{final}\n{status}\n{started}\n{note}\n",
        encoding="utf-8",
    )
    print(f"{key}\t{status}\t{len(text)}\t{final[:90]}\t{note}", flush=True)


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    # sequential: several headless Chromes at once exhaust this VM
    for k, u in jobs:
        try:
            fetch_one(k, u)
        except Exception as e:
            print(f"{k}\tERR\t{e}", flush=True)


if __name__ == "__main__":
    main()
