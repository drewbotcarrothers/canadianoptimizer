import sys,io,contextlib
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
from view import compact
from view_source import source
import json

C=Path(__file__).parent
mode=sys.argv[1]
args=sys.argv[2:]
chunks=[]
text=""
for a in args:
 t=("===== "+a+"\n")
 if a.startswith("p"):
  slugs=json.loads((C/"slugs.json").read_text())
  raw=compact(slugs[int(a[1:])-1])
  t+="\n".join(l for l in raw.splitlines() if not any(l.startswith(f"{i}:") for i in [3,4,6]))
 elif a.startswith("s"):
  raw=source(a[1:])
  t+=raw.split("\n",1)[1]
 else:
  t+=Path(a).read_text()
 if len(text)+len(t)>9000 and text:
  chunks.append(text); text=""
 text+=t+"\n"
if text: chunks.append(text)

# Split oversized chunks at line boundaries
final=[]
for c in chunks:
 cur=""
 for l in c.splitlines(True):
  if len(cur)+len(l)>9000 and cur:
   final.append(cur);cur=""
  cur+=l
 if cur: final.append(cur)
out=Path("/tmp/co-chunks");out.mkdir(exist_ok=True)
for i,c in enumerate(final,1):
 (out/f"{mode}-{i}.txt").write_text(c)
print(len(final),"chunks", [len(c) for c in final])
