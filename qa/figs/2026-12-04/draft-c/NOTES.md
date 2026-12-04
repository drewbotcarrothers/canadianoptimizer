# Draft C notes, 2026-12-04

Drafter C. Checker has not stamped `verify.status`. Item 3 of the checklist fails only because every sourced and derived row is still `unverified`. Item 14 is manual (Lighthouse). Every other checklist item passed on the preview build.

## foreign-property-t1135-canada

- Title: Form T1135: Reporting Foreign Property Over $100,000
- Family: core
- Subcategory: taxes / investment-tax
- Words before Sources: 4,623
- Figures: 108 sourced, 3 derived, 12 example (123 rows)
- Hero: yes. A blank passport holder, a house key, and an unlabelled globe on a kitchen table, with a snowy Canadian street outside. No readable text.

Sources, all reviewed December 4, 2026:

- CRA Foreign Income Verification Statement
- CRA Questions and answers about Form T1135
- CRA Table of penalties
- CRA Form T1135 (the current download listed is the 2023 fillable PDF; no 2024, 2025, or 2026 revision is listed)
- Justice Laws, Income Tax Act section 233.3, consolidation current to 2026-11-12
- Justice Laws, Income Tax Act section 162, same consolidation
- CRA Voluntary Disclosures Program (linked from the questions page; conditions not restated)
- CRA Form RC4288 (linked from the questions page)

Unsure / limits:

- The questions page excludes specified foreign property inside an RRSP or a TFSA. It does not name an FHSA, RRIF, RESP, or RDSP in that answer. The post does not extend the exclusion.
- Ordinary late filing is subsection 162(7): $25 a day, minimum $100, maximum $2,500. The $500-a-month and $1,000-a-month penalties require knowing conduct or gross negligence.
- The 10-day illustration ($250) and the two 24-month products ($12,000 and $24,000) are derived in `model.py`. The CRA table also prints those two maximums.
- canada.ca pages were fetched with headless Chrome because curl timed out or returned an HTTP/2 error. Chrome dump-dom does not print an HTTP status; the saved `.url` files record 200 because a full HTML document came back. Justice Laws pages were curl, HTTP 200.

## interest-income-tax-canada

- Title: How Interest Income Is Taxed in Canada: GICs, HISAs, Bonds and T5s
- Family: core
- Subcategory: taxes / investment-tax
- Words before Sources: 3,068
- Figures: 56 sourced, 28 derived, 8 example (92 rows)
- Hero: yes. Three glass jars of gold and two-tone coins on a wooden kitchen counter, snowy backyard through the window. Coin lettering is not readable. Designs are soft, so they are not a sharp 11-sided loonie close-up.

Sources, all reviewed December 4, 2026:

- CRA line 12100 (page examples use the 2025 tax year, including the July 1, 2024 compound-GIC dates)
- CRA line 22100
- CRA current-year federal and provincial brackets, labelled 2026. The 2027 section is an unfilled January placeholder, so 2027 brackets are not published there.
- CRA T5 Guide (T4015 HTML): no T5 slip when the total paid to one recipient for the year is less than $50; accrued interest every year on investment contracts acquired after 1989
- Justice Laws, Income Tax Act section 12, current to 2026-11-12 (anniversary day; TFSA and FHSA are outside the investment-contract definition)
- CRA What is a TFSA
- CRA RRSP page
- CRA FHSA page
- CRA Reporting FHSA activities (2025)

Unsure / limits:

- The FHSA reporting page lists taxable withdrawals, beneficiary distributions, and a deemed amount. It does not say "do not enter FHSA interest on line 12100." The post says that, and does not claim a stronger exemption than those pages.
- The 4 percent rate and the $10,000 principal are illustrations. After-tax yields are federal only. Provincial tax is not calculated.
- Joint-account reporting is the line 12100 contribution rule. Attribution on a gift or loan to a spouse or a related minor is only pointed at the archived bulletins the CRA links (IT-511R and IT-510). Those bulletins were not copied.
- Derived arithmetic is in `model.py`: 4 percent times one minus each 2026 federal rate, and the two-year compound accrual ($400 then $416).

## Checks

- `npm run build:preview` exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` wrote `content/sisters.json` (not committed; generated)
- `npm run content:check -- --date 2026-12-04` : both posts HOLD only on item 3. Report: `checklist-report.md`
- `npm run build` exit 0 (`build.log`)
