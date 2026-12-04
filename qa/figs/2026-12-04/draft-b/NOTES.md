# Draft B notes, 2026-12-04

Drafter B. Figures are classified and not stamped `verify.status = match`. Item 3 is left for the fresh checker. Item 14 (Lighthouse) was not run.

## fhsa-transfer-to-rrsp-canada

- Title: Moving an Unused FHSA to Your RRSP: Rules, Deadlines and Tax
- Family: core
- Subcategory: taxes / registered-accounts-tax
- Words before Sources: 4,072 (above the 2,200–3,000 aim; the Act-versus-CRA clock is the extra length)
- Figures: 32 sourced, 6 derived, 6 example
- Hero: yes. Wooden house model, blank envelope, and a key on a kitchen table, snowy Canadian street through the window. No text, no people.
- Sources reviewed December 4, 2026:
  - CRA Closing your FHSAs
  - CRA Withdrawals and transfers out of your FHSAs
  - CRA Transfers into your FHSAs
  - CRA What happens if you contribute or transfer too much
  - CRA Tax deductions for FHSA contributions
  - CRA Definitions for FHSAs
  - CRA First Home Savings Account overview
  - CRA Reporting FHSA activities
  - Justice Laws, Income Tax Act section 146.6, current to 2026-11-12
- Derived dates (model.py): illustration holders close on December 31 of 2039, 2035, and 2031. CRA's "15th anniversary / age 71 / year after the first qualifying withdrawal" matches the Act's "end of the year after the 14th anniversary / attaining 70 / the first qualifying withdrawal."
- Unsure: the FHSA withdrawals page says a taxable withdrawal is subject to income tax withholding and does not print percentages. I did not copy the RRSP 10/20/30 table onto the FHSA. A checker should not treat those RRSP rates as FHSA rates.

## in-kind-contributions-tfsa-rrsp-canada

- Title: Contributing Stocks or ETFs In Kind to a TFSA or RRSP: The Tax Rules
- Family: core
- Subcategory: taxes / registered-accounts-tax
- Words before Sources: 3,951
- Figures: 36 sourced, 10 derived, 16 example
- Hero: yes. Closed laptop, fern, and plain wooden blocks on a desk in window light. No text, no people, screen off.
- Sources reviewed December 4, 2026:
  - CRA, Before you contribute to a TFSA
  - CRA Guide T4040 (2026 deduction chapters)
  - CRA Capital losses and deductions
  - CRA Definitions for capital gains
  - CRA Income Tax Folio S3-F10-C3
  - Justice Laws, sections 38, 40, and 54, current to 2026-11-12
- Derived amounts (model.py): illustration gain 6,000 − 4,000 = 2,000; taxable half under section 38 = 1,000. The mirror loss difference is 2,000 and is not claimable.
- Unsure: Guide T4040 says an in-kind RRSP contribution consists of the fair market value. It does not, on the text read today, repeat the TFSA page's "report the capital gain / you cannot claim the capital loss" sentences. Those sentences are cited from the TFSA page. The loss on a transfer into either trust is paragraph 40(2)(g). I did not invent a separate CRA "deemed disposition" sentence for the RRSP beyond that.
- The capital-losses page prints 50 percent for 2025 and one-half from 2001 through 2025. It does not print a 2026 row. Section 38, current to November 12, 2026, still says one-half. No other 2026 inclusion rate is stated.
- The calculating-your-capital-gain page URL used by an older post returned HTTP 404 today, so it is not cited.

Checklist: every item PASS except item 3 (unverified, as instructed) and item 14 (MANUAL). Item 6a does not run because these are not money pages. Overlap under 3 percent. `npm run build:preview` passed. Sister list refreshed (1,969 URLs).
