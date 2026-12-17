import sys
from playwright.sync_api import sync_playwright
jobs=[a.split('=',1) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-blink-features=AutomationControlled'])
    ctx=b.new_context(locale='en-CA',user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36')
    pg=ctx.new_page()
    try: pg.goto('https://www.canada.ca/en/revenue-agency.html',wait_until='domcontentloaded',timeout=60000)
    except Exception as e: print('warm',e)
    for k,u in jobs:
        try:
            r=ctx.request.get(u,timeout=120000)
            open(f'pages/{k}.bin','wb').write(r.body())
            open(f'pages/{k}.url','w').write(f'{u}\nplaywright request 2026-12-17\n{r.status}\n')
            print(k,r.status,len(r.body()),flush=True)
        except Exception as e: print(k,'ERR',str(e)[:200],flush=True)
    b.close()
