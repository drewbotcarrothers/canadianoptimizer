import pickle,json,sys
from pathlib import Path
HERE=Path(__file__).resolve().parent; WT=HERE.parents[3]
res=pickle.load(open(HERE/'match.pkl','rb'))
slug=sys.argv[1]; th=float(sys.argv[2]) if len(sys.argv)>2 else 0.35
d=json.loads((WT/'content/figures'/f'{slug}.json').read_text())
for f in d['figures']:
    r=res.get((slug,f['id']))
    if r and r[0]=='FOUND' and r[1]<th:
        sn=r[2]; 
        print(f"{f['id'][:5]} {r[3]} {f['value']} || {f['context'][:110]} || {sn[60:200]}")
