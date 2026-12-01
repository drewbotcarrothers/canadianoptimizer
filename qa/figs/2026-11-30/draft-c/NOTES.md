# Draft C, 2026-11-30

Branch `draft-2026-11-30-c`. Both posts are family `core`, category Government Benefits, ebook `government-benefits-guide`.

The CPP post uses the government-benefits guide, not the retirement guide. `ebookForPost` maps every `government-benefits` subcategory, including `seniors-cpp-oas`, to `government-benefits-guide`. The post is an eligibility and application page. The retirement guide is the timing book. The live "how to apply for CPP" post uses the same end CTA.

Checklist (`qa/figs/2026-11-30/draft-c/checklist-report.md`): every item PASS except item 3 (figures left `unverified` for the fresh checker, on purpose), item 14 (Lighthouse, MANUAL), and N/A items 6 and 20. `npm run build:preview` and `npm run build` both exited 0. Sister fetch: latestmortgagerates.ca, makemoneyoptimizer.com, and savingoptimizer.com returned URLs; canadiancreditcardfinder.com failed (`fetch failed`). The check still ran against 1,769 sister URLs.

`verify.status` is `unverified` on every figure row. Do not treat these rows as matched.

## resp-grants-cesg-clb-canada

- Title: RESP Grants Explained: CESG, Canada Learning Bond and Provincial Grants
- Family: core. Subcategory: `family-child`.
- Words before Sources: 3,467 (above the 2,200–3,000 aim; the pattern table and the age-16 rule needed the extra length).
- Figures: 199 sourced, 33 derived, 15 example (247 rows). Formulas are in `model.py` and in each derived row's `verify.note`.
- Hero: yes. A child's navy backpack and a plain lunch bag on a wooden kitchen table, bright window, kettle and a plant. No text, logos, or money.
- Sources, all reviewed November 30, 2026:
  - Government of Canada, how much money can be added to an RESP (`estimating-amounts.html`)
  - ESDC Notice #1114, additional CESG brackets for calendar 2026
  - Canada Revenue Agency, RESP contributions (lifetime limit $50,000; grants excluded; 1% monthly excess tax)
  - Province of British Columbia, BCTESG ($1,200; apply from the 6th birthday until the day before the 9th birthday; no matching contribution)
  - Canada Revenue Agency, provincial education savings programs (names QESI and BCTESG only; no dollar rates on that page)

Unsure / not printed:

- Quebec's yearly QESI rate is not on the Canada.ca page, which states only the $3,600 lifetime maximum. Revenu Québec's English incentive page returned an error page when opened (saved as `pages/qesi.txt`). No yearly Quebec dollar is in the post.
- Saskatchewan: Canada.ca says SAGES has been suspended since January 1, 2018, with remaining grants converted to accumulated income on September 1, 2023. The short address on that page, `saskatchewan.ca/SAGES`, returned Page Not Found (`pages/sages.txt`).
- The post does not add the additional $50 or $100 on top of the $1,000 catch-up year. The estimating-amounts page describes catch-up as up to $1,000 (20% of contributions up to $5,000) and does not print a combined catch-up-plus-additional maximum.
- The B.C. page's HTML metadata says modified 2022-11-30. The eligibility sentences used are the ones on the page today. A stale FAQ line about RESP life (36 years) was not used.

Info gain: contribution-pattern table. $2,500 a year with no additional grant collects $7,200 on $36,000 of contributions. The same ceiling takes $30,000 of contributions when the $100 additional grant applies. A first contribution at 16, with neither age test met, collects $0 of CESG.

## cpp-survivor-benefit-canada

- Title: CPP Survivor's Pension and Death Benefit: Who Gets What
- Family: core. Subcategory: `seniors-cpp-oas`.
- Words before Sources: 3,764 (same note as above: the age table, the top-up, and the form list are the length).
- Figures: 129 sourced, 15 derived, 5 example (149 rows).
- Hero: yes. A bright kitchen, one wooden chair, one mug, snow outside the window. No people, text, or documents.
- Sources, all reviewed November 30, 2026:
  - Canada.ca, CPP survivor's pension
  - Canada.ca, CPP monthly payment amounts (July 2026 averages for new beneficiaries; maximums for benefits beginning in January 2026)
  - Canada.ca, CPP death benefit
  - Canada.ca, CPP benefits for children under 25
  - Justice Laws, Canada Pension Plan section 44 (consolidation says current to November 12, 2026, last amended October 31, 2026)

Published amounts used, not estimated:

- Survivor under 65: average $555.70, maximum $803.54.
- Survivor 65 and older: average $336.91, maximum $904.59.
- Our check: 60% of the January 2026 age-65 retirement maximum $1,507.65 is $904.59.
- Combined survivor and retirement at 65: average $1,086.16, maximum $1,531.56.
- Combined survivor and disability: average $1,372.71, maximum $1,756.14.
- Death benefit: basic $2,500 plus a possible top-up of $2,500 (maximum $5,000) for deaths on or after January 1, 2025, if the deceased never received a CPP or QPP retirement or disability benefit and no survivor is eligible. The payment table's maximum column is $2,500 and its average is $2,620.72, with a footnote for the additional $2,500.
- Children, 2026 flat rates: $307.81 under 18 or full-time 18 to 25; $153.91 part-time. A child can be paid at most two children's benefits.
- Contributor test, from section 44(3) and the death-benefit page: at least one third of the years in the contributory period and not less than 3 years, or at least 10 years.
- Back pay: 12 months (11 months plus the month of application). Survivor pension starts no earlier than the month after the death.

Unsure / not printed:

- The flat-rate portion inside the under-65 formula is not printed as its own dollar. The post does not reverse-engineer it.
- Maximums for a survivor pension that starts after January 2026 are not in the table. The page says maximums increase every month because of the enhancement. Those later maximums are not published here.
- The death-benefit page's My Service Canada Account steps tell the reader to select "Apply for Canada Pension Plan pension sharing," which does not match form ISP1200. The post points to ISP1200 and to the Canada Pension Plan section of the account, and says so. The survivor page's own click path ("Apply for Canada Pension Plan survivor's pension and children's benefits") is quoted.
- Quebec records that meet the death-benefit page's conditions go to Retraite Québec. CPP maximums are not pasted onto a QPP-only record.

Info gain: the age-and-situation table (published monthly figures, plus a year column that is 12 times the monthly maximum), the 60% check, and the document list.
