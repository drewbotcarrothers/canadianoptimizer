# Drafter D notes, 2026-11-30

Branch `draft-2026-11-30-d`. Posts are registered only in `src/data/nov2026/batch-2026-11-30-d.ts` (`batch20261130DPosts`). `batch-2026-11-30.ts` was imported locally so the checklist and both builds could see the posts, then restored. The orchestrator adds that import.

canada.ca accepted TLS from this host and then returned no bytes to curl. Page text was read on November 30, 2026 through Cursor WebFetch and saved under `pages/`. Direct HTTP status from canada.ca was not available; the saved `.url` files record WebFetch success as HTTP 200.

Item 3 of the checklist fails on purpose: figure rows are classified, and `verify.status` is left `unverified` for the fresh checker. No row is stamped `match`.

## rrsp-at-death-canada

- Title: What Happens to Your RRSP or RRIF When You Die
- Family: core. Category: retirement. Subcategory: estate-legacy
- Words before Sources: 3,615 (above the 2,200–3,000 aim; the rollover rules are the length, overlap with the closest live post is 0.8%)
- Figures: sourced 54, derived 32, example 9
- Hero: yes. Empty wooden chair and a mug at a kitchen table, snow and a house through the window. No people, no text on OCR.
- Ebook: `/ebooks/retirement-guide/` ($29 CAD)

Sources, all reviewed November 30, 2026:

- CRA RC4177, Death of an RRSP Annuitant or a PRPP Member
- CRA RC4178, Death of a RRIF Annuitant, PRPP Member, or ALDA Annuitant
- CRA, How to issue T4RSP slips when the annuitant dies
- CRA, 2026 federal and provincial tax rates and income brackets

Worked example: a labelled $300,000 RRIF, death in 2026, Ontario resident, no other income, no deductions, no credits. Federal bracket tax $72,976.05, Ontario bracket tax $31,403.99, combined $104,380.04, for both the estate and an adult child who is not a qualifying survivor. A spouse successor annuitant is not included on the final return. Ontario surtax and the Ontario health premium are not in the example. Arithmetic is `model.py`.

Unsure:

- The only Quebec sentence in the sources read today is on the T4RSP instructions (a designation in the contract or the will is not valid except in limited circumstances, with a will-based path for the spouse). RC4178 did not contain that sentence, so the post does not copy it onto a RRIF.
- The sheets do not print a dollar of joint liability for a beneficiary who received cash the final return already included. The post describes that split and does not invent a recovery rule.
- The basic personal amount is not applied. The CRA dependency test points at it without printing this year's dollar on RC4177, so the post does not print one.

## working-while-collecting-cpp

- Title: Working While Collecting CPP: The Post-Retirement Benefit
- Family: core. Category: retirement. Subcategory: cpp-oas-timing
- Words before Sources: 2,788
- Figures: sourced 88, derived 13, example 10
- Hero: yes. A person in their sixties stocking shelves in a bright shop, plain apron, no logos or readable text on OCR.
- Ebook: `/ebooks/retirement-guide/` ($29 CAD)

Sources, all reviewed November 30, 2026:

- CRA, CPP contributions for CPP working beneficiaries
- CRA, CPP contribution rates, maximums and exemptions (2026 YMPE $74,600, exemption $3,500, rate 5.95%, employee maximum $4,230.45, self-employed maximum $8,460.90)
- CRA, second additional CPP rates (2026 additional ceiling $85,000, 4%, employee maximum $416, self-employed maximum $832)
- Canada.ca, post-retirement benefit, how much you could receive (age 65: average $26.25 in July 2026, maximum $54.69)
- Canada.ca, receiving the post-retirement benefit
- Canada.ca, CPP monthly payment amounts (same $54.69 and $26.25; maximums in that table are for benefits beginning in January 2026 and rise monthly with the enhancement)

Worked example: labelled $40,000 of 2026 earnings. Employee contribution $2,171.75 (51.34% of $4,230.45). Self-employed $4,343.50. The gap from $74,600 to $85,000 is $10,400, and 4% of that is the published $416. Service Canada does not publish the post-retirement benefit for $40,000, and does not print a formula that turns a contribution share into a benefit, so the post does not derive one. The published age-65 maximum is the top of the range that is actually printed.

Unsure:

- QPP contribution rates and any QPP post-retirement dollar amount were not on the pages read. The post says they are not published there and does not invent them.
- The $54.69 maximum is the 2026 table figure at age 65 for a benefit beginning in January 2026. Later months in 2026 are not printed on that page, so they are not estimated.
- Ages 62, 63, 64 and 69 in the article are illustrations of the under-65 and under-70 rules, not published statistics.

## Checklist

`npm run build:preview` exit 0. `npm run build` exit 0. `node scripts/content/sisters.mjs` wrote 1,967 sister URLs. `npm run content:check -- --date 2026-11-30` holds both posts on item 3 only (unverified figures). Items 14, 2a and 4a are MANUAL. Items 6 and 20 are N/A. Every other item PASS. Closest 5-gram overlap: inheritance-tax-canada 0.8%, how-much-cpp-will-i-get 1.5%.
