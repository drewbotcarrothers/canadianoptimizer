# Draft A notes, 2026-12-11

Drafter A. Posts are on branch `draft-2026-12-11-a` only. Checklist item 3 is FAIL because `verify.status` is still `unverified` (the fresh checker stamps match). Item 14 is MANUAL (Lighthouse). Every other item PASS. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`.

Word counts are the checklist's count before Sources. Both are above the 2,200–3,000 aim because the provincial table and the statute-versus-form rate conflict are the substance. Family minimum for core is 2,000. 5-gram overlap is 1.4% and 1.6%.

## basic-personal-amount-canada

- Title: Basic Personal Amount in Canada: 2026 Federal and Provincial BPA
- Family: core. Subcategory: `brackets-basics` (`/category/taxes/brackets-basics/`).
- Words before Sources: 3,564.
- Figures: 190 sourced, 5 derived, 6 example (201 rows). Derived arithmetic is in `model.py`.
- Hero: yes. A blank kraft notebook, coffee mug and pencil on a kitchen table, snow and a brick house outside. No text, no people.

Sources, all reviewed December 11, 2026:

- CRA indexation chart (2026 and 2027 federal BPA, enhanced amount, bracket thresholds, 2.0% and 2.6%).
- CRA current-year rates page (2026 brackets, including 14% up to $58,523, and Ontario 5.05% up to $53,891). The 2027 rates block on that page is an HTML comment and was not used.
- CRA line 30000, still labelled tax year 2025 ($16,129 and $14,538). Not used for 2026 dollars.
- 2026 TD1 index, federal TD1 e-text and PDF, and the 12 provincial and territorial TD1 PDFs. No Quebec TD1.
- T4127 123rd edition, Table 8.2, effective July 1, 2026.
- Federal claim-code file linked from that edition, Table 8.9: claim code 1, total claim $16,452.00, K1 $2,303.28.
- T4127 124th edition, Table 8.2 for 2027. The edition page says the guide reflects changes if enacted as proposed.
- Income Tax Act sections 117, 118 and 248 (appropriate percentage is the lowest rate in 117(2); for years after 2024 that rate is 14%).

Unsure / do not smooth over:

- Newfoundland and Labrador prints $13,094 on TD1NL 2026 and $15,000 on the July 1, 2026 payroll table. The January 2027 table prints $15,495. Both 2026 figures are in the table. They were not averaged.
- Manitoba's payroll cell is the code BPAMB. The dollar and the $200,000 / $400,000 test are only on TD1MB. The worksheet that fills the gap was not opened, so no slope is stated.
- Yukon's payroll cell is BPAYT. The form prints $16,452 and the same greater-than $181,440 sentence as the federal TD1. The federal reduced amount $14,829 is not treated as Yukon's reduced amount.
- Quebec's basic amount is a dash on both payroll tables and is absent from the TD1 series. Revenu Québec's rates page returned an error when fetched, so no Quebec basic personal amount is printed.
- Page-modified dates on line 30000 and the TD1 index are ISO (`2026-07-29`, `2025-12-08`), not spelled-out months, so those stamps are not quoted as "July 29" or "December 8".

## quebec-abatement-canada

- Title: Quebec Abatement: Why Quebec Residents Pay Less Federal Tax
- Family: core. Subcategory: `brackets-basics`.
- Words before Sources: 3,310.
- Figures: 92 sourced, 16 derived, 1 example (109 rows). The illustration arithmetic is in `model.py`.
- Hero: yes. A wooden chair and wool blanket on a snowy stone-apartment balcony. No text, no signs, no people.

Sources, all reviewed December 11, 2026:

- CRA line 44000 (tests use December 31, 2025; the page prints no percentage).
- Form T2203 page and T2203 Part 2 for 2025, which prints the abatement rate as 16.5% after the Quebec income percentage. Basic federal tax is line 42900. Minimum tax points at Form T691. A 2026 T2203 was not the current file on that page.
- Income Tax Act section 120. Subsection 120(2) prints 3% of tax otherwise payable, prorated by income earned in a province that on January 1, 1973 provided schooling allowances. The subsection does not use the word Quebec. The French consolidation also prints 3%. Subsection 120(1) is a different 48% rule.
- July 1, 2026 and January 1, 2027 payroll tables: Quebec basic amount is a dash; abatement column is 0.165. The 2027 edition says "if enacted as proposed".
- CRA 2026 rates page (14% up to $58,523; Quebec provincial rates are referred to Revenu Québec).
- Indexation chart and the federal claim-code file, for the $16,452 and the $2,303.28 used in the illustration.

Unsure / do not smooth over:

- 16.5% (the form and the payroll factor 0.165) and 3% (section 120(2)) are both printed. They are not treated as the same base. The worked example uses only the form's 16.5%, on an illustration at $58,523 with the claim-code credit and no other credit. It does not apply 3% to that basic-federal-tax figure.
- The line 44000 page does not give a day-count or a month-count for a mid-year move. The table on the page is only the three tests that page prints.
- The CRA pages read do not name Revenu Québec's return form, so the provincial form number is not stated. Revenu Québec itself returned an error page.
- The welcome tax is a different levy. The new post links the live welcome-tax guide and is linked back from it.

## Hub

`taxes/brackets-basics` `startHere` now leads with both slugs. Two decision questions were added.
