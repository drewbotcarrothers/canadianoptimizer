# Draft D notes — 2026-12-11

Drafter d. Checker has not stamped `verify.status`. Item 3 of the checklist fails only because every sourced and derived row is still `unverified`. That is intentional.

Hub: Budgeting & Saving › Banking (`/category/budgeting-saving/banking/`). Both slugs were added to `startHere`, with decision questions for the no-cost waiver and the cheque hold.

Ebook: this category has no book in `CATEGORY_EBOOKS`. The end CTA matches other budgeting posts and points at the live tax guide (`/ebooks/tax-guide/`, $49 CAD).

No affiliate offers.

## low-cost-bank-account-canada

- Title: Low-Cost and No-Cost Bank Accounts in Canada: Who Qualifies
- Family: core. Subcategory: banking.
- Words before Sources: 4,628 (above the 2,000 core minimum; longer than the 2,200–3,000 aim because the commitment footnotes, the 14-name list, and the TD/RBC product split are the page).
- Info gain: signatory table with fees only where TD's and RBC's own pages were opened, plus a labelled 12-month fee gap using RBC's printed $16.95 and $4.
- Figures: 106 sourced, 8 derived, 5 example (119 rows). Arithmetic in `model.py`.
- Hero: yes. Kitchen counter, blank debit card, canvas tote, mug. No text, people, or cash.
- Sources (reviewed December 11, 2026):
  - FCAC consumer page on low-cost and no-cost accounts
  - FCAC Commitment on Low-Cost and No-Cost Accounts, effective December 1, 2025
  - FCAC news release, December 1, 2025 (14 signatories)
  - FCAC House finance committee package, April 13, 2026 (same 14, "so far")
  - FCAC Opening a bank account
  - Justice Laws: Access to Basic Banking Services Regulations, SOR/2003-184, repealed June 29, 2022, current to 2026-11-29
  - Bank Act sections 627.18 and 627.19
  - Financial Consumer Protection Framework Regulations, SOR/2021-181 (NSF cap of $10 in section 10.1)
  - FCAC: How to file a complaint with your bank
  - TD Minimum Chequing Account page ($3.95, 12 transactions, $1.25 extra, $2.00 non-TD ATM in Canada)
  - RBC chequing page and Personal Deposit Accounts Disclosures and Agreements dated August 3, 2026

Unsure / left as printed, not guessed:

- Twelve of the 14 signatories are "see bank's page" for the product name and fee. This page opened TD and RBC only.
- RBC's Day to Day seniors rebate is age 65 in RBC's booklet, and footnote 29 ties that rebate to the commitment. The commitment's mandatory senior test is GIS. Both wordings are on the page. They are not the same test.
- RBC's newcomer waiver, as printed, is on Advantage Banking and uses RBC's own "arrived within the last 5 years" line. The commitment's free period is the first year.
- TD's Minimum Chequing page names GIS, RDSP, Indigenous peoples, and first-year newcomers. It does not name students or youth. The commitment still lists those two as mandatory. The TD product that carries them was not on the page opened.
- The old Access to Basic Banking Services Regulations are repealed. ID rules are taken from FCAC's opening page, not from the repealed text.

## cheque-hold-periods-canada

- Title: Cheque Holds in Canada: How Long Your Bank Can Hold Your Money
- Family: core. Subcategory: banking.
- Words before Sources: 4,169.
- Info gain: labelled timeline for three example deposits on Monday, December 14, 2026 ($400 in person, $400 at an ATM, $2,000 in person). The count skips Saturday and Sunday and assumes no holiday on December 15–18 or 21–24. The Access to Funds Regulations exclude Saturday and a holiday from "business day" and do not name Sunday. The table says so.
- Figures: 84 sourced, 8 derived, 39 example (131 rows). Remainders $300 and $1,900 are $400 − $100 and $2,000 − $100 in `model.py`.
- Hero: yes. Empty lobby, clock with no numerals, sealed blank envelope, snow outside. No text, people, or cash.
- Sources (reviewed December 11, 2026):
  - FCAC: Cashing a cheque
  - Bank Act sections 627.21, 627.22, 627.18, 627.19
  - Access to Funds Regulations, SOR/2012-24, current to 2026-11-29, last amended 2022-06-29
  - Financial Consumer Protection Framework Regulations, SOR/2021-181, section 9 ($1,500) and section 10 ($1,750 for paragraph 627.25(1)(c), which is cashing, not the hold)
  - FCAC: Opening a bank account
  - Repealed Access to Basic Banking Services Regulations
  - FCAC complaint page and complaints hub

Unsure / stated as a conflict rather than resolved:

- FCAC says the first $100 for each cheque. Bank Act section 627.22 says the first $100 of all funds deposited by cheque if no other amount is prescribed. Access to Funds Regulations section 4 says the first $100 of all funds deposited by cheque on any one day. This page did not find a regulation that replaces the $100 default in section 627.22. One cheque on one day is $100 on all three texts. Two cheques the same day are left as the unresolved reading.
- Bank paragraphs (a) and (b) of the Access to Funds Regulations definition of "institution" are repealed (SOR/2021-181, section 117). Banks are covered by Bank Act sections 627.21 and 627.22. The regulations still name retail associations and trust and loan companies. FCAC's consumer page says federally regulated deposit-takers must offer the same rights and uses "bank" for that group.
- No prescribed period replacing the Act's 4, 5, 7 and 8 business days was found. Section 9 sets only the $1,500 amount.
- "$1,750" is the cashing prescribed amount, not a hold threshold. The page says that in one sentence and does not walk through paragraph 627.25(1)(c).
- Complaint steps are summarized from FCAC's own complaint page. There is no link to the unmerged bank-complaint slug.

## Checklist

`npm run build:preview` passed. `node scripts/content/sisters.mjs` fetched 1,852 sister URLs. `npm run content:check -- --date 2026-12-11 --out out --sisters content/sisters.json` : every item PASS except item 3 (figures not yet verified; expected) and item 14 (Lighthouse MANUAL). Items 6 and 20 are N/A. Overlap with the other post is about 3.3–3.7%. Sister-site topic overlap did not fail.

`content/sisters.json` is generated and was not meant to be committed.
