# Draft B, 2026-12-01

Drafter only. Figure `verify.status` is left `unverified` for the fresh checker. Do not treat these rows as matched.

Checklist (preview build, sisters list of 1,968 URLs): both posts PASS every item except item 3 (figures not yet re-verified), item 14 (Lighthouse, MANUAL), and N/A items 6 and 20. Report: `checklist-report.md`. Logs: `build-preview.log`, `checklist.log`, `sisters.log`.

`posts.ts` was imported locally so the preview build and checklist could see the posts, then the import was removed. The orchestrator should spread `batch20261201BPosts` from `src/data/nov2026/batch-2026-12-01-b.ts`. Related lines in four live posts were left in place. `src/lib/site.ts` was not edited.

canada.ca returned 0 bytes to curl (timeout, exit 28) and headless Chrome dump-dom also timed out. Page text was read with WebFetch on December 1, 2026. `.url` files record that the raw HTTP status was not captured. `pages/t4044-employment-expenses.txt` is the WebFetch/search rendering of Guide T4044. Other `pages/*.txt` files are the sections used, not full-page dumps.

Arithmetic: `model.py` (run: both illustrations assert clean).

## moving-expenses-deduction-canada

- Title: Moving Expenses Deduction in Canada: The 40 km Rule and What You Can Claim
- Family: core. Subcategory: taxes / credits-deductions
- Words before Sources: 3,976 (above the 2,200–3,000 aim; the extra length is the eligible/refused lists, the 2025 rate table, and the worked move)
- Sources (all reviewed December 1, 2026):
  - CRA Line 21900, Moving expenses
  - CRA Meal and vehicle rates used to calculate travel expenses
  - CRA Form T1-M page
  - CRA Form T1-M (2025) PDF
- Figures: sourced 48, derived 6, example 60
- Hero: yes. Open hatch of a grey car in a snowy Canadian driveway, two plain cardboard boxes and a folded blanket in the cargo area, a house key on the step. No people, no readable text.
- Unsure:
  - The moving-expenses web page describes self-employed net eligible income as lines 13499 to 14300. The 2025 T1-M lists line 13500, line 13700, line 13900, line 14100 and line 14300. The post states both and says to follow the form being filed.
  - The rates page publishes 2025 (and earlier) simplified meal and vehicle rates. It does not publish a 2026 table. The post says "not published" for 2026.
  - Jordan's distances, invoices, transfer tax and income are a labelled illustration, including the $2,200 transfer-tax figure, which is not a provincial schedule.

## home-office-expenses-employees-canada

- Title: Home Office Expenses for Employees: How to Claim With Form T777
- Family: how-to. Subcategory: taxes / credits-deductions
- Words before Sources: 3,465 (above the aim for the same reason: eligibility tests, salaried versus commission lists, and the worked percentage)
- Sources (all reviewed December 1, 2026):
  - CRA Home office expenses for employees (states the flat rate does not apply to 2023 and later; does not itself print the $2 / $400 / $500 amounts)
  - CRA Eligibility criteria, detailed method
  - CRA Determine your work space use
  - CRA How to claim home office expenses for employees ($2 a day, $400 in 2020, $500 in 2021 and 2022, 200-day and 250-day caps)
  - CRA Expenses you can claim
  - CRA Guide T4044, Employment Expenses 2025
- Figures: sourced 32, derived 7, example 62
- Hero: yes. Spare room used as a workspace: wooden desk and chair, closed laptop, mug, plant, bright window, winter trees. No bed, no people, no readable text. A framed landscape on the wall has no lettering.
- Unsure:
  - Guide T4044's salary chapter says the employee had to pay the expenses under the contract of employment. The detailed-method eligibility page says the requirement to work from home need not be in the contract if there is a written or verbal agreement, and that a formal telework arrangement counts. The post reports both and does not pick a winner.
  - The workspace-use page prints its dining-room example as 12% times 23.8% equals 2.8%. 12 × 23.8 / 100 is 2.856. The post quotes the CRA's printed 2.8% and does not treat that rounding as our calculation. Our own example uses 15/150 and 42/168, which divide evenly (10% and 2.5%).
  - The expenses page refers readers to "T4404 – Chapter 2" for the commission-income limit. Guide T4044 is the employment-expenses guide that was read, and its commission chapter is what the post cites for "expenses cannot exceed commissions, except vehicle interest and CCA."
