import re, sys, datetime
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path('/agent/repos/canadianoptimizer/qa/figs/2026-12-01/draft-c/pages')
OUT.mkdir(parents=True, exist_ok=True)

jobs = [a.split('=', 1) for a in sys.argv[1:]]
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-blink-features=AutomationControlled'])
    ctx = b.new_context(locale='en-CA', viewport={'width': 1400, 'height': 3000}, user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')
    for k, u in jobs:
        pg = ctx.new_page()
        try:
            r = pg.goto(u, wait_until='domcontentloaded', timeout=90000)
            pg.wait_for_timeout(7000)
            try:
                pg.evaluate("""()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
                document.querySelectorAll('main button[aria-expanded="false"], [role=main] button[aria-expanded="false"]').forEach(e=>{if(!e.closest('header,nav')){try{e.click()}catch(x){}}});}""")
                pg.wait_for_timeout(2000)
            except Exception:
                pass
            t = pg.evaluate("()=>document.body.innerText").replace('\xa0', ' ')
            (OUT / f'{k}.txt').write_text(t)
            status = r.status if r else None
            (OUT / f'{k}.url').write_text(f'{u}\nfinal: {pg.url}\nstatus: {status}\nfetched: {now}\n')
            print(k, status, len(t), pg.url[:120])
        except Exception as e:
            print(k, 'ERR', str(e)[:200])
        pg.close()
    b.close()
