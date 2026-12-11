# Draft C notes, 2026-12-09

Drafter C. Figures are classified but `verify.status` is left `unverified` for the fresh checker. Checklist item 3 is the only FAIL on both posts. Item 14 is MANUAL. Production `npm run build` exited 0. Preview build exited 0.

## ontario-auto-insurance-accident-benefits-changes

- Title: Ontario Auto Insurance Changes: Which Accident Benefits Became Optional (71 characters)
- Family: core
- Subcategory: auto-insurance
- Words before Sources: 5,540 (above the 2,200–3,000 aim; the extra length is the schedule walked section by section, not filler)
- Figures: 152 sourced, 10 derived, 42 example (204 rows). Arithmetic in `model.py`.
- Sources, all read December 9, 2026:
  - Ontario Regulation 34/10, consolidation period July 1, 2026, e-Laws currency date November 27, 2026
  - FSRA industry page on the July 1, 2026 changes
  - FSRA, What is in a standard auto insurance policy?
  - FSRA, Customize your liability and accident benefits coverage
  - FSRA fact sheet, 2026 Accident Benefits Reforms (PDF rendered to text)
  - FSRA insurer Q&A, updated as of October 14, 2026
- Hero: yes. A silver sedan in a snowy Canadian driveway, door open, blank plate, no people.
- Inbound links added on the province guide, the lower-premium guide, the disability guide, the self-employed disability guide, and the shopping guide.

Unsure / reported rather than smoothed over:

- Section 8's age-65 equation is an image in the consolidation. The text fetch defined C and D, including the cap of 35 years, and did not reproduce the equation. The post does not invent it. Section 9's factors (1.0, 0.8, 0.6, 0.3) are in the text and are quoted.
- The amended schedule says income replacement, caregiver, housekeeping, death and funeral amounts are "the amount fixed by the optional benefit." FSRA's customize page, read the same day, still prints older "standard" dollars ($400 a week, $250/$50, $100, $25,000/$10,000/$6,000, and the buy-up menu). The fact sheet says limits for the newly optional benefits vary by insurer. The Q&A says a filed lower limit (its example is $300 a week) must still be offered alongside current limits. The post reports all three and tells the reader the endorsement controls.
- One sentence on the customize page says "entered into after July 1, 2026." The regulation and the fact sheet say "on or after." The post follows the regulation and quotes the difference.
- No premium saving is stated. None of the pages print one.
- e-Laws currency date is November 27, 2026. Nothing on that page states a later amendment as of December 9.

## direct-compensation-property-damage-ontario

- Title: Direct Compensation (DCPD) in Ontario: How Your Insurer Pays (60 characters). The longer title in the brief was over the 75-character checklist limit, so it was shortened. The slug is unchanged.
- Family: how-to
- Subcategory: auto-insurance
- Words before Sources: 3,804 (above the aim, for the same reason: the Act and the fault rules are quoted in enough detail to check)
- Figures: 46 sourced, 13 derived, 34 example (93 rows). Shares of the $8,000 illustration repair are in `model.py`.
- Sources, all read December 9, 2026:
  - Insurance Act, R.S.O. 1990, c. I.8, section 263. e-Laws currency date November 27, 2026. The in-force line dates subsections 263 (2.2) and (2.3) to January 1, 2024.
  - R.R.O. 1990, Regulation 668, Fault Determination Rules. Consolidation from October 17, 2018. Currency date November 27, 2026.
  - R.R.O. 1990, Regulation 664, sections 5.2, 8, 8.1 and 14.1. Consolidation period July 1, 2026. Currency date November 27, 2026.
  - FSRA, What is in a standard auto insurance policy? (January 2024 election; some policies have no DCPD deductible)
- Hero: yes. Side view of two sedans stopped bumper to bumper on a wet street with maple leaves. Plates are out of frame. A small trunk badge may be visible on the grey car; there is no readable lettering.
- Does not link the same-batch accident-benefits slug. The hub link is in the hook. Inbound links are on the province guide, the lower-premium guide, and the shopping guide.

Unsure / reported rather than smoothed over:

- Section 263 (3) says recovery is based on the insured's degree of fault. It does not print "pay 100 minus the fault percentage." The $8,000 / $4,000 / $0 table is labelled as this page's arithmetic on that reading, and the same label is in the disclaimer.
- Regulation 664 names $500 as the direct-compensation reduction unless the contract states a different amount, for contracts issued or renewed on or after September 1, 2010. FSRA says some policies have no deductible and that you can add one. Both sentences are in the post. The $7,500 and $3,500 figures apply only if the contract uses $500.
- Subsection 263 (2.3) says that after the election the insurer shall not offer collision, and the subsection (5) bar on suing the other driver remains. Section 5.2 (3) allows a notice of revocation and does not say the notice restores collision. The post does not fill that gap.
- No premium saving for opting out is stated.

## Checks

- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` exit 0.
- `npm run content:check -- --date 2026-12-09` exit 1 only because item 3 is unverified. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.
- Overlap: accident-benefits post closest to `lower-car-insurance-canada` at 1.0%. DCPD post closest to the same page at 0.6%.
