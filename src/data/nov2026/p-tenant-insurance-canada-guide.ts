import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/insurance/home-tenant/';
const FCAC_HOME = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html';
const FCAC_CLAIM = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/make-claim.html';
const IBC_FLOOD = 'https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance';
const IBC_GLOSS = 'https://www.ibc.ca/insurance-basics/glossary';
const ON_LEASE = 'https://www.ontario.ca/page/guide-ontarios-standard-lease';
const BC_LEASE = 'https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/starting-a-tenancy/tenancy-agreements';
const TAL = 'https://www.tal.gouv.qc.ca/en/summary-decisions-conditions-of-the-lease';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';

const disclaimer = `General education, not insurance or legal advice, and not a reading of your lease or policy. Tenant-cover descriptions are from the Financial Consumer Agency of Canada, Insurance Bureau of Canada, FSRA and the AMF. Ontario lease rules are from the standard-lease guide updated December 15, 2026. British Columbia rules are from the Residential Tenancy Branch page last updated March 4, 2026. Quebec examples are from the Tribunal administratif du logement summary-decisions page. Dollar results in the labelled examples are illustrations, not a premium, a liability limit, or a claim payment. Confirm the current lease, the current policy, and the current tribunal or branch page before you rely on a requirement.`;

const content = `<div class="container">

    <div class="hook">
        The landlord's policy insures the building. It does not replace your sofa, and it does not defend you if a guest is hurt. <span class="highlight">Tenant insurance is contents, liability, and extra living costs, and a lease can require the liability piece even when the statute does not.</span> The occupancy map sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Tenant insurance in Canada covers a renter's belongings, personal liability, and extra living costs after an insured loss. The Financial Consumer Agency of Canada says tenant cover may pay for possessions, accidental damage to the rented home, visitor injuries, and additional living expenses. Ontario's standard lease lets the parties require liability insurance. Contents cover remains the tenant's choice.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>FCAC lists three jobs for tenant insurance: possessions, liability for damage or injury, and additional living expenses within a limit.</li>
            <li>Ontario's standard lease, section 11, lets landlord and tenant agree that the tenant must have liability insurance and must show proof if asked. Contents insurance is optional for the tenant.</li>
            <li>British Columbia's Residential Tenancy Branch lists tenant's insurance requirements as an additional term that is generally binding if the tenant agrees and the term does not contradict the Act.</li>
            <li>Quebec's Tribunal administratif du logement has upheld a liability-insurance clause agreed at the start of the lease, and has refused an attempt to add that clause later as a disguised rent increase.</li>
            <li>Actual cash value pays depreciated value. Replacement cost pays to replace with a similar item. FSRA tells buyers to ask which one the policy uses.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: Ontario, British Columbia and Quebec lease rules on requiring tenant insurance, set beside FCAC's contents, liability and living-expense list and labelled claim examples that keep actual cash value separate from replacement cost.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#covers">What does tenant insurance cover?</a></li>
            <li><a href="#ontario">Can an Ontario landlord require tenant insurance?</a></li>
            <li><a href="#bc">What does British Columbia allow in a tenancy agreement?</a></li>
            <li><a href="#quebec">What has Quebec's housing tribunal said?</a></li>
            <li><a href="#acv">Actual cash value or replacement cost?</a></li>
            <li><a href="#roommates">Roommates, sublets and additional occupants</a></li>
            <li><a href="#examples">Worked claim examples</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="covers">What does tenant insurance cover?</h2>
    <p>It covers the renter's side of the loss, not the landlord's building. <a href="${FCAC_HOME}">FCAC's home-insurance page</a> says tenant's insurance, sometimes called renter's insurance, may pay for damage to or loss of possessions, personal property stolen from a vehicle, accidental damage the tenant causes to the rented apartment or home, injury to visitors, and additional living expenses within a certain limit if the tenant cannot live in the unit after a covered loss. The agency also says you should have enough insurance to cover the cost of replacing everything in the home.</p>
    <p><a href="${AMF}">The AMF</a> says tenant home insurance is not obligatory in Quebec, and still calls it essential. Its example is a kitchen fire that spreads: the tenant can be held responsible for building damage even if the landlord is insured, and can also face the cost of replacing personal belongings. Liability cover is the piece that answers the building claim. Contents cover is the piece that answers the sofa.</p>
    <p><a href="${IBC_FLOOD}">IBC</a> says standard home, condo and tenant policies cover additional living expenses when the home is unliveable after an insured loss. ALE pays the increase over normal living costs, not every bill. If a sewer backup or overland flood is not an insured peril on the tenant form, ALE does not start. Those water endorsements are separate questions, covered in the sewer-backup and overland-flood guides.</p>
    <p>The landlord's policy is a different contract. It can rebuild the building. It does not automatically pay the tenant's contents, and it can still pursue the tenant if the tenant's negligence caused the loss. That is why liability cover is the clause landlords write into leases. Contents cover is the clause tenants buy for themselves.</p>

    <div class="table-wrapper">
        <table>
            <caption>Who usually insures what in a rented home, from FCAC and AMF pages read December 24, 2026</caption>
            <thead>
                <tr><th>Loss</th><th>Landlord's building policy</th><th>Tenant policy</th></tr>
            </thead>
            <tbody>
                <tr><td>Building structure</td><td>Usually the landlord's form</td><td>Not the tenant's building</td></tr>
                <tr class="highlight-row"><td>Tenant's belongings</td><td>Not the tenant's contents</td><td>Contents cover, if bought</td></tr>
                <tr><td>Tenant liability for fire or injury</td><td>Landlord may still claim against the tenant</td><td>Personal liability, if bought</td></tr>
                <tr><td>Hotel after an insured tenant loss</td><td>Not the tenant's ALE</td><td>Additional living expenses, within the limit</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a split of jobs. It is not a promise that every landlord form or every tenant form matches the usual pattern. Read both contracts.</p>

    <h2 id="ontario">Can an Ontario landlord require tenant insurance?</h2>
    <p>Yes, if the lease says so, and the requirement the standard lease describes is liability insurance. The <a href="${ON_LEASE}">Guide to Ontario's standard lease</a>, updated December 15, 2026, says that in section 11 the landlord and tenant can agree whether the tenant must have liability insurance. If the landlord asks for proof of coverage, the tenant must provide it. It is up to the tenant to get contents insurance if they want it.</p>
    <p>The standard lease is required for most residential tenancy agreements signed on or after April 30, 2018. It does not apply to care homes, mobile-home sites, land-lease communities, most social housing, and certain other tenancies. A lease cannot take away a right under the Residential Tenancies Act. Additional terms that try to do that are void. The Landlord and Tenant Board is the Ontario body for disputes under the Act. This page is not a Board decision and not legal advice.</p>
    <p>Two practical points follow from the guide's wording. First, the insurance box has to be completed. A blank section 11 is not a requirement. Second, the guide separates liability from contents. A landlord can require liability cover. The tenant still chooses whether to insure belongings. A landlord who wants a minimum liability limit should write that limit in plain language in the additional terms, and should ask for the declarations page, not a vague assurance that "I have insurance."</p>
    <p>The standard lease also says the tenant needs the landlord's permission to assign or sublet, and that the landlord cannot arbitrarily or unreasonably withhold consent. Insurance does not travel automatically to a new occupant. If someone else will live in the unit, tell the insurer. A roommate who is not named can be outside the "you and your family" circle FCAC describes. Ask who the policy covers before the extra person moves in.</p>

    <h2 id="bc">What does British Columbia allow in a tenancy agreement?</h2>
    <p>A landlord can put a tenant-insurance requirement in the agreement as an additional term. The <a href="${BC_LEASE}">Residential Tenancy Branch tenancy-agreements page</a>, last updated March 4, 2026, says additional terms are generally binding if the tenant agrees to them and if they do not contradict the Residential Tenancy Act. The page lists tenant's insurance requirements beside smoking restrictions and late-rent fees. An additional term that seems unclear or unfair might not be enforceable.</p>
    <p>The same page says every agreement needs the standard terms required by the Act, and that landlords must give the tenant a copy within 21 days of signing. Changes need agreement from both sides and should be in writing. A landlord who wants insurance after the tenancy starts cannot simply announce it. The term has to be a valid part of the agreement.</p>
    <p>The Act itself, on the pages opened for this article, is not the source of a universal insurance mandate. The requirement, when it exists, comes from the agreement. Dispute resolution at the Branch is the path if a term is illegal or unconscionable. Keep the signed agreement and the policy declarations page together. If a notice to end a tenancy is later based on a missing policy, the wording of the clause will matter. Vague language is a weaker foundation than a clear requirement.</p>

    <h2 id="quebec">What has Quebec's housing tribunal said?</h2>
    <p>The Tribunal administratif du logement has treated a clearly agreed liability-insurance clause as enforceable, and has treated a later attempt to add one as a disguised rent increase. On the <a href="${TAL}">TAL summary-decisions page</a>, one published summary says a building by-law requiring liability insurance cannot be declared illegal, and that the lessee had a duty, when signing, to research the obligation. The outcome in that summary was that the lessee must take out liability insurance and provide proof. The cited decision is 9355-9706 Québec inc. c. Kwart Owusu, December 17, 2019.</p>
    <p>A later summary goes the other way on timing. In Di Lillo c. Fekrache, October 19, 2022, the lessor asked to amend the building by-law to require liability insurance. The application was dismissed. The published reason is that allowing that amendment would be tantamount to a disguised rent increase, contrary to the law and the Regulation respecting the criteria for the fixing of rent.</p>
    <p>Those summaries are information, not a prediction of the next file. The AMF's consumer page still says tenant insurance is not obligatory, and still says it is essential. A Quebec tenant should read the lease and any building by-law that was attached when the lease was signed. A landlord who wants the clause should put it in at the start, in clear language, rather than trying to add it at renewal without the tenant's agreement.</p>

    <div class="table-wrapper">
        <table>
            <caption>Lease rules on tenant insurance, official pages read December 24, 2026</caption>
            <thead>
                <tr><th>Province</th><th>What the official page says</th><th>What to check in the document</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Ontario</td><td>Standard lease s. 11: parties can require liability insurance; contents cover is the tenant's choice</td><td>Which box is ticked, and whether proof can be requested</td></tr>
                <tr><td>British Columbia</td><td>RTB: tenant's insurance requirements can be an additional term if agreed and not contrary to the Act</td><td>Clear wording, and whether the term was agreed</td></tr>
                <tr><td>Quebec</td><td>TAL summaries: a clause agreed at signing can be upheld; adding one later can be refused as a disguised rent increase</td><td>Lease and building by-law at signing</td></tr>
            </tbody>
        </table>
    </div>
    <p>Other provinces have their own tenancy statutes. This page opened Ontario, British Columbia and Quebec because those are the three the brief named. If you rent elsewhere, open that province's residential-tenancy page before you treat another province's rule as yours.</p>

    <h2 id="acv">Should tenant contents be actual cash value or replacement cost?</h2>
    <p>Replacement cost is the settlement that buys a similar new item. Actual cash value subtracts depreciation. <a href="${FCAC_HOME}">FCAC</a> explains both. Actual cash value gives the cost when new, minus depreciation. Replacement value gives the actual cost to replace the item after a covered loss. FSRA's <a href="${FSRA}">property-insurance questions</a> include: "Does this home insurance policy cover replacement cost or actual cash value?" Ask that question on a tenant form too.</p>
    <p>IBC's glossary defines actual cash value as fair market value, often replacement cost less depreciation. A five-year-old laptop can have a small actual-cash-value payout and a much larger replacement-cost payout. The premium is usually higher for replacement cost. The gap matters most for furniture, electronics and clothing bought over several years.</p>
    <p>Special limits still apply. The AMF notes that cash, jewellery, collections and art can be limited. A tenant with a bicycle, a camera or jewellery should ask for the special limit and, if needed, schedule the item. A contents limit that matches a rough guess is not an inventory. FCAC tells people to list possessions with replacement cost, photos and receipts.</p>

    <h2 id="roommates">How do roommates, sublets and extra occupants change the policy?</h2>
    <p>The policy covers the people it names, and a sublet changes who lives there. FCAC says a home policy generally covers you and your family members, and that sharing the home or renting part of it must be disclosed. A tenant who takes a roommate should ask the insurer whether that person is covered, and should ask the landlord for permission where the lease or the statute requires it. Ontario's standard lease says assignment and subletting need consent that cannot be unreasonably withheld. British Columbia lists subletting as a standard term.</p>
    <p>A subtenant's belongings are not automatically on the original tenant's policy. Each adult who wants contents and liability cover should have a form that names them, or a written confirmation from the insurer. Student housing, a partner moving in, and a short-term guest who stays for months are different facts. Disclose the occupancy. An undisclosed change is a claims problem later.</p>
    <p>Liability follows the named insured. If a roommate causes a kitchen fire, the building claim may still land on the tenant who signed the lease. Ask whether the liability limit is high enough for the building, not only for a visitor's medical bill. This page does not print a recommended liability limit, because no official page opened here publishes one national figure.</p>

    <h2 id="examples">What do labelled tenant claim examples look like?</h2>
    <p>They show the settlement method and the deductible, using illustration dollars. They are not a typical claim and not a quote.</p>

    <div class="example-box">
        <strong>Example: illustration contents loss, actual cash value versus replacement cost</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration replacement cost of damaged contents</span><span>$8,000</span></div>
            <div class="line"><span>Illustration actual cash value after depreciation</span><span>$3,200</span></div>
            <div class="line"><span>Illustration deductible</span><span>$500</span></div>
            <div class="line"><span>Illustration ACV settlement after deductible</span><span>$2,700</span></div>
            <div class="line total"><span>Illustration replacement-cost settlement after deductible</span><span>$7,500</span></div>
        </div>
        <p>The $8,000, $3,200 and $500 figures are illustrations. The $4,800 gap between the two settlements is why the settlement method belongs on the declarations page. FCAC's own computer example uses a $2,000 purchase and a five-year age to show depreciation; those figures are the agency's illustration, not this household.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration liability claim after a kitchen fire</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration building repair billed to the tenant</span><span>$40,000</span></div>
            <div class="line"><span>Illustration tenant liability limit</span><span>$1,000,000</span></div>
            <div class="line total"><span>Illustration amount inside the liability limit</span><span>$40,000</span></div>
        </div>
        <p>The $40,000 repair and the $1,000,000 limit are illustrations. Without liability cover, the tenant can face the building claim even if the landlord is insured, which is the AMF's point. Contents cover would still be needed for the tenant's own belongings.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration additional living expenses</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration hotel and extra food for one month</span><span>$3,600</span></div>
            <div class="line"><span>Illustration normal monthly food and transit</span><span>$900</span></div>
            <div class="line total"><span>Illustration ALE claim, increase over normal costs</span><span>$2,700</span></div>
        </div>
        <p>IBC says ALE covers the increased cost of living after displacement, not every living expense. The dollars here are illustrations. The ALE limit on the policy is the cap.</p>
    </div>

    <p>FCAC's claims page adds a separate warning: if a claim is only a little more than the deductible, paying the loss yourself can be cheaper once a later premium increase is counted. A tenant with a $600 contents loss and a $500 deductible is in that conversation. The home-insurance deductible guide walks through that break-even. This page only flags that a small contents claim can cost more than it pays.</p>

    <h2 id="decide">When is tenant insurance worth buying?</h2>
    <p>Buy it when replacing your belongings, paying a liability claim, or funding a hotel stay would hurt the household budget. Buy the liability piece whenever the lease requires it. Contents cover is still worth pricing even when the lease does not require it, because the landlord's policy will not replace the contents.</p>

    <div class="table-wrapper">
        <table>
            <caption>Choose the tenant-insurance step from the lease and the inventory</caption>
            <thead>
                <tr><th>Situation</th><th>Next step</th><th>What you give up if you skip it</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Lease requires liability insurance</td><td>Buy the required cover and send proof</td><td>A lease breach, and an uninsured building claim</td></tr>
                <tr><td>Lease is silent</td><td>Still price contents, liability and ALE</td><td>Belongings and a lawsuit stay uninsured</td></tr>
                <tr><td>Contents are older and numerous</td><td>Ask for replacement cost and complete an inventory</td><td>A depreciated payout after a fire or theft</td></tr>
                <tr><td>Roommate or sublet</td><td>Disclose occupancy; confirm who is named</td><td>A denied contents or liability claim</td></tr>
                <tr><td>Basement unit or flood history</td><td>Ask about sewer backup and overland flood</td><td>A water loss the base tenant form may exclude</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is assuming the landlord's insurance covers the tenant. It covers the building. Another mix-up is buying contents cover and skipping liability, or the reverse, when the lease requires liability and the household cannot replace its belongings. A third is leaving section 11 of the Ontario lease blank and later arguing about a requirement that was never ticked. A fourth is adding a roommate without telling the insurer. A fifth is treating actual cash value as if it were replacement cost.</p>
    </div>
    <p>A licensed broker can place the tenant form. A paralegal or lawyer can read a disputed lease clause. The Landlord and Tenant Board, the Residential Tenancy Branch, and the Tribunal administratif du logement are the forums for tenancy disputes in the three provinces named here. This page is education.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Read the lease insurance clause before signing, including Ontario section 11.</li>
        <li>Buy liability cover if the lease requires it, and keep proof ready.</li>
        <li>Inventory belongings with replacement costs, photos and receipts.</li>
        <li>Ask whether contents are settled at actual cash value or replacement cost.</li>
        <li>Ask for the liability limit, the contents limit, and the ALE limit.</li>
        <li>Ask whether sewer backup and overland flood are included.</li>
        <li>Name or disclose roommates, partners and sublets.</li>
        <li>Tell the insurer before a long absence, especially in winter.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask the landlord and the broker</strong>
        <p>To the landlord: "Does this lease require liability insurance? What proof do you need, and when?" To the broker: "Does this tenant policy settle contents at replacement cost? What are the contents, liability and additional-living-expense limits? Are sewer backup and overland flood included? Who is covered if a roommate moves in?" Fill the blanks with written answers.</p>
    </div>

    <p>Once the tenant form is in place, the next questions are usually <a href="/blog/sewer-backup-insurance-canada/">sewer backup</a> and <a href="/blog/overland-flood-insurance-canada/">overland flood</a>. A winter absence is covered in the <a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">vacant-home and snowbird guide</a>. A small claim near the deductible is covered in the <a href="/blog/home-insurance-deductible-canada/">deductible guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is tenant insurance mandatory in Canada?</h3>
    <p>Not as a single national statute on the pages opened here. A lease can still require it. Ontario's standard lease lets the parties require liability insurance. British Columbia allows an insurance requirement as an additional term. Quebec's tribunal has upheld clauses agreed at signing.</p>
    <h3>Can an Ontario landlord require contents insurance?</h3>
    <p>The standard-lease guide says it is up to the tenant to get contents insurance if they want it. The requirement the guide describes is liability insurance, if the parties agree to it.</p>
    <h3>What does tenant insurance usually cover?</h3>
    <p>FCAC says it may pay for possessions, property stolen from a vehicle, accidental damage to the rented home, injury to visitors, and additional living expenses within a limit.</p>
    <h3>Does the landlord's insurance cover my belongings?</h3>
    <p>No. The landlord's policy is for the building. FCAC tells tenants to insure enough to replace everything in the home.</p>
    <h3>What is the difference between actual cash value and replacement cost?</h3>
    <p>Actual cash value subtracts depreciation. Replacement cost pays to replace the item with a similar one after a covered loss. FCAC explains both. Ask which one your tenant policy uses.</p>
    <h3>Can a Quebec landlord add an insurance requirement at renewal?</h3>
    <p>A TAL summary dated October 19, 2022, dismissed an attempt to add a liability-insurance clause to a building by-law, calling it a disguised rent increase. A clause agreed at the start of the lease is a different file. Each case depends on its evidence.</p>
    <h3>Do roommates need their own tenant insurance?</h3>
    <p>Often yes, unless the insurer confirms they are covered. FCAC says a policy generally covers you and your family, and that sharing the home must be disclosed. Ask before the extra person moves in.</p>
    <h3>Should I claim a small tenant loss?</h3>
    <p>Not always. FCAC says making a claim may raise future premiums, and that if the claim is only a little more than the deductible, paying it yourself can be worth considering.</p>

    <p>Tenant cover sits beside condo unit cover and homeowner cover. A renter in a condo still needs a tenant form. A landlord needs a lessor's form. Water endorsements remain separate questions on every occupancy.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HOME}">Financial Consumer Agency of Canada: Home insurance</a>, including tenant's insurance, reviewed December 24, 2026</li>
        <li><a href="${FCAC_CLAIM}">Financial Consumer Agency of Canada: Making an insurance claim</a>, reviewed December 24, 2026</li>
        <li><a href="${IBC_FLOOD}">Insurance Bureau of Canada: Flooding and insurance</a>, additional living expenses, reviewed December 24, 2026</li>
        <li><a href="${IBC_GLOSS}">Insurance Bureau of Canada: Glossary</a>, actual cash value, reviewed December 24, 2026</li>
        <li><a href="${ON_LEASE}">Ontario: Guide to Ontario's standard lease</a>, updated December 15, 2026, reviewed December 24, 2026</li>
        <li><a href="${BC_LEASE}">Province of British Columbia: Tenancy agreements</a>, last updated March 4, 2026, reviewed December 24, 2026</li>
        <li><a href="${TAL}">Tribunal administratif du logement: Summary decisions, conditions of the lease</a>, reviewed December 24, 2026</li>
        <li><a href="${AMF}">AMF: Assurance habitation</a>, tenant insurance, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — dwelling, liability and water gaps on every occupancy.</li>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — the drain endorsement a tenant form may still exclude.</li>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a> — water from outside, which a landlord's policy does not pay for tenant contents.</li>
        <li><a href="/blog/condo-insurance-canada/">Condo insurance</a> — unit cover when the rented home is a condo.</li>
        <li><a href="/blog/rental-property-insurance-canada/">Landlord insurance</a> — the owner's form, which is not the tenant's form.</li>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — when a small claim is not worth filing.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The landlord's policy is not your contents policy.</strong></p>
        <p>The Canadian Insurance Guide covers tenant, home and condo coverage, including liability and water endorsements. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const tenantInsuranceCanadaGuidePost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'tenant-insurance-canada-guide',
  title: 'Tenant Insurance in Canada: Coverage and Lease Rules',
  excerpt:
    'Tenant insurance covers belongings, liability and extra living costs. Ontario leases can require liability cover. Contents insurance stays the tenant\'s choice.',
  content,
});
