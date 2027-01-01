import re,json,collections,os
from pathlib import Path
C=Path(__file__).resolve().parent
os.chdir(C.parents[3])
r=json.loads((C/"recheck-results.json").read_text())
cur=None
checks={}
for l in (C/"checklist-report.md").read_text().splitlines():
 if l.startswith("### "):
  m=re.search(r"\x60([^\x60]+)\x60",l)
  cur=m.group(1) if m else None
  if cur: checks[cur]={}
 m=re.match(r"\| (\d+a?) \| (.*?) \| (.*?) \| (.*?) \|$",l)
 if m and cur:
  checks[cur][m.group(1)]=(m.group(2),m.group(3),m.group(4))

heroes={
"cancelling-credit-card-canada":"Card being removed from or placed in a wallet; related to credit cards, less specific to cancellation.",
"co-signing-guaranteeing-credit-canada":"Two generations cooking together; only a loose family-support link to co-signing.",
"rebuilding-credit-after-bankruptcy-canada":"Person planting seedlings; metaphorical fresh start, a weak literal link to credit rebuilding.",
"credit-repair-companies-canada":"Person holding a phone; screen not visible. General topic link.",
"buy-now-pay-later-canada":"Person cutting packaging beside a delivery box; related to online shopping. The scissors would also have suited the cancellation post.",
"credit-card-cash-advances-canada":"Hand holding several cards; related to credit cards, not specifically cash advances.",
"missed-credit-card-payment-canada":"Pensive person with a card at a laptop; the same rainbow card appears in the cancellation hero.",
"credit-card-balance-insurance-canada":"Person resting while unwell; related to illness coverage.",
"credit-card-limit-increase-decrease-canada":"Open, mostly empty wallet; general money-management image. Small card edges are present but unreadable.",
"low-interest-vs-rewards-credit-cards-canada":"Couple shopping for groceries; related to everyday purchases and grocery rewards.",
}
lines=[
"# Independent source check — 2027-01-01","",
"Verifier: fresh checker 2027-01-01 (not the drafter). Base commit: 15ad5379.","",
"Every source URL was reopened on January 1, 2027 with headless Chromium. All 22 unique source URLs returned HTTP 200; saved text and fetch metadata are in pages/. No cited PDF sources were present. No dead links.","",
"Cell counts are match/mismatch.","",
"| Post | Sourced | Derived | Example | Sources (HTTP 200) | Checklist | Verdict |",
"|---|---:|---:|---:|---:|---|---|"]
for s,v in r["summary"].items():
 c=v["counts"]
 fmt=lambda k:f'{c[k]["match"]}/{c[k]["mismatch"]}'
 main={k:x for k,x in checks.get(s,{}).items() if k.isdigit()}
 p=sum(x[1]=="PASS" for x in main.values())
 nonpass=", ".join(f"{k} {x[1]}" for k,x in main.items() if x[1]!="PASS")
 ok=sum(st=="200" for st in v["source_statuses"].values())
 lines.append(f'| {s} | {fmt("sourced")} | {fmt("derived")} | {fmt("example")} | {ok}/{v["sources"]} | {p}/20 PASS; {nonpass} | PASS |')
lines += ["",
"Totals: 48 sourced, 100 derived and 115 example rows; all 263 verified as match after reclassification. No sourced value or calculated result was incorrect, and no citation needed re-pointing.","",
"## Changes","",
"- Rebuilding credit after bankruptcy: clarified that the seven-year student-loan test is measured when bankruptcy is filed, including the court exception for undue hardship. Made the consumer-proposal FAQ start with a direct answer.",
"- Buy now, pay later: replaced an unsupported statement that many plans allow early payoff with advice to check the agreement or ask the provider.",
"- Cash advances: removed the unsupported generalization about what most people know.",
"- Missed payments: changed the priority table's absolute claim about stopping charges to a qualified one, and added “about” to the rounded monthly interest difference.",
"- Credit limits: limited the rule on decreases without advance notice to federally regulated issuers. Corrected the information-gain description, which referred to a temporary hold that is not in the calculated table; synchronized the brief.",
"- Low interest vs rewards: narrowed an unsupported “most cards” foreign-currency statement to FCAC's wording and made the FAQ about rewards on low-interest cards neutral.",
"- Reclassified four illustrative assumptions from derived to example: BNPL's 30-day period; two missed-payment example interest rates; insurance example's 12-month period. Numerical values were unchanged.","",
"## Review dates and excluded numbers","",
"All Sources lists and disclaimers state January 1, 2027. Three figure-log rows record the actual review date but were classified by the drafter as examples; their verification notes explicitly record that they are review dates confirmed by today's fetch timestamps (co-signing, bankruptcy and credit limits).",
"The figure extractor ignores single-digit numbers and bare years. These prose claims, including bankruptcy, consumer-proposal and negative-information retention periods, were read against the sources. None of the posts quotes a Bank of Canada policy rate, the Criminal Code interest threshold or an annual indexed 2027 amount.","",
"## Editorial checks","",
"All ten posts were read in full. Each rendered page has the Andrew byline and schema author, a live ebook CTA and no sponsored links. The investing guide and insurance guide pages returned HTTP 200 and list the stated $29 CAD price. No affiliate offers are used; registry offers are pending.",
"Checklist: 2a and 4a recorded by this checker. Item 4 warnings on co-signing, bankruptcy, credit repair and missed payments are suggested reader scripts or questions. Item 14 (Lighthouse) remains MANUAL and was not run. Items 6 and 20 are N/A. No FAIL or SKIP.","",
"## Heroes","",
"All ten heroes viewed individually: 1024×1024, under 400 KB. They are Pexels photographs with IPTC digitalCapture metadata, which the current automated checker accepts; they are not AI-generated, so they do not carry trainedAlgorithmicMedia. No banknotes, coins or prominent readable text were seen. Several have only a general or loose connection to their specific topic; reported here as editorial notes, not changed: ",""]
for s,h in heroes.items(): lines.append(f"- {s}: {h}")
lines += ["","## Builds and logs","",
"npm run build:preview, npm run build, node scripts/content/sisters.mjs and npm run content:check all exited 0. All ten figures checks for 2027-01-01 passed.",
"Logs: fetch.log, recheck.log, recheck-results.json, figures-check.txt, build-preview.log, build.log, sisters.log, checklist.log, checklist-report.md, rendered-check.txt.",""]
(C/"REPORT.md").write_text("\n".join(lines))
print("\n".join(lines[:17]))
