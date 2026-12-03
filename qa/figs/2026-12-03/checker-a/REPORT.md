# Independent source check, 2026-12-03 part A

Checker: cloud checker 2026-12-03 a (fresh, not the drafter).
Posts: `ei-working-while-on-claim-canada`, `record-of-employment-roe-canada`.
Pages were opened on December 3, 2026 with headless Chrome (Playwright, `executable_path=/usr/bin/google-chrome`). canada.ca returns an empty body to curl. Visible text is `pages/*.txt`. Each `pages/*.url` has the requested URL, the final URL, HTTP status, and the fetch time in UTC. Arithmetic is `recheck.py`. It does not call the drafter's `model.py`.

## Verdicts

| Post | Verdict | Figures | Distinct sources in the Sources list | Checklist |
|---|---|---|---|---|
| `ei-working-while-on-claim-canada` | **PASS** | 49 sourced, 38 derived, 15 example. All 102 match. | 5 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |
| `record-of-employment-roe-canada` | **PASS** | 144 sourced, 0 derived, 0 example. All 144 match. | 9 | 17 PASS, item 14 MANUAL, items 6 and 20 N/A |

No published dollar, rate, hour count, or deadline was the wrong number. The fixes are citation targets and sentences that were stronger than the page, or that joined two different rules.

`node scripts/content/figures.mjs check <slug> --date 2026-12-03` passes for both. Logs: `figures-ei.log`, `figures-roe.log`. `npm run build:preview` and `npm run build` exited 0. `node scripts/content/sisters.mjs` logged 199 + 115 + 475 + 1,184 sister URLs. The checklist compared the posts with 1,969 of those URLs. Checklist: `checklist-report.md`.

## ei-working-while-on-claim-canada

Rows: 49 sourced match, 38 derived match, 15 example match. Sources list: 5 live pages, each reviewed December 3, 2026. Figure `asOf` is 2026-12-03.

The drafter had logged 53 sourced, 35 derived, and 14 example. Four sourced rows were illustration dollars the working-while page does not print. They are reclassified below. The count is now 49 / 38 / 15.

### Mismatches found and fixed

The working-while page (modified 2025-06-06) still says you keep 50 cents of benefits for every dollar earned, up to 90% of previous weekly earnings, roughly 4 and a half days, and then dollar for dollar. A full week pays no EI that week and does not reduce the weeks payable. Its own first example is still weekly earnings of $500 and a benefit of $275, described as 55% of $500. Those sourced rows match.

These did not:

- `$720` in "Previous weekly earnings are $800, so 90% of that figure is $720" and `$720` in "The $720 cap is 90% of $800" were sourced to the working-while page. That page does not print $720. Both rows are now derived.
- `$760` in the table cell "None $760" was sourced to the same page. The page does not print $760. The row is now derived.
- `$400` in "it is not a promise that your rate is $400" was sourced to the working-while page. That page's example benefit is $275. $400 is the illustration input. The row is now example.

Recomputed in `recheck.py`, not the drafter's `model.py`:

- Cap = 800 × 0.90 = 720.
- Earnings of 200, under the cap: half is 100, EI left from 400 is 300, week total is 500, which is 100 more than the week with no work.
- At the cap: half of 720 is 360, EI left is 40, week total is 760.
- Earnings of 760 are 40 above the cap and remove that last 40. EI left is 0. The week total stays 760.

The regular-benefits page still states the 50-cent rule up to 90% of the weekly insurable earnings used to calculate the benefit, after the waiting period, for regular benefits. The reporting page still has the Sunday-to-Saturday week, 38.5 hours entered as 38, $125.49 as $125, $125.50 as $126, the four-digit access code, 1-800-531-7555, the 10-minute disconnect, three weeks to file, and direct deposit in two to three business days. The exception page still deducts Premium Reduction Program sick pay in full, and keeps the 50-cent rule when the employer is not in the program. The penalty sentence on the regular-benefits page is still up to three times the overpayment, three times the weekly benefit rate for each incident, or three times the maximum benefit rate, and interest is still the Bank of Canada average rate plus 3%. No interest on a Service Canada payment error. The post already said that. Left as written.

### Checklist

17 PASS. Non-PASS:

- Item 6, N/A, family core, not a money page. Brief check 6a is recorded: no offers.
- Item 14, MANUAL. Lighthouse was not run. The post adds no script or embed beyond the template.
- Item 20, N/A, family core.

### Length

Checklist count is 3,367 words before Sources. The core minimum is 2,000. The writing aim for a post this size is about 2,200 to 3,000. This one is about 370 words over that aim. The extra length is the reporting calendar, self-employment, and the premium-reduction exception. Those sections track the source pages. They are not a repeated paragraph. Flagged. Item 18 still passes.

### Hero

PASS. `public/images/blog/ei-working-while-on-claim-canada.png` is 1024×1024, 189,211 bytes, JPEG data under the `.png` name, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: a bright cafe counter, an apron on a hook, a bicycle by the door, mugs, no people. No readable text, logos, screens, documents, banknotes, or coins. Topic link is a workplace where someone could pick up a shift. `tesseract` is not installed, so there was no OCR pass. Checklist item 13 PASS.

### Dead links

None of the 5 Sources URLs. All returned HTTP 200.

## record-of-employment-roe-canada

Rows: 144 sourced match, 0 derived, 0 example. Sources list: 9 live pages, each reviewed December 3, 2026. Figure `asOf` is 2026-12-03.

The drafter had 142 sourced rows. Five rows were dropped when the sentences below were rewritten, and seven new rows were classified against the pages read today. The hours grid, Julio, the self-funded leave, and Peter's March 2022 dates were already the numbers on the guide and the eligibility page. They stayed.

### Mismatches found and fixed

Values that were right, on the wrong page:

- `14` and `22` in "the number of those weeks ranges from 14 to 22" were cited to the eligibility page. That page does not print 14 or 22. The ROE guide's Variable Best Weeks section says the best weeks range from 14 to 22. Re-pointed to the guide.

Prose that was stronger than the page, or that joined two rules:

- The takeaway said a monthly electronic ROE "can be as short as 15 calendar days after the interruption starts." The guide's rule is the earlier of five calendar days after the pay period ends or 15 calendar days after the interruption starts, for a monthly pay period or 13 pay periods a year. The same page's Martha example is due before day 15. The takeaway now states the earlier-of rule. The new `13` and `15` rows are sourced to the guide.
- Real estate agents and commission salespeople were given one rule: an interruption when the contract ends. The guide says a real estate agent's interruption is when the licence is surrendered, suspended, or revoked, or earlier for illness, pregnancy, parental leave, or caregiving. Commission salespeople are the contract-end case. The sentences are now split. A leave or vacation while the contract continues is not an interruption for either group, which is what the guide says.
- The firefighter and miner exceptions now use the guide's own counts: 10 days off after four consecutive 24-hour days, and 7 days off after 14 consecutive 12-hour days. The new `12` is on that example.
- The qualifying-period extension said "not in insurable employment and not on EI." The eligibility page, modified 2026-10-15, says the period may be extended to a maximum of 104 weeks if you were not employed in insurable employment or if you were not receiving EI benefits. The sentence now uses that or. The `104` row is sourced to the eligibility page.
- "The page ties that increase to misrepresentations in the five years before the claim" pointed at the eligibility page. That page says a notice of violation increases the hours. It does not print a year count. The regular-benefits page for people already on EI says the higher hours or earnings follow misrepresentations recorded in the 5-year period before the claim starts. The sentence now says the eligibility page does not state the window, and it cites the while-on-EI page. That page was added to the Sources list. The digit 5 is one digit, so `figures.mjs` does not log it. It was checked in the visible text.
- "reduce a later week" is not the earnings page's wording. That page says separation earnings can delay the start of the claim, delay the 1-week waiting period, delay the date benefits begin, reduce the amount of benefits you receive, or extend the benefit period. The sentence now says that.
- The just-cause list was wider than the voluntary-leaving page in three places ("discrimination", "a real job", "pressure to quit") and it omitted the common-law partner. It now follows the page: sexual or other harassment, a move with a spouse, common-law partner or dependent child, discrimination on a ground the Canadian Human Rights Act protects, work that is unsafe or harmful to health, care of a child or immediate family member, reasonable assurance of another job in the immediate future, a major change in pay or duties, unpaid or excessive overtime, a supervisor conflict the employee did not mainly cause, an employer practice that breaks the law, discrimination because of a union or similar association, and unreasonable pressure from the employer or coworkers to quit. The page still says just cause is not limited to that list.

Checked and left as written, because the page states them:

- Paper ROE within five calendar days. Electronic weekly, biweekly, or semi-monthly: up to five calendar days after the pay period ends. Peter's example: stops March 1, 2022, pay period ends March 31, April 5 is the five-day date, March 16 is the 15-day date, so the ROE is due March 16, 2022.
- Block 15A maxima 53 / 27 / 25 / 13 / 14 and Block 15B maxima 27 / 14 / 13 / 7 / 7. Paper Block 15C has 27 fields (27 weekly, 14 biweekly, 13 semi-monthly, 7 monthly). Electronic Block 15C asks for the equivalent of 53 weeks (53, 27, 25, 13, 14). Nil periods are 0.00. The paper instructions say not to round and not to use a dollar sign.
- Hours grid from 420 to 700 with no violation, up to 1,400 in the highest cell. The page prints 1,050 and 1,400. The post prints 1050 and 1400. Same counts.
- More than 1 million employers and more than 9 million ROEs. More than 40% of the voting shares. Julio: 40 hours, $1,000, 16 hours, $400, 40% of the usual week. Self-funded leave: four years, 20% deferred, fifth year off. Serial letters W, M, S, and Y. Up to 1,200 ROEs at once. Seven years in My Service Canada Account. Service Canada keeps ROEs 11 years. ROE Web can amend an ROE issued in the last 12 years. Those 11 and 12 are different pages, and the post attributes each one.
- Copy-request address PO Box 14000, Bathurst NB E2A 5A3, fax 506-548-7149, on the record-of-employment page. Part 2 of a paper ROE goes to a different Bathurst address (P.O. Box 9000, E2A 4T3). The post does not mix those postal codes.
- Code E is a quit and is not, by itself, a refusal. Code M is a dismissal and is not, by itself, a misconduct finding. A lack of skill is generally not misconduct. An issued ROE cannot be cancelled. Block 18 comments are for exceptional circumstances. Knowingly entering a false reason may bring fines or prosecution.
- The eligibility criteria list has a nested link, "are affected by flooding or wildfires," under "lost your job through no fault of your own." It points at a hazardous-weather notice. It is not a rule that every claimant must be affected by flooding. The post does not treat it as one.

### Checklist

17 PASS. Non-PASS:

- Item 6, N/A, family core. Brief check 6a is recorded: no offers.
- Item 14, MANUAL. Lighthouse was not run. The post adds no script or embed beyond the template.
- Item 20, N/A, family core.

### Length

Checklist count is 5,311 words before Sources. That is well over the 2,200 to 3,000 aim. Stripping the tables leaves roughly 4,200 words of prose, so the Block 16 code table and the hours grid are about 1,100 words of the total and the prose around them is still long. The tables are the dataset (the codes and the official hours grid). The surrounding sections are not copied twice, but the page is longer than the aim. Flagged. Item 18 still passes, because the core minimum is 2,000.

### Hero

PASS. `public/images/blog/record-of-employment-roe-canada.png` is 1024×1024, 196,958 bytes, JPEG data under the `.png` name, IPTC `trainedAlgorithmicMedia`. Full-size view: an empty warehouse bay, a pallet jack, a high-visibility vest on a hook, snow outside. No people, readable text, logos, screens, documents, banknotes, or coins. Topic link is a workplace that issues an ROE. No OCR binary. Checklist item 13 PASS.

### Dead links

None of the 9 Sources URLs. All returned HTTP 200.

## Coordinator flags that are not these posts

The handoff also named GST small-supplier paths, a 29-day registration example, a student-loan interest credit of 15% against a 14% or 14.5% federal rate, a Quebec sales-tax rate, and CTAs to `/ebooks/tax-guide/` at $49 CAD. None of that is in these two posts. There is no GST threshold, no student-loan credit, and no provincial sales-tax rate. The Quebec sentence is only that the ROE guide shares ROE information with Quebec for the Quebec Parental Insurance Plan.

Both buttons point at `/ebooks/government-benefits-guide/` and do not state a price. The preview build generates that sales page. The catalog price on `government-benefits-guide` is $29 CAD. The employment-insurance posts sit in `government-benefits`, whose ebook map is that guide, not `self-employed-guide` and not `tax-guide`.

Titles match the briefs. Slugs are unchanged. Checklist item 9 matched the query words 2/2 on both.

`posts.ts` already imports `batch20261203Posts`, and `batch-2026-12-03.ts` already spreads `batch20261203APosts` (these two posts) and the empty `batch20261203BPosts`. There is no export named `batch20261202BPosts`. Adding that name would not compile. The content check found both posts, so the day file is wired. No second import was added.

## What could not be verified from the file itself

- Lighthouse (checklist item 14).
- OCR. No `tesseract` binary. Heroes were viewed at full size.
- One-digit numbers. The figures extractor logs numbers of two digits or more, so "five calendar days", the "7-day rule", and the "5-year" window are not rows. Those three were read on the guide and the while-on-EI page today.
- The phone number 1-800-531-7555 is in the working-while post. The extractor skips the digit groups that follow a hyphen, so only the surrounding reporting rules are rows. The full number is on the reporting page.

## Page status, December 3, 2026

| Page | HTTP | Modified |
|---|---|---|
| Working while on claim | 200 | 2025-06-06 |
| EI regular benefits, while on EI | 200 | 2026-10-19 |
| EI reporting | 200 | 2026-11-30 |
| Various types of earnings | 200 | 2025-12-31 |
| Premium Reduction Program exception | 200 | 2019-01-22 |
| ROE guide | 200 | 2026-09-15 |
| Record of employment | 200 | 2023-02-16 |
| ROE Web user guide | 200 | 2023-06-12 |
| My Service Canada Account, EI | 200 | 2026-10-20 |
| EI regular benefits, eligibility | 200 | 2026-10-15 |
| Voluntary leaving | 200 | 2026-10-06 |
| Loss of employment, misconduct | 200 | 2026-10-06 |
