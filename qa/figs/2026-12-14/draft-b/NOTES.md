# Draft B — 2026-12-14

Drafter notes for the fresh source check. Figures are classified. `verify.status` is left `unverified` on purpose. Item 3 of the checklist fails only because of that. Item 14 is MANUAL. Every other item passed on the re-run saved in `checklist-report.md`. `npm run build` and `npm run build:preview` both exited 0 (`build.log`, `build-preview.log`). Sister list: `sisters.log` (1,606 URLs).

Subcategories used: ESPP is `taxes/investment-tax` (hub `/category/taxes/investment-tax/`). Online selling is `taxes/self-employed-business-tax` (hub `/category/taxes/self-employed-business-tax/`). Both slugs exist in `src/data/taxonomy.ts`. Ebook CTAs follow `ebookForPost`: tax guide for investment tax, self-employed guide for the self-employed hub (`CATEGORY_EBOOKS` in `src/data/ebooks.ts`).

Word counts are above the 2,200–3,000 aim and above the 2,000 core minimum. Overlap is 2.0% and 2.7%. The extra length is the T4/deduction/CCPC conditions and the T2125 inventory and export conditions, not a second copy of the RSU page or the GST registration page.

## espp-canada-tax

- Title: Employee Stock Purchase Plans (ESPP) in Canada: How the Discount Is Taxed (73 characters)
- Family: core
- Subcategory: investment-tax
- Words before Sources: 4,063
- Figures: 39 sourced, 0 derived, 47 example (86 rows; duplicate mentions share a row)
- Hero: yes. Winter photograph of a Canadian brick-and-glass office building, a bicycle at a rack, snow, no people, no lettering. Raw: `qa/draft-2026-12-14/heroes/raw/espp-canada-tax.jpg`. A first kitchen-and-laptop frame was rejected as a weak topic link.
- Sources, all reviewed December 14, 2026:
  - Guide T4130, security options (employee stock purchase plan, benefit, box 14, codes 38/39/41/90/91/92, paragraph 110(1)(d) and (d.1), CCPC timing, May 22, 1985)
  - Guide T4037, Capital Gains – 2025 (eligible-security cost base, 10% specified shareholder, March 4, 2010 deferral cutoff, March 13, 2025 share example, foreign-currency conversion, $200 foreign-currency reporting line)
  - Form T1135 page ($100,000 cost, $250,000 Part A line, April 30 for individuals who are not in the self-employed filing group)

Unsure / deliberately not stated:

- The adjusted-cost-base addition in Guide T4037 is printed under eligible securities (purchase price plus the benefit included, even if the deduction was claimed). The guide does not print a second addition for a plan that fails the "price not less than fair market value when the agreement was made" test. The illustration uses the printed addition and does not claim the one-half deduction.
- A 2026 inclusion rate is not stated. The 2025 guide's share example says fifty percent of that capital gain would be taxable. The glossary defines the inclusion rate for 2024 as one-half.
- Income Tax Folio S5-F4-C1 is named only because Guide T4037 points to it. The folio URL tried returned 404, so the folio is not quoted.
- Justice Laws returned 403, so the Act is not quoted.
- In-kind RRSP/TFSA contributions of the shares are not described. The post links the existing in-kind page and does not state a result.
- Registered in `batch-2026-12-14-b.ts` only. Inbound Related lines added on the RSU post, the T5008 post, Form T1135, and the capital-gains post.

## online-seller-taxes-canada

- Title: Selling Online in Canada: Etsy, eBay, Shopify and Amazon Tax (60 characters). Shortened from the longer working title so it stays at or under 75 characters. Slug unchanged.
- Family: core
- Subcategory: self-employed-business-tax
- Words before Sources: 3,829
- Figures: 47 sourced, 0 derived, 46 example (93 rows)
- Hero: yes. Daylight photograph of blank cardboard boxes and a roll of kraft paper on a dining table in a Canadian apartment, no labels, no people. Raw: `qa/draft-2026-12-14/heroes/raw/online-seller-taxes-canada.jpg`.
- Sources, all reviewed December 14, 2026:
  - Guide T4002 Chapter 1 (what a business is, fiscal period, December 31 year-end, 12-month maximum, accrual)
  - Guide T4002 Chapter 2 (Part 3D, lines 8300, 8500, 8320, 8340, 8360, 8519, inventory methods, artistic-endeavour zero election)
  - Guide T4002 Chapter 3 (line 9275 delivery, line 9945 business-use-of-home, the 24-hour split, the loss limit)
  - Form T2125
  - Guide T4037 personal-use property ($1,000 floor)
  - GST/HST registration page ($30,000, calendar quarters, zero-rated supplies included, exclusions)
  - GST/HST imports and exports (zero-rated at 0%, mail or courier outside Canada, 60-day non-resident rebate)
  - Who is affected by digital-platform reporting (fewer than 30 relevant activities for goods and consideration not over $2,800)
  - Individual instalments (more than $3,000, Quebec $1,800, for 2026 and either 2025 or 2024; March 15, June 15, September 15, December 15; farmers and fishers December 31; April 30 lump sum)
  - Records retention (six years, calendar year for individuals, indefinite property history, late-filing restart) and business records ($100 receipt rule)

Unsure / deliberately not stated:

- Guide T4002 lists opening inventory, closing inventory, and purchases as what you need for the cost of goods sold, and it defines gross profit as gross business income minus that cost. It does not print "opening plus purchases minus closing" as an equation. The illustration's $5,500 is this page's subtraction of those three example amounts, labelled as such.
- The chapters do not name a platform fee or Etsy, eBay, Shopify, or Amazon. The post does not assign a Shopify fee to a line number. Inbound freight is the purchases sentence. Outbound freight is line 9275. A selling fee that is not already on another line is an other expense only if it was incurred to earn income.
- The employee home-office page is linked only as the form a T2125 seller does not use.
- A June 15 T1 filing date was not on the pages read today, so it is not stated. The instalment page's April 30 lump-sum sentence is stated.
- The $30,000 tests are summarized and linked to the live registration guide rather than repeating that guide's candle and consulting examples.
- Page archives for T1135, the platform "who is affected" page, instalments, records, business records, and Form T2125 are extracts of the sentences read, not full HTML dumps. Guide T4130, Guide T4037, the three T4002 chapters, the registration page, and the imports-and-exports page are the full fetches.

Illustration arithmetic is in `model.py`. Both illustrations assert cleanly.
