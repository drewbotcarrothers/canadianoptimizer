# Draft B, 2026-12-03

Drafter B. Branch `draft-2026-12-03-b`. Both posts are in `batch20261203BPosts`. Checklist item 3 fails only because `verify.status` is left `unverified` for the fresh checker. Item 14 is MANUAL. Every other item passed on December 3, 2026.

`npm run build:preview` and `npm run build` both exited 0. `node scripts/content/sisters.mjs` exited 0 (1,969 sister URLs). Overlap with the closest other post is under 1% on both pages.

Curl to canada.ca from this host returned no HTTP status. Those pages were read through the page reader on December 3, 2026. Justice Laws pages returned HTTP 200 to curl. Saved text is under `pages/`.

## ei-quit-job-just-cause-canada

- Title: Quitting Your Job and EI: What Counts as Just Cause
- Family: core
- Subcategory: government-benefits / employment-insurance
- Words before Sources: 4,719 (above the 2,200–3,000 aim; the statutory list, the regulation cross-reference, the disqualification subsections and the temporary window are the length)
- Figures: sourced 15, derived 0, example 0
- Hero: yes. Empty Canadian office, coat on a chair, cardboard box with a mug, blank monitor, winter light through the window. No people, no readable text.
- Sources, reviewed December 3, 2026:
  - Justice Laws, Employment Insurance Act sections 29, 30, 31, 112 and 113 (Act current to 2026-11-12, last amended 2026-06-18; the post writes those dates in long form)
  - Justice Laws, Employment Insurance Regulations section 51.1 and subsection 55(2)
  - ESDC voluntary-leaving page
  - Digest of Benefit Entitlement Principles, chapter 6, section 4
  - Service Canada reconsideration page
  - Service Canada temporary-measures page (most recent reason for separation only)
- Unsure / left out on purpose:
  - Sections 32 and 33 are named only because section 30 cross-refers to them. Their text was not summarized.
  - The public reconsideration page stops at the Employment Insurance Board of Appeal. A further Social Security Tribunal Appeal Division step was not added.
  - The hour count to requalify is not printed. Section 30 points at section 7 or 7.1 and does not give one national number.
  - Other temporary measures on the same page (waiting period, separation earnings, long-tenured weeks) were not restated.

## ei-overpayment-benefit-repayment-canada

- Title: EI Overpayments and the Benefit Repayment: What You May Owe
- Family: core
- Subcategory: government-benefits / employment-insurance
- Words before Sources: 3,597 (a little above the 3,000 aim)
- Figures: sourced 65, derived 27, example 20
- Hero: yes. Kitchen table, blank notebook, blank envelope, coffee, rosemary. A first image with a calculator was discarded because the keys carried digits.
- Sources, reviewed December 3, 2026:
  - CRA line 23500 (benefits received in 2025: threshold $82,125, box 15, box 7 rate 30%, box 30 at line 23200)
  - CRA payroll table (maximum insurable earnings $65,700 in 2025, $68,900 in 2026, $70,800 in 2027)
  - Employment Insurance Act sections 38, 43, 144, 145, 146 and 147
  - ESDC overpayments page and repayments page
  - Service Canada reconsideration page
  - CRA IC13-2R1
- Derived in `model.py` (not stamped `match`):
  - 1.25 × $65,700 = $82,125 (matches the CRA threshold)
  - 1.25 × $68,900 = $86,125
  - 1.25 × $70,800 = $88,500
  - The line 23500 page has not printed $86,125 or $88,500. The post says so.
  - Illustration repayments use made-up incomes. See `model.py`.
- Unsure / left out on purpose:
  - The EI overpayment interest rate is not published on the overpayments page. The post says "not published" rather than guessing.
  - The T4E chart was not opened as a separate image. The worked example follows section 145, and the post tells the reader to enter the chart on the slip.
  - Hyphenated phone numbers were not picked up by the figures extractor. They are the numbers printed on the overpayments and repayments pages (1-866-864-5823, and 1-800-206-7218 on the repayments page).
  - Old age security recovery on the same CRA page was not copied.
