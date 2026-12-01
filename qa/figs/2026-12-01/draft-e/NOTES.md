# Draft E, 2026-12-01

Drafter e. Posts dated 2026-12-01. Branch `draft-2026-12-01-e`. Not merged. `posts.ts` imports this part so the preview build and checklist can see the posts. `batch-2026-12-01.ts` was not created or edited.

Checklist (`qa/figs/2026-12-01/draft-e/checklist-report.md`): every item PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (Lighthouse MANUAL). Overlap 2.3% and 3.8%.

Canada.ca was fetched with headless Chrome DevTools (`Page.navigate`, document status from `Network.responseReceived`). `curl` to canada.ca returned HTTP 000 from this environment. Page text is under `pages/*.txt` with `pages/*.url`.

## cpp-disability-benefit-canada

- Title: CPP Disability Benefit: Who Qualifies, How Much and How to Apply
- Family: core. Subcategory: disability. Words before Sources: 3,881 (above the 2,200–3,000 aim; the grave-condition list and the four-program table are the extra length).
- Figures: sourced 89, derived 7, example 0. Derived arithmetic is in `model.py` (`1741.20 - 610.46 = 1130.74`, `1741.20 * 12 = 20894.40`).
- Hero: yes. Winter kitchen, wooden cane on a chair, mug and blank notebook. No people.
- Sources (reviewed December 1, 2026): CPP disability overview, eligibility, amount, apply, after you apply, receiving; CPP payment amounts; post-retirement disability; children's benefit; ESDC toolkit; reconsideration page; Social Security Tribunal homepage (linked from the reconsideration page; no dollar figure taken from it); Canada Pension Plan s. 42; CRA line 11400; Canada Disability Benefit amount and payments; CRA disability tax credit.

Unsure / do not smooth over:

- The amount page still labels the $1,236.32 average "as of October 2025". The overview and the payment-amounts table label the same dollar "July 2026". Both labels are reported. The payment-amounts page is the one used for the current pair.
- The receiving page's 2026 earnings table prints the middle cell as the characters `$7,400-$20,971.54.09`. The next row is `$20,971.45 or above`. The post quotes the cell as printed and does not repair it.
- The toolkit says the incapacity provision has a time limit after capacity returns and does not print that limit as a number of days.
- "Substantially gainful" in section 42 "has the meaning that may be prescribed." No dollar from the regulations is stated.

## oas-allowance-60-64-canada

- Title: The Allowance and Allowance for the Survivor: OAS Money at 60 to 64
- Family: core. Subcategory: seniors-cpp-oas. Words before Sources: 3,445.
- Figures: sourced 104, derived 14, example 12. Derived arithmetic is in `model.py` (combined ceilings $2,133.62 a month and $25,603.44 a year; annual ceilings; $8,000 example earnings produce a $1,500 / $125 reduction on the published 50-cent band).
- Hero: yes. Autumn bungalow porch, two chairs, teapot and two mugs, maple leaves. No people, no house numbers.
- Sources: OAS payment amounts (canonical URL, October to December 2026); Allowance overview, eligibility, amount, apply, receiving; Allowance for the Survivor overview, eligibility, apply, receiving; CRA line 14600.

Unsure / do not smooth over:

- January to March 2027 dollar maximums are not on the payment page. The page does say benefits will increase 0.4% that quarter. Those dollars are not estimated here.
- The Allowance and survivor receiving pages do not print a sentence that the payment converts to OAS on the 65th birthday. The age test is 60 to 64. The automatic conversion they do print is Allowance to Allowance for the Survivor when the spouse dies.
- CRA line 14600 names the GIS and "a spouse's allowance" in box 21. It does not use the words "Allowance for the Survivor" in the sentences read today. The survivor receiving page says you do not pay tax on that payment.
- The Allowance receiving page's sample cancellation letter uses the words "Allowance for Survivor" even on the Allowance page. The post tells the reader to name the benefit they actually receive.
- The employment rule is read as: up to $5,000 still leaves the full benefit, and earnings between $5,000 and $15,000 reduce it by 50 cents per dollar. The apply page does not print a worked example. The $1,500 and $125 figures are ours, on a labelled $8,000.
- Pat, Jordan and Sam, and the incomes $28,000, $18,000 and $8,000, are labelled examples.
