#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-02 part D independent check.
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
    ('cdb', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html'),
    ('cdb-table', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/cdb-table-july-2026.html'),
    ('t4114', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html'),
    ('t2201', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html'),
    ('otb-on', 'https://www.ontario.ca/page/ontario-trillium-benefit'),
    ('cra-on', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario.html'),
    ('otb-qa', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-trillium-benefit-questions-answers.html'),
    ('oeptc-qa', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-questions-answers.html'),
    ('oeptc-2026', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets.html'),
    ('oeptc-single', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-individuals-no-children.html'),
    ('oeptc-senior', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/ontario-energy-property-tax-credit-oeptc-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheets/2026-ontario-energy-property-tax-credit-calculation-sheet-single-senior-no-children.html'),
    ('noec-qa', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/northern-ontario-energy-credit-questions-answers.html'),
    ('ostc-sen', 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs/province-ontario/ostc-seniors-income-threshold-qa.html'),
]


def now():
    return datetime.now(TOR).isoformat(timespec='seconds')


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path='/usr/bin/google-chrome',
            args=['--no-sandbox', '--disable-blink-features=AutomationControlled'],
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
                    }""")
                    pg.wait_for_timeout(500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                (PAGES / f'{k}.txt').write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:400]
                fetched = now()
                print(k, 'ERR', err, flush=True)
            lines = [u, final, str(status), f'started {started}', f'fetched {fetched}']
            if err:
                lines.append(f'error {err}')
            (PAGES / f'{k}.url').write_text('\n'.join(lines) + '\n')
            print(k, status, 'chars', len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == '__main__':
    main()
