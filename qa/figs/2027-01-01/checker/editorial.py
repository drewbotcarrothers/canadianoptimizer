import json,re,html
from pathlib import Path
C=Path("qa/figs/2027-01-01/checker")
slugs=json.loads((C/"slugs.json").read_text())
us=r"\b(color\w*|favor\w*|center\w*|check(?:s)? (?:mailed|written)|jewelry|defense|gray|labor|neighbor\w*|behavior\w*|organiz\w*|recogniz\w*|prioritiz\w*|realiz\w*|analyz\w*|minimiz\w*|maximiz\w*|canceling|canceled|traveling|traveled|fulfill\w*|enroll\w*|installment\w*|license|program(?:s)?)\b"
for s in slugs:
 raw=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 body=raw.split("<h2>Sources</h2>")[0]
 text=html.unescape(re.sub("<[^>]+>"," ",body))
 words=re.findall(r"\b(?:I|I'm|I've|my|me|we|our|us|always|never|automatically|guarantee\w*|most people|many people)\b",text)
 spell=sorted(set(m.group(0) for m in re.finditer(us,text,re.I) if not m.group(0).lower().startswith("program")))
 b=json.load(open(f"content/briefs/{s}.json"))
 after=raw.split("<h2>Sources</h2>")[1]
 reviews=re.findall(r"reviewed ([^<]+)</li>",after)
 cta=re.findall(r'<div class="cta-section">(.*?)</div>',after,re.S)
 nonq=[]
 for m in re.finditer(r"<h([23])[^>]*>(.*?)</h\1>\s*(.{0,160})",body,re.S):
  if m.group(2).endswith("?") and not m.group(3).startswith("<p"):
   nonq.append(m.group(2))
 print("==",s)
 print("money",b.get("money"),"offers",b.get("offers"),"ebook",b.get("ebook"),"date",b.get("publishDate"),"reviews",set(reviews),len(reviews))
 print("words",sorted(set(words)),"spelling",spell,"nonp",nonq,"offer markers",re.findall(r"data-offer[^ >]*",raw))
 print("cta",re.sub("<[^>]+>"," ",cta[0]).strip() if cta else None)
 quotes=re.findall(r'"([^"\n]{8,})"',text)+re.findall(r"“([^”]+)”",text)
 print("quotes",quotes)
 if any(x.strip()!=json.load(open("content/briefs/"+slugs[0]+".json")).get("x","") for x in []): pass
 d=re.search(r"const disclaimer = (.*)",raw)
 print("disclaimer same",d.group(1)==re.search(r"const disclaimer = (.*)",Path(f"src/data/nov2026/p-{slugs[0]}.ts").read_text()).group(1))
