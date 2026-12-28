# Independent source check, 2026-12-28

Checker: fresh source checker 2026-12-28 (separate agent, not the writer).
Branch checked: `batch-2026-12-28` at `4dc968fe8ee1d80a5a2575b90ea9f37b9f0ab6d4`.

Every external Sources URL (15 unique primary-source URLs across FCAC, OSFI, and Bank of Canada) was opened live on December 28, 2026. All 15 returned HTTP 200.

`node scripts/content/figures.mjs check <slug> --date 2026-12-28` passed for all 10 posts. `npm run build` exited 0 (775 static pages). `node scripts/content/checklist.mjs --date 2026-12-28 --verify-date 2026-12-28 --out out --sisters content/sisters.json` exited 0 (checklist saved in `checklist-report.md`).

## Verdicts

| Post | Verdict | Checklist |
|---|---|---|
| `heloc-borrowing-limit-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `heloc-interest-rate-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `heloc-vs-second-mortgage-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `interest-only-heloc-payments-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `heloc-fees-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `sinking-funds-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `zero-based-budget-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `fifty-thirty-twenty-budget-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `irregular-income-budget-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `net-worth-tracker-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |

Passed: 10. Held: 0.

## Live figures confirmed on December 28, 2026

- Bank of Canada Daily Digest: Prime rate 4.95% on 2026-12-23 (0.00 change from 2026-12-16).
- Bank of Canada Dec 9, 2026 press release & Key Interest Rate page: Target for the overnight rate increased by 25 basis points to 2.75% on December 9, 2026 (up from 2.50% on October 28, 2026 and 2.25% on September 2, 2026); next scheduled announcement January 27, 2027.
- FCAC HELOC page: 65% max HELOC borrowing cap; >35% equity minimum for standalone HELOC; 20% equity minimum for HELOC combined with a mortgage; 30 days written notice after a rate change; FCAC examples ($500,000 home / $200,000 mortgage / $300,000 or 60% equity; prime 5.85% + 1% = 6.85%); fee categories and optional credit insurance rules.
- FCAC Borrow Against Home Equity page: 80% usual home equity borrowing cap; FCAC example ($250,000 home, $200,000 max, $150,000 mortgage, $50,000 remaining); administrative fees including title insurance.
- OSFI Guideline B-20 Advisory & June 28, 2022 news release: 80 percent legal maximum LTV for uninsured mortgages; lending above 65 percent LTV must be amortizing and non-readvanceable.
- FCAC budgeting & emergency fund pages: 3 to 6 months emergency fund target; 1 or 2 months spending tracking; $3/day coffee > $1,000/year example; short-term savings guidance (within a year or two).
- All worked examples across all 10 posts are clearly labelled as illustrations and all arithmetic was independently verified.
- No factual errors required post edits; only figure ledgers, briefs, and checker evidence were stamped.
