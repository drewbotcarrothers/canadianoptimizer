#!/usr/bin/env python3
"""Fresh 2026-12-16 checker: for each sourced row, find the value on the page fetched today and score the context overlap nearby."""
import json,re,sys
from pathlib import Path
HERE=Path(__file__).resolve().parent; WT=HERE.parents[3]; PG=HERE/'pages'
SLUGS='statutory-holidays-canada-by-province temporary-layoff-rules-canada minimum-wage-by-province-canada paid-sick-days-canada t5-slip-explained-canada t4e-slip-explained-canada how-bonds-work-canada strip-bonds-canada ccb-shared-custody-canada ccb-for-newcomers-canada'.split()
def norm(s):
    s=s.replace('\xa0',' ').replace('\u2019',"'").replace('\u2013','-').replace('\u2014','-').replace('\u2212','-').replace('\u2011','-')
    return re.sub(r'\s+',' ',s)
urlkey={}
for u in PG.glob('*.url'): urlkey[u.read_text().split('\n')[0].strip()]=u.stem
pages={}
def page(k):
    if k not in pages:
        t=''
        for e in ('.txt','.full.txt'):
            p=PG/(k+e)
            if p.exists(): t+=' || '+norm(p.read_text(errors='ignore'))
        pages[k]=t
    return pages[k]
STOP=set('the a an of to and or in on is are for from with by at as it its this that be if you your can may not no than per page prints print says say read'.split())
def variants(v):
    v=v.strip().rstrip(',')
    out={v}
    m=re.fullmatch(r'\$?([\d,]+(?:\.\d+)?)(%| percent)?',v)
    if m:
        n=m.group(1); out|={n, n.replace(',','')}
        if v.startswith('$'):
            out|={'$'+n,'$'+n.replace(',','')}
            if n.endswith('.00'): out|={n[:-3],'$'+n[:-3]}
            if re.fullmatch(r'\d+\.\d0',n): out|={n[:-1],'$'+n[:-1]}
        if m.group(2): out|={n+'%',n+' %',n+' percent',n+' per cent'}
    if re.fullmatch(r'\d+\.5',v): out|={v.split('.')[0]+'½',v.split('.')[0]+' 1/2',v.split('.')[0]+'-1/2', v.split('.')[0]+' and one-half'}
    mm=re.fullmatch(r'(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})(?:, (\d{4}))?',v)
    if mm:
        mo,d,y=mm.groups(); out|={f'{mo} {d}',f'{d} {mo}'}
        if y: out|={f'{mo} {d}, {y}',f'{d} {mo} {y}', f'{mo} {d} {y}'}
        mi=['January','February','March','April','May','June','July','August','September','October','November','December'].index(mo)+1
        if y: out|={f'{y}-{mi:02d}-{int(d):02d}',f'{y}.{mi:02d}.{int(d):02d}'}
    return {o for o in out if o}
res={}
def score(f,k):
    t=page(k); tl=t.lower()
    ctxw={w for w in re.findall(r"[a-z0-9$%.]+",f['context'].lower()) if w not in STOP and len(w)>2}
    best=(0,''); found=False
    for var in variants(f['value']):
        for m in re.finditer(re.escape(var.lower()),tl):
            a,b=m.start(),m.end()
            if (a>0 and (tl[a-1].isdigit() or (tl[a-1]=='.' and a>1 and tl[a-2].isdigit()))) or (b<len(tl) and (tl[b].isdigit() or (tl[b]=='.' and b+1<len(tl) and tl[b+1].isdigit()))): continue
            found=True
            win=set(re.findall(r"[a-z0-9$%.]+",tl[max(0,a-250):b+250]))
            sc=len(ctxw&win)/max(1,len(ctxw))
            if sc>best[0] or (sc==best[0] and not best[1]): best=(sc,t[max(0,a-120):b+120])
    return found,best
for slug in SLUGS:
    d=json.loads((WT/'content/figures'/f'{slug}.json').read_text())
    post=(WT/f'src/data/nov2026/p-{slug}.ts').read_text()
    cited=set(re.findall(r"https?://[^'\"\s)<>]+",post))
    mine=sorted({urlkey[f['sourceUrl']] for f in d['figures'] if f.get('sourceUrl') in urlkey}|{urlkey[u] for u in cited if u in urlkey})
    for f in d['figures']:
        if f['kind']!='sourced': continue
        k=urlkey.get(f['sourceUrl'])
        if not k: res[(slug,f['id'])]=('NOPAGE',0,'',k); continue
        found,best=score(f,k)
        use=k
        if (not found) or best[0]<0.35:
            for k2 in mine:
                if k2==k: continue
                f2,b2=score(f,k2)
                if f2 and b2[0]>best[0]+0.15: found,best,use=f2,b2,k2
        res[(slug,f['id'])]=('FOUND' if found else 'ABSENT',best[0],best[1],use)
import pickle; pickle.dump(res,open(HERE/'match.pkl','wb'))
from collections import Counter
for slug in SLUGS:
    c=Counter(); 
    for (s,i),(st,sc,_,_u) in res.items():
        if s==slug: c[st if st!='FOUND' else ('HI' if sc>=0.5 else 'LO')]+=1
    print(slug,dict(c))
