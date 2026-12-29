# Independent source check, 2026-12-29

Checker: fresh source checker 2026-12-29 (separate agent, not the writer).
Branch checked: `batch-2026-12-29`, resumed from this morning's interrupted run (worktree `wt-batch-2026-12-29`, based on `origin/main` at `2614db5b`).

Every external Sources URL (39 unique primary-source URLs across canada.ca, ontario.ca, alberta.ca, gov.bc.ca, bcehs.ca and sac-isc.gc.ca) was opened live on December 29, 2026. All 39 returned HTTP 200 (see `fetch.log`; saved page text is in `pages/`).

`node scripts/content/figures.mjs check <slug> --date 2026-12-29` passed for all 10 posts. `npm run build` exited 0 (785 static pages). `node scripts/content/checklist.mjs --date 2026-12-29 --verify-date 2026-12-29 --out out --sisters content/sisters.json` exited 0 (saved in `checklist-report.md`).

## Verdicts

| Post | Verdict | Checklist |
|---|---|---|
| `vision-care-coverage-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `hearing-aid-coverage-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `ambulance-fees-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `physiotherapy-massage-coverage-canada` | PASS after one fix | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `health-spending-account-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `ei-biweekly-reports-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `ei-while-taking-training-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `ei-outside-canada-travel` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `combining-ei-benefits-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |
| `ei-for-apprentices-canada` | PASS | PASS (2a, 4a PASS; item 14 MANUAL; items 6, 20 N/A) |

Passed: 10. Held: 0.

## Correction made during the check

- `physiotherapy-massage-coverage-canada`: the post said Alberta's AHCIP page lists "naturopaths, clinical psychologists" among services not covered. The live page lists "chiropractor, acupuncturist, massage therapist, homeopath, nutritionist, psychologist, physician assistant or nurse practitioner". The sentence now reads "homeopaths, psychologists".

## Live figures confirmed on December 29, 2026

- Ontario OHIP: major eye exam every 12 months for ages 19 and under; seniors 65+ without an eligible condition, one major exam every 18 months plus two follow-up minor assessments; eyeglasses and contact lenses not covered.
- B.C. MSP: routine eye exams a benefit only for 18 and under and 65 and over; routine exams for 19 to 64 not covered; supplementary benefits $23 per visit, combined 10 visits per calendar year, adjusted net income under $42,000.
- Alberta AHCIP: children 18 and under and seniors 65+ get one routine eye exam and one diagnostic procedure per benefit year (July 1 to June 30). Dental and Optical Assistance for Seniors: up to $230 every 3 years; 2026–27 income limits $32,690 single and $65,380 couple, based on 2025 total income; claims within 12 months.
- Ontario ADP hearing devices: 75% up to $500 per side; FM systems up to $1,350; disability for 6 months or longer; income not considered; no coverage if bought before the steps are complete. Alberta AADL: 25% cost share to a maximum of $500 per individual or family per year; eligibility groups and 5-year replacement; minimum 28-day trial.
- BCEHS ambulance fees (effective April 1, 2020): $50 response without transport, $80 transport for MSP beneficiaries, $0 inter-hospital, $80 inter-facility, non-MSP $848 ground, $4,394/hour helicopter, $11 per statute mile airplane; appeals hardship threshold $42,000 and 12 months. Alberta ground ambulance: $250 without transport, $385 with transport, $200 non-resident surcharge.
- EI reporting: every 2 weeks, 3 weeks to submit, hours rounded down, earnings to nearest dollar, four-digit access code, 10-minute timeout, reporting exemptions. Holiday schedule: period ending December 26, 2026; deposits for reports submitted December 29 and December 30; 2026 T4E as early as February 1, 2027.
- EI training: referred vs non-referred; long-tenured worker definition (fewer than 36 weeks in 3 years, 30% of maximum premiums in 7 of 10 years); no extra weeks for longer training; temporary 20 extra weeks up to 65 for claims starting June 15, 2025 to June 12, 2027. Reconsideration within 30 days, no fee; EI Board of Appeal replaced SST General Division April 1, 2026.
- EI outside Canada: 7 consecutive days for listed reasons, 14 for a genuine job search, 48-hour return availability, CBSA comparison, penalties up to three times; day of departure not counted; special benefits continue abroad unless SIN expired.
- Combining EI: up to 50 weeks in 52 when regular combines with special benefits; extended parental at 33% converted to 55% equivalent; special-only combinations up to 102 weeks with benefit period up to 104 weeks; sickness 26, maternity 15, standard parental 35, extended parental 61 weeks; 40% earnings drop and 600 hours for sickness; waiting period waived for new claims starting March 30, 2025 to October 9, 2027.
- EI for apprentices: 16-digit reference code per block, apply up to seven days before last day of work, waiting period once per program, benefits end on last day of course; 420 to 700 hours; 55% rate; best 14 to 22 weeks; Canada Apprentice Loan up to $4,000; Labour Mobility Deduction up to $4,000.
- CRA: PHSP conditions and the 90% "all or substantially all" test; HCSA allocations ignored; direct reimbursement generally taxable; code 85 optional; medical expense list (glasses, hearing aids, ambulance eligible; fitness club fees and over-the-counter medications not eligible).
- All worked examples are labelled as illustrations and their arithmetic was independently verified (including January 5, 2027 being a Tuesday).
