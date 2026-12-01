# Independent source check, 2026-12-01 part A

Checker: cloud checker 2026-12-01 a (fresh, not the drafter).
Posts: `canada-caregiver-credit-canada`, `child-care-expense-deduction-canada`.
Pages were opened on December 1, 2026 with headless Chrome (canada.ca returns an empty body to curl). Saved text and `.url` files are in `pages/`. Arithmetic is in `recheck.py`, which does not call the drafter's `model.py`.

## Verdicts

| Post | Verdict | Figures | Distinct sources in the Sources list | Checklist |
|---|---|---|---|---|
| `canada-caregiver-credit-canada` | **PASS** | 163 sourced, 14 derived, 9 example. All 186 match. | 11 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |
| `child-care-expense-deduction-canada` | **PASS** | 57 sourced, 32 derived, 17 example. All 106 match. | 8 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |

No sourced value was wrong. No derived result changed. The fixes below are citation targets and two sentences that were stronger than the page.

`node scripts/content/figures.mjs check <slug> --date 2026-12-01` passes for both. Logs: `figures-caregiver.log`, `figures-child-care.log`. `npm run build:preview` and `npm run build` exited 0. `node scripts/content/sisters.mjs` fetched 1,972 sister URLs (199 + 115 + 474 + 1,184). Checklist: `checklist-report.md`.

## canada-caregiver-credit-canada

Rows: 163 sourced match, 14 derived match, 9 example match. Sources list: 11 live pages, each reviewed December 1, 2026. Figure `asOf` is 2026-12-01.

### Mismatches found and fixed

The dollars were already the ones on the pages. These rows cited a page that prints the same digits for a different line:

- `$8,601` in "the overview page says up to $8,601 on line 30425" (two rows) was cited to the line 30450 page. That page prints $8,601 for line 30450 and does not put it on line 30425. Re-pointed to the Canada caregiver credit overview, modified 2026-01-20, which still lists "up to $8,601 on line 30425."
- `$2,687` and `18` in that same overview sentence were cited to line 30300 and line 30450. Re-pointed to the overview, which is the sentence being quoted.
- `18` in the line 30425 sentence ("they are 18 or older") and in "an impaired dependant 18 or older eligible for the line 30425 add-on" were cited to line 30450. Re-pointed to the line 30425 page.
- `18` in the paragraph 118(1)(d) sentence was cited to line 30450. Re-pointed to Income Tax Act section 118, current to 2026-11-12, which says the dependant has attained 18 years.
- `18` in the two Ontario eligible-relative sentences was cited to line 30450. Re-pointed to the 2025 Ontario instructions (line 58185).

Prose, narrowed to the page:

- "You do not have to live with every relative you claim on line 30450" is not a sentence on that page. It now says the line 30450 page does not state a rule that the relative has to live with you, and then quotes the residence test the page does state.
- "They tell you to complete line 58185 on the Ontario worksheet" attributed the worksheet instruction to the Ontario instructions. Those instructions state the $26,562 income test and do not mention the worksheet. The line 30450 page says to complete line 58185 on Worksheet ON428. The sentence now says that.

### Drafter flags, re-read today

- Line 30425, modified 2026-09-18, prints no dollar. It says 2025 net income between $8,624 and $28,798, one claim, cannot be split, and complete Schedule 5. The January 20, 2026 overview still says "up to $8,601 on line 30425." The post tells the reader to enter the Schedule 5 result and not to type the overview's dollar onto the line. Left as written.
- Paragraph 118(1)(a), read literally, is the basic personal amount plus (the $2,150 infirmity add-on + the basic personal amount − the spouse's income). Paragraphs (d) and (e) use base dollars $6,883 and $16,163. The line 30300 text version (the interactive questions hide it from the first paint) says net income under the basic personal amount, or under that amount plus $2,687. The indexation table's 2025 caregiver maximums are $18,816 and $17,225, which equal $16,129 + $2,687 and $14,538 + $2,687. The post follows those CRA figures. The Act's base dollars are not used as claim amounts.
- The 2026 and 2027 "reaches zero" amounts are threshold plus maximum: $20,601 + $8,773 = $29,374 and $21,136 + $9,001 = $30,137. The line pages still say tax year 2025. The 2025 zero $28,798 is the one the line 30450 page prints, and it equals $20,197 + $8,601. The table caption says the later zeros are threshold plus maximum. Recomputed in `recheck.py`.
- Schedule 5 PDF and e-text (`5000-s5-25e.pdf`, `5000-s5-25e.txt`) still time out on the canada.ca file CDN (chrome exit 124, 0 bytes). The Schedule 5 HTML page returned HTTP 200 and states no dollars. The post does not quote a Schedule 5 dollar.
- No Ontario caregiver maximum is quoted. The instructions print an income ceiling of $26,562 and tell you the relative must have an impairment. They do not print the credit maximum. Confirmed. Other dollars on that package (adoption, age amount, and so on) are not in the post.
- Revenu Québec's caregiver page returned an error body again ("An error has occurred"). No Quebec dollar is quoted. That page is not in the Sources list.

### Checklist

17 PASS. Non-PASS:

- Item 6, N/A, family core, not a money page.
- Item 14, MANUAL. Lighthouse was not run. The post adds no script or embed beyond the template.
- Item 20, N/A, family core.

### Hero

`public/images/blog/canada-caregiver-credit-canada.png`: 1024×1024, 189,238 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: empty armchair, wool blanket, mug, metal walker, snow through the window. No text, logos, banknotes, coins, screens, or people. The walker and the empty chair are the caregiving subject. No OCR binary was installed (`tesseract` absent). Checklist item 13 PASS.

### Dead links

None of the 11 Sources URLs. All returned HTTP 200. Schedule 5's PDF and e-text timed out; the HTML form page did not.

## child-care-expense-deduction-canada

Rows: 57 sourced match, 32 derived match, 17 example match. Sources list: 8 live pages, each reviewed December 1, 2026. Figure `asOf` is 2026-12-01.

### Mismatches found and fixed

Again, the values were right and the URL was the wrong rule:

- `30425`, `30450`, and `30500` in the supporting-person sentence ("another person ... claiming line 30400, 30425, 30450, or 30500") were cited to the expenses page. That page uses those line numbers for a different rule: the caregiver cannot be a person claimed on them. Re-pointed to the who-is-eligible page, which is the supporting-person test.
- `90` in "The Act uses the same list ... or the 90-day separation" was cited to the who-can-claim page. Re-pointed to section 63, current to 2026-11-12, which says "at least 90 days." The who-can-claim page also says 90 days, and the other `90` row, the one about Part C, stays on that page.

No prose dollar changed. The weekly and two-thirds figures were recomputed from the folio caps and the one-fortieth fraction:

- $8,000 / 40 = $200, $5,000 / 40 = $125, $11,000 / 40 = $275, ($8,000 + $5,000) / 40 = $325.
- Two-thirds of $66,000, $36,000, and $12,000 is $44,000, $24,000, and $8,000.
- 10 × $325 = $3,250. $13,000 − $3,250 = $9,750. $20,000 − $3,250 = $16,750.
- The ordinary and smaller-income deductions are the least of fees, two-thirds, and the caps: $13,000 and $8,000.

The folio states the fraction and the annual caps for 2015 and subsequent years. It does not print $200, $125, $275, or $325. Those stay derived. The folio's own examples (Rhea and Anil, $600 periodic) use different dollars, and the post says so.

### Drafter flags, re-read today

- The 2025 T778 PDF and e-text (`t778-25e.pdf`, `t778-25e.txt`) still time out on the file CDN. The form HTML page returned HTTP 200. The annual caps were read from Folio S1-F3-C1, modified and effective December 9, 2024, which still says $8,000, $5,000, and $11,000 for 2015 and subsequent years. The 2025 line pages point at that folio. Parts A and B (total expenses and the basic limit), Part C (higher-income spouse), and Part D (educational program) are named on the who-can-claim and how-to-claim pages.
- The Act lets a medical doctor or a nurse practitioner certify the infirmity (section 63). The who-can-claim page says "a statement from the attending physician." The post states both. Confirmed.
- Revenu Québec's childcare-credit page returned the same error body. The post quotes only the federal expenses-page sentence about the Quebec basic contribution and does not quote a Quebec rate. Confirmed.
- The word "enrolled" is still avoided in the post because the checklist's US-spelling pattern treats it as a hit. The how-to-claim page says "enrolled." The post says "taking an educational program," which is the same rule. Left as written.

### Checklist

17 PASS. Non-PASS:

- Item 6, N/A, family core.
- Item 14, MANUAL. Lighthouse was not run. The post adds no script or embed beyond the template.
- Item 20, N/A, family core.
- Item 15 PASS with the allowed sister-topic overlap noted by the script: `savingoptimizer.com/child-care-expense-deduction-canada-t778.html`. Text overlap with the other post here is 1.1 percent.

### Hero

`public/images/blog/child-care-expense-deduction-canada.png`: 1024×1024, 146,666 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. Full-size view: daycare mudroom, wooden cubbies, rubber boots, a plain backpack, snow outside. No children, text, logos, coins, or banknotes. The scene is the child-care subject. No OCR binary. Checklist item 13 PASS.

### Dead links

None of the 8 Sources URLs. All returned HTTP 200. The T778 PDF and e-text timed out; the form HTML page did not.

## What could not be verified from the file itself

- Schedule 5 and T778 PDF and e-text bytes. Retried with headless Chrome. The file CDN timed out. The claims those files would have repeated are on the folio, the line pages, and the how-to-claim page, which did load.
- Revenu Québec credit amounts. Both pages returned an error document, so no provincial rate was available to check. None is quoted.
- Lighthouse (checklist item 14).
- OCR. No `tesseract` binary. Heroes were viewed at full size.
- The appropriate-percentage definition that turns the section 118 credit into the lowest rate is not printed on the caregiver page. The post attributes 14.5 percent (2025) and 14 percent (2026) to the rates pages, which do print those as the first federal bracket. Confirmed on `last-year.html` (2025) and `current-year.html` (2026).

## Page status, December 1, 2026

| Page | HTTP | Modified |
|---|---|---|
| Canada caregiver credit overview | 200 | 2026-01-20 |
| Line 30500 | 200 | 2026-09-14 |
| Line 30450 | 200 | 2026-09-14 |
| Line 30425 | 200 | 2026-09-18 |
| Line 30300 | 200 | 2026-01-20 |
| Line 30400 (text version opened; the dollar test is behind that control) | 200 | 2026-01-20 |
| Indexation table | 200 | 2026-11-26 |
| 2025 federal rates (`last-year.html`) | 200 | 2026-06-25 |
| 2026 federal rates (`current-year.html`) | 200 | 2026-06-25 |
| Ontario 2025 instructions, line 58185 | 200 | 2026-01-20 |
| Income Tax Act s. 118 | 200 | Act current to 2026-11-12 |
| Line 21400 who is eligible | 200 | 2026-01-29 |
| Line 21400 expenses | 200 | 2026-01-29 |
| Line 21400 who can claim | 200 | 2026-01-20 |
| Line 21400 how to claim | 200 | 2026-01-20 |
| Form T778 HTML | 200 | 2026-01-23 |
| Folio S1-F3-C1 | 200 | effective December 9, 2024 |
| Income Tax Act s. 63 | 200 | Act current to 2026-11-12 |
| Schedule 5 HTML | 200 | 2026-01-20 |
| Schedule 5 and T778 PDF / e-text | timeout, 0 bytes | — |
| Revenu Québec caregiver and childcare pages | error body | — |
