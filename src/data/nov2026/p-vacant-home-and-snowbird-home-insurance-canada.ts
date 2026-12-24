import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/insurance/home-tenant/';
const IBC_WINTER = 'https://www.ibc.ca/news-insights/in-focus/unoccupied-dwellings-in-winter';
const IBC_MARCH = 'https://www.ibc.ca/news-insights/in-focus/what-is-covered-when-i-go-on-a-march-break-vacation';
const IBC_GLOSS = 'https://www.ibc.ca/insurance-basics/glossary';
const IBC_WATER = 'https://www.ibc.ca/stay-protected/protect-your-property/flood-and-water';
const FCAC_HOME = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation';
const AMF_EAU = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';

const disclaimer = `General education, not insurance or legal advice, and not a reading of your policy. Unoccupied and vacant definitions are from the Insurance Bureau of Canada glossary. Absence, 30-day notice and winter check rules are from IBC articles dated March 12, 2026 and December 15, 2026, from FCAC, and from the AMF. Snowbird health-card absence rules are a different contract and are not restated here. Dollar results in the labelled examples are illustrations, not a claim payment or a vacancy-permit premium. Confirm the current wording with a licensed broker before you leave the house empty.`;

const content = `<div class="container">

    <div class="hook">
        A snowbird house and a vacant estate are not the same insurance fact. <span class="highlight">Unoccupied means you intend to return. Vacant means the occupants have moved out. Winter freezing rules can start after a few days, not after 30.</span> The property map sits in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Vacant-home insurance in Canada turns on occupancy. IBC defines an unoccupied building as one whose people are temporarily away, and a vacant building as one whose occupants have moved out with no intention to return. IBC says many policies require notice after 30 days, and frozen-pipe conditions may apply after only a few days. FCAC says pipes may be uncovered if you are away more than 4 days in a row in cold weather.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>IBC glossary: unoccupied means contents remain and people are temporarily away. Vacant means occupants have moved out, whether or not furniture remains.</li>
            <li>IBC, December 15, 2026: many policies require notice after 30 days. Frozen-pipe conditions may apply after only a few days.</li>
            <li>IBC, March 12, 2026: in winter, have someone check the home every three days so pipes do not freeze. Failure to check could result in a denied burst-pipe claim.</li>
            <li>FCAC: if you are away more than 4 days in a row when it is cold, the policy may not cover freezing damage. The AMF says to drain the system or have someone check, possibly daily.</li>
            <li>A vacant house, a renovation, or an estate often needs a vacancy permit or a different form. A snowbird absence is usually an unoccupied-home condition, not a vacancy, if you intend to return.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: IBC's unoccupied-versus-vacant split, the 30-day notice rule beside the shorter winter check rules from IBC, FCAC and the AMF, and labelled snowbird and estate examples that keep a vacancy permit separate from a heating check.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#split">What is the difference between unoccupied and vacant?</a></li>
            <li><a href="#thirty">When does the 30-day rule apply?</a></li>
            <li><a href="#winter">What winter heating and water rules apply?</a></li>
            <li><a href="#snowbird">What should a snowbird arrange before leaving?</a></li>
            <li><a href="#vacant">When is a vacancy permit needed?</a></li>
            <li><a href="#examples">Worked absence examples</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="split">What is the difference between unoccupied and vacant?</h2>
    <p>Intention and contents decide the word. <a href="${IBC_GLOSS}">IBC's glossary</a> says an unoccupied building contains contents but no people, including when occupants are temporarily away on vacation. Vacant is different: in vacancy, the contents have been moved out, leaving nothing but the building. A vacant building is one where all occupants have moved out with no intention to return, or where no new occupant has moved in. The building may or may not be furnished.</p>
    <p>A snowbird who leaves furniture, clothing and a return ticket is usually in the unoccupied category, provided the policy's absence conditions are met. An estate after a death, a house listed for sale after the owners have moved, and a renovation that has emptied the rooms can be vacant. Insurers treat vacancy as a different risk: leaks, fire and heating failure can run longer before anyone notices. That is why a standard homeowner form often restricts or excludes vacancy unless a permit or a different policy is in place.</p>
    <p>Do not convert the 30-day notice rule into a universal definition of vacancy. IBC's 2026 absence articles talk about unoccupied homes and extended vacations. Vacancy is the glossary word for a moved-out building. Ask the broker which word your policy uses, and which conditions attach to each.</p>

    <div class="table-wrapper">
        <table>
            <caption>Unoccupied versus vacant, from IBC pages read December 24, 2026</caption>
            <thead>
                <tr><th>Fact</th><th>Unoccupied</th><th>Vacant</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>People</td><td>Temporarily away, intending to return</td><td>Moved out, or no new occupant has moved in</td></tr>
                <tr><td>Contents</td><td>Usually still in the home</td><td>Often removed; furniture may or may not remain</td></tr>
                <tr><td>Typical insurance response</td><td>Cover continues if notice and winter checks are met</td><td>Often restricted unless a vacancy permit or separate form is issued</td></tr>
                <tr><td>Snowbird winter away</td><td>Usually this category</td><td>Not this category if the household will return</td></tr>
                <tr><td>Estate or completed move-out</td><td>Not this category</td><td>Usually this category</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is IBC's distinction. Your policy can define the words more tightly. Read the definitions page of the wording, not only the glossary.</p>

    <h2 id="thirty">When does the 30-day notice rule apply?</h2>
    <p>When the home will be unoccupied for an extended period, often more than 30 days. <a href="${IBC_WINTER}">IBC's December 15, 2026 winter article</a> says that if you will be away for an extended period, you need to tell the insurer. Many policies require notice after 30 days. Certain conditions, such as those related to frozen pipes, may apply after only a few days. Most homeowner, tenant and condo policies continue while you are away if you meet the unoccupied-home conditions.</p>
    <p><a href="${IBC_MARCH}">IBC's March 12, 2026 vacation article</a> says a short vacation usually does not require notice, and that an extended vacation over 30 days should be reported. If you are away over 30 days and have not told the insurer, you may not have coverage. Theft and vandalism are usually still covered while you are away, with the same 30-day prompt to check with the representative.</p>
    <p>Notice is not a courtesy. It is often a policy condition. Call before you leave, not after a pipe bursts. Ask whether the insurer wants the dates, the name of the person who will check the house, and whether heat will stay on. Get the answer in writing. A tenant who will be away from a rented unit should do the same, because tenant forms also carry absence conditions.</p>

    <h2 id="winter">What heating and water rules apply in winter?</h2>
    <p>Keep heat on and have someone check, or shut off and drain the water, depending on the policy. IBC's March 2026 article says most insurers require someone to visit in winter to ensure the heating is working. It also says that in winter you should have someone check the home every three days to ensure the pipes are not frozen, especially on an extended absence, and that failure to check could result in a denied burst-pipe claim.</p>
    <p>IBC's December 2026 article is slightly broader: requirements vary, and you may need someone to visit every few days. The person should also clear snow and ice, because a slip on the walkway is a liability risk, and should keep snow away from gas equipment, vents and basement windows. IBC's water-damage page says freezing damage may not be covered if you are away during the heating season, and that many insurers require plumbing to be drained or the home to be checked regularly or daily.</p>
    <p><a href="${FCAC_HOME}">FCAC</a> says that if you are away for more than 4 days in a row when it is cold outside, home insurance may not cover damage from pipes freezing. The <a href="${AMF}">AMF</a> says that if you leave for more than a few consecutive days in winter, you must shut off the water and drain the pipes, or ask someone to make sure, possibly every day, that there is no problem. The <a href="${AMF_EAU}">AMF water-damage page</a> repeats the two options: a person who checks regularly, possibly daily, or shutting off water and draining installations and appliances that frost can damage.</p>
    <p>Those pages do not print one national interval. Three days, four days, a few days, and daily checks all appear. The policy you bought is the interval that matters. If the wording says daily, a neighbour who visits weekly is not compliance. If the wording allows draining instead of checks, do the drain properly and keep proof.</p>

    <div class="table-wrapper">
        <table>
            <caption>Winter absence rules printed on official pages read December 24, 2026</caption>
            <thead>
                <tr><th>Source</th><th>What the page says</th><th>What to do</th></tr>
            </thead>
            <tbody>
                <tr><td>IBC, March 12, 2026</td><td>Check every three days in winter; failure can deny a burst-pipe claim</td><td>Book the checks before you leave</td></tr>
                <tr><td>IBC, December 15, 2026</td><td>Notice after 30 days on many policies; frozen-pipe conditions may apply after a few days</td><td>Call the insurer; do not wait for day 30 to start checks</td></tr>
                <tr class="highlight-row"><td>FCAC</td><td>Away more than 4 days in a row in cold weather: freezing damage may be uncovered</td><td>Read the policy interval; 4 days is the agency's example</td></tr>
                <tr><td>AMF</td><td>More than a few consecutive winter days: drain, or have someone check, possibly daily</td><td>Ask the Quebec insurer which option the form allows</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a warning against using one province's blog summary as a national rule. The shortest interval on your wording wins.</p>

    <h2 id="snowbird">What should a snowbird arrange before leaving?</h2>
    <p>Treat the house as unoccupied, not vacant, and meet both the insurance conditions and the practical winter jobs. Tell the insurer the departure and return dates. Name the person who will check heat, look for water, collect mail, and clear snow. Leave that person a key and the insurer's claims number. Keep heat at a temperature the policy or the broker confirms is enough. Ask whether a monitored alarm or a water sensor changes the check interval. Do not assume it does.</p>
    <p>Health-card absence rules are a different file. Provincial plans limit how long you can be away and still keep health coverage. That question is covered in the snowbird health-coverage guide. This page is only the house. Travel medical insurance is a third contract. None of the three replaces the others.</p>
    <p>If you rent the house or cottage while you are away, standard home and seasonal policies often restrict or exclude that rental. IBC says so in both 2026 absence articles. Short-term rental cover may be available. Tell the insurer before the first guest. A platform guarantee is not your policy. The landlord-insurance guide covers a longer rental. This page only flags that a snowbird rental changes the occupancy the insurer agreed to cover.</p>
    <p>Condo snowbirds still have a unit policy. The corporation does not check your thermostat. Tenant snowbirds should tell their own insurer and, if the lease requires it, the landlord. An empty rented unit can still freeze.</p>

    <h2 id="vacant">When is a vacancy permit or a different policy needed?</h2>
    <p>When the occupants have moved out, the house is under major renovation, or an estate is waiting for sale or occupancy. IBC's glossary definition of vacant is the starting point. Standard homeowner cover often ceases or restricts when a house becomes vacant without notice. A vacancy permit is the insurer's written permission to keep some cover in place, usually with tighter conditions: more frequent checks, a higher deductible, excluded vandalism or glass, or a requirement to shut off water.</p>
    <p>Renovations need disclosure even if someone still sleeps in the house. The AMF says to tell the insurer if you start major renovations or leave the residence. An empty renovation site is closer to vacancy than to a weekend away. Ask whether the contractor's insurance covers the work, and what your own form still covers. Do not assume a builder's policy replaces yours.</p>
    <p>Estates need a prompt call. After a death, the house can become vacant while the estate is administered. The executor should tell the insurer, keep heat on or drain the system, and ask whether a vacancy permit is required. Waiting until a pipe bursts is late. Probate timing is a legal file. Insurance notice is an immediate file.</p>
    <p>FSRA tells buyers to review coverage annually and to ask what the policy excludes. Vacancy is one of those exclusions. Read it before you list the house for sale and move out.</p>

    <h2 id="examples">What do labelled absence examples look like?</h2>
    <p>They apply the official intervals to illustration trips and illustration repair costs. They are not a claim outcome.</p>

    <div class="example-box">
        <strong>Example: illustration snowbird absence of 90 days</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration days away</span><span>90 days</span></div>
            <div class="line"><span>IBC notice threshold on many policies</span><span>30 days</span></div>
            <div class="line"><span>IBC winter check interval, March 2026 article</span><span>Every 3 days</span></div>
            <div class="line total"><span>Illustration checks over 90 days at that interval</span><span>30 visits</span></div>
        </div>
        <p>The 90-day trip is an illustration. The 30-day notice rule and the three-day winter check are IBC's published guidance. Your policy may require more frequent checks. Book the visits before departure, and tell the insurer because 90 days is past 30.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration burst pipe after missed winter checks</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration repair and contents loss</span><span>$32,000</span></div>
            <div class="line"><span>Illustration deductible</span><span>$2,500</span></div>
            <div class="line total"><span>Illustration unpaid amount if the claim is denied</span><span>$32,000</span></div>
        </div>
        <p>The $32,000 loss and $2,500 deductible are illustrations. If the policy required checks and none were made, IBC says the burst-pipe claim could be denied. A denied claim is not reduced by the deductible. The whole loss stays with the owner.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration estate vacancy</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration days the house sits empty after a move-out</span><span>45 days</span></div>
            <div class="line"><span>IBC notice threshold on many unoccupied policies</span><span>30 days</span></div>
            <div class="line total"><span>Days past that notice threshold</span><span>15 days</span></div>
        </div>
        <p>The 45-day empty period is an illustration. A moved-out estate is usually vacant, not merely unoccupied. Notice at day 30 may be too late if the form required notice when vacancy began. Call when the occupants leave.</p>
    </div>

    <h2 id="decide">Which absence rule applies?</h2>
    <p>The occupancy fact decides the rule. A snowbird house is usually unoccupied. A moved-out estate is usually vacant. Winter check rules can apply to either, and they can start after a few days.</p>
    <div class="table-wrapper">
        <table>
            <caption>Match the occupancy fact to the insurance step</caption>
            <thead>
                <tr><th>Situation</th><th>Next step</th><th>What you give up if you skip it</th></tr>
            </thead>
            <tbody>
                <tr><td>Vacation under 30 days, winter</td><td>Still arrange heating checks at the policy interval</td><td>A frozen-pipe claim that can be denied</td></tr>
                <tr class="highlight-row"><td>Snowbird absence over 30 days</td><td>Tell the insurer; book checks or drain the system</td><td>Cover that may not respond after day 30</td></tr>
                <tr><td>House listed and emptied</td><td>Ask for a vacancy permit before you move out</td><td>A vacant-building exclusion</td></tr>
                <tr><td>Major renovation</td><td>Disclose the work; ask what the form still covers</td><td>A claim tied to undisclosed construction</td></tr>
                <tr><td>Estate property</td><td>Executor notifies the insurer immediately</td><td>An uninsured vacant house</td></tr>
            </tbody>
        </table>
    </div>

    <div class="flowchart">
        <div class="flow-node decision">Have the occupants moved out with no intention to return?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: treat the house as vacant and ask for a permit or a vacant-home form.</div>
            <div class="flow-node result">No: treat it as unoccupied, give 30-day notice if required, and meet the winter check or drain rule.</div>
        </div>
    </div>
    <p>The flowchart is IBC's glossary split. The winter interval still applies to a short unoccupied trip.</p>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is waiting until day 30 to think about the house, when frozen-pipe conditions can start after a few days. Another mix-up is calling a moved-out estate "unoccupied" and keeping a standard homeowner form with no vacancy permit. A third is assuming a neighbour who "looks in sometimes" meets a daily or three-day check rule. A fourth is renting the house to winter guests without telling the insurer. A fifth is treating health-card absence rules as if they were home-insurance rules.</p>
    </div>
    <p>A licensed broker can issue a vacancy permit or confirm the check interval. An executor's lawyer can handle the estate. This page is education. Confirm the wording before you leave, not after the thaw.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Decide whether the house will be unoccupied or vacant.</li>
        <li>Tell the insurer before an absence of more than 30 days, and ask about shorter winter trips.</li>
        <li>Read the frozen-pipe interval: daily, every three days, or another number.</li>
        <li>Name a checker, or shut off and drain the water if the policy allows that option.</li>
        <li>Keep heat on if you rely on checks rather than draining.</li>
        <li>Arrange snow clearing to reduce slip-and-fall liability.</li>
        <li>Ask for a vacancy permit before a move-out, renovation vacancy, or estate vacancy.</li>
        <li>Disclose any rental of the house while you are away.</li>
        <li>Keep the broker's written confirmation with the travel documents.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask the broker before a winter absence</strong>
        <p>"Will this house be unoccupied or vacant under the policy? Do I need to notify you before I leave? How often must someone check the heat? Is shutting off and draining the water an accepted alternative? What happens to frozen-pipe cover if a check is missed? If the house will be empty after a sale or a death, do I need a vacancy permit?" Fill the blanks with the written answer.</p>
    </div>

    <p>Absence rules sit beside water endorsements and deductibles. A denied frozen-pipe claim is not a deductible problem. It is a condition problem. Read <a href="/blog/sewer-backup-insurance-canada/">sewer backup</a>, <a href="/blog/home-insurance-deductible-canada/">home-insurance deductibles</a> and <a href="/blog/tenant-insurance-canada-guide/">tenant insurance</a> for the claims that remain covered when the occupancy conditions are met.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is the difference between unoccupied and vacant?</h3>
    <p>IBC says unoccupied means people are temporarily away, with contents still there. Vacant means occupants have moved out with no intention to return, or no new occupant has moved in.</p>
    <h3>Do I have to tell my insurer if I am away more than 30 days?</h3>
    <p>Yes, on many policies. IBC says many policies require notice after 30 days, and that cover may not apply if you are away over 30 days without telling the insurer.</p>
    <h3>How often should someone check a house in winter?</h3>
    <p>IBC's March 12, 2026 article says every three days. FCAC uses more than 4 days as its cold-weather example. The AMF says checks may need to be daily. Your policy's interval is the one that counts.</p>
    <h3>Can I drain the pipes instead of arranging checks?</h3>
    <p>Often yes, if the policy allows it. IBC and the AMF both describe draining as an alternative to regular checks. Confirm that your wording accepts it, and drain thoroughly.</p>
    <h3>Does snowbird home insurance differ from a short vacation?</h3>
    <p>The occupancy word is often the same: unoccupied. The length is not. A snowbird trip usually passes 30 days, so notice is required on many policies, and winter checks must continue for the whole absence.</p>
    <h3>Do I need a vacancy permit for a house I have moved out of?</h3>
    <p>Often yes. A moved-out house is usually vacant. Standard cover may restrict vacancy unless the insurer issues a permit or a different form. Ask before the movers leave.</p>
    <h3>What should an executor do about home insurance?</h3>
    <p>Notify the insurer promptly, keep heat on or drain the system, and ask whether vacancy conditions now apply. Do not wait for probate to finish before making that call.</p>
    <h3>Are health-card snowbird rules the same as home-insurance rules?</h3>
    <p>No. Health-card absence limits decide provincial health coverage. Home-insurance absence rules decide the house. Read both. The snowbird health guide covers the health-card side.</p>

    <p>A house that meets its occupancy conditions can still need sewer-backup and overland-flood endorsements. Vacancy does not create those covers. It only changes whether the base form still responds.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${IBC_GLOSS}">Insurance Bureau of Canada: Glossary</a>, unoccupied and vacant building, reviewed December 24, 2026</li>
        <li><a href="${IBC_WINTER}">Insurance Bureau of Canada: Unoccupied dwellings in winter</a>, December 15, 2026, reviewed December 24, 2026</li>
        <li><a href="${IBC_MARCH}">Insurance Bureau of Canada: What is covered when I go on a March Break vacation</a>, March 12, 2026, reviewed December 24, 2026</li>
        <li><a href="${IBC_WATER}">Insurance Bureau of Canada: Water Damage and Flood Protection</a>, freezing conditions, reviewed December 24, 2026</li>
        <li><a href="${FCAC_HOME}">Financial Consumer Agency of Canada: Home insurance</a>, four-day freezing example, reviewed December 24, 2026</li>
        <li><a href="${AMF}">AMF: Assurance habitation</a>, winter absence, reviewed December 24, 2026</li>
        <li><a href="${AMF_EAU}">AMF: Dégâts d'eau, comment se protéger</a>, winter precautions, reviewed December 24, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird health coverage and absence rules</a> — the health-card clock, which is not the house clock.</li>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — occupancy is one of the gaps.</li>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — a water endorsement that still needs an occupied or permitted house.</li>
        <li><a href="/blog/rental-property-insurance-canada/">Landlord insurance</a> — what changes when someone else lives there.</li>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — the cash you still pay on a covered claim.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance</a> — a renter's form still has absence conditions.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A missed heating check can cost more than the trip.</strong></p>
        <p>The Canadian Insurance Guide covers home, tenant and seasonal occupancy rules, including winter absences. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const vacantHomeAndSnowbirdHomeInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'vacant-home-and-snowbird-home-insurance-canada',
  title: 'Vacant Home Insurance in Canada: Checks and Permits',
  excerpt:
    'Unoccupied means you will return. Vacant means the occupants moved out. IBC says many policies need notice after 30 days, and winter checks can start sooner.',
  content,
});
