import json,re,html
from pathlib import Path
slugs="cancelling-credit-card-canada co-signing-guaranteeing-credit-canada rebuilding-credit-after-bankruptcy-canada credit-repair-companies-canada buy-now-pay-later-canada credit-card-cash-advances-canada missed-credit-card-payment-canada credit-card-balance-insurance-canada credit-card-limit-increase-decrease-canada low-interest-vs-rewards-credit-cards-canada".split()
C=Path("qa/figs/2027-01-01/checker")
(C/"slugs.json").write_text(json.dumps(slugs,indent=2)+"\n")
allu={}
per={}
for s in slugs:
 t=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 src=t.split("<h2>Sources</h2>")[1].split("</ul>")[0]
 ss=[html.unescape(u) for u in re.findall(r'href="([^"]+)"',src)]
 ext=set(html.unescape(u) for u in re.findall(r'https?://[^\s"<>\')]+',t))
 fs=json.load(open(f"content/figures/{s}.json"))["figures"]
 fu=set(f["sourceUrl"] for f in fs if f.get("sourceUrl"))
 for u in list(ss)+sorted(ext)+sorted(fu):
  if u not in allu: allu[u]=len(allu)+1
 per[s]=ss
 extra=(ext|fu)-set(ss)
 if extra: print("EXTRA",s,extra)
 print(s,len(ss))
(C/"urls.json").write_text(json.dumps(list(allu),indent=2)+"\n")
(C/"post-sources.json").write_text(json.dumps(per,indent=2)+"\n")
for u,i in allu.items(): print(i,u)
