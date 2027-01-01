#!/usr/bin/env python3
"""Independent arithmetic and source verification for 2027-01-01. Run with --stamp to save verify fields."""
import json, re, sys, os
from pathlib import Path
from decimal import Decimal as D, ROUND_HALF_UP

C=Path(__file__).resolve().parent
ROOT=C.parents[3]
os.chdir(ROOT)
sys.path.insert(0,str(C))
from view_source import source

DATE="2027-01-01"
VERIFIER="fresh checker 2027-01-01 (not the drafter)"
slugs=json.loads((C/"slugs.json").read_text())
urls=json.loads((C/"urls.json").read_text())

def cent(x):
 return D(str(x)).quantize(D("0.01"),rounding=ROUND_HALF_UP)

calc={}
def add(p, items):
 calc.setdefault(p,{}).update(items)

total=6000+4000
u=lambda b,l: D(b)/D(l)*100
add(1,{
3:(total,"6000 + 4000"),
5:(u(800,total),"800 / (6000 + 4000) × 100"),
6:(u(800,4000),"800 / 4000 × 100"),
8:(u(2000,total),"2000 / 10000 × 100"),
9:(u(2000,4000),"2000 / 4000 × 100"),
11:(u(600,total),"600 / 10000 × 100"),
12:(u(600,4000),"600 / 4000 × 100"),
13:(u(2000,total),"2000 / 10000 × 100"),
14:(u(2000,4000),"2000 / 4000 × 100"),
})
surplus=4200-3700
add(2,{
3:(surplus,"4200 − 3700"),
6:(surplus,"4200 − 3700"),
8:(surplus-420,"4200 − 3700 − 420"),
9:(D(420)/surplus*100,"420 / (4200 − 3700) × 100"),
10:(420*6,"420 × 6 months"),
11:(surplus-420,"4200 − 3700 − 420"),
})
add(3,{
10:(300*12,"300 × 12 months; allocations: 300×3 + 300 + (200+100)×8"),
13:(u(100,500),"100 / 500 × 100"),
})
assert 300*3+300+(200+100)*8==3600
add(4,{
4:(0*12,"DIY fees: 0 per month × 12"),
6:(6000-400*12,"6000 − 400 × 12"),
8:(400-90,"400 − 90"),
9:(90*12,"90 × 12"),
10:(6000-(400-90)*12,"6000 − (400 − 90) × 12"),
13:(400-90,"400 − 90"),
14:(150+90*12,"150 + 90 × 12"),
15:(6000-((400-90)*12-150),"6000 − ((400 − 90) × 12 − 150)"),
16:(400*12,"400 × 12"),
})
plans=[(160,4,1),(360,6,2),(240,4,3)]
def due(m):
 return sum(D(price)/n for price,n,start in plans if start<=m<start+n)
payments=sum(n for _,n,_ in plans)
add(5,{
5:(D(160)/4,"160 / 4"),
7:(D(360)/6,"360 / 6"),
9:(D(240)/4,"240 / 4"),
17:(sum(p for p,_,_ in plans),"160 + 360 + 240"),
18:(due(3),"March: 160/4 + 360/6 + 240/4"),
20:(payments,"4 + 6 + 4 payments"),
21:(payments*1,"(4 + 6 + 4) × $1"),
27:(3*30,"3 months × 30 days"),
28:(cent(D(1200)*D(".35")*90/365),"1200 × 35% × 90 / 365"),
30:(D(30),"Illustrated 30-day period stated directly in the example; retained as a labelled illustration input"),
31:(cent(D(800)*D(".35")*30/365),"800 × 35% × 30 / 365"),
})
for idx,m in zip(range(11,16),range(2,7)):
 calc[5][idx]=(due(m),f"Sum of illustrated instalments active in month {m}")
assert sum(due(m) for m in range(1,13))==760

fee=5+D(500)*D(".05")
interest=lambda amount,rate,days: cent(D(amount)*D(rate)*days/365)
add(6,{
14:(fee,"5 + 500 × 5%"),
15:(interest(500,".22",14),"500 × 22% × 14 / 365"),
16:(fee+interest(500,".22",14),"30 + round(500 × 22% × 14 / 365)"),
17:(fee+interest(500,".22",90),"30 + round(500 × 22% × 90 / 365)"),
20:(interest(500,".10",14),"500 × 10% × 14 / 365"),
21:(interest(500,".10",90),"500 × 10% × 90 / 365"),
24:(fee,"5 + 500 × 5%"),
25:(fee+interest(500,".22",14),"30 + 4.22"),
26:(fee,"5 + 500 × 5%"),
28:(fee/100*100,"30 / 100 × 100"),
36:(260-60,"260 − 60"),
38:(D(260-60)*1500/(1500+500),"(260 − 60) × 1500 / (1500 + 500)"),
39:(D(260-60)*500/(1500+500),"(260 − 60) × 500 / (1500 + 500)"),
})
mi=lambda rate:D(4000)*D(rate)/12
add(7,{
6:(mi(".21")*3,"4000 × 21% / 12 × 3"),
10:(mi(".21")*3+25,"4000 × 21% / 12 × 3 + 25"),
14:(cent(mi(".20")),"4000 × 20% / 12"),
15:(cent(mi(".25")),"4000 × 25% / 12"),
16:(cent(mi(".25")-mi(".20")),"4000 × (25% − 20%) / 12; displayed rounded amounts differ by one cent from their subtraction"),
})
premiums=[(3000-500*m)/D(100)*D(".90") for m in range(6)]
ins={9:(premiums[0],"3000 / 100 × 0.90"),
20:(sum(premiums),"Sum of six illustrated monthly premiums"),
23:(3000/D(100)*D(".90")*12,"3000 / 100 × 0.90 × 12"),
29:(D(3000)*D(".10"),"3000 × 10%"),
30:(D(3000)*D(".10")*6,"3000 × 10% × 6"),
31:(D(3000)-D(3000)*D(".10")*6,"3000 − 300 × 6")}
for m in range(1,6):
 idx=10+(m-1)*2
 ins[idx]=(3000-500*m,f"3000 − 500 × {m}")
 ins[idx+1]=(premiums[m],f"(3000 − 500 × {m}) / 100 × 0.90")
add(8,ins)

lim={}
for start,limit,balance in [(7,4000,1200),(11,6000,1200),(15,6000,2400),(19,2000,1200),(23,4000,600)]:
 lim[start]=(u(balance,limit),f"{balance} / {limit} × 100")
 lim[start+1]=(limit-balance,f"{limit} − {balance}")
add(9,lim)

rewards=D(12000)*D(".015")
low={
5:(rewards,"12000 × 1.5%"),
7:(rewards,"12000 × 1.5% − 0 interest − 0 fee"),
23:((rewards+60)/(D(".20")-D(".12")),"(180 + 60) / (20% − 12%)"),
26:((D(".20")-D(".12"))*100,"20% − 12%"),
}
for idx,val,formula in [
(10,D(1000)*D(".20"),"1000 × 20%"),
(11,D(1000)*D(".20")-rewards,"1000 × 20% − 180"),
(12,D(1000)*D(".12"),"1000 × 12%"),
(13,D(1000)*D(".12")+60,"1000 × 12% + 60"),
(15,D(3000)*D(".20"),"3000 × 20%"),
(16,D(3000)*D(".20")-rewards,"3000 × 20% − 180"),
(17,D(3000)*D(".12"),"3000 × 12%"),
(19,D(5000)*D(".20"),"5000 × 20%"),
(20,D(5000)*D(".20")-rewards,"5000 × 20% − 180"),
(21,D(5000)*D(".12"),"5000 × 12%"),
(22,D(5000)*D(".12")+60,"5000 × 12% + 60"),
]:
 low[idx]=(val,formula)
add(10,low)
assert D(3000)*D(".12")+60==420
assert 2027+6==2033 and 2027+7==2034 and 2027+14==2041
assert min(2027+3,2025+6)==2030 and min(2031+3,2027+6)==2033

# Manually reviewed evidence passages, by source number.
evidence={
1:["This usually takes about 30 days."],
3:["Try to use less than 30% of your total credit limit."],
4:["Equifax: credit accounts paid in full stay on your report as long as they’re open. Closed accounts stay on your report for up to 10 years",
   "TransUnion: information stays on your report for up to 20 years, even if you close the account",
   "If you declare bankruptcy more than once, credit bureaus keep the information on your credit report for 14 years."],
5:["For example, the interest rate for regular purchases may be 19%, but it may be 22% for cash advances.",
   "Federally regulated financial institutions must provide a minimum 21-day grace period.",
   "Suppose you have $90 left until you reach your credit limit. You buy gas with your credit card. The gas retailer places a $100 temporary hold on your card until you finish filling up. It costs you $20 to fill up.",
   "Merchants may add a surcharge to your transaction for using your credit card (except in Quebec). Your purchase may cost you up to 2.4% more."],
6:["Suppose you regularly carry a balance on your credit card. You want to pay off your balance of $4,000 in one year.",
   "Current standard card $4,000 21% $0 $472 $4,472",
   "Low interest rate card $4,000 9% $50 $199 $4,249",
   "Generally, the low interest rate will apply for a limited time, usually 6 to 12 months."],
8:["Your monthly premium is $0.95 per $100 you owe, plus applicable sales tax.",
   "The average daily balance is $89,000/31 days in December = $2870.96 plus applicable sales taxes.",
   "$2870.96 x 0.0095 = $27.27",
   "This is usually 10% to 20% of your balance: up to a maximum amount every month for a period of 5 to 10 months, or until you reach a cap on the total amount of benefits",
   "Suppose you have a credit card balance of $1,000.",
   "your balance at the end of 10 months, if you don’t make additional purchases or payments, would be about $414",
   "The review period is often for 20 to 30 days after your coverage starts."],
12:["They must do so at least 30 days before the changes take effect.",
    "when the balance of your chequing or savings account falls below $100 or an amount you’ve set",
    "when the credit available on your credit card or personal line of credit falls below $100 or an amount you’ve set"],
16:["You'll usually have to repay 100% of your debts."],
18:["This rate may be as low as 0% interest.",
    "For example, the interest rate may go from 0% to 35% if you miss the minimum payment due date."],
}

def norm(t):
 return re.sub(r"\s+"," ",t).strip()

pages={}
for p in (C/"pages").glob("*.url"):
 meta=p.read_text().splitlines()
 pages[meta[0]]=(p,"\n".join(meta))

def contains_value(passage,value):
 v=value.rstrip(",")
 return re.search(r"(?<![\d,.])"+re.escape(v)+r"(?!\d|\.\d)",passage) is not None

summary={}
failures=[]
for n,s in enumerate(slugs,1):
 fp=Path(f"content/figures/{s}.json")
 log=json.loads(fp.read_text())
 before=json.loads((C/"figures-before"/f"{s}.json").read_text())["figures"]
 assert len(before)==len(log["figures"])
 raw=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 body=raw.split("<h2>Sources</h2>")[0]
 sources=raw.split("<h2>Sources</h2>")[1].split("</ul>")[0]
 counts={k:{"match":0,"mismatch":0} for k in ["sourced","derived","example"]}
 for i,f in enumerate(log["figures"]):
  assert f["value"]==before[i]["value"],(s,i,f,before[i])
  note=""
  ok=False

  # These are assumptions in labelled illustrations, not calculated results.
  if (n,i) in {(7,3),(7,4),(5,30),(8,22)}:
   f["kind"]="example"

  if f["value"]=="January 1, 2027":
   fetched=[re.search(r"fetched=(\S+)",txt).group(1) for _,txt in pages.values()]
   ok=bool(fetched) and all(x.startswith(DATE) for x in fetched)
   note="Actual source-review date, not an illustrative financial amount. Confirmed against the fetch timestamps of today's saved source pages."
  elif f["kind"]=="sourced":
   url=f["sourceUrl"]
   sn=urls.index(url)+1
   if url in pages:
    _,meta=pages[url]
    live="\nstatus=200\n" in "\n"+meta+"\n" and f"fetched={DATE}" in meta
   else:
    live=False
   text=norm(source(sn))
   opts=[]
   for e in evidence.get(sn,[]):
    if e in text and contains_value(e,f["value"]):
     opts.append(e)
   # Disambiguate repeated numeric values by entity and meaning.
   def choose(sub):
    return [e for e in opts if sub in e]
   if sn==4:
    if "14 years" in f["context"] and f["value"]=="14":
     opts=choose("14 years")
    elif f["value"]=="10": opts=choose("Equifax:")
    elif f["value"]=="20": opts=choose("TransUnion:")
   elif sn==8:
    if "free-look" in f["context"]: opts=choose("free-look")+choose("review period")
    elif "job-loss example" in f["context"]:
     opts=[e for e in opts if "Suppose you have" in e or "end of 10 months" in e]
    elif "if you lose your job" in f["context"]: opts=choose("usually 10%")
   elif sn==12 and f["value"]=="$100":
    if "available credit" in f["context"]: opts=choose("credit available")
    else: opts=choose("chequing or savings")
   elif sn==5 and f["value"]=="22%": opts=choose("cash advances")
   ok=live and bool(opts) and url in sources and url in body
   note=(f"Live primary source read {DATE} states: " + opts[0]) if ok else "Could not confirm value in the cited live primary source and post citation."
  elif f["kind"]=="derived":
   if i in calc.get(n,{}):
    result,formula=calc[n][i]
    actual=D(f["value"].replace("$","").replace(",","").replace("%","").strip())
    expected=D(str(result))
    ok=abs(actual-expected)<D("0.000001")
    note=f"Independent calculation: {formula} = {expected}; post shows {f['value']}."
   else:
    note="No independent calculation recorded."
  elif f["kind"]=="example":
   from bs4 import BeautifulSoup
   soup=BeautifulSoup(body.split("const content")[-1],"html.parser")
   target=lambda x: re.sub(r"[^a-z0-9$%]","",x.lower())
   ctx=target(f["context"])
   found=[]
   for el in soup.find_all(["p","li","tr","h2","h3","div","strong","caption"]):
    et=target(el.get_text(" ",strip=True))
    if ctx and ctx in et and f["value"].rstrip(",") in el.get_text(" ",strip=True):
     found.append((len(et),el))
   ok=False
   if found:
    el=min(found,key=lambda x:x[0])[1]
    pieces=[el.get_text(" ",strip=True)]
    parent=el.find_parent(class_="example-box")
    if parent: pieces.append(parent.get_text(" ",strip=True))
    for prev in el.find_all_previous(["p","div","h2","strong","caption"],limit=30):
     if prev.name=="h2": break
     if prev.name=="div" and "example-box" not in (prev.get("class") or []): continue
     pieces.append(prev.get_text(" ",strip=True))
    ok=bool(re.search(r"illustrat|example|hypothetical"," ".join(pieces),re.I))
   note="Illustrative input or repetition within a passage labelled as an example or illustration; disclaimer also identifies examples." if ok else "Could not confirm example label."
   if (n,i) in {(7,3),(7,4),(5,30),(8,22)}:
    note+=" Reclassified from derived because this is an assumed input, not a calculated result."
  else:
   note="Unclassified figure."

  status="match" if ok else "mismatch"
  counts.setdefault(f["kind"],{"match":0,"mismatch":0})[status]+=1
  if not ok: failures.append({"post":s,"index":i,"kind":f["kind"],"value":f["value"],"context":f["context"],"note":note})
  if "--stamp" in sys.argv:
   if f["kind"]=="sourced": f["asOf"]=DATE
   f["verify"]={"status":status,"checkedOn":DATE,"verifier":VERIFIER,"note":note}
 if "--stamp" in sys.argv:
  original=fp.read_text()
  out=json.dumps(log,indent=2,ensure_ascii=("\\u" in original))+"\n"
  fp.write_text(out)
 used=[u for u in urls if u in sources]
 summary[s]={"counts":counts,"sources":len(used),"source_statuses":{u:re.search(r"status=(\S+)",pages[u][1]).group(1) if u in pages else "missing" for u in used}}
 c=" ".join(f'{k}={v["match"]}/{v["match"]+v["mismatch"]}' for k,v in counts.items())
 print(f"{s}: {c}; sources={len(used)}")

(C/"recheck-results.json").write_text(json.dumps({"date":DATE,"summary":summary,"failures":failures},indent=2,ensure_ascii=False)+"\n")
for f in failures: print("MISMATCH",json.dumps(f,ensure_ascii=False))
if failures: sys.exit(1)
