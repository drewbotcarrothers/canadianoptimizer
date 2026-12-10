# Draft E notes — 2026-12-10

Drafter E. Branch `draft-2026-12-10-e`. No PR. Figures are classified and left `verify.status = unverified` for the fresh checker. Checklist item 3 fails only because of that. Item 14 is MANUAL (Lighthouse not run). Every other item PASS, including sister-site check against 1,841 URLs. Overlap between the two posts is 2.1%. `npm run build:preview` and `npm run build` both exited 0. Logs: `build-preview.log`, `build.log`, `checklist-report.md`, `sisters.log`.

Bright Data rejected the API token. Canada.ca bodies were retrieved with headless Chrome (`fetch_pages.py`). TransUnion's dispute page and the AMF credit-report page returned HTTP 403 to curl and Chrome (Cloudflare). Those two `.txt` files are the passages read via WebFetch on December 10, 2026, not the block page. Nunavut's Consumer Protection Act was read as the official consolidation reproduced on CanLII (the page identifies the Territorial Printer and a June 3, 2025 consolidation date).

Word counts are above the 2,200–3,000 aim (about 4,700 before Sources) because each post carries both bureaus' procedures and, for the dispute post, a 13-row statute table. Family minimum is 1,500.

## free-credit-report-canada

- Title: How to Get Your Free Credit Report in Canada (Equifax and TransUnion)
- Family: how-to. Subcategory: credit-score-building. Words: 4,706.
- Sources: FCAC order, basics and retention pages; Equifax how-to, what's-on-a-report, and hard-inquiry pages; Equifax dispute page (retention clocks only); TransUnion consumer disclosure and disputes; Ontario, Alberta, Nova Scotia, Quebec AMF and Credit Assessment Agents Act, Consumer Protection BC, Saskatchewan FCAA, Manitoba Personal Investigations Act summary, PEI Consumer Reporting Act, Newfoundland and Labrador Consumer Protection and Business Practices Act, Yukon Consumers Protection Act consolidation, NWT MACA legislation list, Nunavut consolidation.
- Figures: 51 sourced, 9 derived (review dates), 2 example (illustration limit $2,000 and balance $400).
- Hero: yes. Winter kitchen table, closed laptop, two blank envelopes, mug, snowy street. No people, no readable text.
- Unsure: Equifax's how-to page says three in-person offices. The text retrieved names only Halifax and Charlottetown, and the Charlottetown hours printed on the page end June 30, 2025. The post says that, and does not invent a third address. TransUnion does not print a mail-delivery day count; the post says not published. Equifax's dispute page says a credit account purges 6 years from last activity, while the FCAC says closed Equifax accounts paid in full stay up to 10 years. Both are quoted. They are not averaged.

## credit-report-error-dispute-canada

- Title: How to Fix an Error on Your Credit Report in Canada
- Family: how-to. Subcategory: credit-score-building. Words: 4,758.
- Sources: FCAC errors and retention pages; Equifax dispute page; TransUnion disputes and consumer disclosure; Canadian Anti-Fraud Centre report page and home page; Ontario credit-reports page, filing-a-complaint page, and the Consumer Reporting Act; Consumer Protection BC; Alberta.ca credit-bureau section; Manitoba CPO summary of The Personal Investigations Act; FCNB credit-reporting page; Nova Scotia credit-rights page; PEI Consumer Reporting Act (consolidation current to March 30, 2026); Newfoundland and Labrador Consumer Protection and Business Practices Act; AMF credit-report page and the Credit Assessment Agents Act; Saskatchewan FCAA; Yukon consolidation; NWT MACA legislation list and consumer guide (the guide's extracted text does not contain "credit report"); Nunavut consolidation via CanLII.
- Figures: 64 sourced, 7 derived (review dates, plus 13 = 10 provinces + 3 territories), 2 example (illustration card ending 1234 and a 30-day late).
- Hero: yes. Home-office desk, open blank folder, pen, plant, winter window. No people, no books with titles, no keypad.
- Unsure: Equifax's dispute page prints two Canada Post disruption phone numbers (1-866-828-5961 and 1-800-871-3250). Both are quoted. The Quebec Act allows a reasonable fee to place a security freeze (s. 18) while the AMF page says a freeze is currently free. Both are stated. Alberta's HTML page does not print the 45-day protest clock or a 100-word cap that appeared in a search snippet of an older PDF, so those figures were not used. Yukon, the Northwest Territories and Nunavut: no credit-reporting statute on the pages read; the table says not published rather than borrowing another territory's act. The FCAC names the National Fraud Reporting System and the CAFC names reportcyberandfraud.canada.ca. The post does not claim they are the same intake. The dispute checklist is labelled as ours, not a bureau form.

Credit Cards has no category ebook. The end CTA uses the same tax-guide button and $49 CAD line as the other credit posts. No affiliate offer. Hub `startHere` and two decision questions were updated. Related lines were added on the score guide, the utilization post, secured cards, newcomer cards, and the balance-transfer comparison.
