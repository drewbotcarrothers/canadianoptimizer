# Draft A notes, 2026-12-10

Drafter A. Pages were fetched with headless Chrome (`--dump-dom`) on December 10, 2026, because a curl HEAD to canada.ca returned status `000`. Each `pages/*.url` file records the URL and the fetch window. HTTP status from curl was not reliable; the saved text is the rendered Canada.ca document (titles are in the `.url` files where the later fetcher recorded them).

Checklist: `checklist-report.md`. Item 3 fails only because `verify.status` is left `unverified` for the fresh checker. Item 14 is manual (no Lighthouse). Every other item passed, including sister-site comparison against `content/sisters.json`.

Overlap: T4 closest to T4A at 2.4%; T4A closest to T4 at 3.0%.

## t4-slip-explained-canada

- Title: T4 Slip Explained: What Every Box Means on Your Canadian Tax Return
- Family: forms. Subcategory: taxes/forms-slips
- Words before Sources: 4,271 (above the 2,200–3,000 aim because the box-to-line table, the code list, and the two-employer illustration are the page)
- Sources: CRA T4 page for individuals; guide RC4120; tax slips (missing slip); CPP rates; CPP2 rates; EI rates; line 44800; line 45000. All reviewed December 10, 2026.
- Figures: 214 rows. 197 sourced, 11 derived, 6 example. Derived amounts are in `model.py` (box 16 total $4,900, box 14 total $87,000, difference $865.90 versus the published 2025 employee maximum $4,034.10). Nadia's incomes and box 16 amounts are labelled assumptions, not a payroll formula. Schedule 8 is what the CRA says to use for the line 44800 amount. This page does not claim $865.90 is the assessed refund.
- QPP maximums are not stated. The 2025 CPP table is the one used.
- RC4120 prints both "last day of February" for giving slips and "March 2, 2026" as the 2025 filing due date for most people, plus the weekend/holiday rule. Both are quoted. The guide does not, in the section read, spell out that February 28, 2026 was a Saturday.
- Hero: yes. Kitchen table, two blank envelopes, a pencil and a mug, snowy street through the window. No readable text.

## t4a-slip-explained-canada

- Title: T4A Slip Explained: Box 020, 048 and Other Income Codes
- Family: forms. Subcategory: taxes/forms-slips
- Words before Sources: 3,402 (slightly above the aim; the code table and the scholarship chart are the extra length)
- Sources: CRA T4A page for individuals; guide RC4157; line 13010; self-employment lines 13499–14300 (names Form T2125); tax slips page. All reviewed December 10, 2026.
- Figures: 136 rows. 113 sourced, 12 derived, 11 example. Derived amounts are in `model.py` (net fee $5,300; part-time exemption $1,400; taxable scholarship $1,000). Evan's inputs are labelled assumptions. Sofia's $2,000 / $1,300 / $1,800 / $200 example is the CRA's own example on the line 13010 page, quoted as such.
- The line 13010 page is headed as the 2026 tax year and says it also covers 2025 and earlier. Its part-time chart names 2025, 2026 and 2027. The illustration is for a 2025 tax year return.
- RC4157 prints the 2026 T4A filing due date as Sunday, February 28, 2027, and the last-day-of-February rule plus the next-business-day rule. It does not print a separate calendar date such as March 2, 2026 for the 2025 T4A return. That date is not stated here.
- The word "enrolled" is avoided because the checklist treats it as a US spelling. The CRA page uses it. The post says "qualifying student" and "full-time" instead.
- `t2125-form-guide` is on the forms pilot list but there is no live post with that slug, so the post links the self-employed guide instead of that slug.
- Hero: yes. Apartment desk, closed laptop, blank notebook, backpack, mug, brick street. No readable text.

## Unsure

- Whether line 44800's overpayment equals total box 16 minus $4,034.10 in every case. The line page says to complete Schedule 8. The illustration subtracts the published maximum and says so.
- Box 16A is blank in Nadia's illustration, so CPP2 ($396 in 2025) is not part of that subtraction. Combined illustration income is $87,000, which is above the 2025 YMPE. A real Schedule 8 could also look at CPP2. The post says the illustration slips show no box 16A.
- Payer T4A penalty chart (the daily late-filing scale) is not copied. The distribution penalty of $25 / $100 / $2,500 is.
