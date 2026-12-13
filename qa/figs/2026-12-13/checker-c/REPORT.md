# Independent source check, part c, 2026-12-13

Checker: cloud checker 2026-12-13 c (fresh, not the drafter).
Pages were fetched on December 13, 2026. HTML through headless Chrome (Playwright). PDFs through curl (HTTP 200) and `pdftotext`. Bright Data was not authenticated (`API_TOKEN is not a valid token`), so it was not used.

Posts checked: `quebec-solidarity-tax-credit`, `benefits-for-newcomers-canada`. No other posts were edited.

## Verdicts

| Post | Verdict | Figures | Distinct sources in the Sources list | Checklist |
|---|---|---|---|---|
| quebec-solidarity-tax-credit | **PASS** | 121 sourced, 4 derived, 3 example; **128/128 match** | 12 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |
| benefits-for-newcomers-canada | **PASS** | 82 sourced, 0 derived, 0 example; **82/82 match** | 9 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |

`node scripts/content/figures.mjs check <slug> --date 2026-12-13` passed for both (logs: `figures-quebec.log`, `figures-newcomers.log`). `npm run build:preview` and `npm run build` exited 0. `node scripts/content/sisters.mjs` fetched 1,604 sister URLs.

A post is PASS here because every figure row matched a page read today, no source is dead, and no checklist item is FAIL. Item 14 stays MANUAL because this run does not execute Lighthouse. Items 6 and 20 are N/A for family `core`. Agent check 6a is recorded in each brief; the checklist script skips that row when the post is not a money page.

## quebec-solidarity-tax-credit

- Sourced 121/121 match. Derived 4/4 match. Example 3/3 match.
- Sources (12), all HTTP 200 on the read that was kept: eligibility, calculation, claiming, line-by-line help, components, QST component, housing component, northern villages, debt offset, Ministère des Finances parameters PDF (Table 4), Schedule D TP-1.D.D-V (2025-12), 2025 guide TP-1.G-V.
- The first Playwright hit on the eligibility URL returned HTTP 403 and a Cloudflare error page (269 characters). That file was not used. A second visit, after the solidarity hub, returned HTTP 200 and the article (saved as `pages/rq-elig.txt`). `pages/rq-elig.url` is the 200 retry.
- Calculation-page `innerText` omitted the income table. `textContent` (`rq-calc.full.txt`) contains it: individual with a spouse $70,395 plus $2,634 per dependent child; single-parent family $64,545 plus $2,634; individual without a spouse $64,545. Embedded font data was stripped from the saved full text after the numbers were confirmed.
- Derived $1,281 was recomputed in `recheck.py` (not the drafter's `model.py`): 363 + 172 + 746 = 1,281, from Table 4's July 2026 to June 2027 column (QST basic, additional amount for a person living alone, housing for a person living alone). No reduction percentage is printed on the calculation page or in Table 4, and the post does not apply one and does not say income under $43,195 is unreduced. The $40,000 income is inside an example box and is called an example. It is under $43,195 and under the $64,545 cap.
- The 2025 guide still shows a $356 callout ("amount may vary"). Table 4's July 2025 to June 2026 basic amount is $356. The post uses $363 for July 2026 to June 2027 and names the period. Schedule D collects the number of tenants or owners. Table 4 does not print a per-person split of the housing amount. The post does not invent one.
- Hero: PASS. 1024×1024 JPEG-in-PNG, 345 KB, IPTC `trainedAlgorithmicMedia` present. Snowy concrete steps and a black rail on red brick. No text, coins, banknotes, logos, or people.

### Mismatches fixed

1. The eligibility page, read today, does not list four ways to register and does not mention registering online through a financial institution. It says direct deposit is required as a rule, that eligibility for July 2026 to June 2027 is lost if the credit cannot be deposited by January 1, 2030, and to contact them if you have no bank account. The line-by-line page lists three methods: the Register for Direct Deposit online service (My Account), a voided cheque from a Canadian financial institution, and form LM-3-V. The post now says those three methods and no longer says four, and no longer says you can register through the financial institution's own site.
2. The housing page asks an owner for the roll number or cadastral designation. It does not ask for the number of owners. Schedule D line 36 does. The post now attributes that count to Schedule D.
3. Two "ineligible dwelling / HLM" date rows were sourced to the housing page, which does not mention HLM. Re-pointed to the components page, which does.
4. The "lived alone if you lived only with people under 18" rows were sourced to the eligibility page. Re-pointed to the QST component page, which prints that sentence.
5. Nothing else in the 128 rows failed the value check after those re-points. Table 4 amounts used in the post ($363, $172, $906, $746, $158, $2,134, $461, $43,195, $42,325, $356, $26,190, $25,665) match the July 2026 to June 2027 column or, where the post says so, the previous column.

## benefits-for-newcomers-canada

- Sourced 82/82 match. No derived rows and no example rows.
- Sources (9), all HTTP 200: CRA newcomers page; booklet T4114; guide RC4210; CGEB overview; Canadian Dental Care Plan qualify page; OAS eligibility; CPP retirement eligibility; ontario.ca OHIP; B.C. MSP.
- The OAS URL in the draft (`.../cpp/old-age-security/eligibility.html`) and the CPP URL (`.../cpp/cpp-benefit/eligibility.html`) both redirected (final status 200) to the canonical pages now cited: `.../old-age-security/eligibility.html` and `.../cpp/eligibility.html`. Figure `sourceUrl` values were updated to those canonical URLs.
- Canada child benefit maximums, both confirmed and each attributed to its own page: T4114 for July 2026 to June 2027 prints $8,157 ($679.75 a month) under age 6 and $6,883 ($573.58 a month) for ages 6 to 17, reduced when adjusted family net income is over $38,237. The newcomers overview still prints $7,997 and $6,748. The post tells the reader to use T4114 for this payment period.
- Groceries: RC4210 for the 2025 base year, July 2026 to June 2027, prints up to $679 single, $890 married or common-law, and $234 for each child under 19. The newcomers page prints up to $679 for an eligible single person and up to $1,358 for a couple with two children under 19. `recheck.py` confirms 890 + 234 + 234 = 1,358. The newcomers page does not print $890 or $234. Those two rows were re-pointed to RC4210. $679 and $1,358 in that sentence stay on the newcomers page.
- OAS ceilings on the eligibility page: less than $152,062 (ages 65 to 74) and less than $157,923 (age 75 and older). The eligibility text does not name a tax year beside them. A page-details stamp of 2026-10-01 is the footer modified date, not a tax year for those ceilings. The post does not assign a year. No other official page was needed, and none was used to invent one.
- Ontario: no OHIP waiting period if eligible; coverage is immediate once eligible; physical presence of 153 days in any 12-month period and at least 153 of the first 183 days. The work-permit example on that page also requires full-time work in Ontario for an Ontario employer for at least six months. The post's example now includes that.
- British Columbia: apply on arrival; coverage may start three months after the arrival date; the wait is the balance of the arrival month plus two months; previous provincial coverage continues during the wait; each family member's wait starts on that person's arrival date. The page says it was last updated November 18, 2026.
- CGEB overview: the benefit replaced the GST/HST credit in July 2026; eligibility, calculation and structure are the same; a 25% increase in July 2026 remains for 5 years, from 2026 to 2031.
- Hero: PASS. 1024×1024 JPEG-in-PNG, 140 KB, IPTC `trainedAlgorithmicMedia` present. Apartment kitchen, grocery bag of apples and bread, kettle, winter coat, snowy street. No readable packaging, text, coins, banknotes, logos, or people.

### Mismatches fixed

1. $890 and $234 in the "$1,358" sentence were sourced to the newcomers page, which does not print those components. Re-pointed to guide RC4210.
2. Two "18" rows in the Old Age Security residence sentences were sourced to booklet T4114. T4114's 18 is a child-benefit age. Re-pointed to the OAS eligibility page, which counts residence since age 18.
3. The "aged 6 to 17" figure inside the sentence that quotes the newcomers overview was sourced to T4114. Re-pointed to the newcomers page, which prints that age band next to $7,997 and $6,748. T4114's own "6 to 17" rows stay on T4114.
4. The "children under 19" figure in the RC151 form instructions was sourced to RC4210. Re-pointed to the newcomers page, which says a new resident with children under 19 uses the RC151 PDF unless Form RC66 applies.
5. "Renew the permit with the CRA" was stronger than the page. The page says to send the CRA the new temporary resident permit that IRCC issues, before the current permit expires. The post now says that. Maintained status, My Account, and mail were already on the page and were left.
6. "Apply through Service Canada at the social insurance number service on Canada.ca" was narrowed to the page's sentence: apply for a SIN with Service Canada.
7. Dental "association" was narrowed to the qualify page's "professional or student organization," and "declining" to "choosing not to enrol," which is the page's "you decided not to enrol in it."
8. A sentence said that if both spouses do not file, the next July recalculation has nothing to read, and that the return replaces the statement of income. The newcomers page does not say that. It says the CRA uses the tax return each year to calculate benefit and credit payments, even if you do not owe tax, are tax-exempt, or have no income to report. The post now says that.

## Checklist (both posts)

| # | Result | Note |
|---|---|---|
| 1 | PASS | `data-info-gain` present |
| 2 | PASS | 68 and 70 word answers; every question H2 opens with a paragraph. 2a PASS |
| 3 | PASS | Every row `verify.status` match, `checkedOn` 2026-12-13, verifier named |
| 4 | PASS | No first-person "I", no blockquotes. 4a PASS |
| 5 | PASS | Closest overlap 0.8% (Ontario Trillium) and 1.7% (groceries benefit) |
| 6 | N/A | Family core, not a money page |
| 7 | PASS | No offer markers |
| 8 | PASS | Not-advice disclaimer; tax year named; CRA linked on the newcomer post; Revenu Québec linked on the Quebec post |
| 9 | PASS | Titles 64 and 74 characters, no pipe |
| 10 | PASS | BlogPosting, Person Andrew, BreadcrumbList, no HowTo |
| 11 | PASS | Self-canonical, in the sitemap, not noindex |
| 12 | PASS | Own hub in the first 150 words (provincial-programs; credits-low-income). Outbound and inbound links above 3. No broken internal links |
| 13 | PASS | Heroes 1024×1024, under 400 KB, digital-source metadata |
| 14 | MANUAL | Lighthouse was not run. The posts add no scripts |
| 15 | PASS | No same title or near-duplicate slug in 1,604 sister URLs. Topic overlap is allowed |
| 16 | PASS | Byline Andrew only |
| 17 | PASS | `/how-we-use-ai/` exists and is linked |
| 18 | PASS | 4,232 and 4,108 words before Sources, above the core minimum of 2,000. Both are above the 2,200–3,000 drafting aim. The extra length is the sourced rules (eligibility, components, caps, forms, health waits). No padding was cut |
| 19 | PASS | en-CA; ebook CTA is the live Government Benefits Guide (`/ebooks/government-benefits-guide/`, $29 CAD) |
| 20 | N/A | Family core |

## Dead links

None in the Sources lists after this check. The eligibility URL's first response was a Cloudflare 403; the retry is a live article and is the text used. The previous OAS and CPP paths redirect to the canonical pages now linked.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14), MANUAL.
- Bright Data could not be used. Canada.ca and Revenu Québec HTML were read with Playwright; the three PDFs with curl.
- Hero review was a full-size visual read, not a separate OCR pass. No lettering was visible.
- The calculation page's income table was taken from `textContent` because `innerText` dropped it. The same dollar amounts are also on the line-by-line page's visible text.
