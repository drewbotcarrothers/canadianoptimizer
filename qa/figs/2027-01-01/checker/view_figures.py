import json,sys
from pathlib import Path
C=Path("qa/figs/2027-01-01/checker")
slugs=json.loads((C/"slugs.json").read_text())
urls=json.loads((C/"urls.json").read_text())
for arg in sys.argv[1:]:
 s=slugs[int(arg)-1]
 print("=====",s)
 for i,f in enumerate(json.load(open(f"content/figures/{s}.json"))["figures"]):
  src=urls.index(f["sourceUrl"])+1 if f.get("sourceUrl") else "-"
  extra={k:v for k,v in f.items() if k not in ["id","value","context","kind","sourceUrl","sourceName","asOf","derivedFrom","verify"] and v}
  print(f'{i} {f["kind"][0]} {f["value"]} src={src} | {f["context"]}' + (f' | extra={extra}' if extra else '') + (f' | deps={f["derivedFrom"]}' if f.get("derivedFrom") else ''))
