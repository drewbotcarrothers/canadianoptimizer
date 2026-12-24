import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/insurance/home-tenant/';
const IBC_WATER = 'https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water';
const IBC_FLOOD = 'https://www.ibc.ca/stay-protected/severe-weather-centre/flooding-and-insurance';
const PREP = 'https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/overland-flood-insurance.html';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/unexpected-events-disasters.html';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';
const TOR = 'https://www.toronto.ca/services-payments/water-environment/managing-rain-melted-snow/basement-flooding/basement-flooding-protection-subsidy-program/';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation';
const AMF_EAU = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger';

const disclaimer = `General education, not insurance, legal or municipal advice, and not a reading of your policy. Coverage descriptions are from Insurance Bureau of Canada pages, Get Prepared, the Financial Consumer Agency of Canada, FSRA, the AMF, and the City of Toronto subsidy page dated December 1, 2026, all read December 24, 2026. Toronto subsidy caps and the 80 percent share are the City's published maxima for eligible work completed on or after November 12, 2025. Dollar results in the labelled examples are illustrations, not a claim payment, a premium, or a quote. Confirm the current wording with a licensed broker and the current subsidy page before you rely on a limit or a rebate.`;

const content = `<div class="container">

    <div class="hook">
        A finished basement can flood from the drain even when the street looks dry. <span class="highlight">Sewer backup is usually an optional endorsement, with its own limit, and a municipal subsidy is not a substitute for that endorsement.</span> The wider water map sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Sewer backup insurance in Canada is optional cover for water coming up through drains or sewers. The Insurance Bureau of Canada says a basement backup is covered only if that optional cover was bought. Get Prepared puts the average flooded-basement repair at over $40,000. Toronto's subsidy pays up to $6,650 per property.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A standard home policy typically covers a burst pipe. Sewer backup, overland flood, and groundwater or seepage are separate questions, and IBC treats them as optional or non-standard.</li>
            <li>The endorsement can carry its own limit and its own deductible. FSRA tells buyers to ask whether sewer backup is covered and to what amount.</li>
            <li>Toronto's Basement Flooding Protection Subsidy Program, as of May 1, 2026, offers up to $6,650 per property for eligible work completed on or after November 12, 2025. The City pays up to 80 percent of invoiced cost, subject to per-item caps.</li>
            <li>A subsidy reduces the cost of a backwater valve or a sump pump. It does not pay the basement claim. The insurance endorsement still has to be on the policy.</li>
            <li>This page does not print a national sewer-backup limit. Limits are local, and a blog cannot hold your declarations page.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: IBC's split among sewer backup, overland flood and groundwater, set beside Toronto's May 1, 2026 subsidy caps and labelled claim-and-prevention math that uses only figures those pages actually print.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#define">What is sewer backup insurance?</a></li>
            <li><a href="#split">How is sewer backup different from overland flood and groundwater?</a></li>
            <li><a href="#limits">What limits, sub-limits and deductibles apply?</a></li>
            <li><a href="#toronto">What does Toronto's basement flooding subsidy pay?</a></li>
            <li><a href="#prevent">What prevention steps do IBC and the City list?</a></li>
            <li><a href="#examples">Worked claim and break-even examples</a></li>
            <li><a href="#quebec">What does Quebec's regulator say?</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="define">What is sewer backup insurance?</h2>
    <p>It is optional cover for water that enters through the drainage system, not for every wet basement. <a href="${IBC_FLOOD}">IBC's flooding page</a> says water damage in a basement due to a sewer backup is only covered if you have purchased specific, optional sewer backup coverage. <a href="${IBC_WATER}">IBC's water-damage page</a> says damage caused by the backing up of sewers and drains is typically not covered by a standard policy, and that optional sewer backup is offered by most insurers.</p>
    <p><a href="${PREP}">Get Prepared</a> lists sewer backup as one of the endorsements people ask for, beside overland flooding, sump pump failure, and storm surge. It says water damage is a basic coverage on home and tenant policies and may cover a burst pipe or a hot water tank leak, while flooding is not typically included in a standard policy. The federal page also says floods account for about half of all home insurance claims, and that the average cost to repair a flooded basement is over $40,000. That average is a repair-cost figure, not an insurance limit.</p>
    <p><a href="${FCAC}">The Financial Consumer Agency of Canada</a> puts sewer backup on the list of events a home policy may not cover, with earthquakes, landslides and floods. The agency's point is the same as IBC's: ask whether you need additional coverage. A tenant needs the same question, because the landlord's building policy does not replace the tenant's contents and liability cover. The tenant form is covered in the tenant insurance guide. This page stays on the water endorsement.</p>

    <h2 id="split">How is sewer backup different from overland flood and groundwater?</h2>
    <p>The entry path decides the endorsement. Overland flood, on Get Prepared, is water from excessive rainfall or snowmelt, or overflowing lakes, rivers and other freshwater sources, entering the home. IBC's flooding page describes optional flood cover as typically covering overflow of lakes, ponds or rivers, surface water from heavy rainfall or melting snow, and ground water or the rising of the water table that enters at ground level or seeps through windows, doors and walls.</p>
    <p>IBC then draws a second line. Groundwater and seepage coverage are typically not standard across all home policies. Some insurers offer both as optional endorsements, individually or as a bundle. So a declarations page that says "water" is not enough. Ask which of these three paths is named: backup through a drain, water crossing the ground, and seepage through a wall or floor.</p>
    <p>A single storm can produce more than one path. Rain can overload the municipal sewer and also send surface water against the foundation. IBC notes that overland flood cover is commonly combined with sewer backup, and that both are optional. Combination does not mean the limits are the same. Read each limit. The overland side of that storm is the <a href="/blog/overland-flood-insurance-canada/">overland flood guide</a>. This page does not repeat that disaster-assistance map.</p>

    <div class="table-wrapper">
        <table>
            <caption>Three water paths, from IBC and Get Prepared pages read December 24, 2026</caption>
            <thead>
                <tr><th>Path</th><th>What the official page says</th><th>Typical policy treatment</th></tr>
            </thead>
            <tbody>
                <tr><td>Burst pipe or appliance leak</td><td>Get Prepared: basic water coverage may cover a burst pipe or hot water tank leak</td><td>Often inside the base form, subject to the wording</td></tr>
                <tr class="highlight-row"><td>Sewer backup</td><td>IBC: basement backup is covered only with specific optional cover</td><td>Optional endorsement; ask the limit</td></tr>
                <tr><td>Overland flood</td><td>Get Prepared: rainfall, snowmelt, overflowing freshwater entering the home</td><td>Optional; availability depends on risk</td></tr>
                <tr><td>Groundwater or seepage</td><td>IBC: typically not standard; some insurers offer optional endorsements</td><td>Ask whether it is bundled or separate</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a sorting tool, not a coverage opinion. Two insurers can use the same marketing name for different entry paths. The sentence that matters is the one in your wording.</p>

    <h2 id="limits">What limits, sub-limits and deductibles apply?</h2>
    <p>They are whatever the endorsement prints, and a national dollar limit is not published on the IBC pages read for this article. <a href="${FSRA}">FSRA's property-insurance page</a> tells Ontario buyers to ask: "Am I covered for sewer backup? If so, to what amount?" That question is the right one everywhere. A limit can sit below the dwelling limit. Contents, cleanup, and additional living expenses can share that limit or sit beside it. Ask which.</p>
    <p>Deductibles can also split. FCAC says a flood deductible is usually higher than for many other types of damage, and may be a fixed dollar amount or a percentage of the claim. Sewer backup endorsements often follow a similar pattern: a separate deductible, sometimes higher than the base deductible. FSRA asks buyers how much the deductibles are, in the plural. Read every deductible on the declarations page, not only the first one.</p>
    <p>Additional living expenses follow the insured peril. IBC says that if a home is unliveable after an insured loss, standard home, condo and tenant policies cover alternate accommodation, and that in a flood situation this applies when optional sewer backup or overland flood cover was purchased. If the backup is not an insured peril on your form, the hotel bill is not an insured extra. The ALE limit is a separate number. Ask for it.</p>
    <p>Sub-limits show up in other ways too. A finished basement can have a contents concentration that the endorsement caps. Jewellery and similar items can have special limits on the base form. None of those caps is a national figure. Write them down from your own policy. The coverage-gaps guide is the wider map of special limits. This page only flags that a sewer-backup limit is not the dwelling limit.</p>

    <div class="summary-grid">
        <div class="summary-item"><div class="summary-label">Get Prepared flooded-basement repair</div><div class="summary-value">Over $40,000</div></div>
        <div class="summary-item"><div class="summary-label">Toronto subsidy ceiling</div><div class="summary-value">Up to $6,650</div></div>
        <div class="summary-item"><div class="summary-label">Toronto share of invoiced cost</div><div class="summary-value">Up to 80%</div></div>
        <div class="summary-item"><div class="summary-label">IBC sewer backup on a standard policy</div><div class="summary-value">Typically not covered</div></div>
    </div>
    <p>Those four figures answer different questions. The $40,000 figure is a federal repair-cost statement. The $6,650 and 80 percent figures are Toronto subsidy rules. The IBC line is a coverage rule. None of them is your endorsement limit.</p>

    <h2 id="toronto">What does Toronto's basement flooding subsidy pay?</h2>
    <p>As of May 1, 2026, the City of Toronto offers up to $6,650 in subsidies per property. The <a href="${TOR}">Basement Flooding Protection Subsidy Program</a>, date modified December 1, 2026, says the expanded amounts apply to eligible work completed on or after November 12, 2025. Owners of a single-family, duplex, triplex or fourplex residential home can apply online. Disconnecting downspouts is not eligible.</p>
    <p>The City pays up to 80 percent of the invoiced cost, subject to a cap for each type of work. A home plumbing assessment is subsidized up to 80 percent, to a maximum of $500, once. A backwater valve, including an alarm, is subsidized up to 80 percent, to a maximum of $1,600 per device, for a maximum of two devices. A sump pump and alarm are subsidized up to 80 percent, to a maximum of $2,250, for one device. A battery backup adds up to 80 percent, to a maximum of $300. Severing and capping a foundation drain from the City sewer is subsidized up to 80 percent, to a maximum of $400.</p>
    <p>The arithmetic of the published maxima is $500 + $1,600 + $1,600 + $2,250 + $300 + $400 = $6,650. That total is available only if every listed item is done, each invoice supports the 80 percent calculation, and the property has not already used its lifetime maximum for that type of work. Subsidies are first-come, first-served, and subject to annual Council funding. An application is due within two years of the installation. The contractor needs a valid City of Toronto business licence at the time of the work. Downspouts must be disconnected, or an exemption granted. Front-yard paving must meet the zoning by-law. Outstanding City taxes or debts block payment. Processing can take up to 10 weeks.</p>
    <p>A backwater valve needs a building permit and an inspection before it is covered. The City warns that when the valve is closed, plumbing fixtures should not be used, because water will not drain and can back up inside the home. An alarm is optional on the subsidy list and useful in practice. A sump pump should discharge onto a permeable surface at least two metres from the foundation. IBC says some municipalities offer subsidies, and some insurers may also provide incentives, for backwater valves or sump pumps. Ask the insurer whether a valve changes the premium or the eligibility. Do not assume a discount the insurer has not confirmed in writing.</p>

    <div class="table-wrapper">
        <table>
            <caption>City of Toronto basement flooding subsidy maxima for work on or after November 12, 2025, page dated December 1, 2026</caption>
            <thead>
                <tr><th>Eligible work</th><th>Share of invoiced cost</th><th>Maximum</th><th>Count</th></tr>
            </thead>
            <tbody>
                <tr><td>Home plumbing assessment</td><td>Up to 80%</td><td>$500</td><td>Once</td></tr>
                <tr class="highlight-row"><td>Backwater valve and alarm</td><td>Up to 80%</td><td>$1,600 per device</td><td>Maximum two devices</td></tr>
                <tr><td>Sump pump and alarm</td><td>Up to 80%</td><td>$2,250</td><td>One device</td></tr>
                <tr><td>Sump-pump battery backup</td><td>Up to 80%</td><td>$300</td><td>With the pump rules on the page</td></tr>
                <tr><td>Weeping-tile severance and capping</td><td>Up to 80%</td><td>$400</td><td>Listed eligible work</td></tr>
                <tr><td>Program ceiling</td><td>—</td><td>Up to $6,650 per property</td><td>Lifetime maxima per type of work</td></tr>
            </tbody>
        </table>
    </div>
    <p>Other cities run their own programs. IBC says some municipalities may offer subsidies. This page opened Toronto's program because it publishes current dollar caps. It does not copy Toronto's dollars onto another city's letterhead. Open your municipality's page before you hire a contractor.</p>

    <h2 id="prevent">What prevention steps do IBC and the City list?</h2>
    <p>Prevention is a list of physical jobs, not a slogan. IBC's water-damage page tells owners to avoid keeping valuables in the basement, keep fats, oils and grease out of drains, raise furnaces and water heaters where flood levels require it, install a sump pump with battery backup, and install a backwater valve as the municipality recommends. It also lists lot grading, downspout extension of at least six feet from the basement wall, cleaning eavestroughs at least once a year, and disconnecting downspouts that feed weeping tiles.</p>
    <p>Toronto adds the insurance-adjacent conditions: a licensed contractor, a permit for the valve, photos of the sump discharge, and itemized invoices if the pump and the battery backup are billed together. Reduce water use during and immediately after heavy rain, IBC says, because the sewer is already loaded. None of these steps replaces the endorsement. A valve that is never maintained can fail closed or fail open. The City says to inspect and maintain the valve according to the manufacturer.</p>
    <p>Tenants can still act on contents: keep valuables off the basement floor, and ask the landlord whether a valve or pump exists. The tenant cannot usually authorize a municipal subsidy, because Toronto's program is for the registered owner. The tenant's job is the contents and liability policy, plus a written question to the landlord about drainage devices.</p>

    <h2 id="examples">What do labelled claim and prevention examples look like?</h2>
    <p>They look like arithmetic on illustration dollars, using the official caps only where the City printed them. The claim amounts below are illustrations, not a typical Toronto loss and not Get Prepared's average.</p>

    <div class="example-box">
        <strong>Example: illustration backup claim with a separate sewer deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration repair and contents loss</span><span>$28,000</span></div>
            <div class="line"><span>Illustration sewer-backup limit</span><span>$25,000</span></div>
            <div class="line"><span>Illustration sewer deductible</span><span>$2,500</span></div>
            <div class="line"><span>Amount under the limit after deductible</span><span>$22,500</span></div>
            <div class="line total"><span>Illustration unpaid share, limit plus deductible</span><span>$5,500</span></div>
        </div>
        <p>The $28,000 loss, $25,000 limit and $2,500 deductible are illustrations. The unpaid $5,500 is $3,000 above the limit plus the $2,500 deductible. A higher limit would change the result. This is not a quote.</p>
    </div>

    <div class="example-box">
        <strong>Example: Toronto subsidy on an illustration backwater-valve invoice</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration invoice, valve and alarm</span><span>$2,400</span></div>
            <div class="line"><span>80% of the invoice</span><span>$1,920</span></div>
            <div class="line"><span>City cap per device</span><span>$1,600</span></div>
            <div class="line total"><span>Illustration subsidy, lesser of 80% and the cap</span><span>$1,600</span></div>
        </div>
        <p>The $2,400 invoice is an illustration. The 80 percent share and the $1,600 cap are the City's published rules for work on or after November 12, 2025. The owner still pays the rest of the invoice. The subsidy does not pay a later claim.</p>
    </div>

    <div class="example-box">
        <strong>Example: prevention break-even against one illustration claim</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration owner cost after a $1,600 valve subsidy</span><span>$800</span></div>
            <div class="line"><span>Illustration unpaid claim share from the first example</span><span>$5,500</span></div>
            <div class="line total"><span>Illustration gap the unpaid claim still leaves</span><span>$4,700</span></div>
        </div>
        <p>The $800 is the illustration invoice of $2,400 minus the $1,600 subsidy. Prevention can still be worth doing if it avoids even one backup, but the endorsement is what pays an insured loss. A valve without the endorsement leaves the owner holding the whole repair.</p>
    </div>

    <p>Get Prepared's over-$40,000 average is a reason to read the limit, not a prediction of your basement. If your finished basement would cost more to repair than the endorsement limit, the gap is self-insurance. Raise the limit if the insurer will write it, or keep cash for the gap. Do not treat the municipal subsidy as that cash.</p>

    <h2 id="quebec">What does Quebec's regulator say?</h2>
    <p>Quebec uses the same split, in French on the regulator's pages. The <a href="${AMF}">AMF home-insurance page</a> says infiltration of water through the roof or basement, and sewer backup, are not covered unless extra protection was bought. Flood consequences are generally excluded, though some insurers offer cover for overflow, dam failure or a watercourse leaving its banks. The <a href="${AMF_EAU}">AMF water-damage page</a> says water damage is the first cause of home-insurance claims, and that base cover includes damage from a plumbing installation, such as a burst dishwasher hose, and from a break in a public water main. Extra protection, an avenant, is generally required for the situations the page then illustrates.</p>
    <p>A Quebec owner still asks the same three questions: is backup covered, what is the limit, and what is the deductible. Municipal prevention programs in Quebec cities were not opened for this article. Do not import Toronto's $6,650 ceiling into a Montreal or Quebec City budget.</p>

    <h2 id="decide">Which sewer-backup decision fits?</h2>
    <p>Buy or raise the endorsement when a backup would cost more than you can pay in cash, and the insurer will write the limit. Add prevention when the house has a history of drain backup, a finished basement, or a municipal subsidy that lowers the net cost. Skip neither the endorsement nor the maintenance of a valve you already have.</p>

    <div class="table-wrapper">
        <table>
            <caption>Choose the next step from the facts you can check</caption>
            <thead>
                <tr><th>Situation</th><th>Next step</th><th>What you give up if you skip it</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>No sewer-backup endorsement on the declarations page</td><td>Ask the broker for the limit, deductible and premium in writing</td><td>The basement repair stays with you</td></tr>
                <tr><td>Endorsement limit below a realistic basement repair</td><td>Ask whether a higher limit is available</td><td>The unpaid gap above the limit</td></tr>
                <tr><td>Toronto owner, eligible house, no valve or pump</td><td>Price the work, confirm the contractor licence, then apply within two years</td><td>The subsidy, and possibly a lower-risk house</td></tr>
                <tr><td>Valve already installed</td><td>Maintain it, and confirm the endorsement is still on the policy</td><td>A device that does not work, or cover that lapsed</td></tr>
                <tr><td>Tenant in a basement unit</td><td>Buy contents and liability cover; ask the landlord about drainage devices</td><td>Belongings and a liability claim after a backup</td></tr>
            </tbody>
        </table>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Does the declarations page name sewer backup and a dollar limit?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">No: ask for the endorsement before the next storm season.</div>
            <div class="flow-node result">Yes: compare the limit with a realistic basement repair, then check the deductible.</div>
        </div>
    </div>
    <p>The flowchart is the same decision as the table. The declarations page is the first document. The municipal subsidy page is the second, and only if you own an eligible property.</p>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is treating "water damage" as one promise. A burst pipe, a sewer backup, overland flood, and groundwater seepage are four questions. Another mix-up is buying the valve and cancelling the endorsement, or buying the endorsement and never maintaining the valve. A third is using Toronto's subsidy caps as if they were a national program. A fourth is filing a backup claim without photos, receipts, and a contents list. IBC's claims steps start with documenting the loss.</p>
    </div>
    <p>FSRA also tells buyers to ask whether they live in an area more prone to risk, and what they can do to protect the home. That question belongs in the same conversation as the sewer-backup limit. A licensed broker can place the endorsement. A municipal inspector handles the valve permit. This page is education.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Find sewer backup on the declarations page, with its limit and deductible.</li>
        <li>Ask whether overland flood and groundwater are included, bundled, or absent.</li>
        <li>Compare the backup limit with a realistic basement repair, including cleanup.</li>
        <li>Ask whether additional living expenses apply after a backup.</li>
        <li>If you own in Toronto, read the current subsidy page before hiring a contractor.</li>
        <li>Confirm the contractor's City licence, and get a permit for a backwater valve.</li>
        <li>Keep invoices, photos, and the insurer's written confirmation of any prevention credit.</li>
        <li>If you rent, insure contents and liability, and ask the landlord about valves and pumps.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask the broker</strong>
        <p>"Is sewer backup on this policy? What is the limit, and does it cover building, contents, cleanup and additional living expenses? What deductible applies, and is it different from the base deductible? Is overland flood included or separate? Does groundwater or seepage have its own endorsement? If I install a backwater valve or a sump pump, does the premium or the eligibility change?" Fill the blanks with the written answer. Do not treat a verbal "you're covered for water" as a limit.</p>
    </div>

    <p>Once the endorsement is on the policy, the next water question is usually <a href="/blog/overland-flood-insurance-canada/">overland flood</a>, and the next occupancy question is whether the house will sit empty this winter, covered in the <a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">vacant-home and snowbird guide</a>. A deductible choice on the base policy is a third decision, covered in the <a href="/blog/home-insurance-deductible-canada/">home-insurance deductible guide</a>. Renters should also read <a href="/blog/tenant-insurance-canada-guide/">tenant insurance</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is sewer backup covered by standard home insurance in Canada?</h3>
    <p>Typically no. IBC says damage from sewers and drains backing up is typically not covered by a standard policy, and that basement backup is covered only if optional sewer backup coverage was purchased. Confirm your own wording.</p>
    <h3>Is sewer backup the same as overland flood?</h3>
    <p>No. Get Prepared describes overland flood as water from rainfall, snowmelt or overflowing freshwater entering the home. IBC treats sewer backup as a separate optional cover. A storm can cause both. Read both endorsements.</p>
    <h3>Does groundwater seepage fall under sewer backup?</h3>
    <p>Not automatically. IBC says groundwater and seepage coverage are typically not standard, and that some insurers offer them as optional endorsements, alone or bundled. Ask which path your endorsement names.</p>
    <h3>How much does Toronto pay toward a backwater valve?</h3>
    <p>Up to 80 percent of the invoiced cost, to a maximum of $1,600 per device, for a maximum of two devices, for eligible work completed on or after November 12, 2025. The program ceiling is up to $6,650 per property as of May 1, 2026. The City page is dated December 1, 2026.</p>
    <h3>Does a municipal subsidy replace sewer backup insurance?</h3>
    <p>No. The subsidy helps pay for listed prevention work. The endorsement is what can pay an insured backup loss, up to its limit and after its deductible.</p>
    <h3>What is a realistic flooded-basement repair cost?</h3>
    <p>Get Prepared says the average cost to repair a flooded basement is over $40,000. That is a national average repair figure, not your quote and not an insurance limit.</p>
    <h3>Do tenants need sewer backup cover?</h3>
    <p>A tenant's belongings are not covered by the landlord's building policy. FCAC says tenant insurance may pay for possessions, liability, and additional living expenses. Ask whether the tenant form offers sewer backup, and to what amount.</p>
    <h3>Can I claim additional living expenses after a sewer backup?</h3>
    <p>IBC says additional living expenses can apply when the home is unliveable after an insured loss, and that in a flood situation this includes policyholders who bought optional sewer backup or overland flood cover. Check the ALE limit on your policy.</p>

    <p>Water endorsements sit beside the rest of the property form. The coverage-gaps guide maps dwelling, liability and special limits. Condo owners still have a corporation policy and a unit policy. Landlords need a lessor's form, not a homeowner form, once a tenant is in place.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${IBC_WATER}">Insurance Bureau of Canada: Water Damage and Flood Protection</a>, reviewed December 24, 2026</li>
        <li><a href="${IBC_FLOOD}">Insurance Bureau of Canada: Flooding and insurance</a>, reviewed December 24, 2026</li>
        <li><a href="${PREP}">Get Prepared: Overland flood insurance</a>, including the flooded-basement repair figure, reviewed December 24, 2026</li>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Home insurance for unexpected events and disasters</a>, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 24, 2026</li>
        <li><a href="${TOR}">City of Toronto: Basement Flooding Protection Subsidy Program</a>, date modified December 1, 2026, reviewed December 24, 2026</li>
        <li><a href="${AMF}">AMF: Assurance habitation</a>, reviewed December 24, 2026</li>
        <li><a href="${AMF_EAU}">AMF: Dégâts d'eau, comment se protéger</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a> — water that crosses the ground, which is not a drain backup.</li>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — the wider map of what a base form leaves out.</li>
        <li><a href="/blog/condo-insurance-canada/">Condo insurance</a> — the corporation policy versus the unit policy after a water loss.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance in Canada</a> — contents, liability and lease rules for renters.</li>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — when a separate water deductible changes the claim math.</li>
        <li><a href="/blog/rental-property-insurance-canada/">Landlord insurance</a> — the form that replaces a homeowner policy on a rental.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The endorsement limit is the number that decides a basement claim.</strong></p>
        <p>The Canadian Insurance Guide covers home, tenant, condo and water coverage, including the gaps a base form leaves. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const sewerBackupInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'sewer-backup-insurance-canada',
  title: 'Sewer Backup Insurance in Canada: Limits and Rebates',
  excerpt:
    'Sewer backup is usually optional in Canada. IBC says a basement backup needs that endorsement. Toronto pays up to $6,650 for listed prevention work.',
  content,
});
