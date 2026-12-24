import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const UPDATED = '2026-12-22';
const HUB = '/category/insurance/home-tenant/';
const ACT = 'https://www.ontario.ca/laws/statute/98c19';
const CAO = 'https://www.condoauthorityontario.ca/before-you-buy-or-rent-a-condo/fees-and-finances/insurance/';
const CAOQ = 'https://www.condoauthorityontario.ca/knowledge-base/what-does-condo-insurance-cover/';
const CAOG = 'https://www.condoauthorityontario.ca/wp-content/uploads/2023/09/CAOs-Buyers-Guide_2025.pdf';
const SPA = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_09';
const REG = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12_43_2000';
const BCC = 'https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-corporation-insurance';
const BCO = 'https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/finances-and-insurance/strata-owner-and-tenant-insurance';

const disclaimer = `General education, not insurance, legal, or tax advice, and not a reading of your declaration or by-laws. Ontario text is the Condominium Act, 1998 as consolidated to December 31, 2025, e-Laws currency date December 9, 2026. British Columbia text is the Strata Property Act, Part 9, current to December 15, 2026, and the Strata Property Regulation, current to December 15, 2026. The B.C. owner page was published July 23, 2025. The Condominium Authority of Ontario insurance pages and buyers' guide were read on December 22, 2026. Dollar figures in the labelled illustration are made up so the statutory "lesser of" test can be shown. They are not a deductible, a premium, or a repair invoice. A standard unit is whatever your by-law or declarant's schedule says. Have the corporation's certificate and a licensed broker in front of you before you buy or decline an endorsement.`;

const content = `<div class="container">

    <div class="hook">
        Ontario condo insurance coverage is a split. <span class="highlight">The corporation insures the standard unit and the common elements. You insure improvements, contents, and any loss assessment or deductible the corporation charges back to your unit.</span> The short version of the gaps sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Ontario <a href="${ACT}">section 99</a> requires the corporation to insure units and common elements for major perils, including water escape, at replacement cost subject to a reasonable deductible. Improvements above the standard unit are left out. Deductible and loss assessment cover on the owner policy pays when you must cover the corporation's deductible.</p>

    <table>
        <caption>Ontario condo insurance coverage: corporation policy versus owner policy, reviewed December 22, 2026</caption>
        <thead>
            <tr>
                <th>Item</th>
                <th>Who insures it in Ontario</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Standard unit and common elements, major perils</td>
                <td>Corporation, under section 99. Replacement cost, subject to a reasonable deductible.</td>
            </tr>
            <tr>
                <td>Improvements or betterments above the standard unit</td>
                <td>Owner. Section 99 does not insure improvements. The standard unit is the section 56 by-law, or the section 43 schedule if there is no by-law.</td>
            </tr>
            <tr>
                <td>Contents, and living elsewhere after a loss</td>
                <td>Owner. The Authority tells owners to keep their own insurance for fixtures, furnishings, equipment, and personal property.</td>
            </tr>
            <tr>
                <td>Corporation deductible at the start</td>
                <td>Common expense under section 105, shared by the owners.</td>
            </tr>
            <tr>
                <td>Loss assessment or deductible chargeback</td>
                <td>The owner, if section 105 or a by-law adds the amount to that unit. The buyers' guide calls the matching owner cover deductible and loss assessment.</td>
            </tr>
        </tbody>
    </table>
    <p>The household stack around that unit policy is in the <a href="/ebooks/insurance-guide/">Canadian Insurance Guide</a>. British Columbia uses a strata policy with the same split in different words: original fixtures on the strata policy, later betterments and a deductible charged to a responsible owner on yours. <a href="${SPA}">Section 149</a> is the strata duty.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Ontario section 99 defines major perils, including water escape, and excludes improvements measured against a standard unit. The standard unit is the by-law, or, if there is no by-law, the declarant's schedule.</li>
            <li>Ontario section 105 makes the corporation's deductible a common expense, then adds the lesser of the repair cost and the deductible to the owner's common expenses if the owner, a lessee, or a permitted resident causes the damage by an act or omission. A by-law can widen that charge.</li>
            <li>British Columbia section 158 makes the deductible a common expense, and section 158 also lets the strata sue an owner who is responsible for the loss. The province's own page says responsibility does not require negligence.</li>
            <li>The <a href="${REG}">Strata Property Regulation</a>, current to December 15, 2026, sets a liability minimum of $2,000,000 and defines fixtures. It does not set your deductible.</li>
            <li>The <a href="${BCO}">owner page</a> published July 23, 2025 says strata deductibles can range from $100,000 to $750,000 or higher.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#ontario">Ontario coverage summary</a></li>
            <li><a href="#split">Corporation versus owner</a></li>
            <li><a href="#betterments">Betterments</a></li>
            <li><a href="#deductible">Who pays the deductible</a></li>
            <li><a href="#certificate">The certificate</a></li>
            <li><a href="#table">Ontario and B.C. side by side</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <p class="did-you-know" data-info-gain>From the statutes linked below: an Ontario water-escape loss to a standard unit is the corporation's section 99 policy, and the deductible starts as a common expense under section 105 unless the owner caused the damage or a by-law widens the charge. In British Columbia the same leak is the strata's section 149 policy, the deductible is a common expense under section 158, and the strata may sue a responsible owner for that deductible even when the province's page says negligence is not required.</p>

    <h2 id="ontario">What does Ontario condo insurance coverage include?</h2>
    <p>The corporation's property policy covers the standard unit and the common elements. Your policy covers the rest, including improvements and a deductible or loss assessment charged to your unit. The <a href="${CAOQ}">Authority's condo-insurance explainer</a> says the corporation's insurance covers what is in the standard unit, and that personal insurance covers the gaps for non-standard parts of the unit. The <a href="${CAOG}">CAO buyers' guide</a> lists improvements, contents, liability, deductible and loss assessment, additional living expense, and locker or parking cover as the usual owner-policy pieces.</p>

    <h2 id="split">What does the corporation insure, and what is left to you?</h2>
    <p>In Ontario the corporation insures the units and the common elements for a listed set of perils, on its own behalf and on behalf of the owners. <a href="${ACT}">Section 99</a> says the perils are the major perils, plus any other perils the declaration or the by-laws add. Major perils mean fire, lightning, smoke, windstorm, hail, explosion, water escape, strikes, riots or civil commotion, impact by aircraft or vehicles, and vandalism or malicious acts. The policy must cover replacement cost, subject to a reasonable deductible. An exclusion for faulty or improper material, workmanship, or design is not effective against damage that would otherwise be insured. No act of a person is a breach of the policy if the act is prejudicial to the corporation or the owners. The insurer cannot terminate unless it gives the corporation, and any insurance trustee, at least 60 days' notice by registered mail.</p>
    <p>Improvements are the carve-out. Section 99 says the duty to insure does not include damage to improvements made to a unit. What counts as an improvement is measured against a standard unit for that class of unit. The standard unit is the one in a by-law made under section 56, if the board has passed that by-law. If it has not, it is the schedule in section 43. The <a href="${CAO}">Condominium Authority of Ontario</a> tells owners to read that definition. It says fixtures, furnishings, equipment, and personal property are generally not part of a standard unit, and that owners should keep their own insurance for those items. "Generally" is the authority's word. Your schedule can differ. The wider gaps page, which is not this statute walk-through, is <a href="/blog/home-tenant-insurance-coverage-gaps-canada/">home and tenant coverage gaps</a>.</p>
    <p>Small insurance cheques have a routing rule. <a href="${ACT}">Section 100</a> says that if the proceeds are less than 15 per cent of the replacement cost of the property the policy covers, the insurer pays the corporation or the person the corporation names, despite an insurance trust agreement. The corporation then uses the money to repair, unless the owners vote to terminate. This page does not walk through termination. The 15 per cent line is only the routing rule for a smaller payout.</p>
    <p>British Columbia's list is in the Act and the regulation, not in a brochure. <a href="${SPA}">Section 149</a>, in a Part 9 that is current to December 15, 2026, requires property insurance on common property, common assets, buildings shown on the strata plan, and fixtures built or installed on a strata lot by the owner developer as part of the original construction. That fixtures clause does not apply to a bare land strata plan. The property insurance must be full replacement value, except in prescribed circumstances, and it must insure against major perils set out in the regulations, plus any perils the bylaws add. <a href="${REG}">Section 9.1 of the Strata Property Regulation</a>, current to December 15, 2026, defines major perils as fire, lightning, smoke, windstorm, hail, explosion, water escape, strikes, riots or civil commotion, impact by aircraft and vehicles, and vandalism and malicious acts. The same section defines fixtures as items attached to a building, including floor and wall coverings and electrical and plumbing fixtures, but not refrigerators, stoves, dishwashers, microwaves, washers, dryers, or other items that can be removed without damage to the building.</p>
    <p>Liability is a separate duty. Section 150 requires the strata to insure against liability for property damage and bodily injury, of at least the amount in the regulations. <a href="${REG}">Section 9.2</a> sets that minimum at $2,000,000. Ontario's section 102 requires liability insurance for the corporation as occupier of the common elements, or of land the corporation holds as an asset, and for boilers, machinery, pressure vessels, and motor vehicles. Section 102 does not print a dollar minimum. This page will not supply one. Water that enters from the street, rather than from a pipe the corporation insures, is a home-policy question of its own, in <a href="/blog/overland-flood-insurance-canada/">overland flood insurance</a>.</p>

    <h2 id="betterments">What is a betterment, and who insures it?</h2>
    <p>A betterment is an improvement over the standard the statute uses, and it is yours to insure. In Ontario that standard is the standard unit. Anything the schedule or the by-law treats as an improvement is outside section 99. The Condominium Authority says owners are responsible for insuring those non-standard parts, and that governing documents can require the owner to carry insurance even though the Act does not force every owner to buy a policy. Section 103 says nothing in the Act restricts an owner from insuring an insurable interest. Section 105 says the amount an owner can be required to pay toward the corporation's deductible is itself an insurable interest of the owner. That is the statutory reason a unit policy can cover a chargeback.</p>
    <p>In British Columbia the original fixtures ride on the strata policy. Later improvements do not, unless the strata chooses optional cover. Section 152 allows the strata to insure fixtures that were not part of the original construction. It does not require it. <a href="${SPA}">Section 161</a> says an owner may insure the strata lot and the original fixtures against perils the strata does not insure, and for amounts above the strata's limits. The owner may also insure other fixtures, improvements to the original fixtures, loss of rental value above the strata's rental cover, and liability for property damage and bodily injury. On a bare land strata, section 161 lets the owner insure the buildings and fixtures on the lot, which matches section 149 taking those buildings off the strata's mandatory list.</p>
    <p>The <a href="${BCO}">B.C. owner and tenant page</a>, publication date July 23, 2025, uses the word betterments for improvements made by the current or a previous owner, up to a stated limit on the owner's policy. It also says a condo policy is what owners use for contents, living elsewhere after an insured loss, upgrades, and the strata deductible if the owner is responsible. None of that is in the strata's policy. Tenants are told the same thing about contents, liability, and the deductible. A tenant's water-damage and sewer-backup options are additional covers to discuss with a broker. The page does not print a premium.</p>

    <h2 id="deductible">Who pays the corporation's deductible?</h2>
    <p>Ontario starts with the owners as a group, then shifts a capped amount onto one unit when someone in that unit caused the damage. <a href="${ACT}">Section 105</a> says that if the corporation's policy has a deductible, the part of the loss the deductible excludes is a common expense. That is the default. Subsection (2) changes it when an owner, a lessee of an owner, or a person living in the unit with the owner's permission or knowledge causes damage to the owner's unit by an act or omission. The amount added to that unit's common expenses is the lesser of the cost of repairing the damage and the deductible limit. The statute's words are "damage to the owner's unit." It does not, in that subsection, say the owner pays the deductible for damage that is only in the hallway. A by-law under subsection (3) can extend the circumstances, if the damage was not caused by an act or omission of the corporation or its directors, officers, agents, or employees. The <a href="${CAO}">Condominium Authority</a> says some corporations use that kind of by-law so an owner pays the corporation's deductible even when no one is directly at fault. It also says deductibles can range from a few hundred dollars to tens of thousands. That is the authority's range, not a quote.</p>
    <div class="example-box">
        <p>Labelled illustration, not a deductible and not a repair quote. The corporation's water-escape deductible is $25,000. A dishwasher supply line in the unit lets go. The repair inside that unit is $8,000. If section 105 applies because the owner, a lessee, or a permitted resident caused the damage by an act or omission, the amount added to the unit's common expenses is the lesser of those two figures. A second illustration uses the same deductible and a repair of $40,000. The lesser of the repair and the deductible is the figure the subsection names. Damage outside the unit, and a by-law that widens the charge, are not in this illustration.</p>
    </div>
    <p>On those inputs, the lesser of the repair cost and the deductible is $8,000 in the first case and $25,000 in the second. The common-expense default in subsection (1) is what remains for any part of a loss the chargeback does not move onto the unit.</p>
    <p>British Columbia splits the same problem differently. <a href="${SPA}">Section 158</a> says payment of a deductible on the strata's insurance is a common expense, contributed through strata fees, subject to the regulations. That does not limit the strata's capacity to sue an owner to recover the deductible if the owner is responsible for the loss or damage that gave rise to the claim. A special levy or a contingency-reserve withdrawal to pay a deductible the strata must pay does not need the usual owners' vote, unless the strata has decided not to repair under section 159. Section 159 allows a three-quarter vote, at a meeting held no later than 60 days after the insurance money is received, not to repair. The <a href="${BCC}">strata corporation insurance page</a> says the owner does not have to be negligent to be responsible. The <a href="${BCO}">owner page</a> gives the example: a dishwasher water hose that breaks and floods common property and other strata lots, and the owner can be deemed responsible.</p>
    <p>The same <a href="${BCC}">corporation page</a> says deductibles on listed coverages are set amounts. Its own example of a set amount is $50,000. It says earthquake deductibles are different: typically 10% to 20% of the building's full replacement value, not of the loss.</p>
    <p>The <a href="${BCO}">owner page</a> says strata deductibles can range from $100,000 to $750,000 or higher, and that an owner's policy can cover some or all of that cost. Those are the pages' ranges and the page's example. They are not your building.</p>
    <p>Labelled illustration. The owner page's example of how responsibility can arise is a dishwasher water hose. The deductible used here is $45,000, with the repair above that deductible. Section 158 is what lets the strata sue for the deductible portion. The $45,000 is made up. It is not the set-amount example on the corporation page and it is not a figure inside the owner page's range.</p>
    <p>Owners and tenants are named insureds on the strata policy. Section 155 says the named insureds include the strata corporation, the owners and tenants from time to time, and the people who normally occupy the strata lots, despite what the policy says. That is a statutory status. It is not a promise that no one will ask you for the deductible. Section 158 is the asking. Section 162 says the strata policy and an owner's policy are not "other insurance" towards each other unless they are issued on the same property, and they are not brought into contribution unless they are on the same property. Buy the owner's policy for the gap. Do not assume the two contracts cancel each other.</p>

    <h2 id="certificate">What should you ask for from the corporation?</h2>
    <p>Ask for the certificate and the standard-unit document, not a verbal summary at the desk. <a href="${ACT}">Section 104</a> says an insurer under a policy the Act requires must give the corporation a certificate or memorandum of insurance declaring the coverage carried on behalf of all owners. Section 105.1 says the board must give owners a notice, in accordance with the regulations, with information about the insurance in section 39, section 99, section 102, and section 105. This page does not quote the regulation's form. At the turnover meeting, section 43 requires the declarant to hand over copies of all policies and the related certificates or memoranda. Within 30 days after that meeting, the declarant must deliver the schedule of what a standard unit is, for each class of unit, for repair after damage and for insurance. If the board later passes a standard-unit by-law under section 56, that by-law is the definition section 99 uses.</p>
    <p>Read four lines on the Ontario certificate before you buy a unit policy. Which perils are insured, and is water escape among them. What the deductible is for water escape, and whether a by-law extends section 105 beyond an act or omission inside the unit. Whether the standard unit is a by-law or the declarant's schedule, and whether your flooring and kitchen are inside it. The termination clause <a href="${ACT}">section 99</a> deems into the policy is 60 days' notice by registered mail. If the certificate is silent on an improvement you paid for, price that improvement on your own policy. The authority's insurance page is the consumer restatement. The Act is the rule.</p>
    <p>In British Columbia, <a href="${SPA}">section 154</a> requires an annual review of whether the insurance is adequate, a report on coverage at each annual general meeting, and notice to owners and tenants as soon as feasible of any material change, including any increase in a deductible. </p>
    <p>The <a href="${BCC}">corporation page</a> says insurers must give 30 days' advance notice of an intention not to renew, or of a material change, so the strata can look elsewhere. Ask the strata manager for the current certificate, the deductible for water escape, the earthquake deductible if the building carries earthquake cover, and the date of the last full-replacement appraisal. The page says insurers ask for an appraisal done within the past two or three years. It does not print a fine for an old appraisal. The household order of policies, once you know the deductible you might have to pay, is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>. Buying a second policy for a loss the strata policy already pays is <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a>. Moving into a condo from a house does not keep the old homeowner assumptions, which is the point of <a href="/blog/housing-decisions-retirement/">housing decisions in retirement</a>.</p>

    <h2 id="table">How do Ontario and British Columbia assign the same loss?</h2>
    <p>The rows are the statutes and the two government pages linked in this section. A declaration, a by-law, or a strata bylaw can add duties. Section 99 and section 149 are mandatory duties on the texts read today. Those texts do not say a by-law can drop them. Alberta and Quebec condo statutes are not in this table. They were not the texts read for these rows.</p>
    <table>
        <caption>Loss, policy, and deductible: Ontario Condominium Act and B.C. Strata Property Act</caption>
        <thead>
            <tr>
                <th>Loss</th>
                <th>Ontario</th>
                <th>British Columbia</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Fire or water escape damaging the standard unit and common elements</td>
                <td>Corporation's section 99 policy. Major perils include water escape. Replacement cost, subject to a reasonable deductible.</td>
                <td>Strata's section 149 policy. Major perils in the regulation include water escape. Full replacement value. Original fixtures are in. Later improvements are not, unless the strata buys optional cover.</td>
            </tr>
            <tr>
                <td>An improvement or betterment above that standard</td>
                <td>Not part of the section 99 duty. The owner insures it. The standard unit is the section 56 by-law or the section 43 schedule.</td>
                <td>Section 161 lets the owner insure improvements to original fixtures, and other fixtures. The owner page calls these betterments, up to the limit the owner bought.</td>
            </tr>
            <tr>
                <td>Contents, and living elsewhere</td>
                <td>Not the corporation's property policy. The authority tells owners to insure personal property themselves.</td>
                <td>The owner page says the strata policy does not cover contents or the cost of living elsewhere. The owner's policy does, if it was bought.</td>
            </tr>
            <tr>
                <td>Who pays the property deductible at the start</td>
                <td>Section 105: a common expense, shared.</td>
                <td>Section 158: a common expense, through strata fees.</td>
            </tr>
            <tr>
                <td>When one owner can be charged</td>
                <td>If the owner, a lessee, or a permitted resident causes damage to that owner's unit by an act or omission: the lesser of the repair cost and the deductible. A by-law can extend this if the corporation did not cause the damage.</td>
                <td>The strata may sue an owner who is responsible for the loss. The province's pages say negligence is not required. A dishwasher water hose is the owner page's example.</td>
            </tr>
            <tr>
                <td>Liability insurance the corporation must buy</td>
                <td>Section 102 requires it for the common elements or land the corporation holds as an asset, and for specified equipment. No dollar minimum is printed in that section.</td>
                <td>Section 150, and the <a href="${REG}">regulation's minimum of $2,000,000</a>.</td>
            </tr>
        </tbody>
    </table>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What does Ontario condo insurance coverage include?</h3>
    <p>The corporation insures the standard unit and the common elements for major perils. The owner insures improvements, contents, liability, and any deductible or loss assessment charged to the unit. The standard unit is the by-law or the declarant's schedule.</p>
    <h3>What is loss assessment coverage on a condo policy?</h3>
    <p>The Condominium Authority of Ontario buyers' guide lists deductible and loss assessment as owner-policy cover for when you must pay the corporation's deductible or repair damage to common elements and other units. Ask a broker whether your unit policy includes that cover, and for how much.</p>
    <h3>Does the condo corporation's insurance cover my renovations?</h3>
    <p>Not the improvements above the standard the statute uses. Ontario section 99 leaves improvements out and measures them against the standard unit. British Columbia section 149 covers original-construction fixtures. Later improvements are the owner's section 161 policy unless the strata has chosen to insure them. Read the schedule or the by-law before you assume a new floor is included.</p>
    <h3>If a toilet leaks into the unit below, does the owner pay the whole deductible?</h3>
    <p>Only if the rule that applies to you says so. In Ontario, section 105 adds the lesser of the repair cost and the deductible to your common expenses when you, your lessee, or a permitted resident caused damage to your unit. A by-law may widen that. In British Columbia, section 158 lets the strata sue if you are responsible, and the government page says that does not require negligence. The amount is the deductible on the certificate, not a number from this article.</p>
    <h3>What is a standard unit in Ontario?</h3>
    <p>It is the description in a by-law under section 56, if one exists. If the board has not passed that by-law, it is the schedule the declarant must deliver under <a href="${ACT}">section 43</a> within 30 days after the turnover meeting. The same consolidation runs to December 31, 2025, with an e-Laws currency date of December 9, 2026. Your corporation's document controls the list of items.</p>
    <h3>How large can a B.C. strata deductible be?</h3>
    <p>The <a href="${BCO}">owner page</a> published July 23, 2025 says deductibles can range from $100,000 to $750,000 or higher.</p>
    <p>The <a href="${BCC}">corporation page</a> uses $50,000 as its example of a set deductible on other coverages, and it says earthquake deductibles are typically 10% to 20% of full replacement value. Neither figure is your building. Ask for the certificate.</p>
    <h3>Does the strata's insurer just pay and walk away from the owner?</h3>
    <p>The deductible is still a common expense, and the strata can still pursue a responsible owner. Section 155 makes owners and tenants named insureds. Section 158 keeps the right to sue for the deductible. Those are different sentences. Being a named insured is not the same as being excused from the deductible.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ACT}">Ontario e-Laws: Condominium Act, 1998, S.O. 1998, c. 19 (consolidation period December 31, 2025; currency date December 9, 2026)</a>, reviewed December 22, 2026</li>
        <li><a href="${CAO}">Condominium Authority of Ontario: Insurance</a>, reviewed December 22, 2026</li>
        <li><a href="${CAOQ}">Condominium Authority of Ontario: How does condo insurance work</a>, reviewed December 22, 2026</li>
        <li><a href="${CAOG}">Condominium Authority of Ontario: Residential Condo Buyers' Guide (deductible and loss assessment)</a>, reviewed December 22, 2026</li>
        <li><a href="${SPA}">King's Printer, British Columbia: Strata Property Act, Part 9 (current to December 15, 2026)</a>, reviewed December 22, 2026</li>
        <li><a href="${REG}">King's Printer, British Columbia: Strata Property Regulation, Part 9 (current to December 15, 2026)</a>, reviewed December 22, 2026</li>
        <li><a href="${BCC}">Province of British Columbia: Insurance for strata corporations</a>, reviewed December 22, 2026</li>
        <li><a href="${BCO}">Province of British Columbia: Strata owner and tenant insurance (publication date July 23, 2025)</a>, reviewed December 22, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — the base form, including the condo row in brief.</li>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a> — water from outside, which a unit policy may still exclude.</li>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — drain backup on a unit or house policy.</li>
        <li><a href="/blog/earthquake-insurance-canada/">Earthquake insurance</a> — the percentage deductible on a unit or house endorsement.</li>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — when a small claim is not worth filing.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance</a> — the renter's form when the condo unit is leased.</li>
        <li><a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">Vacant home and snowbird rules</a> — absence conditions on a unit policy.</li>
        <li><a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping without over-insuring</a> — do not buy the strata's loss twice.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — where the unit policy sits in the stack.</li>
        <li><a href="/blog/housing-decisions-retirement/">Housing decisions in retirement</a> — a condo move does not keep the old homeowner policy.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The certificate is one page. The chargeback is the rest of the file.</strong></p>
        <p>The Canadian Insurance Guide covers condo, home, and tenant policies, including the deductible an owner can be asked to pay. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rental-property-insurance-canada/">Landlord insurance: what a home policy does not cover on a rental</a> &middot; <a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> &middot; <a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a></p>

    ${batchFooter(D, 'Insurance', disclaimer, UPDATED)}

</div>`;

export const condoInsuranceCanadaPost = {
  ...batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'condo-insurance-canada',
  title: 'Ontario Condo Insurance Coverage: Unit vs Deductible',
  excerpt:
    'Ontario condo insurance coverage explained: the corporation insures the standard unit, you insure improvements, and loss assessment can charge the deductible.',
  content,
  }),
  updated: UPDATED,
};
