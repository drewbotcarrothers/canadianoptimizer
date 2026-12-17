# Draft e, 2026-12-15

Drafter e. Checker has not stamped `verify.status`. Item 3 is expected to fail until that pass. Item 14 is Lighthouse, not run.

Curl to canada.ca returned no HTTP status (timeout or HTTP/2 internal error). Page text was taken with headless Chrome (`google-chrome-stable --dump-dom`) on December 15, 2026. Saved text is under `pages/*.txt` with `pages/*.url`.

## ccb-shared-custody-canada

- Title: Canada Child Benefit and Shared Custody: How the CRA Splits It (62 characters)
- Family: core
- Subcategory: government-benefits / family-child (`/category/government-benefits/family-child/`)
- Words before Sources: 3,717
- Direct answer: 61 words
- Figures: 87 sourced, 9 derived, 2 example (98 rows). Derived halves are in `model.py` (half-up to the cent): $3,841.80, $4,078.50, $7,920.30.
- Hero: yes. Two neighbouring Canadian porches in snow, a pair of children's boots on each, no people and no text.
- Closest 5-gram overlap: `ccb-for-newcomers-canada` 5.6% (under 30%; just over the 5% aim).

Sources, all reviewed December 15, 2026:

- CRA how much you can get (July 2026 to June 2027 maximums, $38,237, 7%, Martha example $45,000 to $7,683.59, 50% shared-custody rule)
- CRA who can apply (40% to 60%, more than 60% full, less than 40% do not apply)
- CRA keep getting your payments (start, end, and temporary custody updates)
- CRA how to apply (documents when the period started more than 11 months ago)
- Guide T4114 (40% to 60%, 38% to 62% in a particular month, 50% of the full-time amount, 100% repayment risk, provincial list, lump sum under $20 on July 20, 2026)
- CGEB who is eligible (half the groceries benefit for that child; the page says "half", not a second percentage)
- Change your marital status (more than 90 days, adjustment the following month, mail 4 to 6 weeks)
- Form RC65 and Form RC66

Unsure:

- The worked example reuses the CRA's published $45,000 / $7,683.59 result for a labelled parent (Rowan). Priya has no specific income, only "under $38,237", so the maximum applies.
- Quebec, Manitoba and Saskatchewan are absent from T4114's administered list. This page does not describe their own family allowances.

## ccb-for-newcomers-canada

- Title: Canada Child Benefit for Newcomers: Eligibility and How to Apply (64 characters)
- Family: core
- Subcategory: government-benefits / family-child
- Words before Sources: 4,357
- Direct answer: 66 words
- Figures: 52 sourced, 0 derived, 4 example (56 rows). Example dates are March 3, 2025 and January 12, 2026.
- Hero: yes. A fictional parent and child with a suitcase in a bright Canadian apartment lobby, winter street outside, no text.
- Closest 5-gram overlap: `benefits-for-newcomers-canada` 11.4%. Under the 30% fail line. Above the 5% aim because both pages have to quote the same newcomers overview and the same July 2026 to June 2027 maximums. Not a copied section. The live post is the year-one survey. This page is only the child benefit.

Sources, all reviewed December 15, 2026:

- CRA newcomers to Canada (status types, 19th month, world income for up to two years, SIN or temporary tax number, older maximums $7,997 and $6,748 still printed there, April 30 and June 15 filing deadlines)
- CRA who can apply (18 previous months and a valid permit in the 19th month; refugee claimant document is not eligibility; child under 18)
- CRA how much you can get ($8,157 / $679.75 and $6,883 / $573.58, reduction over $38,237, for July 2026 to June 2027)
- CRA how to apply (one route, birth registration, documents after 11 months, RC66SCH, Form CTB9 for a non-resident spouse)
- Guide T4114 (18 months throughout, permit in the 19th month, failed test registers the child for other programs, RC66SCH triggers, provincial list, July 20, 2026 lump sum under $20)
- Form RC66 (do not re-apply; newcomers who are not eligible for the child benefit are pointed to Form RC151; the form page still says GST/HST credit)
- Schedule RC66SCH landing page (who fills it out). The PDF field boxes were not extracted.
- Automated Benefits Application (within 8 weeks; Nunavut not listed; Yukon is listed)
- Check CRA processing times (page last updated 2026-12-14). The week counts are not in the static HTML.
- `extract_Benefits_E.json`, the file that page loads: for a submission on 2026-12-15, My Account and birth registration are 8 weeks with target February 9, 2027; paper RC66 is 11 weeks with target March 2, 2027.

Unsure:

- A single outer year limit on retroactive child-benefit payments is not published on the how-to-apply page or in the T4114 sections read today. The printed rule is the 11-month document set. T4114 says prior years may be available for Indian Act registration and kinship care. This page says "not published" for a universal cap.
- The processing-times help text says the automated birth application is not available in Nunavut or Yukon. The Automated Benefits Application page lists Yukon and does not list Nunavut. The post states both.
- The RC66 form page and guide T4114 give different instructions to a temporary resident who is not yet eligible (RC151 versus an early RC66 used only as a registration). Both are printed. The post quotes both.

## Checklist

`npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0 (1,621 sister URLs). `npm run content:check -- --date 2026-12-15 --out out --sisters content/sisters.json` : every item PASS except item 3 (figures not verifier-stamped) and item 14 (MANUAL Lighthouse). Items 6 and 20 are N/A.

Hub `startHere` and two decision questions updated on `government-benefits/family-child`. Inbound Related lines added on the Canada child benefit guide, why a payment changes, the child disability benefit, separation and divorce taxes, and benefits for newcomers.
