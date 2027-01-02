import json,re,html,shutil
from pathlib import Path
from collections import Counter
slugs="joint-bank-accounts-canada switching-banks-canada pre-authorized-debits-canada bank-overdraft-canada prepaid-cards-canada debt-snowball-vs-avalanche-canada payday-loans-canada debt-settlement-companies-canada rent-to-own-canada negotiating-with-creditors-canada".split()
C=Path("qa/figs/2027-01-02/checker")
(C/"slugs.json").write_text(json.dumps(slugs,indent=2)+"\n")
(C/"figures-before").mkdir(exist_ok=True)
allu={}
per={}
fuall=set()
for s in slugs:
 shutil.copy(f"content/figures/{s}.json",C/"figures-before"/f"{s}.json")
 t=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 ext=set(html.unescape(u) for u in re.findall(r'https?://[^\s"<>\x27)]+',t))
 fs=json.load(open(f"content/figures/{s}.json"))["figures"]
 fu=set(f["sourceUrl"] for f in fs if f.get("sourceUrl"))
 fuall |= fu
 for u in sorted(fu)+sorted(ext):
  if u not in allu and "canadianoptimizer.com" not in u: allu[u]=len(allu)+1
 per[s]=[u for u in sorted(fu|ext) if u in allu]
 print(s,len(t),dict(Counter(f["kind"] for f in fs)))
(C/"urls.json").write_text(json.dumps(list(allu),indent=2)+"\n")
(C/"figure-urls.json").write_text(json.dumps(sorted(fuall),indent=2)+"\n")
(C/"post-sources.json").write_text(json.dumps(per,indent=2)+"\n")
for u,i in allu.items(): print(i,"F" if u in fuall else "-",u)
