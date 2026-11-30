# Independent fact check, 2026-11-30 part c

Fresh check. This pass did not draft the posts. Every URL in each Sources list, plus the Saskatchewan short address and the Revenu Québec incentive pages, was opened on November 30, 2026 (America/Toronto). Page text, final URL, HTTP status and fetch time are under `qa/figs/2026-11-30/checker-c/pages/`. Canada.ca and Revenu Québec were opened in headless Chrome. The B.C. grant page returned an empty response to Chrome and HTTP 200 to curl; the curl body is the text on file. Derived arithmetic is in `recheck.py` (not the drafter's `model.py`). `node scripts/content/figures.mjs check --date 2026-11-30` passed for both posts (`figures-check.txt`).

## Verdicts

| Post | Verdict | Sourced | Derived | Example | Distinct sources |
|---|---|---|---|---|---|
| RESP grants (CESG, CLB, provincial) | **PASS** | 215/215 match | 33/33 match | 15/15 labelled | 7 in the Sources list, all HTTP 200; 6 of them carry figure rows |
| CPP survivor's pension and death benefit | **PASS** | 130/130 match | 16/16 match | 5/5 labelled | 5, all HTTP 200 |

No unresolved mismatch. No figure left unsourced. No cited source is dead. `saskatchewan.ca/SAGES` is a 404 and is not the source of the cancellation claim.

## resp-grants-cesg-clb-canada

Sources re-read today:

- estimating-amounts (HTTP 200). Basic CESG is 20% of the first $2,500, $500 in a full year, lifetime $7,200, through the end of the year the beneficiary turns 17. Catch-up is 20% of contributions up to $5,000, which the page says can be $1,000 of CESG in that calendar year. The page does not print a catch-up year that stacks the additional grant on top of that $1,000. The 2026 chart columns are "Less than $58,523," "Between $58,523 and $117,045," and "More than $117,045," with additional amounts $100, $50, and not eligible, yearly totals $600, $550 and $500, and $7,200 in every lifetime column. CLB is $500 then $100 a year through age 15, lifetime $2,000, retroactive, requestable until the day before 18 by the caregiver and until the day before 21 by the young person. The July 1, 2026 to June 30, 2027 table is 1 to 3 children at or under $58,523, 4 children under $66,036, 5 children under $73,577. Ages 16 and 17 need $2,000 contributed and not withdrawn, or $100 in any four earlier years, before the end of the year the child turns 15. B.C. is a one-time $1,200 for a child aged 6 to 8. Quebec's lifetime maximum on that page is $3,600, with no yearly rate. The adjusted-income definition (line 23600, minus UCCB and RDSP income received, plus those amounts repaid) is in the page's definitions block.
- Notice #1114 (HTTP 200), for calendar 2026: $0 to $58,523 at 20% additional CESG, greater than $58,523 but not more than $117,045 at 10%, on the first $500 or less. Basic CESG stays 20%. Exactly $58,523 is inside the 20% band. The chart's first column is "Less than $58,523," so the post tells a family on the boundary to use the notice.
- CRA RESP contributions (HTTP 200): no annual limit for 2007 and later years, lifetime $50,000, Canada Education Savings Act payments and designated provincial programs excluded, 1% per month, due in 90 days on Form T1E-OVP, withdrawn excess still counts, contributions and interest on borrowed money not deductible.
- B.C. BCTESG (curl HTTP 200; Chrome got `ERR_EMPTY_RESPONSE`). $1,200. Apply from the 6th birthday until the day before the 9th birthday. Parent or guardian and child resident in B.C. at application, each with a SIN. No matching contribution. A second plan is what the page tells families whose promoter does not offer it. Canadian Forces members posted overseas who are normally B.C. residents still qualify. The page's own "last updated" line says November 30, 2022. The sentences used are the ones on the page today.
- CRA provincial page (HTTP 200): names the Quebec incentive and the B.C. grant only. No dollar rates and no Saskatchewan grant.
- Revenu Québec, determining the QESI amount (HTTP 200): 10% of the year's net contributions, up to $250; since 2008, accumulated rights can add up to another $250, and the basic amount cannot exceed $500; an additional amount of up to $50 calculated from family income; cumulative maximum $3,600; paid once a year in May after the provider requests it within 90 days of year-end. That page does not print the income brackets for the $50, so the post does not state them.
- ESDC Notice #966 (HTTP 200), dated October 03, 2022: subscribers are no longer able to apply for SAGES. On September 1, 2023 promoters must convert all SAGES held in RESPs into accumulated income.

### Mismatches fixed

- The draft's January 1, 2018 suspension date, the "wound down" wording, and the claim that remaining SAGES is paid out as an educational assistance payment were not on the visible estimating-amounts page. They sit in an HTML comment (`pages/amounts-sages-comment.txt`). That comment is not a published source. The Saskatchewan short address printed inside that comment, `saskatchewan.ca/SAGES`, returned HTTP 404 today. The post now rests the cancellation on live Notice #966 and quotes that notice: no longer able to apply, and the September 1, 2023 conversion to accumulated income. The 2018 date is not stated, because no live page opened today stated it. Notice #966 mentions an earlier Notice #941, and that notice was not linked from the bulletin index.
- The draft said Revenu Québec's English incentive page returned an error on November 30, 2026, and that no yearly Quebec amount was published. The landing page returned HTTP 200 today and does not print a dollar. The "Determining the QESI Amount" page also returned HTTP 200 and does print the yearly rules above. The post now states those rules and still does not invent income brackets for the extra $50.
- The chart sentence now uses the page's column headings, including "Less than $58,523" and "More than $117,045." The extra $100 or $50 is described as the amount on a full $500. A smaller contribution gets the percentage of what was contributed, which is the notice's "first $500 or less."
- "Not paid on an empty plan" now follows the page: the grant is paid only when a contribution is made. "Not the birthday" now follows the page's calendar-year list. "Posted abroad" is now "posted overseas," which is the B.C. page's wording.
- The figure for "the federal summary says the same $1,200" is sourced to estimating-amounts, the page that says it. The B.C. page remains the source for the $1,200 the province pays and for the birthday window.

Derived totals were recomputed in `recheck.py` from those rates: $36,000, $30,000, $32,500, $15,000, $7,000, $7,150, $7,200, $3,000, $4,200, $6,000, $2,000, $200, $50, $1,000, and the zero CESG when neither age test is met. They match the post.

## cpp-survivor-benefit-canada

Sources re-read today, all HTTP 200:

- Payment amounts, page dated 2026-09-29. For new beneficiaries in July 2026: survivor under 65 average $555.70, survivor 65 and older average $336.91, combined survivor and retirement at 65 average $1,086.16, combined survivor and disability average $1,372.71, death benefit average $2,620.72. Maximums for benefits beginning in January 2026: survivor under 65 $803.54, survivor 65 and older $904.59, retirement at 65 $1,507.65, combined retirement $1,531.56, combined disability $1,756.14, death benefit column $2,500.00. Children's flat rates are both the average and the maximum: $307.81, $307.81, and $153.91. The footnote gives the additional $2,500 when there is no retirement or disability pension and no survivor. The note says maximums increase every month because of the enhancement. Later 2026 maximums are not in the table, and the post does not invent them.
- Survivor page, dated 2026-11-23. Spouse or common-law partner. Separated legal spouse only if there is no common-law partner. Common-law is "a person of either sex" for at least 1 year. Credit split received and approved in January 2025 or later blocks a separated legal spouse, unless they reunited for 12 months or more immediately before the death. Remarriage rule changed in 1987; the pension continues if you remarry; only the larger survivor's pension is paid if widowed more than once. At 65 or older, with no other CPP benefit, 60%. Under 65, a flat rate plus 37.5%. The flat-rate dollar is not printed, and the post does not invent it. Combined benefits are not necessarily the sum. The caps are the maximum disability pension and the maximum retirement pension. Only the largest flat rate is paid. The enhancement is added and is not subject to those maximums. Back pay is 12 months (11 plus the month of application). The pension starts at the earliest the month after the death. First payment about 6 to 12 weeks. Online path: "Apply for Canada Pension Plan survivor's pension and children's benefits." Paper form ISP1300.
- Death benefit, dated 2026-11-23. The qualifying test is one third of the calendar years in the contributory period for the base CPP, but no less than 3 calendar years, or 10 calendar years. For deaths on or after January 1, 2025: basic $2,500 plus a possible top-up of $2,500, maximum $5,000, only if the deceased never received a CPP or QPP disability benefit, post-retirement disability benefit or retirement pension, and no survivor is eligible. Amounts can be less if a social-security agreement is needed. Executor should apply within 60 days. Payment order matches the page. Quebec conditions match the page. The online steps say to select "Apply for Canada Pension Plan pension sharing." The paper form on the same page is ISP1200. The post now quotes that label and names ISP1200. It does not tell the reader to follow the pension-sharing label as if it were the death-benefit form.
- Children's benefits, dated 2026-11-23. Two benefits. 2026 maximums $307.81, $307.81 and $153.91. A child can be paid a maximum of 2 children's benefits. Relationship and school rules match the page, including the disabled-contributor branch that continues after a disability benefit converts to a retirement pension at 65, and the rule that eligibility ends if that contributor is 65 or older and the child stops school. Forms ISP1300 / ISP-1300, ISP-1402, ISP-1152, and section F of ISP-1151 match the pages. Back pay is the same 12 months. The page says the benefit stops if a completed school attendance form is not sent when the student returns to school. The post says that, and no longer says a stopped payment is "often" a missed school year.
- Canada Pension Plan section 44. The consolidation line is "Act current to 2026-11-12 and last amended on 2026-10-31." The post spells those same days. After 2018, a survivor's pension is paid where the contributor met the minimum qualifying period. Subsection 44(3) is the one-third test (not less than three years) or ten years, and the one-third count leaves out some months after the year the contributor reaches 65 when earnings were at or under the basic exemption. The post now says that. The death-benefit page's plain-language test does not include that exclusion, and the post says so.

`recheck.py` recomputed 60% of $1,507.65 as $904.59, and the annualized maximums and averages, the two-child total $615.62, the spouse-plus-child illustration total $1,111.35, the children's annualized flat rates, and $2,500 + $2,500 = $5,000. They match the post. The $1,000 and $600 figures are inside sentences that call them an illustration.

### Mismatches fixed

- "The combined benefit is not the two statements added together" was stronger than the page. The page says the combined benefit is not necessarily the sum. The post now says that.
- The sentence that told the reader to quote the combined averages as benefits beginning in January 2026 mixed the July 2026 averages with the January 2026 maximums. Maximums are January 2026 starts. Averages are new beneficiaries in July 2026.
- The death-benefit click path now uses the page's words: select "Apply for Canada Pension Plan pension sharing," and the paper form is ISP1200.
- The hook no longer says the three payments have three applications. A child of the deceased who is under 18 is on the same form as the survivor's pension.
- "OAS, which is often automatic" was not on these pages and is removed.
- The FAQ top-up now includes a post-retirement disability benefit, which the death-benefit page lists alongside a disability benefit and a retirement pension.
- The contributor test now includes the section 44(3) exclusion of some months after age 65, and it says the death-benefit page's plain language does not.

The published dollar amounts in the draft matched the payment table. None of those dollars changed.

## Checklist

`npm run build:preview` exited 0 (`build-preview.log`). `node scripts/content/sisters.mjs` exited 0 (`sisters.log`): canadiancreditcardfinder.com 199, latestmortgagerates.ca 115, makemoneyoptimizer.com 474, savingoptimizer.com 1,183. The checklist ran against 1,967 sister URLs. `npm run build` exited 0 (`build.log`).

Each post is 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No FAIL. No WARN. Agent checks 2a and 4a are PASS. Item 6a is recorded in the brief as not a money page; the script does not print a 6a row unless the page is a money page, and item 6 is N/A.

| # | Result | Why it is not a straight PASS |
|---|---|---|
| 6 | N/A | Not a money page. No offers. |
| 14 | MANUAL | Lighthouse is not run by the checklist. The posts add no scripts. |
| 20 | N/A | Family is `core`, not a programmatic family. |

## Dead links

- `https://www.saskatchewan.ca/SAGES` returned HTTP 404 (final URL `https://www.saskatchewan.ca/page-not-found?item=%2fsages...`) at 2026-11-30T07:38:58-05:00. The post says that address returned Page Not Found. The cancellation facts are cited to Notice #966, which returned HTTP 200.
- The B.C. URL is live. Headless Chrome received `net::ERR_EMPTY_RESPONSE`. Curl then received HTTP 200 and 259,497 bytes at 2026-11-30T07:41:06-05:00.

## Heroes

Both `public/images/blog/<slug>.png` files are JPEG data under the `.png` name, 1024×1024, and carry IPTC `DigitalSourceType` `trainedAlgorithmicMedia`.

- RESP: 154.1 KB. A child's navy backpack and a plain lunch bag on a wooden kitchen table. No text, logos, money, documents, hands or faces. The scene is a school kit, which fits an education-savings grant. **Pass.**
- CPP survivor: 165.1 KB. One wooden chair, one mug, snow outside a kitchen window. No text, logos, money, documents, people, hands or faces. The empty place is the household after a death, which is the post's subject. **Pass.**

## What was not verified

- Lighthouse (checklist item 14).
- Notice #941. Notice #966 says that earlier notice told promoters Saskatchewan intended to cancel SAGES. It was not in the links opened from the bulletin index, so the draft's January 1, 2018 date was removed rather than repeated.
- Family-income brackets for Quebec's extra $50. The determining-the-amount page does not print them.
- Bright Data search did not accept this session's credentials. The SAGES notice was found on the live ESDC bulletin index instead.
