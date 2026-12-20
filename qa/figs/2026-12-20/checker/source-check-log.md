# Independent source check — 2026-12-20

Fresh check by a separate agent that did not write these posts. Every Sources URL was opened on December 20, 2026 (America/Toronto) with headless Chrome via Playwright. Collapsed sections and details were expanded. Page text, HTTP status and fetch time are under `pages/`. Fetch log: `fetch.log`.

`content/sisters.json` was absent, so the checklist ran without `--sisters`. Item 15 is WARN on every post for that reason.

No post was held. Checklist and `figures.mjs check --date 2026-12-20` passed for all 10.

## Verdicts

| Post | Verdict | Sources | Closest overlap |
|---|---|---|---|
| `hours-of-work-and-breaks-canada` | PASS | 4 | family-responsibility-leave-canada 1.6% |
| `family-responsibility-leave-canada` | PASS | 4 | domestic-or-sexual-violence-leave-canada 7.5% |
| `long-term-illness-leave-canada` | PASS | 3 | domestic-or-sexual-violence-leave-canada 5.7% |
| `domestic-or-sexual-violence-leave-canada` | PASS | 3 | family-responsibility-leave-canada 7.3% |
| `job-seeking-leave-canada` | PASS | 2 | domestic-or-sexual-violence-leave-canada 4.2% |
| `t2202-tuition-enrolment-certificate-canada` | PASS | 6 | tuition-tax-credit-canada 6.1% |
| `t5007-statement-of-benefits-canada` | PASS | 3 | t2202-tuition-enrolment-certificate-canada 2.9% |
| `rrsp-contribution-receipt-explained-canada` | PASS | 3 | t5013-partnership-income-slip-canada 2.6% |
| `t5013-partnership-income-slip-canada` | PASS | 3 | t5018-contract-payments-slip-canada 3.1% |
| `t5018-contract-payments-slip-canada` | PASS | 3 | t5013-partnership-income-slip-canada 2.9% |

All fetched Sources URLs returned HTTP 200. Figure stamps: sourced and derived rows `match`, checkedOn `2026-12-20`, verifier `fresh source checker 2026-12-20 (separate agent, not the writer)`. Example rows were left unstamped.

## Fixes

1. **Hours example arithmetic.** A shift from 7:00 a.m. to 4:00 p.m. is 9 hours at the workplace, not 8.5. The labelled week now ends at 3:30 p.m., so 8 hours of work plus a 30-minute unpaid eating period is 8.5 hours at the workplace. Daily rest is 15.5 hours (8.5 + 7). Weekly rest from Friday 3:30 p.m. to Monday 7:00 a.m. is 63.5 hours (8.5 + 24 + 24 + 7).
2. **Disclaimers.** Long-term illness and domestic or sexual violence leave said Alberta pages were read. Those posts cite Ontario, federal and British Columbia only. Job seeking leave cites Ontario only. Disclaimers now match the Sources lists.
3. **Family responsibility illustration.** “December 31” was not printed on the Ontario family responsibility page. The example now says unused days at the end of the calendar year do not carry over, which is what that page says.
4. **T2202 application fees.** The eligible tuition fees page says application fees qualify only if the student subsequently enrols. The post now uses that wording.
5. **T5007 line 25000.** The cited T5007, line 14400 and line 14500 pages do not print line 14700 or line 14600. That sentence was removed. The remaining instruction is the one those pages print: claim the same amount on line 25000.
6. **RRSP “ordinarily”.** The receipt page prints the ordinary dates and does not say they shift because the 60th day falls on a weekend. The inferred reason was removed.
7. **T5018 Summary.** Line 80, line 82, separate summaries per payroll account, and “no need to send either form” are printed on the T5018 Summary page, which was not in the draft Sources list. That page was fetched today (HTTP 200) and added to Sources, and the summary sentences now cite it.

## Derived arithmetic recomputed

- Hours: 15.5 and 63.5 as above. 50 − 40 = 10 hours over the federal standard week.
- Job seeking: 5 / 16 = 31.25%, written as about 31%.
- T2202 illustration: 3,200 + 3,000 = 6,200; 6,200 − 2,000 = 4,200.
- RRSP illustration: 4,000 + 2,000 = 6,000.
- T5018 illustration: 500 + 40 = 540; 13% of 540 = 70.20; 540 + 70.20 = 610.20.

## Checklist WARNs read

- Item 4 WARN on nine posts: first-person “I” appears only in FAQ question headings addressed to the reader. No invented experience, quote, or test.
- Item 15 WARN on all ten: sister-site list not supplied.

## Hero images

All ten heroes are 1024×1024, under 400 KB, JPEG data under the `.png` name. No banknotes or coins. No OCR tool was installed.

- Hours: break-room table, lunch, coffee, clock with no numerals. Distant street signs through the window are not readable.
- Family responsibility: adult giving a child water. Thermometer display is blank.
- Long-term illness: person resting with tea; Canadian flag outside; book spines show no readable titles.
- Domestic or sexual violence leave: person with keys and a bag. No text.
- Job seeking: two people carrying a moving box. A small box label is not readable.
- T2202: students on a campus path. Book cover has no readable text.
- T5007: person with a bandaged forearm. Hard-hat marks are scuffs, not lettering.
- RRSP: couple at a table with a blank envelope and closed laptop.
- T5013: two people shaking hands in a workshop. No readable text.
- T5018: construction framing. The dumpster shows a “W” mark and the words “WASTE SOLUTIONS”. Checklist item 13 still passed. The post was not held on that visual note.

## What was not verified

- Lighthouse / Core Web Vitals (checklist item 14, MANUAL).
- Sister-site duplicate check, because `content/sisters.json` was absent.
- OCR.
