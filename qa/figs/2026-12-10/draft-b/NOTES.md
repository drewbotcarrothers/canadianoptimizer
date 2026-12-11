# Draft B, 2026-12-10

Drafter notes for the fresh source check. Figures are classified. `verify.status` is left `unverified` on purpose so the checker can stamp `match`.

## debt-management-plan-canada

- Title: Debt Management Plans in Canada: How Credit Counselling Works
- Family: core
- Subcategory: budgeting-saving / debt-payoff
- Words before Sources: 4,682 (checklist)
- Hero: yes. Kitchen table, blank notebook and mug, winter window. No text.
- Figures: 16 sourced, 36 derived, 44 example
- Sources: FCAC credit-counselling page; OSB compare-debt-solutions; OSB "debts out of control"; Equifax counselling Q&A; Equifax "how long information stays"; TransUnion FAQ; Service Alberta consumer tips (October 2022 PDF); ontario.ca stop-collection page (debt-settlement caps only, kept separate from credit counselling)
- Info gain: labelled minimums on $6,000 at 19.99% and $4,000 at 22.99% versus a labelled $250 payment at a labelled 0% freeze, plus the Alberta fee ceiling applied to those assumed receipts. Model: `model.py`.
- Unsure: the OSB page says plan fees are not regulated. Alberta caps debt-repayment-agency fees and Ontario caps debt-settlement fees. The post quotes both and does not treat the OSB line as repealing the provincial caps. Equifax's purge rule (2 years from paid in full or 6 years from the start, whichever first) is not the same sentence as the OSB's "2 years after you complete" line or TransUnion's "6 years after you defaulted" line. They are left unreconciled.
- Not repeated: the proposal-versus-bankruptcy comparison. That guide is linked.

## debt-collection-rules-canada

- Title: Debt Collection Rules in Canada: What Collectors Can and Can't Do
- Family: core
- Subcategory: budgeting-saving / debt-payoff
- Words before Sources: 5,047 (checklist)
- Hero: yes. Back of a corded phone, keypad hidden, no text.
- Figures: 18 sourced, 0 derived, 8 example
- Sources: FCAC collection-agency page; FCAC rights page; ontario.ca; Ontario Limitations Act, 2002; BC Business Practices and Consumer Protection Act Part 7 (search extract of the consolidated Act; a later Chrome fetch returned a gateway error); Consumer Protection BC (June 28, 2022 rules page); BC Limitation Act; Service Alberta tips; Quebec OPC communication page; Civil Code article 2925; Manitoba collection practices; Saskatchewan FCAA debt-collectors page; Nova Scotia collection rights; New Brunswick FCNB collection-agencies page; PEI prohibited-activities page (published July 21, 2017); Newfoundland and Labrador collection page; Yukon Consumers Protection Act section 72
- Info gain: the 13-row table. Northwest Territories and Nunavut say the territorial page was not found. Several limitation cells say see the statute because the collection page did not state a lawsuit period.
- Unsure:
  - Article 2925. The first open of the Légis Québec URL on December 10, 2026 showed: "An action to enforce a personal right or movable real right is prescribed by three years, if the prescriptive period is not otherwise determined." A later open of the same URL returned an integrity warning and did not display the article. The full Civil Code PDF extract saved earlier was truncated before Book Eight.
  - New Brunswick. WebFetch returned 403. Chrome saved an antibot shell. The hours in the post are from the search extract of the FCNB collection-agencies page the same day (Monday to Saturday 7 a.m. to 9 p.m., Sunday 1 p.m. to 5 p.m., not on a holiday). The checker should reopen that page.
  - British Columbia statute. The 5-day wait is from the Act text returned in search (section 115). Consumer Protection BC's own page, which did save, adds that a purchaser of the debt, or the creditor, need not send the details first. Both are in the post.
  - Alberta's 6-year line is a collector rule on the consumer tips (last payment or written acknowledgement), not a quotation of the Limitations Act. The court period is deliberately not filled in.
  - No weekly call cap was printed for Manitoba, Saskatchewan, New Brunswick, Prince Edward Island, Yukon, or on the British Columbia pages read. Those cells do not invent one.

## Page files

`pages/*.txt` and `pages/*.url`. Chrome was used for most URLs. Where Chrome hit a challenge page or a gateway error, the `.txt` was replaced with the reader extract from the same day when one existed (BC Limitation Act, TransUnion FAQ, Yukon Act). Alberta's consumer-tips PDF was read in full through the reader; the Chrome save of that PDF URL was a challenge page, so confirm the October 2022 PDF if the `.txt` still shows "Just a moment".
