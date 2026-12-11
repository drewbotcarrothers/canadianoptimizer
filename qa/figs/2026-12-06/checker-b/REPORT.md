# Independent source check, 2026-12-06 part B

Checker: cloud checker 2026-12-06 b (fresh, not the drafter). Branch `check-2026-12-06-b`. Sources re-opened December 6, 2026 (America/Toronto). Playwright for HTML, curl plus pdftotext for the two Bank of Canada PDFs, and the Statistics Canada Web Data Service for table 18-10-0004. Arithmetic is in `recheck.py` (not the drafter's `model.py`). Output: `recheck-arithmetic.txt`.

No post number was changed. The published figures matched the pages read today. Wording was narrowed in four places, and several figure rows were re-pointed or reclassified. Every stamped row is `verify.status: match`, `checkedOn: 2026-12-06`.

## treasury-bills-canada — PASS

Checklist: 17 PASS, item 6 N/A (not a money page), item 20 N/A (family core), item 14 MANUAL (Lighthouse is not run by the script; the post adds no scripts). Script verdict: PASS (manual items open). No FAIL. Agent 2a and 4a recorded PASS. Figures check: PASS (`figures-check-treasury-bills.txt`).

Figures after this check: sourced 103, derived 3, example 25. All 131 rows match. Distinct sources in the Sources list: 9, all fetched today with HTTP 200.

December 1, 2026 auction on `AUC_TBILL_RESULTS` (the row with a yield, not the December 15 call for tenders, which has no price yet):

| Term | Issue | Maturity | Amount ($M) | Avg price | Avg yield | Bank purchase ($M) | Customers | Distributors |
|---|---|---|---|---|---|---|---|---|
| 98 | 2026-12-02 | 2027-03-10 | 13,400 | 99.25092 | 2.811 | 268 | 44.69% | 53.31% |
| 182 | 2026-12-02 | 2027-06-02 | 4,800 | 98.53148 | 2.989 | 96 | 45.31% | 52.69% |
| 364 | 2026-12-02 | 2027-12-01 | 4,800 | 96.89341 | 3.215 | 96 | 50.60% | 47.40% |

Bidding deadline on those rows is 10:30. The post says "a morning bidding deadline" and does not quote the clock time.

Selected yields, same day: auction-average series 2.81 / 2.99 / 3.22 (the three-decimal auction yields rounded to two decimals). Weekly series latest observation in `recent=8` is November 25, 2026: 2.59, 2.69, 2.99, 3.06. November 17 and October 20 auctions are in the feed, which is why the Sources line names them; the body does not use their prices.

Derived, recomputed here: 268 / 13,400 = 2 percent exactly. (100 − 99.25092) / 99.25092 × 365 / 98 = 2.810997 percent, which rounds to the published 2.811. The 182-day and 364-day prices round to 2.989 and 3.215 the same way. Finance Canada's own example, (1000 − 990.13) / 990.13 × 365 / 91 = 3.998 percent, which the guide states as 4.00 percent. The equation graphic on that page did not come through as text; the page states the 365-day convention, the variables F, P, and t, the rearrangement of (F − P) / P, and the worked example. 2.811 × 0.86 = 2.41746, which the illustration rounds to 2.417 percent. The $10,000 face, $9,925.092 cost, and $74.908 discount are labelled an illustration.

Primary dealers for treasury bills on the auctions page match the eight names in the post. Standard Terms effective September 2, 2025 and the overview of the same date match the bidding limits (25 percent, 10 percent, 0.5 percent), the $1,000 multiple, the $100,000 minimum, the bidder identification number, and the "no fees or commissions" sentence. Line 12100 is still the 2025 treasury-bill paragraph (page modified 2026-01-20) and points a sale before maturity at Guide T4037. T4037 was not re-read and the post carries no figure from it. CRA 2026 federal brackets: $58,523 at 14 percent, then $117,045 at 20.5 percent (page modified 2026-06-25). No 2027 table.

### Mismatches fixed (values were already right)

- The numeral 100 in "per 100" was cited to the results feed. That feed's price field is the average price; "price per hundred" is paragraph 6(a) of the Standard Terms. `sourceUrl` re-pointed.
- "November 25" in the sentence about mixing the two series was cited to the auction results. Re-pointed to the selected-yields feed, which is the series dated November 25, 2026.
- The 98-day term and the December 1, 2026 auction date in the cash-management FAQ were cited to Finance Canada's debt page and to the Standard Terms. Those pages define the categories. They do not state that auction. Re-pointed to the results feed.
- "December 1, 2026" in the leap-year FAQ was cited to the formula page. Re-pointed to the results feed. The 365-day count stays on the formula page.
- The info-gain sentence that states the auction price and yield was classified as an example, and that sentence is not labelled an illustration. Reclassified to sourced. The $10,000 block remains an example.

### Wording narrowed

- Primary-dealer revocation now includes secondary market-making, which is the overview's test, not auction performance alone.
- A non-primary dealer is still required to show regulation equivalent to CIRO. The post had said only that the two primary-dealer requirements do not apply.
- The tax paragraph no longer says there is "no dividend tax credit" as its own rule. It stays with line 12100: the discount is reported as interest, and the capital-gain sentence is the separate one for a sale before maturity.
- The comparison-table caption now says reviewed December 6, 2026. The Sources list and the disclaimer already did.

Hero: PASS. 1024×1024 JPEG data in the `.png` name, 158 KB, IPTC `trainedAlgorithmicMedia` present. Winter kitchen, a jar of Canadian coins (loonie with a loon, two-tone toonie, silver coins), numeral-free clock. No text, banknotes, pennies, logos, or people.

## real-return-bonds-canada — PASS

Checklist: same pattern as the treasury-bill post. 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL. Figures check: PASS. Words before Sources: 2,877.

Figures after this check: sourced 78, derived 6, example 42. All 126 rows match. Distinct sources in the Sources list: 15. The public table viewer returned a bot-check page (see below). The table's own data service stated the index levels, so the source was not treated as dead and the URL was not changed.

CPI, product 18100004, cube title "Consumer Price Index, monthly, not seasonally adjusted". Vector v41690973 is coordinate 2.2 (Geography member "Canada", product member "All-items"), series title "Canada;All-items". Web Data Service on December 6, 2026, and a second query of that same coordinate:

- September 2026: 170.0, released 2026-10-19
- October 2026: 170.4, released 2026-11-16

The Daily for those release dates loaded (HTTP 200) and reports the percentage change (3.1 percent year over year in both months). It does not print 170.0 or 170.4. The post says that.

Bank reference CPI and the 2050 index ratio, fetched today:

| Date | Reference CPI | Index ratio 2050 |
|---|---|---|
| 2025-12-31 | 165.28710 | 1.27177 |
| 2026-12-01 | 170.00000 | 1.30803 |
| 2026-12-06 | 170.06452 | 1.30852 |
| 2026-12-31 | 170.38710 | 1.31101 |
| 2027-01-01 | 170.40000 | 1.31111 |

Derived: 170.0 + (5/31) × (170.4 − 170.0) = 170.064516129, which the Bank prints as 170.06452. 3.84 − 2.03 = 1.81. Illustration on $10,000: indexed principal 13,085.20 on December 6; 12,717.70 on December 31, 2025; 13,110.10 on December 31, 2026; difference 392.40; 14 percent of 392.40 rounds to 54.94. The illustration block and the FAQ say 392.40 is not the amount to enter under Regulation 7001. Section 7001 measures indexed payments over an inflation adjustment period. The post does not name a coupon date.

`BD.CDN.RRB.DQ.YLD` on December 3, 2026 is 2.03. Label: "Real Return Bonds yield, long-term". Unit field: Percent. The description also says these bonds "are part of the government securities held by the Bank of Canada and are reported in millions of Canadian dollars." The 10-year benchmark the same day is 3.84, unit Percent, and its description does not say millions. 2.03 is the size of a yield, not of a holding (the last real-return auction's outstanding amount was 2,100 million). The post uses the label and the unit and says so. No change.

Last real-return row with an allotment yield is September 1, 2022: 30-year, maturity December 1, 2054, issue September 6, 2022, coupon 0.250, price 73.043, yield 1.272, amount 300 million. No later row has an allotment yield. Earlier 2022 rows reopen that maturity (March 9 and May 26). The Standard Terms effective September 2, 2025 still name real return bonds and still price an accepted bid at the highest real yield plus accrued inflation compensation and accrued coupon, to three decimal places. Annex 2 of the Fall Economic Statement, archived, issued November 3, 2022, still says issuance ceased effective immediately because of low demand and to allow consolidation into core funding sectors. Both facts are in the post.

Subsection 248(1), current to November 12, 2026, defines an indexed debt obligation by a purchasing-power adjustment. It does not say "real return bond". Subsection 16(6) deems a prescribed amount to be received as interest. Section 7001, current to November 12, 2026, prescribes that amount over an inflation adjustment period, and a regular adjustment period is the span between indexed payments when those come at intervals of no more than 12 months. The post says it is reading the Act beside Finance Canada's description and is not quoting a folio that names the bond. That is accurate. TFSA and RRSP sentences match the CRA pages, including "generally" and "usually".

### Mismatches fixed (values were already right)

- "The Bank prints 170.00000" and "170.40000" were cited to the StatCan table. The table's published level is 170.0 and 170.4. The five-decimal figures are the Bank's reference CPI. Re-pointed to the index-ratio feed.
- The takeaway sentence that states the December 6 reference CPI and the 2050 index ratio was classified as an example. That sentence is not labelled an illustration. Reclassified to sourced. The $10,000 sentence that follows it stays an example.
- 170.064516, and the "December has 31 days" step, were classified as examples. They are this page's arithmetic. Reclassified to derived and recomputed.
- "Regulation 7001" was classified as an example amount. It is the section number. Reclassified to sourced against the regulation.

### Wording narrowed

- The annex's reason is now "reflects low demand" and "will allow the government to promote liquidity", which is the sentence on the page. The draft said "a wish".

Hero: PASS. 1024×1024, 214 KB, IPTC `trainedAlgorithmicMedia` present. Grocery tote and winter boots on a snowy step, standing in for the CPI. No text, coins, banknotes, logos, or people.

## Dead links

None. Every Sources URL returned a real document today.

The Statistics Canada table viewer `tv.action?pid=1810000401` returned HTTP 403 and a Cloudflare "validating your browser" interstitial from this network (Playwright, twice). It is not a 404. Bright Data could not fetch it either: the API token on this machine was rejected. The same table's Web Data Service, product 18100004, coordinate 2.2, vector v41690973, returned the September and October levels. The two Daily release pages loaded. The post's link stays the public table.

The two auction PDFs returned HTTP 403 to curl when a Chrome user-agent was sent, and Playwright's first response body was a 601-byte HTML shell. A second curl with the default user-agent returned HTTP 200 (Standard Terms 350,463 bytes, 17 pages; overview 87,604 bytes). Text was extracted with pdftotext.

## What was not verified

- Item 14, Lighthouse. MANUAL. The posts add no page scripts.
- The interactive HTML of CPI table 18-10-0004, for the reason above. The index levels were verified on that table's data service.
- The treasury-bill yield equation as a rendered graphic. The page's prose, variables, and worked example were read, and the example was recomputed.
- Guide T4037. The post does not restate it and does not take a figure from it.
- A retail dealer's commission or a live brokerage quote. Neither page publishes one, and the posts say that.

## Builds

`npm run build:preview` exit 0 (`build-preview.log`). `node scripts/content/sisters.mjs` exit 0 (1,972 sister URLs). `npm run content:check -- --date 2026-12-06` exit 0 (`checklist-report.md`). `npm run build` exit 0 (`build.log`).
