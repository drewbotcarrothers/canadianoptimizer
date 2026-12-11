# Draft E notes — 2026-12-11

Drafter e. Branch `draft-2026-12-11-e`. No pull request. Sources were fetched on December 11, 2026 (curl, HTTP 200). Saved text is in `pages/*.txt` with `pages/*.url`. The CMHC purchase fact sheet PDF is `pages/cmhc-purchase-fact-sheet.pdf`. Arithmetic is `model.py`. Figure `verify.status` is left `unverified` for the fresh checker. Checklist item 3 fails only on that unverified status. Item 14 is Lighthouse MANUAL. Every other checklist item passed, including N/A where the family is not programmatic or a money page.

## minimum-down-payment-canada

- Title: Minimum Down Payment in Canada: The 5/10/20 Rule Explained
- Family: core
- Subcategory: `first-time-buyers` (`/category/real-estate/first-time-buyers/`)
- Words before Sources: 3,254 (aim was about 2,200–3,000; the eight-row table and the price-cap conflict account for the extra length)
- Figures: 187 sourced, 57 derived, 16 example (260 rows; 276 number hits because repeated values in one sentence share a row id). None stamped `match`.
- Hero: yes. A brass key on the peeling front step of a pale yellow Canadian bungalow, snow on the lawn, no text, no people, no banknotes.

Sources, all reviewed December 11, 2026:

- FCAC, How much you need for a down payment
- Department of Finance Canada, Delivering the boldest mortgage reforms in decades (September 24, 2024 backgrounder; effective December 15, 2024)
- CMHC Purchase, including the premium schedule
- CMHC Purchase fact sheet (PDF, marked ©2025)
- CMHC premium information for homeowner and small rental loans
- CMHC Home Start
- CMHC rental income
- CRA, The Home Buyers' Plan (withdrawal limit currently $60,000)
- CRA, First Home Savings Account (first-year participation room $8,000; lifetime ceiling not restated, because that figure is not on the overview page read today)

Unsure / conflicts left in the prose rather than resolved:

- FCAC still says mortgage loan insurance is not available at a purchase price of $1 million or more. Finance's December 15, 2024 parameters, the fact sheet, and the Purchase HTML page print a high-ratio cap under $1.5 million. The fact sheet also keeps a separate cap of less than $1,000,000 when loan-to-value is 80% or lower. The Purchase HTML page does not repeat that $1,000,000 line.
- The Purchase HTML page says the maximum amortization is 25 years and points 30-year buyers to Home Start. The ©2025 fact sheet says 30 years is available on Purchase itself when loan-to-value is above 80% and the borrower is a first-time buyer or is buying a newly built home. Home Start's own page prices the 90.01%–95% band at 4.20% (4.70% non-traditional).
- The premium page says an amortization beyond 25 years is subject to a 0.20% surcharge. That sentence sits after the refinance schedule. The post quotes it and notes that 4.20% minus 4.00% is the same 0.20 point gap. CMHC does not say, on the pages read, that the Home Start rate is the Purchase rate plus that surcharge.
- Provincial sales tax on the premium: FCAC names Ontario, Manitoba and Quebec. CMHC's premium page names Ontario, Quebec and Saskatchewan and does not name Manitoba. Neither page prints a rate. No rate is given.
- A 1-unit property that is not owner-occupied and is the subject of the application is not eligible for mortgage loan insurance (CMHC rental-income page). The small-rental premium schedule (non-owner-occupied, 2–4 units) stops at 80% loan-to-value (1.45%, 2.00%, 2.90%). The pages do not print the sentence "rentals require 20% down." The post does not invent that sentence.
- No separate cottage percentage is printed. The property must be suitable for full-time, year-round occupancy. The fact sheet allows two insured properties per borrower, both homeowner-occupied.
- 5-gram overlap with `gifted-down-payment-canada` is 7.7% (checklist passes under 30%). The shared phrases are the official tier and source wording both pages have to state. The dataset is different: eight prices and both premium columns, which that page does not carry.

## mortgage-pre-approval-canada

- Title: Mortgage Pre-Approval in Canada: What It Is and What It Isn't
- Family: how-to
- Subcategory: `first-time-buyers`
- Words before Sources: 3,091
- Figures: 48 sourced, 30 derived, 19 example (97 rows). None stamped `match`.
- Hero: yes. Two plain mugs and a blank notebook on a kitchen table, looking out at snow-covered brick houses. No text, no people, no screens.

Sources, all reviewed December 11, 2026:

- FCAC, Getting preapproved for a mortgage (60 to 130 days, depending on the lender; the process does not guarantee approval; document list)
- FCAC, Preparing to get a mortgage (stress test for banks: higher of 5.25% and the negotiated rate plus 2%, insured and uninsured; housing costs should not exceed 39% and total debt load should not exceed 44%; 50% of condo fees)
- OSFI, Minimum qualifying rate for uninsured mortgages (greater of contract plus 2% or 5.25%; page date-modified line reads 2026-01-29, written in the post as January 29, 2026)
- CMHC Purchase (GDS 39% and TDS 44% as maximum thresholds; credit score 600; 25-year maximum on the HTML page unless 30 years applies)
- FCAC down-payment page, for the 4% interest rate assumed in its cost table, reused here as an illustration contract rate and labelled as not an offer, and for the 20% insurance line

The worked mortgage is our arithmetic in `model.py`: illustration income $144,000, other debt $800 a month, tax $400, heat $175, no condo fees, qualifying rate 6% because 4% plus 2 points beats the 5.25% floor, TDS binds, principal rounded to $610,341, qualifying payment $3,905.00, contract payment $3,210.52. Canadian semi-annual compounding. This is a maximum mortgage, not a purchase price. That conversion is the live affordability guide, which uses a different income and rate.

No single lender's rate-hold length is quoted. FCAC's only printed length is 60 to 130 days. No point-drop for a credit inquiry is stated, because no page read today prints one.

Overlap with `mortgage-stress-test-canada` is low (closest checklist neighbour was the refinance guide at 1.7%). This page is the shopping letter and one household's payment cap. It does not restate the renewal exemption list.

## Ebook

Real estate has no mapped book in `CATEGORY_EBOOKS`. Both posts use the live tax-guide CTA and the $49 CAD price, the same markup as the gifted-down-payment and affordability posts in this hub. Checklist item 19 passed.

## Hub

`real-estate/first-time-buyers` `startHere` now leads with both slugs, and one decision question was added. Related lines were added on the live gift, affordability, first-time buyer, CMHC, stress-test, and Canadian mortgage guide pages.
