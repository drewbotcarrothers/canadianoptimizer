# Drafter D — 2026-12-01

Posts registered in `src/data/nov2026/batch-2026-12-01-d.ts` (`batch20261201DPosts`). They are also spread into `allPosts` from `src/data/posts.ts` so this branch builds and the checklist can see them. The orchestrator should not spread the same array a second time.

Checklist (`qa/figs/2026-12-01/draft-d/checklist-report.md`): every item PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (Lighthouse, MANUAL). Item 6 and 20 are N/A. `npm run build:preview` and `npm run build` both exited 0. Sister list refreshed (`sisters.log`).

Word counts are above the 2,200–3,000 aim. Cutting further would drop sourced conditions. Five-gram overlap is 3.3% (sickness, closest is the maternity post) and 3.8% (caregiving, closest is the sickness post).

## ei-sickness-benefits-canada

- Title: EI Sickness Benefits: Eligibility, Weeks and How to Apply
- Family: core. Subcategory: employment-insurance.
- Words before Sources: 3,766.
- Figures: 101 sourced, 16 derived, 11 example. Verify status left unverified.
- Hero: yes. Empty oak chair, folded grey blanket, mug of tea, snowy houses through the window. No people, no text.
- Sources (all reviewed December 1, 2026, saved under `qa/figs/2026-12-01/draft-d/pages/`):
  - Service Canada sickness overview, qualify, benefit amount, apply, after you apply
  - Service Canada temporary EI measures (waiting-period waiver March 30, 2025 through October 9, 2027)
  - ESDC working while on claim
  - ESDC Premium Reduction Program exception (page details line reads 2019-01-22; HTTP 200 on December 1, 2026; its dollar examples were not reused because they assume a waiting week)
  - ESDC Supplemental Unemployment Benefit program
  - CRA EI premium rates and maximums (2026 maximum insurable earnings $68,900; 2027 maximum insurable earnings $70,800 are printed; a 2027 weekly sickness maximum is not on the sickness pages, so none is stated)
  - Service Canada self-employed special benefits and eligibility
  - Canada Labour Code leaves (federally regulated medical leave only)
  - Employment Insurance Act, section 12
  - Service Canada regular benefits, while receiving (combined-week cap)

Unsure: the sickness "after you apply" page still describes one unpaid week, and the temporary-measures page waives that week for new claims in the window above, with an option to serve it for a SUB top-up. Both are stated. Group long-term disability offsets are not on the sickness pages, so none is stated. Provincial paid-sick-day counts are not on the federal leave page, so none is stated.

## ei-caregiving-benefits-canada

- Title: EI Caregiving Benefits: Compassionate Care vs Family Caregiver
- Family: vs. Subcategory: employment-insurance.
- Words before Sources: 3,257.
- Figures: 128 sourced, 28 derived, 12 example. Verify status left unverified.
- Hero: yes. Two pairs of hands across a wooden kitchen table, teapot and mugs, no faces, no text.
- Sources (reviewed December 1, 2026):
  - Service Canada caregiving overview, eligibility, benefit amount, apply, after you apply, information for medical professionals
  - Service Canada temporary EI measures
  - ESDC working while on claim
  - ESDC page on supplementing maternity, parental, compassionate care or family caregiver benefits (top-up not deducted when it plus EI stays within 100% of gross salary; plan need not be registered)
  - CRA EI premium rates and maximums
  - Service Canada self-employed eligibility
  - Canada Labour Code leaves (federally regulated unpaid leave: 28 / 37 / 17 weeks). Provincial week counts are not copied.
  - Employment Insurance Act, section 12

Unsure: the caregiving apply page says to apply as soon as work stops or earnings fall, or benefits may be lost. It does not print a four-week outer limit, so the sickness four-week line is not copied here. The caregiving amount page does not print a family supplement, so none is stated. The Act section is cited for the week caps; subsection numbers were not printed in the article so they would not be extracted as figures.

## Illustration arithmetic

`model.py` checks the derived totals: 55% of an example $900 is $495; 26 / 35 / 15 weeks at $495 are $12,870 / $17,325 / $7,425; the same lengths at the published $729 cap are $18,954 / $25,515 / $10,935. A $200 sick-pay week outside the Premium Reduction Program reduces EI by $100, to $395. Inside the program, the same $200 reduces EI by $200, to $295. An 18-week plus 8-week compassionate-care split uses the full 26 weeks ($8,910 and $3,960 at the example rate).
