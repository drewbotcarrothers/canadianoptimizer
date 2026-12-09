# Independent source check, 2026-12-09 part c

Checker: cloud checker 2026-12-09 c (fresh, not the drafter). Sources re-read 2026-12-09 (America/Toronto) with headless Chrome. Statute text is the rendered e-Laws page. FSRA dollar tables that sit in collapsed accordions were read from the page's text content and HTML, not from the drafter's notes. The fact sheet is the PDF at `https://www.fsrao.ca/media/29826/download` (165,221 bytes, `%PDF-1.6`), extracted with pypdf after a first response was a 601-byte Cloudflare HTML page.

No source URL returned a dead page. Every saved `.url` file records HTTP 200. `pages/fsra-standard.expanded.txt` is an earlier pass that followed a link onto the customize page. `fsra-standard.txt`, `fsra-standard.full.txt`, and `fsra-standard.url` are the standard-policy page, fetched again without clicking links.

| Post | Verdict |
|---|---|
| ontario-auto-insurance-accident-benefits-changes | **PASS** |
| direct-compensation-property-damage-ontario | **PASS** |

Item 14 is MANUAL on both (Lighthouse is not run by the checklist). CONTENT-QA does not hold a post for that. There is no FAIL and no WARN.

## ontario-auto-insurance-accident-benefits-changes

**PASS.**

Figures after the text fixes and a fresh extract: **155 sourced, 10 derived, 42 example (207 rows). All 207 `verify.status` are `match`, checkedOn `2026-12-09`.** Distinct figure source URLs: 5. Distinct sources in the Sources list, all re-read today: 6 (the industry changes page is cited for the OCF-19 form list and the mandatory/optional split, and it is not the `sourceUrl` of a numeric row).

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`):

- $52,000 / 52 = $1,000; 70% = $700; $700 − $500 = $200; lesser of $200 and a $400 cap = $200.
- $78,000 / 52 = $1,500; 70% = $1,050; lesser of $1,050 and $400 = $400; lesser of $1,050 and $1,000 = $1,000.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. 2a and 4a PASS. 6a recorded in the brief as not a money page (the script does not emit 6a unless `money` is true). Words before Sources: 5,628. Title 71 characters. Hub link is in the hook. Byline Andrew. Disclaimer and the status-table caption say reviewed December 9, 2026. Ebook CTA is `/ebooks/insurance-guide/`, which is a live book.

### Mismatches found and fixed

- Section 8's age-65 formula is in the consolidation's text as `C × 0.02 × D`, with C the pre-adjustment weekly amount before the subsection 7(3) deductions and D the lesser of 35 and the years qualified. The draft said a text fetch had not reproduced the equation. This check's render included the formula, so the post now quotes it instead of saying it was missing. Section 9's factors are 1.0, 0.8, 0.6 and 0.3. The draft's "up to 104 / 156 / 208" was tightened to the table's bands: 52 or more but less than 104, and the same pattern at 104 and 156. The 208-week maximum is in section 9(1)(a).
- Section 20(2) withholds the time limit for a person who sustained a catastrophic impairment, or who is entitled to the paragraph 4 or paragraph 5 benefit. "Is available" was narrowed to "is entitled to."
- The Q&A answer to a buy-back question is: if a renewing customer opts out, they will be subject to the post-July 2026 coverages, limits and bundles available. The draft's "cannot treat the opt-out as a temporary switch" was removed.
- "So the list is not a surprise" was narrowed to listing drivers so coverage is clear. The Q&A says "clarity and transparency."
- "Premium of each optional benefit on its own" was narrowed to FSRA's line that the premium for each optional coverage or bundle should be clear on the quote.
- Dependant care on the customize page is "Not provided" as the standard amount. The option is up to $75 and $25 only with the page's conditions (employed at the accident, not receiving a caregiver benefit, paying extra childcare). Those conditions are now in the sentence.
- The accelerated filing path requires all existing limits to be offered to new business. "All" was added.
- OPCF 47R is not required on July 1, 2026 for a policy effective before that date. The Q&A says it is added for a mid-term change before renewal, or when the policy renews. The sentence now says that.
- Two `$6,000` rows whose sentences are the section 19(3) attendant-care ceiling were pointed at the customize page. That page's `$6,000` is the funeral standard amount. Those rows now point at Ontario Regulation 34/10, which prints `$6,000` per month plus applicable HST for catastrophic attendant care, accidents on or after June 3, 2019.

### Framing that was checked and left

The July 1, 2026 consolidation says income replacement, caregiver, housekeeping, death and funeral amounts are "the amount fixed by the optional benefit." The customize page, in collapsed tables read today, still prints the older standard lines: caregiver $250 / $50, housekeeping $100, income replacement 70 percent of gross income up to $400 a week with $600, $800 and $1,000 increases, death $25,000 / $10,000 and funeral $6,000, with the higher option $50,000 / $20,000 / $8,000. The fact sheet says available limits vary by insurer and does not repeat those dollars. The post reports all three and says the endorsement controls. That framing matches the three pages. One customize sentence says "entered into after July 1, 2026"; the regulation and the fact sheet say "on or after." The post follows the regulation and reports the difference. No premium-saving dollar was added. The Q&A does say the all-impairment premium will be higher than catastrophic-only, which the post already reports as FSRA's comparison, not as a price.

### Length, hero, dead links

Length is 5,628 words before Sources, above the 2,200–3,000 aim. Substance was not cut. Flag only.

Hero `public/images/blog/ontario-auto-insurance-accident-benefits-changes.png`: PASS. 1024×1024, 264 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view is a silver sedan, door open, blank plate, in a snowy Canadian driveway. No readable text, banknotes, coins, or documents. A plain circular grille mark is not readable lettering.

No dead links.

## direct-compensation-property-damage-ontario

**PASS.**

Figures: **53 sourced, 13 derived, 28 example (94 rows). All 94 are `match` on 2026-12-09.** Distinct figure source URLs: 3. Distinct sources in the Sources list, all re-read today: 4. The FSRA standard-policy page is the fourth. It states the consumer conditions, "Effective January 2024," and that some policies have no direct-compensation deductible and that one can be added to lower the premium. The day January 1, 2024 is the e-Laws in-force line, not that FSRA sentence, so the date rows stay on the Act.

Derived rows, recomputed here from the labelled $8,000 repair and Regulation 664's $500: half is $4,000; a 100 per cent fault share is $0; $8,000 − $500 = $7,500; $4,000 − $500 = $3,500. Section 263 says recovery shall be based on the degree of fault. It does not print the multiplication. The post calls the shares a labelled illustration and "this page's reading," in the info-gain line, the table caption, the worked example, the FAQ, and the disclaimer.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. 2a and 4a PASS. Words before Sources: 3,810 (above the 2,200–3,000 aim; not cut). Title 60 characters, under the 75-character limit. The shortened title is the one in the post. Hub link is in the hook.

### Mismatches found and fixed

- The deductible opener called $500 a "classification amount." Section 14.1 is under the risk-classification heading, and subsection 14.1(2) calls $500 "the amount of the reduction" in clause 263(5.1)(b), for contracts issued or renewed on or after September 1, 2010, unless the contract provides a different amount. The sentence now says "amount of the reduction."
- The `50` in "the driver who is 50 per cent at fault, $4,000 minus $500" was sourced to Regulation 664. The 50 per cent is the Fault Determination Rules assignment (section 10(2)). The row now points at Regulation 668. The $500 in that sentence stays on Regulation 664.
- Section 4(2)'s 100 per cent / 50 per cent deeming rule, section 6(2)'s 100 per cent rear impact, and the FAQ's Regulation 664 / $500 / September 1, 2010 citation were tagged example. They state the rule or the regulation, so they are sourced. The $8,000 repair and the $4,000 / $0 / $7,500 / $3,500 shares stay example or derived, and the page labels them as an illustration.

### Rules confirmed and left

Section 263(2) is recovery from the insured's own insurer as though the insured were a third party. Subsection (3) bases that recovery on the insured's degree of fault. Subsection (5) bars an action against the other people involved for the automobile, contents, or loss of use. Subsections (2.2) and (2.3) were added by 2021, c. 40, Sched. 14, s. 4. The in-force line on the e-Laws page is `2021, c. 40, Sched. 14, s. 4 - 01/01/2024`. That line is in the page's text content; the first innerText save had skipped the amendments strip. It is saved in `pages/insurance-act-inforce.txt`. Subsection (2.3) says the insurer shall not issue or offer collision or upset coverage. Section 5.2(3) of Regulation 664 allows a notice of revocation and does not say the notice restores collision. The post does not fill that gap. No opt-out premium dollar was added.

Fault rules checked against Regulation 668: section 6(2) rear impact 100 per cent; section 9(3) chain reaction 50 per cent and 100 per cent; section 10(2) and 10(3) sideswipe 50 per cent; section 10(5) 25 per cent and 75 per cent; section 12(5) left turn 100 per cent; section 4(2) the 100-versus-not-at-fault deeming rule; section 3 excludes weather, road conditions, visibility, pedestrians, and the point of contact. Currency date on all three e-Laws pages is November 27, 2026. Regulation 668's consolidation period is from October 17, 2018. Regulation 664's is July 1, 2026. The Act's consolidation period is January 1, 2026.

### Hero and dead links

Hero `public/images/blog/direct-compensation-property-damage-ontario.png`: PASS. 1024×1024, 291 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view is two sedans, the rear of one against the side of the other, on a wet street with maple leaves. Plates are out of frame. No readable text, logos, banknotes, or coins. The drafter noted a possible trunk badge; none is readable at full size.

No dead links.

## What was not verified

- Item 14, Lighthouse. Not run. Neither post adds a script or embed beyond the template.
- The section 8 formula was taken from the regulation's rendered text (`C × 0.02 × D`), which this fetch returned as text. It was not re-derived from a separate image.
- Sister-site text similarity beyond the checklist's slug/title screen was not re-scraped. `node scripts/content/sisters.mjs` exited 0 (1,986 URLs). Checklist item 15 PASS.

## Commands

- `npm ci` exit 0 (`npm-ci.log`)
- `npm run build:preview` exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`)
- `npm run content:check -- --date 2026-12-09` exit 0 (`checklist.log`, `checklist-report.md`)
- `npm run build` exit 0 (`build.log`)
- `node scripts/content/figures.mjs check <slug> --date 2026-12-09` PASS for both (`figures-ab.log`, `figures-dcpd.log`)
