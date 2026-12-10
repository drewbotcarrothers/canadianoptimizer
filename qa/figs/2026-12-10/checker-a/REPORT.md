# Independent source check, 2026-12-10 part a

Checker: cloud checker 2026-12-10 a (fresh, not the drafter).
Branch: `check-2026-12-10-a`, started from `draft-2026-12-10-a`.
Pages re-fetched with Playwright (system Chrome) on 2026-12-10. Every URL below returned HTTP 200. Curl is not the source of the saved text. `pages/*.url` records the requested URL, the final URL, the status, and the UTC fetch time. `pages/*.txt` is visible text. `pages/*.full.txt` includes text that was in the DOM but collapsed (the line 13010 part-time chart and Sofia example are in the full text).

No dead links. No unresolved figure mismatch.

## t4-slip-explained-canada — PASS

Checklist: 18/20 PASS, item 6 N/A (not a money page), item 14 MANUAL (Lighthouse not run; the post adds no scripts). No FAIL and no WARN. Agent 2a PASS, 4a PASS. 6a does not apply and is recorded in the brief as not a money page. Words before Sources: 4,346. Verdict string from the script: PASS (manual items open).

Figures: 214 rows, all `verify.status` match on 2026-12-10. 197 sourced, 11 derived, 6 example. All 197 sourced match. All 11 derived match. All 6 example match. Distinct sources in the Sources list: 8, all fetched today, and every sourced row uses one of those eight.

| Source | Status | Fetched (UTC) |
|---|---|---|
| T4 slip, information for individuals | 200 | 2026-12-10T12:28:22Z |
| Guide RC4120 | 200 | 2026-12-10T12:28:29Z |
| Tax slips | 200 | 2026-12-10T12:29:13Z |
| CPP contribution rates, maximums and exemptions | 200 | 2026-12-10T12:28:37Z |
| CPP2 rates and maximums | 200 | 2026-12-10T12:28:44Z |
| EI premium rates and maximums | 200 | 2026-12-10T12:28:51Z |
| Line 44800 | 200 | 2026-12-10T12:28:59Z |
| Line 45000 | 200 | 2026-12-10T12:29:06Z |

2025 CPP row on the rates page: maximum pensionable earnings $71,300, basic exemption $3,500, maximum contributory earnings $67,800, employee and employer rate 5.95 (percent column), maximum employee and employer contribution $4,034.10, maximum self-employed contribution $8,068.20. The legend says $4,034.10 is what the employee and the employer must each pay for employment with that employer, and that an employer is not required to withhold when the employee will earn less than the basic exemption in that employment.

2025 CPP2 row: additional maximum pensionable earnings $81,200, rate 4%, maximum employee and employer contribution $396, maximum self-employed contribution $792.

2025 EI row, outside Quebec: maximum insurable earnings $65,700, rate 1.64 (percent column), maximum employee premium $1,077.48, maximum employer premium $1,508.47. Quebec row: $65,700, 1.31, employee maximum $860.67.

RC4120 prints "For most people, the 2025 T4 filing due date is March 2, 2026", the last-day-of-February distribution rule, the $25 / $100 / $2,500 failure-to-distribute penalty, and the Saturday/Sunday/holiday next-business-day rule. Line 44800 is limited to people who lived outside Quebec on December 31, 2025, and it says to complete Schedule 8 or Form RC381. Line 45000 says a difference of $1 or less may not be refunded.

Derived rows were recomputed in `recheck.py` (not the drafter's `model.py`): 2,800 + 2,100 = 4,900; 48,000 + 39,000 = 87,000; 4,900.00 − 4,034.10 = 865.90. The six example rows are the labelled Nadia slip amounts inside the illustration box.

Hero: PASS. `public/images/blog/t4-slip-explained-canada.png` is 1024×1024, 170,301 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: two blank envelopes, a pencil and a mug on a wooden table, snowy street through the window. No text, logos, screens, documents with writing, banknotes, or coins. No hands or faces. Topic link is a payroll envelope at a Canadian winter window. No OCR tool was installed.

### Mismatches found and fixed

1. The CPP rates page says the employer is **not required** to withhold when earnings with that employer stay under $3,500. The draft said the employer "does not withhold". Narrowed to the page's wording.
2. RC4120 box 56 is reported up to a maximum of $98,000 for 2025, and left blank when it equals box 14, when there are no insurable earnings, or when earnings are over the maximum. The draft said a filled box is "capped" and mentioned only the equals-box-14 blank. Both sentences now follow the guide.
3. The overflow-slip sentence said the extra T4 repeats the employer's name and account. RC4120's list is employer name and address, employee name and SIN, province code, applicable exempt status, pensionable and insurable earnings of zero, box 45, and the extra codes. The account is not on that list. The sentence was rewritten to the guide's list.
4. Box 44: RC4120 says to use it only if the employer and the union agree the union will not issue receipts. The draft omitted the agreement. Both mentions now include it. Initiation fees and strike pay are on the guide's "do not report" list and stay.
5. Code 36 on the individuals' page is "Interest-free and low-interest loans". The draft said only "low-interest loan". Wording now includes both.
6. "Skipping box 52 corrupts next year's RRSP limit" was stronger than the page. The individuals' page says box 52 is not income and not a deduction, and that the CRA uses it to calculate next year's RRSP/PRPP limit. The checklist line now says that.
7. The $81,200 in the sentence that cites the CPP2 table was logged against RC4120. RC4120 does print $81,200 as the 2025 additional maximum pensionable earnings for box 26. The sentence itself cites the CPP2 table, which prints the same 2025 figure, so that row's `sourceUrl` now points at the CPP2 page.

Nothing in this list left a number unresolved. Sources, captions and the disclaimer still say reviewed December 10, 2026. Every figure row has `asOf` 2026-12-10.

### Not a mismatch

Nadia's $865.90 is this page's subtraction of the published 2025 employee CPP maximum from two assumed box 16 amounts. Line 44800 says to use Schedule 8 or Form RC381. The illustration says the slips show no box 16A, so the $396 CPP2 maximum is not in the subtraction. Combined illustration income is $87,000, which is above the 2025 YMPE ($71,300) and the 2025 additional maximum ($81,200). The post labels the incomes and the box 16 amounts as assumed, not a payroll formula, and says the difference is not the number Schedule 8 will print. That labelling matches the pages. QPP maximums are not stated, and the line 44800 page says Quebec residents do not use that line.

## t4a-slip-explained-canada — PASS

Checklist: 18/20 PASS, item 6 N/A, item 14 MANUAL. No FAIL and no WARN. Agent 2a PASS, 4a PASS. 6a does not apply. Words before Sources: 3,456. Script verdict: PASS (manual items open).

Figures: 140 rows, all match on 2026-12-10. 117 sourced, 12 derived, 11 example. All match. The draft had 136 rows (113 sourced). Text edits added sentences, so extraction created six new rows and dropped two stale ones. The new rows were classified and checked against the pages. Distinct sources in the Sources list: 5, all fetched today. Numbered rows use three of them (the T4A page, RC4157, and line 13010). The self-employment lines page and the tax-slips page are cited for claims that did not produce a separate extracted number (Form T2125 is skipped as a form identifier; "end of February" has no digit). Both pages were read.

| Source | Status | Fetched (UTC) |
|---|---|---|
| T4A slip, information for individuals | 200 | 2026-12-10T12:29:21Z |
| Guide RC4157 | 200 | 2026-12-10T12:29:28Z |
| Line 13010 | 200 | 2026-12-10T12:29:36Z |
| Lines 13499 to 14300, self-employment | 200 | 2026-12-10T12:29:43Z |
| Tax slips | 200 | 2026-12-10T12:29:13Z |

RC4157 prints "The due date for filing the 2026 T4As is Sunday, February 28, 2027", the last-day-of-February rule for both the recipient copy and the return, the next-business-day rule, and "The CRA considers your T4A return to be filed on time if the CRA receives it or if it is postmarked by the due date." It does not print a separate calendar date for the 2025 T4A return. The post does not invent one. The distribution penalty is $25 per day, minimum $100, maximum $2,500. The reporting rule is more than $500, or any tax deducted. RESP floors are $50. The principal-residence waiver is an individual who hired the person in a personal capacity for repair or maintenance of that person's principal residence. The CRA says it will waive the T4A in that case.

Line 13010 is headed "Tax year: 2026" and "Prior tax years: 2025 and earlier". The part-time chart (collapsed on the page, present in the full text) is: line 3 is the lesser of the award and the fees/materials; line 6 is the lesser of the remainder and the $500 basic exemption; line 7 adds those two. Sofia's example on that page is a $2,000 award, $1,300 of fees and materials, a $1,800 exemption, and $200 to report. Elementary and secondary awards are not taxable. A postdoctoral fellowship is not a qualifying educational program for this exemption. The self-employment page names Form T2125 and Guide T4002 and says employment income is not business income.

Derived rows recomputed in `recheck.py`: 6,400 − 1,100 = 5,300; min(2,400, 900) = 900; 2,400 − 900 = 1,500; min(1,500, 500) = 500; 900 + 500 = 1,400; 2,400 − 1,400 = 1,000. The eleven example rows are Evan's labelled illustration amounts inside the illustration, or amounts the illustration sentence names as assumed.

Hero: PASS. `public/images/blog/t4a-slip-explained-canada.png` is 1024×1024, 163,468 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia` present. Full-size view: apartment desk, closed laptop, blank notebook, backpack on a chair, mug, brick street through the window. No text, logos, readable screens, banknotes, or coins. No hands or faces. Topic link is a freelancer or student's desk. No OCR tool was installed.

### Mismatches found and fixed

1. The takeaway called the waiver "a homeowner paying you to repair their own house". RC4157 says an individual who contracted the person in a personal capacity, such as repair or maintenance of that person's principal residence. The takeaway and the FAQ now use that wording.
2. "A payer who is under the $500 floor may legally send nothing" was stronger than the guide, and "under $500" misses a total of exactly $500 (the test is more than $500). It now says a payer whose listed payments are not more than $500 does not have to fill out a T4A under that rule, and that the CRA says it will waive the T4A in the principal-residence case.
3. "Direct transfers that the guide says are allowed are not reported in box 018 at all" was too broad. RC4157 leaves certain RPP and DPSP direct transfers out of the box, and it says a paragraph 60(j) direct transfer is reported in box 018 and under code 102. The sentence now says both.
4. The $500 in the trucking-industry penalty sentence was sourced to the line 13010 page. That page's $500 is the basic scholarship exemption. RC4157 is the page that states the penalty for failing to report, in box 048, fees for services over $500 paid to a Canadian-controlled private corporation in the trucking industry. That row, and the box 048 in the same sentence, now point at RC4157.
5. Two $500 rows whose sentences are the scholarship rule (the amount more than $500 is taxable at line 13010, and the chart applies $500 only to the slice above tuition and materials) were sourced to RC4157. RC4157's $500 is the payer reporting floor. Those rows now point at line 13010.

Nothing in this list left a number unresolved. Sources and the disclaimer say reviewed December 10, 2026. Every figure row has `asOf` 2026-12-10.

## Checklist detail (both posts)

| # | Result |
|---|---|
| 1–5, 7–13, 15–20 | PASS |
| 6 | N/A, not a money page |
| 14 | MANUAL, Lighthouse not run |
| 2a, 4a | PASS, recorded in each brief |
| 6a | Not run by the script because the page is not a money page. Recorded in each brief as not a money page. |

Item 20: both slugs are on the forms pilot list (the script reports pilot list 7/5).

Sister-site check used `content/sisters.json` refreshed today (1,841 URLs). Overlap: T4 closest to T4A at 2.4%; T4A closest to T4 at 3.0%.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14). No lab score was invented.
- No OCR pass on the heroes. The images were viewed at full size.
- Schedule 8 was not filled in for Nadia. The post does not claim the $865.90 is the assessed line 44800 amount.
- QPP contribution maximums are not on these pages' CPP tables and are not stated in the T4 post.
- RC4157 does not print a calendar date for the 2025 T4A filing deadline. The post quotes the 2026 date the guide does print, and the last-day-of-February rule.

## Commands

Logs in this folder: `build-preview.log`, `build.log`, `checklist.log`, `checklist-report.md`, `sisters.log`, `figures-t4.log`, `figures-t4a.log`.

`node scripts/content/figures.mjs check <slug> --date 2026-12-10` passed for both slugs. `npm run build:preview` passed. `node scripts/content/sisters.mjs` passed. `npm run content:check` exited 0. `npm run build` exited 0 (`build.log`).
