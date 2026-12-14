# Draft D notes — 2026-12-14

Drafter d. Figures are classified and left `verify.status: unverified` for the fresh checker. Checklist item 3 is the expected HOLD. Item 14 is MANUAL. No other FAIL after the first-person "I" in a table question was reworded.

Hub used for both posts: Real Estate → Mortgages & Renewal (`/category/real-estate/mortgages-renewal/`). There is no "Mortgages & Financing" or "Buying" subcategory. Real estate has no category ebook (`ebookForPost` returns null). Both posts still end with the tax-guide CTA used by the December 11 mortgage posts, because interest on a home you live in is not deductible.

## mortgage-broker-vs-bank-canada

- Title: Mortgage Broker vs Bank in Canada: Who Pays Whom, Rates and What to Ask (71 characters)
- Family: core. Subcategory: mortgages-renewal
- Words before Sources: 4104 (above the 2,200–3,000 aim; the extra length is the Ontario disclosure sections and the BC statute, not a second rate table)
- Sources (reviewed December 14, 2026):
  - FCAC getting preapproved
  - FCAC choosing a mortgage
  - Ontario O. Reg. 188/08 (e-Laws consolidation current to November 27, 2026)
  - BC Mortgage Services Act, SBC 2022, c. 27 (current to November 24, 2026)
  - BC Mortgage Brokers Act, RSBC 1996, c. 313 (repeal note, effective October 13, 2026)
  - BCFSA public mortgage-brokers page
  - Mortgage Broker Regulators' Council of Canada, "Working with a Mortgage Broker" (linked from the BCFSA page)
- Figures: 18 sourced, 0 derived, 2 example (the two "December 14, 2026" review dates)
- Hero: yes. Canadian bungalow porch in daylight, house keys on the railing, no people, no text.
- Unsure / not used:
  - fsrao.ca returned a Cloudflare challenge to headless Chrome. Nothing is attributed to an FSRA webpage. Ontario duties are quoted from the regulation, which names the Chief Executive Officer.
  - The Mortgage Services Act uses "savings institution" in the licence exemption and does not define it in the definition section read here. The post does not treat that phrase as "every bank."
  - BCFSA's consumer page still names the Mortgage Brokers Act. The King's Printer page says that Act was repealed effective October 13, 2026. Both facts are in the post.
  - No commission percent is printed on any page read. None is stated.
  - Quebec's AMF was not opened.

## mortgage-porting-canada

- Title: Porting a Mortgage in Canada: Keep Your Rate When You Move (58 characters)
- Family: core. Subcategory: mortgages-renewal
- Words before Sources: 3627 (above the 2,200–3,000 aim; the extra length is the lender-by-lender table plus the two CMHC clocks)
- Sources (reviewed December 14, 2026):
  - FCAC choosing a mortgage (portable vs assumable)
  - FCAC breaking a mortgage contract (penalty and blend-and-extend)
  - CIBC, how to port or replace your mortgage
  - RBC Royal Bank, porting a mortgage
  - TD, what happens if you break your mortgage (the porting alternative on that page)
  - CMHC portability
- Figures: 33 sourced, 0 derived, 6 example (CIBC's 2.99 percent illustration, repeated, and the review date)
- Hero: yes. Open front door, unmarked cardboard boxes, keys in the lock, no people, no text.
- Unsure / not used:
  - RBC prints "at the same time" and no day count. TD prints no day count. Those cells say "not published." CIBC's 120 days and 90 days are not applied to the other two.
  - Scotiabank's Advice+ URL for porting a mortgage rendered "Sorry! No article was found." It is not a source. Saved as `scotia-porting-not-found.txt`.
  - BMO mortgage URLs did not return a body on this read (HTTP/2 failure, empty file). BMO is not in the table.
  - CMHC's portability page says the insurance request must be received within 6 months of the original property's closing date, and also prints a premium credit out to 24 months and a line that insurance is portable beyond 2 years with no credit. The post quotes both and does not reconcile them.
  - CMHC's dollar examples and the full premium grid were not copied. The 0.60 percent figure is the blended-amortization surcharge on the increase, as that page states it.
  - `model.py` records that there are no derived figures.

## Inbound links

Related lines were added on the Canadian mortgage guide, the renewal guide, fixed versus variable, the prepayment-penalty guide, the pre-approval guide, and (porting only) the CMHC insurance guide.
