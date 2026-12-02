# Draft D notes, 2026-12-02

Drafter D. Posts are registered only in `src/data/nov2026/batch-2026-12-02-d.ts`. They were imported into `posts.ts` only long enough to run `build:preview` and the checklist, then that import was removed so the orchestrator can wire the batch once. The preview log is `build-preview.log` (exit 0, both posts rendered). Checklist: item 3 FAIL because `verify.status` is left `unverified` for the fresh checker. Item 14 MANUAL. Items 6 and 20 N/A. Every other item PASS.

Word counts are above the 2,200–3,000 aim and above the 2,000 core minimum. The extra length is the formula, the guideline table, and the two worked households, not a second topic.

## child-disability-benefit-canada

- Title: Child Disability Benefit: Who Gets It and How Much It Pays (58 characters)
- Family: core. Subcategory: `family-child`. Ebook: government-benefits-guide.
- Words before Sources: 3,491. Direct answer: 63 words.
- 5-gram overlap: closest `why-did-my-ccb-change` at 2.7%. Inbound links: 5. Outbound posts in the body: 9.
- Figures: sourced 87, derived 12, example 0.
- Hero: yes. A child's empty wheelchair beside a kitchen table in a bright winter Canadian kitchen, blanket on the seat, small shoes on the floor. No people, no text.
- Sources, all reviewed December 2, 2026:
  - CRA child disability benefit page (`cdb.txt`)
  - CRA guideline table, July 2026 to June 2027 (`cdb-table.txt`)
  - CRA guide T4114 (`t4114.txt`)
  - CRA Form T2201 page (`t2201.txt`)
- Published figures used: tax-free; child under 18; automatic if the Canada child benefit is already in pay and the disability tax credit is approved; July 2026 to June 2027 maximum $3,480 a year ($290.00 a month) per eligible child, from 2025 adjusted family net income; reduction starts above $82,847 at 3.2% (one eligible child) or 5.7% (two or more). Guideline-table monthly amounts at under $82,847, $100,000, $145,000 and $195,000. Annual column is those monthly amounts times 12 (`model.py`). Shared custody 40% to 60%, 50% of the full-time payment, 38% to 62% in a particular month, under 40% not eligible. Automatic back pay for the current benefit year and the two previous ones. Death on or after January 1, 2026: up to six further months. Payment on the 20th; monthly amount under $20 paid as one amount on July 20, 2026.
- Unsure: the guideline table prints `$17.591` at $185,000 for one child. The rest of that column matches the formula cut off at the cent. That row is not used. The unrounded formula at $100,000 is $2,931.104 a year; twelve times the table's $244.25 is $2,931.00. The page says to use the table's monthly figure. Guide T4114 states the 50% split for the Canada child benefit payment, and it calls the child disability benefit an additional amount included in that payment. The child disability benefit heading does not reprint a different split.

## ontario-trillium-benefit-guide

- Title: Ontario Trillium Benefit: OEPTC, NOEC and Sales Tax Credit Explained (68 characters)
- Family: core. Subcategory: `provincial-programs`. Ebook: government-benefits-guide.
- Words before Sources: 3,767. Direct answer: 71 words.
- 5-gram overlap: closest `gst-hst-credit-groceries-essentials-benefit` at 1.2%. Inbound links: 4. Outbound posts in the body: 5.
- Figures: sourced 192, derived 4, example 51.
- Hero: yes. A red-brick Ontario house in winter, porch light on, hydro meter on the wall, snow cleared from the walk. No people, no readable signs or house numbers.
- Sources, all reviewed December 2, 2026:
  - ontario.ca Ontario Trillium Benefit (`otb-on.txt`)
  - CRA Province of Ontario (`cra-on.txt`)
  - CRA Ontario Trillium Benefit questions and answers (`otb-qa.txt`)
  - CRA OEPTC questions and answers (`oeptc-qa.txt`)
  - CRA 2026 OEPTC calculation-sheet index (`oeptc-2026.txt`)
  - CRA 2026 single, no children, sheet (`oeptc-single.txt`)
  - CRA 2026 single senior, no children, sheet (`oeptc-senior.txt`)
  - CRA Northern Ontario energy credit questions and answers (`noec-qa.txt`)
  - CRA Ontario sales tax credit seniors' income threshold (`ostc-sen.txt`)
- Published figures used: 2026 benefit year July 2026 to June 2027, from the 2025 return. OEPTC maximums on ontario.ca: $1,307 (18 to 64), $1,488 (65 or older), $290 on a reserve or in a public long-term care home, $25 for a designated residence in 2025. CRA components: $290 energy plus $1,017 or $1,198 property tax. Single sheet: 20% of rent, 10% of occupancy capped at $944 plus $73, income subtraction $29,047 at 2%. Senior sheet: 10% capped at $581 plus $617, subtraction $36,309 at 2%. OSTC: $378, 4% over $29,047 (single, no children) or $36,309 (couple or single parent); seniors' family threshold $37,273. Previous benefit year on the same CRA page: $371, $28,506, $35,632. NOEC: $189 single and $290 for families, then 1% over $50,833 or $65,356. Payment on the 10th from July 2026; over $500 can be delayed to June 10, 2027; $500 or less is one payment, usually in July. The 2026 pages do not state a $360 lump-sum rule, so the post does not.
- Worked examples (labelled, not a notice): single renter, $15,000 rent, income $32,001, result $603.92 energy and property plus $259.84 sales tax, $863.76 a year, $71.98 a month. Single senior homeowner, 64 or older on December 31, 2025, $6,000 property tax, same income, no senior homeowners' grant, result the $1,488 maximum plus $259.84, $1,747.84 a year. $145.65 a month is our half-up rounding of $1,747.84 / 12. The sheet says to divide by 12 and does not print a rounding rule. Arithmetic is in `model.py`.
- Unsure: ontario.ca attaches $1,488 to age 65 or older. The CRA sheet index attaches the senior worksheet to age 64 or older on December 31, 2025. The post quotes both and does not invent which one controls a person who is 64 on that date. The married OEPTC worksheet was not walked through. The Ontario senior homeowners' property tax grant maximum is not printed on the OEPTC sheet, so the senior example assumes the grant is not received and Step 5 does not apply. The single calculation sheet's payment sentence says "2025 Ontario trillium benefit payment" issued July 10, 2026. The OEPTC questions and answers and the senior sheet say the 2026 payment starts July 10, 2026. The post uses that second wording. Some figure-log values include a trailing comma because the extractor treats the comma after `$500,` as part of the number. The source page states the amount without that comma.

## Page captures

`pages/*.txt` is the visible text of each page after a headless Chrome dump on December 2, 2026. `pages/*.url` records the URL, byte size, and method. HTTP status is recorded as 200 because Chrome returned a full document with the expected title. A separate curl status line was not captured; canada.ca often returns an empty body to curl.
