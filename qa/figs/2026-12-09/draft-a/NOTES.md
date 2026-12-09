# Draft A notes, 2026-12-09

Drafter A. Checker has not stamped `verify.status`. Item 3 of the checklist fails only because sourced rows are still `unverified`. That is intentional.

## provincial-drug-plans-canada

- Title: Provincial Drug Plans in Canada: Who's Covered and What You Pay
- Family: core. Subcategory: insurance / health-dental
- Words before Sources: 6,146 (above the 2,000 core minimum; longer than the 2,200–3,000 aim because each province and territory has its own rule, not because of filler)
- Figures: 189 sourced, 0 derived, 51 example (240 rows). The Trillium $1,600 / $400 illustration, RAMQ's $60 invoice, and B.C.'s Garcia walk-through are example rows. `model.py` re-checks that arithmetic.
- Sources (all reviewed December 9, 2026): Ontario Drug Benefit, OHIP+, Trillium; B.C. Fair PharmaCare; Alberta Coverage for Seniors and Non-Group Coverage; Saskatchewan extended benefits; Manitoba Pharmacare; RAMQ plan page and amount-to-pay page; New Brunswick premiums; Nova Scotia Family Pharmacare registration (the old family-pharmacare.asp URL redirected here); PEI Seniors' Drug Program; NL Prescription Drug Program overview; Yukon National Pharmacare Program; NWT Extended Health Benefits (page still carries a "site no longer being updated" banner); Nunavut seniors' EHB page and the Extended Health Benefits policy PDF revised 13 March 2025; Health Canada who's-covered page.
- Not published on the pages read, so not stated as a dollar figure: Saskatchewan Special Support deductible formula, Manitoba deductible percent, Nova Scotia dollar maximums, NWT per-band deductible dollars, Yukon's non-pharmacare deductible, PEI programs other than the seniors fee, Quebec's annual premium schedule (the pharmacy deductible and co-insurance are from the payment page).
- RAMQ prints $21.25 in the July 1, 2026–June 30, 2027 invoice and also says, in a later answer, that the deductible has not exceeded $22. Both lines are reported. They were not averaged.
- Pharmacare Act citation on Justice Laws is S.C. 2024, c. 24, not c. 22. That correction is in the pharmacare post.
- Hero: yes. A neighbourhood pharmacy counter, blank amber bottles and a blank paper bag, daylight, no people. Raw at `qa/draft-2026-12-09/heroes/raw/provincial-drug-plans-canada.png`.
- Unsure: NWT page banner says the site is no longer updated and points at GNWT.ca. The drug cost-share text on that URL was still what the fetch returned, and it is what the post quotes. PEI, Quebec and Yukon blocked a plain HTTP client; those bodies came back through a browser fetch.

## national-pharmacare-canada

- Title: National Pharmacare in Canada: What the Pharmacare Act Covers So Far
- Family: core. Subcategory: insurance / health-dental
- Words before Sources: 3,447
- Figures: 42 sourced, 0 derived, 8 example (50 rows). The two "as of December 9, 2026" captions are example rows because they are this article's review date, not a program parameter.
- Sources: Justice Laws Pharmacare Act (P-13.2, S.C. 2024, c. 24, assented to 2024-10-10, date modified 2026-11-26); Health Canada about, what's covered, who's covered, and the agreements index; the B.C., Manitoba, PEI and Yukon funding agreements; Yukon launch release (April 15, 2026) and the Yukon program page (updated October 19, 2026); Manitoba Pharmacare home page for the April 15, 2025 enhanced-program line.
- Signed and start dates used: B.C. both parties March 6, 2025, implementation March 1, 2026. Manitoba both parties February 27, 2025, implementation April 15, 2025. PEI signed March 5, 2025 and Canada March 7, 2025, implementation May 1, 2025. Yukon signed March 19, 2025 and Canada March 20, 2025. The agreement set April 15 to May 5, 2026 and required written confirmation; Yukon's news release says the program launches April 15, 2026. Each agreement ends March 31, 2029 unless terminated earlier.
- Nine jurisdictions are not on Health Canada's list. No start date was invented for them.
- The Act's full text, as fetched, did not mark a section "not in force." A national essential-medicines list is described as received advice, not as a billable benefit. Wider coverage that is only proposed is marked not in force.
- B.C. hormone replacement therapy is a clause in that agreement effective March 1, 2026, not a national annex benefit.
- Yukon's program page says GLP-1 products such as Ozempic, and diabetes equipment and glucose monitors, are not covered by the Yukon National Pharmacare Program.
- Hero: yes. Overhead of a kitchen table, water glass, blank pill organizer, two unlabelled bottles, morning light, no people. Raw at `qa/draft-2026-12-09/heroes/raw/national-pharmacare-canada.png`.
- Unsure: Health Canada's about page gives cost ranges (metformin about $100 a year, insulin $900 to $1,700, and so on). They are quoted as that page's estimates, not as a pharmacy price.

## Checklist

`checklist-report.md`. Both posts HOLD only on item 3 (sourced rows not yet `match`). Item 14 is MANUAL (Lighthouse not run). Item 6 and 20 are N/A. Overlap between the two posts is about 2 to 3 percent. Five posts link to each new slug.

## Page files

`qa/figs/2026-12-09/draft-a/pages/` holds the fetched text. canada.ca and a few provincial hosts returned an empty or blocked body to urllib; those were retrieved with headless Chrome or a normal browser fetch and saved beside a `.url` file. Agreement texts are the full fetched pages.
