import json,re,sys,html
from pathlib import Path
C=Path("qa/figs/2027-01-02/checker")
urls=json.loads((C/"urls.json").read_text())
def compact(s):
 t=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 out=[]
 for i,l in enumerate(t.splitlines(),1):
  if "<h2>Sources</h2>" in l:
   out.append(f"{i}: [Sources, related reading omitted]")
   break
  if l.startswith('<nav aria-label="On this page">'):
   out.append("[TOC omitted]")
  if not l.strip(): continue
  out.append((i,l))
 # remove toc
 cleaned=[]
 skip=False
 for x in out:
  if isinstance(x,str):
   cleaned.append(x); continue
  i,l=x
  if i<=2: continue
  if l.startswith('<nav aria-label'):
   skip=True
  if skip:
   if "</nav>" in l: skip=False
   continue
  def repl(m):
   u=html.unescape(m.group(1))
   if u in urls: return f"[{urls.index(u)+1}]"
   return ""
  l=re.sub(r'<a href="([^"]+)"[^>]*>',repl,l)
  if "<tr" in l:
   l=re.sub(r'</t[dh]>\s*<t[dh][^>]*>',' | ',l)
  l=re.sub(r'<h([23])[^>]*>',lambda m:"#"+m.group(1)+" ",l)
  l=re.sub(r'<li>','- ',l)
  l=re.sub(r'<caption>','CAPTION: ',l)
  l=re.sub(r'<[^>]+>','',l)
  l=html.unescape(l).strip()
  if l: cleaned.append(f"{i}: {l}")
 return "\n".join(str(x[0])+": "+x[1] if isinstance(x,tuple) else x for x in cleaned)

if __name__=="__main__":
 for s in sys.argv[1:]:
  print("=====",s)
  print(compact(s))
