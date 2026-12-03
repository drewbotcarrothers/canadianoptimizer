# Independent source check, 2026-12-03 part E

Checker: cloud checker 2026-12-03 e (fresh, not the drafter). Pages opened December 3, 2026 (America/Toronto) with headless Chrome. `node scripts/content/figures.mjs check --date 2026-12-03` PASS for both slugs. Checklist PASS with item 14 MANUAL and items 6 and 20 N/A. No dead sources. No published figure was wrong.

The shared prompt's GST, student-loan, and tax-guide flags are not in these posts. They are recorded under "Prompt flags that do not apply."

## cpp-enhancement-explained-canada — PASS

- Figures: sourced 140, derived 5, example 0. All 145 rows `verify.status` match, `checkedOn` 2026-12-03, `asOf` 2026-12-03 on sourced rows.
- Distinct sources in the Sources list: 6. All six were fetched (HTTP 200) and all six carry at least one row.
- Checklist: 17 PASS, 2 N/A (6 money page, 20 pilot), 1 MANUAL (14 Lighthouse). 2a PASS, 4a PASS. 6a recorded as not a money page (the script does not score 6a for family core). No FAIL, no WARN.
- Hero: PASS. See below.
- Dead links: none.

### What was wrong, and the fix

The published numbers match the pages read today. Twenty-one sourced rows pointed at a page that does not state that value. Each was re-pointed to a page already in the Sources list that does state it, for the same year and the same ceiling or rate. The post text for those numbers was already the right page's figure; the log URL was the wrong one.

| Value | Was cited to | Now cited to | Why |
|---|---|---|---|
| 5.95% "from 2023 through 2026" and 5.75% for 2027 | Service Canada enhancement | CRA contribution-rate table | The Service Canada page states 5.95% as the fully implemented total. It does not print 5.75% or the 2023–2026 year rows. The CRA table's "New 2027" row is 5.75, YMPE $76,700, basic exemption $3,500, maximum contributory earnings $73,200, maximum employee and employer contribution $4,209.00, maximum self-employed contribution $8,418.00. |
| $1,507.65, $858.34, and the age-65 label on that sentence | Service Canada enhancement | CPP payment amounts | January 2026 retirement maximum at 65 is $1,507.65. Average for new beneficiaries (July 2026) is $858.34. The amount page prints the same two dollars. The sentence names the payment-amounts page. |
| 50% and the 40-year contribution horizon in the comparison table, the "shorter than 40" sentence, and the "33.33% divided by 40" sentence | Payment amounts | Service Canada enhancement | "More than 50% for 40 years" and 33.33% are on the enhancement page. The payment-amounts page does not say them. |
| 1.0% first additional rate | CRA rate table | Service Canada enhancement | The rate table does not print a 1.0% cell. Service Canada states the first additional rate as 1.0%, for a total of 5.95%. |
| $68,500 and the $71,300 beside it in the "payroll table confirms" sentence | CRA enhancement | CRA rate table | The CRA enhancement page does not print the 2024 first ceiling of $68,500. The rate table does ($68,500 in 2024, $71,300 in 2025). |
| $76,700, $87,400, and the 2026 pair $74,600 / $85,000 in the "limits table" sentence | CRA enhancement | CRA YMPE/YAMPE limits | The limits table, page details December 1, 2026, prints 2027 YMPE $76,700 and YAMPE $87,400, and 2026 YMPE $74,600 and YAMPE $85,000. The CRA enhancement page does not print 2027. |

Wording narrowed to the page, without changing a number:

- "A person who never worked and never contributed" is now the enhancement page's own rule: the enhancement only affects people who work and contribute in 2019 or later.
- "It does not create a new application" and "You do not file a second application" are now "the page does not set out / describe a separate application." The page says the two components are a top-up, not a separate benefit. It does not discuss a second form.
- "Contributions stop at age 70 even if you are still working" is now attributed to the amount page, which is the page that says contributions stop at 70 even if you are still working. The enhancement page says contributions are for ages 18 to 70 and does not add the "still working" clause. The re-extracted row is sourced to the amount page.

Derived rows, recomputed in `recheck.py` (not the drafter's `model.py`): 5.95 − 4.95 = 1.00; 2046 − 2019 + 1 = 28; 2019 + 39 = 2058. The prose "seven calendar years" for 2019 through 2025 is 7. That word is not a figures-log row because the extractor stores digits. The 2027 payroll dollars were cross-checked and not rewritten: (76,700 − 3,500) × 5.75% = 4,209.00, and twice that is 8,418.00.

### Sources read today

| File | Status | Fetched (Toronto) |
|---|---|---|
| Service Canada, CPP enhancement | 200 | 2026-12-03T07:38:29-05:00 |
| CRA, CPP enhancement | 200 | 2026-12-03T07:38:36-05:00 |
| CRA, contribution rates, maximums and exemptions | 200 | 2026-12-03T07:38:43-05:00 |
| CRA, YMPE and YAMPE limits | 200 | 2026-12-03T07:38:50-05:00 |
| Service Canada, how much you could receive | 200 | 2026-12-03T07:38:57-05:00 |
| Service Canada, monthly payment amounts | 200 | 2026-12-03T07:39:04-05:00 |

Page-detail dates on those pages: enhancement November 23, 2026; CRA enhancement October 30, 2025; rate table November 9, 2026; limits December 1, 2026; amount page October 13, 2026; payment amounts September 29, 2026. The CRA enhancement page still says base and first additional contributions of 5.95% and 11.9% and does not mention the 2027 row. The newer rate table does. The post keeps both sentences and does not treat 5.95% as the 2027 rate.

Reviewed December 3, 2026 is in the Sources list and the disclaimer.

### Checklist notes

Item 14 is MANUAL. Lighthouse was not run. The post adds no scripts. Item 6 N/A (not a money page). Item 20 N/A (family core). Item 5 closest overlap is cpp-child-rearing-provision-canada at 2.5%. Item 9 matched the script's query-word test (57 characters, no pipe). Item 19 end CTA is `/ebooks/government-benefits-guide/`, which `ebooks.ts` prices at $29 CAD and gives a live Stripe checkout URL. The hub link is in the opening hook.

### Length

3,632 words before Sources (checklist counter). The family's minimum is 2,000, so item 18 passes. The drafting aim of 2,200–3,000 is exceeded. The extra length is the year-by-year rate table and the ceiling table, which repeat figures already stated in the prose. That is repetition, not a new unsourced claim. It was left in place because each cell is a sourced figure.

### Hero

PASS. `public/images/blog/cpp-enhancement-explained-canada.png` is 1024×1024, 179,090 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: three clear glass jars of dark beans on a wooden counter, left nearly empty, middle about half full, right full, with a bright window and a small plant. No text, logos, screens, documents, banknotes, coins, or people. The topic link is the three-stage fill, which is the phase-in the article is about. `tesseract` is not installed, so there was no OCR pass.

## cpp-credit-splitting-canada — PASS

- Figures: sourced 52, derived 6, example 34. All 92 rows match on 2026-12-03. Example rows are inside the labelled example (the did-you-know line and the "Example only" box).
- Distinct sources in the Sources list: 5, all fetched HTTP 200. Numeric rows use 4 of them. Section 55.1 is the fifth: its tests are written as words (one year, three years, four years, ninety days), which the figures extractor does not log. Those sentences were checked against the statute text.
- Checklist: 17 PASS, 2 N/A (6, 20), 1 MANUAL (14). 2a PASS, 4a PASS. 6a recorded as not a money page. No FAIL, no WARN.
- Hero: PASS.
- Dead links: none.

### What was wrong, and the fix

One sourced row, age 60 in "a couple who have just separated," was logged against the credit-splitting page. That page does not state 60. The pension-sharing page says both people must be at least age 60. The row now cites the pension-sharing page.

The same sentence said "over 60." The page says "at least age 60," so a person who is 60 qualifies. The post now says "at least 60."

The ninety-day sentence had been glossed as "not automatically a restart." It now stays with the statute: a separation is not treated as interrupted only because cohabitation resumed for not more than ninety days, or periods totalling not more than ninety days, with reconciliation as the primary purpose. The statute does not say a longer reconciliation leaves the year apart intact.

No other number changed.

Derived rows, recomputed in `recheck.py`: 23,400 + 14,200 = 37,600, and half is 18,800, which is the after-split cell the case study prints for 1985. Twice the $3,500 Year's Basic Exemption is $7,000. The CRA rate table prints a basic exemption of $3,500 for 2014, 2015, 2016, and 2017 (and for every later year through 2027). Pat and Quinn: 40,000 + 20,000 = 60,000, half 30,000; 10,000 + 0, half 5,000; 2,000 + 2,000 = 4,000, which does not exceed 7,000, so 2016 is not divided; 60,000 + 50,000 = 110,000, half 55,000. Pat's example record is lower by 10,000, 5,000, and 5,000 in 2014, 2015, and 2017. The post labels all of those dollars as an example.

### Claims checked against the pages and left as written

- Divorce or annulment on or after January 1, 1987: 12 consecutive months together, no time limit to notify. Still married and separated on or after that date: 12 consecutive months together and 12 consecutive months apart, and 36 months after the death. Common-law on or after that date: 12 and 12, and 48 months unless waived in writing. Divorce from January 1, 1978 to December 31, 1986: 36 consecutive months together and a 36-month application, waivable if the former spouse is alive. Nothing before January 1, 1978.
- The case study says the last calendar year a couple is together is always excluded. The post attributes "always" to that case study. It does not present it as a section 55.2 sentence.
- Section 55.2(8) drops a base year that does not exceed twice the Year's Basic Exemption, and applies ages 18 and 70, a retirement-pension period, and disability months. Subsection 55.2(8.1) repeats the twice-the-exemption test, ages 18 and 70, and the retirement-pension period, and does not repeat disability. Subsection 55.2(8.2) names ages 18 and 70 and the retirement-pension period, and does not repeat the twice-the-exemption test. The labelled example is 2014–2017, so only the base stream is in it.
- Subsection 55.1(5): the Minister may refuse or cancel when benefits are payable to or in respect of both people and both benefits decreased or would decrease.
- Survivor bar, as the credit-splitting page states it: a separated legal spouse, credit split received and approved in January 2025 or later, same contributor, with the 12-month reunion exception. The post does not extend it to divorce, common-law, or an earlier approval.
- Agreements before June 4, 1986, and agreements in Quebec, Saskatchewan, British Columbia, and Alberta. Subsection 55.2(3) requires an express mention of the Act, an intent that there be no division, provincial permission, timing, and no court invalidation. The statute does not name the four provinces. The public page does.
- Form ISP1901. Copies are acceptable. The credit-splitting page does not print a reconsideration deadline. The post does not borrow the 90 days printed on the pension-sharing page.
- Pension sharing: at least 60, not approved if voluntarily separated at application, combined total of the two pensions stays the same. Quebec Pension Plan division rules are not stated. No provincial sales-tax rate is stated or implied.

Act banner on both Justice Laws pages: current to 2026-11-12, last amended 2026-10-31. That is what the Sources lines say. Web page "Date modified" is 2026-11-26.

### Sources read today

| File | Status | Fetched (Toronto) |
|---|---|---|
| Service Canada, credit splitting | 200 | 2026-12-03T07:39:11-05:00 |
| Justice Laws, section 55.1 | 200 | 2026-12-03T07:39:18-05:00 |
| Justice Laws, section 55.2 | 200 | 2026-12-03T07:39:25-05:00 |
| Service Canada, pension sharing | 200 | 2026-12-03T07:39:32-05:00 |
| CRA, contribution rates (Year's Basic Exemption) | 200 | 2026-12-03T07:38:43-05:00 |

Reviewed December 3, 2026 is in the Sources list and the disclaimer.

### Checklist notes

Same pattern as the enhancement post. Item 14 MANUAL (Lighthouse not run; the post adds no scripts). Items 6 and 20 N/A. Item 5 closest overlap is cpp-pension-sharing-spouses-canada at 7.8%, under the 30% fail line. The shared 5-grams are the eligibility wording both pages quote. Item 19 end CTA is `/ebooks/retirement-guide/` at $29 CAD, with a live Stripe checkout URL in `ebooks.ts`. Hub link is in the opening hook. Byline Andrew. Disclaimer labels the example.

### Length

3,907 words before Sources. Above the 2,000 minimum and above the 2,200–3,000 aim. The extra length is the eligibility tests (three relationship paths), the statute's three earnings streams, and the labelled five-year example. Flagged. Not cut, because each block is a rule the pages actually state.

### Hero

PASS. `public/images/blog/cpp-credit-splitting-canada.png` is 1024×1024, 147,944 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a winter Canadian kitchen, two wooden chairs and two plain mugs set apart, snow and a fence outside. No text, logos, screens, documents, banknotes, coins, or people. Hands and faces are not in the frame. Topic link is two places at one table after a separation. No OCR binary was installed.

## Prompt flags that do not apply

Checked, and not present in either post:

- "Register within 29 days," the four-quarter small-supplier path, and a $30,000 GST threshold. The only $30,000 in the credit-splitting post is half of the labelled $60,000 example earnings for 2014.
- A 15% student-loan interest credit, an LLP post, or a federal rate of 14.5% or 14%.
- A Quebec provincial sales tax rate. Both posts say Quebec Pension Plan rules are not stated.
- `/ebooks/tax-guide/` at $49 CAD. These CTAs are the government-benefits guide and the retirement guide, both $29 CAD, both with checkout URLs. Item 19 passed. The category map points government-benefits at government-benefits-guide and retirement at retirement-guide, which is what the buttons use.
- A title change from the brief. Both titles match the briefs. Slugs are unchanged.

## Could not verify with a tool

- Lighthouse (checklist item 14). No scripts were added.
- OCR. `tesseract` is not installed. Heroes were viewed at full size.
- The single digit "8" in "up to 8 years" of lowest earnings is not a figures-log row (the extractor keeps bare numbers of two or more digits). The amount page, read today, says "excluding up to 8 years of your lowest earnings" for the base component and "your best 40 years of earnings" for the enhanced component. The 40 is in the log and matched.

## Build

- `npm ci` exit 0 (`npm-ci.log`).
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0. Four sister sitemaps, 1,969 URLs used by the checklist (`sisters.log`).
- `npm run content:check -- --date 2026-12-03` exit 0 (`checklist.log`, `checklist-report.md`).
- `npm run build` exit 0 (`build.log`).

`batch20261203BPosts` is imported in `src/data/posts.ts`, as asked. The part file is an empty array. The December 3 day file already spreads that same array, so the direct import does not add a post and does not duplicate one while the array is empty. The orchestrator should keep a single spread when it folds part B in.
