import json, subprocess, shutil
from pathlib import Path

ROOT=Path(__file__).resolve().parents[4]
C=Path(__file__).resolve().parent
import os
os.chdir(ROOT)

edits={
"rebuilding-credit-after-bankruptcy-canada":[
 ("student loans if you stopped being a student less than seven years ago",
  "student loans if you filed for bankruptcy less than seven years after you stopped being a student (unless a court reduces that period for undue hardship)"),
 ("A consumer proposal and a bankruptcy have different reporting periods.",
  "Not necessarily; a consumer proposal is still recorded on your credit report, and the two processes have different reporting periods."),
],
"buy-now-pay-later-canada":[
 ("Many plans let you pay early, but check your agreement for how early payments are applied and whether any fees remain.",
  "Whether you can pay off a buy now, pay later plan early depends on your agreement. Check the agreement or ask the provider how early payments are applied and whether any fees remain."),
],
"credit-card-cash-advances-canada":[
 ("Most people know that taking cash from an ATM with a credit card is expensive. Fewer realize that sending a wire transfer, buying a money order or using a cheque mailed by the card issuer may be treated the same way.",
  "Taking cash from an ATM with a credit card is expensive. Sending a wire transfer, buying a money order or using a cheque mailed by the card issuer may be treated the same way."),
],
"missed-credit-card-payment-canada":[
 ("Stops further charges and collection activity",
  "May prevent further charges and collection activity"),
 ("a difference of $16.67 per month.",
  "a difference of about $16.67 per month."),
],
"credit-card-limit-increase-decrease-canada":[
 ("An issuer can decrease your limit without advance notice and disclose it on your next statement.",
  "A federally regulated issuer can decrease your limit without advance notice and disclose it on your next statement."),
 ("A calculated table showing how the same balance produces different utilization after an increase, a decrease or a temporary hold,",
  "A calculated table showing how the same balance produces different utilization after an increase, a decrease or a partial repayment,"),
],
"low-interest-vs-rewards-credit-cards-canada":[
 ("Most cards apply a foreign currency conversion charge to purchases in other currencies; check each agreement",
  "Purchases outside Canada usually involve a foreign currency conversion charge; check each agreement"),
 ("Some low-interest cards offer limited rewards, but many focus on the lower rate. Check the information box",
  "Whether a low-interest card offers rewards depends on the card. Check the information box"),
],
}

# FCAC wording for foreign currency says users apply an exchange rate and a foreign currency conversion charge.
edits["low-interest-vs-rewards-credit-cards-canada"][0]=(
 "Most cards apply a foreign currency conversion charge to purchases in other currencies; check each agreement",
 "When you use a card outside Canada, the issuer applies an exchange rate and a foreign currency conversion charge; check each agreement")

backup=C/"figures-before"
backup.mkdir(exist_ok=True)
for s in json.loads((C/"slugs.json").read_text()):
 dest=backup/f"{s}.json"
 if not dest.exists():
  shutil.copy(f"content/figures/{s}.json",dest)

for s, pairs in edits.items():
 p=Path(f"src/data/nov2026/p-{s}.ts")
 t=p.read_text()
 for a,b in pairs:
  if a not in t:
   if b in t: continue
   raise SystemExit(f"Missing text in {s}: {a}")
  t=t.replace(a,b)
  bp=Path(f"content/briefs/{s}.json")
  bt=bp.read_text()
  if a in bt: bp.write_text(bt.replace(a,b))
 p.write_text(t)
 print("edited",s,len(pairs))

# Preserve classifications for rows whose context changes.
from difflib import SequenceMatcher
for s in edits:
 before=json.loads((backup/f"{s}.json").read_text())["figures"]
 r=subprocess.run(["npm","run","content:figures","--","extract",s],capture_output=True,text=True)
 print(r.stdout.strip())
 if r.returncode: raise SystemExit(r.stderr)
 fp=Path(f"content/figures/{s}.json")
 after=json.loads(fp.read_text())
 oldids={f["id"] for f in before}
 newids={f["id"] for f in after["figures"]}
 used=set()
 for i,f in enumerate(after["figures"]):
  if f["id"] in oldids: continue
  candidates=[]
  for j,o in enumerate(before):
   if o["id"] in newids or j in used or o["value"]!=f["value"]: continue
   candidates.append((SequenceMatcher(None,o["context"],f["context"]).ratio(),j,o))
  if not candidates: raise SystemExit(f"No prior row: {s} {f}")
  score,j,o=max(candidates,key=lambda x:x[0])
  if score<.65: raise SystemExit(f"Weak match {score}: {s} {f}")
  used.add(j)
  after["figures"][i]={**o,"id":f["id"],"context":f["context"]}
  print("remapped",s,f["value"])
 fp.write_text(json.dumps(after,indent=2,ensure_ascii=False)+"\n")
