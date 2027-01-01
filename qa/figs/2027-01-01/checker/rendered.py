import json,re
from pathlib import Path
from bs4 import BeautifulSoup
C=Path(__file__).resolve().parent
import os
os.chdir(C.parents[3])
out=[]
for s in json.loads((C/"slugs.json").read_text()):
 candidates=[Path(f"out/blog/{s}/index.html"),Path(f"out/blog/{s}.html")]
 p=next((p for p in candidates if p.exists()),None)
 if not p:
  out.append(f"{s}: MISSING rendered page"); continue
 soup=BeautifulSoup(p.read_text(),"html.parser")
 text=soup.get_text(" ",strip=True)
 books=sorted(set(a["href"] for a in soup.select('a[href^="/ebooks/"]')))
 authors=[]
 def walk(x):
  if isinstance(x,dict):
   if x.get("@type")=="BlogPosting":
    a=x.get("author")
    authors.append(a.get("name") if isinstance(a,dict) else a)
   for v in x.values(): walk(v)
  elif isinstance(x,list):
   for v in x: walk(v)
 for sc in soup.select('script[type="application/ld+json"]'):
  try: walk(json.loads(sc.string or sc.get_text()))
  except Exception: pass
 sponsored=len(soup.select('a[rel~="sponsored"]'))
 out.append(f"{s}: byline={'By Andrew' in text}; schema authors={authors}; ebooks={books}; reviewed={'reviewed January 1, 2027' in text}; sponsored links={sponsored}")
(C/"rendered-check.txt").write_text("\n".join(out)+"\n")
print("\n".join(out))
