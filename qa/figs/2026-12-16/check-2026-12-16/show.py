import pickle,json,sys
from pathlib import Path
HERE=Path(__file__).resolve().parent; WT=HERE.parents[3]
res=pickle.load(open(HERE/'match.pkl','rb'))
mode=sys.argv[1]; slug=sys.argv[2]
d=json.loads((WT/'content/figures'/f'{slug}.json').read_text())
urls={}
for u in open(HERE/'urls.txt'): k,v=u.strip().split('=',1); urls[v]=k
for f in d['figures']:
    r=res.get((slug,f['id']))
    if not r: continue
    st,sc,sn,use=r
    if mode=='absent' and st!='ABSENT': continue
    if mode=='lo' and not (st=='FOUND' and sc<0.5): continue
    print(f"[{f['id'][:6]}] {urls.get(f['sourceUrl'],'?')}->{use} {f['value']!r} sc={sc:.2f}\n   C: {f['context'][:230]}\n   P: {sn[:240] if st=='FOUND' else '-'}")
