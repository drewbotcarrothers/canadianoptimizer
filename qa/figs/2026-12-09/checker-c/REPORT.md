# Independent source check, 2026-12-09 part C

Checker: cloud checker 2026-12-09 c (fresh, not the drafter). Pages re-read 2026-12-09 with headless Chrome (puppeteer-core against system Chrome). FSRA's fact sheet PDF was downloaded in that session (HTTP 200, `application/pdf`) and converted with `pdftotext`. Curl to these hosts returned HTTP 403. Every URL below returned HTTP 200. Fetch time, final URL and status are in `pages/*.url`. Text is in `pages/*.txt`.

No dead links.

## ontario-auto-insurance-accident-benefits-changes

**Verdict: PASS**

Figures: 206 rows. Sourced 153, all match. Derived 11, all match (recomputed in `recheck.py`: 52000/52 = 1000, 0.70 × 1000 = 700, 700 − 500 = 200, min(200, 400) = 200, 78000/52 = 1500, 0.70 × 1500 = 1050, min(1050, 1000) = 1000). Example 42, all match. Forty-one sit in the labelled illustration or the paragraph that follows it. One is the caption's review date, December 9, 2026, which is not a regulator statistic. Distinct sources in the log: 6. `figures.mjs check --date 2026-12-09` PASS (log: `figures-check.log`).

Sources re-read today, all HTTP 200:

| Page | What was confirmed |
|---|---|
| Ontario Regulation 34/10 | Consolidation period July 1, 2026. e-Laws currency date November 27, 2026. Subsection 2 (1.0.1) optional offer of Parts II, IV, V and VI on or after July 1, 2026 (O. Reg. 383/24). Renewal rule in (1.0.2), mid-term change in (1.0.3), four-group limit in (1.0.4). Medical ceilings: $3,500 minor injury, $65,000 and $1,000,000 combined, attendant care $3,000 / $6,000, all for accidents on or after June 3, 2019. Optional medical menu $130,000, $1,000,000, $2,000,000. Paragraphs 1 and 2 of subsection 28 (1) revoked. Income formula 70 per cent, $185 floor after 104 weeks, $2,500 accountant-report cap. Section 8 prints C × 0.02 × D, D the lesser of 35 and the years qualified. Section 9 factors 1.0, 0.8, 0.6, 0.3 over 208 weeks. |
| FSRA industry changes page | As of July 2026, medical, rehabilitation and attendant care remain mandatory and other accident benefits are optional. Forms list includes OCF-19 (Application for Determination of Catastrophic Impairment, status Complete) and OPCF 47R titled "Optional accident benefits coverage & priority of payment". |
| FSRA standard-policy page | New policy on or after July 1, 2026: only medical, rehabilitation and attendant care are mandatory. |
| FSRA customize page | Still prints the older standard-amount lines ($65,000 / $130,000 / $1,000,000 / $2,000,000 medical menu; caregiver $250 + $50; housekeeping $100; income replacement "70 percent of gross income up to $400 per week" with $600, $800, $1,000; death $25,000 / $10,000 and funeral $6,000, with the higher option $50,000 / $20,000 / $8,000; dependant care $75 + $25). One sentence says optional benefits are for policies entered into "after July 1, 2026". A later sentence on the same page says "on or after". The post follows the regulation's "on or after" and reports the "after" sentence as that page's wording. |
| FSRA fact sheet PDF | Buying or renewing on or after July 1, 2026: optional benefits can be chosen. Existing policies renew with the same coverage and limits unless the customer agrees in writing. Who is covered for newly optional benefits changes July 1, 2026 regardless of renewal. Essential medical, rehabilitation and attendant care "will continue to be included in all auto insurance policies". Newly optional list matches the post. Limits "vary by insurer". Four covered groups match subsection 2 (1.0.4). |
| FSRA insurer Q&A, updated as of October 14, 2026 | No time limit on renewing pre-July 2026 coverages until the customer agrees in writing. Buy-back answer: a renewing customer who opts out "will be subject to the post-July 2026 coverages, limits, and bundles available." Caregiver and housekeeping table matches the post. Default quote must be the all-impairment option. Lower-limit example is income replacement of $300 a week, and current limits must still be offered. Nine new optional coverages; one all-nine bundle "does not deliver on the policy intent to offer more choice." OPCF 47R is not required on July 1, 2026 for a policy already in force. |

Mismatches found and fixed:

1. The post said the section 8 equation was an image the text fetch did not reproduce. Today's text fetch prints `C × 0.02 × D`, with C and D defined, including the cap of 35. The post now quotes that line. New sourced row `0.02`.
2. Cost of examinations (section 25) was described as sitting in Part IV. It is in Part IV.1, which subsection 2 (1.0.1) does not name, and it is not one of the four benefits in section 20.1. The post no longer calls it Part IV, and it still does not treat examinations as optional.
3. The Q&A buy-back answer was paraphrased as "cannot treat the opt-out as a temporary switch they can reverse back onto the old menu." The Q&A does not use those words. It says a renewing customer who opts out will be subject to the post-July 2026 coverages, limits and bundles available. The post now uses that wording.
4. Section 19 (3) was summarized as applying "if the higher optional medical benefits have not been purchased." The $3,000 / $6,000 pair is the cap when paragraph 4 or 5 of subsection 28 (1) has not been purchased. Paragraph 3 (the $130,000 option) does not lift that monthly cap. The post now names paragraphs 4 and 5.
5. The economic-loss cap on attendant care was limited to a family member or friend. Section 19 (3) applies to any provider who does not provide the care in the course of the work they ordinarily do for pay. The post now says that, and still names a family member or friend as included.
6. One illustration quotient, $1,000 = 52,000 / 52, was logged as an example. It is recomputed as derived.
7. The Q&A says insurers are encouraged to ensure that all drivers are listed on the vehicle or the policy to support clarity and transparency. The post had said the point was "so the list is not a surprise." It now uses the Q&A's wording. The premium sentence now says the premium for each optional coverage or bundle should be clear on the quote, which is the Q&A's sentence. The accelerated-filing sentence now says all existing limits are offered to new business. The OPCF 47R sentence now says the endorsement is added for a mid-term change before renewal, or when the policy renews.
8. The disclaimer and the table caption now say "Reviewed December 9, 2026", as the Sources list already did.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A, 0 FAIL. Report verdict "PASS (manual items open)".

- Item 6 N/A: family `core`, `money: false`. Not a money page. Agent check 6a recorded: no offers and no picks.
- Item 14 MANUAL: Lighthouse is not run by the checklist. The post adds no scripts or embeds beyond the template. Not a FAIL under CONTENT-QA.
- Item 20 N/A: family `core` is not a programmatic family.
- Items 2a and 4a PASS.

Hero: PASS. `public/images/blog/ontario-auto-insurance-accident-benefits-changes.png` is 1024×1024 JPEG data under the `.png` name, 270,719 bytes, IPTC `trainedAlgorithmicMedia` present. Silver sedan, door open, blank plate, snowy residential street, no people, no readable text, no banknotes or coins. The grille has an unlettered circular mark, not a readable badge.

Nothing left unresolved. No premium saving is printed on any page read today, and the post still does not state one. e-Laws currency date is still November 27, 2026.

## direct-compensation-property-damage-ontario

**Verdict: PASS**

Figures: 94 rows. Sourced 57, all match. Derived 13, all match (recomputed in `recheck.py`: 8000 × 0.5 = 4000, 8000 × 0 = 0, 8000 − 500 = 7500, 4000 − 500 = 3500). Example 24, all match. Twenty-three are the $8,000 repair and the shares taken from it. One is the caption's review date, December 9, 2026, which is not a regulator statistic. Distinct sources in the log: 4. `figures.mjs check --date 2026-12-09` PASS.

Sources re-read today, all HTTP 200:

| Page | What was confirmed |
|---|---|
| Insurance Act, s. 263 | Currency date November 27, 2026. Consolidation period from January 1, 2026 to the currency date. Subsections (1), (2), (3), (4), (5), (5.1), (6), (7), (8), (9) and (10) match the post, including the June 22, 1990 non-application ("the 22nd day of June, 1990"), same-owner, contents carried for reward, and damage the insured causes to their own car while driving another automobile. The amending citation on (2.2) and (2.3) is 2021, c. 40, Sched. 14, s. 4. The in-force line is in a collapsed amendment footnote, not in `innerText`: `2021, c. 40, Sched. 14, s. 4 - 01/01/2024`. That is January 1, 2024. The footnote text is appended to `pages/act.txt`. |
| Regulation 668, Fault Determination Rules | Consolidation from October 17, 2018. Currency date November 27, 2026. Diagrams are illustrative only. Section 3 ignores weather, road conditions, visibility, pedestrians and the point of contact. Section 4 (2) is the 100-versus-not-at-fault override, deemed 50 per cent. Section 6 (2) rear impact is 0 / 100. Section 9 (3) chain reaction is 0 / 50 and 0 / 100. Section 10 (2) same-direction sideswipe on the centre line is 50 / 50. Section 10 (5) is 25 / 75. Section 12 (5), opposite directions, left turn across the oncoming car, is 0 / 100. |
| Regulation 664 | Consolidation period July 1, 2026. Currency date November 27, 2026. Section 5.2 is the written election and the revocation notice, and it does not say revocation restores collision. Section 8 is the insurer-to-insurer indemnity for contents damage over $20,000. Section 8.1 prescribes Ontario Automobile Policy 1 and Ontario Policy Form 4 for subsection 263 (5.1). Subsection 14.1 (2) paragraph 2 names $500 for contracts issued or renewed on or after September 1, 2010 unless the contract provides a different amount. |
| FSRA standard-policy page | Direct compensation conditions match the post. Some policies have no direct-compensation deductible and a deductible can be added. "Effective January 2024, you may elect not to claim" it, and opting out may not be the best option. No dollar saving is printed. |

Mismatches found and fixed:

1. Several statutory figures were logged as examples, so they were not tied to a source URL: the section 4 (2) 100 and 50 per cent override, Regulation 668's own number in the table caption, Regulation 664's number, the $20,000 contents threshold, the section 6 (2) 100 per cent assignment in the FAQ, and the FAQ's $500 / September 1, 2010 rule. They are now sourced to the regulation that prints them. The $8,000 repair and the shares computed from it stay examples or derived.
2. The opening of the illustration section stated the whole-repair / half / nothing split before it said the split was this page's reading. It now says "On this page's reading" in that first sentence. The Act still does not print the multiplication. Subsection 263 (2) recovers "as though the insured were a third party" and subsection (3) bases recovery on the insured's degree of fault. The dollar table remains labelled as this page's arithmetic.
3. The deductible section called $500 "the classification amount." Subsection 14.1 (2) calls it the amount of the reduction. The post now says that. The disclaimer and the table caption now say "Reviewed December 9, 2026", as the Sources list already did.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A, 0 FAIL. Report verdict "PASS (manual items open)".

- Item 6 N/A: family `how-to`, not a money page. Agent check 6a recorded.
- Item 14 MANUAL: Lighthouse is not run by the checklist. The post adds no scripts. Not a FAIL.
- Item 20 N/A: family `how-to` is not a programmatic family.
- Items 2a and 4a PASS. Closest overlap is `lower-car-insurance-canada` at 0.6% (item 5) and sister-site check passed (item 15).

Hero: PASS. `public/images/blog/direct-compensation-property-damage-ontario.png` is 1024×1024 JPEG data under the `.png` name, 297,953 bytes, IPTC `trainedAlgorithmicMedia` present. Two sedans, plates out of frame, wet street, maple leaves, no people, no readable text, no badges with lettering, no banknotes or coins.

Nothing left unresolved. No opt-out premium is printed, and the post still does not state one. Section 5.2 (3) allows a notice of revocation and does not say the notice restores collision. The post still does not fill that gap.

## Commands

- `npm ci` exit 0.
- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` exit 0. 1,986 sister URLs. Log: `sisters.log`.
- `npm run content:check -- --date 2026-12-09 --out out --sisters content/sisters.json` exit 0. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.

## Not verified

Lighthouse was not run. Item 14 stays MANUAL on both posts. That is the checklist's own MANUAL, not a failed fetch and not a number this pass could not tie to a page.
