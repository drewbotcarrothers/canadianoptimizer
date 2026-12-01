# Independent source check, 2026-12-01 part C

Checker: cloud checker 2026-12-01 c (fresh, not the drafter).
Date read: December 1, 2026 (America/Toronto). Branch: `check-2026-12-01-c`.
Pages saved under `qa/figs/2026-12-01/checker-c/pages/` (`.txt` visible text, `.url` = requested URL, final URL, HTTP status, fetch time).
Arithmetic: `recheck.py` (not the drafter's `model.py`). Figure checks: `figures-tuition.log`, `figures-ctc.log`.

Every cited URL returned HTTP 200. No dead sources.

## Verdicts

| Post | Verdict | Sourced | Derived | Example | Sources in the list |
|---|---|---|---|---|---|
| tuition-tax-credit-canada | **PASS** | 50/50 match | 0 | 50/50 match | 14 |
| canada-training-credit-canada | **PASS** | 59/59 match | 0 | 80/80 match | 9 |

CTC extracts 151 number hits and logs 139 rows because some hits share a figure id. `figures.mjs check` reports missing 0.

Checklist (preview build, 1,968 sister URLs): no FAIL and no WARN on either post. Counted against the 20 script items: **17 PASS, item 14 MANUAL, items 6 and 20 N/A**. Agent 2a and 4a PASS. Agent 6a recorded in the brief as not a money page; the script does not score 6a for family `core`.

## tuition-tax-credit-canada — PASS

Rates confirmed on the CRA tables fetched today, not on Guide P105 or Folio S1-F2-C2:

- 2025 federal first bracket: **14.5%** on taxable income up to **$57,375**. Footnote: the rate decreased from 15% to 14% on July 1, 2025, which is why 2025 is 14.5%. The 29% bracket starts at **$177,882.01**.
- 2026 federal first bracket: **14%** on taxable income up to **$58,523**. The 29% bracket starts at **$181,440.01**.
- Guide P105 still says non-refundable credits are "currently 15%". Folio S1-F2-C2, effective **May 3, 2021**, still uses 15% in its rate sentence, its worked examples, and paragraph 2.73 (training-credit reduction of 15%). The post says so and follows the rate tables. Section 117 was not cited and was not fetched.

### Mismatches fixed

1. **Section 118.81 was described backwards.** The post said the transferable credit "cannot exceed the student's tax as if this credit were ignored." The section, and folio paragraph 2.55, set the transfer at **A − B**. A is the lesser of the section 118.5 credit and the year's appropriate percentage times $5,000. B is the student's tax computed without this year's tuition credit and without most other credits in that division, except the personal, disability, carry-forward (118.61), and CPP/QPIP/EI credits the section names. A student with no tax (B nil) can transfer the capped credit. The sentence now says that. The plain-language cap, $5,000 of the current-year amount minus what the student uses, still matches the CRA transfer page. Priya's $725 is $5,000 × 14.5% and was left as printed.

2. **Disclaimer implied a repeal the sources do not state.** "where one still exists" was changed to "if that province or territory provides one." The body already says the transfer page does not say any province repealed the credit. That page, read today, says a spouse or common-law partner who lived somewhere other than Quebec, Alberta, Ontario, or Saskatchewan on December 31 may also need a provincial or territorial Schedule (S2). No provincial rate was added. The Ontario, British Columbia, and Alberta pages the drafter saw 404 were not cited and were not re-fetched.

### Confirmed, not changed

- $100 per institution, the two-school example, age 16, the $250 ancillary-exam rule, and the paragraph 118.5(1)(b) exception with no minimum (folio and subsection 118.5(1.1), which applies to paragraphs (a) and (d) only).
- Education and textbook credits eliminated in 2017. P105: unused education and textbook amounts from years prior to 2017 can still be claimed on line 32300. The post's "2016 and earlier" is that cutoff.
- Schedule 11 HTML instructions: line 1 is line 32000, line 9 is the unused amount, line 17 goes to line 32300, and a carry-forward with no transfer completes only the lines that note lists. Eligible-fees page: foreign fees on line 7. Line 45350 page: the claim is the lesser of the limit and 50% of line 32000, and line 5 of Schedule 11 goes to line 45350.
- Transfer page example is labelled "Example" (Tanya and Philip), including field 32700 and line 32400, and the $5,000 maximum. Line 32600 (tax year 2025) states the 90-day separation that includes December 31, 2025, and that only current-year tuition may be transferred.
- Carry-forward: claim it in the first year there is tax to pay, and a missed intervening return means the amount is not carried forward. CRA's own pages disagree on the lookback cutoff ("prior to 2024" on the transfer page, "prior to 2025" in P105, "years prior" on the Schedule 11 note). The post follows "earlier years" and does not copy either year cutoff.
- Subsection 118.5(1.2) reduces the tuition deduction by the appropriate percentage times the training credit. The $2,000 / $1,000 illustration at 14% is $280, $140, $140, and $1,140. Priya: $725, $3,000 carry, $560 on $4,000. Recomputed in `recheck.py`. 2027 is an amount only.
- "14.5 cents" and "14 cents" are the published rates applied to one dollar. The rate pages state 14.5% and 14%, not the word "cents."

Checklist: 17 PASS, 14 MANUAL, 6 N/A, 20 N/A. Hero PASS. No dead link.

## canada-training-credit-canada — PASS

### Mismatches fixed

1. **$10,000 on the wrong page.** The sentence "not the unindexed $10,000" was sourced to line 45350, which does not print $10,000. Re-pointed to Income Tax Act section 122.91, which still prints $10,000 as the working-income test. The earlier sentence stays on the indexation footnote, which says the 2020 threshold of $10,000 was applied to 2019 income.

2. **Age 26 and 66 on the wrong page for that sentence.** "The addition is nil" was sourced to line 45350. That page uses 26 and under 66 as the test to *claim* the credit. Section 122.91 makes the whole limit nil unless the person is 26 or older and under 66 before the end of the *limit* year. Those two rows now cite the Act.

3. **"29 percent" alignment.** The sentence that ties each CTC ceiling to the preceding year's 29% bracket was sourced only to the 2026 rate table. Re-pointed to the indexation footnote, which defines the maximum as the 29% bracket threshold. The next sentences still cite the 2025 table ($177,882) and the 2026 table ($181,440), and both numbers are on those tables.

4. **P105 "shortens" the employment-insurance list.** P105 says working income "including maternity and parental benefits." It does not say the Act's other amounts are excluded. The sentence now says P105 includes maternity and parental benefits and does not reprint the subsections. The Act, fetched today, names Employment Insurance Act subsections 22(1), 23(1), 152.04(1), and 152.05(1), and subparagraph 56(1)(a)(vii).

5. **The 15% guide sentence was missing beside the rate-table rates.** Added: Guide P105 still calculates non-refundable credits at 15 percent, and the cents in the post follow the rate table because the Act uses that year's appropriate percentage. New sourced row `c0c11d68a09a`, matched to the P105 sentence. The folio's "reduced by 15%" sentence (¶2.73) is on the tuition post's folio, not repeated here as a second source.

### Confirmed, not changed

Indexation table, Canada training credit rows, columns 2027 / 2026 / 2025 / 2024, fetched December 1, 2026:

| Column (limit year) | Minimum working income | Maximum net income |
|---|---|---|
| 2027 | $12,371 | $181,440 |
| 2026 | $12,058 | $177,882 |
| 2025 | $11,821 | $173,205 |

The footnote says you accumulate $250 for a year when the *preceding* year met the tests, and its example applies the 2020 column ($10,000 and the 2019 29% threshold) to 2019 income. P105 states the 2026 row in those words: in 2025, working income at least $12,058 (including maternity and parental benefits) and net income not greater than $177,882, plus residence, filing, and age at the end of 2025. The 2027 row is printed on the table. It is not estimated. The post does not apply a 2027 credit rate. The same table's 29% bracket row is $186,157 / $181,440 / $177,882 / $173,205, which lines up with the CTC maximum one column later, as the post says.

Age timing, left as the drafter wrote it because both texts say what the post says they say:

- Section 122.91 gates the limit on age at the end of the year the limit is *for*, and the $250 addition looks at the prior year's filing, residence, and income. Age is not inside the $250 conditions.
- P105 lists "at least 26 and less than 66 at the end of the year" with the *2025* conditions for the *2026* limit.
- The post tells the reader to use the limit on the notice if a birthday makes those readings diverge. That was not smoothed over.

Line 45350: provincial or territorial column "Not applicable"; $250 up to a $5,000 lifetime maximum; $250 can still accumulate in a year you claim; claim is the lesser of the limit and 50% of line 32000; refund if the credit exceeds tax; age 26 and under 66 to claim; eligible institutions as the post describes. P105: the 2024 notice shows the 2025 limit; formula A + B − C with B equal to $250 or zero.

Room table and the $2,400 course table were recomputed in `recheck.py` at 14%. Every printed dollar matches, including $850 after a $400 claim on a $1,000 limit, and the five net-cost rows ($2,064 / $1,720 / $1,204 / $1,032 / $1,032). Half of $2,400 is $1,200, so a $2,000 limit does not beat a $1,200 limit. Lifelong Learning Plan: P105 describes it as amounts withdrawn from an RRSP that have to be repaid, and names form RC96. The post does not restate the repayment rules.

Checklist: 17 PASS, 14 MANUAL, 6 N/A, 20 N/A. Hero PASS. No dead link.

## Checklist detail (both posts)

| # | Result | Note |
|---|---|---|
| 1–5 | PASS | |
| 6 | N/A | Family `core`, not a money page |
| 7–13 | PASS | Heroes passed the script and the full-size view below |
| 14 | MANUAL | Lighthouse was not run. Neither post adds a script or an embed beyond the template |
| 15–19 | PASS | Ebooks `tax-guide` ($49) and `raise-guide` ($29) are live books |
| 20 | N/A | Not a programmatic family |
| 2a, 4a | PASS | Recorded in the briefs |
| 6a | recorded, not scored | Not a money page. No offer markers |

`node scripts/content/sisters.mjs` exit 0. `content/sisters.json` has 1,968 URLs (gitignored, not committed). Per-site lines in `sisters.log`: canadiancreditcardfinder.com 199, latestmortgagerates.ca 115, makemoneyoptimizer.com 474, savingoptimizer.com 1,184.

## Heroes

Both files are 1024×1024 JPEG data under the `.png` name, under 400 KB, with IPTC `Iptc4xmpExt:DigitalSourceType` = `trainedAlgorithmicMedia`. Tesseract is not installed, so this is a full-size view, not OCR.

- `tuition-tax-credit-canada.png` (148,633 bytes): empty classroom desk, closed blank notebook, steel water bottle, navy coat, snow outside. No text, logos, coins, banknotes, screens, or people. Topic is a student's desk. **PASS.**
- `canada-training-credit-canada.png` (212,834 bytes): workshop bench, vise, unworn work gloves, hard hat with no readable mark, closed tape measure with no visible numbers, open door onto snow. No coins, banknotes, logos, or warped hands. Topic is trades training. **PASS.**

## Builds

`npm ci` exit 0 (`npm-ci.log`). `npm run build:preview` exit 0 (`build-preview.log`). `npm run build` exit 0 (`build.log`). `out/` and `.next/` were not committed.

## What was not verified

- Lighthouse (item 14).
- Optical character recognition on the heroes.
- The Schedule 11 fillable PDF itself. The form's HTML landing page and the HTML line-by-line note were fetched. The line numbers in the posts are on those HTML pages (and line 5 is on the line 45350 page). The PDF was not run through `pdftotext` (`pdftotext` is not installed, and the landing page is HTML).
- Income Tax Act section 117. The posts do not cite it. The 14.5% figure for 2025 is on the CRA 2025 rate table.
- Provincial tuition-credit pages that are not in the Sources list.
