# Independent source check, part c, 2026-12-12

Checker: cloud checker 2026-12-12 c (fresh, not the drafter).
Branch: `check-2026-12-12-c`. Posts checked: `cpp-death-benefit-canada`, `cpp-childrens-benefit-canada`.
Pages were opened on December 12, 2026 with headless Chrome (`google-chrome-stable --dump-dom`). Text and `.url` files are in `pages/`. `curl` to `www.canada.ca` completes TLS and then does not return an HTTP status (recorded as `000`). The Chrome body is what was read. Retraite Québec URLs returned HTTP 200 to `curl`.

Arithmetic for derived and example totals is in `recheck.py` (integer cents, not the drafter's `model.py`). `recheck.py` printed PASS. `node scripts/content/figures.mjs check <slug> --date 2026-12-12` printed PASS for both slugs (`figures-check.log`).

## cpp-death-benefit-canada — PASS

Checklist verdict: **PASS (manual items open)**. 17 of the 20 items PASS. Item 14 is MANUAL. Items 6 and 20 are N/A. No WARN. No FAIL.

Figures: 71 sourced, 0 derived, 0 example. 71/71 `verify.status` match, `checkedOn` 2026-12-12, `asOf` 2026-12-12. Distinct sources in the Sources list: 6.

Hero: PASS. `public/images/blog/cpp-death-benefit-canada.png` is a 1024×1024 JPEG stored under the `.png` name, 239 KB, XMP `trainedAlgorithmicMedia` present. Full-size view: a snow-covered Canadian bungalow, spruce, a plain wreath on the door. No text, numbers, screens, documents, coins, banknotes, logos, or people.

### What was checked and left as printed

Read today from the Canada.ca death-benefit page (page date on the document: 2026-12-01): basic $2,500, possible top-up $2,500, maximum $5,000, for deaths on or after January 1, 2025. Contributory test: one-third of calendar years in the base period but no less than 3, or 10 calendar years. Applicant order and the "should apply within 60 days" line. Online label "Apply for Canada Pension Plan pension death benefit." Paper form ISP1200. About 6 to 12 weeks. The three Retraite Québec contact cases. Contributions under both plans are combined when a death benefit is calculated. Amounts can be less if a social-security agreement is needed. Reconsideration is offered with no day-count on that page, and the post still does not invent one.

Read today from the payment-amounts page (page date 2026-09-29): death-benefit average for new beneficiaries (July 2026) $2,620.72, maximum column $2,500.00, footnote for an additional $2,500. The footnote and the death-benefit page do not use the same words. The post quotes both and does not merge them into one test. $2,500 + $2,500 = $5,000, and the death-benefit page already prints $5,000, so that figure stays sourced rather than derived.

Read today from the CRA death-benefits page and the line 11400 page (both page date 2026-01-20). Line 11400 is written for benefits received in the 2025 tax year. Box 18 is the death benefit, already inside box 20. Not on the final return. Estate on a T3 (line 12) or a beneficiary on line 13000, in the cases that page sets out. Not eligible for the $10,000 employer exemption. The narrow non-taxable funeral case is still stated as the CRA states it.

### Mismatches fixed

- The posts had no QPP dollar because the drafter's Retraite Québec URLs 404. Those old URLs still 404 today (`pages/rq-old-1.url`, `pages/rq-old-2.url`). Live pages read today print a maximum QPP death benefit of $2,500: the 2026 figures page (`$2500` under the 2026 single-payment heading) and the death-benefit page ("maximal amount of 2 500 $"). Both are now cited. The federal $5,000 maximum is not applied to that QPP figure.
- "A spouse does not jump the queue while an executor is able to file" was stronger than the page. The page moves on when no estate exists or the executor has not applied. The sentence now says that.
- "A pension paid from Quebec" was wider than the page. It now names a QPP retirement pension, disability benefit, or post-retirement disability benefit.
- Figure rows were unstamped. Every row is now `match`.

### Dead links and pages not cited

- `https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4a-information-payers/t4a-slip/t4ap-statement-canada-pension-plan-benefits.html` rendered as "Not Found - Canada.ca" (`pages/cra-t4ap.txt`). It is not in the Sources list. Box 18 is taken from the live line 11400 page.
- `https://laws-lois.justice.gc.ca/eng/acts/C-8/section-44.html` returned HTTP 403 and a browser-check page (`pages/jl-s44.txt`). The Canada Pension Plan Act is not cited. Not citing it is not treated as a failure.
- The two old Retraite Québec paths above are dead and are not cited.

### Checklist notes

| # | Result | Why |
|---|---|---|
| 5 | PASS | Closest post `cpp-survivor-benefit-canada`, 6.8%. Shared 8-word phrases are the official ones (deaths on or after January 1, 2025; executor named in the will; no estate or the executor has not applied). No pasted paragraph. |
| 6 | N/A | Not a money page. |
| 14 | MANUAL | Lighthouse is not run by the script. The post adds no scripts or embeds. |
| 15 | PASS | 1,604 sister-site URLs. Topic overlap is allowed. |
| 19 | PASS | Ebook CTA is `/ebooks/government-benefits-guide/`, which has a sales page and a live Stripe payment link. |
| 20 | N/A | Family `core`. |

## cpp-childrens-benefit-canada — PASS

Checklist verdict: **PASS (manual items open)**. Same pattern: 17 PASS, item 14 MANUAL, items 6 and 20 N/A. No WARN. No FAIL.

Figures: 129 sourced, 5 derived, 4 example. 138/138 match. `asOf` 2026-12-12 on every row, including the example rows that had been blank. Distinct sources: 5.

Derived, recomputed in `recheck.py`: $307.81 × 12 = $3,693.72; $153.91 × 12 = $1,846.92; $307.81 / 2 = $153.905, which half-up rounds to the $153.91 the page prints.

Example, labelled "Example: one child, two contributors, 2026 flat rates" and again in the FAQ as "the example on this page": $307.81 + $307.81 = $615.62 a month, × 12 = $7,387.44. The children's page does not print a combined amount.

Hero: PASS. `public/images/blog/cpp-childrens-benefit-canada.png` is 1024×1024, 136 KB, XMP `trainedAlgorithmicMedia` present. Full-size view: a winter kitchen, a student with a backpack and a younger child drawing. Hands and faces look natural. The drawing has no readable letters or numbers. No screens with text, documents, coins, banknotes, or logos.

### What was checked and left as printed

Read today from the children's-benefit page (page date 2026-11-23): 2026 maximums $307.81 under 18, $307.81 full-time at 18 to 25, $153.91 part-time at 18 to 25. One 2026 column. Flat rate adjusted annually. A child can be paid a maximum of 2 children's benefits. Relationship test, contributor statuses, back pay of 12 months counted as 11 months plus the application month, payee rows, forms ISP-1152, ISP-1151 section F, ISP-1300, ISP-1402, illness certificate ISP-1403. Students 18 to 25 already receiving a benefit are converted once Service Canada is told of the death, if the other requirements are still met. A child under 18 needs an application. The post keeps that condition.

Read today from the payment-amounts page: the three children's rows show $307.81, $307.81, and $153.91 as both the July 2026 average and the maximum. The general note says table maximums are for benefits beginning in January 2026 and rise monthly because of the enhancement. The children's page does not print a second 2026 dollar, and the July average equals the maximum on each children's row. No later-month children's dollar was added.

Line 11400, 2025 tax year: box 17 is the child benefit, already inside box 20, and it is the child's income even if a parent received the payment. The $300 lump-sum paragraph does not name the children's benefit, and the post does not extend it.

### Mismatches fixed

- QPP amounts added from pages read today. The 2026 figures page prints an orphan's pension of $307.81 a month and a pension for a disabled contributor's child of $97.74 a month, with monthly maximums updated on 1 January 2026. The English disabled-contributor's-child page states $97.74 a month in 2026 per child under 18, and says a child who already receives an orphan's pension or that pension cannot receive a second one. The post states those figures as QPP amounts and does not apply the CPP cap of 2 to them.
- "A child who arrives in the household only after 21 does not meet that sentence" was wider than the page. The before-21 limit is on the adoption test and the decision-making test. The natural-child test has no age-21 limit on the page. The sentence now says that.
- "Direct deposit is the method the page prefers" was stronger than the page. It now uses the page's words: fastest, easiest, and most secure.
- The paper form was written ISP1300. The children's page prints ISP-1300. The table now says ISP-1300. The age 18 in that row was re-keyed and sourced back to the children's page.
- Figure rows were unstamped. Every row is now `match`.

### Dead links and pages not cited

Same T4A(P) 404 and same Justice Laws browser check as the death-benefit post. Neither URL is cited here. The old Retraite Québec 404s are not cited. The live figures page and the live disabled-contributor's-child page are.

### Checklist notes

| # | Result | Why |
|---|---|---|
| 5 | PASS | Closest post `cpp-survivor-benefit-canada`, 7.0% (the drafter measured 7.4% before the QPP paragraphs). Shared phrases are the official rates and the disability-benefit name. Under the 30% gate. |
| 6 | N/A | Not a money page. |
| 14 | MANUAL | Lighthouse is not run by the script. The post adds no scripts or embeds. |
| 15 | PASS | 1,604 sister-site URLs. Topic overlap is allowed. |
| 19 | PASS | Same Government Benefits Guide CTA. |
| 20 | N/A | Family `core`. |

## Commands

- `npm ci` exit 0 (`npm-ci.log`).
- `npm run build:preview` exit 0 (`build-preview.log`).
- `node scripts/content/sisters.mjs` exit 0, four sister sitemaps (`sisters.log`). `content/sisters.json` is gitignored.
- `npm run content:check -- --date 2026-12-12 --out out --sisters content/sisters.json --report qa/figs/2026-12-12/checker-c/checklist-report.md` exit 0.
- `npm run build` exit 0 (`build.log`).

## Not verified

- Lighthouse (checklist item 14).
- The text of the Canada Pension Plan Act. Justice Laws did not serve the section.
- An HTTP status code from `curl` for `www.canada.ca`. The pages were read from Chrome. The T4A(P) URL is the one Chrome rendered as Not Found. The four Canada.ca pages used as sources rendered with their real titles and the page dates named above.
