# Independent source check, 2026-12-09 part d

Checker: cloud checker 2026-12-09 d (fresh, not the drafter). Sources re-opened 2026-12-09 (America/Toronto). Posts: `overland-flood-insurance-canada`, `condo-insurance-canada`.

Fetch method: Playwright (system Chrome) for every Sources URL. Both B.C. emergency-management pages returned `net::ERR_EMPTY_RESPONSE` from Chrome. A second fetch with `curl --http1.1` returned HTTP 200 and the page text. Those two `.url` files record that. Every other page returned HTTP 200 in Playwright. Text and `.url` files are in `pages/`. Nothing below is filled in from the drafter's saved pages.

## overland-flood-insurance-canada — PASS

Figures: 41 sourced, 10 example, 0 derived. All 51 rows `verify.status = match`, `checkedOn = 2026-12-09`. Distinct sources in the Sources list: 14, all live today.

Checklist: 18 PASS, item 6 N/A (not a money page), item 20 N/A (family core), item 14 MANUAL (Lighthouse not run; the post adds no scripts). Agent 2a and 4a PASS. 6a is recorded in the brief; the checklist script does not print 6a unless `money` is true. No WARN. No FAIL item.

Hero: PASS. `public/images/blog/overland-flood-insurance-canada.png` is 1024×1024, 278,261 bytes, JPEG data under the `.png` name, with IPTC `DigitalSourceType` `trainedAlgorithmicMedia`. Full-size view: rainwater pooled against a beige house foundation and basement windows. No text, screens, documents, banknotes, coins, people, hands, faces, or logos. The scene is the topic.

### Mismatches fixed

- The digit `14` in "Jan 14, 2026" (two rows) was logged against the 2026–27 departmental plan, the first link in the paragraph. The plan does not print that date. `sourceUrl` / `sourceName` now point at Question Period note PS-2026-QP-003, which prints `Date received: Jan 14, 2026`. The value did not change.
- "B.C.'s page, last updated April 14, 2026" was logged against the Ontario apply page, the first link in that list item. Ontario's update line is November 23, 2026. Re-pointed to the B.C. disaster financial assistance page, which prints `Last updated on April 14, 2026`. The value did not change.
- "in writing" was removed from the sentence about B.C. preparedness questions. The page lists questions to ask a broker. It does not say the answers must be in writing.
- The FAQ line "the program addresses gaps, not a skipped policy" was narrowed to the apply page and the guidelines: the program addresses gaps where insurance is not available, and available insurance must be used first.
- "where the only federal flag is pluvial" was narrowed to Schedule 1's words: appropriate mitigation is not required now where the only flood-generating mechanism is pluvial.
- A following sentence now says longer Emergency Support Services may be assessed case-by-case. The page says support is up to 72 hours and that longer support may be assessed case-by-case. The 72-hour figure is unchanged.

### Checked and left as written

- Get Prepared: flooding is not typically in a standard policy; overland flood is rain, snowmelt, or freshwater overflow; four add-ons; storm surge may sit inside overland cover at some insurers; landlord's policy does not cover a tenant's property for overland flood; floods are the most common and costly natural hazard and about half of home insurance claims; average flooded-basement repair is over $40,000.
- DFAA index: assistance goes to provincial and territorial governments.
- Schedule 2 (date of application April 1, 2025; date modified 2026-07-28): sewer backup insurable; overland variable (widely available in low and medium risk; not available or not adequate in high-risk areas); combined sewer-and-overland losses follow the overland treatment; choosing not to insure is self-insurance; insurance deductibles are ineligible.
- Schedule 1: high risk at a minimum is the 1-in-200 year flood, a 0.5% annual exceedance probability; pluvial risk is to be included by 2030.
- Ontario apply page, updated November 23, 2026: not automatic; $250,000 per application; $500 deductible, waivable for low-income households; up to 90%; homeowners with more than $275,000 of insurance coverage are not likely to be eligible; sewer-backup help only for low-income households; 2024 tax year, line 236; one-person threshold $31,317; April 2026 activations for Billings (Kagawong), Minden Hills (Gull River), Muskoka Lakes (River Street), and North Bay (Chippewa Creek); deadline January 18, 2027.
- Guidelines section 2: paid at 90% after the deductible, maximum $250,000; the printed insured example is $10,000 − $8,000 − $600 = $1,400, then $500, then $810. Independent arithmetic: $1,400 − $500 = $900, and 90% of $900 is $810. Thresholds are 50% of median after-tax household income. Insurance deductibles are not eligible. Help is the primary home lived in day to day; cottages are not eligible. The insurer letter must give type and cause, the amount covered, and why any part was not covered.
- The labelled illustration ($20,000 / $14,000 / $2,000 → $4,000 → $3,500 → $3,150 at 90%) is marked as an illustration. `recheck.py` recomputes those steps. It is not a derived row because the post does not present it as a published result.
- B.C. DFA page: no authorized events; ineligible damage includes wildfire, earthquake, snow load, wind storms, sewer or sump-pit backup, and water entering from above ground; insurance deductibles ineligible; 80 per cent of eligible damage less $1,000, maximum $400,000; applications within 90 days; appeal within 60 days.
- Preparedness page: earthquakes, flooding, and overland water are usually optional; questions cover torrential rain or river water, rapid snowmelt, sewer backup or ground water, whether cover is included or separate, and the limit and deductible; DFA is unavailable if insurance was available and not bought; broker proof is required; ESS is up to 72 hours for people who have to leave and have no other support such as insurance.
- AMF (French): base contract covers a sanitary installation (dishwasher pipe, overflowing tub) and a broken public water main; an avenant is generally required beyond that; watercourse overflow is outside the basic contract; emergency aid is not guaranteed and is very often limited. No dollar amount on that page.
- FSRA: asks whether the policy covers floods, also known as overland water, and whether sewer backup is covered and to what amount.
- Departmental plan: development of national flood insurance continues, with flood-risk mapping. No launch date.
- QP note: work is ongoing, with CMHC, on a low-cost program for high-risk households; a timeline will be shared when available; "several million homes" is not turned into a digit.
- 2026 NAS progress report: "Over 1.5 million Canadian households at high risk lack access to adequate and affordable flood insurance." The marker on that sentence is footnote 9. The endnote is the Insurance Bureau of Canada 2024 severe-weather citation and does not restate the household count. The next sentence ("Since 2021…") is body text, not the footnote. CMHC design work is stated elsewhere on the same report. The post's wording matches that.
- Floods backgrounder, date modified 2024-12-06: Budget 2023 proposes $31.7 million, including reinsurance through a federal Crown corporation and a separate subsidy. The post keeps "proposes" and does not treat it as a 2026 policy.

Dead links: none.

## condo-insurance-canada — PASS

Figures: 31 sourced, 5 example, 2 derived. All 38 rows `match` on 2026-12-09. The two derived rows were recomputed in `recheck.py` (not the drafter's `model.py`): `min(8000, 25000) = 8000` and `min(40000, 25000) = 25000`. Distinct sources: 6, all live today.

Checklist: same pattern as the flood post. 18 PASS, item 6 N/A, item 20 N/A, item 14 MANUAL. Agent 2a and 4a PASS. 6a is in the brief and is not printed by the script because this is not a money page. No WARN. No FAIL item. Words before Sources: 3,446. Answer paragraph: 72 words.

Hero: PASS. `public/images/blog/condo-insurance-canada.png` is 1024×1024, 264,458 bytes, same IPTC `trainedAlgorithmicMedia` marker. Full-size view: rain on a condo balcony with a chair and a plant, brick condo buildings across the street. No text, screens, documents, banknotes, coins, people, hands, faces, or logos.

### Mismatches fixed

- "Current to December 1, 2026" on the regulation sentence was logged against the Strata Property Act, the first link in the paragraph. The Act page says current to November 24, 2026. Re-pointed to the Strata Property Regulation, which prints "This consolidation is current to December 1, 2026." The date did not change. The callout's December 1 row was already on the regulation URL.
- The dishwasher-hose example was attributed to the strata corporation insurance page. That page says the owner does not have to be negligent to be responsible. It does not use a dishwasher hose. The owner and tenant page does: a dishwasher water hose that breaks and floods common property and other strata lots, and the owner can be deemed responsible. The body, the comparison table, and the labelled $45,000 illustration now say that. The $45,000 amount stays labelled as made up. It is not the corporation page's $50,000 set-amount example and it is not inside the owner page's $100,000 to $750,000 range.
- "It cannot erase section 99 or section 149" was narrowed. Those sections are mandatory duties on the texts read today. The texts do not say a by-law can drop them. A declaration or by-law can add duties.
- Section 102 now includes land the corporation holds as an asset, which the section requires alongside the common elements. The section still prints no dollar minimum. No number was added.

### Checked and left as written

- Condominium Act, 1998, consolidation period December 31, 2025, e-Laws currency date November 27, 2026. Section 99: major perils including water escape; replacement cost subject to a reasonable deductible; improvements excluded against the standard unit (section 56 by-law, or the section 43 schedule if there is no by-law); 60 days' notice by registered mail before the insurer terminates. Section 100: proceeds under 15 per cent of replacement cost are paid to the corporation or the person it names. Section 103: an owner may insure an insurable interest. Section 104: certificate or memorandum. Section 105: deductible starts as a common expense; if an owner, lessee, or permitted resident causes damage to the owner's unit by an act or omission, the amount added is the lesser of the repair cost and the deductible; a by-law may extend that if the corporation did not cause the damage; that amount is an insurable interest. Section 105.1: notice to owners covering sections 39, 99, 102, and 105. Section 43: the standard-unit schedule is among what the declarant delivers within 30 days after the turnover meeting.
- Condominium Authority of Ontario: fixtures, furnishings, equipment, and personal property are generally not part of a standard unit; governing documents can require owner insurance even though the Act does not force every owner to buy a policy; deductibles "can range from a few hundred dollars to tens of thousands" (no digits, so no figure row); a by-law can extend the charge to a case where no one is directly at fault.
- Strata Property Act, Part 9, current to November 24, 2026. Section 149: common property, common assets, buildings on the plan, and original fixtures; not bare land for that fixtures clause; full replacement value except in prescribed circumstances; major perils in the regulations. Section 150: liability of at least the amount in the regulations. Section 152: optional cover for later fixtures. Section 154: annual review, report at each AGM, notice of a material change including a deductible increase. Section 155: owners and tenants are named insureds. Section 158: deductible is a common expense; the strata may sue a responsible owner; a levy or contingency-reserve withdrawal to pay a deductible does not need the usual vote unless the strata has decided not to repair. Section 159: three-quarter vote, meeting no later than 60 days after the insurance money is received. Section 161: owner may insure gaps, improvements, and liability. Section 162: the two policies are not "other insurance" toward each other unless they are on the same property.
- Strata Property Regulation, current to December 1, 2026. Section 9.1 defines major perils and fixtures (including the appliance exclusion). Section 9.2 sets the liability minimum at $2,000,000.
- Corporation page: negligence is not required; set deductibles are illustrated with $50,000; earthquake deductibles are typically 10% to 20% of full replacement value, not of the loss; 30 days' advance notice of non-renewal or a material change; insurers ask for an appraisal from the past two or three years. The same page also states the $100,000 to $750,000 range. The post's range rows cite the owner page, which states the same range. Both are true.
- Owner page, publication date July 23, 2025: betterments up to a stated limit; contents, living elsewhere, upgrades, and the strata deductible if the owner is responsible are the owner's policy; strata deductibles can range from $100,000 to $750,000 or higher; tenants are told about contents, liability, and additional water-damage and sewer-backup cover. No premium is printed.
- Ebook CTA is `/ebooks/insurance-guide/`. `insurance-guide` is a live book in `src/data/ebooks.ts` (checkout URL set). Not a tax page. Disclaimer labels the illustrations. Byline is Andrew. Review line on every source is December 9, 2026. Figure `asOf` dates that are sourced or derived are 2026-12-09.

Dead links: none.

## What was not verified

- Item 14, Lighthouse. Not run. Both posts add no scripts or embeds beyond the template. Recorded as MANUAL, which is not a failing checklist item.
- Alberta's household disaster program, and Alberta and Quebec condo statutes, are not in these posts. The condo post says those statutes were not the texts read for the table. They were not opened for this check and no claim about them was added.
- No insurer premium, deductible, or policy limit was left in either post except figures an official page prints, or amounts the post labels as illustrations.

## Commands

- `python3 qa/figs/2026-12-09/checker-d/recheck.py` — PASS
- `node scripts/content/figures.mjs check <slug> --date 2026-12-09` — both PASS (see `figures-check.log`)
- `npm run build:preview` — exit 0 (`build-preview.log`)
- `node scripts/content/sisters.mjs` — exit 0, 1,986 sister URLs (`sisters.log`)
- `npm run content:check -- --date 2026-12-09 --out out --sisters content/sisters.json --report qa/figs/2026-12-09/checker-d/checklist-report.md` — both PASS with manual item 14 open (`checklist.log`)
- `npm run build` — exit 0 (`build.log`)
