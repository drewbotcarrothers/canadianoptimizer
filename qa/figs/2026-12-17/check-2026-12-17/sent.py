import pickle,json,sys
from pathlib import Path
from collections import OrderedDict
HERE=Path(__file__).resolve().parent; WT=HERE.parents[3]
res=pickle.load(open(HERE/'match.pkl','rb'))
slug=sys.argv[1]
d=json.loads((WT/'content/figures'/f'{slug}.json').read_text())
g=OrderedDict()
for f in d['figures']:
    g.setdefault(f['context'],[]).append(f)
for c,fs in g.items():
    kinds={f['kind'] for f in fs}
    if kinds=={'example'} and '-x' not in sys.argv: continue
    items=[]
    for f in fs:
        r=res.get((slug,f['id']))
        items.append(f"{f['value']}:{f['kind'][0]}"+(f"{r[3]}{'' if r[0]=='FOUND' else '!'}{r[1]:.1f}" if r else ''))
    print('*',c[:400]); print('   ',' | '.join(items))
