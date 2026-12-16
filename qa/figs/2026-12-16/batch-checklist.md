# Dec 16, 2026 batch: combined checklist (10 posts, self-check by the assembling drafter)

Status: DRAFT, not yet source-checked. Item 3 fails for every post only because `verify.status` is `unverified` (and derived rows say "arithmetic not re-checked"); the fresh checker stamps those. Item 14 is MANUAL. Self-check report: `qa/figs/2026-12-16/self-check-report.md`. 5-gram overlaps are from the checklist's own function against all live CO posts; none is near 30%.

| Title | Slug | Category / subcategory | Ebook | Words | Sourced / derived / example rows | Sources | Closest overlap | Self-check |
|---|---|---|---|---|---|---|---|---|
| Statutory Holidays in Canada: Who Gets Paid, How Much, and the 2027 Dates | `statutory-holidays-canada-by-province` | earning-more / career-employment-rights | raise-guide | 4193 | 61 / 0 / 42 | 10 | 1.1% (overtime-stat-holiday-pay-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL; item 4 WARN is only "I" inside FAQ question headings |
| Temporary Layoffs in Canada: How Long Before a Layoff Becomes a Termination | `temporary-layoff-rules-canada` | earning-more / career-employment-rights | raise-guide | 3356 | 69 / 11 / 4 | 8 | 1.0% (termination-pay-notice-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL; item 4 WARN is only "I" inside FAQ question headings |
| Minimum Wage by Province in Canada: Current Rates and Next Increases | `minimum-wage-by-province-canada` | earning-more / career-employment-rights | raise-guide | 4044 | 212 / 21 / 13 | 18 | 0.9% (paid-sick-days-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| Paid Sick Days in Canada: Federal and Provincial Rules Compared | `paid-sick-days-canada` | earning-more / career-employment-rights | raise-guide | 3874 | 74 / 0 / 2 | 15 | 0.9% (minimum-wage-by-province-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| T5 Slip Explained: Every Box and Where It Goes on Your Return | `t5-slip-explained-canada` | taxes / forms-slips | tax-guide | 4178 | 189 / 19 / 17 | 9 | 4.5% (t4-slip-explained-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| T4E Slip Explained: Taxes on EI Benefits and Repayments | `t4e-slip-explained-canada` | taxes / forms-slips | tax-guide | 3511 | 152 / 6 / 17 | 8 | 1.8% (t5-slip-explained-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| How Bonds Work in Canada: Yield, Price and Duration Explained | `how-bonds-work-canada` | investing / fixed-income-cash | investing-guide | 3834 | 114 / 3 / 68 | 7 | 4.3% (strip-bonds-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| Strip Bonds in Canada: How They Work and How They're Taxed | `strip-bonds-canada` | investing / fixed-income-cash | investing-guide | 4599 | 118 / 0 / 25 | 5 | 3.6% (how-bonds-work-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| Canada Child Benefit and Shared Custody: How the CRA Splits It | `ccb-shared-custody-canada` | government-benefits / family-child | government-benefits-guide | 3717 | 87 / 9 / 2 | 9 | 5.3% (ccb-for-newcomers-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |
| Canada Child Benefit for Newcomers: Eligibility and How to Apply | `ccb-for-newcomers-canada` | government-benefits / family-child | government-benefits-guide | 4331 | 49 / 0 / 7 | 10 | 7.7% (benefits-for-newcomers-canada) | PASS except item 3 (awaiting checker verify stamp), 14 MANUAL |

## Assembly
- Branch `batch-2026-12-16` from origin/main 9e55015 (Antigravity). Parts b-e are the Dec 15 drafts (origin/draft-2026-12-15-b..e) re-dated to 2026-12-16; part a is two new posts (statutory holidays, temporary layoffs).
- Date-dependent claim fixed: `ccb-for-newcomers-canada` processing-time targets recomputed from the CRA data file for a 2026-12-16 submission (February 10, 2027 and March 3, 2027).
- Webp twins generated for all 10 heroes (Antigravity's `blogHeroSrc` prefers webp). `BLOG_HERO_VERSION` = `20261216a`.
- Quebec, New Brunswick, PEI, Newfoundland and Labrador and the territories are not covered by the two part-a posts (Quebec's CNESST page returned a bot check).

## For the checker
See `qa/figs/2026-12-16/checker-templates/README.md`. Part a classifier and arithmetic: `qa/figs/2026-12-16/draft-a/{classify.py,model.py}`; saved source captures in `draft-a/pages` (`*.txt`, `*.url`).
