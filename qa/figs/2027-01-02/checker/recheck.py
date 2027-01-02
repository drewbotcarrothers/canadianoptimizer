#!/usr/bin/env python3
"""Independent arithmetic and source verification for 2027-01-02. Use --stamp to save."""
import json,re,sys,os,datetime as dt
from pathlib import Path
from decimal import Decimal as D, ROUND_HALF_UP
from bs4 import BeautifulSoup

C=Path(__file__).resolve().parent
ROOT=C.parents[3]
os.chdir(ROOT)
sys.path.insert(0,str(C))
from view_source import source

DATE="2027-01-02"
VERIFIER="fresh checker 2027-01-02 (not the drafter)"
slugs=json.loads((C/"slugs.json").read_text())
urls=json.loads((C/"urls.json").read_text())

def d(x): return D(str(x))
def cent(x): return d(x).quantize(D("0.01"),rounding=ROUND_HALF_UP)
calc={}
def add(p,items):
 calc.setdefault(p,{})
 for i,(v,f) in items.items():
  calc[p][i]=(v,f)
def c(v,f): return (v,f)

add(1,{
3:c(6000+4000,"6000 + 4000"),
5:c(3000/2,"3000 / 2"),
6:c(6000/10000*100,"6000 / 10000 × 100"),
7:c(4000/10000*100,"4000 / 10000 × 100"),
8:c(3000*.6,"3000 × 60%"),
9:c(3000*.4,"3000 × 40%"),
11:c(6000-1500,"6000 − 1500"),
12:c(4000-1500,"4000 − 1500"),
15:c(6000-1800,"6000 − 1800"),
16:c(4000-1200,"4000 − 1200"),
18:c((3000+500)*.6,"(3000 + 500) × 60%"),
19:c((3000+500)*.4,"(3000 + 500) × 40%"),
20:c(6000-(3000+500)*.6,"6000 − (3000 + 500) × 60%"),
21:c(4000-(3000+500)*.4,"4000 − (3000 + 500) × 40%"),
25:c(500+450,"500 + 450"),
26:c(500+450-800,"500 + 450 − 800"),
30:c(70000+50000,"70000 + 50000"),
32:c(70000+50000-100000,"70000 + 50000 − 100000"),
})
add(2,{
4:c(16-4,"16 − 4"),
5:c(16*12,"16 × 12"),
6:c(16*3,"16 × 3"),
7:c(4*12,"4 × 12"),
8:c(16*3+4*12+20,"16 × 3 + 4 × 12 + 20"),
9:c(16*12-(16*3+4*12+20),"16 × 12 − (16 × 3 + 4 × 12 + 20)"),
10:c(4*12+20,"4 × 12 + 20"),
})
def date(days):
 x=dt.date(2027,3,3)+dt.timedelta(days=days)
 return x.strftime("%B %-d, %Y")
add(3,{
4:c(1600-1200,"1600 − 1200"),
6:c(1600-1200-145,"1600 − 1200 − 145"),
8:c(1600-1200-145-180,"1600 − 1200 − 145 − 180"),
11:c(1600-1200-210-180,"1600 − 1200 − 210 − 180"),
13:c(1200+210+180+40-1600,"1200 + 210 + 180 + 40 − 1600"),
21:c(date(-10),"March 3, 2027 − 10 days"),
23:c(date(90),"March 3, 2027 + 90 days"),
26:c(320-230,"320 − 230"),
})
interest=cent(d(300)*d(".21")*10/365)
add(4,{
7:c(5*12,"5 × 12"),
8:c(5*3,"5 × 3"),
10:c(5*3*3,"5 × 3 × 3"),
13:c(5*2*12,"5 × 2 × 12"),
15:c(5*4*12,"5 × 4 × 12"),
22:c(interest,"round(300 × 21% × 10 / 365)"),
24:c(interest+5,"round(300 × 21% × 10 / 365) + 5"),
26:c(300*.21,"300 × 21%"),
32:c(1400-120,"1400 − 120"),
})
add(5,{
4:c(400*6,"400 × 6"),
8:c(5*6,"5 × 6"),
9:c(5*4*6,"5 × 4 × 6"),
10:c(3*6,"3 × 6"),
11:c(2*2*6,"2 × 2 × 6"),
12:c(5*6+3*6,"5 × 6 + 3 × 6"),
13:c(5*4*6+3*6+2*2*6,"5 × 4 × 6 + 3 × 6 + 2 × 2 × 6"),
14:c(d(162)/2400*100,"162 / 2400 × 100"),
15:c(d(48)/2400*100,"48 / 2400 × 100"),
20:c(250-100,"250 − 100"),
})

def simulate(order,budget):
 bal=[d(1000),d(4000),d(5000)]
 rates=[d(".06"),d(".24"),d(".12")]
 minimum=[d(25),d(100),d(125)]
 ints=[d(0),d(0),d(0)]
 paid=d(0); cleared=[None]*3; month=0; first=None
 while any(b>0 for b in bal):
  month+=1
  assert month<1000
  for j in range(3):
   it=cent(bal[j]*rates[j]/12)
   ints[j]+=it; bal[j]+=it
  remaining=d(budget)
  for j in range(3):
   pay=min(bal[j],minimum[j],remaining)
   bal[j]-=pay; remaining-=pay; paid+=pay
  for j in order:
   pay=min(bal[j],remaining)
   bal[j]-=pay; remaining-=pay; paid+=pay
  for j in range(3):
   if bal[j]==0 and cleared[j] is None: cleared[j]=month
  if month==1: first=list(bal)
 assert paid==10000+sum(ints)
 return {"interest":ints,"total":sum(ints),"cleared":cleared,"months":month,"paid":paid}
snow=simulate([0,1,2],450); aval=simulate([1,2,0],450)
snow550=simulate([0,1,2],550); aval550=simulate([1,2,0],550)
assert snow550["months"]==aval550["months"]
v6={
0:c(snow["total"]-aval["total"],"snowball total interest − avalanche total interest"),
4:c(d(6)/12,"6 / 12"),
8:c(d(24)/12,"24 / 12"),
12:c(d(12)/12,"12 / 12"),
14:c(1000+4000+5000,"1000 + 4000 + 5000"),
15:c(25+100+125,"25 + 100 + 125"),
18:c(1000*.06/12,"1000 × 6% / 12"),
19:c(4000*.24/12,"4000 × 24% / 12"),
20:c(5000*.12/12,"5000 × 12% / 12"),
21:c(450-(25+100+125),"450 − (25 + 100 + 125)"),
22:c(25+200,"25 + 200"),
23:c(1000+5-225,"1000 + 5 − 225"),
24:c(4000+80-100,"4000 + 80 − 100"),
25:c(100+200,"100 + 200"),
26:c(4000+80-300,"4000 + 80 − 300"),
27:c(1000+5-25,"1000 + 5 − 25"),
28:c(aval["cleared"][0],"avalanche simulation: store account cleared"),
29:c(snow["cleared"][1],"snowball simulation: credit card cleared"),
30:c(aval["cleared"][1],"avalanche simulation: credit card cleared"),
31:c(snow["cleared"][2],"snowball simulation: personal loan cleared"),
32:c(aval["cleared"][2],"avalanche simulation: personal loan cleared"),
39:c(sum(snow["interest"]),"sum of snowball interest"),
40:c(sum(aval["interest"]),"sum of avalanche interest"),
41:c(snow["paid"],"sum of snowball payments"),
42:c(aval["paid"],"sum of avalanche payments"),
43:c(snow["total"]-aval["total"],"snowball total interest − avalanche total interest"),
46:c(snow550["months"],"both simulations with $550 monthly budget"),
47:c(snow550["total"],"snowball simulation interest with $550 monthly budget"),
48:c(aval550["total"],"avalanche simulation interest with $550 monthly budget"),
}
for j in range(3):
 v6[33+2*j]=c(snow["interest"][j],f"snowball simulation interest, debt {j+1}")
 v6[34+2*j]=c(aval["interest"][j],f"avalanche simulation interest, debt {j+1}")
assert snow["cleared"][0]==5 and min(aval["cleared"])==16
add(6,v6)

v7={}
for amount,start in [(100,18),(300,20),(500,24),(1000,28),(1500,32)]:
 fee=d(amount)/100*14
 pct=cent(fee/1800*100)
 if amount!=100:
  v7[start]=c(fee,f"{amount} / 100 × 14")
  v7[start+1]=c(amount+fee,f"{amount} + {amount} / 100 × 14")
  v7[start+2]=c(pct,f"{amount} / 100 × 14 / 1800 × 100")
 else:
  v7[17]=c(amount+fee,"100 + 14")
  v7[18]=c(pct,"14 / 1800 × 100")
v7.update({
36:c(500+500*.14,"500 + 500 × 14%"),
45:c(1800-570,"1800 − 570"),
46:c(1650-(1800-570),"1650 − (1800 − 570)"),
48:c(d(420)/100*14,"420 / 100 × 14"),
49:c(d(70)+d(420)/100*14,"70 + 420 / 100 × 14"),
59:c(650-250,"650 − 250"),
61:c(250-100,"250 − 100"),
65:c(d(150)/100*14,"150 / 100 × 14"),
66:c(d(650)/100*14,"650 / 100 × 14"),
})
add(7,v7)
assert cent(d(100)*d(".35")*14/365)==d("1.35") or abs(100*.35*14/365-1.35)<.02

add(8,{
4:c(12000*.6,"12000 × 60%"),
5:c((12000+1200)*.6,"(12000 + 1200) × 60%"),
7:c(d(12000-7200)/2,"(12000 − 7200) / 2"),
10:c(12000+1200,"12000 + 1200"),
11:c(12000*.6+2400,"12000 × 60% + 2400"),
12:c((12000+1200)*.6+2400,"(12000 + 1200) × 60% + 2400"),
13:c(12000+1200+600,"12000 + 1200 + 600"),
14:c(12000-(7200+2400),"12000 − (7200 + 2400)"),
15:c(12000-(7920+2400),"12000 − (7920 + 2400)"),
17:c(12000-7200,"12000 − 7200"),
21:c(400*12,"400 × 12"),
22:c(50*12,"50 × 12"),
23:c((400+50)*12,"(400 + 50) × 12"),
})
add(9,{
8:c(1350-800,"1350 − 800"),
9:c(cent(d(1350)/800),"1350 / 800"),
11:c(22*104-800,"22 × 104 − 800"),
12:c(cent(d(22*104)/800),"22 × 104 / 800"),
14:c(30*52,"30 × 52"),
15:c(30*52/12,"30 × 52 / 12"),
19:c(1200/6,"1200 / 6"),
24:c(25*13,"25 × 13"),
25:c(25*36,"25 × 36"),
26:c(25*78,"25 × 78"),
27:c(25*78-900,"25 × 78 − 900"),
33:c(25*26,"25 × 26"),
39:c(25*(78-36),"25 × (78 − 36)"),
44:c(15*26,"15 × 26"),
})
A=d(3000)+3000*d(".24")
B=d(3000)+3000*d(".12")
CC=d(3000)+3000*d(".12")*3+240
add(10,{
4:c(4200-2850,"4200 − 2850"),
5:c(3300-2850,"3300 − 2850"),
7:c(650-(3300-2850),"650 − (3300 − 2850)"),
10:c(650-(3300-2850)-50,"650 − (3300 − 2850) − 50"),
12:c(200-50+25,"200 − 50 + 25"),
13:c(650-(200-50+25),"650 − (200 − 50 + 25)"),
16:c(3000*d(".24"),"3000 × 24% × 1"),
17:c(A,"3000 + 3000 × 24%"),
19:c(3000*d(".12"),"3000 × 12% × 1"),
20:c(B,"3000 + 3000 × 12%"),
22:c(3000*d(".12")*3,"3000 × 12% × 3"),
23:c(CC,"3000 + 3000 × 12% × 3 + 240"),
27:c(A/12,"3720 / 12"),
30:c(B/12,"3360 / 12"),
33:c(CC/36,"4320 / 36"),
34:c(CC-B,"4320 − 3360"),
})

# Manually reviewed passages from the live primary sources.
evidence={
1:["A set of owners (e.g., a couple) will receive $100,000 for all their joint accounts combined. For each set of different owners, they will receive an additional $100,000 in coverage."],
3:["If you’re dealing with a federally regulated bank or credit union , they can’t charge you: more than $10 in NSF fees when your account doesn’t have enough money for a payment NSF fees more than once per account in a period of two business days NSF fees when the amount of your overdraft is less than $10"],
7:["Monthly fees are usually about $5.","The maximum fee is generally $5.","The annual interest rate for overdraft protection is typically around 21% or 22%.",
   "18 years old: Alberta, Saskatchewan, Manitoba, Ontario, Quebec and Prince Edward Island",
   "19 years old: British Columbia, New Brunswick, Nova Scotia, Newfoundland and Labrador, Yukon, Northwest Territories and Nunavut"],
9:["They usually take 30 to 90 days to update information on your credit report."],
10:["The bank must do this at least 30 days before the change takes effect.","Opened an account by phone? You have 14 business days to close it, free of charge."],
11:["They must do this at least 10 days before the withdrawal unless you waive or shorten the notice period.",
    "You usually have 90 calendar days from the date the funds come out of your account to report the problem."],
13:["Your bank automatically sets this amount to $100."],
14:["Banks must deal with your complaint and provide you with a written final response within 56 days after they receive it."],
15:["For example, suppose a $50 prepaid card has an activation fee of $4.95. The actual amount of money on the card is $45.05."],
16:["sending a notice to the most recent address provided at least 30 days before the change takes effect",
    "displaying a notice on their website for at least 60 days before the change takes effect"],
18:["You may borrow up to $1,500 and you may have up to 62 days to pay it back.",
    "In provinces where there are payday loan regulations: the maximum cost of borrowing is $14 for each $100 you borrow the payday lender may charge a one-time fee of $20 for a dishonoured cheque",
    "In other provinces and territories, the maximum cost of borrowing is equal to the criminal interest rate of 35%. This means if you borrow money for 2 weeks, it costs you approximately $1.35 for each $100.",
    "You need $300 for household repairs. You get a $300 payday loan for 2 weeks. Over the 2-week period, you’ll pay $42 in charges, which is equivalent to a yearly interest rate of 365%.",
    "You borrow $300 for 14 days. A payday loan costs $14 per $100 that you borrow. This is the same as an annual interest rate of approximately 365%.",
    "Line of credit $5.92","Overdraft protection on a chequing account $7.42","Cash advance on a credit card $7.65","Payday loan $42.00"],
21:["This promotional rate only applies for a specific period, usually 6 to 18 months."],
27:["If you are an individual and your total debts do not exceed $250,000 (not including debts such as a mortgage secured by your principal residence)"],
30:["$800 at a retail store, or","$1,350 with the “same as cash” option with a rent to own company",
    "Suppose they ask you to pay $22 per week for 104 weeks. In this case the sofa would cost you $2,288 ($22 × 104).",
    "This is normally within 90 or 120 days of your purchase."],
}

def norm(t): return re.sub(r"\s+"," ",t).strip()

pages={}
for p in (C/"pages").glob("*.url"):
 meta=p.read_text().splitlines()
 pages[meta[0]]=(p,"\n".join(meta))

def contains_value(passage,value):
 v=value.rstrip(",")
 return re.search(r"(?<![\d,.])"+re.escape(v)+r"(?!\d|\.\d)",passage) is not None

summary={}; failures=[]; details={}
for n,s in enumerate(slugs,1):
 fp=Path(f"content/figures/{s}.json")
 log=json.loads(fp.read_text())
 before=json.loads((C/"figures-before"/f"{s}.json").read_text())["figures"]
 assert len(before)==len(log["figures"])
 raw=Path(f"src/data/nov2026/p-{s}.ts").read_text()
 body=raw.split("<h2>Sources</h2>")[0]
 sources=raw.split("<h2>Sources</h2>")[1].split("</ul>")[0]
 soup=BeautifulSoup(body.split("const content")[-1],"html.parser")
 counts={k:{"match":0,"mismatch":0} for k in ["sourced","derived","example"]}
 details[s]=[]
 for i,f in enumerate(log["figures"]):
  assert f["value"]==before[i]["value"],(s,i,f,before[i])
  ok=False; note=""
  if f["kind"]=="sourced":
   url=f["sourceUrl"]; sn=urls.index(url)+1
   live=False
   if url in pages:
    _,meta=pages[url]
    live="\nstatus=200\n" in "\n"+meta+"\n" and f"fetched={DATE}" in meta
   text=norm(source(sn))
   opts=[e for e in evidence.get(sn,[]) if e in text and contains_value(e,f["value"])]
   if n==7 and f["value"]=="$100":
    if i==11: opts=[e for e in opts if "35%" in e]
    else: opts=[e for e in opts if "maximum cost of borrowing is $14" in e]
   ok=live and bool(opts) and url in sources and url in body
   note=(f"Live primary source read {DATE} states: "+" ".join(opts)) if ok else "Could not confirm value in the cited live primary source and post citation."
  elif f["kind"]=="derived":
   if i in calc.get(n,{}):
    result,formula=calc[n][i]
    if isinstance(result,str):
     ok=result==f["value"]
    else:
     actual=d(f["value"].replace("$","").replace(",","").replace("%","").strip())
     expected=d(str(result)) if not isinstance(result,float) else d(str(round(result,6)))
     ok=abs(actual-expected)<d("0.000001")
    note=f"Independent calculation: {formula} = {result}; post shows {f['value']}."
   else: note="No independent calculation recorded."
  elif f["kind"]=="example" and f["value"]=="January 2, 2027":
   fetched=[re.search(r"fetched=(\S+)",txt).group(1) for _,txt in pages.values()]
   ok=bool(fetched) and all(x.startswith(DATE) for x in fetched)
   note="Actual source-review date, not an illustrative financial amount. Confirmed against today's live source fetch timestamps."
  elif f["kind"]=="example":
   target=lambda x:re.sub(r"[^a-z0-9$%]","",x.lower())
   ctx=target(f["context"])
   found=[]
   for el in soup.find_all(["p","li","tr","h2","h3","div","strong","caption"]):
    et=target(el.get_text(" ",strip=True))
    if ctx and ctx in et and f["value"].rstrip(",") in el.get_text(" ",strip=True):
     found.append((len(et),el))
   if found:
    el=min(found,key=lambda x:x[0])[1]
    pieces=[el.get_text(" ",strip=True)]
    table=el.find_parent("table")
    if table:
     cap=table.find("caption")
     if cap: pieces.append(cap.get_text(" ",strip=True))
    parent=el.find_parent(class_="example-box")
    if parent: pieces.append(parent.get_text(" ",strip=True))
    for prev in el.find_all_previous(["p","div","h2","strong","caption"],limit=40):
     if prev.name=="h2": break
     if prev.name=="div" and "example-box" not in (prev.get("class") or []):continue
     pieces.append(prev.get_text(" ",strip=True))
    ok=bool(re.search(r"illustrat|example|hypothetical"," ".join(pieces),re.I))
   note="Illustrative input or repetition within a passage labelled as an example or illustration; disclaimer also identifies examples." if ok else "Could not confirm example label."
  else: note="Unclassified figure."
  status="match" if ok else "mismatch"
  counts.setdefault(f["kind"],{"match":0,"mismatch":0})[status]+=1
  details[s].append({"index":i,"id":f["id"],"kind":f["kind"],"value":f["value"],"status":status,"note":note})
  if not ok: failures.append({"post":s,"index":i,"kind":f["kind"],"value":f["value"],"context":f["context"],"note":note})
  if "--stamp" in sys.argv:
   if f["kind"]=="sourced": f["asOf"]=DATE
   f["verify"]={"status":status,"checkedOn":DATE,"verifier":VERIFIER,"note":note}
 if "--stamp" in sys.argv:
  original=fp.read_text()
  fp.write_text(json.dumps(log,indent=2,ensure_ascii=("\\u" in original))+"\n")
 used=[u for u in urls if u in sources]
 summary[s]={"counts":counts,"sources":len(used),"source_statuses":{u:re.search(r"status=(\S+)",pages[u][1]).group(1) if u in pages else "missing" for u in used}}
 print(s+": "+" ".join(f'{k}={v["match"]}/{v["match"]+v["mismatch"]}' for k,v in counts.items())+f"; sources={len(used)}")

(C/"recheck-results.json").write_text(json.dumps({"date":DATE,"summary":summary,"failures":failures,"details":details},indent=2,ensure_ascii=False)+"\n")
for f in failures: print("MISMATCH",json.dumps(f,ensure_ascii=False))
if failures: sys.exit(1)
