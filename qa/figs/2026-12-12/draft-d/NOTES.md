# Draft D notes, 2026-12-12

Drafter A. Figures are classified and not stamped `verify.status = match`. Item 3 of the checklist stays FAIL until the fresh checker re-opens every source. Item 14 is MANUAL. Overlap with the live final-return post is 2.6%.

## executor-duties-canada

- Title: Executor Duties in Canada: A Step-by-Step Checklist
- Family: core
- Subcategory: retirement / estate-legacy (`/category/retirement/estate-legacy/`)
- Words before Sources: 3,753 (above the 2,200–3,000 aim because the worked deadline table and the optional-return rules are the page)
- Sources: CRA doing-taxes-after-a-death hub, filing deadlines, what to file, file the returns, represent someone who died, clearance certificate, Form TX19; Service Canada CPP death benefit and CPP/OAS cancellation; Government of Canada "What to do when someone dies". All reviewed December 12, 2026.
- Figures: sourced 66, derived 23, example 12
- Derived dates are in `model.py` (April 8, 2026 and December 9, 2026 are labelled examples).
- Hero: yes. Winter kitchen, house keys and a closed blank folder, coat on a chair. No text.
- Unsure: the CRA "doing taxes" hub still points at the death benefit without the Service Canada top-up. The dollar figures in the post are the Service Canada page (basic $2,500, top-up $2,500, maximum $5,000 for deaths on or after January 1, 2025), not the older "up to $2,500" wording.
- Differentiated from `final-tax-return-deceased-canada` (line-by-line T1), `estate-planning-wills-poa`, `probate-fees-by-province-canada` and `rrsp-at-death-canada`. This page is the duty sequence and the Jan–Oct versus Nov–Dec calendar.

## power-of-attorney-canada-guide

- Title: Power of Attorney in Canada: Property vs Personal Care by Province
- Family: core
- Subcategory: retirement / estate-legacy
- Words before Sources: about 2,750
- Sources: Ontario, British Columbia, Alberta (two pages), Saskatchewan, Manitoba guidebook PDF and health-care directive page, Quebec mandat de protection, New Brunswick Act and legal-planning page, Nova Scotia Act PDF and personal-directives page, Prince Edward Island consolidation PDF (current to March 30, 2026; the PDF says it is not the official print), Newfoundland and Labrador Enduring Powers of Attorney Act and Advance Health Care Directives Act, Yukon enduring power of attorney and advance directives, Northwest Territories personal directives and competency note, Nunavut Powers of Attorney Act consolidation, CRA authorize-a-representative page, AUT-01 form page, and the RC59 form address (Not Found).
- Figures: sourced 17, derived 1 (the count of 13 rows), example 0
- Hero: yes. Two empty armchairs in a Canadian living room. No text, no people.
- Unsure:
  - Yukon.ca returned a Cloudflare interstitial to headless Chrome. The sentences used are from a same-day retrieval of those two URLs, saved under `pages/yt-epa-page.txt` and `pages/yt-advance-page.txt`.
  - The Nunavut consolidation says it is current to February 17, 2013 and is not up to date, and it does not name a personal-care document. The table says that instead of inventing a name.
  - `https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc59.html` returned Not Found. The live authorization page says to use AUT-01 for offline access and says that form does not provide online access. No RC59 access level is described.
  - Manitoba's health-care directive page does not print an age. A separate seniors PDF mentioned 16. That age is not in the post.
  - Saskatchewan's adults page does not say a personal attorney lacks health-care authority. That limit is not stated.
