# Draft C notes — 2026-12-03

Drafter C. Figures are classified and not stamped `verify.status = match`. A fresh checker re-opens every source.

Both posts are above the 2,200–3,000 word aim (3,486 and 3,442 before Sources). The family minimum is 2,000. The extra length is the second year, the Quebec EI table, and the worked rows, each in its own sentence so a checker can see the arithmetic. Checklist item 18 passes. Item 3 fails only because `verify.status` is still `unverified`. Item 14 is MANUAL (Lighthouse not run). Every other item passes, including 5-gram overlap (EI closest 2.5%, CPP closest 1.2%).

Production `npm run build` exited 0. Preview build exited 0. `node scripts/content/sisters.mjs` exited 0.

## ei-premiums-maximum-insurable-earnings-canada

- Title: EI Premiums: 2027 Rate, Maximum Insurable Earnings and What You Pay (67 characters)
- Family: core
- Subcategory: employment-insurance
- Words before Sources: 3,486
- Figures: 157 sourced, 34 derived, 9 example (200 rows)
- Hero: yes. Kitchen table, hands holding a blank envelope, mug, calculator with a blank screen, snow outside a Canadian window.

Sources, all reviewed December 3, 2026:

- CRA EI premium rates and maximums (2026 and 2027 employee and employer columns, and the Quebec table)
- Service Canada self-employed premiums (2026 only: $1.63 per $100 up to $1,123.07; Quebec $1.30 per $100 up to $895.70; Schedule 13)
- Service Canada self-employed eligibility (12-month agreement, more than 40% of voting shares, more than 40% less time on the business, $9,254 of net self-employed earnings in calendar 2025)
- Service Canada benefits for self-employed people (55% of earnings, up to $729 a week in 2026; up to 26 weeks of sickness)

Unsure / not published:

- The self-employed premiums page does not print a 2027 premium. This post says that, and does not estimate one. The CRA employee table does print 2027.
- One pass over the CRA EI HTML showed a `dcterms` date of 2025-09-16 while the rendered table includes a “New 2027” row. The figures are what that rendered table showed. The checker should re-open the page.
- Curl to canada.ca returned an empty body. Pages were rendered with headless Chrome. `.url` files record that.

Worked premiums are in `model.py`. Employer amounts are 1.4 times the employee premium, rounded half-up to the cent. At the ceiling that rounding matches the CRA employer maximum ($1,572.30 for 2026 and $1,625.57 for 2027).

## cpp-contributions-employees-self-employed-canada

- Title: CPP Contributions: 2026 and 2027 Rates, YMPE and What You Pay (61 characters). The suggested title did not contain “2026” or “2027”, which checklist item 9 needs for the query “cpp contributions 2026 2027”. This title keeps YMPE and both years.
- Family: core
- Subcategory: seniors-cpp-oas
- Words before Sources: 3,442
- Figures: 195 sourced, 32 derived, 14 example (241 rows)
- Hero: yes. Workshop bench, hands sorting blank envelopes, thermos and tape measure, maple tree in the window. Different composition from the EI hero.

Sources, all reviewed December 3, 2026:

- CRA CPP contribution rates, maximums and exemptions (date modified 2026-11-09 on the rendered page). 2026: YMPE $74,600, exemption $3,500, contributory earnings $71,100, rate 5.95%, employee max $4,230.45, self-employed max $8,460.90. 2027: YMPE $76,700, exemption $3,500, contributory earnings $73,200, rate 5.75%, employee max $4,209.00, self-employed max $8,418.00.
- CRA CPP2 rates and maximums (same 2026-11-09 date). 2026: YAMPE $85,000, 4%, employee $416, self-employed $832. 2027: YAMPE $87,400, 4%, employee $428, self-employed $856.
- CRA “about the deduction of CPP contributions”. Describes the 5.95% rate as a 4.95% base plus a 1% first additional contribution, and CPP2 at 4% from 2024. It does not print a 2027 split of the 5.75% rate. This post does not invent 4.75%.
- CRA line 22215, written for the 2025 return (page date 2026-01-20). Maximum enhanced deduction $1,074.00, of which $678.00 is the first additional amount and $396.00 is the second additional amount. 2025 YMPE $71,300 and YAMPE $81,200 on that page. No 2026 or 2027 deduction maximum is printed there.
- CRA line 30800 (base credit on employment income) and line 22200 (deduction on self-employment, 2025 instructions, including T4 boxes 16, 16A, 17 and 17A, and proration at 18 or 70).

Unsure / not published:

- Quebec Pension Plan rates are not stated. The line pages say CPP and QPP base rates differ.
- A 2026 or 2027 maximum for the line 22215 deduction is not published on the page read today.
- The pension dollar is not repeated here. The contribution tables do not say the 2027 rate cut changes a pension already calculated.

Worked contributions are in `model.py`.
