#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-12 part-c independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
Uses headless Chrome. curl is recorded for status only and is not the page body.
"""
import re
import subprocess
import sys
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
CHROME = "/usr/bin/google-chrome-stable"
TOR = ZoneInfo("America/Toronto")

JOBS = [
    ("cpp-death", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-death-benefit.html"),
    ("cpp-child", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-childrens-benefit.html"),
    ("cpp-pay", "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html"),
    ("cra-11400", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html"),
    ("cra-death-tax", "https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/report-income/death-benefits.html"),
    ("cra-t4ap", "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4a-information-payers/t4a-slip/t4ap-statement-canada-pension-plan-benefits.html"),
    ("rq-death-en", "https://www.retraitequebec.gouv.qc.ca/en/citizens/retirement-planning/retirement/retiring-couple/death-benefit"),
    ("rq-figures-en", "https://www.retraitequebec.gouv.qc.ca/en/programs/quebec-pension-plan/quebec-pension-plan-figures"),
    ("rq-amounts-en", "https://www.retraitequebec.gouv.qc.ca/en/2026-benefits-amounts-key-data"),
    ("rq-death-fr", "https://www.retraitequebec.gouv.qc.ca/fr/citoyens/deces/rentes-et-prestations-conjoints-enfants-et-heritiers/prestation-deces"),
    ("rq-enfant-fr", "https://www.retraitequebec.gouv.qc.ca/fr/citoyens/invalidite/prestations-invalidite-regime-rentes-quebec/rente-enfant-cotisant-invalide"),
    ("rq-child-en", "https://www.retraitequebec.gouv.qc.ca/en/citizens/disability/disability-benefits-quebec-pension-plan/pension-disabled-contributor-child"),
    ("jl-s44", "https://laws-lois.justice.gc.ca/eng/acts/C-8/section-44.html"),
    ("jl-full", "https://laws-lois.justice.gc.ca/eng/acts/C-8/FullText.html"),
]


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
        self.skip_tags = {"script", "style", "noscript", "svg"}

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip += 1
        if tag in {"p", "div", "li", "h1", "h2", "h3", "h4", "tr", "br", "section"}:
            self.parts.append("\n")
        if tag in {"td", "th"}:
            self.parts.append(" | ")

    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip:
            self.skip -= 1
        if tag in {"p", "li", "h1", "h2", "h3", "tr", "section"}:
            self.parts.append("\n")

    def handle_data(self, data):
        if self.skip:
            return
        text = data.strip()
        if text:
            self.parts.append(text + " ")


def html_to_text(html: str) -> str:
    p = TextExtractor()
    p.feed(html)
    text = "".join(p.parts)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def http_status(url: str) -> str:
    try:
        r = subprocess.run(
            [
                "curl", "-sI", "-L", "--max-redirs", "5", "--max-time", "25",
                "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "-o", "/dev/null", "-w", "%{http_code} %{url_effective}",
                url,
            ],
            capture_output=True, text=True, timeout=35,
        )
        return (r.stdout or r.stderr or "000").strip()
    except Exception as e:
        return f"ERR {e}"


def fetch(name: str, url: str, budget_ms: int = 25000):
    started = now()
    cmd = [
        CHROME, "--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
        f"--virtual-time-budget={budget_ms}", "--timeout=70000", "--dump-dom", url,
    ]
    print(f"FETCH {name} {url}", flush=True)
    r = subprocess.run(cmd, capture_output=True, timeout=90)
    html = r.stdout.decode("utf-8", errors="replace")
    text = html_to_text(html)
    status = http_status(url)
    fetched = now()
    meta = (
        f"{url}\n"
        f"{url}\n"
        f"{status}\n"
        f"started {started}\n"
        f"fetched {fetched}\n"
        f"tool google-chrome-stable headless dump-dom\n"
        f"html_bytes {len(html)}\n"
        f"text_chars {len(text)}\n"
    )
    (PAGES / f"{name}.html").write_text(html, encoding="utf-8")
    (PAGES / f"{name}.txt").write_text(text, encoding="utf-8")
    (PAGES / f"{name}.url").write_text(meta, encoding="utf-8")
    title = ""
    m = re.search(r"<title[^>]*>(.*?)</title>", html, re.I | re.S)
    if m:
        title = re.sub(r"\s+", " ", m.group(1)).strip()[:120]
    print(f"  status={status} html={len(html)} text={len(text)} title={title}", flush=True)
    if len(text) < 800:
        print("  SHORT", text[:300].replace("\n", " | "), flush=True)


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    for name, url in jobs:
        budget = 45000 if name.startswith("jl-") else 25000
        try:
            fetch(name, url, budget)
        except Exception as e:
            print(f"FAIL {name}: {e}", flush=True)
            (PAGES / f"{name}.url").write_text(
                f"{url}\n\nERR\nfetched {now()}\nerror {e}\n", encoding="utf-8"
            )


if __name__ == "__main__":
    main()
