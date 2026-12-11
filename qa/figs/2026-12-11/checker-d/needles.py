#!/usr/bin/env python3
"""Flag sourced rows whose value token is absent from the fetched page."""
import json
import re
from pathlib import Path

ROOT = Path('/agent/repos/canadianoptimizer')
PAGES = ROOT / 'qa/figs/2026-12-11/checker-d/pages'

URL_FILE = {
    'https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/low-cost-no-cost.html': 'fcac-low-cost.txt',
    'https://www.canada.ca/en/financial-consumer-agency/services/industry/laws-regulations/low-cost-no-cost-accounts.html': 'fcac-commitment.txt',
    'https://www.canada.ca/en/financial-consumer-agency/news/2025/11/canadians-can-now-access-free-and-low-cost-bank-accounts-featuring-more-monthly-transactions.html': 'fcac-news.txt',
    'https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-april-13-2026.html': 'fcac-fina-2026-04-13.txt',
    'https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html': 'fcac-opening.txt',
    'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2003-184/FullText.html': 'abbs-regs.txt',
    'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.18.html': 'ba-627-18.txt',
    'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.19.html': 'ba-627-19.txt',
    'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.21.html': 'ba-627-21.txt',
    'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.22.html': 'ba-627-22.txt',
    'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/FullText.html': 'fcpf-s9.txt',
    'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-9.html': 'fcpf-s9.txt',
    'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-10.1.html': 'fcpf-s10-1.txt',
    'https://laws-lois.justice.gc.ca/eng/XML/SOR-2021-181.xml': 'fcpf.xml',
    'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2012-24/FullText.html': 'atf-regs.txt',
    'https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html': 'fcac-complain.txt',
    'https://www.td.com/ca/en/personal-banking/products/bank-accounts/chequing-accounts/minimum-chequing-account': 'td-minimum.txt',
    'https://www.rbcroyalbank.com/bank-accounts/chequing-accounts/index.html': 'rbc-chequing.txt',
    'https://www.rbcroyalbank.com/onlinebanking/servicech/pdf/PDA_Account_Disclosure_Booklet.pdf': 'rbc-pda-pdf.txt',
    'https://www.canada.ca/en/financial-consumer-agency/services/banking/cashing-cheques.html': 'fcac-cashing.txt',
}

def norm(s):
    return re.sub(r'\s+', ' ', s.replace('\xa0', ' ').replace(',', '')).lower()

cache = {}
def text_for(url):
    name = URL_FILE.get(url)
    if not name:
        return None
    if name not in cache:
        cache[name] = norm((PAGES / name).read_text(errors='replace'))
    return cache[name]

def tokens(value):
    v = value.replace(',', '').replace('$', '').strip().lower()
    out = [norm(value)]
    if value.startswith('$'):
        out.append(v)
        if '.' not in v:
            out.append(v + '.00')
    # dates
    months = {
        'january':'01','february':'02','march':'03','april':'04','may':'05','june':'06',
        'july':'07','august':'08','september':'09','october':'10','november':'11','december':'12'
    }
    m = re.match(r'([A-Za-z]+) (\d{1,2}), (\d{4})', value)
    if m:
        mm = months[m.group(1).lower()]
        out.append(f'{m.group(3)}-{mm}-{int(m.group(2)):02d}')
    m = re.match(r'([A-Za-z]+) (\d{1,2}), (\d{4})', value)
    return out

for slug in ['low-cost-bank-account-canada', 'cheque-hold-periods-canada']:
    data = json.loads((ROOT / 'content/figures' / f'{slug}.json').read_text())
    print('\n==', slug)
    misses = 0
    for f in data['figures']:
        if f['kind'] != 'sourced':
            continue
        blob = text_for(f['sourceUrl'])
        if blob is None:
            print('NOFILE', f['value'], f['sourceUrl'][-60:])
            misses += 1
            continue
        toks = tokens(f['value'])
        if not any(t and t in blob for t in toks):
            misses += 1
            print('MISS', f['id'], repr(f['value']), f['sourceUrl'].split('/')[-1][:40], f['context'][:90].replace('\n',' '))
    print('misses', misses)
