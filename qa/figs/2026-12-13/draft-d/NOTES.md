# Draft D notes, 2026-12-13

Hub used: `real-estate` / `landlords-rental` (`/category/real-estate/landlords-rental/`). Taxes has no rental or real-estate-income subcategory. The live rental-tax posts already sit in Landlords & Rental Property. Ebook CTA is still `/ebooks/tax-guide/` ($49 CAD), which is what the task asked for. `ebookForPost` returns null for Real Estate, so checklist item 19 notes "end CTA: none (category has no book)" even though the tax-guide link is present and resolves.

Item 3 is unverified on purpose. Rows are classified. `verify.status` is left `unverified` for the fresh checker. `model.py` checks the illustration and the CRA tax-tip arithmetic.

Justice Laws section 67.7 did not return the Act. Headless Chrome received the browser-check page (HTTP 403 / challenge text saved as `pages/ita-67-7.txt`). The short-term post therefore states the effective date only in the CRA tax tip's words: deductions denied after 2023, and the formula applies to a tax year after 2023. The section is not quoted.

The assigned short-term title was 96 characters. The published title is "Airbnb Income Tax in Canada: Rules, Deductions and the Denial" (61 characters) so item 9 passes. The slug is unchanged.

Word counts are above the 2,200–3,000 aim (room 4,861; short-term 3,207). Both clear the 2,000-word core minimum. Five-gram overlap is 5.2% (room vs secondary-suite) and 5.3% (short-term vs room), under the 30% fail line and just over the under-5% aim.

"More than 2,000" on the platform who-is-affected page is written as "more than two thousand" so the figures extractor does not split the comma into a stray `000`.

## renting-a-room-tax-canada

- Title: Renting Out a Room in Canada: How the Income Is Taxed
- Family: core
- Subcategory: landlords-rental
- Words before Sources: 4,861
- Figures: 13 sourced, 0 derived, 19 example
- Sources (reviewed December 13, 2026):
  - Guide T4036, Rental Income
  - Form T776
  - Income Tax Folio S1-F3-C2, Principal Residence
  - Income Tax Folio S3-F4-C1, General Discussion of Capital Cost Allowance
  - CRA GST/HST information for the travel and convention industry
- Unsure: no dollar cutoff is printed for "a small amount" of cost-sharing, so none is invented. Provincial tenancy notice rules and Quebec sales tax are not restated. The one-room dollars are an illustration (see model.py).
- Hero: yes. A sunlit spare bedroom with a made bed, a wooden chair, and a hallway. No people, no text.

## short-term-rental-income-tax-canada

- Title: Airbnb Income Tax in Canada: Rules, Deductions and the Denial
- Family: core
- Subcategory: landlords-rental
- Words before Sources: 3,207
- Figures: 77 sourced, 0 derived, 0 example
- Sources (reviewed December 13, 2026):
  - Guide T4036
  - Form T776
  - CRA tax tip, January 22, 2025, changes to short-term rental deductions (the 2025 example and the 2024 transition)
  - CRA GST/HST travel and convention page
  - CRA GST/HST registration page ($30,000 tests)
  - CRA reporting rules for digital platforms
  - CRA who is affected by those rules
  - Income Tax Folio S1-F3-C2
- Also read, not cited as a source line: the sharing-economy page. Its shorter "more than $30,000 over four quarters" sentence was not used. The registration page's one-quarter and four-quarter tests are the ones in the post.
- Unsure: section 67.7 text was not obtained (see above). The sharing-economy page also says Revenu Québec administers GST and QST. That is not restated. Municipal penalties for an unlicensed listing are not in the tax tip and are not stated.
- Hero: yes. A small wooden cottage porch with two empty chairs, gravel path, autumn leaves. No people, no signs, no text.

Page text and URL files are under `qa/figs/2026-12-13/draft-d/pages/`.
