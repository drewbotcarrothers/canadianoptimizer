#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-09 part-d independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
"""
import re
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo('America/Toronto')

JOBS = [
    ('prep', 'https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/overland-flood-insurance.html'),
    ('dfaa', 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/index-en.aspx'),
    ('s2', 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/2025/schdls/schdl-2-en.aspx'),
    ('s1', 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/2025/schdls/schdl-1-en.aspx'),
    ('qp', 'https://search.open.canada.ca/qpnotes/record/ps-sp,PS-2026-QP-003'),
    ('plan', 'https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dprtmntl-pln-2026-27/index-en.aspx'),
    ('nas', 'https://www.canada.ca/en/services/environment/weather/climatechange/climate-plan/national-adaptation-strategy/2026-nas-report.html'),
    ('bg', 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/ntnl-rsk-prfl/bckgrndr-flds-en.aspx'),
    ('on', 'https://www.ontario.ca/page/apply-disaster-recovery-assistance'),
    ('on2', 'https://www.ontario.ca/document/guidelines-apply-disaster-recovery-assistance-ontarians-drao/2-general-applicant-information'),
    ('bc', 'https://www2.gov.bc.ca/gov/content/safety/emergency-management/preparedbc/evacuation-recovery/disaster-financial-assistance'),
    ('bcp', 'https://www2.gov.bc.ca/gov/content/safety/emergency-management/preparedbc/make-your-plan/insurance'),
    ('amf', 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger'),
    ('fsra', 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance'),
    ('act', 'https://www.ontario.ca/laws/statute/98c19'),
    ('cao', 'https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/insurance/'),
    ('spa', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_09'),
    ('reg', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12_43_2000'),
    ('bcc', 'https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-corporation-insurance'),
    ('bco', 'https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-owner-and-tenant-insurance'),
]


def now():
    return datetime.now(TOR).isoformat(timespec='seconds')


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path='/usr/bin/google-chrome',
            args=['--no-sandbox', '--disable-blink-features=AutomationControlled', '--disable-dev-shm-usage'],
        )
        ctx = b.new_context(
            locale='en-CA',
            viewport={'width': 1400, 'height': 2400},
            user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        )
        for k, u in jobs:
            pg = ctx.new_page()
            started = now()
            status = None
            final = u
            err = ''
            text = ''
            try:
                r = pg.goto(u, wait_until='domcontentloaded', timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(4000)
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
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(1200)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                if len(text.strip()) < 400:
                    pg.wait_for_timeout(5000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                    final = pg.url
                (PAGES / f'{k}.txt').write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, 'ERR', err, flush=True)
            lines = [u, final, str(status), f'started {started}', f'fetched {fetched}']
            if err:
                lines.append(f'error {err}')
            (PAGES / f'{k}.url').write_text('\n'.join(lines) + '\n')
            print(k, status, 'chars', len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()


if __name__ == '__main__':
    main()
