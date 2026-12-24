import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/insurance/home-tenant/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/unexpected-events-disasters.html';
const IBC_EQ = 'https://www.ibc.ca/stay-protected/protect-your-property/earthquake';
const IBC_TAKE = 'https://www.ibc.ca/news-insights/in-focus/preparing-for-the-inevitable-why-canada-must-address-its-earthquake-risk-now';
const IBC_FACILITY = 'https://www.ibc.ca/issues-and-advocacy/climate/canada-must-prepare-for-a-catastrophic-earthquake';
const NR_WEST = 'https://www.earthquakescanada.nrcan.gc.ca/zones/westcan-en.php';
const NR_EAST = 'https://www.earthquakescanada.nrcan.gc.ca/zones/eastcan-en.php';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation';

const disclaimer = `General education, not insurance, geological or legal advice, and not a quote. Deductible ranges are from the Financial Consumer Agency of Canada page on unexpected events. Coverage descriptions are from Insurance Bureau of Canada pages, including the November 12, 2025 take-up estimates. Seismic-zone descriptions are from Natural Resources Canada Earthquakes Canada pages. Dollar results in the labelled examples are illustrations, not a deductible on your policy and not a prediction of shaking. Confirm the current endorsement, the current deductible, and the current hazard page before you rely on a figure.`;

const content = `<div class="container">

    <div class="hook">
        Shake damage is usually an add-on. Fire after the quake is often a different promise. <span class="highlight">The earthquake deductible is usually a percentage of the coverage limit, and FCAC says that percentage may range from 5% to 20%.</span> The property-insurance map sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Earthquake insurance in Canada is optional cover for shaking damage. The Financial Consumer Agency of Canada says the deductible is usually a percentage of the coverage limit and may range from 5% to 20%. The Insurance Bureau of Canada says earthquake cover is not in a standard home policy. Natural Resources Canada identifies British Columbia and the Ottawa-St. Lawrence corridor as the main hazard regions.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>IBC: earthquake cover is optional and pays for loss or damage caused by the shaking of the earth. It is not in a standard home policy.</li>
            <li>FCAC: the deductible is usually a percentage of the coverage limit, and may range from 5% to 20%. You receive money only if the damage exceeds the deductible.</li>
            <li>A fire that follows an earthquake is often covered by the base fire promise. Confirm that on your wording. Tsunami and tidal-wave damage may be excluded from the earthquake endorsement.</li>
            <li>IBC estimated, on November 12, 2025, that 50% to 65% of British Columbia residents and 4% to 7% of Quebec residents carry personal-property earthquake cover.</li>
            <li>FCAC: if earthquake insurance is available and you decline it, you may be ineligible for disaster assistance after a quake.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's 5% to 20% earthquake-deductible range, NRCan's western and eastern seismic zones, and labelled British Columbia and Quebec deductible examples that keep shake damage separate from fire after the quake.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#cover">What does earthquake insurance cover?</a></li>
            <li><a href="#zones">Where are Canada's seismic zones?</a></li>
            <li><a href="#deductible">How does a percentage deductible work?</a></li>
            <li><a href="#fire">Shake damage versus fire after the earthquake</a></li>
            <li><a href="#examples">Worked British Columbia and Quebec examples</a></li>
            <li><a href="#worth">When is the endorsement worth buying?</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="cover">What does earthquake insurance cover?</h2>
    <p>It covers shaking damage that a standard home policy usually leaves out. <a href="${IBC_EQ}">IBC's earthquake page</a> says earthquake insurance is optional and covers loss or damage to property and contents caused by the shaking of the earth. Coverage is not included in a standard home policy and can be bought as an add-on. Homeowners who cannot return home because of insurable damage may be entitled to additional living expenses. Businesses can buy earthquake cover and business interruption cover.</p>
    <p><a href="${FCAC}">FCAC</a> says home policies may not cover most earthquake damage, and that endorsements, riders or extensions are the add-on. Premiums are usually higher than for other cover. The premium depends on location, the age of the home, the coverage limit, and the deductible. Some insurers let you lower the deductible by raising the premium, or lower the premium by raising the deductible.</p>
    <p>FCAC also lists what earthquake insurance may not cover. Damage from a tsunami or tidal waves caused by an earthquake may be excluded. Damage to land value is not covered by earthquake insurance or by property policies in general. Ask the broker for the exclusion list. <a href="${FSRA}">FSRA</a> tells Ontario buyers to ask whether they live in an area more prone to risks, and what they can do to protect the home. That question is not only a west-coast question.</p>
    <p>IBC's preparedness list is physical: strap furniture, latch cupboards, tie down the water heater, know how to shut utilities only if they are damaged, and keep a kit for 72 hours. Those steps reduce injury and some damage. They do not replace the endorsement.</p>

    <h2 id="zones">Where are Canada's seismic hazard zones?</h2>
    <p>The highest hazard sits on the Pacific coast, with a second belt along the Ottawa and St. Lawrence valleys. <a href="${NR_WEST}">Natural Resources Canada's western-Canada page</a> says Geological Survey of Canada seismologists record more than 1000 earthquakes a year in western Canada, and that the Pacific Coast is the most earthquake-prone region of the country. Offshore west of Vancouver Island, more than 100 earthquakes of magnitude 5 or greater have occurred in the past 70 years. Saskatchewan and Manitoba are the least earthquake-prone areas.</p>
    <p>The same page describes the Cascadia subduction zone west of Vancouver Island, where the Juan de Fuca plate slides beneath North America. Geological evidence indicates huge subduction earthquakes have struck that coast every 300-800 years. The Queen Charlotte fault produced Canada's largest historical earthquake, magnitude 8.1, on August 22, 1949. Moving inland, frequency and size decrease.</p>
    <p><a href="${NR_EAST}">NRCan's eastern-Canada page</a> says about 450 earthquakes occur each year in eastern Canada. A magnitude 5 event is generally the threshold of damage. The Charlevoix Seismic Zone, about 100 km downstream from Quebec City, is the most seismically active region of eastern Canada and has had five earthquakes of magnitude 6 or larger, including 1663 and 1925. The Western Quebec Seismic Zone includes Montreal, Ottawa-Hull and Cornwall. Southern Ontario sits in a lower-to-moderate Great Lakes zone compared with the Ottawa Valley.</p>
    <p>IBC's earthquake page names British Columbia, notably the southwest, the Ottawa-Quebec region along the St. Lawrence and Ottawa River valleys, and parts of the Northwest Territories, Nunavut and Yukon as particularly susceptible. Ontario buyers in Ottawa are not in the same hazard class as buyers in Manitoba, and they are not in the same class as buyers in Victoria. The endorsement decision follows the hazard and the household's ability to pay a percentage deductible, not a national yes or no.</p>

    <div class="table-wrapper">
        <table>
            <caption>Seismic context from NRCan and IBC pages read December 24, 2026</caption>
            <thead>
                <tr><th>Region</th><th>What the official page says</th><th>Insurance implication</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>British Columbia coast</td><td>NRCan: most earthquake-prone region; Cascadia and offshore faults</td><td>Ask for the endorsement and the percentage deductible</td></tr>
                <tr><td>Western Quebec and Ottawa Valley</td><td>NRCan: Western Quebec zone includes Montreal and Ottawa-Hull; Charlevoix is the most active eastern zone</td><td>Same endorsement question, often lower take-up</td></tr>
                <tr><td>Southern Ontario Great Lakes</td><td>NRCan: low to moderate compared with the Ottawa Valley</td><td>Still ask; do not assume zero hazard</td></tr>
                <tr><td>Saskatchewan and Manitoba</td><td>NRCan: least earthquake-prone areas in Canada</td><td>Price the endorsement; do not skip the question</td></tr>
            </tbody>
        </table>
    </div>
    <p>IBC's November 12, 2025 article estimated personal-property earthquake take-up at 50% to 65% in British Columbia and 4% to 7% in Quebec. Those are industry estimates, not a census. Low take-up in Quebec is a coverage gap, not evidence that the hazard is absent.</p>

    <h2 id="deductible">How does a percentage deductible work?</h2>
    <p>The deductible is a share of the coverage limit, not a flat $1,000. <a href="${FCAC}">FCAC</a> says the earthquake deductible is usually a percentage of the coverage limit, and that deductible percentages may range from 5% to 20%. You receive money if the cost of the damage is more than the deductible. A small crack that costs less than the deductible is a self-insured repair even if the endorsement is on the policy.</p>
    <p>That is different from the base home deductible, which is usually a flat dollar amount. A household can have a $1,000 base deductible and a 10% earthquake deductible on the same policy. After a quake, the earthquake deductible is the one that applies to shaking damage. Ask whether the percentage applies to the dwelling limit, the contents limit, or each separately. Some forms apply one percentage to each coverage part. This page does not invent a national rule for that split. The wording decides it.</p>
    <p>FCAC notes that you may not always get compensation, because damage below the deductible is unpaid. A 15% deductible on a high dwelling limit can be larger than many households keep in cash. The decision is therefore two numbers: the premium, and the cash you would need after a damaging quake. Raising the deductible lowers the premium and raises the cash need. Lowering the deductible does the reverse, if the insurer offers the choice.</p>

    <div class="chart-container">
        <h3>Illustration: earthquake deductible as a share of a coverage limit</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">5%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 25%;"><span>5% of limit</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">10%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 50%;"><span>10% of limit</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">20%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>20% of limit</span></div></div>
            </div>
        </div>
        <p>FCAC says earthquake deductible percentages may range from 5% to 20% of the coverage limit. The bars show that range. They are not a quote for any city. A 20% deductible is four times a 5% deductible on the same limit.</p>
    </div>

    <h2 id="fire">Is fire after an earthquake covered without the endorsement?</h2>
    <p>Often the base policy still covers fire, and the endorsement covers shaking. IBC's older earthquake brochure, still the industry's consumer framing, says that if an earthquake causes a gas main to break and ignite a fire, the fire damage would likely be covered under a standard home policy, depending on provincial insurance legislation. The current IBC earthquake page does not reprint that sentence. Treat fire-following as a question for the wording and the province, not as a national guarantee.</p>
    <p>The practical split is still useful. Cracked foundations, fallen chimneys and shifted walls are shaking damage. A fire that starts after a ruptured gas line is a fire claim if the base form covers fire. Smoke damage follows the fire. Ask the broker to confirm both, in writing, including whether the fire deductible or the earthquake deductible applies when both happen in the same event.</p>
    <p>Additional living expenses after a quake usually need the earthquake endorsement if the home is unliveable because of shaking. FCAC says a home policy usually will not cover evacuation living expenses if the evacuation is due to flooding or an earthquake, and that earthquake insurance usually covers those expenses. Read the ALE limit on the endorsement.</p>

    <h2 id="examples">What do labelled British Columbia and Quebec deductible examples look like?</h2>
    <p>They apply FCAC's percentage range to illustration coverage limits. They are not quotes, and they are not a prediction that a given house will suffer that damage.</p>

    <div class="example-box">
        <strong>Example: British Columbia illustration, 15% deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration dwelling coverage limit</span><span>$800,000</span></div>
            <div class="line"><span>Illustration earthquake deductible, 15%</span><span>$120,000</span></div>
            <div class="line"><span>Illustration shaking damage</span><span>$200,000</span></div>
            <div class="line total"><span>Illustration insurer payment after deductible</span><span>$80,000</span></div>
        </div>
        <p>The $800,000 limit, 15% deductible and $200,000 damage are illustrations. The 15% figure sits inside FCAC's 5% to 20% range. Damage of $90,000 would be below the $120,000 deductible and would produce no shaking payment. The household needs cash for the deductible even when the claim is paid.</p>
    </div>

    <div class="example-box">
        <strong>Example: Quebec illustration, 10% deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration dwelling coverage limit</span><span>$450,000</span></div>
            <div class="line"><span>Illustration earthquake deductible, 10%</span><span>$45,000</span></div>
            <div class="line"><span>Illustration shaking damage</span><span>$70,000</span></div>
            <div class="line total"><span>Illustration insurer payment after deductible</span><span>$25,000</span></div>
        </div>
        <p>The $450,000 limit, 10% deductible and $70,000 damage are illustrations. IBC's 2025 estimate put Quebec take-up at 4% to 7%. A household that declines available cover may also lose disaster-assistance eligibility, FCAC says. Confirm both the endorsement and the provincial program rules.</p>
    </div>

    <div class="example-box">
        <strong>Example: same illustration damage, 5% versus 20% deductible</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration coverage limit</span><span>$600,000</span></div>
            <div class="line"><span>5% deductible</span><span>$30,000</span></div>
            <div class="line"><span>20% deductible</span><span>$120,000</span></div>
            <div class="line total"><span>Illustration cash gap between the two deductibles</span><span>$90,000</span></div>
        </div>
        <p>The $600,000 limit is an illustration. The 5% and 20% ends of FCAC's range produce a $90,000 difference in cash needed after a large shaking loss. Ask the insurer for the premium at each deductible it will actually write.</p>
    </div>

    <p>Contents can have their own earthquake deductible. A tenant or condo owner may insure contents and betterments without insuring the building. Ask which limit the percentage uses. A condo corporation's building policy is a separate contract. The unit owner's earthquake question is still worth asking. The condo guide covers the corporation deductible on ordinary building claims. Earthquake is its own endorsement.</p>

    <h2 id="worth">When is earthquake insurance worth buying?</h2>
    <p>It is worth pricing when a damaging quake would cost more than the household can pay, and when the deductible is a cash amount the household can actually raise. It is less useful as a small-crack policy, because the percentage deductible will swallow modest damage. FCAC's disaster-assistance warning is part of the decision: declining available cover can affect later public help.</p>
    <p>Location changes the premium and the odds, not the arithmetic of the deductible. A Victoria owner and an Ottawa owner can both face a percentage deductible. The premium will differ. IBC's take-up estimates show many Quebec households have not bought the cover. That is a prompt to get a quote, not a reason to skip it.</p>
    <p>The AMF reminds Quebec buyers that some risks, including landslides, may not be offered at all. Earthquake is usually an avenant. Ask for the amount, the exclusions and the franchise, which is the deductible. The same reading order works in every province: what is covered, the limit, the exclusions, and the deductible.</p>

    <h2 id="decide">Which earthquake decision fits?</h2>
    <p>The fit depends on hazard, cash for the percentage deductible, and whether the endorsement is actually on the policy. Price the quote before you treat a standard home policy as earthquake cover.</p>
    <div class="table-wrapper">
        <table>
            <caption>Choose the next step from hazard, cash and the wording</caption>
            <thead>
                <tr><th>Situation</th><th>Next step</th><th>What you give up if you skip it</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Coastal B.C. or Ottawa-St. Lawrence home, no endorsement</td><td>Get a written quote with the percentage deductible</td><td>Shake damage stays uninsured</td></tr>
                <tr><td>Endorsement offered, deductible above cash reserves</td><td>Ask whether a lower deductible is available</td><td>A paid claim you still cannot fund</td></tr>
                <tr><td>Damage likely below the deductible</td><td>Keep cash for small repairs; still price the endorsement for a large quake</td><td>Nothing on small cracks; a large uninsured loss if you skip the quote</td></tr>
                <tr><td>Condo unit owner</td><td>Ask about contents, betterments and any loss assessment</td><td>Unit damage the corporation policy does not pay</td></tr>
                <tr><td>Tenant</td><td>Ask whether contents earthquake cover is available</td><td>Belongings after a shaking loss</td></tr>
            </tbody>
        </table>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Can the household pay the percentage deductible in cash after a damaging quake?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">No: ask for a lower deductible, or build the cash reserve, before relying on the endorsement.</div>
            <div class="flow-node result">Yes: compare the premium with the uninsured shaking loss, then read the fire-following wording.</div>
        </div>
    </div>
    <p>The flowchart is a cash test, not a hazard map. NRCan's zones tell you where shaking is more likely. The deductible tells you what you would still pay.</p>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is assuming earthquake cover is inside a standard home policy. IBC says it is not. Another mix-up is reading the base $1,000 deductible as the earthquake deductible. FCAC says the earthquake deductible is usually a percentage. A third is assuming fire after a quake is excluded; ask, because fire is often a base peril. A fourth is declining available cover and assuming a government program will rebuild the house. FCAC says disaster assistance may be unavailable if the peril was insurable and you did not buy it.</p>
    </div>
    <p>A licensed broker can quote the endorsement. A structural engineer can assess a house after a quake. This page is education. <a href="${IBC_FACILITY}">IBC's earthquake-preparedness page</a> says that in November 2026 the federal government tabled legislation to establish the Canadian Earthquake Insurance Facility, a framework to provide financial support to property and casualty insurers after a catastrophic earthquake. That facility is not a homeowner claim cheque. Do not treat a backstop for insurers as a substitute for the endorsement.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Ask whether earthquake cover is on the policy, and for which occupancy: house, condo unit, or tenant contents.</li>
        <li>Write down the percentage deductible and the coverage limit it applies to.</li>
        <li>Calculate the cash deductible before you choose the percentage.</li>
        <li>Ask whether fire after an earthquake is covered on the base form.</li>
        <li>Ask about tsunami, landslide and additional living expenses.</li>
        <li>Check NRCan's zone description for your region, then get a local quote.</li>
        <li>Strap the water heater and heavy furniture; keep a 72-hour kit.</li>
        <li>Do not decline available cover and assume disaster assistance will replace it.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask the broker</strong>
        <p>"Is earthquake cover on this policy? What percentage deductible applies, and to which limits? Can I buy a lower deductible? Does the base policy cover fire that follows an earthquake? Are tsunami, landslide and additional living expenses included? What is the annual premium at each deductible you will write?" Fill the blanks with the written quote.</p>
    </div>

    <p>Earthquake is one catastrophe deductible. Wind, hail and water can have their own deductibles on the same declarations page. The <a href="/blog/home-insurance-deductible-canada/">home-insurance deductible guide</a> covers the base deductible and the decision not to claim. <a href="/blog/sewer-backup-insurance-canada/">Sewer backup</a> and <a href="/blog/overland-flood-insurance-canada/">overland flood</a> remain separate water endorsements.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is earthquake insurance included in standard home insurance in Canada?</h3>
    <p>No. IBC says earthquake cover is not included in a standard home policy and can be purchased as an optional add-on. FCAC says home policies may not cover most earthquake damage.</p>
    <h3>What is a typical earthquake deductible in Canada?</h3>
    <p>FCAC says the deductible is usually a percentage of the coverage limit, and that percentages may range from 5% to 20%. Your policy can sit anywhere in the range the insurer offers.</p>
    <h3>Do I get paid if shaking damage is less than the deductible?</h3>
    <p>No. FCAC says you receive money if the cost of the damage is more than the deductible. Damage below the deductible is yours to pay.</p>
    <h3>Is British Columbia the only high-risk province?</h3>
    <p>No. NRCan calls the Pacific Coast the most earthquake-prone region, and also maps active eastern zones including Western Quebec, Charlevoix and the Ottawa Valley. IBC names the Ottawa-Quebec region as particularly susceptible.</p>
    <h3>Does earthquake insurance cover fire after a quake?</h3>
    <p>Ask. Fire is often a base-policy peril, while shaking damage needs the endorsement. Confirm the wording and which deductible applies when both happen together.</p>
    <h3>Does earthquake insurance cover a tsunami?</h3>
    <p>FCAC says earthquake insurance may not cover damage from a tsunami or tidal waves caused by an earthquake. Read the exclusions.</p>
    <h3>How many people buy earthquake cover in B.C. and Quebec?</h3>
    <p>IBC estimated, on November 12, 2025, that 50% to 65% of British Columbia residents and 4% to 7% of Quebec residents carry personal-property earthquake cover. Those are estimates, not a current census.</p>
    <h3>Will the government pay if I skip earthquake insurance?</h3>
    <p>Not necessarily. FCAC says you may be ineligible for disaster assistance if earthquake insurance is available and you decide not to buy it.</p>

    <p>Catastrophe cover sits on top of a sound base policy. Deductibles, vacancy rules and water endorsements still decide ordinary claims. Read those pages before you treat the earthquake endorsement as the whole property file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Home insurance for unexpected events and disasters</a>, earthquake deductible range, reviewed December 24, 2026</li>
        <li><a href="${IBC_EQ}">Insurance Bureau of Canada: Earthquake Protection</a>, reviewed December 24, 2026</li>
        <li><a href="${IBC_TAKE}">Insurance Bureau of Canada: Why Canada must address its earthquake risk now</a>, November 12, 2025, take-up estimates, reviewed December 24, 2026</li>
        <li><a href="${IBC_FACILITY}">Insurance Bureau of Canada: Canada must prepare for a catastrophic earthquake</a>, November 2026 facility legislation, reviewed December 24, 2026</li>
        <li><a href="${NR_WEST}">Natural Resources Canada: Seismic zones in Western Canada</a>, reviewed December 24, 2026</li>
        <li><a href="${NR_EAST}">Natural Resources Canada: Earthquake zones in Eastern Canada</a>, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 24, 2026</li>
        <li><a href="${AMF}">AMF: Assurance habitation</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — the flat deductible that is not the earthquake percentage.</li>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — perils a base form leaves out.</li>
        <li><a href="/blog/condo-insurance-canada/">Condo insurance</a> — unit cover when the building is the corporation's.</li>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood insurance</a> — another catastrophe endorsement with its own deductible.</li>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — water through the drains, not shaking.</li>
        <li><a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">Vacant home and snowbird rules</a> — absence conditions that still apply after a quake if the house is empty.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The earthquake deductible is a cash number, not a slogan.</strong></p>
        <p>The Canadian Insurance Guide covers home, condo and catastrophe endorsements, including deductibles. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const earthquakeInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'earthquake-insurance-canada',
  title: 'Earthquake Insurance in Canada: Deductibles and Zones',
  excerpt:
    'Earthquake cover is optional in Canada. FCAC says the deductible is usually 5% to 20% of the limit. Highest hazard sits on the Pacific coast and in Quebec.',
  content,
});
