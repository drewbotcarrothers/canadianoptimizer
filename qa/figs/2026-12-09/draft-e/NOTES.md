# Draft E notes — 2026-12-09

Drafter e. Figures are classified but not stamped `verify.status = match`. A fresh checker should re-open every source. Page text and URLs are in `pages/`. Arithmetic is in `model.py`.

## long-term-disability-benefits-taxable-canada

- Title: Are Long-Term Disability Benefits Taxable in Canada?
- Family: qa
- Subcategory: insurance / income-protection
- Words before Sources: 3,630
- Sources: Income Tax Act ss. 6, 110.2 and 120.31 (consolidation current to 2026-11-12); CRA line 10400 (T4A box 107, contribution subtraction, employee-pay-all not taxable); archived IT-428 landing page only (archived, last update shown 1995-01-01; bulletin body did not load); CRA 2026 federal brackets; CRA qualifying retroactive lump-sum page and Form T1198; FCAC disability page (plain-language tax split and offset warning, no percentage); CRA line 11400 for T4A(P) box 16 and box 20, written on that page for benefits received in 2025.
- Figures: 50 sourced, 10 derived, 7 example (after classification). Derived: 12 × $2,000 = $24,000; $24,000 − $7,200 = $16,800; 14% of those slices = $3,360 and $2,352. The 14% slice assumes 2026 taxable income is not above $58,523. Provincial tax and the basic personal amount are not applied.
- Unsure: the cumulative restart after a prior inclusion year is described from the Act, not from a worked CRA multi-year example. IT-428's operative paragraphs were not on the landing page. Line 11400 still speaks of the 2025 return. No separate deduction line for current-year premiums is named on line 10400; the relief is a smaller line 10400 amount. Workers' compensation tax is not stated.
- Hero: yes. Winter entryway, work jacket on a hook and boots by a Canadian door, no people and no text. Raw in `qa/draft-2026-12-09/heroes/raw/`.

## short-term-disability-vs-ei-sickness-canada

- Title: Short-Term Disability vs EI Sickness Benefits: Which Pays and When
- Family: vs
- Subcategory: insurance / income-protection
- Words before Sources: 3,197
- Sources: Service Canada EI sickness overview, qualify and amount pages; Employment Insurance Act s. 12 (current to 2026-11-12); temporary measures (waiting week removed March 30, 2025 through October 9, 2027); ESDC Premium Reduction Program page and the 2026 rates-and-multiples page (full-year rows only); Premium Reduction Program exception page (dcterms.modified 2019-01-22); FCAC disability page for the "typically up to 6 months" description and the claim-through-the-employer instruction. No typical STD percentage or waiting period is stated.
- Figures: 96 sourced, 19 derived, 17 example. Derived from illustration $1,040 weekly earnings and an assumed $700 booklet week for eight weeks: EI week $572, 20 weeks $11,440, plan $5,600, later twelve weeks $6,864, combined $12,464, half of $700 is $350, EI left $222, week total $922. Quebec PRP multiples and pro-rated monthly rows are not copied. The 90% working-while-on-claim cap was not re-read today and is not applied.
- Unsure: the exception page has not been updated since 2019-01-22. The 15-week PRP floor is what that program page still prints after EI sickness rose to 26 weeks on December 18, 2022. A real booklet can differ from both.
- Hero: yes. Bright kitchen, two empty chairs, one with a blanket, closed blank notebook, snow outside. No people and no text.

## Checklist

Item 3 is expected to fail until a fresh checker sets `verify.status` to match. Item 14 is manual. Overlap with the live EI sickness post was rewritten down to about 2.7% of 5-grams after the first pass showed 8.1%.
