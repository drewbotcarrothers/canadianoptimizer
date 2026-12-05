# Draft D, 2026-12-05

Drafter d. Branch `draft-2026-12-05-d`. Both posts are family `core`. Ebook is the live tax guide at `/ebooks/tax-guide/` ($49 CAD), the same CTA the recent tax posts use. No offers.

Checklist (`npm run content:check -- --date 2026-12-05 --out out --sisters content/sisters.json`) holds both posts only on item 3, because `verify.status` is left `unverified` for the fresh checker. Item 14 is MANUAL. Every other item passed, including images, hubs, inbound links, overlap (2.9% and 0.9%), and length. `npm run build:preview` and `npm run build` were run after that.

Titles are shorter than the requested strings because those strings were 76 and 82 characters and item 9 fails above 75. The slugs are unchanged. Query words still match.

## departure-tax-canada

- Title: Departure Tax in Canada: The Deemed Sale and How to Report It
- Family: core. Subcategory: taxes / life-events-estates.
- Words before Sources: 3,700 (checklist). Above the 2,200–3,000 aim because the exception list, T1161 exclusions, deferral, the emigration-year return, and the unwind rule are each on the CRA page and each needed a section.
- Sources, all read December 5, 2026:
  - CRA, Dispositions of property for emigrants of Canada
  - CRA, Leaving Canada (emigrants)
  - Justice Laws, Income Tax Act section 38, current to 2026-11-12
- Figures: 47 sourced, 6 derived, 11 example (64 rows).
- Hero: yes. Open apartment door onto a snowy Canadian street of brick houses, boots and a canvas bag inside, wool coat on the wall. No people, no text, no documents, no money.
- Differentiated from `investing-when-leaving-canada-tfsa-rrsp` (closest overlap 2.9%). That post is the accounts. This one is the deemed disposition and T1161, T1243, T1244, and T2061A.
- Unsure: the dispositions page is written for the 2025 return ("on your 2025 return"). The post says a departure in another year uses that year's return and the same form names. The page does not print a different year's package. TFSA sentences are only the ones on the leaving-Canada page. The page does not state an RRSP withdrawal rate, so this post does not either. Federal tax on the illustration gain is not computed. Security depends on tax, which the illustration does not calculate.

## lifetime-capital-gains-exemption-canada

- Title: Lifetime Capital Gains Exemption: Limits, Shares and Farm Property
- Family: core. Subcategory: taxes / investment-tax.
- Words before Sources: 4,388 (checklist). Long because the limit's status is not a single printed dollar, and the share tests, farm-property use test, CNIL, and ABIL each come from a different sentence in the Act or Guide T4037.
- Sources, all read December 5, 2026:
  - CRA, Line 25400, Capital gains deduction (2025 return)
  - CRA, Guide T4037, Capital Gains (2025)
  - CRA, Guide T4002, chapter 6
  - Justice Laws, Income Tax Act section 110.6, current to 2026-11-12, last amended on 2026-06-18
  - Justice Laws, Income Tax Act section 38, current to 2026-11-12
  - CRA, Line 41700, Minimum tax (2025 return)
  - Department of Finance, Report on Federal Tax Expenditures 2026, part 6
- Figures: 88 sourced, 28 derived, 9 example (125 rows).
- Hero: yes. Wooden barn, split-rail fence, three Holstein cows, gravel lane, conifer bush behind. No people, no signs, no text.
- Differentiated from `capital-gains-tax-canada` (that page states a 2026 exemption in one paragraph) and from `capital-loss-carryforward-canada` and `property-flipping-rule-canada`. Closest 5-gram overlap was the principal residence post at 0.9%.
- Unsure, and left as printed rather than resolved:
  - The CRA line 25400 page and Guide T4002 still say "under proposed changes" and print $1,250,000 / $625,000 for 2025. They say indexation resumes in 2026. They do not print a 2026 dollar. This post says the 2026 indexed amount is not published on those pages.
  - Section 110.6, current to 2026-11-12, prints $625,000 in the formula and an additional deduction of up to $116,582 for the year that includes June 25, 2024. Finance Canada's 2026 tax-expenditure report says that as of December 31, 2025 the increase had not been legislated and that Budget 2025 reconfirmed it. The post states all three, with those dates.
  - The live capital-gains post says the 2026 exemption is $1,275,000 "from CRA's 2026 indexation table." That dollar was not on line 25400 or in T4002 chapter 6 when those pages were read today. An Agriculture and Agri-Food Canada question-period note dated June 22, 2026 says $1.275 million. That note is a suggested ministerial response, not the filing page, and this post does not use $1,275,000.
  - The line 25400 table prints "$508,418 (50% of $1,016,813)" for 2024 before June 25. The post quotes that parenthetical and does not recompute it. Adding $508,418 to the Act's $116,582 equals $625,000, which is shown as this page's arithmetic.
  - Alternative minimum tax is limited to what line 41700 prints: the capital gains deduction is on the list, and the 2025 screen is $177,882. Form T691 inclusion percentages are not restated.
  - The Canadian Entrepreneurs' Incentive is not mentioned. No page read for this article was used to state its status.

## Heroes

Both raw files are in `qa/draft-2026-12-05/heroes/raw/`. Final files are `public/images/blog/<slug>.png`, 1024×1024, JPEG data under the `.png` name, under 380 KB, with IPTC DigitalSourceType trainedAlgorithmicMedia. The blog template uses the post title as the image alt, and both titles name the topic.

## Pages saved

`qa/figs/2026-12-05/draft-d/pages/`. Full fetches: section 110.6, section 38, Guide T4037, Guide T4002 chapter 6, Finance tax expenditures part 6, and the line 41700 page. The dispositions, leaving-Canada, and line 25400 files are the readable WebFetch bodies. curl and headless Chrome `--dump-dom` against canada.ca returned an empty body from this VM.
