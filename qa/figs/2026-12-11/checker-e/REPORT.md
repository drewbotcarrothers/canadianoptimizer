# Independent source check — 2026-12-11 part e

Checker: cloud checker 2026-12-11 b (fresh, not the drafter). Branch `check-2026-12-11-e`, started from `draft-2026-12-11-e`. Posts are the two registered in `src/data/nov2026/batch-2026-12-11-e.ts`. Both are Real Estate / first-time buyers, not insurance.

Every source URL in the two Sources lists was opened on December 11, 2026. Canada.ca, Finance, CRA, FCAC and OSFI were read with headless Chrome (Playwright). CMHC HTML was fetched the same day (HTTP 200). The first Playwright `innerText` pass missed eligibility copy that sits in collapsed markup, and clicking those controls followed a sign-in link, so the saved CMHC text is the page HTML converted to text, which includes that markup. The CMHC purchase fact sheet PDF was fetched with curl (HTTP 200, 667,947 bytes) and extracted with `pdftotext`. Sidecars are in `pages/*.url`. Nothing below was typed in from memory of an earlier batch.

## minimum-down-payment-canada — PASS

Figures after the text edits and `recheck.py`: **193 sourced, 57 derived, 16 example. All 266 match.** Nine distinct sources, all HTTP 200, all still listed under Sources and marked reviewed December 11, 2026. `node scripts/content/figures.mjs check minimum-down-payment-canada --date 2026-12-11` passes.

Checklist: **17/20 PASS**, item 6 N/A (not a money page), item 20 N/A (not a programmatic family), item 14 MANUAL (Lighthouse is not run by the script; the post adds no scripts). No FAIL and no WARN. 2a and 4a recorded in the brief. 6a is recorded there as well; the checklist omits 6a when `money` is false. Closest 5-gram overlap is `gifted-down-payment-canada` at 7.6%. Sister-site check ran against 1,852 URLs.

Hero: **PASS.** `public/images/blog/minimum-down-payment-canada.png` is 1024×1024, 175,820 bytes, with IPTC `trainedAlgorithmicMedia`. Full-size view is a brass key on the worn step of a pale house, snow on the lawn. No text, screens, documents, banknotes, coins, logos, or people.

### Mismatches found and fixed

- The rental-income page's text version says a 1-unit property that is not owner-occupied and is the subject of the application "Cannot proceed, not eligible for Mortgage Loan Insurance." It does not print "5%" and it does not mention a suite. The sentence "There is no 5% path on that line" and the suite clause were removed. The post now says the page prints no down-payment percentage for that file, and that it does allow rental-income methods for a 2- to 4-unit property whether or not the owner lives there. That matches the diagram.
- The Purchase HTML page says the maximum amortization is 25 years, and that a buyer may qualify for 30 years through Home Start. The ©2025 fact sheet says the maximum is 25 years, or 30 years on Purchase itself when loan-to-value is above 80% and the borrower is a first-time buyer or is buying a newly built home. The drafter's notes named this conflict, and the prose did not. Both wordings are now in the post, with the statement that the two CMHC texts do not agree.
- One 80% row ("CMHC's $1,500,000 line for loans above 80% loan-to-value") cited the Purchase HTML page. That page states a homeowner cap below $1,500,000 and does not attach the cap to 80%. The fact sheet does (`less than $1,500,000 if LTV > 80%`). `sourceUrl` for that row now points at the fact sheet, which is already in Sources.

### Confirmed, left as written

FCAC's table is still 5% up to $500,000, 5% of the first $500,000 plus 10% above that up to $1.5 million, and 20% at $1.5 million or more. FCAC's own examples are $400,000 → $20,000 and $600,000 → $35,000. FCAC still says mortgage loan insurance is not available at a purchase price of $1 million or more (page details 2025-10-15). Finance's September 24, 2024 backgrounder still sets the high-ratio cap at a property value under $1.5 million for applications lenders submit on or after December 15, 2024, with 5 per cent up to $500,000 and 10 per cent between $500,000 and $1.5 million, and loan-to-value greater than 80 per cent. The fact sheet still splits the cap at $1,000,000 when loan-to-value is 80% or lower. The post reports the disagreement and does not pick a winner.

CMHC Purchase premiums in the 90.01%–95% band are 4.00% and 4.50%. Home Start in that band is 4.20% and 4.70%, and Home Start is only above 80% loan-to-value with a price below $1,500,000. The premium page's 0.20% longer-amortization surcharge still sits after the refinance schedule; the post does not treat 4.20% as that surcharge added to 4.00%. Provincial sales tax: FCAC names Ontario, Manitoba and Quebec; CMHC names Ontario, Quebec and Saskatchewan and does not name Manitoba. Neither page prints a rate. The small-rental schedule is 1.45%, 2.00% and 2.90%, and it stops at 80% loan-to-value. HBP withdrawal limit is currently $60,000. FHSA first-year participation room is $8,000. The lifetime FHSA ceiling is not on the overview page and is not stated here.

The eight-price table was recomputed in `recheck.py` (not the drafter's `model.py`). Every minimum loan-to-value is above 90% (lowest 91.7857% at $1,400,000). Premiums are 4% and 4.5% of the base loan, rounded half-up to the cent. $1.5 million at 20% is $300,000 down and an 80% loan. CMHC's own $760,000 example is $51,000 down, and the same tiers produce that figure.

## mortgage-pre-approval-canada — PASS

Figures: **51 sourced, 31 derived, 16 example. All 98 match.** Five distinct sources, all HTTP 200, reviewed December 11, 2026. The figures check passes.

Checklist: **17/20 PASS**, item 6 N/A, item 20 N/A, item 14 MANUAL. No FAIL and no WARN. 2a and 4a recorded. 6a recorded in the brief and omitted by the script because this is not a money page. Closest overlap is `refinance-mortgage-debt-consolidation-canada` at 1.7%.

Hero: **PASS.** 1024×1024, 186,470 bytes, IPTC `trainedAlgorithmicMedia` present. Two plain mugs and a blank notebook on a kitchen table, looking out at snow-covered brick houses. No readable text, screens, banknotes, coins, logos, or people. The scene is house-shopping, which is the subject of a pre-approval.

### Mismatches found and fixed

- The post said semi-annual compounding "reproduces FCAC's own total-cost examples." FCAC's cost table does not state the convention. Recomputed here: monthly rate `(1 + annual/2)^(1/6) - 1`, payment rounded to the cent, 300 payments plus the down payment. The 5% row matches FCAC's $643,649. The 10% row comes out $625,714 against FCAC's $625,712. The 20% row comes out $584,978 against FCAC's $584,979. The sentence now says the formula matches the 5% row under that rounding, and that the other two rows differ by a dollar or two. Those FCAC totals are not added to the post.
- "Room for an alternative history if there is no Canadian file" was stronger than the page. CMHC says it may consider alternative methods of establishing creditworthiness for borrowers without a credit history. The sentence now says that.
- In the information-gain line, 39% and 44% were logged as examples. They are CMHC Purchase's published maximum thresholds, so those two rows are now sourced to the Purchase page. The $3,905 in the same sentence is the illustration's principal-and-interest room (4,480 − 575) and is now derived. `recheck.py` reproduces $610,340.66 before rounding, $610,341 after half-up to the dollar, a qualifying payment of $3,905.00 and a 4% contract payment of $3,210.52.

### Confirmed, left as written

FCAC: a pre-approval may also be called a prequalification or a preauthorization; it can lock a rate for 60 to 130 days depending on the lender; it does not guarantee approval; the approved amount depends on the property and the down payment. The document list matches, including notices of assessment for the past 2 years if self-employed. FCAC's questions include whether a lower rate during the hold is automatic. That is FCAC's question, not a claim that the rate changes automatically.

FCAC preparing page: banks use the higher of 5.25% and the negotiated rate plus 2%, insured and uninsured; housing costs should not exceed 39% and total debt load should not exceed 44%, and a borrower may still qualify slightly above either; housing costs include 50% of condo fees. OSFI, date modified 2026-01-29: the greater of the contract rate plus 2% or 5.25% for uninsured mortgages; the buffer and the floor are reviewed at least annually; OSFI expects the rate on most newly underwritten uninsured mortgages and does not expect it on an uninsured straight switch at renewal with no increase in amortization or loan amount. CMHC Purchase: GDS 39% and TDS 44% as maximum thresholds at that same qualifying rate; credit score of at least 600; HTML page maximum amortization 25 years unless the buyer qualifies for 30. The 4% contract is the rate FCAC assumed in its cost table, labelled as not an offer on December 11, 2026. No page read today prints a point drop for a credit inquiry, and the post does not estimate one.

The illustration inputs ($144,000, $800, $400, $175, no condo fees, 25 years) are inside the box headed "Illustration, not a pre-approval."

## Ebook

Real estate has no book in `CATEGORY_EBOOKS`. Both posts link the live tax guide at `/ebooks/tax-guide/` ($49 CAD), the same CTA the other first-time-buyer pages use. Item 19 passes. The insurance-guide note does not apply to these two posts.

## What was not verified

Lighthouse was not run (checklist item 14, MANUAL). No OCR binary was available; the hero verdict is from a full-size visual inspection. FCAC does not publish the rounding rule behind its cost table, so the $1 and $2 gaps on the 10% and 20% rows are reported rather than "corrected" into a figure FCAC did not print.
