# Independent source check, 2026-12-04 part e

Checker: cloud checker 2026-12-04 e (fresh, not the drafter). Sources re-read 2026-12-04. Figures check and the 20-item checklist were re-run after the fixes below.

| Post | Verdict |
|---|---|
| first-time-home-buyers-tax-credit-canada | **PASS** |
| rrif-withdrawal-withholding-tax-canada | **PASS** |

No unresolved mismatch, dead source, or unsourced number remains. Checklist item 4 is WARN and item 14 is MANUAL. Neither is a FAIL. Items 6 and 20 are N/A.

## first-time-home-buyers-tax-credit-canada

**PASS.**

Figures: 44 sourced, 8 derived, 21 example. All 73 rows `verify.status = match` on 2026-12-04. Derived products were recomputed in `recheck.py` with integer arithmetic: 10,000 × 14.5% = 1,450 and 10,000 × 14% = 1,400.

Sources listed: 7. Six of them carry a numeric row (line 31270, Income Tax Act s. 118.05, the 2025 rate table, the 2026 rate table, Guide RC4028, Revenu Québec). Section 248 was read and has no number of its own: appropriate percentage is the lowest percentage in subsection 117(2). The Act consolidation is current to 2026-11-12 and was last amended on 2026-06-18.

Checklist: 16/20 PASS. Non-PASS: item 4 WARN, item 6 N/A, item 14 MANUAL, item 20 N/A. Agent checks 2a and 4a PASS. 6a is recorded in the brief as not a money page and is not scored for a core post.

### What was wrong, and what changed

1. The opening sentence attached 14.5 percent and 14 percent to the Act. The Act multiplies $10,000 by the appropriate percentage. It does not print the year's rate. The 2025 rate page, read today, shows a first bracket of 14.5% on income up to $57,375, with the footnote that the rate decreased from 15% to 14% on July 1, 2025. The 2026 rate page shows a first bracket of 14% on income up to $58,523. The lede now links $10,000 to section 118.05 and each rate to its CRA table. The credit dollars stay this page's arithmetic. The line 31270 address still serves the 2025 tax year (header: tax year 2025; claim up to $10,000 for a qualifying home acquired in 2025). A 2026 instruction page was not served. The post says so.

2. "That is the return filed in 2026" was not on the line 31270 page. The 2025 rate page says the 2025 return is filed in 2026. The sentence now cites that page.

3. Guide RC4028 says Revenu Québec "generally administers" the GST/HST, and that a rebate for a house in Quebec is filed with Revenu Québec. The draft dropped "generally." That word is back. The what's-new thresholds match the guide: 100% of the GST or the federal part of the HST on homes valued at or under $1 million, reduced between $1 million and $1.5 million, and none at $1.5 million or more. The Home Buyers' Plan sentence matches Revenu Québec: no Quebec withholding on an HBP withdrawal, up to $60,000. That sentence is only about withholding.

The four-year test, the disability rule, the split cap, the $10,000 / $5,000 history, "do not send supporting documents," and "provincial or territorial: not applicable" match the 2025 line 31270 page. Section 118.05(3) is $10,000 times the appropriate percentage. Subsection 118.05(4) caps the total at what one eligible person could claim.

### Item 4 WARN

Three first-person "I" tokens. "I have never owned anything" is a test the page rejects, not a claim that the author owned a home. "I owned a home six years ago. Can I claim?" is a question the reader asks. None is an experience claim, a quote, a test result, or a statistic.

### Hero

PASS. Brass key on the wooden step of a red-brick house with a red door. No text, lettering, screens, documents, coins, banknotes, people, or logos. 1024×1024 JPEG data in the `.png` name, 220 KB, IPTC `trainedAlgorithmicMedia` present. Topic link is a house key.

### Dead links

None. Every source returned a real page today. See the shared Revenu Québec note below.

## rrif-withdrawal-withholding-tax-canada

**PASS.**

Figures: 116 sourced, 5 derived, 63 example. All 184 rows match on 2026-12-04. Derived products, recomputed in `recheck.py`: 5+14=19, 10+14=24, 15+14=29, and 2,000 × 14.5% = 290. Illustration products checked the same way and left as labelled examples: 200,000 × 0.0528 = 10,560; 8,000 × 20% = 1,600; 8,000 × 10% + 8,000 × 14% = 1,920; gross 18,560; tax at the example 30% is 5,568, leaving 3,968 after the $1,600; tax at the example 20% is 3,712, leaving 2,112; the FAQ's $18,000 case at 30% is 5,400; the separate $4,000 at 10% is 400.

Sources listed: 12, and each one now carries at least one sourced row.

Checklist: 16/20 PASS. Same non-PASS pattern as the other post (item 4 WARN, item 6 N/A, item 14 MANUAL, item 20 N/A). 2a and 4a PASS.

### What was wrong, and what changed

The draft quoted CRA's 10/20/30 (Quebec federal 5/10/15) and Regulation 103's 7/13/20 "for any other province" as two unreconciled RRIF answers, including a worked row of $1,040 at 13%. That was a misreading of what subsection 103(4) applies to.

Read today, subsection 103(4) applies where an employer pays a lump sum to an employee who is resident in Canada, in lieu of the amount under section 102. The percentage depends on where the employee reports for work at an establishment of the employer:

| Payment | Quebec | Any other province | Canada beyond the limits of any province, or outside Canada |
|---|---|---|---|
| Not over $5,000 | 5% | 7% | 10% |
| Over $5,000, not over $15,000 | 10% | 13% | 20% |
| Over $15,000 | 15% | 20% | 30% |

Subsection 103(6), at paragraph (d.1), says that for the purposes of subsection (4) a lump sum includes a payment under the annuitant's RRIF during the annuitant's lifetime, other than the minimum. The percentage rule itself stays written as an employer paying an employee.

The rates a RRIF carrier is told to use are the CRA composite rates. The registered-plans FAQ lists 10% (5% Quebec) up to $5,000, 20% (10% Quebec) over $5,000, and 30% (15% Quebec) over $15,000, and calls them estimates. Guide RC4157(E) Rev. 26 states the same bands with the $15,000 ceiling included, calls them federal and provincial or territorial composite rates, and lists an amount above the RRIF minimum as one of those lump sums. Guide T4079 says to withhold on the excess paid in the annuitant's lifetime, not on the minimum, and points the payer to RC4157 for the rates. The post now says that, and the illustration uses only those CRA rates. The $1,040 row is gone. The 7/13/20 figures remain, attributed to the employer table, not as a second rate the guides tell a carrier to withhold. The FAQ heading still asks the reader's question ("I live outside Quebec...") and answers it with that split.

Subsection 103(5) does print the pension-income reduction: the lesser of $1,000 and the payment below the indexed paragraph 117(2)(a) threshold, then $727 up to $61,509, $615 up to $100,000, and $552 above $100,000. Those dollars are real. They reduce a subsection (4) payment. They are not in the FAQ's rate list or in RC4157's lump-sum bands. The illustration follows the guides and does not subtract them.

Revenu Québec, read today: no source deduction on the RRIF minimum; 14% on the excess of a single payment; "the usual method" on the excess of a periodic payment, with no flat percent printed for that method. The direct-transfer sentence was narrowed to what the page says: no withholding on a single payment transferred directly to another plan and not paid to the beneficiary.

Line 31400 is the 2025 page. The federal amount is the lesser of $2,000 and the chart for line 31400 on the Federal Worksheet. The text version of the chart, opened today, gives RRIF income on line 11500 no further condition at 65 or older, except a transfer to an RRSP, a RRIF, or an annuity. Under 65, the condition is receipt because a spouse or common-law partner died, with the same transfer exception. The draft's "at year-end" was stronger than that chart heading, so the sentence now follows the chart. A 2026 pension income amount is not on the page and is not stated. The separate "65 or older at year-end" reporting rule is on the receiving-income page (December 31). That row had been pointed at line 31400. It now points at the receiving-income page.

The age-70 limit on the 1/(90 − age) formula is on the prescribed-factor chart, not in the T4079 sentence that states the formula. That row was re-pointed to the chart. Age 71, all other RRIFs, is .0528 on the chart.

### Item 4 WARN

Two first-person "I" tokens, both in FAQ headings the reader asks: "if I ask" and "I live outside Quebec." Not an author experience claim.

### Hero

PASS. Two mugs on a wooden table by a snowy window, one empty and one full. No text, lettering, screens, documents, coins, banknotes, people, or logos. 1024×1024, 146 KB, IPTC `trainedAlgorithmicMedia` present. Topic link is the amount paid and the amount held back.

### Dead links

None. Playwright received HTTP 403 and a WAF error page from Revenu Québec (error code a64ae684798b32a5). A second fetch the same day returned the article. The saved text is that article, and the `.url` file records both attempts. Canada.ca pages and the Justice Laws pages returned HTTP 200.

## Shared notes

- Reviewed dates on both Sources lists, disclaimers, and captions say December 4, 2026. Verified rows have `asOf` 2026-12-04.
- `npm run build:preview` and `npm run build` both exited 0. Logs are in this folder. `node scripts/content/sisters.mjs` refreshed 1,969 sister URLs.
- Item 14 was not run in Lighthouse. Both posts add no scripts or embeds beyond the template.
- Heroes were not regenerated. Both passed the image rules on inspection.
- Section 248 and the receiving-income page were read in full enough to support the sentences that cite them. The 2026 line 31270 instructions and the 2026 pension income amount were not published on the pages those URLs served today, and neither post invents them.
