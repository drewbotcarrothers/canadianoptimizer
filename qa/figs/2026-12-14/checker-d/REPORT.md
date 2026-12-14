# Independent source check — 2026-12-14 part d

Checker: cloud checker 2026-12-14 b (fresh, not the drafter).
Branch: `check-2026-12-14-d`, started from `draft-2026-12-14-d`.
Date of the re-read: December 14, 2026 (America/Toronto). Pages saved under `qa/figs/2026-12-14/checker-d/pages/` with a `.url` file (requested URL, final URL, HTTP status, fetch time).

Hub used for both posts: Real Estate → **Mortgages & Renewal** (`mortgages-renewal`), hub URL `/category/real-estate/mortgages-renewal/`. Taxonomy has no "Mortgages & Financing" or "Buying" subcategory. Real estate has no category ebook (`ebookForPost` returns null). Both posts keep the live tax-guide CTA (`/ebooks/tax-guide/`, $49 CAD in `src/data/ebooks.ts`), the same CTA the December 11 mortgage pre-approval post uses. Checklist item 19 still says "end CTA: none (category has no book)" because that line reports the category default, and the explicit link is to a book that has a sales page.

No derived figures. `recheck.py` does not import the drafter's `model.py`. It confirms both logs have zero derived rows, so there is no blend weight or other arithmetic to recompute. CIBC and RBC print no weights.

## mortgage-broker-vs-bank-canada — PASS

Figures: **19 sourced, all match; 0 derived; 2 example, both match.** 21 rows, 21 extracted numbers, 0 missing. **8 distinct sources**, all HTTP 200 on December 14, 2026.

| Source | What was confirmed |
|---|---|
| FCAC pre-approval | Brokers do not lend; they generally do not charge a fee and usually take a commission from the lender; lenders include banks, caisses populaires, credit unions, mortgage companies, insurance companies, trust companies and loan companies; some products are direct-only and some are broker-only. |
| FCAC choosing a mortgage | Term from a few months to 5 years or longer; hybrid transfer difficulty; open vs closed and prepayment privileges; portable vs assumable; standard vs collateral charge, including a charge registered above the amount borrowed; cash back; optional life, illness and disability coverage that the lender cannot require; banks must offer products appropriate to the customer's circumstances; the offered rate may depend on term, type of interest, posted rate, credit history, self-employment, a discount, type of lender, and the specific lender. |
| Ontario O. Reg. 188/08 | Consolidation period November 20, 2026 to currency date November 27, 2026. Sections 8, 9, 18, 19 (more than 50 per cent), 21, 23, 24, 25 and 26 match the post. The January 1, 2027 substitution of subsection 24(2) is an editorial note. The consolidation legend says not-yet-in-force provisions appear with those notes. |
| BC Mortgage Services Act | Current to November 24, 2026. Assented to November 3, 2022. Sections 3, 4 (savings institutions are not defined in the definition section), 5, 6, 7, 8 and 31 match. |
| BC Mortgage Brokers Act | The page is the repeal note only: repealed by the Mortgage Services Act effective October 13, 2026. Current to November 24, 2026. HTTP 200. Short because the Act is repealed, not because the link is dead. |
| BCFSA public page | Still tells consumers that unregistered brokers are not protected by the Mortgage Brokers Act. |
| MBRCC | Licence titles differ by province (broker, submortgage broker, associate, agent). Requirements differ by province. The note is not a substitute for the regulator. |
| FSRA consumer page | Loaded on this read (HTTP 200). See the mismatch below. |

Example rows are the two "December 14, 2026" review dates, not program parameters.

### Mismatches fixed

1. **FSRA.** The draft said fsrao.ca did not return a page, and the post repeated that. Playwright today got HTTP 200 and the consumer page. The "did not return a page" sentences in the body and the disclaimer were removed. The page is now a source. It says regulated mortgage brokering in Ontario requires an FSRA licence unless the Act exempts the person, and that a brokerage may charge an up-front fee or retainer for loans above **$400,000**, not in cash, paid to the brokerage rather than the agent or broker. The page does not print the fee amount. New sourced row `$400,000`, verify match. FSRA also describes level 1 agents (traditional lenders such as a bank or credit union) and level 2 agents or brokers (including private lenders). That split was not added. It is a different question from the bank-employee exemption, which the post still refuses to invent.

2. **Collateral charge.** "Leaving a collateral charge is often a discharge and a new charge" was stronger than FCAC. FCAC says a higher collateral registration lets you borrow more later with the same lender without paying to discharge and register a new one. The post now says that, and says the cost of moving the charge to a different lender is not printed there. The table cell that said a later switch is harder was narrowed the same way.

3. **"No second lender hiding."** Narrowed to: the quote is that bank's own product unless the bank says another lender is involved.

No sourced number was wrong. No cited source was dead.

### Checklist — 17/20 PASS, plus 2a and 4a PASS

| Item | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 | N/A (family core, not a money page) |
| 14 | MANUAL. Lighthouse was not run. The post adds no scripts. |
| 20 | N/A (family core) |
| 2a, 4a | PASS, recorded in the brief |
| 6a | Recorded in the brief as pass ("not a money page"). The script does not score 6a when item 6 is N/A. |

Script verdict: **PASS (manual items open)** because item 14 is MANUAL. That is not a failing item. No WARN.

Hero: **PASS.** `public/images/blog/mortgage-broker-vs-bank-canada.png`, 1024×1024, 248,759 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a bungalow porch in daylight, house keys on the railing, no people, no text, no logos, no screens, no documents, no banknotes, no coins. `tesseract` is not installed, so there was no OCR pass.

### Not verified / left as the page states

- Quebec's AMF was not opened. The post says so.
- Lighthouse (item 14).
- OCR.

## mortgage-porting-canada — PASS

Figures: **36 sourced, all match; 0 derived; 7 example, all match.** 43 rows for 46 extracted numbers (three numbers share a figure key with an identical value and context prefix). 0 missing. **7 distinct sources**, all HTTP 200.

| Source | What was confirmed |
|---|---|
| FCAC choosing a mortgage | Portable mortgage transfers balance, rate and terms. A cheaper house may still mean a penalty. Borrowing more is a question for the lender. Assumption is a different feature, typically on fixed-rate mortgages, not on variable mortgages or HELOCs. |
| FCAC breaking a contract | Moving is one listed reason to break. Closed mortgages normally have a penalty. Open mortgages do not. Ask about the penalty, administration, appraisal, reinvestment and discharge fees, and cash back. Blend-and-extend is an early renewal: the lender blends the old rate and the new term's rate and must say how the new rate is calculated. Administrative fees may apply. |
| FCAC prepayment penalties | Added this check. "The prepayment penalty will usually be the higher of" three months' interest and the interest rate differential. The differential can depend on the posted rate and on a discount. The page does not limit that sentence to closed fixed terms. |
| CIBC | Four fixed-rate port types. Delayed or reverse port up to 120 days. Variable product is a replacement when sale and purchase are within 120 days. Construction draws within 90 days of the sale, home finished within one year. Straight-port **example** at 2.99 percent, labelled "For example" on the page. Waiver language is "may waive or reimburse," and a decrease is a partial waiver. |
| RBC | Purchase and sale at the same time. No day count. Blend for extra funds, no weights. Avoids the prepayment charge on the ported amount. Additional terms apply. |
| TD | Port moves principal, rate, remaining term and amortization, and you will not pay a prepayment charge on that port. No porting day count. The same page prints **120 days** for an early renewal before maturity. Closed variable is typically three months' interest. Closed fixed is the greater of three months' interest and the IRD. |
| CMHC | Tabs and the eligibility accordion were opened individually. Straight-port amortization cap: remaining amortization, up to 25 years or 30 through Home Start. Blended amortization: **0.60 percent surcharge on the increase**, not on the whole loan. That 0.60 percent is not the up-to-65% LTV premium, which is a different 0.60 percent in the schedule. Premium credit: 100 percent within 6 months, 50 percent within 12 months, 25 percent within 24 months. Insurance portable beyond 2 years with no credit. Separate line: the insurance request must be received within 6 months of the original closing. One-to-one transfer, not available if the insured mortgage was assumed, property sold, loan in good standing, same intended use. The post does not reconcile the 6-month request line with the 24-month credit table. Both are on the page. |

Example rows: CIBC's 2.99 percent illustration (four rows; the page labels it an example) and three December 14, 2026 review dates, including the Scotiabank re-read.

### Mismatches fixed

1. **TD "the page does not state a number of days."** Too strong. The port paragraph has no day count. The same page says you can renew 120 days before maturity. The table, the warning, the FAQ, the opening, and the takeaway now keep those clocks apart. Three new sourced rows, value 120, sourceUrl the TD page, verify match.

2. **"Usually the higher of three months' interest and an IRD on a closed fixed term."** That sentence was not on the FCAC break page, and the "closed fixed" limit is TD's wording, not FCAC's. A guessed URL, `.../prepayment-penalty.html`, returned **404** and was not used. The live page is `.../reduce-prepayment-penalties.html` (HTTP 200). It is now in Sources. The post attributes "usually the higher of three months' interest and the interest rate differential" to that page, and leaves the closed-variable vs closed-fixed split on TD's page.

3. **"CIBC and RBC say a successful port avoids the charge."** CIBC says it may waive or reimburse the charge, and that a decrease is partial. RBC says you avoid the charge on the ported amount. The post now uses those words.

4. **BMO.** The draft said BMO's pages did not load. A guessed BMO porting URL returned **404**. That is not the same failure, and no live BMO porting page was found to cite. The post no longer says the pages failed to load. It says BMO is not in the table and was not used as a source.

5. **Scotiabank.** Re-read today. `https://www.scotiabank.com/ca/en/personal/advice-plus/features/posts.mortgages.porting-a-mortgage.html` returned HTTP 200 and the text "Sorry! No article was found." It is not a source. The post still says so, dated December 14, 2026.

CMHC's 0.60 percent surcharge, the 6-month request line, and the credit table out to 24 months were all still on the page after the tabs were opened. No CMHC number was changed. Dollar examples on that page were not copied.

### Checklist — 17/20 PASS, plus 2a and 4a PASS

Same pattern as the broker post: items 6 and 20 N/A, item 14 MANUAL (Lighthouse not run; the post adds no scripts), no WARN, no FAIL. Script verdict: **PASS (manual items open)**.

Item 15 PASS. Sister-site topic overlap is recorded, not a text copy: `latestmortgagerates.ca/porting-mortgage-canada`. Overlap of topic is allowed.

Hero: **PASS.** `public/images/blog/mortgage-porting-canada.png`, 1024×1024, 160,019 bytes, JPEG under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: an open front door, three plain cardboard boxes, keys in the lock, no people, no text, no logos, no screens, no documents, no banknotes, no coins. No OCR tool installed.

### Not verified

- Lighthouse.
- OCR.
- A live BMO porting page. One guessed URL 404'd. BMO is not cited.
- The 404 `prepayment-penalty.html` URL was a probe, not a source that was ever in the post.
- CMHC's worked dollar examples were not transcribed, on purpose.
- No blend formula was computed. Neither CIBC nor RBC prints the weights.

## Dead links

None of the URLs in either post's Sources list was dead. All returned HTTP 200 with a body that states the cited fact.

Recorded non-sources:

- `https://www.canada.ca/en/financial-consumer-agency/services/mortgages/prepayment-penalty.html` — 404. Not used. The penalties page that loaded is `reduce-prepayment-penalties.html`.
- Scotiabank Advice+ porting URL — HTTP 200, "Sorry! No article was found." Not a source.
- `https://www.bmo.com/main/personal/mortgages/mortgage-basics/porting-your-mortgage/` — 404. A guess, not a source.

## Builds

- `npm ci` completed (366 packages).
- `npm run build:preview` completed (Next.js 16.1.7, 535 pages). Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` completed (1,606 sister URLs). Log: `sisters.log`. `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-14 --out out --sisters content/sisters.json` exit 0. Report: `checklist-report.md`.
- `npm run build` completed. Log: `build.log`.
- `node scripts/content/figures.mjs check <slug> --date 2026-12-14` PASS for both slugs. Logs: `figures-broker.log`, `figures-porting.log`.
