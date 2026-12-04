# Independent source check — 2026-12-04 part a

Checker: cloud checker 2026-12-04 a (fresh, not the drafter).
Branch: `check-2026-12-04-a` (from `draft-2026-12-04-a`).
Pages re-read today with headless Chrome (Playwright). Visible text and a `.url` file (requested URL, final URL, HTTP status, UTC fetch time) are under `pages/`. Arithmetic is in `recheck.py` (not the drafter's `model.py`).

No source URL in either Sources list was dead. Every listed page returned HTTP 200.

## rrsp-overcontribution-penalty-canada — PASS

Figures: 69 sourced, 5 derived, 21 example. All 95 rows `verify.status: match` on 2026-12-04. `figures.mjs check --date 2026-12-04` PASS (97 numbers, 0 missing).

Distinct sources: 9 pages in the Sources list, all HTTP 200. Figure rows use 6 of them (excess contributions, unused contributions, withdrawing unused contributions, T1-OVP-S, income-tax objection, and the VDP changes page for the October 1, 2025 cross-link). T1-OVP, T3012A, T746 and RC2503 are cited for what the form is, and those pages were fetched; they do not add a separate published rate.

Checklist: 17 PASS, 2 N/A (item 6 money page, item 20 pilot), 1 MANUAL (item 14 Lighthouse). No FAIL, no WARN. Script verdict: PASS (manual items open). Items 2a and 4a PASS. 6a recorded in the brief as N/A (not a money page); the script does not emit 6a for a non-money family.

Hero: PASS. `public/images/blog/rrsp-overcontribution-penalty-canada.png` is 1024×1024, 181 KB, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view is a kitchen-table jar of coins plus one two-tone toonie. No banknotes, documents, screens, logos, or people. Coins read as Canadian (gold loonie-like pieces, silver pieces, a two-tone toonie), not copper pennies. Rim ridges are visible. At full size they are not readable words. Zoomed faces were consistent with the real "CANADA" / "DOLLARS" inscription on Canadian coins, not a sign or a fake label. Two regenerations still put coin faces in the frame, so the original file was kept.

### Mismatches fixed

- The 1% row whose sentence says the withdrawing-unused-contributions page states the tax was sourced to the excess page. The withdraw page does say "a 1% per-month tax." `sourceUrl` now points there.
- The objection deadline was written as "90 days from the date of the notice," and the ordinary individual deadline as "one year after the filing deadline." The objection page says RRSP or TFSA contribution objections are "90 days from the date of your notice of assessment," and other individual objections are the later of "one year after the tax filing deadline for the return" and "90 days from the date of your notice of assessment or determination." Both sentences were narrowed to that wording. The FAQ sentence now links the objection page, which is the row's source.

### Confirmed, not changed

- Excess page (modified 2026-11-17) names the 2026 return: "T1-OVP, 2026 Individual Tax Return..." and "T1-OVP-S, 2026 Simplified...". The $2,000 allowance is only if you were 18 or older at any time in 2026. The tax is 1% per month on unused contributions that exceed the deduction limit by more than $2,000. Filing is 90 days after the end of the year. T1-OVP-S covers excess contributions made from January 1, 1991 to December 31, 2026. Mandatory group RRSP or PRPP contributions in 2024 or 2025 use T1-OVP. Late-filing penalty is 5% of the balance owing plus 1% per month to a maximum of 12 months, and "may be higher" if a T1-OVP penalty was charged in any of the three previous years. The page does not print the higher percentages. Interest is compounded daily starting on the 91st day of the following year. The interest rate is not on that page. The post states both of those limits and does not invent a rate or the repeat percentages.
- T1-OVP and T1-OVP-S form pages are titled 2025 and the current downloads are `t1-ovp-fill-25e.pdf` and `t1-ovp-s-fill-25e.pdf` (and the matching standard-print 25e files). No 2026 PDF is listed. The post says that, and says the excess page is the page that names the 2026 return.
- T1-OVP-S form page: overcontribution after February 27, 1995, and no mandatory group RRSP contributions.
- Undated receipts: first 60 days in January, the rest of the year in March, withdrawals in December.
- Withdraw page: T4RSP box 22 (no T3012A) and box 20 (T3012A approved), both line 12900; RRIF or PRPP on line 11500 if 65 or older on December 31, 2026, otherwise line 13000, with the spouse's-death exception on the RRIF line. Schedule 7 window on the unused page is March 3, 2026 to March 1, 2027.
- Independent recompute: December 31, 2026 plus 90 days is March 31, 2027 (2027 is not a leap year; January 31 + February 28 + March 31 = 90). Jonah's labelled illustration: 23,000 − 15,000 − 2,000 = 6,000; 1% is $60; March through December is 10 months and $600.

## voluntary-disclosures-program-canada — PASS

Figures: 35 sourced, 0 derived, 0 example. All 35 rows match on 2026-12-04. `figures.mjs check` PASS (36 numbers, 0 missing).

Distinct sources: 12 pages in the Sources list, all HTTP 200. Figure rows use 7 of them (VDP home, changes, review, how to apply, income-tax objection, taxpayer relief, who can apply). The about, eligibility, RC199, IC00-1 landing, and change-my-return pages were fetched and used for prose that does not add an extracted number.

Checklist: 17 PASS, 2 N/A (items 6 and 20), 1 MANUAL (item 14). No FAIL, no WARN. Script verdict: PASS (manual items open). 2a and 4a PASS. 6a recorded as N/A.

Hero: PASS. `public/images/blog/voluntary-disclosures-program-canada.png` is 1024×1024, 263 KB, JPEG data, `trainedAlgorithmicMedia` present. Blank kraft envelope and winter boots on a snowy brick step. No text, logos, screens, documents with writing, people, or money. The scene is a mailed disclosure in a Canadian winter setting.

### Mismatches fixed

- The eligibility page does not say you can call an individual or business line, and it does not print a phone number. The sentence that said it did was removed. The page's pre-disclosure route is the online callback form. (IC00-1R7 paragraph 46 does print general enquiry lines; see "Not added" below. The post does not quote them.)
- The lead said a qualifying application "removes penalties." Partial relief on the review page is "up to 100%" of penalties, not a promise that every penalty is removed. The lead now states the two tiers in the page's "normally" wording, and that you still pay the tax and any interest that is not cancelled.
- "The eligibility page says so in those words" (about needing all five) was stronger than the page. The page says you must meet all five conditions. The sentence now says that.
- The objection column said "90 days from the notice" and "one year after the filing deadline." Narrowed to the objection page's wording, same correction as the RRSP post. The info-gain line now says "notice of assessment."
- After the lead was rewritten, the new 100% / 75% / 25% rows were attached to the about page because that is the first link in the paragraph. The about page does not print those percentages. They are re-pointed to the review page, which states general relief as 75% of the applicable interest and 100% of the applicable penalties, and partial relief as 25% of the applicable interest and up to 100% of the applicable penalties. The October 1, 2025 date in that sentence stays on the changes page. The phrases are linked to the review page.

### Confirmed against IC00-1R7

The PDF (`ic00-1r7-25e.pdf`) did not return a body: curl got an HTTP/2 reset, and a Playwright request timed out at 90 seconds. The HTML edition was fetched today (HTTP 200): `pages/ic00html.txt`, from the link on the IC00-1 landing page (last update 2025-09-10).

That HTML matches the web pages the post uses:

- The circular applies to applications received on or after October 1, 2025. Earlier applications are IC00-1R6.
- Unprompted applications normally get general relief: 75% of the applicable interest and 100% of the applicable penalties.
- Prompted applications normally get partial relief: 25% of the applicable interest and up to 100% of the applicable penalties.
- A granted application gets protection from prosecution, and gross-negligence penalties do not apply.
- An education letter that only offers general guidance is unprompted. A letter that identifies a specific error, or that sets a deadline to correct one, is prompted.
- Paragraph 27's income-tax document window is the most recent six years, or ten years if the assets or income are outside Canada. It does not restate a four-year GST/HST window. The how-to-apply page and the changes page do: last ten years foreign, last six years Canadian, last four years GST/HST. The post cites those web pages for that split, which is what they say.

### Not added (not a mismatch)

- IC00-1R7 paragraph 46 prints pre-disclosure enquiry lines: 1-800-959-8281 for individuals and 1-800-959-5525 for businesses. The eligibility page does not. The post correctly says the eligibility page does not print a number, and it does not quote the circular's numbers.
- IC00-1R7 paragraph 41 says a Federal Court judicial review is within 30 days of the decision notice. The VDP review web page names Form 301 and "the appropriate filing fee" and does not print the fee or the 30 days. The post does not state either.
- Change-my-return page (page details 2026-12-03): online processing is "2 week" / "Within 2 weeks"; mail is "Within 20 weeks." The post states the online figure only.
- Wash transactions: 100% of penalties and interest where GST/HST Memorandum 16-3-1 would allow the reduction. The post calls that the CRA's wash-transaction policy and limits it to GST/HST. The income-tax circular does not restate the wash tier.
- Taxpayer relief: approximately 16 months average processing (relief page, 2026-09-25). Who-can-apply (2026-10-01): a 2023 request can cover a penalty for a year ending in 2013 or later, and interest that accrued in 2013 or later, because only the previous 10 calendar years are in scope. Assessed tax, and a penalty outside that window, do not qualify.

## Builds

- `npm ci` completed.
- `npm run build:preview` completed (455 static pages). Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` completed (1,969 sister URLs). `content/sisters.json` is gitignored and was not committed. Log: `sisters.log`.
- `npm run content:check -- --date 2026-12-04 --out out --sisters content/sisters.json` exit 0. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.
- `out/` and `.next/` were not committed.

## Could not verify

- The IC00-1R7 PDF binary. The HTML edition of the same circular was read instead. See `pages/ic00-1r7.url`.
- Lighthouse (checklist item 14), left MANUAL. Neither post adds a script.
