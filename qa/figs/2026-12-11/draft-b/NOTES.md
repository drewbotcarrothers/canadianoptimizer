# Draft B notes — 2026-12-11

Drafter B. Checker should re-open every sourced figure. `verify.status` is left `unverified` on purpose.

Credit Cards has no book in `CATEGORY_EBOOKS` (`default: null`). These posts follow that mapping and the 2026-11-29 hub post: no ebook CTA. Checklist item 19: "end CTA: none (category has no book)".

No cardholder agreement was read. Issuer minimum-payment formulas are described only in the words FCAC printed ("usually $10", "typically 3%"). No bank's own percentage is stated.

The Cost of Borrowing (Banks) Regulations (SOR/2001-101) are repealed (Justice Laws: repealed 2022-06-29 by SOR/2021-181). The live bank rule is Bank Act s. 627.34. The parallel rule for trust companies, retail associations and insurance companies is SOR/2009-257 s. 3, which no longer lists banks.

Quebec's consolidated Consumer Protection Act s. 126.1 prints a 5% floor and points at the transitional provision in 2017, c. 24, s. 82, but does not print the phase-in percentages. Those earlier steps are not restated. FCAC's payoff page says the Quebec resident minimum has been 5% since August 1, 2025.

Provincial credit unions and store cards that are outside the Bank Act definition and outside SOR/2009-257 are not given a federal 21-day number on the pages read today. The posts say that, rather than inventing one.

Illustration arithmetic is in `model.py` in this folder. Grace-period interest is uncompounded daily (`round(800 * 0.20 / 365 * 38, 2) = 16.66`). Minimum-payment paths are monthly, half-up to the cent, not the statement estimate in s. 66 (which rounds the balance up to the next hundred dollars and uses a 360-to-366-day year).

Checklist (`checklist-report.md`): both posts FAIL only item 3 (figures not yet re-verified). Item 14 is MANUAL. Items 6 and 20 are N/A. Everything else PASS. Overlap 1.9% and 2.3%. `npm run build` exited 0 (`build.log`). `build:preview` exited 0.

## credit-card-grace-period-canada

- Title: Credit Card Grace Period in Canada: How the 21-Day Rule Works
- Family: core. Subcategory: `balance-transfer-low-interest`.
- Words before Sources: 4,342 (above the 2,200–3,000 aim; the extra length is the Bank Act rule kept separate from Quebec s. 127.1, plus who is and is not covered).
- Figures: 36 sourced, 16 derived, 39 example (91 rows).
- Sources, all reviewed December 11, 2026:
  - Bank Act s. 627.34 and s. 627.01 (Act current to November 29, 2026)
  - SOR/2009-257 s. 3
  - Financial Consumer Protection Framework Regulations, SOR/2021-181, credit-card provisions (ss. 59, 60, 64, 66)
  - Cost of Borrowing (Banks) Regulations, SOR/2001-101 (repealed)
  - FCAC, Paying off your credit card (page modified October 15, 2025)
  - FCAC, Getting a credit card: know your rights (page modified October 15, 2025)
  - Quebec Consumer Protection Act, CQLR c. P-40.1, ss. 119.1, 125, 126, 127, 127.1
- Hero: yes. A blank white card on a wooden kitchen table beside a mug and a house key, morning window light. No text. Alt falls back to the post title (the post type has no separate alt field; the blog template uses the title).

## credit-card-minimum-payment-canada

- Title: Credit Card Minimum Payments in Canada: Rules and Real Payoff Time
- Family: core. Subcategory: `balance-transfer-low-interest`.
- Words before Sources: 3,493.
- Figures: 49 sourced, 69 derived, 64 example (182 rows).
- Sources, all reviewed December 11, 2026:
  - Financial Consumer Protection Framework Regulations, SOR/2021-181, ss. 59, 60 and 66
  - FCAC, Paying off your credit card, including its $2,000 / 18% table and the August 1, 2025 Quebec sentence (page modified October 15, 2025)
  - FCAC credit-card payment calculator (linked from that page; no figure was taken from the calculator itself)
  - FCAC, Getting a credit card: know your rights (page modified October 15, 2025)
  - Quebec Consumer Protection Act ss. 126, 126.1 and 127.2
  - Bank Act s. 627.35 (allocation of the amount above the minimum, including the 50-cent rounding)
- Hero: yes. Overhead of a stack of blank cards, one single blank card, a blank notepad and a pen on a kitchen counter. No text. Alt is the post title, same as above.

## Inbound links

Related lines pointing at both new posts were added, just before the footer, in:

- `best-balance-transfer-credit-cards-canada`
- `balance-transfer-vs-consolidation-loan-canada`
- `debt-payoff-vs-investing-canada`
- `debt-management-plan-canada`
- `credit-card-utilization-applications-credit-score-canada`

Hub `startHere` and two decision questions were updated. The two new posts also link each other. Checklist inbound count: 6 each.
