# Independent source check — 2026-12-05 part A

Checker: cloud checker 2026-12-05 a (fresh, not the drafter).
Branch: `check-2026-12-05-a` (from `draft-2026-12-05-a`).
Fetch time: December 5, 2026, America/Toronto. Canada.ca, Justice Laws, and CMHC were opened in headless Chrome (Playwright). The consolidated Income Tax Act XML was also fetched (HTTP 200, 14,083,018 bytes). The full XML is not in git; the header and the appropriate-percentage definition are in `pages/ita-appropriate-percentage.txt`. Page text and `.url` files (URL, final URL, HTTP status, fetch time) are in `pages/`.

## Verdicts

| Post | Verdict |
|---|---|
| selling-rental-property-tax-canada | **PASS** |
| secondary-suite-house-hacking-canada | **PASS** |

No unresolved figure mismatch, no dead URL in either Sources list, and no checklist item with status FAIL. Item 14 is MANUAL on both (Lighthouse was not run). Items 6 and 20 are N/A (family core).

## selling-rental-property-tax-canada

**PASS.**

Figures: sourced 20, derived 0, example 45. All 65 rows `verify.status` match, checkedOn 2026-12-05. `node scripts/content/figures.mjs check selling-rental-property-tax-canada --date 2026-12-05` PASS (log: `figures-sale.log`).

Distinct sources in the Sources list: 8 (T4036, Income Tax Act ss. 38, 40, 54, and 20(16), line 12700, Schedule 3, capital-gains reserve). Figure rows cite 6 of those URLs. Section 54 and the line 12700 definitions are cited for wording ("one half", sale price, outlays) that the extractor does not treat as digits.

Illustration, recomputed in `recheck.py` (not the drafter's `model.py`): price $760,000 × 30/70 = $228,000 land and $532,000 building; outlays $40,000 × 30/70 = $12,000 and $28,000; gains $36,000 + $84,000 = $120,000; one half = $60,000; opening UCC $420,000 − $70,000 = $350,000; lesser of net building proceeds $504,000 and capital cost $420,000 is $420,000; class balance −$70,000 so recapture is $70,000; amount included $60,000 + $70,000 = $130,000. The table caption says "Example dollars, not a real disposition." The opening of that section calls the dollars an illustration, not a listing, an appraisal, or a CRA worksheet.

Schedule 3 line numbers are the 2025 numbers on the page reviewed (modified February 5, 2026): line 5, line 13599, line 13800, line 9 for personal-use property, line 6 for a mortgage. The post says so. A 2026 Schedule 3 was not the page opened. T4036 page-details stamp is March 27, 2026. Inclusion rate on the line 12700 definitions: generally 1/2 for 2025; the page does not print a different 2026 fraction. Section 38 of the consolidated Act says one half. Banner on that page: Act current to 2026-11-12 and last amended on 2026-06-18.

### Mismatches fixed

1. **Proceeds wording was attributed to section 54.** Section 54 says proceeds include the sale price and compensation for property destroyed, taken under statutory authority, or unlawfully taken. The sentence "usually the amount you received or will receive, which in most cases is the sale price" is the line 12700 definition, fetched today. The paragraph now splits those two sources.
2. **"Section 38, last amended on June 18, 2026."** The June 18, 2026 date is the Act banner on the section 38 page, not the amendment history printed under the section (that history runs through 2016, c. 12). The sentence now says the page banners the Act as current to November 12, 2026 and last amended on June 18, 2026. The one-half fraction in that text is unchanged.
3. **Line 12700 modified date.** `dcterms.modified` on the fetch is 2026-02-04. The page-details stamp in the same text is 2026-02-05. The Sources line now states both. It is not treated as a wrong rate.

### Length

Checklist words before Sources: **5,562** (item 18 PASS; core minimum is 2,000). That is well above the 2,200–3,000 aim the drafter noted. The extra length is the reserve statute, the description of Calculation A and Calculation B (not a dollar run of those worksheets), and change-in-use. No padding of invented statistics. Not cut, because the sentences that were checked are sourced.

### Dead links

None in the Sources list. All eight returned HTTP 200 today.

### Hero

`public/images/blog/selling-rental-property-tax-canada.png`. Viewed at full size. Beige house, porch, keys on a wooden rail, daylight. No text, lettering, screens, documents, banknotes, coins, logos, or people. 1024×1024 JPEG-in-PNG, 212,573 bytes, IPTC `trainedAlgorithmicMedia` XMP present. **PASS.**

### Checklist

18 PASS, item 6 N/A, item 14 MANUAL (Lighthouse not run; the post adds no script), item 20 N/A. Agent 2a and 4a PASS in the report. Agent 6a is in the brief: PASS, not a money page, no offers. The script does not print a 6a row for this family. Overlap with `principal-residence-exemption-canada` 4.4%. Sisters: 1,972 URLs, script exit 0.

## secondary-suite-house-hacking-canada

**PASS.**

Figures: sourced 28, derived 3, example 24. 55 rows, all match on 2026-12-05. One extracted number shares a figure key with another, so the check reports 56 numbers and 55 rows with missing 0. `figures.mjs check` PASS (`figures-suite.log`).

Distinct sources in the Sources list: 8 (T4036, s. 122.92, s. 117(2), s. 248, CMHC rental income, CMHC Refinance, CRA 2026 rates, CRA 2025 rates). Figure rows cite 7. Section 248 is the definition of appropriate percentage and has no digit of its own. The HTML section page and the Act XML both say: appropriate percentage, for a taxation year, means the lowest percentage referred to in subsection 117(2) for the taxation year. XML header: `lims:current-date="2026-11-12"`, `lims:lastAmendedDate="2026-06-18"`.

Derived, recomputed in `recheck.py`:

- $7,000 = 50,000 × 14 / 100. Cap in s. 122.92 times the lowest rate in consolidated s. 117(2) ("Rates for taxation years after 2024"). The CRA 2026 rates page also prints 14 percent as the lowest federal rate (first bracket $0 to $58,523).
- $7,250 = 50,000 × 145 / 1,000, twice in the text (the product, and the sentence that labels it as this page's arithmetic). The CRA 2025 rates page prints 14.5 percent on $0 to $57,375, with the footnote: the federal tax rate decreased from 15% to 14% on July 1, 2025, making the tax rate 14.5% for 2025. Both rate pages' page-details stamp is 2026-06-25. $7,250 is not a credit maximum the CRA prints.

Illustration: 4,800 + 1,600 + 2,000 + 14,000 = 22,400; 40/160 = 25 percent; 5,600; plus 900 = 6,500; rent 14,400 − 6,500 = 7,900. Labelled "Illustration only." The guide's 25/75 sentence is the guide's own "for example," not a required ratio.

### Mismatches fixed

1. **$7,000 caveat.** The consolidated section 117 page does say application provisions are not included. That caveat was accurate and was not an overstatement of the Act text. It was incomplete once the rates pages loaded. Those pages had not loaded for the drafter (empty body). Today the 2025 page prints 14.5 percent and the 2026 page prints 14 percent. The post now cites both, keeps $7,000 as the 14 percent product, and adds $7,250 as this page's 2025 arithmetic, labelled as not a CRA-printed credit maximum. A 2025 completion follows the 14.5 percent page. A 2026 completion follows the 14 percent page. The consolidated subsection still says 14 percent for taxation years after 2024; the 14.5 percent figure is the CRA rates page, not a number inside s. 117(2).
2. **Canada Secondary Suite Loan Program.** These URLs returned HTTP 404 today: `.../canada-secondary-suite-loan-program`, `.../consumers/.../canada-secondary-suite-loan-program`, and `.../secondary-suite-loan-program`. The CMHC search for that name (16 results) does not open a page with that title. The first result is the live CMHC Refinance page, "Offer Your Clients CMHC Refinance to Add a Secondary Suite" (HTTP 200). That page does not use the program name. It does not print a maximum loan amount, an interest rate, a lender list, or a province list. It does say the borrower must own the home; at least one unit must be occupied by the borrower or a person related by marriage, common-law partnership, or a legal parent-child relationship, rent-free; the suite must be self-contained and not rented for any period of less than 90 consecutive days; extra financing is only for construction (equity take-out is not permitted); approval is required before construction or at an early stage. It also prints a one-time mortgage-insurance premium schedule for an owner-occupied property with no more than 4 units. The post now says that. The premium percentages are not copied into the post, so they are not figure rows. They are on the linked page.
3. **CRA renovation-credit topic pages.** Both `line-45355-multigenerational-home-renovation-tax-credit` and `multigenerational-home-renovation-tax-credit` returned HTTP 404 ("Page not found") today. They are not in the Sources list. The post does not state a form line. Confirmed.

The guide's 25 percent / 75 percent chart note is an example on T4036. The post calls it the guide's illustration, not a required ratio.

### Dead links

None in the Sources list. All eight returned HTTP 200. The 404s above are pages the post says did not open, and they still do not.

### Hero

`public/images/blog/secondary-suite-house-hacking-canada.png`. Viewed at full size. Brick side entrance, grey door, coir mat, concrete landing, daylight. No text, numbers on the door, lettering, screens, documents, banknotes, coins, logos, or people. 1024×1024 JPEG-in-PNG, 285,607 bytes, IPTC `trainedAlgorithmicMedia` XMP present. **PASS.**

### Checklist

18 PASS, item 6 N/A, item 14 MANUAL, item 20 N/A. Words before Sources: **3,674** (minimum 2,000). Agent 2a and 4a PASS. Agent 6a in the brief: PASS, not a money page. Overlap with the sale post 2.0%. Item 19 PASS. The in-post button points at `/ebooks/tax-guide/`, which is a live book (Stripe link in `src/data/ebooks.ts`). The script's item 19 detail says the category has no automatic end CTA.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14), on both posts. No new scripts or embeds.
- The CMHC Refinance premium percentages were read on the page and are not repeated as figures in the post.
- A 2026 Schedule 3 with different line numbers was not found; the post does not invent one.
- Calculation A and Calculation B are described from T4036 and are not run on dollar assumptions.
- Provincial tax is not computed on either post.

## Commands

- `npm ci` exit 0 (`npm-ci.log`).
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`).
- `npm run content:check -- --date 2026-12-05 --out out --sisters content/sisters.json` (`checklist-report.md`, `checklist.log`).
- `npm run build` exit 0 (`build.log`).
- After that build, the line 12700 Sources line was clarified to record both the February 4 metadata date and the February 5 page-details stamp. That sentence is under Sources, so it is outside figure extraction. Figures check was already PASS on the body.

`out/` and `.next/` are not part of the commit.
