# Draft A, 2026-12-02

Drafter A. Branch `draft-2026-12-02-a`. Posts are dated 2026-12-02. Figures are classified and not stamped `verify.status = match`. A fresh checker still has to open every source.

`src/data/posts.ts` imports `batch20261202APosts` directly so this branch builds and the checklist can see the posts. `batch-2026-12-02.ts` was not created. When the orchestrator aggregates the day's parts, that import should be replaced by the aggregator so the posts are not listed twice.

Checklist (`qa/figs/2026-12-02/draft-a/checklist-report.md`): every item PASS except item 3 (figures not yet re-verified; expected) and item 14 (Lighthouse, MANUAL). Item 6 and item 20 are N/A. Sister sitemaps were fetched (1,968 URLs). `npm run build:preview` and `npm run build` both completed.

## capital-loss-carryforward-canada

- Title: Net Capital Losses in Canada: Carry Back, Carry Forward and Claim
- Family: core. Subcategory: taxes / investment-tax
- Words before Sources: 3,970 (above the 2,200–3,000 aim; the death rule and the inclusion-rate adjustment needed the room)
- Sources: CRA capital losses; line 25300; Form T1A; definitions; Schedule 3; lines 21699 and 21700; 2025, 2026, and all-years federal brackets; CRA account sign-in; Income Tax Act sections 38 and 111 (Act current to 2026-11-12). All reviewed December 2, 2026.
- Figures: 60 sourced, 10 derived, 20 example (90 rows). Derived tax results are $1,450, $1,500, $1,400, and the $4,000 restatement of a $6,000 1995 illustration loss. Arithmetic is in `model.py`.
- Hero: yes. A blank laptop, a closed blank notebook, keys, and a mug on a wooden table, with a snowy Canadian street through the window. No text. Alt text is the post title.
- Unsure:
  - The CRA capital-losses inclusion table stops at 2025. The 2026 fraction used in the carry-forward illustration is section 38 as consolidated to November 12, 2026, which still says one-half. The March 21, 2025 cancellation was read. The Budget 2025 supplementary-information page that was opened did not contain a sentence restating the inclusion rate, so it is not cited for that point.
  - The line 25300 page says the balance is usually on the notice of assessment or reassessment. The CRA account sign-in page does not print a loss balance, and no signed-in session was opened, so the post does not describe a My Account screen.
  - The CRA does not print one adjustment factor. The post uses the Act's A × B/C formula and the CRA inclusion-rate table, and it points to Form 1436 for the filed number.
  - Several CRA paths 404'd (the old "you calculate your capital gain" URL, a guessed ABIL URL, a guessed notice-of-assessment URL). The pages actually used are the ones in Sources.

## principal-residence-exemption-canada

- Title: Principal Residence Exemption: How It Works and How to Report a Sale
- Family: core. Subcategory: taxes / investment-tax
- Words before Sources: 4,193 (above the aim; the folio formula, the two elections, and the flipping life events are the length)
- Sources: CRA principal residence page; Folio S1-F3-C2; Form T2091(IND); Schedule 3; residential property flipping rule; definitions; 2025 federal brackets; Income Tax Act section 38. All reviewed December 2, 2026.
- Figures: 41 sourced, 31 derived, 14 example (86 rows). Derived rows are the illustration formula results (exempt portions, gains left, included halves, and federal tax of $4,640, $5,510, $8,120, and $5,800). Arithmetic is in `model.py`.
- Hero: yes. A brick house in the foreground and a wooden cottage across a frozen lake, winter daylight, no signs or text. Alt text is the post title.
- Unsure:
  - The principal residence page says a late designation may be accepted and a penalty may apply. Neither that page nor folio paragraph 2.15.1 prints the penalty amount. The post says the amount is not published and does not estimate it.
  - A property that is never designated is not run through the formula in the illustration. That is a reading of paragraph 40(2)(b), which applies to property that was a principal residence. The folio's plus-one is described for a property that qualifies.
  - Change-in-use letters, the four-year limit, the 40 kilometre tests, and the March 19, 2019 partial-change election are taken from the principal residence page and the folio. No dollar penalty or late-election fee was printed, so none is stated.
