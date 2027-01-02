# Independent verification: January 2, 2027 banking and debt batch

Checked by a fresh checker that did not draft the posts. Starting commit: 2a56dfec.

Figure sources: 14 unique URLs; 14 HTTP 200; 0 failures.
All post sources: 34 unique URLs; 34 HTTP 200; 0 failures.

| Post | Sourced match/mismatch | Derived match/mismatch | Example match/mismatch | Fixes | Verdict |
|---|---:|---:|---:|---|---|
| joint-bank-accounts-canada | 3/0 | 18/0 | 16/0 | None | PASS |
| switching-banks-canada | 4/0 | 7/0 | 4/0 | None | PASS |
| pre-authorized-debits-canada | 8/0 | 8/0 | 13/0 | Added inline FCAC citation to introductory 90-day rule. | PASS |
| bank-overdraft-canada | 10/0 | 9/0 | 17/0 | Added inline FCAC citation to repeated NSF fee sentence. | PASS |
| prepaid-cards-canada | 5/0 | 10/0 | 7/0 | None | PASS |
| debt-snowball-vs-avalanche-canada | 1/0 | 35/0 | 14/0 | None | PASS |
| payday-loans-canada | 29/0 | 23/0 | 17/0 | Added inline FCAC citations to two sourced sentences. | PASS |
| debt-settlement-companies-canada | 1/0 | 13/0 | 11/0 | None | PASS |
| rent-to-own-canada | 10/0 | 14/0 | 21/0 | Added inline FCAC citation; explicitly labelled two illustrative calculations. | PASS |
| negotiating-with-creditors-canada | 0/0 | 16/0 | 21/0 | None | PASS |
| **Total** | 71/0 | 153/0 | 141/0 | | |

No posts held. No numeric mismatches found. All figure rows were stamped with the independent checker identity and date.

## Additional review

- Read all ten posts, including written factual claims and single-digit numbers not extracted into figures files. Examples are labelled; the two rent-to-own passages that lacked an explicit label were corrected.
- Payday loans: FCAC lists Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island and Saskatchewan at a maximum of $14 per $100, plus a one-time dishonoured-cheque fee of $20. FCAC states that elsewhere the criminal interest rate of 35% applies.
- Canada Gazette, Criminal Interest Rate Regulations SOR/2024-114 (https://gazette.gc.ca/rp-pr/p2/2024/2024-06-19/html/sor-dors114-eng.html): federal limit of $14 per $100 in the nine designated provinces; Quebec and the territories are subject to the 35% APR criminal rate. The 35% rate and payday cap took effect January 1, 2025 (https://gazette.gc.ca/rp-pr/p2/2024/2024-06-19/html/si-tr25-eng.html).
- Additional official provincial confirmation: Ontario (https://www.ontario.ca/page/payday-loan-your-rights), Alberta (https://www.alberta.ca/payday-loans), Consumer Protection BC (https://consumerprotectionbc.ca/for-businesses/get-keep-your-licence/payday-loans), Manitoba (https://www.gov.mb.ca/consumerinfo/initiatives/money-matters/payday-loan-regulations.html), and Quebec OPC (https://www.opc.gouv.qc.ca/commercant/permis-certificat/preteur-argent/droit-obligation/interdictions/). The remaining provinces are covered by the live FCAC list and the federal regulations. The supplemental Justice Laws requests returned 403; equivalent official Canada Gazette documents were used.
- negotiating-with-creditors-canada contains only illustrative and derived figures. Its written claims about creditor offers, payment holidays, right of offset, collection agencies, credit reporting, credit counselling and licensed insolvency trustees match its FCAC sources. CRA payment arrangements and federal student loan repayment assistance were also confirmed on Canada.ca.
- The $29 CAD ebook promotion matches the Investing Guide price in src/data/ebooks.ts.

## Builds and logs

Final build and checklist output: /workspace/canadianoptimizer/research-2027-01-02/final/.

    build-preview exit=0
    build exit=0
    sisters exit=0
    checklist exit=0
    done
