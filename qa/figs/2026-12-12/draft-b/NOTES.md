# Draft B notes, 2026-12-12

Drafter only. Figure `verify.status` is left `unverified` for the fresh checker. Item 3 of the checklist fails only because those rows are not yet marked `match`. Item 14 is manual (no Lighthouse). Agent checks 2a and 4a are left blank for the checker.

Hub: there is no RESP subcategory in `src/data/taxonomy.ts`. Both posts use Taxes › TFSA, RRSP & FHSA Tax Rules, slug `registered-accounts-tax`, hub `/category/taxes/registered-accounts-tax/`. That is the registered-account tax hub. Grants stay on the family-and-child benefits hub. Choosing an account stays on the saving-goals hub.

`npm run build` passed (log: `build.log`). Checklist: `checklist-report.md`. Sister list refreshed (`content/sisters.json`, gitignored). Overlap is 3.0% and 3.7%.

Source files in `pages/` are the passages these posts rely on, saved from the December 12, 2026 fetch. They are not a byte copy of each page's full HTML. Provincial rate tables on the 2026 rates page were read and not copied, because neither post uses a provincial rate. Direct curl from this host to www.canada.ca returned an HTTP/2 stream error and then an HTTP/1.1 timeout, with no status code. The pages were retrieved by a normal document fetch and were not empty.

Word counts are above the 2,200–3,000 aim (3,939 and 3,204 before Sources). The extra length is the limit, the repayment formula, and the two-year or cash-versus-rollover arithmetic, not a second topic.

## resp-withdrawals-eap-canada

- Title: RESP Withdrawals: How EAPs and PSE Payments Work
- Family: core
- Subcategory: `registered-accounts-tax`
- Words before Sources: 3,939
- Figures: sourced 81, derived 20, example 17
- Hero: yes. A backpack, wool coat and winter boots on a wooden chair by a window looking onto a snow-covered brick house. No people, no text.
- Sources, all reviewed December 12, 2026:
  - CRA RESP payments page (EAP definition, box 042, $8,000 / $4,000 limits, 13-week and 12-month rules, 10 hours, 12 hours, age 16, six months, contribution refund)
  - ESDC pay-for-education page (proof of enrolment, the same ceilings, $7,200 lifetime CESG inside EAPs, above-limit request)
  - ESDC promoter InfoCapsule on contribution withdrawals (formula A/B×C, $50,000 lifetime contributions, 1% per month, $4,000 over-contribution exception, anti-churning)
  - ESDC managing an RESP ($50,000 lifetime, closing the plan, grant returned if school is not used)
  - CRA 2026 federal rates (14% up to $58,523)
  - CRA 2025 federal rates (14.5% up to $57,375; footnote 15% to 14% on July 1, 2025)
  - CRA indexation table (BPA $16,129 for 2025 and $16,452 for 2026; 29% bracket starts $177,882 and $181,440)
  - CRA what's new for 2025 (credit rate tracks the lowest rate; top-up exists above the first bracket and is not used in the example)
  - Finance Canada report on the lowest-rate cut (earn up to $16,452 in 2026 before federal tax)
  - CRA tuition carry-forward page ($5,000 transfer maximum; unused amount carries forward)
  - CRA line 32300 (T2202 and Schedule 11)

Unsure: the 2026 tuition amount in the example is multiplied by 14% because the what's-new page says most non-refundable credits use the lowest rate, and the 2026 rates page sets that rate at 14%. The what's-new page is written for 2025. The Finance report is what ties the 2026 basic personal amount to "before owing federal income tax." The example stays inside the first bracket, so the 2025 top-up credit (15% above $57,375) is not applied. Saskatchewan's 10% SAGES repayment was on the InfoCapsule and is not used.

## resp-accumulated-income-payment-canada

- Title: RESP Accumulated Income Payments (AIP): Tax, Rules and RRSP Rollover
- Family: core
- Subcategory: `registered-accounts-tax`
- Words before Sources: 3,204
- Figures: sourced 60, derived 19, example 23
- Hero: yes. A kitchen table with two empty mugs, a potted plant and a closed laptop. No people, no text.
- Sources, all reviewed December 12, 2026:
  - CRA RESP payments page (AIP gates, 20% and 12%, $50,000 lifetime reduction, 60 days, April 30, box 040, lines 13000 / 20800 / 41800, the CRA's own 2026 figures of $16,000, $14,000, $2,000, $400 and $3,200, T1171 and T1172 described there)
  - CRA Form T1171 page (administrator uses it so tax is not withheld; no dollar rate on that page)
  - CRA Form T1172 page (individual calculates the additional tax for 1999 and later years; no rate on that page)
  - CRA 2026 federal rates (20.5% from $58,523.01 to $117,045)
  - ESDC managing an RESP (grant and bond returned if school is not used; transfer of up to $50,000 of earnings to an RRSP; the other $50,000, the lifetime contribution cap)
  - ESDC pay-for-education page (the EAP path that avoids an AIP)

Unsure: the CRA payments page prints the Quebec additional rate as 12% and does not, in that sentence, print a further Quebec percentage. The post does not state one. The CRA's own Mary figures are sourced, not re-derived. Our $10,000 comparison is a different labelled example. An RDSP rollover is named and not calculated; the payments page's $200,000 RDSP lifetime limit was read and left out of the post.
