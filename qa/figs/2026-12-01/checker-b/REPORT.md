# Independent re-check, 2026-12-01 batch B

Checker: cloud checker 2026-12-01 b (fresh, not the drafter). Sources opened December 1, 2026. Canada.ca HTML was read with headless Chrome (Playwright). The 2025 T1-M PDF was retrieved through that browser after curl returned 0 bytes; `pdftotext` produced the text. Fetch records are in `pages/*.url` (requested URL, final URL, HTTP status, fetch time).

`src/data/posts.ts` was spread with `batch20261201BPosts` only long enough to run extract, the preview build, the checklist and `npm run build`, then restored. The drafter left that registration for the orchestrator. It is not part of this commit.

## moving-expenses-deduction-canada — PASS

| Kind | Rows | Match |
|---|---|---|
| Sourced | 48 | 48 |
| Derived | 6 | 6 |
| Example | 60 | 60 |

Distinct sources read today: 4, all HTTP 200.

- CRA Line 21900, Moving expenses
- CRA Meal and vehicle rates used to calculate travel expenses
- CRA Form T1-M page
- CRA Form T1-M (2025) standard-print PDF (`t1-m-25e.pdf`, 6 pages)

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL (Lighthouse is not run by the script; the post adds no scripts). No WARN. No FAIL. Agent checks 2a, 4a and 6a recorded in the brief. The script prints 2a and 4a and omits 6a because this is not a money page.

Dead links: none. Curl to the PDF hung with 0 bytes. Chrome returned HTTP 200 and the PDF body.

Hero: PASS. 1024×1024, 205 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: open hatch, two plain boxes, a folded blanket, a key on a snowy step. No readable text, screens, documents, banknotes, coins, logos, or people. Tesseract is not installed; the review was visual.

### Mismatches and wording, and how they were fixed

No published figure was wrong. The 2025 meal rate is $23 a meal and $69 a day. The 2020–2024 meal table is the same, and 2013–2019 is $17 and $51. The 2025 cents-per-kilometre table matches the post, including Ontario at 62.0 for 2025 and 60.5 for 2024. The page does not publish a 2026 table. The post still says that. Derived totals were recomputed in `recheck.py` (not the drafter's `model.py`): simplified trip $730.20, temporary living $1,672, detailed trip $354, detailed temporary living $1,430, net $26,992.20 and $26,374.

1. The figure for "the form tells you to stop" under 40 kilometres cited the moving-expenses web page. That page states the 40 km test. The stop instruction is on the 2025 T1-M, Part 2. `sourceUrl` now points at the PDF, and the sentence links there.
2. The hook said the test is stricter than moving for a new job. A new job is the reason for the claim. The hook now says a new job on its own does not meet the test.
3. "Accommodation is always the amount you paid" dropped "always". The pages give a flat rate for meals and a cents-per-kilometre rate for the vehicle, and they treat accommodation as the amount paid.
4. "A short trip with cheap receipts often produces a larger simplified claim" now says a short trip with receipts below the flat rate can produce a larger simplified claim.
5. A sentence said these rates are not the CRA's quarterly kilometric rates for its own employees. The rates page does not say that. It now says the table is the simplified method for moving expenses, northern residents deductions and medical travel.
6. "They never enter line 24" now says the refused illustration amounts are left off line 24.
7. The filing paragraph called the linked PDF the fillable file and said certified software asks the distance questions. The form page's linked file `t1-m-25e.pdf` is the standard-print PDF. The form itself says not to send documents with an electronic or paper return, and to show them to the EFILE provider. The paragraph now says that.

The web page still describes self-employed net eligible income as lines 13499 to 14300. The 2025 T1-M says lines 13500, 13700, 13900, 14100 and 14300. The post states both and says to follow the form being filed. That difference is on the two pages today. It was not collapsed.

The 10,000 km vehicle split is labelled "For example" on the rates page. Jordan's distances, invoices and income stay inside the illustration.

## home-office-expenses-employees-canada — PASS

| Kind | Rows | Match |
|---|---|---|
| Sourced | 32 | 32 |
| Derived | 7 | 7 |
| Example | 62 | 62 |

Distinct sources read today: 6, all HTTP 200.

- CRA Home office expenses for employees
- CRA Eligibility criteria, detailed method
- CRA Determine your work space use
- CRA How to claim home office expenses for employees
- CRA Expenses you can claim
- CRA Guide T4044, Employment Expenses 2025

Checklist: 17 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. No WARN. No FAIL. Agent checks 2a, 4a and 6a are in the brief. The script omits the 6a row because this is not a money page.

Dead links: none.

Hero: PASS. 1024×1024, 132 KB, IPTC `trainedAlgorithmicMedia` present. Full-size view: a spare room with a wooden desk and chair, a closed laptop, a mug, a plant, and winter trees outside. The framed picture has no lettering. No people, bed, readable screen, documents, banknotes, or coins. Tesseract is not installed; the review was visual.

### Mismatches and wording, and how they were fixed

No published figure was wrong. The how-to-claim page sets the temporary flat rate at $2 a day, a maximum of $400 in 2020 and $500 in 2021 and 2022, and day caps of 200 and 250. The home-office page says the flat rate does not apply to 2023 and later years. The workspace page's own example is 40 hours in a dedicated room at 100% of that room, and 40/168 = 23.8% of a shared week. It prints 12% × 23.8% as 2.8%. The exact product is 2.856. The post quotes the printed 2.8% and does not replace it. Alex's 261, 12, 10, 3, 236 and $472 example matches the how-to-claim page and is labelled there as an example.

Derived shares were recomputed in `recheck.py`: 15/150 = 10%, 42/168 = 25%, 10% × 25% = 2.5%, salaried pool $25,200 giving $2,520 and $630, commission pool $9,000 giving $900 and $225.

1. The sourced row for the flat-rate "more than 50%" condition cited the detailed-method page. That page's 50% test is the detailed-method workspace test. The flat-rate condition (2020–2022, more than 50% of the time for at least four consecutive weeks because of COVID-19) is on the how-to-claim page. `sourceUrl` now points there. The sentence already named that page.
2. "Not automatically the whole calendar year" now says the expenses claimed are the ones paid during the qualifying stretch, rather than the whole calendar year in every case. The eligibility examples support both outcomes: a year-long qualifying stretch can cover the year, and a stretch that ends mid-year does not.
3. A three-week return to the office was sitting in the same paragraph as the CRA's worked examples. It is not one of those examples. It is now tied to the four-consecutive-week rule. An alternating three-weeks-at-home schedule can still qualify on that page when the longer period meets the test. A single three-week stretch does not.
4. "The weeks you actually met the test" now says "the part of the year you met the test", which is the expenses page's limit.

Guide T4044's salary chapter says the employee had to pay the workspace costs under the contract of employment, and that the employer has not reimbursed them and will not. The detailed-method page says the requirement need not be in the contract if there is a written or verbal agreement, and that a formal telework arrangement counts. The post reports both. The expenses page points at "T4404 – Chapter 2" for the commission-income limit. That is the page's spelling. Guide T4044, which was read, says that except for interest and capital cost allowance on a vehicle, commission expenses cannot be more than the commissions or similar amounts received. The post cites T4044 for that sentence and does not repeat the "T4404" spelling.

## Could not verify

- Lighthouse was not run. Item 14 stays MANUAL for both posts.
- No OCR binary was available. Heroes were reviewed visually at full size.
- The fillable twin `t1-m-fill-25e.pdf` was not downloaded. The post now cites the standard-print PDF that was read. Line numbers in the guide were checked against that file.
- `posts.ts` is not registered in this commit, so a fresh `figures.mjs check` on this branch cannot load the posts until the orchestrator spreads `batch20261201BPosts`. The check logs in this folder were produced while that spread was in place, and they passed.
