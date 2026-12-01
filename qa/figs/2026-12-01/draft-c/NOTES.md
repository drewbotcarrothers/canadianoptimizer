# Draft C, 2026-12-01

Drafter only. Figure rows are classified (sourced or example) and left `verify.status: unverified`. Item 3 of the checklist fails until a fresh checker stamps `match`. Item 14 is MANUAL. Every other checklist item passed on the preview build.

`posts.ts` imports `batch20261201CPosts` directly so this branch builds and the checklist can see the posts. Remove that import when `batch-2026-12-01.ts` spreads the same export, or the slugs will be duplicated.

## tuition-tax-credit-canada

- Title: Tuition Tax Credit in Canada: Claim, Transfer or Carry Forward (62 characters)
- Family: core
- Category / subcategory: taxes / credits-deductions
- Words before Sources: 3,868 (above the 2,200–3,000 aim; the rate change, the slip rules, and the three-year example are the length)
- Figures: 50 sourced, 0 derived, 50 example (100 rows)
- Hero: yes. Empty college desk, blank notebook, water bottle, winter coat, snow outside. No text.
- Ebook: tax-guide

Sources, all read December 1, 2026:

- CRA line 32300
- CRA eligible tuition fees
- CRA completing Schedule 11 (HTML; the 2025 e-text/PDF download from the content dam did not complete)
- CRA transfer or carry forward
- CRA Schedule 11 form page (2025)
- CRA federal rates for 2025 and for 2026
- CRA Guide P105 (2025)
- CRA Folio S1-F2-C2 (effective May 3, 2021)
- CRA line 32600
- CRA line 45350
- Income Tax Act sections 118.5 and 118.81
- CRA provincial and territorial tax page

Unsure:

- Folio S1-F2-C2 and Guide P105 still say the non-refundable credit rate is 15 percent. The CRA rate tables say 14.5 percent for the 2025 tax year (the rate fell from 15 percent to 14 percent on July 1, 2025) and 14 percent for 2026. This page follows the rate tables and says so. Consolidated Act section 117, current to November 12, 2026, prints 14 percent "for taxation years after 2024"; the 14.5 percent blend for 2025 is the CRA rate page, not that consolidated subsection.
- Provincial tuition credits: tried ontario.ca, gov.bc.ca, and alberta.ca URLs that 404'd. Saskatchewan's tax-credit page does not list a tuition credit, which is not a repeal. The post does not say any province eliminated the credit. It quotes the CRA transfer page: a spouse outside Quebec, Alberta, Ontario, or Saskatchewan may also need a provincial Schedule (S2).
- The 2027 line of Priya's example is an amount only. No 2027 credit rate is applied.

## canada-training-credit-canada

- Title: Canada Training Credit: How the $250-a-Year Room Works (54 characters)
- Family: core
- Category / subcategory: earning-more / employee
- Words before Sources: 3,386
- Figures: 58 sourced, 0 derived, 80 example (138 rows; the extractor counted 150 number hits because some share a row id)
- Hero: yes. Workshop bench, vise, work gloves, hard hat, tape measure, open door. No text.
- Ebook: raise-guide ($29 CAD), which is the employee mapping in `ebooks.ts`

Sources, all read December 1, 2026:

- CRA line 45350
- CRA Guide P105 (2025), including the 2026-limit conditions
- CRA indexation table (Canada training credit rows for 2025, 2026, and 2027, plus footnote 3)
- Income Tax Act section 122.91 and subsection 118.5(1.2)
- CRA Schedule 11 form page
- CRA eligible tuition fees
- CRA federal rates for 2025 and for 2026

Unsure:

- Age timing. Section 122.91 computes a limit for a year when the person is 26 or older and under 66 at the end of that year, and it adds $250 from the prior year's filing, residence, and income tests. P105 lists the age test with the 2025 conditions for the 2026 limit. The post quotes both and tells the reader to use the limit on the notice.
- The Act still prints an unindexed $10,000 working-income test. The indexed thresholds used in the post are the CRA table and P105 ($12,058 and $177,882 on 2025 income for the 2026 limit). The 2027 row ($12,371 and $181,440) is printed on the same CRA table. It is not a guess. The footnote says the income test is the preceding year; P105 states that pairing explicitly for 2026.
- There is no separate canada.ca "Canada training credit" hub (that URL 404'd). Line 45350 and P105 are the plain-language pages.

Worked arithmetic is in `model.py` (Priya's tuition split, the short $2,000 / $1,000 training-credit illustration, the untouched $250 room, and the $2,400 course table at 14 percent).

## Checklist

`npm run build:preview` exit 0. `node scripts/content/sisters.mjs` exit 0 (1,968 URLs). `npm run content:check -- --date 2026-12-01 --out out --sisters content/sisters.json` exit 1 only because item 3 is unverified. `npm run build` exit 0. Logs: `checklist-report.md`, `checklist.log`, `build.log`.
