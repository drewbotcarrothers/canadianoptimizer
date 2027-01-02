import re,glob,sys
from pathlib import Path
C=Path("qa/figs/2027-01-02/checker")

def source(n):
 files=[p for p in (C/"pages").glob(f"{int(n):02d}-*.txt") if not p.name.endswith(".full.txt")]
 t=files[0].read_text()
 # The government page has a survey popup before the article.
 marker="Close: Website survey (escape key)"
 if marker in t:
  t=t.split(marker,1)[1]
 t=t.split("Page details")[0]
 lines=[]
 for l in t.splitlines():
  l=re.sub(r"\s+"," ",l).strip()
  if l: lines.append(l)
 return files[0].name+"\n"+"\n".join(lines)

if __name__=="__main__":
 for n in sys.argv[1:]:
  print("===== SOURCE",n)
  print(source(n))
