#!/usr/bin/env python3
"""Re-open CMHC portability tabs and the FCAC penalty page. 2026-12-14."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
TOR = ZoneInfo('America/Toronto')

def now():
    return datetime.now(TOR).isoformat(timespec='seconds')

def save(key, url, final, status, text, started, err=''):
    (PAGES / f'{key}.txt').write_text(text)
    lines = [url, final, str(status), f'started {started}', f'fetched {now()}']
    if err:
        lines.append(f'error {err}')
    (PAGES / f'{key}.url').write_text('\n'.join(lines) + '\n')
    print(key, status, 'chars', len(text), flush=True)

def main():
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
        # CMHC: click every tab-like control, then dump text.
        u = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/portability'
        pg = ctx.new_page()
        started = now()
        r = pg.goto(u, wait_until='domcontentloaded', timeout=90000)
        status = r.status if r else None
        pg.wait_for_timeout(4000)
        labels = pg.evaluate("""() => {
            const els = [...document.querySelectorAll('button, a, [role="tab"], summary, h2, h3')];
            return els.map(e => (e.innerText || '').trim().slice(0, 80)).filter(t => t && t.length < 80);
        }""")
        (PAGES / 'cmhc-controls.txt').write_text('\n'.join(labels))
        want = ['INCREASE TO LOAN AMOUNT', 'INCREASE TO LOAN-TO-VALUE', 'PORTABILITY PREMIUM CREDIT', 'STRAIGHT PORTABILITY', 'Premium', 'Eligibility', 'Timing']
        for w in want:
            try:
                loc = pg.get_by_text(w, exact=False).first
                if loc.count() if hasattr(loc, 'count') else True:
                    loc.click(timeout=4000)
                    pg.wait_for_timeout(1200)
            except Exception as e:
                print('click fail', w, str(e)[:120], flush=True)
        # Click every button whose text mentions portability sections.
        try:
            n = pg.locator('button, [role="tab"]').count()
            print('controls', n, flush=True)
            for i in range(min(n, 40)):
                el = pg.locator('button, [role="tab"]').nth(i)
                t = ''
                try:
                    t = (el.inner_text(timeout=1000) or '').strip()
                except Exception:
                    continue
                if any(s in t.upper() for s in ['PORTAB', 'INCREASE', 'PREMIUM', 'STRAIGHT', 'ELIGIB', 'LOAN']):
                    try:
                        el.click(timeout=2000)
                        pg.wait_for_timeout(800)
                        print('clicked', t[:60], flush=True)
                    except Exception as e:
                        print('skip', t[:40], str(e)[:80], flush=True)
        except Exception as e:
            print('loop', e, flush=True)
        text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
        save('cmhc-portability', u, pg.url, status, text, started)
        pg.close()

        # FCAC prepayment-penalty pages. Keep whichever returns the penalty formula.
        candidates = [
            ('fcac-prepayment-penalties', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html'),
            ('fcac-penalty-calc', 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/prepayment-penalty.html'),
        ]
        for key, url in candidates:
            pg = ctx.new_page()
            started = now()
            err = ''
            status = None
            text = ''
            final = url
            try:
                r = pg.goto(url, wait_until='domcontentloaded', timeout=60000)
                status = r.status if r else None
                pg.wait_for_timeout(4000)
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
            except Exception as e:
                err = str(e)[:300]
            save(key, url, final, status, text, started, err)
            pg.close()
        b.close()

if __name__ == '__main__':
    main()
