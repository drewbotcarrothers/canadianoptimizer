# Independent source check, 2026-12-02 part B

Checker: cloud checker 2026-12-02 b (fresh, not the drafter). Sources re-read 2026-12-02 (America/Toronto) with headless Chrome via Playwright. Page text and `.url` files (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Arithmetic is in `recheck.py`, which does not reuse the drafter's `model.py`.

`batch20261202BPosts` is imported in `src/data/posts.ts` and spread into `allPosts`, the same way the earlier day files are. That import is part of this commit.

No dead links. Every source URL returned HTTP 200.

## lifelong-learning-plan-llp-canada — PASS

Checklist: **17/20 PASS**, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse is not run; the post adds no scripts), item 20 N/A (family `core`). No WARN. No FAIL. Script verdict: `PASS (manual items open)`. Words before Sources: **5,004** (checklist). Above the 2,200–3,000 aim; see padding below. Item 18 is a 2,000-word minimum and passed.

Figures: **87 sourced, 17 derived, 16 example** (120 rows). All 120 `verify.status` = `match`, `checkedOn` 2026-12-02, `asOf` 2026-12-02. `node scripts/content/figures.mjs check lifelong-learning-plan-llp-canada --date 2026-12-02` passed (`figures-llp.log`).

Distinct sources: **15** URLs in the Sources list, all read today. **10** of those carry a sourced figure. The hub, the RC96 form page, the loan-start page, section 118.62, and section 248 are cited in prose and do not each own a separate logged number beyond the rates and the 15% sentence.

### Mismatches fixed

1. **Student-loan interest credit, 15% with no year.** Canada.ca's tax-information page (page details 2025-12-16) still says "You receive a 15% tax credit" and does not name a tax year. Income Tax Act s. 118.62, current to 2026-11-12, computes the federal credit as the appropriate percentage for the year times the interest. Section 248 defines appropriate percentage as the lowest percentage in subsection 117(2) for the year. The CRA 2026 rate table (the return filed in 2027) taxes the first bracket, $0 to $58,523, at **14%**. The 2025 table is **14.5%**, and that page says the federal rate decreased from 15% to 14% on July 1, 2025. The post now attributes the 15% sentence to the student-aid page and states the 14% and 14.5% rates from those tables. Line 31900 was also read: it tells you to enter the interest, and it does not print a percentage, so it was not added as a source.

2. **"The withdrawal is not a taxable event."** The TFSA withdrawal page does not say that for a resident. It says the amount comes back as room on January 1 of the next year, that a non-resident may withdraw tax-free, and that an over-contribution is taxed at 1% a month. The comparison was narrowed to those sentences.

3. **Common-law 12 months and 90 days.** The sentences are about the definitions page, but the figure rows pointed at the participation page, which does not print those numbers. `sourceUrl` now points at the definitions page, which is already in the Sources list. That page says 12 continuous months, and a separation of less than 90 days does not restart them.

4. **"2025 edition" of Form RC96.** The form page does not use those words. It links `rc96-25e.pdf` and `rc96-fill-25e.pdf` (page details 2025-09-11). The sentence now names those files. The PDF bytes were not downloaded.

The Act headers for sections 146.02, 118.62, and the same consolidation say current to **2026-11-12**. The post's "November 12, 2026" matches that date. Not changed.

Derived LLP rows were recomputed: $10,000 / 10 = $1,000; $10,000 − $2,800 = $7,200; $7,200 / 9 = $800; $10,000 − $1,000 = $9,000. The CRA's own early-repayment example ($1,000 − $600 = $400) is on the repayment page and stays sourced.

### Hero

PASS. `public/images/blog/lifelong-learning-plan-llp-canada.png` is 1024×1024, 170,935 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: an empty university carrel, a closed blank notebook, a backpack, winter light through the window. No text, logos, screens, banknotes, coins, or people. Topic link is studying. Tesseract is not installed, so there was no OCR pass.

### Open

- Length is about 5,000 words, well over the 2,200–3,000 aim. The extra length is the repayment, cancellation, age-71, death, and non-resident material that is on the CRA pages. It was not cut in this pass. Not a checklist failure.
- Item 14 Lighthouse was not run.
- 6a is recorded in the brief. The checklist omits 6a unless the post is a money page. Item 6 is N/A.

## gst-hst-registration-small-supplier-canada — PASS

Checklist: **17/20 PASS**, item 6 N/A, item 14 MANUAL, item 20 N/A. No WARN. No FAIL. Script verdict: `PASS (manual items open)`. Words before Sources: **4,536**. Same padding note as above. Item 18 passed.

Figures: **145 sourced, 17 derived, 25 example** (187 rows). All 187 match, checked and as-of 2026-12-02. Figures check passed (`figures-gst.log`).

Distinct sources: **9** URLs in the Sources list, all read today. **8** of those carry a sourced figure. The voluntary-registration page is cited in prose (30 days, one-year minimum, security deposit in general) and the dollar security figures are on the registration page's non-resident section.

### Mismatches fixed

1. **"Register within 29 days" is not only the single-quarter example.** On the registration page today, Example 2 (one quarter over $30,000), Example 3, and Example 4 (the four-quarter paths) each say "You will have to register within 29 days of your effective date of registration." The table itself does not say 29 days. What differs is the effective date: the day of the supply that crossed, versus no later than the first supply after you stop being a small supplier at the end of the following month. The post had attributed 29 days only to the single-quarter example. It now says Examples 3 and 4 use the same 29-day sentence, counted from that later effective date.

2. **Four-quarter illustration, recomputed.** Quarters $4,200, $6,800, $7,400, $8,900, $5,600, $9,100. Calendar 2026 is $28,700, still not over $30,000. The four quarters ending March 2027 are $31,000, and no single quarter is over $30,000. Small-supplier status runs through April 2027. A supply on May 4, 2027 is the effective date in the illustration. Twenty-nine days after May 4, 2027 is **June 2, 2027**, which is the registration deadline in the style of Examples 3 and 4, not the day charging starts. The separate single-quarter illustration ($18,000 + $13,500 = $31,500 on May 27) is still June 25, 2027, which is 29 days after May 27, 2027. Those two dates are not interchangeable.

3. **Exempt-only registration.** The sentence said the charge-and-collect page's opening says you generally cannot register if you make only exempt supplies. That sentence is the registration page's opening (and the voluntary page repeats it). The charge-and-collect page does not. The sentence now cites the registration page. Basic groceries at 0% stay on the charge-and-collect page, which does say that.

Quebec: the post does not state a QST rate. The charge-and-collect rate-history table, for supplies on or after April 1, 2025, shows Quebec at 5%, which is the GST column. A separate current GST/PST table on that same page prints **9.975%** beside Quebec. The post says it does not restate the QST rate, and it does not. Manitoba's 7% is the page's Winnipeg pickup example (and that page's PST column), and the post tells the reader not to copy it into another province.

Service quick-method rates were read off the RC4058 service table, not a single column: both in a 5% place is 3.6% (column 1), both in a 13% place is 8.8% (column 2), both in a 14% place is 9.4% (column 3), both in a 15% place is 10.0% (column 4). Those match.

Charity $250,000 / $50,000, public-service-body $50,000, taxi and ride-sharing (effective date is the day taxable passenger transportation starts; delivery is not in that section), and the non-resident security figures ($100,000, $3,000, 50%, $1 million, $5,000) are on the same registration URL, inside sections that stay closed until opened. They were opened today. The first plain fetch of the page did not include them.

### Hero

PASS. `public/images/blog/gst-hst-registration-small-supplier-canada.png` is 1024×1024, 192,824 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: a residential garage used as a packing corner, plain cardboard boxes with blank tape, snow outside. No readable text, logos, screens, documents, banknotes, coins, or people. Topic link is a small shipping business. No OCR binary.

### Ebook CTA

Both posts link `/ebooks/tax-guide/` at $49 CAD. That book is in `src/data/ebooks.ts` at price 49, and `/ebooks/tax-guide` is in the production export. The self-employed subcategory map would pick `self-employed-guide`. The GST checklist line "end CTA: self-employed-guide" is that map (`ebookForPost`), not the button. Item 19 also checks that every `/ebooks/.../` href exists, and it passed. The tax-guide choice matches this batch's instruction.

### Open

- Length is about 4,500 words, over the 2,200–3,000 aim. Not cut. Not a checklist failure.
- Item 14 Lighthouse was not run.
- "A freelancer under $30,000 worldwide will almost always be under $1,500,000 in Canada" is the author's hedge. The two totals exclude different supplies, so it was left hedged rather than rewritten as a certainty.
- GST/HST Memorandum 2-2 and the digital-economy page are named and not restated. They were not fetched.

## Builds

- `npm ci` succeeded.
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`). `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-02 --out out --sisters content/sisters.json` exit 0 (`checklist.log`, `checklist-report.md`).
- `npm run build` exit 0 (`build.log`). Both posts are in the production export. `out/` and `.next/` are not committed.
