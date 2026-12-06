#!/usr/bin/env python3
"""Fetch primary sources for the 2026-12-06 part-b independent check.
Saves page text and a .url file (URL, final URL, HTTP status, fetch time).
HTML pages go through Playwright. JSON and PDFs go through curl, then pdftotext.
"""
import json
import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PAGES = HERE / 'pages'
PAGES.mkdir(exist_ok=True)
TOR = ZoneInfo('America/Toronto')

HTML = [
    ('boc-government-securities-auctions', 'https://www.bankofcanada.ca/markets/government-securities-auctions/'),
    ('finance-market-debt-instruments', 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html'),
    ('finance-tbill-price-yield', 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html'),
    ('cra-line-12100', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html'),
    ('cra-tax-rates-2026', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html'),
    ('fes-2022-annex-2', 'https://www.budget.canada.ca/fes-eea/2022/report-rapport/anx2-en.html'),
    ('statcan-cpi-table-1810000401', 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401'),
    ('statcan-daily-cpi-september-2026', 'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm'),
    ('statcan-daily-cpi-october-2026', 'https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm'),
    ('ita-section-16', 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-16.html'),
    ('ita-section-248', 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html'),
    ('itr-section-7001', 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-7001.html'),
    ('cra-tfsa-what', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html'),
    ('cra-rrsp', 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html'),
]

JSON_GET = [
    ('boc-valet-tbill-results', 'https://www.bankofcanada.ca/valet/observations/group/AUC_TBILL_RESULTS/json'),
    ('boc-valet-tbill-yields', 'https://www.bankofcanada.ca/valet/observations/V80691303,V80691304,V80691305,V80691342,V80691344,V80691345,V80691346/json?recent=8'),
    ('boc-valet-rrb-results', 'https://www.bankofcanada.ca/valet/observations/group/AUC_BOND_RR_RESULTS/json'),
    ('boc-valet-rrb-index-ratio', 'https://www.bankofcanada.ca/valet/observations/INDEX_RATIO_2050,REF_CPI_DATE/json?start_date=2025-12-31&end_date=2027-01-02'),
    ('boc-valet-rrb-and-10y-yields', 'https://www.bankofcanada.ca/valet/observations/BD.CDN.RRB.DQ.YLD,BD.CDN.10YR.DQ.YLD/json?recent=6'),
    ('boc-valet-rrb-yield-series', 'https://www.bankofcanada.ca/valet/series/BD.CDN.RRB.DQ.YLD/json'),
    ('boc-valet-10y-yield-series', 'https://www.bankofcanada.ca/valet/series/BD.CDN.10YR.DQ.YLD/json'),
]

PDFS = [
    ('boc-standard-terms-2025-09-02', 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/standard-terms-securities020925.pdf'),
    ('boc-auction-participation-overview', 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/overview-terms-participation-auctions-government-securities-distributors-customers.pdf'),
]


def now():
    return datetime.now(TOR).isoformat(timespec='seconds')


def write_url(key, lines):
    (PAGES / f'{key}.url').write_text('\n'.join(lines) + '\n')


def curl(url, dest, extra=None):
    cmd = [
        'curl', '-fsSL', '--retry', '3', '--retry-delay', '2',
        '-A', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        '-o', str(dest), '-w', '%{http_code} %{url_effective}',
        '-D', str(dest) + '.hdr',
        url,
    ]
    if extra:
        cmd = cmd[:1] + extra + cmd[1:]
    started = now()
    try:
        out = subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True)
        status, final = out.strip().split(' ', 1)
        err = ''
    except subprocess.CalledProcessError as e:
        status, final, err = 'ERR', url, (e.output or str(e))[:400]
    return status, final, started, now(), err


def fetch_json():
    for key, url in JSON_GET:
        dest = PAGES / f'{key}.json'
        status, final, started, fetched, err = curl(url, dest)
        text = ''
        if dest.exists() and dest.stat().st_size:
            try:
                data = json.loads(dest.read_text())
                text = json.dumps(data, indent=2)[:500000]
                dest.write_text(json.dumps(data, indent=2))
            except Exception as e:
                text = dest.read_text(errors='replace')[:2000]
                err = err or str(e)
        (PAGES / f'{key}.txt').write_text(text if isinstance(text, str) else '')
        write_url(key, [url, final, str(status), f'started {started}', f'fetched {fetched}', f'method curl'] + ([f'error {err}'] if err else []))
        print(key, status, dest.stat().st_size if dest.exists() else 0, fetched, flush=True)


def fetch_pdfs():
    for key, url in PDFS:
        dest = PAGES / f'{key}.pdf'
        status, final, started, fetched, err = curl(url, dest)
        txt = PAGES / f'{key}.txt'
        if dest.exists() and dest.stat().st_size > 1000 and not err:
            subprocess.check_call(['pdftotext', '-layout', str(dest), str(txt)])
        else:
            txt.write_text('')
        write_url(key, [url, final, str(status), f'started {started}', f'fetched {fetched}', 'method curl+pdftotext'] + ([f'error {err}'] if err else []))
        print(key, status, txt.stat().st_size if txt.exists() else 0, fetched, flush=True)


def fetch_statcan_wds():
    """Vector data plus cube metadata so the table cell can be matched to v41690973."""
    started = now()
    url = 'https://www150.statcan.gc.ca/t1/wds/rest/getDataFromVectorsAndLatestNPeriods'
    body = '[{"vectorId":41690973,"latestN":8}]'
    dest = PAGES / 'statcan-cpi-vector-v41690973.json'
    status, final, started, fetched, err = curl(
        url, dest, extra=['-X', 'POST', '-H', 'Content-Type: application/json', '--data', body]
    )
    write_url('statcan-cpi-vector-v41690973', [
        url, final, str(status), f'started {started}', f'fetched {fetched}',
        'method POST curl', f'body {body}',
    ] + ([f'error {err}'] if err else []))
    print('statcan-vector', status, dest.stat().st_size if dest.exists() else 0, flush=True)

    url2 = 'https://www150.statcan.gc.ca/t1/wds/rest/getSeriesInfoFromVector'
    body2 = '[{"vectorId":41690973}]'
    dest2 = PAGES / 'statcan-cpi-vector-info.json'
    status, final, started, fetched, err = curl(
        url2, dest2, extra=['-X', 'POST', '-H', 'Content-Type: application/json', '--data', body2]
    )
    write_url('statcan-cpi-vector-info', [
        url2, final, str(status), f'started {started}', f'fetched {fetched}',
        'method POST curl', f'body {body2}',
    ] + ([f'error {err}'] if err else []))
    print('statcan-info', status, dest2.stat().st_size if dest2.exists() else 0, flush=True)

    url3 = 'https://www150.statcan.gc.ca/t1/wds/rest/getCubeMetadata'
    body3 = '[{"productId":18100004}]'
    dest3 = PAGES / 'statcan-cpi-cube-metadata.json'
    status, final, started, fetched, err = curl(
        url3, dest3, extra=['-X', 'POST', '-H', 'Content-Type: application/json', '--data', body3]
    )
    write_url('statcan-cpi-cube-metadata', [
        url3, final, str(status), f'started {started}', f'fetched {fetched}',
        'method POST curl', f'body {body3}',
    ] + ([f'error {err}'] if err else []))
    print('statcan-cube', status, dest3.stat().st_size if dest3.exists() else 0, flush=True)


def fetch_html():
    with sync_playwright() as p:
        b = p.chromium.launch(
            executable_path='/usr/local/bin/google-chrome',
            args=['--no-sandbox', '--disable-blink-features=AutomationControlled'],
        )
        ctx = b.new_context(
            locale='en-CA',
            viewport={'width': 1400, 'height': 2400},
            user_agent='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        )
        for key, url in HTML:
            pg = ctx.new_page()
            started = now()
            status = None
            final = url
            err = ''
            text = ''
            try:
                r = pg.goto(url, wait_until='domcontentloaded', timeout=90000)
                status = r.status if r else None
                pg.wait_for_timeout(5000)
                try:
                    pg.evaluate("""() => {
                        document.querySelectorAll('details').forEach(d => d.open = true);
                        document.querySelectorAll('button[aria-expanded="false"]').forEach(e => {
                            if (!e.closest('header,nav')) { try { e.click(); } catch (x) {} }
                        });
                    }""")
                    pg.wait_for_timeout(1500)
                except Exception:
                    pass
                final = pg.url
                text = pg.evaluate("() => document.body ? document.body.innerText : ''").replace('\xa0', ' ')
                (PAGES / f'{key}.txt').write_text(text)
                fetched = now()
            except Exception as e:
                err = str(e)[:400]
                fetched = now()
                (PAGES / f'{key}.txt').write_text('')
                print(key, 'ERR', err, flush=True)
            write_url(key, [url, final, str(status), f'started {started}', f'fetched {fetched}', 'method playwright'] + ([f'error {err}'] if err else []))
            print(key, status, len(text), fetched, flush=True)
            pg.close()
        b.close()


if __name__ == '__main__':
    fetch_json()
    fetch_pdfs()
    fetch_statcan_wds()
    fetch_html()
