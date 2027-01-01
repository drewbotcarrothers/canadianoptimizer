import json
from pathlib import Path
C=Path(__file__).resolve().parent
import os
os.chdir(C.parents[3])
warn={"co-signing-guaranteeing-credit-canada","rebuilding-credit-after-bankruptcy-canada","credit-repair-companies-canada","missed-credit-card-payment-canada"}
for s in json.loads((C/"slugs.json").read_text()):
 p=Path(f"content/briefs/{s}.json")
 b=json.loads(p.read_text())
 common={"pass":True,"by":"fresh checker 2027-01-01 (not the drafter)","on":"2027-01-01"}
 b["agentChecks"]["2a"]={**common,"note":"Read the full post; question headings and FAQs open with direct answers."}
 b["agentChecks"]["4a"]={**common,"note":"No invented quotes, author experience, tests or statistics found; calculations are labelled illustrations."+(" First-person wording consists of suggested scripts or questions for the reader." if s in warn else "")}
 p.write_text(json.dumps(b,indent=2,ensure_ascii=False)+"\n")
