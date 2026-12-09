#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-09 part-b independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
PDFs are fetched with curl and converted with pdftotext. HTML uses headless Chrome.
"""
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo("America/Toronto")

HTML = [
    ("on-apply", "https://www.ontario.ca/page/apply-ohip-and-get-health-card"),
    ("on-out", "https://www.ontario.ca/page/ohip-coverage-while-outside-canada"),
    ("bc-wait", "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/how-to-enrol/coverage-wait-period"),
    ("bc-elig", "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/are-you-eligible"),
    ("bc-out", "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/medical-benefits/medical-benefits-outside-of-british-columbia"),
    ("ab-move", "https://www.alberta.ca/ahcip-moving-to-alberta"),
    ("ab-elig", "https://www.alberta.ca/ahcip-eligibility"),
    ("ab-abs", "https://www.alberta.ca/ahcip-absence-from-alberta"),
    ("ab-out", "https://www.alberta.ca/ahcip-coverage-outside-canada"),
    ("sk-card", "https://www.ehealthsask.ca/residents/health-cards/Pages/Apply-for-a-Health-Card.aspx"),
    ("sk-out", "https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/health-coverage-outside-of-saskatchewan-and-canada"),
    ("mb-move", "https://www.gov.mb.ca/health/mhsip/movingtomanitoba.html"),
    ("mb-leave", "https://www.gov.mb.ca/health/mhsip/leavingtemporarily.html"),
    ("mb-out", "https://www.gov.mb.ca/health/mhsip/out-of-province-coverage.html"),
    ("qc-elig", "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/know-eligibility-conditions"),
    ("qc-out", "https://www.ramq.gouv.qc.ca/en/citizens/absence-quebec/know-which-services-are-covered-outside-quebec"),
    ("nb-apply", "https://www2.gnb.ca/content/gnb/en/departments/health/DrugPlans/content/medicare/ApplyingforaCard.html"),
    ("nb-84-20", "https://laws.gnb.ca/en/document/cr/84-20"),
    ("nb-84-167", "https://laws.gnb.ca/en/document/cr/84-167"),
    ("ns-move", "https://www.novascotia.ca/healthcare-coverage-if-you-move-nova-scotia-health-card"),
    ("ns-abs", "https://www.novascotia.ca/temporary-absence-nova-scotia-health-card"),
    ("ns-out", "https://www.novascotia.ca/healthcare-coverage-outside-canada-health-card"),
    ("nl-faq", "https://www.gov.nl.ca/hcs/faq/mcp/"),
    ("yt-apply", "https://yukon.ca/en/health-and-wellness/care-services/apply-health-care-card"),
    ("nt-general", "https://www.hss.gov.nt.ca/en/services/nwt-health-care-plan/general-information-residents"),
    ("nt-absence", "https://www.hss.gov.nt.ca/en/services/applying-temporary-absence-nwt"),
    ("nu-about", "https://www.gov.nu.ca/en/health/about-nunavut-health-care-plan"),
    ("nu-travel", "https://www.gov.nu.ca/en/health/travelling-outside-canada"),
    ("cha", "https://laws-lois.justice.gc.ca/eng/acts/c-6/FullText.html"),
    ("travel-gc", "https://travel.gc.ca/travelling/documents/travel-insurance"),
    ("cra-residency", "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/determining-your-residency-status.html"),
]

PDFS = [
    ("pei-reg", "https://www.princeedwardisland.ca/sites/default/files/legislation/h08g-hospital_and_diagnostic_services_insurance_act_regulations.pdf"),
    ("pei-seniors", "https://www.princeedwardisland.ca/sites/default/files/c822/PEI%20Seniors%20Guide%20ENG.pdf"),
]


def now():
    return datetime.now(TOR).isoformat(timespec="seconds")


def fetch_pdfs():
    for key, url in PDFS:
        started = now()
        pdf = PAGES / f"{key}.pdf"
        status = "none"
        err = ""
        try:
            proc = subprocess.run(
                [
                    "curl", "-fsSL", "-A",
                    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                    "-o", str(pdf), "-w", "%{http_code}", "--max-time", "90", url,
                ],
                capture_output=True, text=True, timeout=120,
            )
            status = (proc.stdout or "").strip() or "curl-fail"
            if proc.returncode != 0:
                err = (proc.stderr or "")[:400]
            else:
                text = subprocess.run(
                    ["pdftotext", "-layout", str(pdf), "-"],
                    capture_output=True, text=True, timeout=60,
                )
                (PAGES / f"{key}.txt").write_text(text.stdout or "")
                if text.returncode != 0:
                    err = (text.stderr or "")[:400]
        except Exception as e:
            err = str(e)[:400]
        fetched = now()
        lines = [url, url, status, f"started {started}", f"fetched {fetched}", "method curl+pdftotext"]
        if err:
            lines.append(f"error {err}")
        (PAGES / f"{key}.url").write_text("\n".join(lines) + "\n")
        n = (PAGES / f"{key}.txt").stat().st_size if (PAGES / f"{key}.txt").exists() else 0
        print(key, status, "bytes", n, fetched, err[:80] if err else "", flush=True)


def fetch_html(only):
    jobs = [(k, u) for k, u in HTML if not only or k in only]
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
        for k, u in jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ""
            text = ""
            try:
                r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(4500)
                try:
                    pg.evaluate(
                        """() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }"""
                    )
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace("\xa0", " ")
                (PAGES / f"{k}.txt").write_text(text)
            except Exception as e:
                err = str(e)[:400]
                print(k, "ERR", err, flush=True)
            fetched = now()
            lines = [u, final, str(status), f"started {started}", f"fetched {fetched}"]
            if err:
                lines.append(f"error {err}")
            (PAGES / f"{k}.url").write_text("\n".join(lines) + "\n")
            print(k, status, "chars", len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()


def main():
    only = set(sys.argv[1:])
    if not only or any(k in only for k, _ in PDFS):
        fetch_pdfs()
    fetch_html(only)


if __name__ == "__main__":
    main()
