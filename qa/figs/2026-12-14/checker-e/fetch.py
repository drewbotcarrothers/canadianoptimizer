import re, sys
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright
# usage: fetch.py key=url ...
# Dates in this checker are 2026-12-14. Fetch time is UTC now.
jobs = [a.split('=', 1) for a in sys.argv[1:]]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-blink-features=AutomationControlled'])
    ctx = b.new_context(locale='en-CA', viewport={'width': 1400, 'height': 3000}, user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')
    for k, u in jobs:
        pg = ctx.new_page()
        fetched = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
        try:
            r = pg.goto(u, wait_until='domcontentloaded', timeout=90000)
            pg.wait_for_timeout(5000 if 'canada.ca' in u or 'lautorite' in u else 2500)
            try:
                pg.evaluate("""()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav')){try{e.click()}catch(x){}}});}""")
                pg.wait_for_timeout(1500)
            except Exception:
                pass
            t = pg.evaluate("()=>document.body ? document.body.innerText : ''").replace('\xa0', ' ')
            tc = pg.evaluate("()=>document.body ? document.body.textContent : ''").replace('\xa0', ' ')
            pdfs = pg.evaluate("""()=>[...document.querySelectorAll('a[href]')].map(a=>a.href).filter(h=>/\\.pdf/i.test(h)).slice(0,30)""")
            status = r.status if r else None
            open(f'pages/{k}.txt', 'w').write(t)
            open(f'pages/{k}.full.txt', 'w').write(re.sub(r'\s+', ' ', tc))
            open(f'pages/{k}.url', 'w').write(f'{u}\nstatus: {status}\nfetched: {fetched}\nfinal: {pg.url}\n')
            if pdfs:
                open(f'pages/{k}.pdfs.txt', 'w').write('\n'.join(pdfs) + '\n')
            print(k, status, len(t), fetched, pg.url[:120], 'pdfs', len(pdfs))
        except Exception as e:
            open(f'pages/{k}.url', 'w').write(f'{u}\nstatus: ERR\nfetched: {fetched}\nerror: {e}\n')
            print(k, 'ERR', str(e)[:200])
        pg.close()
    b.close()
