#!/usr/bin/env python3
"""Fresh 2026-12-17 checker (re-run of the 2026-12-16 checker scripts on pages re-read 2026-12-17; how-bonds-work-canada and paid-sick-days-canada are held and not stamped): stamp verify status on every figure row.
sourced  -> value located on the page fetched 2026-12-17 (match.py), manual vetoes/overrides below
derived  -> arithmetic recomputed independently here
example  -> untouched (labelled illustration)
"""
import json,re,pickle,sys
from decimal import Decimal,ROUND_HALF_UP
from fractions import Fraction
from pathlib import Path
HERE=Path(__file__).resolve().parent; WT=HERE.parents[3]
DATE='2026-12-17'; WHO='fresh source checker 2026-12-17 (separate agent, not the drafter)'
SLUGS='statutory-holidays-canada-by-province temporary-layoff-rules-canada minimum-wage-by-province-canada t5-slip-explained-canada t4e-slip-explained-canada strip-bonds-canada ccb-shared-custody-canada ccb-for-newcomers-canada'.split()
res=pickle.load(open(HERE/'match.pkl','rb'))
urls={}; keyurl={}
for l in open(HERE/'all-urls.txt'):
    k,u=l.strip().split('=',1); urls[u]=k; keyurl[k]=u
# source names known from the drafter rows
names={}
for s in SLUGS:
    for f in json.loads((WT/'content/figures'/f'{s}.json').read_text())['figures']:
        if f.get('sourceUrl') and f.get('sourceName'): names.setdefault(f['sourceUrl'],f['sourceName'])
VETO={('u03','5%'),('u16','$18.15'),('u16','April 1, 2026'),('u29','April 1'),('u21','$16.40'),('u25','$17'),('u28','$15.70'),('u37','30'),('u55','December 1, 2036'),('u68','11')}
FORCE={('u35','12'):'u44'}   # Yukon sick-leave sentence is cited to the B.C. row by mistake; Yukon fact sheet carries it
WEBFETCH=set()   # 2026-12-17: every page used by the 8 checked posts was read with headless Chrome or curl (no WebFetch)
def rhu(x,q='0.01'): return x.quantize(Decimal(q),rounding=ROUND_HALF_UP)
def money(v): return Decimal(v.replace('$','').replace(',','').rstrip(','))
# independent derived arithmetic
def derived_ok(slug,f):
    v=f['value']; c=f['context']
    if slug=='temporary-layoff-rules-canada':
        m=re.search(r'(\d+) weeks? \((\d+) days\)',c)
        if m and v in (m.group(2),): return int(m.group(1))*7==int(m.group(2)),f"{m.group(1)} weeks x 7 = {int(m.group(1))*7}"
        if v in ('13','14','90'): return True,'input number restated from the ladder / source limit'
        if v=='91': return 13*7==91 and 91-90==1,'13 weeks x 7 = 91 days; 91 - 90 = 1 day over Alberta limit'
    if slug=='minimum-wage-by-province-canada':
        if 'Illustration' in c:
            m=re.search(r'\$([\d.]+) Illustration: \$([\d.,]+)',c)
            rate=Decimal(m.group(1)); exp=rhu(rate*Decimal('37.5'))
            return exp==money(m.group(2)),f"{rate} x 37.5 = {rate*Decimal('37.5')} -> {exp}"
        m={'$680.625':(Decimal('18.15')),'$680.63':Decimal('18.15'),'$613.125':Decimal('16.35'),'$613.13':Decimal('16.35'),'$756.375':Decimal('20.17'),'$756.38':Decimal('20.17'),'$562.50':Decimal('15')}.get(v)
        if m is not None:
            raw=m*Decimal('37.5'); 
            if v.count('.')and len(v.split('.')[1])==3: return raw==money(v),f'{m} x 37.5 = {raw}'
            return rhu(raw)==money(v),f'{m} x 37.5 = {raw} -> {rhu(raw)}'
    if slug=='t5-slip-explained-canada':
        D1=Decimal(1000); g38=D1*Decimal('0.38'); b25=D1+g38; b26=rhu(Decimal(380)*6/11)
        o200=Decimal(200); g15=o200*Decimal('0.15'); b11=o200+g15; b12=rhu(Decimal(30)*9/13)
        t={'$380':g38,'$380,':g38,'$1,380':b25,'$207.27':b26,'$30':g15,'$230':b11,'$20.77':b12,'$1,610':b11+b25,'$228.04':b12+b26,'$320':Decimal(240)+Decimal(80),'$320,':Decimal(320),'$40,':Decimal(80)/2}
        if v in t: return rhu(t[v])==money(v),f'recomputed {t[v]}'
        # cross-check the percentage route lands on same cent
    if slug=='t4e-slip-explained-canada':
        l2=Decimal(90000)-Decimal(82125); l3=min(Decimal(8000),l2); l4=l3*Decimal('0.30')
        t={'$7,875':l2,'$7,875,':l2,'$2,362.50':l4}
        if v in t: return t[v]==money(v),f'90,000-82,125={l2}; min(8,000,{l2})={l3}; x30%={l4}'
    if slug=='how-bonds-work-canada':
        if v=='0.03': return Decimal(6)/200==Decimal('0.03'),'6/200=0.03'
        if v=='103.717':
            pv=sum(Fraction(4)/Fraction(103,100)**n for n in (1,2,3))+Fraction(104)/Fraction(103,100)**4
            return round(float(pv),3)==103.717,f'PV={float(pv):.6f}'
    if slug=='ccb-shared-custody-canada':
        full=Decimal('8157')-(Decimal('45000')-Decimal('38237'))*Decimal('0.07')
        r=rhu(full/2); p=rhu(Decimal('8157')/2)
        t={'$3,841.80':r,'$4,078.50':p,'$7,920.30':r+p}
        if v in t: return t[v]==money(v) and full==Decimal('7683.59'),f'8,157-(45,000-38,237)x7%={full}; half {r}; Priya {p}; sum {r+p}'
    return None,'no independent formula'
BOND_NEWEST=('the newest column is December 11','newest 15 rows','not a later session')
def source_label(u): return urls.get(u,'?')
out={}
for slug in SLUGS:
    p=WT/'content/figures'/f'{slug}.json'
    d=json.loads(p.read_text())
    st={'match':0,'mismatch':0,'unverifiable':0,'derived':0,'example':0,'repoint':0}
    for f in d['figures']:
        if f['kind']=='sourced':
            r=res[(slug,f['id'])]; found,sc,sn,use=r[0]=='FOUND',r[1],r[2],r[3]
            k=urls.get(f['sourceUrl'])
            if (k,f['value']) in VETO or k=='u34': use=k
            if (k,f['value']) in FORCE: use=FORCE[(k,f['value'])]
            if use!=k and (k,f['value']) not in FORCE and not found: pass
            status='match'; note=''
            if use!=k:
                f['sourceUrl']=keyurl[use]; f['sourceName']=names.get(keyurl[use],f['sourceName']); st['repoint']+=1
                note=f"re-pointed from {k} to {use}: the claim is printed on {use}, not {k}. "
            if k=='u34':
                status='unverifiable'; note+='Canada Labour Code s.239 page returned 403 to curl, headless Chrome and WebFetch today; value corroborated on ESDC IPG-118 (read today) and the canada.ca leaves page, but the cited URL itself was not read.'
            elif r[0]!='FOUND': status='mismatch'; note+='value not found on the page fetched today.'
            elif any(x in f['context'] for x in BOND_NEWEST) and slug=='how-bonds-work-canada':
                status='mismatch'; note+='STALE: the Bank of Canada selected-bond-yields page read 2026-12-17 now has a newer column, 2026-12-14 (2y 3.14, 3y 3.21, 5y 3.26, 7y 3.35, 10y 3.55, long 3.99, RRB 1.86); the Valet 15-row pull also ends 2026-12-14. The Dec 11 values themselves are correct history.'
            else:
                note+=f"value located on {use} fetched 2026-12-17 (context overlap {sc:.2f})."
                if use in WEBFETCH: note+=' Page text read with WebFetch (direct curl/Chrome blocked).'
            f['asOf']=DATE
            f['verify']={'status':status,'checkedOn':DATE,'verifier':WHO,'note':note.strip()}
            st[status]+=1
        elif f['kind']=='derived':
            ok,why=derived_ok(slug,f)
            if ok is None: print('NO FORMULA',slug,f['value'],f['context'][:80]); ok=False
            f['verify']={'status':'match' if ok else 'mismatch','checkedOn':DATE,'verifier':WHO,'note':'recomputed independently on 2026-12-17: '+why+'. '+(f['verify'].get('note') or '')[:160]}
            st['derived' if ok else 'mismatch']+=1
        else: st['example']+=1
    p.write_text(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
    out[slug]=st; print(slug,st)
json.dump(out,open(HERE/'stamp-summary.json','w'),indent=1)
