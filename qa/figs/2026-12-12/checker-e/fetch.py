#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-12 part-e independent check.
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
CHROME = '/usr/local/bin/google-chrome'

JOBS = [
    ('loc', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html'),
    ('rights', 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-lines-of-credit.html'),
    ('loc-box', 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-line-credit.html'),
    ('card', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html'),
    ('card-box', 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-credit-card.html'),
    ('boc', 'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/'),
    ('fad', 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/'),
    ('options', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/financing-options.html'),
    ('risks', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/risks.html'),
    ('prot', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/financing-car/how-are-you-protected.html'),
    ('cra', 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html'),
    ('ontario', 'https://www.ontario.ca/page/buying-new-or-used-vehicle-your-rights'),
    ('rq-rates', 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/basic-rules-for-applying-the-gsthst-and-qst/tables-of-gst-and-qst-rates/'),
    ('rq-lease', 'https://www.revenuquebec.ca/en/citizens/consumption-taxes/taxable-zero-rated-or-tax-exempt-goods-and-services/gst-and-qst/transport-and-road-vehicles/road-vehicles-individuals/lease-of-a-road-vehicle/'),
]


def now():
    return datetime.now(TOR).isoformat(timespec='seconds')


def main():
    only = set(sys.argv[1:])
    jobs = [(k, u) for k, u in JOBS if not only or k in only]
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path=CHROME,
            args=['--no-sandbox', '--disable-blink-features=AutomationControlled'],
        )
        ctx = b.new_context(
            locale='en-CA',
            viewport={'width': 1400, 'height': 3000},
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
                    pg.wait_for_timeout(1000)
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
