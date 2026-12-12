# Draft E notes, 2026-12-12

Drafter only. Figure `verify.status` is left `unverified` for the fresh checker. Checklist item 3 fails only on that. Item 14 is manual (no Lighthouse). Items 6 and 20 are N/A.

There is no subcategory named borrowing. Both posts use `budgeting-saving` / `debt-payoff` (`/category/budgeting-saving/debt-payoff/`).

Budgeting & Saving has no ebook in `CATEGORY_EBOOKS`. The posts still end with the live tax-guide button used by the other debt posts (`Get the 2026 Tax Guide — $49 CAD`). The checklist reports `end CTA: none (category has no book)` and passes.

Word counts are above the 2,200–3,000 aim because the disclosure rules and the provincial tax tables are written out, not because of filler. Overlap with the nearest live post is about 1%.

## personal-line-of-credit-canada

- Title: Personal Line of Credit in Canada: How It Works and What It Costs
- Family: core. Subcategory: debt-payoff.
- Words before Sources: 4,025. Direct answer: 72 words.
- Figures: 78 sourced, 0 derived, 59 example.
- Hero: yes. A blank dark-green card and a brass house key on a sunlit kitchen counter, with a mug. No text, people, or banknotes.
- Sources read December 12, 2026:
  - FCAC, Lines of credit
  - FCAC, Lines of credit, know your rights
  - FCAC sample information box for a line of credit (prime printed as of July 23, 2024)
  - FCAC, How credit cards work
  - FCAC sample information box for a credit card
  - Bank of Canada policy-rate page (target 2.75% on December 9, 2026; October 28, 2026 target 2.50%; change of 0.25; a change takes effect the day after the announcement)
  - Bank of Canada press release, December 9, 2026 (target 2.75%, Bank Rate 3%, deposit rate 2.70%, increase of 25 basis points)
- The Bank of Canada does not publish a chartered-bank prime. The 7.25% prime, the 3.50% spread and the 10.75% rate are the FCAC sample box, dated July 23, 2024 inside the box. They are not a December 2026 quote.
- Illustration (model.py): $8,000 for 30 days at 8% on a 365-day year is $52.60; at 20% it is $131.51; the gap is $78.91. The 365-day divisor is an assumption. The FCAC sample says interest is calculated on the daily balance and does not print 365.
- A national administration fee was not on the FCAC page.

## car-loan-vs-lease-canada

- Title: Car Loan vs Lease in Canada: How to Compare the Real Cost
- Family: core. Subcategory: debt-payoff.
- Words before Sources: 4,392. Direct answer: 70 words.
- Figures: 86 sourced, 0 derived, 87 example.
- Hero: yes. A silver hatchback on a snowy Canadian residential street, plate out of frame, no readable badges or signs.
- Sources read December 12, 2026:
  - FCAC, Car financing options (lease typically 3 to 5 years; payments generally lower than a loan of the same term; wear and early exit)
  - FCAC, Financial risks when buying a car (25% after one year; 15% to 25% in each of the next four years; 72 months or more is long-term; the $25,000 / 5% table: $1,974 and $26,974 over 36 months, $4,681 and $29,681 over 84 months, $2,707 more)
  - FCAC, How you're protected when buying a car
  - CRA GST/HST place-of-supply page (5% GST non-participating; 13% Ontario; 14% Nova Scotia on or after April 1, 2025; 15% any other participating province; a specified-motor-vehicle lease longer than 3 months is taxed each interval in the province of registration)
  - Ontario, Buying a new or used vehicle, your rights (no cooling-off period; lease statement must show APR, implicit finance charge and total lease cost; 90-day cancellation is described for a purchase; seizure limit after two-thirds of a financed car is paid)
  - British Columbia PST 116, revised April 2026 (passenger-vehicle brackets including leases; ZEV 7% band under $75,000; those ZEV rates in effect until February 22, 2027; distance charges are part of the lease price; trade-in does not reduce PST)
  - Revenu Québec GST/QST rate table (GST 5% from January 1, 2008; QST 9.975% from January 1, 2013)
  - Revenu Québec, Lease of a road vehicle (GST and QST on monthly payments and on an amount paid at the end)
- Illustration (model.py): pre-tax $30,000, residual $18,000, 48 months, 6%, Ontario 13% HST. Loan payments $38,214.72. Lease payments $20,068.80. Buyout $20,340. Lease-then-buy $40,408.80, which is $2,194.08 more than the loan in this illustration. The lease finance line is average capital, not a money factor and not a declining-balance amortization.
- Unsure / not used:
  - ISED's vehicle lease calculator returned a block page (and WebFetch returned 503). No money-factor conversion was printed on the FCAC or Ontario pages, so none is given.
  - Revenu Québec's lease example states $20,000, a $5,000 trade-in, an $8,000 residual, 48 months and a 0% assumption. The monthly result was not in the text returned with the page, so it is not repeated.
  - The CRA examples call Alberta, Saskatchewan, Manitoba and Quebec non-participating. They do not put that label on British Columbia. PST 116 is the BC source. The 5% GST rate is cited as the CRA rate for a non-participating province, not as a sentence that names British Columbia.
  - The 15% HST for New Brunswick, Newfoundland and Labrador and Prince Edward Island is the page's "any other participating province" bullet. The page calls those three participating and does not print 15% beside their names.
  - No national cents-per-kilometre charge was printed.

## Checklist

`npm run build:preview` succeeded. `node scripts/content/sisters.mjs` succeeded (1,604 URLs). `npm run content:check -- --date 2026-12-12` is in `checklist-report.md`. Only item 3 fails, and only because sourced rows are unverified. Item 14 is manual. `npm run build` log is `build.log`.
