# Draft E, 2026-12-02

Drafter e. Posts dated 2026-12-02. Branch `draft-2026-12-02-e`. Not merged. No pull request.

`posts.ts` imports `batch20261202EPosts` so the preview build and the checklist can see the posts. `batch-2026-12-02.ts` was not created or edited. `src/lib/site.ts` was not edited.

Checklist (`qa/figs/2026-12-02/draft-e/checklist-report.md`): every item PASS except item 3 (figures left `unverified` for the fresh checker) and item 14 (Lighthouse MANUAL). Overlap 2.0% and 2.7%. `npm run build:preview` and `npm run build` both exited 0. Sister list: `node scripts/content/sisters.mjs` (1,968 URLs).

Canada.ca and Justice Laws were fetched with headless Chrome `--dump-dom`. `curl -I` to canada.ca returned HTTP 000 from this environment. Page text is under `pages/*.txt` with `pages/*.url`. Arithmetic is in `model.py`.

## cpp-pension-sharing-spouses-canada

- Title: CPP Pension Sharing: How Spouses Can Split Their Retirement Pensions (68 characters)
- Family: core. Subcategory: cpp-oas-timing. Words before Sources: 4,398. That is above the 2,200–3,000 aim. The extra length is the statute's three joint periods, the start-date conflict with the public page, and the three-way contrast with Form T1032 and credit splitting. It is not a second timing article.
- Figures: sourced 84, derived 29, example 12. `verify.status` is `unverified` on purpose.
- Hero: yes. Two empty wooden chairs, two mugs and a teapot in a kitchen, snow and spruce through the window. No people, no text.
- Sources (reviewed December 2, 2026): Service Canada pension sharing; Canada Pension Plan s. 65.1 (Act current to 2026-11-12, last amended 2026-10-31); CPP amount page; when-to-start page; credit-splitting page; CRA pension income splitting; CRA 2026 federal brackets; CRA line 11400 (2025 benefits).

Worked example, labelled on the page and in the disclaimer: Alex $1,200 a month, Blake $400, 360 months together inside a 480-month joint period, the other two portions in s. 65.1(9) set to zero. Each assigns 50% of 360/480. After sharing, Alex $900 and Blake $700, combined still $1,600. Example taxable incomes $80,000 and $30,000. Moving $3,600 a year from the 2026 federal 20.5% band to the 14% band cuts federal tax by $234. Provincial tax is not calculated.

Unsure / do not smooth over:

- The pension-sharing page says sharing starts as soon as the application is approved and cannot be backdated. Subsection 65.1(10) says the assignment commences the month following approval. Both sentences are in the post.
- The mail block on the pension-sharing page names ISP1300, the survivor's pension and children's benefits application, and a deceased contributor's social insurance number. That does not describe two living spouses. The post tells the reader to use the online application named on the page ("Apply for Canada Pension Plan pension sharing") and not to file ISP1300 for this purpose. The cancellation form the same page names is ISP1014.
- When sharing involves both CPP and QPP, the public page adds a legal-separation month. Subsection 65.1(11), as read today, does not print that branch as its own bullet.
- "Period of cohabitation" has the prescribed meaning. Section 65.1 does not print the regulation. Paragraphs 49(c) and (d) are named and not restated.
- The amount page's "base" (9.9%) and "enhanced" (11.9%, January 1, 2019) wording is not treated as a reprint of paragraphs 46(1)(a), (b) and (c).
- Line 11400, as read today, is the instruction for benefits received in 2025. It does not print a 2026 slip layout, and it does not label a separate box "retirement pension" in the list read for this article. Box 20 is total CPP or QPP benefits.
- Subsection 65.1(7) says the non-contributor has reached "sixty." The public page prints "at least age 60." The digit 60 in the post is tied to the public page.

## cpp-child-rearing-provision-canada

- Title: CPP Child-Rearing Provision: Protecting Your Pension for Years at Home (70 characters)
- Family: core. Subcategory: cpp-oas-timing. Words before Sources: 2,952.
- Figures: sourced 27, derived 18, example 5. `verify.status` is `unverified` on purpose.
- Hero: yes. Small rubber boots beside a larger pair, a knit cardigan on a coat hook, a maple tree through a glass door. No people, no text.
- Sources (reviewed December 2, 2026): Service Canada child-rearing provisions; CPP amount page; retirement apply page; CPP payment amounts; retirement eligibility; credit-splitting page.

Worked example, labelled on the page and in the disclaimer: 32 years at $50,000 and seven years at zero. Sum $1,600,000. Average with all 39 years kept: $41,025.64 ($1,600,000 ÷ 39, rounded to the cent). Average with the seven zero years removed: $50,000. Gap in that average: $8,974.36. This is not a pension and not the CPP formula. The payment-amounts table's 2026 age-65 maximum is $1,507.65 (benefits beginning in January 2026) and the July 2026 average for new beneficiaries is $858.34. The reader's figure is the statement of contributions.

Unsure / do not smooth over:

- The child-rearing page does not say whether dropped caregiving months sit inside the amount page's "up to 8 years" of lowest earnings or in addition to them. The post does not add them together. The example removes only the caregiving years.
- The drop-in has no published sample credit, percentage, or dollar. None is invented. It uses enhanced contributions from the five years before caregiving, only when those credits are higher than actual earnings, for low or no earnings after January 1, 2019.
- The amount page's 70% disability credit (six years before the disability) is quoted so it is not mistaken for the child-rearing drop-in. The amount page says that disability credit does not need an application. The child-rearing page says to apply.
- The apply page's 28-day and 120-day clocks are for the retirement application, not a separate child-rearing timer. The child-rearing page prints no processing time.
- The page does not say two parents can both be the primary caregiver for the same months. It does not print a rule for a child born on or before December 31, 1958.
