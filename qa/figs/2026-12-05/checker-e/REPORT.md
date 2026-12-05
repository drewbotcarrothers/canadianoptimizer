# Independent source check, 2026-12-05 part e

Checker: cloud checker 2026-12-05 e (fresh, not the drafter). Sources re-read 2026-12-05. Branch `check-2026-12-05-e`. No pull request.

Both posts: **PASS**. No unresolved mismatch, no dead source left in the Sources list, no unsourced number, no checklist FAIL. Item 14 is MANUAL on both (Lighthouse is not run here). Items 6 and 20 are N/A (core family, not a money page, not a programmatic pilot).

## reverse-mortgage-canada — PASS

Figures: 53 rows, all `verify.status` match on 2026-12-05. 30 sourced, 12 derived, 11 example. 5 distinct sources (FCAC reverse mortgages, FCAC HELOC, Ontario Municipal Act, B.C. deferment program, B.C. eligibility).

Derived balances were recomputed in `recheck.py` with `Decimal` half-up, not the drafter's `model.py`. `100000 * (1.07 ** year)` matches every published cell, including $140,255.17 at year 5 and $196,715.14 at year 10. No example cell changed.

Checklist: 17/20 PASS. Item 6 N/A. Item 14 MANUAL (Lighthouse; the post adds no script). Item 20 N/A. 2a PASS. 4a PASS. 6a recorded as not a money page. Words before Sources: 4,098. Opening answer: 71 words. Hub link is in the first 150 words. Byline Andrew. Disclaimer labels the 7% table as an example and says reviewed December 5, 2026. Ebook button is `/ebooks/retirement-guide/` (HTTP 200; $29 in the catalog).

Hero: PASS. `public/images/blog/reverse-mortgage-canada.png` is 1024×1024 JPEG data, 305 KB, XMP `trainedAlgorithmicMedia` present. Full-size view is a Canadian house exterior, late-autumn light, no people, no text, no coins, no banknotes, no logos.

### What was wrong, and the fix

- The draft said the B.C. property-tax deferment addresses checked that day did not return the program page, so no B.C. age, interest, or repayment terms were stated. That is not true of the live pages read today. `https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/defer-taxes` redirected to the program page (HTTP 200, last updated April 17, 2026). The eligibility page also returned HTTP 200 (last updated March 20, 2026). The post now states only what those two pages print: ministry payment of the current-year tax and a restrictive lien; simple interest for 2025 and earlier deferrals and compound interest for 2026 and later, from the due date or the application date, whichever is later; regular program age "55 or older during the current year," plus surviving spouse or a person with disabilities; equity floors of 25% (charges plus deferred tax no more than 75% of assessed value) and, for families with children, 15% (no more than 85%). Neither page prints an interest-rate percentage, so none is stated. Guessed slugs `interest-fees` and `repay` returned HTTP 404 and are not cited.
- "You do not make regular payments" was stronger than FCAC, which says you do not have to make them and that the lender usually allows payments. The opening answer now says regular payments are not required. Later sentences say you do not have to make them.
- The hook named only sale or death as the end of the loan. It now includes move-out and default, which is FCAC's list.
- Section 319 was paraphrased as "residential property" and "owners." It now follows the statute: property in the residential property class, persons assessed as owners, "for the purposes of relieving financial hardship." The consolidation line on the e-Laws page is still November 15, 2026 to the currency date November 27, 2026, last amendment 2026, c. 8, Sched. 6.
- The first answer grew to 77 words after those edits and failed item 2. It is now 71 words. The 55% sentence was not rewritten, so figure ids in that sentence did not move.

FCAC page date lines are still 2025-10-15. HomeEquity Bank and Equitable bank are still the only lender names, because those are the names on the FCAC page. No lender rate was added. OAS and GIS remain FCAC's sentence, not a CRA income-inclusion rule. The HELOC 5.85% and 6.85% pair stays labelled as FCAC's illustration (prime plus 1% if prime were 5.85%), not as today's prime.

## margin-investing-canada — PASS

Figures: 109 rows, all match on 2026-12-05. 68 sourced, 17 derived, 24 example. 6 distinct sources (IDPC rules PDF, Dealer Member Rules page, risk-of-borrowing page, CRA line 22100, Folio S3-F6-C1, CIPF).

The 17 derived rows were recomputed in `recheck.py`. 100 shares at $20 is $2,000; loan value at the 50% client rate is $1,000; at $12 the market value is $1,200 and the loan value is $600; the shortfall is $400. $10,000 at 8% is $800; after a 30% marginal rate the deductible path is $560. No cell changed. The 50% rate is section 5310. The prices, 8%, and 30% stay labelled examples.

Checklist: 17/20 PASS. Item 6 N/A. Item 14 MANUAL. Item 20 N/A. 2a PASS. 4a PASS. 6a recorded as not a money page. Words before Sources: 4,464 (the draft was 4,427; the added words are the section 3246/3247 and loan-value corrections below). Opening answer: 73 words. Hub link is in the first 150 words. Byline Andrew. No universal margin-call deadline. Ebook button is `/ebooks/tax-guide/` at $49. That URL returned HTTP 200, and the catalog price is $49. Item 19's detail line says `investing-guide` because that is the category default from `ebookForPost`; the button itself points at the tax guide, which is a live book, so the item passes.

Hero: PASS. `public/images/blog/margin-investing-canada.png` is 1024×1024, 139 KB, XMP `trainedAlgorithmicMedia` present. Closed laptop, mug, and plant by a window. No readable screen, no text, no coins, no banknotes, no logos, no people. It is a desk scene, which the image guide allows only in a small share of posts, and the subject is where an account is used rather than a margin call itself. It is not a reject under the hard rules.

### What was wrong, and the fix

- The purposes sentence was pinned on "Rule 5100." In the August 11, 2026 PDF, Rule 5100 is the rule, and the purpose wording is section 5110: maximum leverage extended to clients, and the base line market and credit risk for proprietary trading or client-account margin lending. The post now cites section 5110. Sources list adds 5110 and drops 5101, which was not the purpose section.
- "As section 5100 defines" a broad-based index was wrong. Subsection 5360(2) sets the 10.00% and 15.00% unhedged floors and the 2.00% and 3.00% tracking-error floors. The broad-based index term is defined in subsection 5130(10). The post now says that. The floating schedule is still not copied.
- The key-takeaway bullet attributed the margin agreement's contents to sections 3246 and 3247 together. Section 3246 is the duty to make sure the client knows the risks and benefits. Section 3247 is the signed agreement (maintain margin, pay interest on debit balances, right to sell). The bullet is split to match those sections. The loan-value bullet now says "applicable" margin rate and "positive" market value, and it limits "in good standing" to a net positive loan value, which is section 5113(4)(ii).
- `https://www.ciro.ca/media/16/download?inline` and the two CIRO HTML pages returned HTTP 403 (Cloudflare) to curl and to Playwright, including a headed Chrome session. They are not dead pages. WebFetch returned the Dealer Member Rules page and the risk-of-borrowing page on 2026-12-05. The rules PDF itself was downloaded from `https://www.ciro.ca/sites/default/files/2026-08/IDPC-Rules-081126-EN.pdf` (HTTP 200, `application/pdf`, 4,408,110 bytes, 478 pages, cover date August 11, 2026, author Canadian Investment Regulatory Organization). That is now the PDF link in the post and on the figure rows. The rate table in section 5310 matches the post: client 30% on the reduced-margin list and 25% for dealer inventory, 50% for other positions of $2.00 or more, 60% from $1.75 to $1.99, 80% from $1.50 to $1.74, 100% below $1.50. Short positions use the same bands through $1.50, then 100% from $0.25 to $1.49 and $0.25 per share below $0.25. Section 5312 is 50%. Section 5313 is 25%. Section 5315 long positions are 100% at every price. No day-count for a margin call appears in sections 3247, 3818, 5111, or 5113.
- CRA line 22100 (page date line 2026-01-20) matches the post: most interest paid on money borrowed to try to earn investment income such as interest and dividends; no claim when the only earnings the investment can produce are capital gains; no claim for money borrowed to contribute to an RRSP, TFSA, FHSA, or the other plans the page lists; commissions go to the capital gain or loss (Guide T4037). Folio S3-F6-C1 (page date line 2024-08-08) matches the purpose test, the Ludco "reasonable expectation of income" quotation, income as an amount that would come into income and not just net income, Bronfman tracing with the onus on the taxpayer, Singleton on direct use and not collapsing a sequence, current use, paid-or-payable under a legal obligation, and the lesser of the actual amount and a reasonable amount (Shell: an arm's-length market rate is generally reasonable). The post does not invent a ceiling percentage.
- CIPF limits match the About Coverage page: generally $1 million for general accounts combined (cash, margin, TFSA, FHSA), $1 million for registered retirement accounts, $1 million for RESPs where you are the subscriber, claims within 180 days, and the 5% shareholder exclusion. The page's $50 purchase and $30 insolvency-date value are the page's own example. Those two rows were reclassified from sourced to example. A price drop is outside the coverage. Crypto assets are excluded. The Coverage Policy governs if the summary differs.

### Length

4,464 words before Sources is long for a core post. The minimum is 2,000, and there is no maximum in the checklist. The length is the section-by-section CIRO walk and the folio tracing discussion. It is not invented experience or a second worked example. It was flagged rather than cut, because deleting it would drop sourced claims. Not a checklist fail.

## Dead links

None remain in either Sources list.

Recorded and not cited: CIRO `/media/16/download?inline` HTTP 403 to curl and Playwright; CIRO HTML HTTP 403 to the same tools; B.C. guessed paths `.../interest-fees` and `.../repay` HTTP 404. The live replacements used above are in the Sources lists.

## What was not verified

- Item 14 Lighthouse. Not run. Neither post adds a script or an embed beyond the template.
- The B.C. interest-rate percentage. It is not on the program page or the eligibility page. This check did not find the interest-and-fees URL (the guessed slug 404'd), so no rate is stated.
- A browser session that can pass Cloudflare on `www.ciro.ca` HTML and on `/media/16`. The PDF bytes and the WebFetch HTML are the copies this check actually read.

## Builds

`npm ci` succeeded. `npm run build:preview` succeeded. `node scripts/content/sisters.mjs` succeeded (1,972 URLs written to `content/sisters.json`, which is gitignored). `npm run content:check -- --date 2026-12-05` exit 0. `npm run build` exit 0. Logs are in this folder. `out/` and `.next/` were not committed.
