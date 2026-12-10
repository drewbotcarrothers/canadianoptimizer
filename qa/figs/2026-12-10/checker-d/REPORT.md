# Independent source check, 2026-12-10 part d

Checker: cloud checker 2026-12-10 d (fresh, not the drafter). Sources re-opened 2026-12-10 (America/Toronto). Posts: `cost-of-selling-a-house-canada`, `downsizing-home-retirement-canada`.

Fetch method: Playwright (system Chrome) for every Sources URL, saved under `pages/` with a `.url` file (requested URL, final URL, HTTP status, start and fetch time). Nothing below is filled in from the drafter's saved pages. The RECO "choose an agent" section "Ask about services and fees" was collapsed on the first innerText; it was expanded on the same URL the same day and the text was merged into `reco-choose.txt`.

## cost-of-selling-a-house-canada — PASS

Figures: 34 sourced, 11 derived, 31 example. All 76 rows `verify.status = match`, `checkedOn = 2026-12-10`, verifier `cloud checker 2026-12-10 d (fresh, not the drafter)`. Sourced and derived rows have `asOf` 2026-12-10. Distinct sources in the Sources list: 16, all HTTP 200 today.

Checklist: 17 PASS. Item 6 N/A (not a money page; family core). Item 20 N/A (family core). Item 14 MANUAL (Lighthouse is not run; the post adds no scripts). Agent 2a and 4a PASS. 6a is recorded in the brief and is not printed by the script because `money` is false. No WARN. No FAIL. Words before Sources: 4,277. Answer paragraph: 75 words. Overlap with `principal-residence-exemption-canada`: 2.7%.

Hero: PASS. `public/images/blog/cost-of-selling-a-house-canada.png` is 1024×1024, 164,131 bytes, JPEG data under the `.png` name, with IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a brass key on a wooden windowsill, a white house out of focus outside. No text, screens, documents, banknotes, coins, people, hands, faces, or logos. The scene is a house key and a house.

### Mismatches fixed

- The illustration's `$40,000` commission, in "HST is 13 percent of that $40,000", was logged as sourced against the CRA charge-and-collect rate table. That page states Ontario's 13 percent HST. It does not state $40,000. The amount is 5 percent of the labelled $800,000 assumption. Reclassified as `example`. The 13 percent row in the same sentence stays sourced. The dollar did not change. Derived HST remains $5,200 (`0.13 × 40,000`).
- "Section 31 says a broker or salesperson takes trading pay from the employing brokerage" was tightened to subsection 31(2): a broker or salesperson shall not accept remuneration for trading from anyone except the employing brokerage, unless the regulations provide otherwise. Subsection 31(1) is the separate rule against trading for another brokerage. The pay rule is 31(2).
- RECO's seller-agent page, once the collapsed section was opened, says commissions and fees vary and "be sure to understand what will be provided and what it will cost" and "Review the contract carefully with the agent before you sign." The post had said "ask what will be provided and what it will cost before you sign." Wording now follows the page.
- The type-of-supply page's loaded table lists the used-home sale as exempt and accounting services as taxable, and it says a supply may be taxable, zero-rated, or exempt, and that most property and services are taxable. It does not name a real estate commission, and the loaded text does not contain the sentence "exempt means you do not charge." That sentence, and "taxable unless it is zero-rated or exempt," were replaced with the page's own categories. The illustration still treats the commission as a taxable service and applies Ontario HST using the place-of-supply example (a Quebec company painting a warehouse in Ontario; the property is 100 percent in Ontario).
- The moving-expense opener and the FAQ said a work or school move is deducted against income from the new work. The line 21900 page, tax year 2025, allows a move for work, a business, or full-time post-secondary study, and it limits a work move to employment or self-employment income at the new location, not investment income or Employment Insurance. The student income base did not expand on the page read today, so the post no longer assigns the work-income limit to a student move.
- The drafter's note that BCFSA returned access denied and OACIQ stopped on a bot check was not true on this check. `https://www.bcfsa.ca/public-resources/real-estate` returned HTTP 200 (a directory of buying and selling guides; no commission rule on that page). `https://www.oaciq.com/en/` returned HTTP 200 (the home page describes the OACIQ's role under the Real Estate Brokerage Act and does not print a commission amount or formula). Both are now linked and listed under Sources, reviewed December 10, 2026. `https://www.reca.ca/consumers/` returned HTTP 404, title "Page not found." That URL is not in the Sources list. The post says the consumers path returned a page-not-found title and states no Alberta commission rule. A misconduct figure on the BCFSA hub ($627,000) was not brought into the post.

### Checked and left as written

- Trust in Real Estate Services Act, 2002: section 36(1) agreed amount, percentage, or both; 36(2) a series of percentages that decrease as the price increases; 36(3) no remuneration based on the gap between the listing price and the sale price, and no right to retain it; section 33(3) no claim while another brokerage's listing is unexpired, unless the seller agrees in writing.
- RECO contract page: fixed dollar, percentage, or both; not the list-to-sale gap; seller's own brokerage amount, buyer's brokerage amount, and multiple representation; no set holdover length; the page's own example is a 30-day holdover. The 30 is an example row.
- RECO bulletin 6.2: remuneration clause names amount, whether tax is included, when it is due, who pays, and who receives; not a cash-back clause; a brokerage must not enter an agreement with a self-represented seller to charge for assistance. The buyer remains responsible under the buyer agreement.
- CRA rate table: Ontario 13 percent, PST column N/A; Nova Scotia 14 percent, provincial portion decreased to 9 percent on April 1, 2025; New Brunswick, Newfoundland and Labrador, and Prince Edward Island 15 percent; 5 percent GST in Alberta, British Columbia, Manitoba, the territories, Quebec, Saskatchewan, and Yukon; PST column Quebec 9.975 percent, British Columbia and Manitoba 7 percent, Saskatchewan 6 percent, Alberta and the three territories 0 percent. The page says to confirm PST with the province. The post does not assert PST on a commission. Invoices must show the rate and the total HST rate, not a federal part and a provincial part.
- FCAC: a penalty can apply when the mortgage is paid off on a sale; an open mortgage has no penalty; usually the higher of three months' interest and the interest rate differential; the differential is the usual method when the contract rate is higher and the contract was signed less than five years ago; an administration fee may be charged and no national dollar is printed; prepayment privilege, porting, and waiting until the term ends are the three sale-relevant ways to reduce the charge, and none is automatic. FCAC's own example ($200,000 balance, $3,000 and $12,000) is not the illustration's $9,600.
- Principal residence page: no tax if the home was solely the principal residence for every year owned; a 2025 sale is reported on Schedule 3 and Form T2091(IND); a loss on personal-use property is not allowed. The T2091(IND) form page is the designation form (page details 2026-01-20).
- Capital-gains definitions: outlays, including commissions and legal fees, reduce the gain and do not reduce other income.
- Flipping rule: 2023 and later, business income, no 50 percent inclusion, no principal residence exemption, less than 365 consecutive days unless a listed life event.
- Ontario calculating page: bands for an agreement after November 14, 2016, with registration on or after January 1, 2017. Cited only to say land transfer tax is on the purchase.
- Worked illustration, labelled: $800,000, 5 percent commission ($40,000), HST $5,200, legal $2,200, prepayment $9,600, administration $350, charges $57,350, price minus charges $742,650, mortgage $240,000, cash $502,650. Recomputed in `recheck.py`. Not an average commission.

Dead links in the Sources list: none. The Alberta consumers URL above is a 404 and is not linked.

## downsizing-home-retirement-canada — PASS

Figures: 80 sourced, 34 derived, 39 example. All 153 rows `match` on 2026-12-10, same verifier. Sourced and derived rows have `asOf` 2026-12-10. Distinct sources: 13, all HTTP 200 today.

Checklist: same pattern. 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. Agent 2a and 4a PASS. 6a is in the brief and is not printed because this is not a money page. No WARN. No FAIL. Words before Sources: 3,730. Answer paragraph: 75 words. Closest overlap is the selling post at 2.7%.

Hero: PASS. `public/images/blog/downsizing-home-retirement-canada.png` is 1024×1024, 305,591 bytes, same IPTC marker. Full-size view: a small bungalow with one plain cardboard box on the step. No text, screens, documents, banknotes, coins, people, hands, faces, or logos.

### Mismatches fixed

- "You may have to repay OAS if a specific result is more than $93,454" (lines 23400, 11700, 12500, 21300, and 23200) was logged against the Service Canada recovery-tax page. That page states $93,454 as the 2025 minimum threshold. It does not print those return lines. `sourceUrl` now points at the CRA line 23500 page, which states that resident test and that dollar. The dollar did not change.
- "A retiree who just sold a home will usually fail a test that requires never having owned a home" is not on Ontario's calculating page. That page's refund language is about transitional overpayment, not a first-time buyer test. The sentence now says the calculating page does not set out a first-time refund or an ownership test, and the illustration claims no refund.
- Home accessibility wording now follows line 31285: of an enduring nature and integral; gain access, be mobile or functional within the dwelling, or reduce the risk of harm; the value of your own labour or tools cannot be claimed. The $20,000 cap and the age-65 test were already the page's figures. The federal credit in dollars is still not computed, because the page says to use the Federal Worksheet and does not print the multiplication.

### Checked and left as written

- Principal residence page and the exempt used-housing line, as on the selling post. A 2025 sale is still reported. The exempt gain is not itself the recovery-tax income.
- Service Canada recovery-tax page, page details `2026-09-29`: minimum thresholds $90,997 (2024 income, July 2025–June 2026), $93,454 (2025 income, July 2026–June 2027), $95,323 (2026 income, July 2027–June 2028). Repayment is 15 percent of the excess. Maximums for July 2026–June 2027: $152,062 (age 65 to 74) and $157,923 (75 and over). July 2027–June 2028 maximums $155,320 and $161,320 carry footnote 1: January to September amounts are estimates based on maximum OAS pensions, and October to December amounts are final. The $95,323 minimum is not marked with that footnote. The page's reference example is $100,000 − $93,454 = $6,546, times 0.15 = $981.90, and the page says that calculation is reference only and points non-residents to the T4155 chart. The couple uses different numbers. The opening "you must pay" test on that page also requires living where the non-resident tax on Canadian pensions is 25 percent or more. The resident test used for the couple is the CRA line 23500 page, which states $93,454 and the line formula, and the post says the couple's incomes are already in that shape. The illustration does not use the maximum thresholds.
- CRA line 23500 also prints an EI figure of $82,125. The post does not use it.
- TFSA limits page (date line 2026-12-01): $7,000 for 2026 and $7,500 for 2027. Two people with at least that 2026 room can contribute $14,000 from that year's new room. Cumulative room is not guessed. The benefits page says TFSA earnings and withdrawals do not affect OAS or GIS, and contributions are not deductible.
- RRIF minimum: fair market value at the start of the year times a prescribed factor tied to age, or the spouse's age if that election was made. Receiving-income page: the minimum starts the year after the RRIF is opened; more than the minimum is allowed and less is not. A house outside the RRIF does not change that value.
- Ontario bands after November 14, 2016: 0.5 percent up to $55,000, 1 percent to $250,000, 1.5 percent to $400,000, 2 percent above $400,000, and 2.5 percent above $2,000,000 for one or two single-family residences. On the labelled $410,000 purchase outside Toronto: $275 + $1,950 + $2,250 + $200 = $4,675. The page's closed form `(value × 0.02) − $3,525` gives the same $4,675. No Toronto tax and no first-time refund. HST, when it applies, is not part of the value of the consideration. The post does not restate British Columbia or Quebec transfer-tax rates.
- 2026 federal brackets on the current-year page: 14 percent from $0 to $58,523, then 20.5 percent to $117,045. Income tax on the interest is not computed.
- Line 21900 and the flipping rule are limits on what this move is not, as on the selling post.
- Illustration couple, labelled: sell $920,000, cost bundle $68,000, mortgage $180,000, cash after the sale $672,000, buy $410,000, legal $1,800, cash before TFSAs $255,525, two 2026 TFSA limits $14,000, cash outside $241,525. Spouse A at a labelled $93,000 plus labelled $4,000 of interest is $97,000. Excess over $93,454 is $3,546. Fifteen percent is $531.90 for July 2026–June 2027. $93,000 was $454 under the threshold. The same $4,000 inside a TFSA is not that income. Recomputed in `recheck.py`, not the drafter's `model.py`.

Dead links: none.

## What was not verified

- Item 14, Lighthouse. Not run. Both posts add no scripts or embeds beyond the template. Recorded as MANUAL, which is not a failing checklist item.
- The line 21900 student section did not expand a rule for which student income the deduction is taken against. The posts no longer say a student move is deducted against employment income. They do not invent a scholarship rule.
- Alberta, British Columbia, and Quebec commission statutes were not opened beyond the three URLs above. No commission rate for those provinces was added.
- The type-of-supply interactive explanation of "exempt" did not expand past the examples table. The post uses the table and the "most are taxable" sentence.
- Service Canada's $981.90 box remains the page's reference-only example. It is not the couple's repayment.
- The home accessibility credit is not turned into a dollar of tax.
- Item 19's script detail says the category has no default ebook. The in-post buttons are `/ebooks/tax-guide/` at $49 CAD and `/ebooks/retirement-guide/` at $29 CAD. Both slugs are live books in `src/data/ebooks.ts`, and the checklist did not flag the links.

## Commands

- `python3 qa/figs/2026-12-10/checker-d/fetch.py` — 22 Sources URLs, all HTTP 200 (`pages/*.url`)
- Extra fetches the same day: BCFSA hub HTTP 200, OACIQ home HTTP 200, RECA consumers HTTP 404
- `python3 qa/figs/2026-12-10/checker-d/recheck.py` — PASS
- `node scripts/content/figures.mjs check <slug> --date 2026-12-10` — both PASS (`figures-check.log`)
- `npm run build:preview` — exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` — exit 0, 1,841 sister URLs (`sisters.log`)
- `npm run content:check -- --date 2026-12-10 --out out --sisters content/sisters.json --report qa/figs/2026-12-10/checker-d/checklist-report.md` — both PASS with manual item 14 open (`checklist.log`)
- `npm run build` — exit 0 (`build.log`)
