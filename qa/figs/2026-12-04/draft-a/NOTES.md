# Draft A notes — 2026-12-04

Drafter A. Branch `draft-2026-12-04-a`. Pages fetched with headless Chrome (`dump-dom`) on December 4, 2026 because `curl` to www.canada.ca timed out or reset. Numeric HTTP status lines were not returned. Saved text is under `pages/`. `verify.status` is left `unverified` for the fresh checker. Checklist item 3 fails only on that, which is expected. Item 14 is MANUAL (Lighthouse not run).

## rrsp-overcontribution-penalty-canada

- Title: RRSP Over-Contribution: The $2,000 Buffer, 1% Tax and How to Fix It
- Family: core
- Subcategory: `registered-accounts-tax`
- Words before Sources: 3,433 (above the ~3,000 aim; the form split, the month chart and the withdrawal conditions are the length)
- Figures: sourced 69, derived 5, example 21
- Hero: yes. Kitchen table, jar of coins seen mostly on edge, one two-tone toonie beside the jar. Some rim lettering remains on the top coins. No people, no banknotes, no documents.
- Sources (reviewed December 4, 2026):
  - CRA excess-contributions page (modified date on the page: 2026-11-17)
  - CRA unused RRSP/PRPP/SPP contributions
  - CRA withdrawing unused contributions
  - CRA Form T1-OVP (catalogue still offers the 2025 PDF; a 2026 PDF was not on the form page)
  - CRA Form T1-OVP-S (same: 2025 PDF is the current download; the topic page names the 2026 return)
  - CRA Form T3012A
  - CRA Form T746
  - CRA Form RC2503
  - CRA file an income-tax objection (90 days when the objection is about RRSP contributions)

Derived: 90 days after December 31, 2026 is March 31, 2027 (January 31 + February 28 + March 31 = 90; 2027 is not a leap year). See `model.py`. Jonah's $15,000 / $23,000 / $6,000 / $60 / $600 figures are a labelled illustration.

Unsure / not published:

- The interest rate on unpaid T1-OVP tax is not published on the excess page. The page says interest is compounded daily starting on the 91st day of the following year.
- If a T1-OVP late-filing penalty was charged in any of the three previous years, the page says the penalty "may be higher" and does not print the higher percentages.
- "Qualifying group plan amounts" is named as an exception and is not defined on the page we read, so the post does not define it.
- The excess page still points at Information Circular IC00-1R6. The current VDP pages say IC00-1R7 applies to applications received on or after October 1, 2025. The post says both things and sends the reader to the VDP article.

## voluntary-disclosures-program-canada

- Title: CRA Voluntary Disclosures Program: How to Fix Past Tax Mistakes
- Family: core
- Subcategory: `filing-cra`
- Words before Sources: 3,271
- Figures: sourced 35, derived 0, example 0
- Hero: yes. Blank kraft envelope and winter boots on a snowy brick step. No text, no people.
- Sources (reviewed December 4, 2026):
  - CRA Voluntary Disclosures Program home (effective October 1, 2025)
  - What is the VDP (page details 2025-12-09)
  - Who is eligible (date modified 2025-10-01)
  - How to apply (page details 2025-12-09), including fax 1-888-452-8994 and 4695 Shawinigan-Sud Boulevard
  - VDP review and decision (page details 2026-06-15): general relief 75% of interest and 100% of penalties; partial relief 25% of interest and up to 100% of penalties; wash transactions 100% of penalties and interest
  - Changes to the VDP (date modified 2025-10-01): IC00-1R7 on or after October 1, 2025; IC00-1R6 before that date
  - Form RC199 (page details 2025-10-01)
  - IC00-1R7 landing page (last update 2025-09-10). The circular HTML/PDF was not separately fetched; rules in the post are from the web pages, not from a paraphrase of the PDF.
  - Changing a tax return (page details 2026-12-03)
  - Cancel or waive penalties and interest (page details 2026-09-25): average processing time approximately 16 months
  - Who can apply (date modified 2026-10-01): 10-calendar-year window, with the page's 2023 / 2013 illustration of that window
  - File an objection – income tax (page details 2026-11-02)

Unsure / not published:

- Pre-disclosure phone numbers were not in the body text captured from the eligibility page, so none are stated.
- The Federal Court filing fee is not printed on the VDP review page, so no amount is stated.
- "A reasonable timeframe" for more documents is not given as a number of days.
- Remission is named on the review page and is not described here.
- Document windows are "the last ten / six / four years" in words on the how-to-apply page, so they are not in the figures log.
