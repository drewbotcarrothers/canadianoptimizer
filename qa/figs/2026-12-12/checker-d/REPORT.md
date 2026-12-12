# Independent source check, part d, 2026-12-12

Checker: cloud checker 2026-12-12 d (fresh, not the drafter). Sources were opened on December 12, 2026 (America/Toronto). Branch `check-2026-12-12-d`. Posts checked: `executor-duties-canada`, `power-of-attorney-canada-guide`.

Derived dates were recomputed in `recheck.py` (not the drafter's `model.py`). Figure checks: `figures-executor.log`, `figures-poa.log`. Checklist: `checklist-report.md`. Builds: `build-preview.log`, `build.log`. Sister sitemaps: `sisters.log` (1,604 URLs).

## executor-duties-canada — PASS

| | |
|---|---|
| Rows | 101: sourced 66, derived 23, example 12 |
| Verify | 101 match, 0 mismatch |
| Distinct sources in the Sources list | 10 |
| Distinct figure `sourceUrl`s | 5 (filing deadlines, what to file, represent someone who died, clearance certificate, Service Canada death benefit) |
| Checklist | 17 PASS, 2 N/A (items 6 and 20), 1 MANUAL (item 14). 0 FAIL |
| Hero | PASS |
| Words before Sources | 3,753 |

The January 1–October 31 versus November 1–December 31 final-return rule is printed on the CRA filing-deadlines page, including the business filing dates (June 15 of the following year for a death from January 1 to December 15; six months, same calendar day, for December 16–31) and the line that the payment date does not change. `recheck.py` reproduced every derived date from the labelled April 8, 2026 and December 9, 2026 examples, including June 9, 2027, June 7, 2026, February 7, 2027, October 8, 2026, July 7, 2027, and March 8, 2028 (2028 is a leap year; December 9, 2027 plus 90 days is still March 8). The page itself prints April 30, 2026 as the cohabiting spouse's 2025 balance date.

### Mismatches fixed

- The partner-or-proprietor "December 31" row cited the filing-deadlines page. That page does not say the optional return is for a fiscal year that does not end on December 31. Re-pointed `sourceUrl` to the what-to-file page, which does.
- The "36 months" sentence that names the deadlines page was cited to the what-to-file page. Both pages print 36 months for graduated-rate-estate status. Re-pointed that row to the filing-deadlines page, which is the page the sentence names and which also prints the extra T3 for a non-anniversary year-end.

No dollar, date, or eligibility value in the post was wrong against the pages read today. Example dates stay labelled as examples.

### CPP death benefit, and part c

Service Canada's death-benefit page (page detail date 2026-12-01) states, for deaths on or after January 1, 2025: a basic amount of $2,500, a possible top-up of $2,500, and a maximum of $5,000. The top-up needs both printed tests (no CPP or QPP disability benefit, post-retirement disability benefit, or retirement pension was ever paid, and no surviving spouse or common-law partner is eligible for a survivor's pension). Amounts can be less if a social security agreement is needed. The executor should apply within 60 days. A completed application takes about 6 to 12 weeks. The contributor test is one-third of the calendar years in the contributory period for the base CPP, but no less than 3 calendar years, or 10 calendar years.

The CRA "Doing taxes for someone who died" hub (page detail 2026-10-19) still says "a payment of up to $2,500". This post does not use that older hub sentence. It uses the Service Canada page.

Compared with `cpp-death-benefit-canada` on `origin/check-2026-12-12-c` at `0dc6b2765a5a389d9feb8a54ee5574f476cf0e93` (part c was not edited): the basic $2,500, the top-up of $2,500, the $5,000 maximum, the January 1, 2025 start, the two top-up tests, the 60-day executor line, and the social-security reduction all match. Part c also cites the CPP payment-amounts table (maximum column $2,500.00, a footnote for an additional $2,500, and a July 2026 average of $2,620.72) and Retraite Québec's $2,500 QPP maximum. This post does not state those extra figures. There is no conflicting dollar between the two posts.

### Dead links

None left in this post's Sources list. Every listed URL returned HTTP 200 in headless Chrome on December 12, 2026.

### Hero

`public/images/blog/executor-duties-canada.png`: 1024×1024, 175,184 bytes, IPTC `trainedAlgorithmicMedia` XMP present. Winter kitchen, house keys, a closed blank folder, a coat on a chair. No text, logos, coins, screens, or people. Topic link is the house and the keys. PASS.

### Could not verify / left as flagged

Item 14 (Lighthouse) was not run. The post adds no scripts. Closest 5-gram overlap is 2.6% with `final-tax-return-deceased-canada`.

## power-of-attorney-canada-guide — PASS

| | |
|---|---|
| Rows | 19: sourced 18, derived 1, example 0 |
| Verify | 19 match, 0 mismatch |
| Distinct sources in the Sources list | 24 |
| Distinct figure `sourceUrl`s | 12 |
| Checklist | 17 PASS, 2 N/A (items 6 and 20), 1 MANUAL (item 14). 0 FAIL |
| Hero | PASS |
| Words before Sources | 2,728 |

The derived row is the count of 13 table rows (10 provinces and 3 territories), recomputed in `recheck.py`. The second February 17, 2013 row is the FAQ sentence; the extract created it after the wording change. Both rows cite the consolidation download.

Every numbered age, update line, and the Prince Edward Island "current to March 30, 2026 / not the official print" line was on the page or PDF opened today. Ontario is 18 for property and 16 for personal care, updated October 14, 2025. British Columbia was last updated June 19, 2026. Alberta's enduring-power and personal-directive pages both say 18. Quebec's hub update line is 23 février 2023. Yukon's enduring-power page loaded (no Cloudflare this time), last updated 2026-03-30, and says a Yukoner over 19 who is mentally capable should have one, and that it stops at death. The advance-directive page loaded, last updated 2026-04-10. Saskatchewan's adults page does not say a personal attorney lacks health-care authority, and the post does not say that. Manitoba's health-care directive page prints no age, and the post states none. The Manitoba guidebook PDF (prepared October 2014, still the file at the cited URL) says a power of attorney deals with financial affairs and not personal decisions, and that there is no required form.

### Mismatches fixed

- Ontario said family, including a spouse, cannot automatically "take over property". The Ontario page says they cannot automatically step in to make financial decisions. The sentence was narrowed to that wording.
- Form RC59 at `https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc59.html` returned HTTP 404. No live page states that 404, so the dead URL was removed from the post and from Sources. The authorize-a-representative page, after the personal-account section was opened, says Form AUT-01 is for offline access by phone, mail, fax, and in person, that a separate signed form is required for each representative, that it must be sent within six months, and that it does not provide online access. The AUT-01 form page offers `aut-01-fill-25e.pdf`. The post now says those live instructions do not describe RC59.
- The Northwest Territories competency PDF at `justice.gov.nt.ca` returned an HTML gateway error to curl and to headless Chrome. Re-pointed to the live PDF at `https://gnwt.ca/sites/default/files/documents/Test%20for%20Competency%20for%20a%20Power%20of%20Attorney.pdf` (the GNWT resource page says that file was issued April 21, 2026; that date is not added as a figure). The PDF still says a springing or enduring power of attorney lets the attorney do, for property, what the donor could do if mentally capable, except make a will.
- The NWT personal-directives page still prints age 19, "not a will or a power of attorney", and the bars on financial decisions, anything illegal, and instructions after death. It also says the site is no longer being updated. The cell now says that.
- Nunavut: the download says "Current to: February 17, 2013" and that it is not an official statement of the law. It does not name a personal-care document. The consolidation HTML page says "This consolidation is not up to date" and names S.Nu. 2020, c. 15, s. 142(3). The post had attributed "not up to date" to the file. It now splits those two sentences and links both pages. CanLII's text of the Legislation Act places the Powers of Attorney Act in the list of Acts amended by that section, which replaces "Commissioner, on the recommendation of the Minister" with "Minister". That is not a personal-care document. No newer full consolidation was found. CanLII's copy of the Act is still the February 17, 2013 text.
- Quebec's "by a court" and "no effect until homologated" sentences are on `faire-homologuer-mandat-de-protection`, which says you go to the tribunal to bring the mandat into force and that it has no effect until homologated. That page was added to Sources and linked. The hub page still supplies the document name and the 23 février 2023 update line.

### Dead links

- RC59: HTTP 404. Removed. Not left as a source.
- Former NWT competency URL: gateway HTML, not the PDF. Re-pointed to the live GNWT PDF.
- Nunavut legislation (download and HTML page): headless Chrome and curl received a Cloudflare interstitial (HTTP 403). A same-day retrieval of both URLs returned the consolidation text and the "not up to date" note. Saved under `pages/nu-act.txt` and `pages/nu-html-note.txt`, with the 403 captures kept. The post still points at those official URLs because they are the pages that state the claims. Flagged here. Not treated as a 404.

Yukon.ca loaded in headless Chrome today. The drafter's Cloudflare copies were not needed.

### Hero

`public/images/blog/power-of-attorney-canada-guide.png`: 1024×1024, 201,813 bytes, IPTC `trainedAlgorithmicMedia` XMP present. Two empty armchairs in a living room, a residential street outside. No text, logos, coins, screens, or people. The framed picture has no readable lettering. Topic link is a conversation between two seats, which fits a planning document. PASS.

### Checklist items that are not PASS

Both posts, same three:

- Item 6, Evidence-first money page: N/A. Family is core, `money` is false. Agent check 6a is recorded in each brief and is not printed by the checklist, which skips 6a unless the page is a money page.
- Item 14, Core Web Vitals: MANUAL. Lighthouse was not run. Neither post adds a script or an embed.
- Item 20, Pilot gate: N/A. Family is core.

Agent checks 2a and 4a are PASS, by `cloud checker 2026-12-12 d (fresh)`, on 2026-12-12.

## Builds

`npm ci`, `npm run build:preview`, `node scripts/content/sisters.mjs`, `npm run content:check -- --date 2026-12-12`, and `npm run build` all exited 0. `out/` and `.next/` were not committed. `content/sisters.json` is gitignored.
