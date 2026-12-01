#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-01 independent check.
Saves page text and a .url file (requested URL, final URL, HTTP status, fetch time).
"""
import json, re, sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo('America/Toronto')

JOBS = [
    ('veqt', 'https://www.vanguard.ca/en/product/etf/asset-allocation/9692/vanguard-all-equity-etf-portfolio'),
    ('vgro', 'https://www.vanguard.ca/en/product/etf/asset-allocation/9579/vanguard-growth-etf-portfolio'),
    ('vbal', 'https://www.vanguard.ca/en/product/etf/asset-allocation/9578/vanguard-balanced-etf-portfolio'),
    ('vcns', 'https://www.vanguard.ca/en/product/etf/asset-allocation/9577/vanguard-conservative-etf-portfolio'),
    ('vbuilt', 'https://www.vanguard.ca/en/latest-updates/built-for-investors'),
    ('xeqt', 'https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio'),
    ('xgro', 'https://www.blackrock.com/ca/investors/en/products/239447/ishares-balanced-growth-coreportfoliotm-fund'),
    ('xbal', 'https://www.blackrock.com/ca/investors/en/products/239449/ishares-balanced-income-coreportfoliotm-fund'),
    ('xcns', 'https://www.blackrock.com/ca/investors/en/products/309484/ishares-core-conservative-balanced-etf-portfolio'),
    ('fcac_dc', 'https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html'),
    ('fcac_pl', 'https://www.canada.ca/en/financial-consumer-agency/services/loans/personal-loans.html'),
    ('fcac_choose', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/choose-credit-card.html'),
    ('fcac_pay', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html'),
    ('obsi_bt', 'https://www.obsi.ca/en/news/posts/consumer-bulletin-things-to-consider-before-you-accept-a-balance-transfer-offer/'),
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
            viewport={'width': 1400, 'height': 3000},
            user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        )
        for k, u in jobs:
            pg = ctx.new_page()
            captured = []
            def on_resp(resp, key=k):
                url = resp.url
                if '1464253357814.ajax' not in url:
                    return
                if 'tab=all' not in url and 'tab=top' not in url:
                    return
                try:
                    body = resp.body()
                except Exception:
                    return
                if body and len(body) < 8_000_000:
                    captured.append((url, resp.status, body))
            pg.on('response', on_resp)
            started = now()
            status = None
            final = u
            err = ''
            try:
                r = pg.goto(u, wait_until='domcontentloaded', timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(8000)
                try:
                    pg.evaluate("""() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }""")
                    pg.wait_for_timeout(2500)
                except Exception:
                    pass
                # BlackRock holdings tabs are often already in the DOM; scroll to force lazy load.
                try:
                    pg.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
                    pg.wait_for_timeout(2000)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                full = pg.evaluate("() => document.body ? document.body.textContent : ''").replace('\xa0', ' ')
                (PAGES / f'{k}.txt').write_text(text)
                (PAGES / f'{k}.full.txt').write_text(re.sub(r'\s+', ' ', full))
                fetched = now()
            except Exception as e:
                err = str(e)[:400]
                text = ''
                fetched = now()
                print(k, 'ERR', err)
            lines = [
                u,
                final,
                str(status),
                f'started {started}',
                f'fetched {fetched}',
            ]
            if err:
                lines.append(f'error {err}')
            (PAGES / f'{k}.url').write_text('\n'.join(lines) + '\n')
            print(k, status, final, 'chars', len(text) if not err else 0, 'json', len(captured), fetched, flush=True)
            hold = PAGES / 'holdings'
            hold.mkdir(exist_ok=True)
            for i, (url, st, body) in enumerate(captured):
                tag = 'all' if 'tab=all' in url else 'top'
                path = hold / f'{k}.{tag}.json'
                path.write_bytes(body)
                (hold / f'{k}.{tag}.url').write_text(f'{url}\n{st}\nfetched {fetched}\n')
            pg.close()
        b.close()

if __name__ == '__main__':
    main()
