# Independent source check, 2026-12-03 part b

Checker: cloud checker 2026-12-03 b (fresh, not the drafter).
Branch: `check-2026-12-03-b`, started from `draft-2026-12-03-b`.
Read date: December 3, 2026 (America/Toronto). Every source URL in both Sources lists was opened today with Playwright (Chrome). All 21 returned HTTP 200. Text and a `.url` file (URL, final URL, status, start and fetch time) are in `pages/`. No page text was invented.

`node scripts/content/figures.mjs check <slug> --date 2026-12-03` passes for both slugs (`figures-quit.log`, `figures-overpayment.log`). Derived arithmetic was recomputed in `recheck.py` (not the drafter's `model.py`). `recheck.log` is `recheck ok`.

## Verdicts

| Post | Verdict | Figures | Sources re-read | Checklist |
|---|---|---|---|---|
| `ei-quit-job-just-cause-canada` | **PASS** | 15 sourced, 15 match, 0 mismatch | 10 distinct URLs, all live | 17 PASS, 2 N/A, 1 MANUAL |
| `ei-overpayment-benefit-repayment-canada` | **PASS** | 66 sourced + 27 derived + 20 example, 113 match, 0 mismatch | 12 distinct URLs, all live | 17 PASS, 2 N/A, 1 MANUAL |

No dead link, no unsourced extracted number, and no checklist item with status FAIL. Item 14 is MANUAL, not FAIL. Length is over the writing aim; that is flagged below and is not a checklist failure (item 18 is a minimum).

## ei-quit-job-just-cause-canada — PASS

- Sourced 15 / derived 0 / example 0. All 15 `verify.status` = `match`, `checkedOn` 2026-12-03, `asOf` 2026-12-03.
- Distinct sources in the Sources list: 10 (Act ss. 29, 30, 31, 112, 113; Regulations full text; voluntary-leaving page; Digest chapter 6 s. 4; reconsideration page; temporary-measures page). Sourced rows cite 4 of those URLs, because the statutory list and the regulation have no extracted digits.
- Confirmed on the pages read today:
  - Temporary window is October 11, 2026 through October 9, 2027, and only the most recent reason for separation is reviewed.
  - Reconsideration is 30 days after the decision is communicated; the Board appeal is 30 days after the reconsideration decision is received; the Board replaced the Social Security Tribunal General Division effective April 1, 2026.
  - Justice Laws banner on section 30: Act current to 2026-11-12, last amended 2026-06-18. The same banner is on the other Act sections opened today.
  - Section 29(c) is 14 circumstances, (i) through (xiii) named and (xiv) the prescribed pointer. The table matches that list. Section 29(b.1) is the three refusals the post describes.
  - Section 30 disqualification, the section 7 / 7.1 hour exceptions (no national hour count printed), the non-retroactivity rule, the special-benefit suspension, and the hour fences match the consolidated text.
  - Section 31 is the suspension rule the post summarizes.
  - Section 51.1 is the two prescribed circumstances (conjugal relationship of less than one year with a child, and care of a subsection 55(2) immediate-family member). The subsection 55(2) list in the post matches the regulation, and the post says that list is written for the outside-Canada rules and then adopted by section 51.1.
  - Voluntary-leaving page: 3 weeks before a known end or layoff; special benefits can still be paid; workforce reduction requires a permanent layoff that preserves a coworker's job, and the page says to contact Service Canada first.
  - Digest: the list is not exhaustive; a listed circumstance does not automatically give just cause; good cause is not synonymous with just cause; the named "good reason" examples match; the course exception has no printed number of days.

### Wording fixed

1. The unexpected-event alternatives had dropped two qualifiers from the voluntary-leaving page. Restored: move closer while transportation is sorted out, and work from home while a spouse or partner is away.
2. The fact-finding sentence said a later account is harder to weigh because the employer was already asked. The digest does not say that. It now follows the digest: without making it a fixed rule, a first spontaneous statement generally reflects the situation more accurately than a later modified or contradictory statement.

No figure value changed. Sources, caption and disclaimer already say reviewed December 3, 2026.

### Checklist (17/20 PASS, plus the two agent rows)

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 Evidence-first money page | N/A (family core, not a money page) |
| 14 Core Web Vitals | MANUAL. Lighthouse was not run. The post adds no scripts or embeds beyond the template. |
| 20 Pilot gate | N/A (family core) |
| 2a, 4a | PASS, recorded in the brief by this checker |
| 6a | Recorded in the brief as not a money page. The checklist skips 6a unless `money` is true. |

Answer under the hook is 64 words (checklist band 35–75, so item 2 passes). The blog guide's tighter 40–60 aim is exceeded by 4 words. Left as written because the paragraph is the statutory answer and shortening it would drop the special-benefits sentence.

Words before Sources: 4,737. Family minimum is 2,000, so item 18 passes. The guide aim is about 2,000–3,000. The extra length is the section 29 table, the regulation cross-reference, the disqualification subsections and the temporary window. Flagged as over the aim. Not cut, because cutting it would drop sourced distinctions rather than remove padding.

Hero: **PASS.** `public/images/blog/ei-quit-job-just-cause-canada.png` is 1024×1024, 170,204 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: empty office, blank monitor, cardboard box with a blank mug, coat on a chair, winter street. No text, logos, documents, banknotes, coins, or people. `tesseract` is not installed, so there was no OCR pass.

## ei-overpayment-benefit-repayment-canada — PASS

- Sourced 66 / derived 27 / example 20. All 113 `verify.status` = `match`, `asOf` 2026-12-03. The drafter had 65 sourced rows. The takeaway edit split one sentence and added a second box-30 row, still sourced to the line 23500 page.
- Distinct sources in the Sources list: 12 (line 23500; EI premium rates; Act ss. 145, 144, 146, 147, 43, 38; overpayments; repayments; reconsideration; IC13-2R1). Sourced rows cite 6 of those URLs.
- Confirmed on the pages read today:
  - Line 23500, benefits received in 2025: box 15, box 7 rate 30%, threshold $82,125, income result is line 23400 minus lines 11700 and 12500 plus line 21300 and/or an RDSP repayment on line 23200. Box 30 is a direct repayment to the payer and goes to line 23200. A withheld overpayment is netted on the slip and is not a line 23500 deduction. Line 23200 is not line 23500. The page has not printed $86,125 or $88,500.
  - Payroll table: maximum annual insurable earnings $65,700 (2025), $68,900 (2026), $70,800 (2027). The same three maximums are in the Quebec EI premium table. The post cites the maximums and does not state a Quebec premium rate or a Quebec sales-tax rate.
  - Section 145: 30% of the lesser of included benefits (excluding special benefits and Part VII.1) and the excess over 1.25 times that year's maximum yearly insurable earnings; less than one week of regular benefits in the prior ten years; weeks beginning before June 30, 1996 ignored; April 30, with the six-month death rule when death is after October and before May.
  - Section 38(3): weeks repaid because of a penalty act are still weeks paid for the section 145(2) count. Penalty ceilings match subsection 38(2) and are not turned into a dollar.
  - Section 43 is the liability to repay. Sections 144, 146 and 147 are the income definition, the return, and the estimate.
  - Overpayments page: 36 months, or 72 months if the declaration was false or misleading; recovery at 50% of the weekly rate; 1-866-864-5823; interest accumulates until paid and no rate is printed.
  - Repayments page: due in full on receipt unless an arrangement is on file; payee and Receiver General instructions; stop a postdated cheque at least 10 business days before deposit, and the cheque is not returned. The page also prints 1-800-206-7218 for EI debt establishment. The post does not quote that second number.
  - IC13-2R1: ESDC establishes the debt and issues the statements; the CRA collects accounts placed in recoverable status; a disagreement with the notice of debt goes to ESDC.

### Independent arithmetic (`recheck.py`)

| Calculation | Result |
|---|---|
| 1.25 × $65,700 | $82,125 (same dollar the line 23500 page prints for 2025) |
| 1.25 × $68,900 | $86,125 (not printed on line 23500; the post says so) |
| 1.25 × $70,800 | $88,500 (not printed on line 23500; the post says so) |
| $90,000 − $82,125, then 30% of the lesser vs $8,000 | excess $7,875; repayment $2,362.50 |
| $100,000 − $82,125, then 30% (benefits $20,000) | excess $17,875; repayment $5,362.50 |
| 30% of $4,000 when the excess is larger | $1,200 |
| $70,000 vs $82,125 | no repayment |
| $90,000 − $86,125, then 30% of the excess vs $8,000 | excess $3,875; repayment $1,162.50 |

Illustration incomes ($70,000, $90,000, $100,000, $8,000, $20,000, $4,000) are labelled illustration / made-up in the post and are `example` rows. Every derived row's own formula note recomputed to the row value.

### Wording fixed

1. The takeaway said box 30 "is an overpayment you repaid." The line 23500 page limits box 30 to an excess repaid directly to the payer, and says an amount at line 23200 is not the line 23500 repayment. The takeaway now says that.
2. Section 146 was described as a filing-due date "for a living claimant," with six months "after death." The section uses a death window (after October 31 and before May 1) for the six-month filing by the legal representative, and the filing-due date in any other case. The post no longer says the filing-due date is only for a living claimant. It points at the window the section names and does not copy section 145's broader "after October / before May" wording onto section 146.

No published dollar was wrong, so no dependent number was recomputed to a new value. The $86,125 and $88,500 products remain labelled as this page's multiplication.

### Checklist

Same pattern as the quit post: items 1–5, 7–13 and 15–19 PASS; item 6 N/A; item 14 MANUAL (Lighthouse not run; no extra scripts); item 20 N/A; 2a and 4a PASS. 6a recorded as not a money page.

Answer under the hook is 71 words. Item 2 passes (35–75). The guide's 40–60 aim is exceeded. The paragraph names both debts, the 2025 threshold, the 30% rate and the CRA, so it was not shortened.

Words before Sources: 3,615. Over the 2,000–3,000 aim, above the 2,000 minimum. Flagged. The worked illustration and the T4E versus notice-of-debt distinction are the length.

Hero: **PASS.** `public/images/blog/ei-overpayment-benefit-repayment-canada.png` is 1024×1024, 192,978 bytes, JPEG under the `.png` name, `trainedAlgorithmicMedia` present. Full-size view: kitchen table, blank notebook, blank envelope, coffee, rosemary. No text, logos, readable documents, screens, banknotes, coins, or people. No OCR binary. Topic link is a letter and a note about an amount owing, without a readable slip.

## Flags from the drafter note that are not in these posts

Checked rather than smoothed over:

- "Register within 29 days" and the four-quarter $30,000 small-supplier path are not in either post. Nothing to recompute about April 2027.
- The Canada.ca student-loan interest credit, the LLP, and a 14% / 14.5% / 15% federal rate comparison are not in either post.
- Neither post states or implies a Quebec provincial sales tax rate. The payroll page's Quebec table has lower EI premium rates and the same maximum insurable earnings. The post uses the maximums only.
- Both CTAs point at `/ebooks/government-benefits-guide/` and say $29 CAD. That matches `PRICES_CAD` and the brief's `ebook` field. The preview build generated `/ebooks/government-benefits-guide`. They do not use `/ebooks/tax-guide/` at $49. `tax-guide` is a separate live book at $49 in `ebooks.ts`; these posts do not link it. `ebookForPost('government-benefits')` returns `government-benefits-guide`.
- Brief titles and post titles match on this branch. Slugs unchanged. Item 9 passed (51 and 59 characters; query words 3/3).
- `src/data/posts.ts` already imports `batch20261203Posts`, and `batch-2026-12-03.ts` already spreads `batch20261203BPosts`. A second import of the part file would duplicate both slugs, so none was added. The day-file import is unchanged and remains on this branch.

## Builds

- `npm ci` completed.
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0 (`sisters.log`: 199 + 115 + 475 + 1,184 URLs printed). The checklist compared 1,969 sister URLs.
- `npm run content:check -- --date 2026-12-03 --out out --sisters content/sisters.json` exit 0.
- `npm run build` exit 0 (`build.log`).
- `out/` and `.next/` were not committed. `content/sisters.json` is gitignored.

## Not verified

- Lighthouse / Core Web Vitals (checklist item 14, MANUAL).
- OCR. Visual review only.
- The EI overpayment interest rate. The overpayments page says interest accumulates when it applies and does not print a rate. The post does not invent one.
- The insurable-hour count to requalify. Section 30 points at section 7 or 7.1 and does not print one national number. The post does not invent one.
