#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-14 part-d independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
"""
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
    ('fcac-choose', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html'),
    ('fcac-preapproval', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html'),
    ('fcac-break', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html'),
    ('ontario-reg-188-08', 'https://www.ontario.ca/laws/regulation/080188'),
    ('bc-mortgage-services-act', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/22027'),
    ('bc-mortgage-brokers-act-repealed', 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96313_01'),
    ('bcfsa-mortgage-brokers', 'https://www.bcfsa.ca/public-resources/mortgage-brokers'),
    ('mbrcc-working-with-broker', 'https://www.mbrcc.ca/WorkingwithaMortgageBroker'),
    ('cibc-port-replace', 'https://www.cibc.com/en/personal-banking/mortgages/resource-centre/port-replace-mortgage.html'),
    ('rbc-porting', 'https://www.rbcroyalbank.com/mortgages/product-advice/porting-a-mortgage.html'),
    ('td-break-mortgage', 'https://www.td.com/ca/en/personal-banking/products/mortgages/what-happens-break-mortgage-penalty'),
    ('cmhc-portability', 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/portability'),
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
                pg.wait_for_timeout(5000)
                try:
                    pg.evaluate("""() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav,footer')) { try { e.click(); } catch (x) {} }
                        });
                    }""")
                except Exception:
                    pass
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(2000)
                    pg.evaluate("() => window.scrollTo(0, 0)")
                except Exception:
                    pass
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                if len(text) < 800:
                    pg.wait_for_timeout(8000)
                    text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                final = pg.url
                fetched = now()
            except Exception as e:
                err = str(e)[:500]
                fetched = now()
                print(k, 'ERR', err, flush=True)
            (PAGES / f'{k}.txt').write_text(text)
            lines = [u, final, str(status), f'started {started}', f'fetched {fetched}']
            if err:
                lines.append(f'error {err}')
            (PAGES / f'{k}.url').write_text('\n'.join(lines) + '\n')
            print(k, status, 'chars', len(text), final[:90], fetched, flush=True)
            pg.close()
        b.close()

if __name__ == '__main__':
    main()
