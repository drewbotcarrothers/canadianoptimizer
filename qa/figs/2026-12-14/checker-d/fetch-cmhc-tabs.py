#!/usr/bin/env python3
"""Click each CMHC portability tab and save that panel. 2026-12-14."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
TOR = ZoneInfo('America/Toronto')
URL = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/portability'
TABS = [
    'STRAIGHT PORTABILITY',
    'INCREASE TO LOAN AMOUNT',
    'INCREASE TO LOAN-TO-VALUE ONLY',
    'PORTABILITY PREMIUM CREDIT',
    'ELIGIBILITY REQUIREMENTS',
]

def now():
    return datetime.now(TOR).isoformat(timespec='seconds')

def main():
    started = now()
    parts = []
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path='/usr/bin/google-chrome',
            args=['--no-sandbox', '--disable-blink-features=AutomationControlled', '--disable-dev-shm-usage'],
        )
        ctx = b.new_context(
            locale='en-CA',
            viewport={'width': 1440, 'height': 2200},
            user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        )
        pg = ctx.new_page()
        r = pg.goto(URL, wait_until='domcontentloaded', timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(3000)
        try:
            pg.get_by_role('button', name='Accept All').click(timeout=3000)
            pg.wait_for_timeout(500)
        except Exception:
            pass
        for tab in TABS:
            try:
                pg.get_by_text(tab, exact=True).first.click(timeout=5000)
                pg.wait_for_timeout(1500)
            except Exception as e:
                parts.append(f'\n\n===== CLICK FAIL {tab}: {e} =====\n')
                print('fail', tab, flush=True)
                continue
            text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
            # Keep the middle of the article, drop the mega-menu noise by slicing around the heading.
            start = text.find('CMHC Portability')
            chunk = text[start:] if start >= 0 else text
            parts.append(f'\n\n===== TAB {tab} =====\n\n{chunk[:12000]}')
            print(tab, 'chars', len(chunk), 'surcharge' in chunk.lower(), '0.60' in chunk, flush=True)
            (PAGES / f'cmhc-tab-{tab.lower().replace(" ", "-")[:40]}.txt').write_text(chunk)
        b.close()
    body = '\n'.join(parts)
    (PAGES / 'cmhc-portability.txt').write_text(body)
    (PAGES / 'cmhc-portability.url').write_text(
        '\n'.join([URL, URL, str(status), f'started {started}', f'fetched {now()}', 'note each tab clicked and concatenated']) + '\n'
    )
    print('wrote', len(body), flush=True)

if __name__ == '__main__':
    main()
