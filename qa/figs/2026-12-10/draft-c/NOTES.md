# Draft C notes — 2026-12-10

Drafter C. Checker has not stamped `verify.status`. Item 3 of the checklist stays FAIL on purpose. Item 14 is MANUAL (no Lighthouse). Every other checklist item passed on the preview build, including item 4 after the Roman-numeral heading was reworded so it was not read as a first-person "I".

`npm run build:preview` and `npm run build` both exited 0. Logs: `build.log` is the production build. Checklist: `checklist-report.md`. Sister list refreshed (`node scripts/content/sisters.mjs`, 1,841 URLs). Arithmetic: `model.py` (asserts passed).

Canada.ca curl often returned HTTP 000 (HTTP/2 stream reset). Page bodies were taken with headless Chrome (`--dump-dom`) or, for the treaty and the GST barter page, with a normal fetch that returned the article text. Each `pages/*.url` records the URL, the curl status, and the fetch time. IRS PDFs were downloaded with HTTP 200 and extracted with pypdf.

Assigned titles were 79 and 77 characters, over the 75-character check, so they were shortened. Slugs are unchanged.

## w-8ben-form-canadians

- Title: W-8BEN for Canadians: YouTube, Amazon and US Platforms (54 characters)
- Family: how-to
- Subcategory: earning-more / creator-online-income
- Words before Sources: 4,887
- Figures: sourced 72, derived 0, example 14
- Hero: yes. A closed laptop, a blank kraft envelope, and a mug on a wooden desk by a bright winter window. No people, no readable text, no logos called out on inspection.
- Closest 5-gram overlap: `us-withholding-tax-by-account-canada` at 0.5%

Sources, all reviewed December 10, 2026:

- IRS Form W-8BEN (Rev. October 2021), PDF
- IRS Instructions for Form W-8BEN (Rev. October 2021), PDF
- IRS Table 1 (Rev. May 2023), PDF, Canada row
- IRS tax treaty tables HTML page
- Finance Canada consolidated Canada–United States convention (Articles VII, X, XI, XII)
- YouTube Help, US tax requirements for YouTube earnings
- Kindle Direct Publishing Help, tax withholding
- CRA line 40500, federal foreign tax credit, page headed as the 2025 tax year
- CRA social insurance number page

The instructions do not print the words "social insurance number." Line 6a asks for the foreign TIN issued by the country of residence. The CRA page says the SIN identifies you for income tax under section 237. Amazon's KDP page says you may enter the income-tax number issued by your country. Neither page types "SIN."

YouTube does not print a Canada percentage or a treaty article. It names "Other Copyright Royalties (such as YouTube Partner Program and Google Play)" and "Services (such as Google AdSense)," and it says the rate appears in AdSense after the form is approved. The 0% copyright column and the 10% film-and-television column are the IRS table and Article XII, not a YouTube Canada rate. YouTube's $1,000 / $100 / $240 / $15 / $30 hypothetical is about a creator in India.

The $1,000 royalty with $300 / $700, $0 / $1,000, and $100 / $900 outcomes is a labelled illustration (`model.py`). No public Amazon Associates or Merch page stating a Canada rate was found.

## influencer-gifts-free-products-tax-canada

- Title: Are Free Products Taxable for Canadian Influencers? (51 characters)
- Family: qa
- Subcategory: earning-more / creator-online-income
- Words before Sources: 3,705
- Figures: sourced 46, derived 3, example 7
- Hero: yes. An unlabelled cardboard box and a folded grey sweater on a sofa, winter window, houseplant. No people, no text, no logos.
- Closest 5-gram overlap: `content-creator-income-canada` at 1.0%

Sources, all reviewed December 10, 2026:

- CRA social media influencers page (Maya and Saddaf scenarios)
- CRA tax tip, March 2, 2022
- Archived IT-490, Barter Transactions, July 5, 1982 (CRA says the page will not be updated)
- CRA GST/HST special cases, barter
- CRA keeping records (landing page only; the retention-period subpage was not used, so no year-count is stated)

The 2022 tip says non-monetary income uses the fair market value of the item received. IT-490 paragraph 7 starts with the price normally charged a stranger for what was given up, and paragraph 8 uses the value of what was received only when what was given up cannot readily be valued. The page quotes both and does not invent a reconciliation.

The $400 and $250 jacket figures are a labelled illustration, not CRA amounts. The $63,900 figure is our addition of the eight Saddaf income lines (4,000 + 1,500 + 1,000 + 400 + 50,000 + 5,000 + 1,100 + 900). The CRA page does not print that total. The $50,000 tournament prize is in income and, in the page's GST sentence, excluded from the supplies being measured. This article does not subtract it and call the remainder a GST base.

The pages do not state what happens to a parcel that is refused or sent back.

## Hub and inbound links

`earning-more/creator-online-income` `startHere` lists both slugs. Decision questions added: which treaty line goes on a W-8BEN, and when a free product is income.

Related lines pointing here were added on:

- `content-creator-income-canada`
- `platform-reporting-rules-canada`
- `side-hustle-taxes-canada`
- `gst-hst-registration-small-supplier-canada`

Checklist inbound count: 5 posts link to each new slug. Ebook CTA is the Earn More Bundle at $59, which is `ebookForPost` for this category when the subcategory has no override.

## Left for the checker

Do not treat `verify.status` as a match. Re-open every sourced number. In particular: IRS Table 1 is Rev. May 2023 (not a 2026 revision); Form W-8BEN and its instructions are Rev. October 2021; IT-490 is archived; the foreign-tax-credit page is headed as the 2025 tax year.
