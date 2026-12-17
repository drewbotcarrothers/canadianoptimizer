#!/usr/bin/env python3
"""2026-12-17 checker manual overrides after stamp.py (reviewed by hand)."""
import json
from pathlib import Path
WT=Path(__file__).resolve().parents[4]
U46='https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t5-slips/t5-statement-investment-income-slip-information-individuals.html'
KEEP_U46={('25','For a 2025 return, box 11 goes on lines 12010 and 12000'):"u46 prints 'Report as income the amount shown in box 11 on lines 12010 and line 12000' and 'the amount shown in box 25 on line 12000'; the auto re-point to the 5000-D1 'Box 25 of all T4PS slips' line was wrong.",
          ('19','Boxes 14, 17, 18, 19 and 30 are blank in this illustration'):"box numbers named in a labelled illustration; the boxes are listed on u46 (the cited CRA T5 page); auto re-point to 5000-G reverted.",
          ('30','Boxes 14, 17, 18, 19 and 30 are blank in this illustration'):"box numbers named in a labelled illustration; listed on u46 (the cited CRA T5 page); auto re-point to the 5000-D1 chart reverted."}
p=WT/'content/figures/t5-slip-explained-canada.json'; d=json.loads(p.read_text())
n=0
for f in d['figures']:
    for (v,c),why in KEEP_U46.items():
        if f['value']==v and f['context'].startswith(c):
            f['sourceUrl']=U46; f['sourceName']='Canada Revenue Agency'
            f['verify']['note']='manual review 2026-12-17: '+why; n+=1
p.write_text(json.dumps(d,indent=2,ensure_ascii=False)+'\n'); print('overrides',n)
