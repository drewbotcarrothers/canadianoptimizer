# Dec 12, 2026 batch: combined checklist (10 posts)

All ten posts PASS (manual items open). Figure rows are sourced / derived / example; every row has `verify.status = match` on 2026-12-12. Word counts are before Sources. Item 15 (no duplicate here or on 1,604 sister-site URLs) PASS for all ten.

| Part | Title | Slug / link after deploy | Subcategory | Words | Sourced / derived / example | Sources | Closest overlap | Checker result |
|---|---|---|---|---|---|---|---|---|
| a | Home Accessibility Tax Credit (HATC): What Qualifies in Canada | [`home-accessibility-tax-credit-canada`](https://canadianoptimizer.com/blog/home-accessibility-tax-credit-canada/) | Taxes / credits-deductions | 3,912 | 62 / 10 / 8 | 8 | 1.7% (downsizing-home-retirement-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| a | Northern Residents Deductions: Residency and Travel Amounts Explained | [`northern-residents-deductions-canada`](https://canadianoptimizer.com/blog/northern-residents-deductions-canada/) | Taxes / credits-deductions | 3,325 | 42 / 13 / 0 | 4 | 1.3% (tax-deductions-employees) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | RESP Withdrawals: How EAPs and PSE Payments Work | [`resp-withdrawals-eap-canada`](https://canadianoptimizer.com/blog/resp-withdrawals-eap-canada/) | Taxes / registered-accounts-tax | 4,010 | 84 / 20 / 17 | 11 | 2.9% (resp-accumulated-income-payment-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| b | RESP Accumulated Income Payments (AIP): Tax, Rules and RRSP Rollover | [`resp-accumulated-income-payment-canada`](https://canadianoptimizer.com/blog/resp-accumulated-income-payment-canada/) | Taxes / registered-accounts-tax | 3,279 | 65 / 20 / 23 | 7 | 3.6% (resp-withdrawals-eap-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | CPP Death Benefit: Who Gets It and How to Apply | [`cpp-death-benefit-canada`](https://canadianoptimizer.com/blog/cpp-death-benefit-canada/) | Government Benefits / seniors-cpp-oas | 3,683 | 71 / 0 / 0 | 6 | 6.8% (cpp-survivor-benefit-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| c | CPP Children's Benefit: Amounts, Age Limits and Student Rules | [`cpp-childrens-benefit-canada`](https://canadianoptimizer.com/blog/cpp-childrens-benefit-canada/) | Government Benefits / seniors-cpp-oas | 3,928 | 129 / 5 / 4 | 5 | 7.0% (cpp-survivor-benefit-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Executor Duties in Canada: A Step-by-Step Checklist | [`executor-duties-canada`](https://canadianoptimizer.com/blog/executor-duties-canada/) | Retirement / estate-legacy | 3,753 | 66 / 23 / 12 | 10 | 2.6% (final-tax-return-deceased-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| d | Power of Attorney in Canada: Property vs Personal Care by Province | [`power-of-attorney-canada-guide`](https://canadianoptimizer.com/blog/power-of-attorney-canada-guide/) | Retirement / estate-legacy | 2,728 | 18 / 1 / 0 | 24 | 0.6% (executor-duties-canada) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | Personal Line of Credit in Canada: How It Works and What It Costs | [`personal-line-of-credit-canada`](https://canadianoptimizer.com/blog/personal-line-of-credit-canada/) | Budgeting & Saving / debt-payoff | 4,012 | 78 / 0 / 59 | 7 | 1.0% (credit-card-grace-period-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |
| e | Car Loan vs Lease in Canada: How to Compare the Real Cost | [`car-loan-vs-lease-canada`](https://canadianoptimizer.com/blog/car-loan-vs-lease-canada/) | Budgeting & Saving / debt-payoff | 4,433 | 95 / 0 / 87 | 8 | 0.8% (cost-of-selling-a-house-canada, live) | PASS 17/20 (item 14 MANUAL, items 6 and 20 N/A) |

## Open notes from the checkers

- Northern residents: the 2026 daily amounts, 2026 standard amount and 2026 meal rate are not published on the pages read today. The post says "not published" and does not carry the 2025 amounts forward.
- Justice Laws returned HTTP 403 (browser check) for Income Tax Act s. 118.041 (checker a) and Canada Pension Plan Act s. 44 (checker c). The Acts are not cited as sources.
- Nunavut Powers of Attorney Act: legislation pages returned a Cloudflare interstitial (HTTP 403) to headless Chrome and curl; the same-day text was saved under `qa/figs/2026-12-12/checker-d/pages/` (the consolidation is current to February 17, 2013 and says it is not up to date). Yukon.ca loaded normally for checker d.
- The federal (ISED) vehicle-lease calculator returned HTTP 503; it is not a source and the post gives no money-factor conversion.
- The T1171 PDF body was not extracted (checker b); the T1171 HTML form page was read and the post quotes no rate from the PDF.
- Retraite Quebec paths and the CRA T4A(P) issuer URL returned 404; no QPP amount is given.
- Lighthouse was not run (item 14 MANUAL for all ten).
- Checker a also corrected the northern-residents figures in the older posts `missed-tax-credits` ($2,187 a year) and `tax-deductions-employees` ($11 or $16.50 and two months) to match CRA line 25500 for 2025.
- Checker d compared the CPP death benefit wording with part c (basic $2,500, top-up $2,500, maximum $5,000 for deaths on or after January 1, 2025): all match.

## Per-post checklist (from `content:check --date 2026-12-12 --out out --sisters content/sisters.json`)

| Post | Family | Words | Verdict | Fails |
|---|---|---|---|---|
| `home-accessibility-tax-credit-canada` | core | 3912 | PASS (manual items open) | — |
| `northern-residents-deductions-canada` | core | 3325 | PASS (manual items open) | — |
| `resp-withdrawals-eap-canada` | core | 4010 | PASS (manual items open) | — |
| `resp-accumulated-income-payment-canada` | core | 3279 | PASS (manual items open) | — |
| `cpp-death-benefit-canada` | core | 3683 | PASS (manual items open) | — |
| `cpp-childrens-benefit-canada` | core | 3928 | PASS (manual items open) | — |
| `executor-duties-canada` | core | 3753 | PASS (manual items open) | — |
| `power-of-attorney-canada-guide` | core | 2728 | PASS (manual items open) | — |
| `personal-line-of-credit-canada` | core | 4012 | PASS (manual items open) | — |
| `car-loan-vs-lease-canada` | core | 4433 | PASS (manual items open) | — |

### Home Accessibility Tax Credit (HATC): What Qualifies in Canada (`home-accessibility-tax-credit-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a table that places the Canada Revenue Agency's own renovation exampl…" |
| 2 | Answer first | PASS | answer 53 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":83,"rows":80,"missing":0,"sourced":62,"example":8,"derived":10,"unclassified":0,"sources":8};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest downsizing-home-retirement-canada 1.7% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 62 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/credits-deductions/ in first 150 words: yes; 9 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3912 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 a (fresh) 2026-12-12 The opening states the $20,000 cap and that the line page prints no rate. Each question heading (qualifying individual, who else can claim, dwelling, what qualifies, the cap and the rate, the labelled claim, medical expenses, how to claim, what this credit is not) and each FAQ answer opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 a (fresh) 2026-12-12 No invented quotes, tests, or first-person experience. The $8,600 invoice and the $1,247 and $1,204 results are labelled as an illustration and do not compute the Finance top-up. Byline is Andrew. |

### Northern Residents Deductions: Residency and Travel Amounts Explained (`northern-residents-deductions-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a labelled full-year illustration. A zone A resident of Yellowknife w…" |
| 2 | Answer first | PASS | answer 59 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":64,"rows":55,"missing":0,"sourced":42,"example":0,"derived":13,"unclassified":0,"sources":4};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest tax-deductions-employees 1.3% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 69 chars; query words matched 3/3 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/credits-deductions/ in first 150 words: yes; 6 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3325 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 a (fresh) 2026-12-12 The opening states zone A and zone B daily amounts for the 2025 tax year and the six-month rule. Each question heading (zones, six months, residency, the full-year illustration, travel, the standard amount, Form T2222, receipts) and each FAQ answer opens with the answer, including that 2026 daily amounts are not published. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 a (fresh) 2026-12-12 No invented quotes, tests, or first-person experience. The Yellowknife and Vanrena full-year results are labelled illustrations. 365 is the 2025 calendar, not a CRA day count. Byline is Andrew. |

### RESP Withdrawals: How EAPs and PSE Payments Work (`resp-withdrawals-eap-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "In this labelled example, an EAP of $8,000 in the 2025 tax year produces no federal tax, b…" |
| 2 | Answer first | PASS | answer 63 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":128,"rows":121,"missing":0,"sourced":84,"example":17,"derived":20,"unclassified":0,"sources":11};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest resp-accumulated-income-payment-canada 2.9% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 48 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/registered-accounts-tax/ in first 150 words: yes; 9 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4010 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 b (fresh) 2026-12-12 The paragraph under the hook states the EAP-versus-contribution answer. Each question H2 and each FAQ heading is followed by a direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 b (fresh) 2026-12-12 No invented quotes, tests, or first-person experience. Dollar examples are labelled illustrations. The hub phrase 'our registered-account tax rules' is the site link, not a personal claim. |

### RESP Accumulated Income Payments (AIP): Tax, Rules and RRSP Rollover (`resp-accumulated-income-payment-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "In this labelled 2026 example, a subscriber already inside the 20.5% federal bracket who t…" |
| 2 | Answer first | PASS | answer 60 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":115,"rows":108,"missing":0,"sourced":65,"example":23,"derived":20,"unclassified":0,"sources":7};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest resp-withdrawals-eap-canada 3.6% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 68 chars; query words matched 4/4 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/taxes/registered-accounts-tax/ in first 150 words: yes; 6 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Taxes \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3279 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: tax-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 b (fresh) 2026-12-12 The paragraph under the hook states the additional-tax and $50,000 answer. Each question H2 and each FAQ heading is followed by a direct answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 b (fresh) 2026-12-12 No invented quotes, tests, or first-person experience. The $10,000 comparison is labelled as an example. Mary’s figures are the CRA’s own illustration, attributed to that page. |

### CPP Death Benefit: Who Gets It and How to Apply (`cpp-death-benefit-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: the applicant order in one table, in the sequence the death-benefit p…" |
| 2 | Answer first | PASS | answer 67 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":75,"rows":71,"missing":0,"sourced":71,"example":0,"derived":0,"unclassified":0,"sources":6};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest cpp-survivor-benefit-canada 6.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 47 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/government-benefits/seniors-cpp-oas/ in first 150 words: yes; 8 posts linked; 7 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Government Benefits \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3683 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: government-benefits-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 c (fresh) 2026-12-12 Direct answer is 35 to 75 words. Each question H2 and each FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 c (fresh) 2026-12-12 No invented quotes, experience, tests, or review claims. The covering note is labelled as a template. |

### CPP Children's Benefit: Amounts, Age Limits and Student Rules (`cpp-childrens-benefit-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: a labelled example of one child under 18 who can qualify for a surviv…" |
| 2 | Answer first | PASS | answer 63 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":149,"rows":138,"missing":0,"sourced":129,"example":4,"derived":5,"unclassified":0,"sources":5};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest cpp-survivor-benefit-canada 7.0% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 61 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/government-benefits/seniors-cpp-oas/ in first 150 words: yes; 8 posts linked; 8 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Government Benefits \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3928 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: government-benefits-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 c (fresh) 2026-12-12 Direct answer is 35 to 75 words. Each question H2 and each FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 c (fresh) 2026-12-12 No invented quotes, experience, tests, or review claims. The two-parent household is labelled as an example. |

### Executor Duties in Canada: A Step-by-Step Checklist (`executor-duties-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "Worked dates for two 2026 deaths, using only the CRA rules above: an April 8 death with no…" |
| 2 | Answer first | PASS | answer 61 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":104,"rows":101,"missing":0,"sourced":66,"example":12,"derived":23,"unclassified":0,"sources":10};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest final-tax-return-deceased-canada 2.6% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 51 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/retirement/estate-legacy/ in first 150 words: yes; 10 posts linked; 8 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Retirement \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 3753 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: retirement-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 d (fresh) 2026-12-12 The opening paragraph states the January-October versus November-December final T1 rule and that OAS and CPP are payable for the month of death. Each question heading opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 d (fresh) 2026-12-12 No invented quotes, experience, tests or review claims. April 8, 2026 and December 9, 2026 are labelled example dates of death. |

### Power of Attorney in Canada: Property vs Personal Care by Province (`power-of-attorney-canada-guide`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "The 13 government sources do not share one title. Ontario prints two powers of attorney, B…" |
| 2 | Answer first | PASS | answer 62 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":19,"rows":19,"missing":0,"sourced":18,"example":0,"derived":1,"unclassified":0,"sources":24};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest executor-duties-canada 0.6% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 66 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/retirement/estate-legacy/ in first 150 words: yes; 6 posts linked; 4 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Retirement \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 2728 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: retirement-guide |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 d (fresh) 2026-12-12 The opening paragraph names the Ontario, British Columbia and Quebec documents. Each question heading opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 d (fresh) 2026-12-12 No invented quotes, experience or review claims. A personal-care name that was not on the Nunavut consolidation is left unstated. |

### Personal Line of Credit in Canada: How It Works and What It Costs (`personal-line-of-credit-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: an illustration, not a posted rate. A balance of $8,000 held for 30 d…" |
| 2 | Answer first | PASS | answer 72 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":143,"rows":137,"missing":0,"sourced":78,"example":59,"derived":0,"unclassified":0,"sources":7};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest credit-card-grace-period-canada 1.0% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 65 chars; query words matched 2/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/budgeting-saving/debt-payoff/ in first 150 words: yes; 9 posts linked; 5 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Budgeting & Saving \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4012 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 e (fresh) 2026-12-12 Direct answer is the opening paragraph. Each question H2 and FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 e (fresh) 2026-12-12 No invented quotes, experience, tests, or review claims. The 7.25% prime is the FCAC sample dated July 23, 2024. The $8,000 interest figures are a labelled illustration. |

### Car Loan vs Lease in Canada: How to Compare the Real Cost (`car-loan-vs-lease-canada`, 2026-12-12)

| # | Check | Result | Detail |
|---|---|---|---|
| 1 | Information gain visible | PASS | "What this page adds: an illustration, not a quote. Pre-tax price $30,000, residual $18,000…" |
| 2 | Answer first | PASS | answer 70 words; 0 question H2s not opened by a paragraph |
| 3 | Figures sourced and re-verified | PASS | {"numbers":184,"rows":182,"missing":0,"sourced":95,"example":87,"derived":0,"unclassified":0,"sources":8};  |
| 4 | No invented claims | PASS | 0 first-person "I", 0 blockquotes (check each is Andrew's own words or an official quote) |
| 5 | Not a clone (5-gram overlap < 30%) | PASS | closest cost-of-selling-a-house-canada 0.8% |
| 6 | Evidence-first money page | N/A | family core |
| 7 | Affiliate disclosure and rel=sponsored | PASS | 0 offer markers (0 live; renderer adds the disclosure above the first), 0 hand-written affiliate links |
| 8 | Advice and tax-year lines | PASS |  |
| 9 | Natural title and slug | PASS | 57 chars; query words matched 1/2 |
| 10 | Article schema | PASS | BlogPosting ok; BreadcrumbList 4 items; HowTo none |
| 11 | Canonical, sitemap, indexable | PASS | canonical self; sitemap yes; noindex false |
| 12 | Internal links (hub early, 3 out, 3 in) | PASS | hub /category/budgeting-saving/debt-payoff/ in first 150 words: yes; 7 posts linked; 6 posts link here; broken: none |
| 13 | Images | PASS |  |
| 14 | Core Web Vitals budget | MANUAL | Lighthouse is not run by this script; the post adds no scripts or embeds beyond the template |
| 15 | No duplicate here or on sister sites | PASS | checked against 1604 sister-site URLs |
| 16 | Byline "Andrew" only | PASS | author "Andrew"; footer "Published: December 12, 2026 \| Category: Budgeting & Saving \| Author: Andrew" |
| 17 | /how-we-use-ai/ live and linked | PASS | page true, footer true, about true |
| 18 | Length ≥ 2000 words (core) | PASS | 4433 words before Sources |
| 19 | en-CA, date guard, live ebook | PASS | end CTA: none (category has no book) |
| 20 | Pilot gate | N/A | family core |
| 2a | Agent: answers read as answers | PASS | agent: cloud checker 2026-12-12 e (fresh) 2026-12-12 Direct answer is the opening paragraph. Each question H2 and FAQ opens with the answer. |
| 4a | Agent: no invented quotes or experience | PASS | agent: cloud checker 2026-12-12 e (fresh) 2026-12-12 No invented quotes, experience, or dealer rates. FCAC's $25,000 table and Revenu Québec's lease table are cited as those pages' examples. The $30,000 comparison is a labelled illustration, not a money factor. |
