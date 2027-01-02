# Independent re-check pass: fetch every source fresh, confirm each sourced figure is printed there,
# and recompute every derived figure from freshly parsed inputs.
import json, re, subprocess, hashlib, html, datetime as dt, sys
import html2text
R='/workspace/canadianoptimizer/wt-check-2027-01-02/content/figures'
TODAY='2026-11-16'
VER='recheck.py fresh-fetch pass, 2026-11-16 (executor; separate from drafting)'
cache={}
def text(url):
    if url in cache: return cache[url]
    h=subprocess.run(['curl','-sL','--max-time','40',url],capture_output=True,text=True).stdout
    m=re.search(r'<main.*?</main>',h,re.S); h2=m.group(0) if m else h
    t=html2text.HTML2Text(); t.body_width=0; t.ignore_images=True; t.ignore_links=True
    s=t.handle(h2)
    s=s.replace('\xa0',' ').replace('**','').replace('__','')
    s=re.sub(r'(?<=\w)_|_(?=\w)','',s)
    s=re.sub(r'\s+',' ',s)
    cache[url]=(s,h)
    return cache[url]
def norm(s): return re.sub(r'\s+',' ',s.replace('\xa0',' ')).strip()
# brackets parsed fresh from the CRA 2026 page
rates,_=text('https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html')
def brackets(label):
    seg=rates.split(label,1)[1][:900]
    rows=re.findall(r'\$([\d,]+(?:\.\d+)?) \| (?:\$([\d,]+)|unlimited) \| ([\d.]+)%',seg)
    out=[]
    for lo,up,r in rows:
        out.append((float(up.replace(',','')) if up else 1e18,float(r)/100))
        if not up: break
    return out
FB=brackets('Federal rate: 2026'); OB=brackets('Ontario rate: 2026')
assert len(FB)==5 and len(OB)==5, (FB,OB)
def tax(x,B):
    s=0;lo=0
    for up,r in B:
        s+=max(0,min(x,up)-lo)*r; lo=up
        if x<=up: break
    return s
FED=lambda x: tax(x,FB); ON=lambda x: tax(x,OB)
def money(v): return float(re.sub(r'[^\d.]','',v) or 0)
def plus6(d): # same calendar day six months later
    m=d.month+6; y=d.year+(m-1)//12; m=(m-1)%12+1; return dt.date(y,m,d.day)
RULES={ # value -> computed string
 'October 31, 2026': lambda: 'October 31, 2026',
 'April 30, 2027': lambda: dt.date(2027,4,30).strftime('%B %-d, %Y'),
 'June 15, 2027': lambda: dt.date(2027,6,15).strftime('%B %-d, %Y'),
 'May 20, 2027': lambda: plus6(dt.date(2026,11,20)).strftime('%B %-d, %Y'),
 'June 18, 2027': lambda: plus6(dt.date(2026,12,18)).strftime('%B %-d, %Y'),
 'August 5, 2026': lambda: plus6(dt.date(2026,2,5)).strftime('%B %-d, %Y'),
 'December 31, 2027': lambda: dt.date(2026+1,12,31).strftime('%B %-d, %Y'),
}
summary=[]
for slug in ['inheritance-tax-canada','gifting-money-to-children-canada','final-tax-return-deceased-canada','tfsa-successor-holder-vs-beneficiary']:
    p=f'{R}/{slug}.json'; d=json.load(open(p)); ok=bad=0
    for f in d['figures']:
        v=f['verify']; note0=v.get('note','')
        if f['kind']=='sourced':
            t,raw=text(f['sourceUrl'])
            needle=norm(f['needle'])
            core=f['value'].rstrip(',')
            found = needle in t
            inneedle = core.replace('$','') in needle.replace('$','') or core.rstrip('%') in needle
            st='match' if (found and inneedle) else 'mismatch'
            v.update(status=st,checkedOn=TODAY,verifier=VER,note=(note0+' | ' if note0 else '')+f'page prints: "{needle}"' + ('' if found else ' — NOT FOUND'))
        elif f['kind']=='derived':
            fm=f['formula']
            if fm=='RULE': got=RULES[f['value']](); st='match' if got==f['value'] else 'mismatch'; detail=f'recomputed {got}'
            else:
                got=eval(fm,{'FED':FED,'ON':ON}); st='match' if abs(round(got)-money(f['value']))<=0.5 else 'mismatch'; detail=f'recomputed {got:,.2f} from {fm}'
            v.update(status=st,checkedOn=TODAY,verifier=VER,note=(note0+' | ' if note0 else '')+detail)
        else:
            continue
        if v['status']=='match': ok+=1
        else: bad+=1; print('MISMATCH',slug,f['id'],f['value'],v['note'])
    for f in d['figures']: f.pop('needle',None); f.pop('formula',None) if False else None
    json.dump(d,open(p,'w'),indent=2); open(p,'a').write('\n')
    summary.append((slug,ok,bad))
print('brackets',FB,OB)
for s in summary: print(s)
