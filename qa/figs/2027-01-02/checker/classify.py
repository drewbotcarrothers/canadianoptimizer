# Read-only classification audit adapted for the 2027-01-02 banking and debt batch.
import json, sys
from collections import Counter
from pathlib import Path
R=Path('/workspace/canadianoptimizer/wt-check-2027-01-02')
C=R/'qa/figs/2027-01-02/checker'
TODAY='2027-01-02'
bad=0
for slug in json.loads((C/'slugs.json').read_text()):
 d=json.loads((R/f'content/figures/{slug}.json').read_text())
 counts=Counter()
 for f in d['figures']:
  kind=f['kind']; counts[kind]+=1
  problems=[]
  if kind not in ('sourced','derived','example'): problems.append('unclassified')
  if kind=='sourced' and (not f.get('sourceUrl') or not f.get('sourceName')): problems.append('missing source')
  if kind=='derived' and not (f.get('derivedFrom') or f.get('verify',{}).get('note')): problems.append('missing formula')
  if problems:
   bad+=1; print('PROBLEM',slug,f['id'],problems)
 if d.get('publishDate')!=TODAY:
  bad+=1; print('WRONG DATE',slug,d.get('publishDate'))
 print(slug,dict(counts))
print('classification problems',bad)
sys.exit(1 if bad else 0)
