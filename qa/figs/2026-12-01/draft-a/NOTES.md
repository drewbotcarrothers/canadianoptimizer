# Draft A, 2026-12-01

Drafter notes for the fresh source check. Figures are classified, not stamped `verify.status = match`. Checklist item 3 fails only because verification is still `unverified`. Item 14 is MANUAL (no Lighthouse). Every other item passed on `npm run content:check -- --date 2026-12-01`. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist-report.md`, `sisters.log`.

`src/data/posts.ts` imports `batch20261201APosts` directly so the posts are in the site for the checklist. `batch-2026-12-01.ts` does not exist on this branch. If the orchestrator adds a combiner that also spreads part A, drop the direct import so the posts are not registered twice.

## canada-caregiver-credit-canada

- Title: Canada Caregiver Credit: Who Qualifies and How Much You Can Claim
- Family: core. Category: taxes. Subcategory: credits-deductions
- Words before Sources: 4,169 (checklist). Above the 2,200–3,000 aim because each line's eligibility test is written out.
- Figures: 163 sourced, 14 derived, 9 example (186 rows). Arithmetic in `model.py`.
- Hero: yes. Bright winter living room, empty armchair, wool blanket, mug, metal walker, snow through the window. No people, no text.
- Sources, all reviewed December 1, 2026:
  - CRA Canada caregiver credit page (overview shows modified date 2026-01-20)
  - CRA line 30500 (modified 2026-09-14): flat $2,687 for 2025
  - CRA line 30450 (modified 2026-09-14): up to $8,601, net income under $28,798, split allowed
  - CRA line 30425 (modified 2026-09-18): income between $8,624 and $28,798, cannot split, dollar is Schedule 5
  - CRA line 30300 and line 30400 (modified 2026-01-20): income ceiling rises by $2,687
  - CRA indexation table: 2025, 2026, and 2027 columns
  - CRA 2025 rates (lowest rate 14.5 percent; 29 percent bracket over $177,882; 33 percent over $253,414)
  - CRA 2026 rates (lowest rate 14 percent)
  - CRA 2025 Ontario instructions, line 58185: net income under $26,562. The maximum Ontario dollar is not printed there.
  - Income Tax Act section 118, current to 2026-11-12

Unsure / left for the checker:

- The January 2026 overview page says "up to $8,601 on line 30425." The September 2026 line 30425 page does not repeat that dollar. The indexation row labelled for a dependant spouse or eligible dependant is $2,687, and the $8,601 row is labelled for other infirm dependants 18 or older. The post tells the reader to use Schedule 5 rather than type $8,601 on line 30425.
- Paragraph 118(1)(d) is a maximum minus income above a threshold. Paragraph 118(1)(e) is the excess of that amount over the spouse or eligible-dependant amount. The consolidated Act still prints unindexed base dollars ($2,150, $6,883, $16,163). Those are not used as claim amounts. The post uses the CRA indexed figures.
- Paragraph 118(1)(a), read literally, is the basic personal amount plus (caregiver add-on + basic personal amount − spouse income), which would double the basic personal amount. That reading does not match the CRA indexation maximums ($16,129, or $18,816 with the caregiver add-on). The post follows the line 30300 page and the indexation table, not that literal sum.
- The 2026 and 2027 "reaches zero" figures ($29,374 and $30,137) are threshold plus maximum. The line pages still say tax year 2025, so those two zeros are not printed on a line page.
- The T778-style Schedule 5 PDF did not download (canada.ca file CDN timed out). The reduction examples use the Act's formula with the indexed dollars, which lands on the published $28,798 ceiling.
- Revenu Québec's caregiver page returned an error body, saved as `pages/rq-care.txt`. No Quebec dollar is quoted.
- Ontario's maximum caregiver credit is not on the instructions page, so it is not in the post.

## child-care-expense-deduction-canada

- Title: Child Care Expense Deduction: Limits, Who Claims and What Counts
- Family: core. Category: taxes. Subcategory: credits-deductions
- Words before Sources: 3,845 (checklist).
- Figures: 57 sourced, 32 derived, 17 example (106 rows). Arithmetic in `model.py`.
- Hero: yes. Bright daycare mudroom, wooden cubbies, small rubber boots, a plain backpack, snow outside. No children, no text.
- Sources, all reviewed December 1, 2026:
  - CRA line 21400 who-is-eligible (modified 2026-01-29), tax year 2025, child's net-income ceiling $16,129
  - CRA line 21400 expenses you can claim (modified 2026-01-29), including the Quebec basic contribution sentence
  - CRA line 21400 who can claim (modified 2026-01-20)
  - CRA line 21400 how to claim (modified 2026-01-20)
  - CRA Form T778 page for 2025 (the form exists; the PDF and e-text did not download)
  - Income Tax Folio S1-F3-C1, modified 2024-12-09: caps of $8,000, $5,000, and $11,000 for 2015 and subsequent years; two-thirds test; periodic amount is one-fortieth; earned-income list
  - CRA indexation table: 2026 and 2027 basic personal amount maximums ($16,452 and $16,879) and the child-care/attendant-care thresholds ($3,464 for 2025, $3,533 for 2026, $3,625 for 2027)
  - Income Tax Act section 63, current to 2026-11-12

Unsure / left for the checker:

- The annual caps were not re-read off the 2025 T778 PDF. The file CDN timed out. The folio still says the caps apply for 2015 and subsequent years, and the 2025 line pages point to that folio.
- Weekly limits ($200, $125, $275) and the illustration weekly figure ($325) are one-fortieth of the annual amounts. The folio states the fraction, not those products.
- The Act says a medical doctor or a nurse practitioner may certify the infirmity. The CRA who-can-claim page says "attending physician." The post states both.
- Revenu Québec's childcare-credit page returned an error body (`pages/rq-cc.txt`). The post quotes only the federal sentence about the Quebec basic contribution and does not quote a Quebec rate.
- The checklist's US-spelling list treats the pattern `enrolled?` as a hit on the word "enrolled". The post says "taking an educational program" so item 19 passes. The CRA pages themselves say "enrolled."
