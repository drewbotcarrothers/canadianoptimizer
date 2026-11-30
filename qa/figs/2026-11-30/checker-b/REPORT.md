# Independent re-check, 2026-11-30 part B

Checker: cloud checker 2026-11-30 b (fresh, not the drafter). Branch `check-2026-11-30-b`. Every source below was opened on November 30, 2026 (America/Toronto) with Playwright. Page text and a `.url` sidecar (requested URL, final URL, HTTP status, fetch time) are in `pages/`. Arithmetic is in `recheck.py`, which does not import the drafter's `model.py`.

No source returned a dead link. No published dollar in either post was wrong on the page it is now cited to. Both posts are **PASS**. Item 14 stays MANUAL because Lighthouse was not run. Items 6 and 20 are N/A. No checklist item returned FAIL.

## rdsp-grants-bonds-canada — PASS

Figures: 249 rows. Sourced 193, all match. Derived 30, all match. Example 26, all match. Sources list: 11 distinct URLs, all HTTP 200 today. Figure rows cite 7 of those URLs; the other 4 are cited in the prose and were read.

Checklist: 17 PASS, item 14 MANUAL (Lighthouse not run; the post adds no scripts), items 6 and 20 N/A, agent 2a PASS, agent 4a PASS. Script verdict: PASS (manual items open). Words before Sources: 4,163. `figures.mjs check` PASS.

Hero: PASS. `public/images/blog/rdsp-grants-bonds-canada.png` is 1024×1024, 205,120 bytes, JPEG data under the `.png` name, and the file contains `trainedAlgorithmicMedia`. Full-size view: a man in a wheelchair with a child, Canadian loonies and one toonie on a side table, no banknotes, no pennies, no readable text, logos, or warped hands or faces. Topic link is the disability savings subject. Tesseract is not installed, so there was no OCR pass.

### What was wrong, and what changed

No sourced dollar was false. Four citation and classification fixes:

1. **Bond endpoints are the Act's endpoints, not a lookalike shape.** Canada Disability Savings Act section 7 pays $1,000 at or below the phase-out income, and between that amount and the first threshold it pays `$1,000 − [$1,000 × (A − B) / (C − B)]`, rounded to the nearest cent with a tie rounded up. The phase-out income points at the child-benefit phase-out amount. The first threshold points at the first federal bracket amount, each as adjusted for the year. The CRA indexation table read today puts the 2026 Canada child benefit phase-out start at **$38,237** and the 2026 amount above which the 20.5% bracket begins at **$58,523** (2027 column $60,044, 2025 column $57,375, so the $58,523 is the 2026 column). ESDC's how-much page prints the same two dollars as the 2026 bond bands: full bond at or below $38,237, a declining portion between them, none at or above $58,523. The midpoint `(38237 + 58523) / 2` is **$48,380** exactly, and the formula pays **$500** there with no rounding. The post now says that, and the indexation page is in the Sources list. The two new rows are sourced to that page.

2. **The $2,000 on the next $1,000 was sourced to the CRA page that still labels its income lines 2025.** That page does print "up to $2,000 a year" beside the 2025 line of $114,750. ESDC's 2026 page states $2 per $1 on the next $1,000 and does not print the product. The row is now **derived** (`2 × $1,000`). No 2026 income threshold is sourced to the 2025-labelled CRA page. The post still quotes the CRA's 2025 lines ($114,750, $37,487, $57,375) and labels them 2025. Those rows match the CRA page, including the footnote "The income thresholds shown are for 2025."

3. **"Turns 59" in the eligibility sentence was cited to the limits page.** The eligibility page itself says a person must be under 60 and that a plan can be opened until the end of the year they turn 59. That row now points at the eligibility page. The limits page remains the source for the contribution sentence, which is the sentence it states.

4. **The CRA's $10,000 shortened-life withdrawal was cited to ESDC's withdrawal page.** ESDC says up to $10,000 a year including grants, bonds, contributions and investment earnings. The CRA says up to $10,000 of taxable plan savings plus a prorated amount of contributions, without repaying the preceding 10 years, after an SDSP election. Those are different compositions. The CRA sentence, and the "10 years" in it, now cite the CRA grant page. The ESDC sentence stays on the ESDC page. The post already refused to collapse the two wordings.

The 10-year assistance holdback and the DTC-loss rules match today's pages. ESDC's withdrawal page states the $3-for-$1 rule, the age-60 exception, the lifetime payments by the end of the year the beneficiary turns 60, and the DTC-loss windows (49 or younger; between 50 and 59, including the example that the year the beneficiary turns 51 looks back 9 years; lost approval in or after the year they turned 50). ESDC and the CRA cessation page both say that since 2021 the plan may stay open and grants and bonds are not repaid solely because approval stopped. The rollover deadline is still quoted in both phrases: CRA, before the end of the fifth taxation year throughout which the beneficiary is no longer approved; ESDC, within 4 years after the year approval is lost. They were not merged.

### Dead links

None. All 11 listed sources returned HTTP 200 with a body.

## maternity-parental-benefits-standard-vs-extended — PASS

Figures: 277 rows. Sourced 160, all match. Derived 99, all match. Example 18, all match. Sources list: 8 distinct URLs, all HTTP 200 today. Figure rows cite 6 of them; the apply page and the Quebec overview are cited in the prose and were read.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A, agent 2a PASS, agent 4a PASS. Script verdict: PASS (manual items open). Words before Sources: 3,386. `figures.mjs check` PASS.

Hero: PASS. `public/images/blog/maternity-parental-benefits-standard-vs-extended.png` is 1024×1024, 148,661 bytes, JPEG data under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: two parents and a newborn in a kitchen, one rinsing an unlabelled bottle. No text, logos, coins, banknotes, or warped hands or faces. Topic link is parental leave. No OCR tool was installed.

### What was wrong, and what changed

The published figures were right. The 2026 maximum insurable earnings are **$68,900** on the CRA premium page's 2026 row. `68900 / 52 = 1325` exactly. `0.55 × 1325 = 728.75` and `0.33 × 1325 = 437.25`. Service Canada's benefit-amount page, dated on the page as 2026, states the weekly maximums claimants see as **$729** and **$437**. The overview table prints those same maximums and does not itself say "2026". The post no longer says the overview page is where the year is printed. The year stays on the benefit-amount page.

Week counts on the overview, read today: maternity up to 15 and not shareable; standard up to 40 shared and one parent not more than 35, at 55%; extended up to 69 shared and one parent not more than 61, at 33%. Windows: 52 weeks (12 months) and 78 weeks (18 months). One waiting week, served once on a combined claim and by only one parent when benefits are shared. First payment about 28 days after a complete eligible application. No switch once a parental week has been paid to either parent. Sharing: the apply page calls the remaining 5 standard weeks and 8 extended weeks use-it-or-lose-it for the other parent. Eligibility: 600 insured hours and a drop of more than 40%. Maternity window: as early as 12 weeks before, not more than 17 weeks after. Special circumstances: week 20, no extra weeks for a multiple birth, surrogacy, and the death rules below.

Break-even, recomputed here:

- Below the cap, `35 × 0.55 / 0.33 = 58.333…`, printed as 58.33. At $800, `15400 / 264` is the same 58.33. At $1,000, `19250 / 330` is the same 58.33.
- At the published maximums, `35 × 729 / 437 = 58.3867…`, which rounds to 58.39.
- Taking all 61 extended weeks pays more in total than taking all 35 standard weeks: by $704 at the $800 example (`16104 − 15400`), by $880 at $1,000 (`20130 − 19250`), and by $1,142 at the ceiling (`26657 − 25515`). The same 35 weeks on extended pays less in every row.
- "Before roughly 58 weeks, standard pays more in total" sits below both 58.33 and 58.39. The post does not say extended pays less in total at every salary if all 61 weeks are taken.

Wording narrowed to the pages:

1. Removed the sentence that unused standard weeks at 52 weeks do not convert into extended weeks. The pages do not say that. The post now says they do not describe a conversion, each option stays in its own window, and the option is fixed once a parental week is paid.
2. Added the apply-page rule the post had skipped: if the two applications name different options, the choice on the first application received is the one used for every parent. The payment lock was already right.
3. The child-death sentence now follows the special-circumstances page in two steps: parental benefits are not available, and if they were already being paid they stop as of the week following the death. Maternity of up to 15 weeks can still be paid. "May be available" on a pregnancy that ends before or after week 20 is now "could," which is the page's verb.
4. The after-you-apply page says temporary measures will improve access to EI. The post said "may change." It now says "will improve" and still does not restate the measures.
5. `$41,600` and `$52,000` were classified as examples. They are `800 × 52` and `1,000 × 52`. They are now derived. The $800 and $1,000 earnings stay labelled examples.

Quebec: the QPIP overview (last update on the page October 9, 2026) describes pregnancy or childbirth, adoption, and surrogacy, and it links to a simulator. It prints no rates and no week counts. The post still does not invent them.

### Dead links

None. All 8 listed sources returned HTTP 200 with a body.

## Builds

- `npm run build:preview` exit 0. Log: `build-preview.log`.
- `node scripts/content/sisters.mjs` exit 0 (1,967 sister URLs). Log: `sisters.log`.
- `npm run content:check -- --date 2026-11-30` exit 0. Report: `checklist-report.md`.
- `npm run build` exit 0. Log: `build.log`.
- `node scripts/content/figures.mjs check <slug> --date 2026-11-30` PASS for both. Logs: `figures-rdsp.txt`, `figures-ei.txt`.

`out/` and `.next/` were not committed.

## Not verified, and pages that were read but not cited

- Lighthouse was not run. Item 14 remains MANUAL on both posts.
- No OCR binary was available. Hero review is the full-size visual check above.
- The CRA "how we calculate your CCB" page, fetched today, still describes July 2025 to June 2026 and a phase-out at $37,487 (page details 2025-11-19). It is not a source for any 2026 figure. The 2026 child-benefit phase-out of $38,237 is the indexation table's 2026 column.
- The federal tax-rates landing page returned a short navigation page and did not print bracket dollars. The indexation table did.
- The EI premium page's "page details" line says 2025-09-16. The table on that same page has a 2026 row of $68,900 and a row marked New 2027 at $70,800. The post uses the 2026 row only.
- The grant income line of $117,045 is taken from ESDC's 2026 page, which states it. The same dollar is the 2026 start of the 26% bracket on the indexation table. The post does not claim the grant line is that bracket, because this check did not trace a grant regulation to that paragraph.
