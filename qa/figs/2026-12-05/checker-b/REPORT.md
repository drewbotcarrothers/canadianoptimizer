# Independent source check, 2026-12-05 part B

Checker: cloud checker 2026-12-05 b (fresh, not the drafter).
Branch: `check-2026-12-05-b`, started from `draft-2026-12-05-b`.
Pages re-read on December 5, 2026 (America/Toronto) with Playwright and system Chrome. The CMHC purchase fact sheet PDF was fetched with curl and read with pdftotext. Every fetch is under `pages/` with a `.url` file (URL, final URL, HTTP status, fetch time). All 25 cited pages returned HTTP 200 and a real body.

| Post | Verdict |
|---|---|
| gifted-down-payment-canada | **PASS** |
| refinance-mortgage-debt-consolidation-canada | **PASS** |

No cited source is dead. No sourced or derived row is still a mismatch. Checklist item 14 is MANUAL (Lighthouse is not run here). Items 6 and 20 are N/A. Neither is a fail.

## gifted-down-payment-canada — PASS

Rows after this pass: **91 sourced, 12 derived, 7 example** (110). All 91 sourced rows match the page named on the row. All 12 derived rows were recomputed in `recheck.py` (not the drafter's `model.py`) and match. All 7 example rows are the $850,000 illustration price or the December 5, 2026 review date, inside text that labels the illustration or the review.

Distinct sources: **12** in the Sources list. **8** of those carry a sourced figure (FCAC down payment, Finance Canada backgrounder, CMHC purchase fact sheet, CMHC purchase page, OSFI B-20, Income Tax Act s. 74.1, CRA Home Buyers' Plan, Sagen). The other four were read and support prose that has no extracted number: CRA amounts-not-taxed, Income Tax Act s. 74.2, CRA FHSA contributions, Canada Guaranty.

`node scripts/content/figures.mjs check gifted-down-payment-canada --date 2026-12-05` → PASS. Log: `figures-gifted.txt`.

### Mismatches fixed

1. The Finance Canada sentence (high-ratio loan, value under $1.5 million, 5% up to $500,000, 10% between $500,000 and $1.5 million, applications on or after December 15, 2024) had its dollar and percent rows on the FCAC down-payment page. FCAC prints the same down-payment tiers, and it still says mortgage loan insurance is not available at $1 million or more. Those rows now point at the September 24, 2024 Finance backgrounder, which is the page that states the insured parameters. The backgrounder, read today, says exactly that, effective December 15, 2024, for a property the borrower or a close relative occupies.
2. "A minimum down payment of 5% from flexible sources" was on FCAC. It is the CMHC purchase page. Re-pointed. The page says that.
3. Sagen's "as little as a 5%" was on FCAC. Re-pointed to `https://www.sagen.ca/`, which says Homebuyer 95 can work with as little as a 5% down payment. The home page still does not print a gift-letter rule. None is stated.
4. The illustration's "band above 90% and at or below 95%", and the 90.01% / 95% / 4.00% premium sentence, were on the purchase fact sheet. The fact sheet uses 90.01% to 95% for non-traditional eligibility, and "up to 90%" for a 3- or 4-unit loan. The premium rates are on the purchase page (90.01% to 95% is 4.00%; the same band with a non-traditional down payment is 4.50%). Those rows now point at the purchase page.
5. The 80% in "the fact sheet's $1,500,000 line for loans above 80%" was on the Finance page. Re-pointed to the fact sheet. The sheet says the price or lending value must be less than $1,500,000 if LTV is above 80%, and less than $1,000,000 if LTV is 80% or below.
6. "Modified on the page March 30, 2023" was skipped by the figure extractor (the words "on the page" make it look like a page number). Reworded to "last modified March 30, 2023" and sourced to B-20. The page's date modified is 2023-03-30. The guideline date October 31, 2017 is on the same page.
7. CRA's amounts-not-taxed page says you do not have to report certain amounts, including most gifts and inheritances, and that income earned on those amounts is taxable. It does not say the giver gets no deduction. That clause was removed. "You do not report the gift as income" is now "You do not have to report most gifts as income."
8. "toward" in the sample letter is now "towards."

No published threshold was wrong, so no dependent arithmetic changed. The illustration still recomputes as 5% × $500,000 = $25,000, 10% × $350,000 = $35,000, down payment $60,000, loan $790,000, 92.94% loan-to-value, and 20% of $1.5 million = $300,000. FCAC's own examples remain $400,000 → $20,000 and $600,000 → $35,000 ($25,000 + $10,000 on their page).

### Left as printed, because the pages still say it

FCAC's table uses the $1.5 million tiers, and a later sentence on the same page still says mortgage loan insurance is not available if the price is $1 million or more. CMHC's 2025 fact sheet (code 20250827-003A) uses under $1,500,000 above 80% loan-to-value and under $1,000,000 at or below 80%. Finance Canada's backgrounder raised the insured cap to $1.5 million from December 15, 2024. The post reports all three and tells the reader the insurer's sheet is what an application is written against.

Canada Guaranty's home page, opened today, does not print a gift-letter rule. The post does not invent one.

OSFI B-20's gift sentence is a letter confirming no recourse. It does not, in that sentence, limit the giver to a relative. CMHC's fact sheet does, for the traditional row. The post keeps those as two sentences.

### Checklist — 17 PASS, 1 MANUAL, 2 N/A

| # | Result |
|---|---|
| 1–5, 7–13, 15–19, 2a, 4a | PASS |
| 6 | N/A (family core, not a money page) |
| 14 | MANUAL. Lighthouse is not run by the checklist. The post adds no scripts or embeds. |
| 20 | N/A (family core) |

Item 19's script note says the category has no end-of-article book assignment. The button in the post points at `/ebooks/tax-guide/`, and `src/data/ebooks.ts` has a live Stripe link for that book at $49 CAD. Words before Sources: 3,562. The aim is 2,200–3,000. The extra length is the published tiers, the gift-versus-loan split, and the worked arithmetic. The checklist minimum for core is 2,000, which this clears.

Hero: **PASS**. `public/images/blog/gifted-down-payment-canada.png` is 1024×1024, 161,731 bytes, JPEG data in the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: kitchen table, house keys, a stack of gold loonies (loon visible) and one two-tone toonie, brick house through the window. No banknotes, no pennies, no documents, no logos, no hands or faces. Coin-rim lettering is the mint legend on a Canadian toonie, which is how the coin reads as Canadian.

## refinance-mortgage-debt-consolidation-canada — PASS

Rows after this pass: **78 sourced, 0 derived, 45 example** (123). All 78 sourced rows match. There is no derived row. The 45 example rows are the labelled break-even (every input is called an illustration in the box) or a December 5, 2026 review date. `recheck.py` recomputed the illustration: three months' interest $5,000, cash cost $7,000, interest $5,400 versus $1,500, gap $3,900 a year ($325 a month), 21 × $325 = $6,825, shortfall $175, new loan $430,000, loan-to-value 67.1875%, 80% of $640,000 = $512,000, room $112,000. All match the page.

Distinct sources: **15** in the Sources list (the CMHC purchase page was added for the 95% purchase band). **11** carry a sourced figure (Bank Act s. 418, OSFI B-20, OSFI combined-loan advisory, OSFI minimum qualifying rate, CMHC refinance, CMHC purchase, FCAC penalty, discharge, HELOC, debt consolidation, and preparing-for-a-mortgage). Breaking a contract, renewing, prepayment rights, and Interest Act s. 10 were read for the prose and do not carry an extracted number.

`node scripts/content/figures.mjs check refinance-mortgage-debt-consolidation-canada --date 2026-12-05` → PASS. Log: `figures-refinance.txt`.

### Mismatches fixed

1. The 65% in "0.60% at a loan-to-value up to and including 65%" was sourced to the FCAC HELOC page. That page's 65% is the HELOC borrowing cap, a different rule. Re-pointed to the CMHC refinance premium table, which says 0.60% up to and including 65%, and 3.10% from 85.01% to 90%. There is no row above 90%.
2. "Can a refinance go to 95%…" was sourced to the refinance page, which never says 95%. The purchase page's premium schedule goes to 90.01%–95%. That page is now in the Sources list, both 95% rows point at it, and the answer links it.
3. "By law … greater than 80%" and "Conventional loans, at or below 80%" are B-20's sentences (greater than 80 percent must be insured; equal to or less than 80 percent do not require insurance by law). They had been pointed at Bank Act s. 418, which states the same 80% cap in different words. Re-pointed to B-20. The legal-cap sentences stay on section 418.
4. "Last modified January 29, 2026" and the 2% / 5.25% in that sentence were attached to FCAC's preparing page, the first link in the paragraph. FCAC states the same two rates for banks. The sentence is OSFI's minimum qualifying rate. Re-pointed to the OSFI page, whose date modified is 2026-01-29 and whose rate is the greater of the contract rate plus 2% or 5.25%. The floor and buffer sentences were already on that page.
5. "The premium is the lesser of the rate on the increase and the rate on the total loan" does not match the footnote. The footnote takes the lesser of (premium rate × total loan) and (premium rate × the increase). The sentence now says that. The 0.20% surcharge for amortization beyond 25 years is unchanged and is on the page. The page also has a 0.60% blended-amortization surcharge on the increase; the post does not quote it and does not claim the 0.20% is the only surcharge.
6. "Variable closed mortgages often charge three months' interest only" is not on any page opened today. Removed. The answer now stays with FCAC: the charge is usually the higher of the two, and the method varies by lender. FCAC's example is still $200,000 at 6%, 36 months left, posted 4% for a 36-month term, about $3,000 versus an IRD of $12,000, penalty $12,000. FCAC itself calls those fees approximate.
7. "At maturity the charge is usually not the closed-term penalty" was tightened. The renewing page says that at the end of the term you pay the balance in full or you renew. The penalty page applies the charge when you pay the mortgage off before the end of the term.
8. Cash back is described on the breaking-the-contract page (optional feature, a percentage of the mortgage, and you may have to repay it). The paragraph now says that page, not the prepayment-rights page. The rights page does list refinancing, transferring, and prepaying more than the agreement allows.
9. Interest Act s. 10: after more than five years, paying principal and interest plus three months' further interest stops further interest. The section does not apply to a mortgage given by a corporation. It also does not apply to a prescribed mortgage given by a prescribed entity. The second exception is now in the sentence.
10. The highlight said a bank cannot go above 80% unless the slice above 80% is insured. Subsection 418(2) also covers a National Housing Act or other statutory limit, a guarantee, certain securities, and a mortgage the bank takes back on a sale. The highlight now says a Bank Act exception has to apply, including insurance of the excess. The body already listed the exceptions.
11. "Modified on the page January 29, 2026" was reworded to "last modified January 29, 2026" so the date is a sourced row. The page says Date modified: 2026-01-29.

No published cap, premium, fee range, or qualifying rate changed. The illustration inputs were not replaced with a lender's numbers.

### Left as printed, because the pages still say it

CMHC Refinance is for a self-contained secondary suite. Additional financing must be used to build that suite. Equity take-out is not permitted. Short-term rental means any rental of less than 90 consecutive days. Borrowers must already own the home, and the borrower or a close relative must live in it. Insured financing must be approved before construction or at an early stage. The post does not treat this product as a way to consolidate credit cards above 80%.

Sagen and Canada Guaranty's public home pages, opened today, do not print a refinance loan-to-value rule. The post does not state one.

The straight-switch exemption on the OSFI qualifying-rate page is an uninsured move between federally regulated lenders with no increase in the loan and no increase in the amortization. Adding other debt increases the loan. The post says the exemption does not cover that file.

FCAC's discharge ranges, read today: where the fee is not regulated, typically no charge up to $400; professional fees typically $400 to $2,500. Some provinces and territories regulate a maximum. The post does not copy one province's cap into another.

### Checklist — 17 PASS, 1 MANUAL, 2 N/A

Same pattern as the gifted post. Item 6 N/A, item 14 MANUAL (no Lighthouse run; the post adds no scripts), item 20 N/A. Items 2a and 4a PASS. Words before Sources: 3,614, above the 2,200–3,000 aim, above the 2,000 core minimum. The extra length is the Bank Act cap, the penalty example, and the labelled break-even.

The in-content button points at `/ebooks/tax-guide/`. That book has a live Stripe checkout and a $49 price in `src/data/ebooks.ts`.

Hero: **PASS**. `public/images/blog/refinance-mortgage-debt-consolidation-canada.png` is 1024×1024, 336,728 bytes, JPEG data in the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a snowy red-brick house, green door, no house number, no sign, no logo, no people, no money. The door glass is a pattern, not readable text. The scene is the house being refinanced.

## Dead links

None of the URLs in either Sources list failed. Each returned HTTP 200 with a body, on December 5, 2026.

FINTRAC paths the drafter had already dropped are still dead, and they are not cited:

- `https://fintrac-canafe.canada.ca/guidance-directives/client-clientele/client/sof-eng` → 404
- `https://fintrac-canafe.canada.ca/guidance-directives/transaction-operation/mortgage/1-eng` → 404
- `https://fintrac-canafe.canada.ca/guidance-directives/transaction-operation/real-estate/1-eng` → 404

The anti-money-laundering paragraph is OSFI B-20: apply the Proceeds of Crime (Money Laundering) and Terrorist Financing Act and its regulations, keep identification and records, and consider a suspicious transaction report to FINTRAC. No FINTRAC field list was added.

## Builds

- `npm ci` exit 0 (`npm-ci.log`)
- `npm run build:preview` exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` exit 0, 1,972 sister URLs (`sisters.log`). `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-05 --out out --sisters content/sisters.json` exit 0 (`checklist-report.md`)
- `npm run build` exit 0 (`build.log`)

`out/` and `.next/` are not committed.

## What was not verified

Lighthouse was not run (checklist item 14). No OCR tool was run on the heroes beyond viewing both images at full size. The blended-amortization 0.60% surcharge on the CMHC refinance page is real and is not quoted in the post.
