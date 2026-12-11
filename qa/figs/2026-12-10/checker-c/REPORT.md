# Independent source check — 2026-12-10 part c

Checker: cloud checker 2026-12-10 c (fresh, not the drafter). Branch `check-2026-12-10-c`, started from `draft-2026-12-10-c`. Posts touched: `w-8ben-form-canadians`, `influencer-gifts-free-products-tax-canada` only.

Every source URL in both Sources lists was re-opened on 2026-12-10 (America/Toronto). HTML was fetched with Playwright driving system Chrome. IRS PDFs were fetched with curl and extracted with pdftotext. Each capture has a `.url` file (requested URL, final URL, HTTP status, start and fetch time) under `pages/`. Nothing below was copied from the drafter's page files. Derived arithmetic is in `recheck.py` (not the drafter's `model.py`).

No source returned a dead link. Every `.url` status is HTTP 200.

## w-8ben-form-canadians — PASS

How-to. 4,931 words before Sources. Checklist: 17 PASS, 2 N/A, 1 MANUAL, 0 WARN, 0 FAIL.

Figures: 72 sourced, 0 derived, 14 example. All 86 rows `verify.status` match, `checkedOn` 2026-12-10, `asOf` 2026-12-10. `node scripts/content/figures.mjs check w-8ben-form-canadians --date 2026-12-10` PASS (90 numbers in the body, 0 missing rows).

Distinct sources in the Sources list: 9, all live today.

| Source | Status | What was confirmed |
|---|---|---|
| IRS Form W-8BEN PDF | 200 | Rev. October 2021. Individuals only. Do-not-use rows point to W-8BEN-E, W-9, W-8ECI, 8233 or W-4, and W-8IMY. Give the form to the payer. Do not send it to the IRS. New form within 30 days if a certification becomes incorrect. |
| IRS Instructions PDF | 200 | 30% gross rate on the listed FDAP items, including royalties, generally withheld under section 1441. Same 30% if the form is not provided (chapters 3 and 4, backup withholding, or section 1446). September 30, 2015 example valid through December 31, 2018. Line 6a foreign TIN. ITIN exceptions include the Investment Company Act of 1940. Section 267(b) or 707(b) and more than $500,000 requires Form 8833. Line 10 required when a treaty has more than one royalty rate. Address-change rules as narrowed below. |
| IRS Table 1 PDF | 200 | Rev. May 2023. Canada row: interest 0 (footnotes g, jj), dividends 15 / 5 (footnote mm), industrial equipment 10, know-how 0, patents 0, film and TV 10, copyrights 0, citation 12(2), (3) / 5P7(1). Footnote jj is 15% for contingent interest that does not qualify as portfolio interest. The HTML treaty-tables page (last reviewed 23-Feb-2026) still points at this May 2023 PDF. |
| Finance Canada consolidated convention | 200 | Article X(2)(a) 5% if a company owns at least 10% of the voting stock; X(2)(b) 15% otherwise; X(7) RIC and REIT limits. Article XI(1) interest taxable only in the residence country; XI(6)(a) contingent interest capped at the X(2)(b) rate. Article XII(2) 10% cap; XII(3)(a)(b)(c) taxable only in the residence country, with the film and television carve-out. Article VII(1) and VII(6) as the post describes. |
| YouTube Help | 200 | No Canada percentage and no "Form W-8BEN". Chapter 3 on US-viewer royalties. Income types named as on the page. 0–30% with tax info. 24% of worldwide earnings for an individual with no tax info. 30% of US earnings for a non-US business with no tax info. Dec. 10 deadline. India hypothetical: $1,000, $100 US, $240, $15 at 15%, $30 at 30%. Expiry at the end of the third full calendar year. 1042-S on or before April 14. Refund FAQ: updated W-8, valid info by the end of the calendar year, otherwise a refund request to the IRS. The India block is inside an expanded FAQ; the first paint omitted it. |
| KDP tax withholding | 200 | Non-US person text is in the DOM (saved as `kdp-withhold.full.txt` and `.html`). innerText showed only the shell. eBook sales on Amazon.com and print sales on Amazon.com, Amazon.co.jp, Amazon.com.au, and Amazon.ca, including the KDP Select Global Fund, are subject to 30% US withholding. US TIN required if you have one; otherwise the income-tax number issued by the country of residence. Rate shown in the tax profile from the W-8 review page, to be checked against the IRS treaty table. W-8 signed September 30, 2018 valid through December 31, 2021, then a reduced rate defaults to 30%. Non-Singapore publishers: 10% Singaporean withholding, which is not the Canada–US film rate. The page does not print a Canada 0%. |
| CRA line 40500 | 200 | Page still headed Tax year: 2025 (prior years 2024 and earlier). Form T2209, line 12 to line 40500, Form T2036 except Quebec, line 25600 exclusion, Bank of Canada rate on the day the amount arose or the average annual rate for multiple payments. |
| CRA social insurance number | 200 | Unique 9-digit number issued by Service Canada. Identifies you for income tax under section 237 of the Income Tax Act. The page does not say to type it on Form W-8BEN. |
| IRS tax treaty tables HTML | 200 | Tables help a W-8BEN filer find the rate and the article. Not a complete guide. Withholding agents consult the treaty if the documentation is in question. |

The $1,000 / $300 / $700 / $0 / $1,000 / $100 / $900 block is inside `example-box` and is labelled an illustration. Recomputed in `recheck.py`: 1000×0.30=300 (paid 700), 1000×0=0 (paid 1,000), 1000×0.10=100 (paid 900).

### Wording narrowed (no figure value changed)

The numbers were already the numbers on the pages. These sentences were stronger than the page, or pointed a sentence at the wrong speaker.

- YouTube does not say to check that the AdSense rate matches the treaty you claimed. That sentence is on the KDP page. The YouTube paragraph now says you can view the rate in AdSense once the form is submitted, and that YouTube does not tell you to match it to a treaty article.
- "The rate that will apply … after the form is approved" was narrowed to YouTube's FAQ: the exact rate is determined by the tax info you submit, and you can view it in AdSense once the form is submitted.
- Table 1 says "in most cases" a net-basis tax applies when income is attributable to a US permanent establishment. The post had said "generally". It now says "in most cases".
- The address paragraph had attached the treaty exception to a move inside the same country. It now follows the instructions: a move to the United States is a change if the form certified foreign status; a move within the same foreign country or to another foreign country is generally not; a move out of the treaty country is a change if treaty benefits were claimed.
- "Never submits tax info" was narrowed to "does not submit", which is the page's "if no U.S. tax info is provided".

Two 24% rows were re-keyed by `figures.mjs extract` because those sentences changed. They stayed sourced to the YouTube URL.

### Checklist (20)

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 | N/A. Family is how-to, not a money page. Brief 6a recorded: no offer markers. |
| 14 | MANUAL. Lighthouse was not run. The post adds no scripts or embeds beyond the template. |
| 20 | N/A. Family is how-to, not a programmatic family. |
| 2a, 4a | PASS, recorded in the brief by this checker. |

No WARN.

### Hero — PASS

`public/images/blog/w-8ben-form-canadians.png` is 1024×1024 JPEG data under the `.png` name, 193,421 bytes, and the file contains IPTC `trainedAlgorithmicMedia`. Full-size view: closed laptop, blank kraft envelope, speckled mug, wooden desk, snowy window. No readable text, logos, screens, documents, banknotes, coins, or people. A dark edge of clothing in the bottom-right corner is not a hand or a face. Topic link is a creator's desk and an unlabelled envelope. Tesseract is not installed, so there was no OCR pass. The image was not regenerated.

## influencer-gifts-free-products-tax-canada — PASS

Q&A. 3,718 words before Sources. Checklist: 17 PASS, 2 N/A, 1 MANUAL, 0 WARN, 0 FAIL.

Figures: 46 sourced, 3 derived, 7 example. All 56 rows match, checked and as-of 2026-12-10. Figures check PASS (56 numbers, 0 missing).

Distinct sources in the Sources list: 5, all live today.

| Source | Status | What was confirmed |
|---|---|---|
| CRA social media influencers | 200 | Page dated in the footer 2025-01-31. Gifts from followers are on the income list. Resident reports monetary and non-monetary income, line 26000, Form T2125, T2 and Schedule 125. Maya: vacation $5,000, 10% of sales. Sponsored-post dollars are not printed. Saddaf include-list: $4,000 subscriptions (Twitch pays 50%), $1,500 mugs, $1,000 bits, $400 PayPal, $50,000 tournament, $5,000 pictures, $1,100 ads, $900 free goods. Computer $4,000 is capital cost allowance, not an income line. GST: generally taxable supplies, more than $30,000 over four calendar quarters; Saddaf's GST sentence excludes the $50,000 prize. Keep track of income and expenses, including sales in Canada and other countries. The page does not say "fair market value" and does not mention information slips. |
| CRA tax tip, March 2, 2022 | 200 | Non-monetary income, including perks such as products, clothes, trips or other gifts, at the fair market value of the item received, if carrying on a business. The parenthetical calls non-monetary income barter. Element of profit. More than $30,000 over four calendar quarters with a reasonable expectation of profit. Expenses reasonable, not personal, current or capital. Unreported income can bring penalties and interest; a voluntary correction may avoid or reduce them. Routes: change the return, adjust a GST/HST return, Voluntary Disclosures Program (prosecution relief and, in some cases, penalty relief and partial interest relief). No penalty rate is printed. No rule for a refused parcel. |
| Archived IT-490 | 200 | Notice: archived and will not be updated; usable for research or reference. Date July 5, 1982. References sections 3, 9, and 69. Paragraph 3 reciprocal exchange usually without money. Paragraph 5 services brought into income, dentist and plumber examples, occasional employee help not taxed unless a regular habit. Paragraph 7 arm's-length price is the price normally charged a stranger; section 69 can override the cost when the parties do not deal at arm's length. Paragraph 8: if what was given up cannot readily be valued, the Department will normally accept the value of what was received. |
| CRA GST/HST special cases | 200 | Barter is an exchange without money, valued at fair market value at the time. Each side is its own supply and can be exempt, taxable, or zero-rated. The example body is in `cra-gst-barter.full.txt` (textContent); innerText left it collapsed: exchange a gas barbecue for a lawnmower with a neighbour, no money, neither registered, no GST/HST implication. |
| CRA keeping records | 200 | Records are the accounting and other financial documents. Contents depend on the business, the format, e-commerce, and GST/HST registration. A topic link covers where to keep records and for how long. No retention period was taken from that subpage, and none is stated in the post. Footer date 2026-06-30. |

Derived rows: three occurrences of $63,900. Independent sum in `recheck.py`: 4,000+1,500+1,000+400+50,000+5,000+1,100+900 = 63,900. The CRA page does not print that total. The $4,000 computer is not in the sum. The post does not subtract $50,000 from $63,900 and call the remainder a GST base.

Example rows: seven occurrences of the labelled $400 / $250 jacket illustration. The page calls them an illustration, not a CRA scenario. They are not added together.

### Wording narrowed (no figure value changed)

- The compliance page does not say you report the income "whether or not you are thinking about a platform's information return." It says a resident reports all such income, monetary and non-monetary. It does not mention slips. The sentence now says that.
- The barter example does not say there is no GST/HST "because" neither person is registered. It states the facts and then "There is no GST/HST implication on this transaction." The post now quotes that result instead of adding "because".

### Checklist (20)

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 | N/A. Family is qa, not a money page. Brief 6a recorded: no offer markers. |
| 14 | MANUAL. Lighthouse was not run. The post adds no scripts or embeds beyond the template. |
| 20 | N/A. Family is qa, not a programmatic family. |
| 2a, 4a | PASS, recorded in the brief by this checker. |

No WARN. Closest 5-word overlap after the edits: `content-creator-income-canada` at 0.9%. Five posts link in. Hub link is in the hook. Byline Andrew. Disclaimer names the 2022 tip, IT-490, and the illustration. End CTA is the Earn More Bundle (`earn-more-bundle`, $59), which the checklist accepted as a live book. en-CA: "labelled", "neighbour", "fibre".

### Hero — PASS

`public/images/blog/influencer-gifts-free-products-tax-canada.png` is 1024×1024 JPEG data under the `.png` name, 187,995 bytes, IPTC `trainedAlgorithmicMedia` present. Full-size view: unlabelled cardboard box and a folded grey sweater on a sofa, houseplant, snowy window. No text, logos, screens, documents, banknotes, coins, or people. Topic link is a delivered product. No OCR tool was installed. The image was not regenerated.

## Builds

- `npm ci` completed (exit 0) before the checks. `node_modules` was not present at the start.
- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` exit 0. 199 + 119 + 317 + 1,210 URLs. `content/sisters.json` did not change (checklist still reports 1,841 sister URLs). Log: `sisters.log`.
- `npm run content:check -- --date 2026-12-10 --out out --sisters content/sisters.json` exit 0. Both posts `PASS (manual items open)`. Report: `checklist-report.md`.
- Production `npm run build` exit 0. Log: `build.log`. Both posts are in the export.

`out/` and `.next/` are not part of the commit.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14). Left MANUAL on purpose.
- No OCR binary was available. Hero text was judged by viewing each file at full size.
- The KDP Non-US article and the GST barter example do not appear in `document.body.innerText` until the hidden panel is read. Both were read from `textContent` of the HTTP 200 document. They are not dead links.
- IRS Table 1 is still the May 2023 revision. No newer table was linked from the IRS treaty-tables page reviewed February 23, 2026. Form W-8BEN and its instructions are still Rev. October 2021. The foreign-tax-credit page is still headed as the 2025 tax year on December 10, 2026. Those are the published versions, not stale citations.
