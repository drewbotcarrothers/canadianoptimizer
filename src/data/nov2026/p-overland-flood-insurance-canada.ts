import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/home-tenant/';
const PREP = 'https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/overland-flood-insurance.html';
const DFAA = 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/index-en.aspx';
const S2 = 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/2025/schdls/schdl-2-en.aspx';
const S1 = 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/rcvr-dsstrs/dsstr-fnncl-ssstnc-rrngmnts/2025/schdls/schdl-1-en.aspx';
const QP = 'https://search.open.canada.ca/qpnotes/record/ps-sp,PS-2026-QP-003';
const PLAN = 'https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dprtmntl-pln-2026-27/index-en.aspx';
const NAS = 'https://www.canada.ca/en/services/environment/weather/climatechange/climate-plan/national-adaptation-strategy/2026-nas-report.html';
const BG = 'https://www.publicsafety.gc.ca/cnt/mrgnc-mngmnt/ntnl-rsk-prfl/bckgrndr-flds-en.aspx';
const ON = 'https://www.ontario.ca/page/apply-disaster-recovery-assistance';
const ON2 = 'https://www.ontario.ca/document/guidelines-apply-disaster-recovery-assistance-ontarians-drao/2-general-applicant-information';
const BC = 'https://www2.gov.bc.ca/gov/content/safety/emergency-management/preparedbc/evacuation-recovery/disaster-financial-assistance';
const BCP = 'https://www2.gov.bc.ca/gov/content/safety/emergency-management/preparedbc/make-your-plan/insurance';
const AMF = 'https://lautorite.qc.ca/grand-public/assurance/assurance-habitation/degats-deau-comment-se-proteger';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';

const disclaimer = `General education, not insurance, legal, or tax advice, and not a quote. Definitions and program rules are from the Get Prepared page, Public Safety Canada (DFAA Schedule 2, date modified July 28, 2026; the 2026 to 2027 departmental plan; Question Period note PS-2026-QP-003, date received Jan 14, 2026; the floods backgrounder, date modified December 6, 2024), the 2026 National Adaptation Strategy progress report, ontario.ca DRAO pages (apply page updated November 23, 2026), the B.C. disaster financial assistance page (last updated April 14, 2026) and preparedness page, the AMF water-damage page, and the FSRA property-insurance questions, all read on December 9, 2026. Dollar results in the labelled illustration use those published steps on made-up costs. They are not a claim payment, a premium, or a deductible. A launch date for a national flood insurance program is not published on the 2026 pages cited here. Confirm the wording with a licensed broker and the activation list on the provincial page before you rely on a program.`;

const content = `<div class="container">

    <div class="hook">
        A burst pipe and a river through the basement door are not the same insurance event. <span class="highlight">Overland flood is an endorsement question, and a government cheque is not the backup plan for a peril the market already sells.</span> The map of what each layer pays is in the <a href="${HUB}">home and tenant insurance hub</a>.
    </div>

    <p>Overland flood cover is an add-on, not the basic water promise. <a href="${PREP}">Get Prepared</a> says a home or tenant policy may cover a burst pipe or a hot water tank leak, and that flooding is not typically in a standard policy. It defines overland flood as water from heavy rain, snowmelt, or a freshwater overflow entering the home. A federal flood policy has not launched: the <a href="${PLAN}">2026 to 2027 departmental plan</a> still calls it development work.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Get Prepared lists four different water questions: overland flooding, sewer backup, sump pump failure, and storm surge and tidal waves. Storm surge may sit inside an overland endorsement at some insurers, and the page says that is the insurer's definition, not a national form.</li>
            <li>For disasters on or after April 1, 2025, <a href="${S2}">Public Safety Canada's DFAA baseline</a> calls sewer backup insurable, and overland flood variable: generally insurable in low and medium risk, and generally not available or not adequate in high-risk areas. The DFAA pays provinces and territories, not a homeowner's invoice.</li>
            <li>Ontario's Disaster Recovery Assistance for Ontarians is not open after every flood. Where it is activated, insurance is used first, the insurance deductible is not eligible, and sewer backup help is limited to households under the published income thresholds.</li>
            <li><a href="${BC}">British Columbia's disaster financial assistance page</a>, last updated April 14, 2026, listed no authorized events. It also lists sewer or sump-pit backup, and water entering from above ground, as ineligible damage.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What overland flood insurance is</a></li>
            <li><a href="#sewer">Sewer backup</a></li>
            <li><a href="#other">Storm surge and groundwater</a></li>
            <li><a href="#who">Who pays</a></li>
            <li><a href="#program">The national program</a></li>
            <li><a href="#read">Reading the wording</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <p class="did-you-know" data-info-gain>From the pages linked in the table: a burst pipe is the private policy's basic water promise on Get Prepared; sewer backup is an insurable peril on the federal DFAA baseline and, in Ontario, a disaster-assistance peril only for households under the published income test; overland flood is an endorsement where an insurer offers it, and the DFAA treats it as variable by risk area. None of those three is a standing national benefit you collect without a policy or an activated provincial program.</p>

    <h2 id="what">What is overland flood insurance in Canada?</h2>
    <p>It is an endorsement for water that arrives from outside, not the promise that pays for a pipe that lets go inside the house. <a href="${PREP}">Get Prepared</a> says water damage is a basic coverage on home and tenant policies and may cover a burst pipe or a hot water tank leak, while flooding is not typically included in a standard policy. Insurers define the types differently, so there is not one product called flood insurance. The page lists the add-ons people ask for: overland flooding, sewer backup, sump pump failure, and storm surge and tidal waves. It says storm surge and tidal waves may be treated as part of overland flood coverage by some companies.</p>
    <p>The same page defines the overland piece as damage from excessive rainfall or snowmelt, or from overflowing lakes, rivers, and other freshwater sources entering the home. Availability depends on the insurer's view of the flood risk. The page does not print a premium, a postal-code rule, or a list of companies that will sell it. This article will not invent those. The coverage map that sits beside this one, including the endorsements a base form often leaves out, is <a href="/blog/home-tenant-insurance-coverage-gaps-canada/">home and tenant coverage gaps</a>. A condo corporation's policy is a different contract, covered in <a href="/blog/condo-insurance-canada/">condo insurance</a>.</p>
    <p>Renters do not inherit the landlord's building policy. Get Prepared says the landlord's insurance will not cover the tenant's personal property for overland flooding. A tenant endorsement, if the insurer will sell one, is the tenant's own contract. Additional living expenses, repairs, replacement, and clean-up are described as what an overland endorsement can pay, subject to the wording. <a href="${PREP}">Get Prepared</a> also says floods are the most common and costly natural hazard in Canada, about half of home insurance claims, and that the average cost to repair a flooded basement is over $40,000. Those two claims are that page's. They are not a quote for your street.</p>

    <h2 id="sewer">How is sewer backup different from overland flood?</h2>
    <p>Sewer backup is water or sewage coming up through the drains, and the federal baseline treats it as insurable. <a href="${S2}">DFAA Schedule 2</a>, date of application April 1, 2025, and date modified July 28, 2026, lists "Flooding – sewer backup" as insurable and "Flooding – overland" as variable. In low and medium risk areas, the schedule says overland policies tend to be widely available and adequate. In high-risk areas, it says overland flood insurance is considered not available or not adequate, and is generally not an insurable peril under the DFAA. Insurable, on that schedule, means coverage was available and adequate in the region. It does not mean you personally bought a policy. Choosing not to buy coverage that was available is self-insurance, and those losses are not eligible.</p>
    <p>The schedule adds a combination rule that changes the file. Some sewer-backup policies exclude backup caused by an overland flood, or exclude the loss when sewer backup and overland flood happen together. In those cases the DFAA treats the losses like overland flood damage and would consider the cumulative losses uninsurable. Uninsurable here is a federal cost-sharing word. It is not a promise that a province will pay the homeowner. The <a href="${DFAA}">DFAA index</a> says the arrangements provide financial assistance to provincial and territorial governments. A homeowner's application, if one exists, is the province's program.</p>
    <p>Ontario prints its own sewer definition. The <a href="${ON}">DRAO apply page</a>, updated November 23, 2026, says a sewer backup is water or sewage entering through floor drains, toilets, sinks, septic systems, sump drainage systems, or other connections to the sewer system, and that clean, odourless water can still be a backup. Only low-income households can receive DRAO help for that damage. Otherwise, the page says, insurance is widely available for sewer backup.</p>
    <p><a href="${S1}">Schedule 1</a> sets high risk, at a minimum, at the 1-in-200 year flood, which it also calls a 0.5% annual exceedance probability. Pluvial flood, rain that ponds rather than a river overflowing, is not in that high-risk definition yet. The schedule says that by 2030 pluvial risk will be included in the definition of high risk, and that appropriate mitigation is not required now where the only flood-generating mechanism is pluvial.</p>

    <h2 id="other">Where do storm surge and groundwater sit?</h2>
    <p>No page read for this article prints one national definition that puts groundwater, storm surge, and overland flood in three sealed boxes. <a href="${PREP}">Get Prepared</a> lists storm surge and tidal waves as their own bullet, then says some insurers may treat them as part of overland flood coverage. It does not use the word groundwater. <a href="${BCP}">British Columbia's preparedness page</a> tells residents to ask a specific question: whether coverage includes damage from sewer backup or ground water from an overland water event. That is a question, not a finding that ground water is covered. The same page says coverage for earthquakes, flooding, and overland water damage is usually optional.</p>
    <p>Quebec's regulator describes the split in French consumer language, not as a premium survey. The <a href="${AMF}">AMF water-damage page</a> says a basic home policy covers damage from a sanitary installation, such as a dishwasher pipe or an overflowing tub, and from a broken public water main. It says you generally need an added protection, an avenant, for the water situations it illustrates beyond that base. It says the risk of flooding from a watercourse overflowing is not covered by the basic contract, that emergency government aid is not guaranteed, and that the aid is very often limited. The page tells you to ask the insurer whether a watercourse-overflow protection is offered, and to check with the MRC or municipality whether the lot is in a flood zone. It does not print a Quebec benefit amount. A dollar figure for that aid is not published on the AMF page read today.</p>
    <p>Sump pump failure is the fourth Get Prepared bullet. It is not given a separate definition there. Ontario's apply page folds sump drainage systems into its sewer-backup description. British Columbia's disaster-assistance page, discussed below, lists sewer or sump-pit backup as ineligible damage. Read the three sentences as three publishers. Do not collapse them into one rule that "sump pumps are covered."</p>

    <h2 id="who">Who pays when the policy does not?</h2>
    <p>The private endorsement, the provincial disaster program, and the federal arrangements are three different payers, and two of them often pay nothing. The table is the reading of the pages linked in the cells. It is not a claim decision.</p>

    <table>
        <caption>Who pays for which water damage, from the pages linked in this section</caption>
        <thead>
            <tr>
                <th>Water event</th>
                <th>Private policy, as the official page describes it</th>
                <th>Household disaster program</th>
                <th>Federal DFAA</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Burst pipe or hot water tank</td>
                <td><a href="${PREP}">Get Prepared</a>: may be basic water damage. <a href="${AMF}">AMF</a>: a sanitary installation is a base-contract example.</td>
                <td>Not a natural-disaster activation. Ontario and B.C. programs described here are for disasters, not a plumbing leak.</td>
                <td>Not a homeowner payment. The <a href="${DFAA}">DFAA</a> cost-shares provincial and territorial disaster spending.</td>
            </tr>
            <tr>
                <td>Sewer backup</td>
                <td>An add-on on the Get Prepared list. AMF: generally an added protection, not the base contract.</td>
                <td><a href="${ON}">Ontario DRAO</a>: only households under the income thresholds. <a href="${BC}">B.C. DFA</a>: listed as ineligible damage.</td>
                <td><a href="${S2}">Schedule 2</a>: insurable, so costs that insurance could have covered are ineligible. Insurance deductibles are ineligible too.</td>
            </tr>
            <tr>
                <td>Overland flood: rain, snowmelt, freshwater overflow</td>
                <td>Get Prepared: not typically in the standard policy; an endorsement where the insurer offers it. AMF: watercourse overflow is not in the basic contract.</td>
                <td>Ontario: only if DRAO is activated for the area, insurance is used first, and the loss is essential property. B.C.: only uninsurable essential loss, and above-ground entry is listed as ineligible.</td>
                <td>Variable. Low and medium risk: generally insurable, so not a DFAA cost. High risk: generally not available or not adequate, so generally not an insurable peril.</td>
            </tr>
            <tr>
                <td>Storm surge or tidal water</td>
                <td>Get Prepared: its own bullet, and some insurers fold it into overland flood. Not a published national endorsement.</td>
                <td>Not named as its own eligible peril on the Ontario or B.C. pages read today.</td>
                <td>Not given its own row on Schedule 2. Do not assume the overland row covers salt water.</td>
            </tr>
            <tr>
                <td>The insurance deductible</td>
                <td>Yours, under the wording you bought.</td>
                <td>Ontario guidelines: insurance deductibles are not eligible. B.C. lists insurance deductibles as ineligible items.</td>
                <td>Schedule 2: insurance deductibles are ineligible.</td>
            </tr>
        </tbody>
    </table>

    <p>Ontario's program is Disaster Recovery Assistance for Ontarians. The <a href="${ON}">apply page</a> says it helps individuals, small owner-operated businesses and farms, and not-for-profit organizations with essential property after a natural disaster where insurance is not available, and that it is not automatic. Help is limited to $250,000 per application, subject to a $500 deductible that may be waived for low-income households, and it reimburses up to 90% of eligible costs. Homeowners with more than $275,000 in insurance coverage are not likely to be eligible. Insurance payments are deducted.</p>
    <p>The <a href="${ON2}">guidelines</a> say the application is paid at 90% of the eligible amount after the deductible, and the maximum payment per application is $250,000. In the guidelines' own insured example, costs of $10,000, an insurer payment of $8,000, and an insurance deductible of $600 leave an eligible amount of $1,400. After the $500 program deductible, 90% is $810.</p>
    <p>The same <a href="${ON}">apply page</a>, updated November 23, 2026, prints low-income thresholds for the 2024 tax year and tells you to add net income from line 236 of each adult's notice of assessment. One person in the household is $31,317. Sewer-backup help and a waiver of the $500 deductible are on that page. Larger households are on that table. This page does not restate every row.</p>
    <p>The <a href="${ON2}">guidelines</a> say those thresholds are 50% of median after-tax household income, adjusted for household size, from Statistics Canada.</p>
    <p>Activation is geographic. For flooding in April 2026, the <a href="${ON}">apply page</a> lists parts of the Township of Billings (Kagawong), the Township of Minden Hills (Gull River), the Township of Muskoka Lakes (River Street), and the City of North Bay (Chippewa Creek). The application deadline printed for those areas is January 18, 2027. If your municipality is not on the current list, the program is not open for you, even if the basement is wet.</p>
    <div class="example-box">
        <p>Labelled illustration, not a DRAO decision and not the guidelines' $810 example. Eligible costs are $20,000. The insurer pays $14,000. The home-policy deductible is $2,000, which the guidelines treat as not eligible, so it is subtracted with the insurance payment. The eligible amount is $4,000. After the program's $500 deductible the base is $3,500. At the published 90%, the illustration payment is $3,150. If that result were over the $250,000 maximum, the guidelines' cap would cut it. These inputs are made up so the arithmetic can be checked. They are not a typical flood.</p>
    </div>
    <p>British Columbia's household program is stricter about water that arrives from above. The <a href="${BC}">disaster financial assistance page</a>, last updated April 14, 2026, says DFA is for uninsurable essential losses from a disaster such as a flood, and that there are no authorized events. Ineligible damage on that page includes wildfire, earthquake, snow load, wind storms, sewer or sump-pit backup, and water entry from above ground, such as through roofs, windows, walls, or other sources above ground level. Insurance deductibles are an ineligible item. Compensation for an accepted claim is 80 per cent of total eligible damage less $1,000, to a maximum of $400,000. Applications are due within 90 days of the disaster being declared eligible. An appeal of the amount or of eligibility is due within 60 days of the decision.</p>
    <p>The <a href="${BCP}">preparedness page</a> adds that DFA is not available if insurance could have been bought, that proof from the broker is required, and that Emergency Support Services, a different program, is short-term help for up to 72 hours for people who have to leave and have no other support such as insurance. The same page says longer support may be assessed case-by-case.</p>

    <h2 id="program">Has a national flood insurance program launched?</h2>
    <p>No. The pages cited here do not offer a household a federal flood policy, a premium, or a start date. <a href="${PLAN}">Public Safety Canada's 2026 to 2027 departmental plan</a> says the department will continue the development of national flood insurance, alongside flood-risk mapping. <a href="${QP}">Question Period note PS-2026-QP-003</a>, date received Jan 14, 2026, says work to develop a national flood insurance program is ongoing, that Public Safety Canada has been working with the Canada Mortgage and Housing Corporation on a low-cost program for high-risk households without adequate insurance, and that more information on the timeline will be shared as it becomes available. A launch date on that note is not published.</p>
    <p>The note and the <a href="${NAS}">2026 National Adaptation Strategy progress report</a> do not use the same household count, and this page will not average them. The note says several million homes in Canada are vulnerable to flooding, and that the most at-risk owners typically cannot access adequate insurance. The progress report says over 1.5 million Canadian households at high risk lack access to adequate and affordable flood insurance, and that work with CMHC on the design is ongoing. The footnote marker beside that sentence points at an Insurance Bureau of Canada 2024 severe-weather citation. The footnote text on the report does not restate the household count. Treat 1.5 million as the progress report's sentence, not as a figure this page recomputed.</p>
    <p>An older Public Safety <a href="${BG}">floods backgrounder</a>, date modified December 6, 2024, still says Budget 2023 proposes $31.7 million to stand up a low-cost flood insurance program, including reinsurance through a federal Crown corporation and a separate subsidy program. "Proposes," on a page last modified in 2024, is not a 2026 policy you can buy. The 2026 plan and the January 2026 note are the status: development, no published timeline.</p>

    <h2 id="read">What should you read on your own policy?</h2>
    <p>Read the wording for the peril that actually happened, and write down the limit and the deductible before you ask a province for help. <a href="${FSRA}">FSRA's property-insurance questions</a> tell an Ontario buyer to ask whether the policy covers floods, also known as overland water, and whether sewer backup is covered and to what amount. <a href="${BCP}">British Columbia's preparedness page</a> adds questions to ask a broker: overland flooding from torrential rain or river water, rapid snowmelt, sewer backup or ground water from an overland event, whether that cover is included or separate, and the limit and the deductible. The checklist below is those questions, plus the program gates on the pages already cited. It is not a broker script and it does not rank insurers. How the rest of the household's policies should sit in an order, without buying the same loss twice, is <a href="/blog/insurance-shopping-without-over-insuring-canada/">shopping without over-insuring</a>. The sequence of the whole stack is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>.</p>
    <ol>
        <li>Does the declaration name overland flood, sewer backup, and sump pump failure as included, as endorsements, or as excluded? Get Prepared treats them as separate asks.</li>
        <li>If storm surge or ground water matters where you live, does the wording say so, or is it silent? Silence is not cover.</li>
        <li>What is the limit, and what is the deductible, for each water endorsement? FSRA and the B.C. page both tell you to ask for the amount.</li>
        <li>If sewer backup and overland flood can happen in the same storm, does the sewer wording exclude the combined loss? Schedule 2 says some policies do, and the DFAA then follows the overland treatment.</li>
        <li>For a tenant, is the contents endorsement yours? The landlord's policy does not cover your property for overland flood, on the Get Prepared page.</li>
        <li>Before you apply to a province, is the event authorized or activated? <a href="${ON}">Ontario's April 2026 list</a> has a deadline of January 18, 2027. <a href="${BC}">B.C.'s page</a>, last updated April 14, 2026, listed no authorized events.</li>
        <li>If you are insured, get the insurer's letter. Ontario wants the type and cause, the amount paid, and why any part was not covered. B.C. wants the broker's insurance template and proof that cover was not available when that is the claim.</li>
    </ol>
    <p>A cottage or other secondary residence is outside Ontario's essential-property definition. The guidelines limit help to the primary home you live in day to day. The tax classification of a property is a different test, in <a href="/blog/primary-residence-vs-rental-property-canada/">principal residence versus rental</a>. Passing one test does not pass the other. The car in the driveway is a different contract again, in <a href="/blog/car-insurance-by-province-canada/">car insurance by province</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a standard Canadian home policy include overland flood?</h3>
    <p>Not typically. Get Prepared says flooding is not typically in a standard policy, and that overland flood insurance is an endorsement for rain, snowmelt, or freshwater overflow entering the home. Ask the insurer. Availability depends on the risk they assign. No premium is published on that page.</p>
    <h3>Will disaster assistance pay if flood insurance was declined?</h3>
    <p>Do not count on it. DFAA Schedule 2 says that where coverage was available and adequate in the region, choosing not to buy it does not make the loss eligible. Ontario says the program addresses gaps where insurance is not available, and that available insurance must be used first. B.C. says DFA is unavailable if you did not buy insurance that was available, and it wants the broker's proof.</p>
    <h3>Does the federal government pay my flood repair?</h3>
    <p>No. The DFAA pays provincial and territorial governments for eligible response and recovery costs. Your application, if the event qualifies, goes to the province. For disasters on or after April 1, 2025, <a href="${S2}">Schedule 2</a> puts sewer backup on the insurable baseline, and overland flood is variable by risk area.</p>
    <h3>Is Canada's low-cost flood insurance program open?</h3>
    <p>Not on the pages cited here. The <a href="${PLAN}">2026 to 2027 departmental plan</a> and the <a href="${QP}">Question Period note</a> received Jan 14, 2026 both say development is ongoing. The note says a timeline will be shared when it is available. A buy link, a premium, and a launch date are not published there.</p>
    <h3>Are groundwater and storm surge the same endorsement as overland flood?</h3>
    <p>Not as a national rule. Get Prepared lists storm surge and tidal waves separately and says some insurers may include them in overland flood cover. It does not define groundwater. B.C. tells you to ask whether ground water from an overland event is included. Quebec's AMF says watercourse overflow is outside the basic contract. Read the wording you were offered.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PREP}">Get Prepared: Overland flood insurance</a>, reviewed December 9, 2026</li>
        <li><a href="${DFAA}">Public Safety Canada: Disaster Financial Assistance Arrangements</a>, reviewed December 9, 2026</li>
        <li><a href="${S2}">Public Safety Canada: DFAA Schedule 2, Insurability (date of application April 1, 2025; date modified July 28, 2026)</a>, reviewed December 9, 2026</li>
        <li><a href="${S1}">Public Safety Canada: DFAA Schedule 1, High-risk areas</a>, reviewed December 9, 2026</li>
        <li><a href="${PLAN}">Public Safety Canada: 2026 to 2027 departmental plan</a>, reviewed December 9, 2026</li>
        <li><a href="${QP}">Open Government: Question Period note PS-2026-QP-003, date received Jan 14, 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${NAS}">Canada.ca: 2026 National Adaptation Strategy progress report</a>, reviewed December 9, 2026</li>
        <li><a href="${BG}">Public Safety Canada: Backgrounder, Floods (date modified December 6, 2024)</a>, reviewed December 9, 2026</li>
        <li><a href="${ON}">Ontario: Apply for disaster recovery assistance (updated November 23, 2026)</a>, reviewed December 9, 2026</li>
        <li><a href="${ON2}">Ontario: DRAO guidelines, section 2, general applicant information</a>, reviewed December 9, 2026</li>
        <li><a href="${BC}">British Columbia: Financial assistance in a disaster (last updated April 14, 2026)</a>, reviewed December 9, 2026</li>
        <li><a href="${BCP}">British Columbia: Insurance and emergency preparedness</a>, reviewed December 9, 2026</li>
        <li><a href="${AMF}">Autorité des marchés financiers: Dégâts d'eau, comment se protéger</a>, reviewed December 9, 2026</li>
        <li><a href="${FSRA}">FSRA: Helping you navigate property insurance</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — drain backup, which is a different endorsement from overland flood.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance</a> — a renter's contents after a flood, which the landlord's policy does not replace.</li>
        <li><a href="/blog/home-insurance-deductible-canada/">Home insurance deductibles</a> — flood deductibles are often higher than the base deductible.</li>
        <li><a href="/blog/earthquake-insurance-canada/">Earthquake insurance</a> — another catastrophe endorsement with its own deductible.</li>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — the wider map of what a base form leaves out.</li>
        <li><a href="/blog/condo-insurance-canada/">Condo insurance</a> — the corporation's policy versus the unit owner's, including a water-leak deductible.</li>
        <li><a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping without over-insuring</a> — buy the loss once.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — where the building sits in the household stack.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The wording decides the claim. A blog cannot hold your declaration.</strong></p>
        <p>The Canadian Insurance Guide covers home, tenant, condo, and car coverage, including water and flood, with checklists. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rental-property-insurance-canada/">Landlord insurance: what a home policy does not cover on a rental</a> &middot; <a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> &middot; <a href="/blog/condo-insurance-canada/">Condo insurance</a></p>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const overlandFloodInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'overland-flood-insurance-canada',
  title: "Overland Flood Insurance in Canada: What's Covered and What Isn't",
  excerpt:
    'Overland flood, sewer backup, and storm surge are different covers. What Get Prepared, the DFAA, Ontario DRAO, and B.C. disaster assistance actually pay, and why a national flood policy is not on sale.',
  content,
});
