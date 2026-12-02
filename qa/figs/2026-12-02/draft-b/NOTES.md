# Draft B, 2026-12-02

Drafter B. Checklist run with the two posts temporarily spread into `src/data/posts.ts` from `batch20261202BPosts`, then that import was removed so the orchestrator can wire the part once. Do not also import this part if the parent batch already spreads it.

Both posts are family `core`, category Taxes, date `2026-12-02`. Ebook CTA is `/ebooks/tax-guide/` at $49 CAD, as this batch required. The subcategory map in `src/data/ebooks.ts` sends `self-employed-business-tax` to `self-employed-guide`; the GST post still points at the tax guide because the batch said tax-guide for both. Checklist item 19 passed (both books exist).

Checklist (`qa/figs/2026-12-02/draft-b/checklist-report.md`): everything PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (MANUAL, Lighthouse). Item 8 and item 9 on the GST post failed once and were fixed: the suggested title does not contain the substrings `need` or `register` (`registration` does not contain `register`), and the body did not place `2026` next to `tax year` or `return`. Title is now `Do You Need to Register for GST/HST? The $30,000 Rule`. Slug unchanged.

`npm run build:preview` and `npm run build` both exited 0 while the posts were in the site. Production build log: `build.log`.

## lifelong-learning-plan-llp-canada

- Title: RRSP Lifelong Learning Plan: Withdraw for School and Repay It
- Family: core. Subcategory: `registered-accounts-tax`
- Words before Sources: 4,893 (above the 2,200–3,000 aim; the repayment, cancellation, age-71, death, and non-resident rules are all on the CRA pages and were kept)
- Figures: 81 sourced, 17 derived, 16 example (114 rows). Derived arithmetic is in `model.py`.
- Hero: yes. Empty university library carrel, closed notebook, backpack, winter light, no people and no text.
- Sources, all read December 2, 2026:
  - CRA Lifelong Learning Plan hub, participation, withdrawals, cancellation, repayments, definitions
  - Form RC96 (2025 PDF named on the form page)
  - Income Tax Act s. 146.02, current to November 12, 2026
  - CRA: Withdrawing from a TFSA
  - Canada.ca student-loan start page and tax-information page
- Unsure: the repayment chart's "qualifying student for at least three months" test is stated separately from the disability part-time enrolment rule. The post does not invent a part-time exception the chart does not print. The Canada.ca student-loan page says the interest credit is 15%; this post repeats that sentence and does not reconcile it to the CRA's lowest-rate credit for the 2026 return. Quebec lines are not restated.

## gst-hst-registration-small-supplier-canada

- Title: Do You Need to Register for GST/HST? The $30,000 Rule
- Family: core. Subcategory: `self-employed-business-tax`
- Words before Sources: 4,446
- Figures: 142 sourced, 15 derived, 24 example (181 rows). Derived quarter totals and the June 25, 2027 date are in `model.py`.
- Hero: yes. Residential garage used as a packing corner, unlabelled boxes, snow, no people and no text.
- Sources, all read December 2, 2026:
  - CRA when-to-register page, including collapsed examples, taxi/ride-sharing, non-resident security
  - CRA charge-and-collect page (rate history, including Nova Scotia 14% on or after April 1, 2025, and the 7% Manitoba PST in that page's pickup example)
  - CRA place-of-supply page
  - CRA voluntary registration and input-tax-credit pages
  - CRA GST/HST account changes (reporting-period assignment) and filing deadlines
  - Guide RC4058 quick method
  - Excise Tax Act s. 148, current to November 12, 2026
- Unsure: the "register within 29 days" sentence is in the CRA's single-quarter example, not in the four-quarter table row. The illustration applies 29 days only to the single-quarter path. The four-quarter path uses the table (end of the following month; effective date no later than the first supply after that). QST rate is not stated. Delivery drivers are not given a special rule because the taxi paragraph on the registration page does not mention delivery.

Closest 5-gram overlap: LLP 0.5% (child-care post), GST 2.2% (side-hustle post).

Inbound Related lines added on live posts: RRSP playbook, RRSP deduction limit, tuition credit, Canada training credit, Home Buyers' Plan guide, side-hustle taxes, rideshare and delivery taxes, self-employed tax guide, quarterly instalments.
