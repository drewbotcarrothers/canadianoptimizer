# Independent source check, 2026-12-04 part c

Checker: cloud checker 2026-12-04 c (fresh, not the drafter).
Branch: `check-2026-12-04-c`. Sources re-read 2026-12-04 (UTC timestamps in `pages/*.url`).
Canada.ca pages: headless Chrome via Playwright (`fetch.py`). Justice Laws: curl, HTTP 200, HTML stripped to text. No source returned an empty body. No dead links.

| Post | Verdict | Sourced match | Derived match | Example match | Distinct sources | Checklist |
|---|---|---|---|---|---|---|
| foreign-property-t1135-canada | **PASS** | 108/108 | 3/3 | 12/12 | 8 live | 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL |
| interest-income-tax-canada | **PASS** | 56/56 | 28/28 | 8/8 | 9 live | 17 PASS, 2 N/A, 1 MANUAL, 0 FAIL |

`node scripts/content/figures.mjs check <slug> --date 2026-12-04` passed for both. Output: `figures-t1135.txt`, `figures-interest.txt`. Every verified row has `asOf` 2026-12-04 and `verify.checkedOn` 2026-12-04. Sources lists, captions, and disclaimers already said reviewed December 4, 2026, and still do.

Derived arithmetic was recomputed in `recheck.py` (not the drafter's `model.py`).

## foreign-property-t1135-canada

**PASS.** 123 rows: 108 sourced, 3 derived, 12 example. All match.

Sources (8), all HTTP 200 today: Foreign Income Verification Statement; Questions and answers about Form T1135; Table of penalties; Form T1135 page; Income Tax Act s. 233.3 (current to 2026-11-12); Income Tax Act s. 162 (same consolidation); Voluntary Disclosures Program; Form RC4288. Figure rows cite six of those. The form page, the VDP page, and RC4288 are cited in prose. The number extractor skips bare years, so 2014, 2017, 2021, and 2023 are not rows. They were checked in the prose against the pages.

### Mismatches found and fixed

1. **$2,500, $1,000, and $24,000 were cited to section 162, which does not print those dollars for these penalties.** Subsection 162(7) is the greater of $100 and $25 times the number of days, not exceeding 100. It does not print "$2,500". The $2,500 elsewhere in section 162 is the subsection 162(7.01) large-volume tier. The $1,000 elsewhere in section 162 is subsection 162(7.2), a different penalty. Subsection 162(10) is `($500 × A × B) − C`. It does not print "$1,000" or "$24,000". The CRA table does: $25 a day, minimum $100, maximum $2,500; $500 a month up to 24 months, maximum $12,000, for knowing conduct or gross negligence; $1,000 a month up to 24 months, maximum $24,000, where a demand under subsection 233(1) was not complied with. Re-pointed rows `e9b79e2f90b8`, `4aed9141549c`, `ca21d5757cd2`, `cf6f610a162d`, and the FAQ "$500" row `a4aa93950a87` (that sentence says the table ties the figure) to the table of penalties.

2. **Section 233.3 exclusions are not the same list as the overview.** The overview's plain-language exclusions are a subset. Paragraphs (j) through (q) also exclude, among other things, an interest in a partnership that is a specified Canadian entity and certain authorized-foreign-bank rights. The sentence that said section 233.3 "writes the same exclusions" was narrowed.

3. **The schedule rule was attributed to the form page.** The questions page says a schedule attached to the form is not a substitute for the prescribed tables and must be in the identical format. The overview page says the same about the format. The form page does not. Wording now cites the questions page and the overview. "Glued" was changed to "attached".

4. **Partnership due date.** Subsection 233.3(3) says a partnership files on or before the day a return under section 229 of the Income Tax Regulations is due (or would be due). The post had called that "the partnership information-return date". It now uses the statute's section 229 wording.

### Drafter flags, confirmed

- The questions page excludes specified foreign property in an RRSP or a TFSA. It does not name an FHSA, RRIF, RESP, or RDSP. The post says that, and does not extend the exclusion. Takeaway and checklist repeat only RRSP and TFSA.
- Form page current downloads, read today: `t1135-fill-23e.pdf` and `t1135-23e.pdf`. The newest explicitly dated previous year is 2022. No 2024, 2025, or 2026 revision is listed. The post's "2023 fillable PDF" is the filename year, not a claim that the page prints the words "2023 edition". The PDF itself was not opened. The HTML page is what the post cites.
- Ordinary late filing: $25 a day, minimum $100, maximum $2,500, on the table, matching subsection 162(7)'s formula. The $500-a-month and $1,000-a-month penalties require knowing conduct or gross negligence. Subsection 162(10.1) is 5 percent of the greatest total cost amount after the failure has run past 24 months, minus penalties already levied. Subsection 163(2.4) for returns other than T1142 is the greater of $24,000 and 5 percent. Due diligence under section 233.5 is marked as not applying to Form T1135. All of that is on the table read today.
- Derived, recomputed here: `max(100, 25 × 10) = 250`; `500 × 24 × 1 = 12,000`; `500 × 24 × 2 = 24,000`. Those two products are the table maximums before subtracting penalties already levied. The post says that.

### Length

4,652 words before Sources. The core floor is 2,000 and item 18 passes. The writing guide's usual range is about 2,000–3,000. This page is long. The extra length is the partnership, real-property, country-code, and penalty rules, each tied to a page, not a repeated section. It was not cut. Flagged here so the batch can still shorten it. It is not an unresolved source mismatch.

### Checklist (17/20 PASS)

Non-PASS: item 6 N/A (not a money page); item 20 N/A (family core, not programmatic); item 14 MANUAL (Lighthouse is not run; the post adds no scripts). No WARN. No FAIL. Agent 2a and 4a recorded in the brief. 6a is not scored for a non-money page.

### Hero

**PASS.** `public/images/blog/foreign-property-t1135-canada.png` is JPEG data under the `.png` name, which is the format in BLOG-IMAGE-GUIDE.md section 7. 1024×1024, 165,490 bytes, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: blank navy passport holder, brass key, unlabelled desktop globe, snowy Canadian street. No text, logos, documents, banknotes, coins, or people.

## interest-income-tax-canada

**PASS.** 92 rows: 56 sourced, 28 derived, 8 example. All match.

Sources (9), all HTTP 200 today: line 12100; line 22100; current-year 2026 brackets; T5 guide; Income Tax Act s. 12 (current to 2026-11-12); What is a TFSA; RRSP; FHSA; Reporting FHSA activities. Figure rows cite five of those (the bracket page, line 12100, the T5 guide, and section 12). Line 22100, the TFSA page, the RRSP page, and the two FHSA pages state rules without an extractor-caught number. Those claims were checked in the prose.

### Mismatches found and fixed

1. **The 2027 bracket "placeholder" is an HTML comment, not published text.** The rendered page (innerText, 2026-12-04) prints the 2026 federal brackets and stops. The HTML source contains a commented-out alert: "2027 tax rates / The current year tax rates will be available on January [XX], 2027." A reader does not see it. The post described that comment as a note the page prints. Both sentences now say the published page prints the 2026 brackets and does not publish 2027 federal brackets, and that this page does not estimate them. No 2027 bracket numbers were added.

2. **Compound GIC wording.** Line 12100 says interest on a compound GIC "is earned monthly and automatically reinvested." The draft had dropped "monthly" and "automatically". Restored, still attributed to that page. The July 1, 2024 / June 30, 2025 / July 2025 to June 2026 example is still the page's own example, and the page's examples are still written for the 2025 return (page details date on the fetch: 2026-01-20).

3. **TFSA and RRSP sentences were tighter than the qualifiers on the pages.** The TFSA page says income is generally tax-free, even on withdrawal. The RRSP page says income is usually exempt while the funds remain in the plan. "That interest does not go on line 12100" and "The interest is not annual income on line 12100" were narrowed to the ordinary case and to the period the funds remain in the plan.

4. **FHSA reporting list was shorter than the page.** The reporting page tells you to report taxable withdrawals (line 12905), a beneficiary distribution (line 12906), an amount deemed received when the account ceases, and the fair market value of property used as security for a loan (line 12906), plus tax deducted at line 43700. The post named the first three and not the security amount. The security amount is now in the sentence. The page still does not say to enter FHSA interest on line 12100, and the post still does not claim a stronger exemption than that. It does not say "do not enter FHSA interest" as a rule the page prints. It says the page does not tell you to report that interest on line 12100.

### Drafter flags, confirmed

- 2026 federal brackets on the current-year page, read today: 14% to $58,523; 20.5% from $58,523.01 to $117,045; 26% to $181,440; 29% to $258,482; 33% above $258,482.01. Provincial tax is residence on December 31, 2026. The post calculates federal tax only and says so.
- Independent federal-only yields on an illustration 4% rate: `4 × (1 − 0.14) = 3.44`; `× (1 − 0.205) = 3.18`; `× (1 − 0.26) = 2.96`; `× (1 − 0.29) = 2.84`; `× (1 − 0.33) = 2.68`. Tax on $100 is $14, $20.50, $26, $29, $33, so the kept amounts are $86, $79.50, $74, $71, $67. All 28 derived rows match. They are inside the example block and the caption says federal tax only, not a bank rate.
- Illustration compound accrual: `$10,000 × 4% = $400`, balance `$10,400`, next year `$416`. Labelled as an illustration using the line 12100 dates. Not a posted GIC rate.
- T5 guide, "When do you not have to prepare a T5 slip": no slip when the total paid to one recipient for the year is less than $50. Line 12100 says you may not receive a T5 for amounts under $50 and you must still report the income. The post keeps those as two different duties.
- Contracts acquired after 1989: the T5 guide says report accrued interest every year, based on the issue date. Section 12(4) includes interest accrued to the anniversary day to the extent it was not already included. Subsection 12(11) defines the anniversary day as one year after the day before issue, each later one-year interval, and the disposition day. The definition of investment contract excludes a TFSA and an FHSA. A July 1 issue has June 30 as the day before issue, so the first anniversary is June 30 of the next year. That is this page's reading of the definition, and it is the same cut as the line 12100 example.
- Line 22100: carrying charges as listed; no deduction for interest borrowed to contribute to an RRSP, TFSA, FHSA, RESP, RDSP, or the other plans that page names; no safety-deposit box; brokerage fees stay in the capital gain. Refund interest the CRA paid is income on line 12100. Not overstated.
- Joint accounts: generally your share based on what you contributed. The post does not say a joint GIC is always split in half. IT-511R and IT-510 are named as the archived bulletins the CRA links. Their text was not copied, and was not re-fetched.

### Length

3,068 words before Sources. At the top of the 2,000–3,000 guide range. Not flagged as padding.

### Checklist (17/20 PASS)

Same non-PASS items as the other post: 6 N/A, 20 N/A, 14 MANUAL. No WARN. No FAIL. Agent 2a and 4a recorded. Ebook CTA is `/ebooks/tax-guide/`, which is a live book.

### Hero

**PASS.** `public/images/blog/interest-income-tax-canada.png` is JPEG data under the `.png` name, as section 7 of the image guide requires. 1024×1024, 212,256 bytes, same IPTC `trainedAlgorithmicMedia` mark. Full-size view and two crops: three glass jars of coins on a kitchen counter, snow outside. Coins read as gold pieces with a loon and as two-tone pieces (silver ring, gold centre). No readable lettering, no copper, no banknotes, no logos. The 11-sided edge is soft at jar scale. Tesseract was not installed, so this is a visual check, not an OCR pass.

## Could not verify

- Item 14 Lighthouse. Not run. Neither post adds a script or an embed.
- The T1135 PDF bytes. The form HTML page was read. The PDF was not downloaded.
- Archived bulletins IT-511R, IT-510, and IT-396R. The post points at them and does not restate them.
- Revenu Québec rates. Both disclaimers say this page did not open a Quebec return. The federal rates page says to refer to Revenu Québec for Quebec.
- VDP eligibility conditions. The program page is live (it notes changes effective October 1, 2025). The post does not restate the conditions.
- OCR on the heroes.

## Commands

- `npm ci` (log `npm-ci.log`, exit 0)
- `npm run build:preview` (log `build-preview.log`, exit 0)
- `node scripts/content/sisters.mjs` (log `sisters.log`, exit 0; `content/sisters.json` is gitignored)
- `npm run content:check -- --date 2026-12-04 --out out --sisters content/sisters.json --report qa/figs/2026-12-04/checker-c/checklist-report.md` (exit 0)
- `npm run build` (log `build.log`, exit 0)
