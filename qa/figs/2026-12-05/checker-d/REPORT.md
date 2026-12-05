# Independent re-check, 2026-12-05 part d

Checker: cloud checker 2026-12-05 d (fresh, not the drafter).
Branch: `check-2026-12-05-d`. Posts dated 2026-12-05: `departure-tax-canada`, `lifetime-capital-gains-exemption-canada`.
Every source below was opened on 2026-12-05 with Playwright (system Chrome). Text, final URL, HTTP status, and fetch time are in `pages/*.txt` and `pages/*.url`. Nothing here was invented from memory.

| Key | HTTP | Fetched (UTC) | Visible text |
|---|---|---|---|
| dispositions | 200 | 2026-12-05T12:54:28Z | 11,446 chars |
| leaving | 200 | 2026-12-05T12:54:38Z | 11,672 chars |
| s38 | 200 | 2026-12-05T12:54:28Z | 8,069 chars |
| line25400 | 200 | 2026-12-05T12:54:49Z | 7,422 chars |
| line41700 | 200 | 2026-12-05T12:54:59Z | 3,563 chars |
| taxexp | 200 | 2026-12-05T12:55:09Z | 164,507 chars |
| s1106 | 200 | 2026-12-05T12:54:38Z | 71,695 chars |
| t4037 | 200 | 2026-12-05T12:54:49Z | 208,271 chars |
| t4002 | 200 | 2026-12-05T12:54:59Z | 33,760 chars |
| indexation (added) | 200 | 2026-12-05T12:58:13Z | 14,807 chars |

Dead links: none. No PDF was in the source list. `node scripts/content/sisters.mjs` completed (1,972 sister URLs). `npm run build:preview` and `npm run build` logs are in this folder.

## departure-tax-canada — PASS

Figures: 47 sourced, 6 derived, 11 example (64). All 64 `verify.status` = match on 2026-12-05. Distinct sources: 3 (dispositions page, leaving-Canada page, Income Tax Act section 38).

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. Items 2a and 4a PASS. Item 6a is recorded in the brief and is not scored because the family is core. Script verdict: PASS (manual items open). No FAIL.

Hero: PASS. 1024×1024 JPEG, 194,305 bytes, IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: open apartment door, snowy Canadian brick street, boots, canvas bag, wool coat. No text, screens, documents, money, coins, logos, or people.

### What was checked, and what changed

The dispositions page still prints the T1161 test of more than $25,000, the $25-a-day penalty with a $100 minimum and a $2,500 maximum, security above $16,500 of federal tax (above $13,777.50 for a former Quebec resident), the April 30 election deadline, the 60-month / 10-year exception, personal-use items under $10,000, the unwind for residence that ceased after October 1, 1996, and the March 5, 2010 change to taxable Canadian property. The leaving-Canada page still prints the residency timing, the emigration-year return lines, and the TFSA sentences. It does not state an RRSP withdrawal rate, and the post does not state one. Section 38, current to 2026-11-12, makes a taxable capital gain one-half of the capital gain, subject to the later gift paragraphs.

Illustration, recomputed in `recheck.py` (not the drafter's `model.py`): fair market value $90,000 minus adjusted cost base $40,000 minus outlays $0 = capital gain $50,000. One-half inclusion = taxable capital gain $25,000. All 6 derived rows match that arithmetic. The 11 example rows are the labelled inputs in the illustration table.

Wording fix: the dispositions page says "On your 2025 return." The draft said a departure in another year uses that year's return and the same form names. That second sentence is not on the page. It now says the page is written for the 2025 return and does not print a form package for another year. The form table says the same. No figure changed, so the 64 row ids were unchanged.

Sources list and disclaimer already say reviewed December 5, 2026. Figure `asOf` is 2026-12-05.

## lifetime-capital-gains-exemption-canada — PASS

Figures: 107 sourced, 28 derived, 9 example (144). All 144 match on 2026-12-05. Distinct sources: 8. The eighth is the CRA indexation chart, added today because it prints the 2026 and 2027 amounts the 2025 filing pages do not.

Checklist: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. Items 2a and 4a PASS. Item 6a recorded in the brief, not scored (family core). Script verdict: PASS (manual items open). No FAIL. Answer paragraph is 70 words.

Hero: PASS. 1024×1024 JPEG, 288,136 bytes, same IPTC tag. Full-size view: wooden barn, split-rail fence, three Holstein cows, gravel lane, conifers. No text, signs, logos, or people. The scene is the farm-property half of the exemption.

### 2026 dollar: what each official page prints today

These were all read on 2026-12-05. They do not agree with each other, and the post now says so instead of picking one.

- Line 25400 (tax year 2025), Guide T4002 chapter 6, and Guide T4037 (2025) still say "under proposed changes" and print an exemption of $1,250,000 and a maximum deduction of $625,000 (50%, or one-half, of $1,250,000) for 2025. T4002 says indexation resumes in 2026. None of those three pages prints a 2026 dollar.
- Section 110.6, on the Act page current to 2026-11-12 and last amended on 2026-06-18, opens the formula with $625,000 and adds up to $116,582 for the taxation year that includes June 25, 2024, on dispositions on or after that date, and only after the maximum under subsections (2) and (2.1) has been claimed. Fraction E is 1 except in a year that includes February 28, 2000 or October 17, 2000.
- Finance's 2026 tax-expenditure report, part 6, says the lifetime limit is $1.25 million in 2025, that Budget 2024 announced the increase for dispositions on or after June 25, 2024 with indexing resuming in 2026, and that as of December 31, 2025 the change had not been legislated. Budget 2025 reconfirmed it.
- The CRA indexation chart (page date stamp 2026-11-26), columns 2027 / 2026 / 2025 / 2024, prints exemption limits of $1,308,150 / $1,275,000 / $1,250,000, and deduction limits of $654,075 / $637,500 / $625,000. The 2024 row before June 25 prints an exemption of $1,016,836 and a deduction of $508,418. Footnote 6 still says a Notice of Ways and Means Motion tabled on September 23, 2024 proposes the increase to $1.25 million, with indexation resuming in 2026.

The draft said a 2026 indexed dollar was not published on the CRA pages the article used. That was true of line 25400 and T4002. It is not true of the indexation chart. The opening, the limit section, the FAQ, the sources list, and the disclaimer now quote the chart's 2026 and 2027 columns and footnote 6's "proposes" language. The 2025 illustration still uses the $625,000 formula amount. The chart's later columns are not used as the amount to enter on a 2025 Form T657.

Line 25400 prints "$508,418 (50% of $1,016,813)" for 2024 before June 25. The chart prints $1,016,836 for that same exemption limit, and $508,418 as the deduction. Half of $1,016,836 is $508,418. Half of $1,016,813 is $508,406.50. The post quotes both parentheticals and does not replace either. The derived tie $508,418 + $116,582 = $625,000 still holds and is the deduction side, not a recomputation of the $1,016,813 parenthetical.

### Live capital-gains post (not edited)

`src/data/taxes-cluster.ts` says the 2026 exemption is $1,275,000 and the deduction is $637,500 "from CRA's 2026 indexation table." Those two dollars match the chart's 2026 column as read today. That post's Sources list does not link the chart. It does not mention the 2027 column ($1,308,150 / $654,075), footnote 6's "proposes to amend" wording, the Act's $625,000 formula, or Finance's "not legislated as of December 31, 2025." This check did not edit that live post.

### Other wording fixes

- The denial in subsection 110.6(6) requires knowingly or gross negligence for both the failure to report and the failure to file within one year, plus the Minister establishing the facts. The draft's "or" could be read as a late filing without that mental element. The sentence now tracks the subsection.
- "A housing unit is not this deduction" was stronger than the guides. Qualified farm or fishing property includes real property such as land and buildings. The sentence now says a cottage, or a rental held personally, is not this deduction, and a building can still qualify when the section 110.6 use test is met. The takeaway uses the same limit.
- "Last amended on 2026-06-18" is the Act banner on the section page, not a statement that section 110.6 itself was amended that day. The sentence now says the consolidated Act is current to 2026-11-12 and was last amended on 2026-06-18.
- The cumulative gains limit also subtracts any paragraph 3(e) amount for the 1985 year. The draft omitted that leg of the definition.
- Annual-gains-limit B includes allowable business investment losses and the net capital losses of other years that the definition puts in B. The draft named only the investment-loss part.

### Derived rows (28), recomputed in recheck.py

Illustration sale, 2025, labelled as an example: proceeds $1,000,000 minus cost $200,000 = capital gain $800,000. One-half = taxable capital gain $400,000. Formula room with no prior claim is $625,000. With CNIL of zero the deduction is $400,000, income left is $0, and room left is $225,000, which is one-half of a further $450,000 of capital gains. With CNIL of $50,000 the cumulative limit and the deduction are $350,000, income left is $50,000, and room left is $275,000. Separately, $508,418 + $116,582 = $625,000. All 28 derived rows match those results. The chart pairs $1,275,000 / $637,500, $1,308,150 / $654,075, and $1,016,836 / $508,418 are exact halves; they are sourced, not derived, because the chart prints both sides.

## Checklist (both posts)

| # | Result |
|---|---|
| 1–5, 7–13, 15–19 | PASS |
| 6 | N/A (family core, not a money page) |
| 14 | MANUAL. Lighthouse is not run by the checklist. Neither post adds a script or an embed. |
| 20 | N/A (family core) |
| 2a, 4a | PASS, by cloud checker 2026-12-05 d (fresh), on 2026-12-05 |
| 6a | Recorded in each brief as not a money page. The script does not score 6a for family core. |

No WARN. No FAIL. A MANUAL item is not a failing item under CONTENT-QA.md. Both posts are PASS.

## Not verified

- Item 14 Lighthouse scores were not measured.
- Hero review was a full-size visual read, not a separate OCR pass. No lettering was visible.
- The live capital-gains post was read in the repo and was not re-fetched from the public site. It was not edited.
