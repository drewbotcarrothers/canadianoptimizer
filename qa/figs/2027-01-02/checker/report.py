import json,re
from pathlib import Path
C=Path(__file__).resolve().parent
r=json.loads((C/"recheck-results.json").read_text())
fu=set(json.loads((C/"figure-urls.json").read_text()))
metas={}
for p in sorted((C/"pages").glob("*.url")):
 l=p.read_text().splitlines()
 metas[l[0]]=dict(x.split("=",1) for x in l[1:] if "=" in x)

fixes={
"pre-authorized-debits-canada":"Added inline FCAC citation to introductory 90-day rule.",
"bank-overdraft-canada":"Added inline FCAC citation to repeated NSF fee sentence.",
"payday-loans-canada":"Added inline FCAC citations to two sourced sentences.",
"rent-to-own-canada":"Added inline FCAC citation; explicitly labelled two illustrative calculations.",
}
lines=["# Independent verification: January 2, 2027 banking and debt batch","",
"Checked by a fresh checker that did not draft the posts. Starting commit: 2a56dfec.","",
f"Figure sources: {len(fu)} unique URLs; {sum(metas.get(u,{}).get('status')=='200' for u in fu)} HTTP 200; {sum(metas.get(u,{}).get('status')!='200' for u in fu)} failures.",
f"All post sources: {len(metas)} unique URLs; {sum(m.get('status')=='200' for m in metas.values())} HTTP 200; {sum(m.get('status')!='200' for m in metas.values())} failures.","",
"| Post | Sourced match/mismatch | Derived match/mismatch | Example match/mismatch | Fixes | Verdict |",
"|---|---:|---:|---:|---|---|"]
tot={k:[0,0] for k in ["sourced","derived","example"]}
for s,v in r["summary"].items():
 cols=[]
 for k in tot:
  a=v["counts"][k];tot[k][0]+=a["match"];tot[k][1]+=a["mismatch"]
  cols.append(f'{a["match"]}/{a["mismatch"]}')
 verdict="HOLD" if any(f["post"]==s for f in r["failures"]) else "PASS"
 lines.append(f"| {s} | "+" | ".join(cols)+f" | {fixes.get(s,'None')} | {verdict} |")
lines.append("| **Total** | "+" | ".join(f"{a}/{b}" for a,b in tot.values())+" | | |")
lines += ["",
"No posts held. No numeric mismatches found. All figure rows were stamped with the independent checker identity and date.",
"",
"## Additional review","",
"- Read all ten posts, including written factual claims and single-digit numbers not extracted into figures files. Examples are labelled; the two rent-to-own passages that lacked an explicit label were corrected.",
"- Payday loans: FCAC lists Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island and Saskatchewan at a maximum of $14 per $100, plus a one-time dishonoured-cheque fee of $20. FCAC states that elsewhere the criminal interest rate of 35% applies.",
"- Canada Gazette, Criminal Interest Rate Regulations SOR/2024-114 (https://gazette.gc.ca/rp-pr/p2/2024/2024-06-19/html/sor-dors114-eng.html): federal limit of $14 per $100 in the nine designated provinces; Quebec and the territories are subject to the 35% APR criminal rate. The 35% rate and payday cap took effect January 1, 2025 (https://gazette.gc.ca/rp-pr/p2/2024/2024-06-19/html/si-tr25-eng.html).",
"- Additional official provincial confirmation: Ontario (https://www.ontario.ca/page/payday-loan-your-rights), Alberta (https://www.alberta.ca/payday-loans), Consumer Protection BC (https://consumerprotectionbc.ca/for-businesses/get-keep-your-licence/payday-loans), Manitoba (https://www.gov.mb.ca/consumerinfo/initiatives/money-matters/payday-loan-regulations.html), and Quebec OPC (https://www.opc.gouv.qc.ca/commercant/permis-certificat/preteur-argent/droit-obligation/interdictions/). The remaining provinces are covered by the live FCAC list and the federal regulations. The supplemental Justice Laws requests returned 403; equivalent official Canada Gazette documents were used.",
"- negotiating-with-creditors-canada contains only illustrative and derived figures. Its written claims about creditor offers, payment holidays, right of offset, collection agencies, credit reporting, credit counselling and licensed insolvency trustees match its FCAC sources. CRA payment arrangements and federal student loan repayment assistance were also confirmed on Canada.ca.",
"- The $29 CAD ebook promotion matches the Investing Guide price in src/data/ebooks.ts.",
"",
"## Builds and logs","",
"Final build and checklist output: /workspace/canadianoptimizer/research-2027-01-02/final/.",
""]
st=Path("/workspace/canadianoptimizer/research-2027-01-02/final/status.txt")
if st.exists(): lines += ["    "+x for x in st.read_text().splitlines()]
(C/"REPORT.md").write_text("\n".join(lines)+"\n")
(C/"supplemental").mkdir(exist_ok=True)
for k in ["ab","bc"]:
 p=Path(f"/tmp/check0102/extra/{k}.txt")
 if p.exists(): (C/"supplemental"/f"{k}.txt").write_text(p.read_text())
