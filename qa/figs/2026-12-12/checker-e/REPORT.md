# Independent source check, part e, 2026-12-12

Checker: cloud checker 2026-12-12 e (fresh, not the drafter). Sources re-read December 12, 2026 (America/Toronto) with Playwright (system Chrome) for HTML and curl + pdftotext for the British Columbia PDF. Page text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Illustration arithmetic is in `recheck.py`, which does not call the drafter's `model.py`.

Both posts are Budgeting & Saving / debt payoff. Budgeting & Saving has no mapped ebook. Both end with the live tax-guide button. Checklist item 19 reports `end CTA: none (category has no book)` and passes, and `/ebooks/tax-guide/` is a live sales page.

Word counts are above the 2,200–3,000 aim (4,012 and 4,433 before Sources). That length is the disclosure rules and the provincial tax tables. Nothing was trimmed.

## personal-line-of-credit-canada — PASS

| | |
|---|---|
| Sourced rows | 78, all `match` |
| Derived rows | 0 |
| Example rows | 59, all `match` |
| Sources listed | 7, all HTTP 200 today |
| Source URLs used by sourced rows | 6 |

The lines-of-credit consumer page is the seventh source. Its claims in this post are not extractable numbers (interest from the withdrawal date, a minimum that is usually the interest, secured versus unsecured). Those sentences match the page read today, including "paying only the interest means that you'll never pay off the debt."

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Agent 2a and 4a PASS. 6a is recorded in the brief as not a money page and is not scored.

### Mismatches fixed

- The 2.75% in "the policy rate has since been set at 2.75%" was cited to the FCAC line-of-credit sample box. That box does not print 2.75%. The row now cites the Bank of Canada policy-rate page, whose December 9, 2026 row is target 2.75, change +0.25, from the October 28, 2026 target of 2.50.
- The $5, $40 and $20 in the sentence about the line-of-credit sample fees were cited to the credit-card sample box. That box has a $5 cash advance and a $20 over-limit fee, and it does not have the $40 returned-payment fee. The sentence is the line-of-credit sample. Those rows now cite the line-of-credit sample box, which prints $5 cash advance, $40 returned or refused payment, $20 over the limit, and $5 for an extra statement.
- "The grace period in that box is at least 21 days" was cited to the how-credit-cards-work page. It now cites the credit-card sample box, which prints an interest-free period of at least 21 days if the balance is paid in full.
- The how-credit-cards-work sentence had said institutions "must provide a minimum 21-day grace period on purchases if you pay the balance in full by the due date." The page states the 21-day duty on its own. The pay-in-full condition is the sample box, which the next paragraph already states. The duty sentence was narrowed to the page's wording.

### Confirmed, no change to the value

- December 9, 2026 press release: target raised 25 basis points to 2.75%, Bank Rate 3%, deposit rate 2.70%. The policy-rate page says that, as of 2021, a change takes effect the day after the announcement. Neither page prints a chartered-bank prime.
- FCAC sample box, dated inside the box: annual rate 10.75%, prime + 3.50%, prime 7.25% as of July 23, 2024, minimum the greater of 2% or $50, daily balance, no grace period, foreign-currency conversion 2.50%, initial limit $20,000, no annual fee. The post keeps these as the sample's July 23, 2024 figures.
- Credit-card page examples: 19% purchases and 22% cash advances, labelled as the page's examples. Minimum 21-day grace period. No grace on cash advances, cash-like transactions, or balance transfers.
- Credit-card sample box: $5,000 limit, 4.99% for the first three statements, then 19.99% purchases, 20% cash advances, 20% balance transfers, 28.99% on the next statement after a late payment, over-limit, returned payment, or broken term, minimum the greater of 2% or $10, foreign conversion 2.50%, annual fee $50, $5 cash advance, $20 over the limit, 1% balance transfer, $2 extra statement.
- Rights page: express consent, verbal consent confirmed in writing without delay, bank consent before a limit increase, monthly statement, and the every-3-months exception when the unpaid balance is less than $10. The post's "under $10" is that rule.
- Illustration, recomputed in `recheck.py`: $8,000 × 8% ÷ 365 × 30 = $52.60; at 20% = $131.51; gap $78.91; 12 × $52.60 = $631.20; 2% of $8,000 = $160. The post labels these as an illustration. The 365-day divisor is an assumption. The sample box says interest is calculated on the daily balance and does not print 365.

Hero: PASS. `public/images/blog/personal-line-of-credit-canada.png` is 1024×1024, 154,842 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a blank dark-green card, a brass house key, and a mug on a sunlit kitchen counter. No text, logos, banknotes, coins, screens, or people. Tesseract is not installed, so this is a visual check, not OCR.

## car-loan-vs-lease-canada — PASS

| | |
|---|---|
| Sourced rows | 95, all `match` |
| Derived rows | 0 |
| Example rows | 87, all `match` |
| Sources listed | 8, all HTTP 200 today |
| Source URLs used by sourced rows | 6 |

The financing-options page and the protections page are the other two sources. Their claims here are not extractable numbers (a lease is typically 3 to 5 years, payments are generally lower than a loan of the same term, a disclosure of the total cost before the agreement). Those sentences match the pages read today.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL. Agent 2a and 4a PASS. 6a is recorded in the brief as not a money page and is not scored. Item 9 passes (57-character title; half the query words are present). Overlap with the nearest post is 0.8%. Sister-site check used 1,604 URLs.

### Mismatches fixed

- The post said Revenu Québec's lease example stated $20,000, a $5,000 trade-in, an $8,000 residual, 48 months and a 0% assumption, and that the monthly result was not in the text. The result is on the live page, inside the collapsed Example disclosure (`display: none` until opened). The page prints $15,000 after the trade-in, a $7,000 cost to lease, a pre-tax payment of $145.83 ($7,000 ÷ 48), GST $7.29 (5%), QST $14.55 (9.975%), and a monthly total of $167.67. The footnote on the $15,000 line assumes a 0% interest rate. `recheck.py` matches those cents. The post now quotes the page's example and labels it as Revenu Québec's, not a quote. Nine new sourced rows were added for the figures the earlier draft had omitted.
- The sentence that called the $25,000 table "the page's own long-term example" was narrowed. The depreciation section has a separate negative-equity illustration (a $31,300 example). This post still does not repeat those dollars. The $25,000 table remains FCAC's labelled interest example.
- "From this desk" was removed from the calculator sentence. The federal vehicle-lease calculator linked from the FCAC options page (`https://ic.gc.ca/app/scr/oca-bc/ssc/vehicule.html`) returned HTTP 503 on December 12, 2026 (saved as `pages/ised-calculator.txt`). It is not a source. The post does not convert a money factor. No FCAC car page and not the Ontario page prints that conversion.

### Confirmed, no change to the value

- FCAC risks page, labelled "for illustrative purposes only": a loan of 72 months or more is long-term. After 1 year a new car may be worth 25% less; within the next 4 years it typically loses 15% to 25% a year. The $25,000 / 5% table prints $1,974 and $26,974 over 36 months, $4,681 and $29,681 over 84 months, and $2,707 more, more than twice the interest. An independent declining-balance amortization of $25,000 at 5% is $1,973.72 over 36 months and $4,681.40 over 84 months, which rounds to the dollars FCAC prints. The post cites FCAC's table, not this amortization.
- CRA place-of-supply page, rates at the top: 5% GST in a non-participating province, 13% HST in Ontario, 14% HST in Nova Scotia on or after April 1, 2025, 15% HST in any other participating province. The 15% bullet appears once. Examples call New Brunswick, Newfoundland and Labrador, and Prince Edward Island participating, and Alberta, Saskatchewan, Manitoba, and Quebec non-participating. They do not put that label on British Columbia. A specified-motor-vehicle lease longer than 3 months is taxed each interval in the province of registration. The page's example is a two-year Nova Scotia lease.
- Ontario vehicle-rights page: no cooling-off period; the contract is usually binding when signed; the 90-day cancellation is described for a purchase when history or features are missing or wrong; a lease statement must show the implicit finance charge, the total lease cost, and the APR; if the statement is not received the implicit finance charge is not payable; after two-thirds of a financed car is paid, seizure needs an Ontario Superior Court of Justice order. A residual obligation lease is wholesale value versus resale value, with a statutory cap. The post does not extend the 90-day right or the seizure limit to a lease.
- PST 116, revised April 2026: lease price includes payments, a down payment, trade-in value, disposition fees, finance charges, late charges, early-termination charges, and distance-travelled charges. Trade-in credits do not reduce the PST rate or the lease price. The lease price does not include GST. Table 1 passenger brackets, including leases, match the post. Table 2 zero-emission 7% band is under $75,000, for the first lease payment due after February 22, 2022, in effect until February 22, 2027. When the 15% or 20% PST rate applies, PST is in the GST base; at lower rates it generally is not.
- Revenu Québec rate table: GST 5% from January 1, 2008; QST 9.975% from January 1, 2013.
- Illustration, recomputed in `recheck.py`: pre-tax $30,000, residual $18,000, 48 months, 6%, Ontario HST 13%. Loan amount $33,900, payment $796.14, total $38,214.72, interest $4,314.72. Lease depreciation $250 and average-capital finance $120, pre-tax $370, payment with HST $418.10, payments $20,068.80, buyout $20,340, lease-then-buy $40,408.80, which is $2,194.08 more. Finance over the term is $5,760. The post labels this as an illustration and says the lease finance line is average capital, not a money factor and not the loan's declining balance.

Hero: PASS. `public/images/blog/car-loan-vs-lease-canada.png` is 1024×1024, 296,542 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a silver hatchback on a snowy residential street, plate out of frame, no readable badges or signs. No text, logos, banknotes, or coins. Tesseract is not installed, so this is a visual check, not OCR.

## Dead links

None of the URLs in either Sources list failed. All 15 fetched sources returned HTTP 200.

The ISED / Innovation, Science and Economic Development vehicle-lease calculator, which is linked from the FCAC options page and is not in either Sources list, returned HTTP 503. No figure depends on it.

## Checklist logs

`build-preview.log` and `build.log` both exit 0. `sisters.log` exit 0. `checklist.log` and `checklist-report.md` are the December 12, 2026 run. `figures-loc.log` and `figures-car.log` are the figure checks. `recheck.log` is the independent arithmetic.

Item 14 is MANUAL because Lighthouse was not run. The posts add no scripts. Items 6 and 20 are N/A (not a money page; family `core`).

## What was not verified

- Lighthouse / Core Web Vitals (item 14).
- OCR of the heroes (no Tesseract binary). The verdict is from a full-size view plus the file checks.
- The body of the federal lease calculator, because that service returned 503. The post does not state a money-factor conversion.
