import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/health-dental/';
const ON = 'https://www.ontario.ca/page/apply-ohip-and-get-health-card';
const BCWAIT = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/how-to-enrol/coverage-wait-period';
const BCELIG = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/are-you-eligible';
const ABMOVE = 'https://www.alberta.ca/ahcip-moving-to-alberta';
const ABELIG = 'https://www.alberta.ca/ahcip-eligibility';
const SK = 'https://www.ehealthsask.ca/residents/health-cards/Pages/Apply-for-a-Health-Card.aspx';
const MB = 'https://www.gov.mb.ca/health/mhsip/movingtomanitoba.html';
const QC = 'https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/know-eligibility-conditions';
const NB = 'https://www2.gnb.ca/content/gnb/en/departments/health/DrugPlans/content/medicare/ApplyingforaCard.html';
const NS = 'https://www.novascotia.ca/healthcare-coverage-if-you-move-nova-scotia-health-card';
const PEI = 'https://www.princeedwardisland.ca/sites/default/files/legislation/h08g-hospital_and_diagnostic_services_insurance_act_regulations.pdf';
const PEISEN = 'https://www.princeedwardisland.ca/sites/default/files/c822/PEI%20Seniors%20Guide%20ENG.pdf';
const PEIFORM = 'https://www.princeedwardisland.ca/sites/default/files/forms/pei_health_card_application_form.pdf';
const NL = 'https://www.gov.nl.ca/hcs/faq/mcp/';
const NLMCP = 'https://www.gov.nl.ca/hcs/mcp/';
const NLREG = 'https://www.gov.nl.ca/hcs/files/mcp-regs-3.pdf';
const YT = 'https://yukon.ca/en/health-and-wellness/care-services/apply-health-care-card';
const NT = 'https://www.hss.gov.nt.ca/en/services/nwt-health-care-plan/general-information-residents';
const NU = 'https://www.gov.nu.ca/en/health/about-nunavut-health-care-plan';
const CHA = 'https://laws-lois.justice.gc.ca/eng/acts/c-6/FullText.html';

const disclaimer = `General education, not insurance, immigration, tax or medical advice. Waiting periods, presence tests and start-date examples are taken from the provincial, territorial and Canada Health Act pages linked below, read on December 9, 2026. Where a page does not print a rule, this article says not published. The household that establishes residence in British Columbia on January 15 is a labelled illustration. The ministry decides the date residence is established. It is not your file. Confirm both the plan you are leaving and the plan you are joining before you cancel anything. A private visitors or newcomer policy is a contract; this page does not quote a premium.`;

const content = `<div class="container">

    <div class="hook">
        A health card is not a national passport. <span class="highlight">The day public coverage starts depends on the province or territory you are joining, and on whether you arrived from another part of Canada or from another country.</span> The rules, with each government's own page, are in our <a href="${HUB}">health and dental insurance hub</a>.
    </div>

    <p>Coverage does not start on arrival in most of Canada. Ontario says there is no longer an OHIP waiting period if you qualify. From British Columbia to the Northwest Territories, many people moving from another province still wait, often until the first day of the third month, and the plan they are leaving is supposed to pay during that wait. Nunavut's plan pages read for this article do not print a waiting period.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${ON}">Ontario's apply page</a> says there is no longer a waiting period for OHIP. If you are eligible, coverage is immediate. The presence tests remain: 153 days in any 12-month period, and at least 153 of the first 183 days after you begin living in Ontario. The sentences that you can apply as soon as you arrive, and that you do not have to be present for 153 days before you apply, are in the emergency-authorization section of that page, including the Canada-Ukraine Authorization for Emergency Travel.</li>
            <li>British Columbia's wait is the rest of the month you become a resident, plus two more months. Alberta, Saskatchewan, Manitoba, New Brunswick, Nova Scotia, Newfoundland and Labrador and the Northwest Territories describe a start on the first day of the third month for many people arriving from another province.</li>
            <li>People arriving from outside Canada are often eligible sooner. Alberta, Manitoba, New Brunswick and Nova Scotia say coverage can start from the date residency is established, if you apply on time and the documents qualify. Quebec's usual newcomer wait is a maximum of three months from registration.</li>
            <li>The Canada Health Act says a plan must not impose a wait longer than three months, and the province you left must pay insured services during the new province's wait. Several provincial pages say the same thing in plain language: keep the old card until the new one starts.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#table">What does each province and territory say?</a></li>
            <li><a href="#gap">Who pays during the wait?</a></li>
            <li><a href="#timeline">What does a move from Ontario to B.C. look like?</a></li>
            <li><a href="#outside">How is a newcomer different from a mover?</a></li>
            <li><a href="#bridge">How do you bridge the gap?</a></li>
            <li><a href="#apply">Where do you apply?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="table">What does each province and territory say about the health card wait?</h2>
    <p>Read the row for the place you are joining, then the row for the place you are leaving. The two clocks are not the same document. A "not published" cell means the page linked in that row did not print the rule. It is not a guess that the wait is zero.</p>
    <table>
        <caption>Health coverage start after a move, from each government's page. Review date is in Sources.</caption>
        <thead>
            <tr>
                <th>Place</th>
                <th>Arriving from outside Canada</th>
                <th>Arriving from another province or territory</th>
                <th>Where the page says to apply</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><a href="${ON}">Ontario</a></td>
                <td>No waiting period if you are eligible. Coverage is immediate. The page's "apply as soon as you arrive" sentence is in the emergency-authorization section.</td>
                <td>The same no-waiting-period sentence. The apply page does not print a separate interprovincial wait.</td>
                <td>ServiceOntario, in person, with the registration form. In the emergency-authorization section, each applicant, including a child, needs their own IRCC immigration document. Children under 16 do not need proof of residency or identity under that section.</td>
            </tr>
            <tr>
                <td><a href="${BCWAIT}">British Columbia</a></td>
                <td>Rest of the month you become a resident, plus two more months. The ministry sets the date residence starts, which can be later than the day you land. Arrange private insurance until MSP starts.</td>
                <td>The same wait. Keep the former provincial or territorial plan during it. Each family member's wait runs from that person's arrival.</td>
                <td>Health Insurance BC, as soon as you arrive, not at the end of the wait.</td>
            </tr>
            <tr>
                <td><a href="${ABMOVE}">Alberta</a></td>
                <td>You might be eligible from the date you established residency, if you apply within three months and provide the documents. A later application is dated when it is processed.</td>
                <td>First day of the third month after you establish residency, if you intend to live in Alberta for 12 months or more and you apply within three months. Alberta's example is July 12, with coverage on October 1. Use the previous card during the wait.</td>
                <td>AHCIP within three months of establishing residency. The outside-Canada section says to take an IRCC entry document to a registry office.</td>
            </tr>
            <tr>
                <td><a href="${SK}">Saskatchewan</a></td>
                <td>You may qualify on or before the first day of the third month after you arrive in Canada.</td>
                <td>Coverage may begin on the first day of the third month after you move.</td>
                <td>eHealth Saskatchewan, online, by mail to Regina, or at the Scarth Street desk.</td>
            </tr>
            <tr>
                <td><a href="${MB}">Manitoba</a></td>
                <td>Canadian citizens and permanent residents may apply from the date of arrival. Study-permit holders are not eligible, effective September 1, 2018.</td>
                <td>First day of the third month after arrival, if you intend to live in Manitoba for six months or more. Manitoba's example is an April 29 arrival and a July 1 start. Apply within three months. Military families are waived.</td>
                <td>Manitoba Health registration. The moving page says to apply within three months of arriving from another province.</td>
            </tr>
            <tr>
                <td><a href="${QC}">Quebec</a></td>
                <td>Coverage usually begins after a maximum of three months from registration, if you are in Quebec with the documents. Children under 18 are exempt from that wait. Listed exceptions, including refugees and some social-security agreements, can start at registration.</td>
                <td>Coverage usually begins after a maximum of three months. During that period you remain covered by the home province or territory under interprovincial agreements.</td>
                <td>RAMQ. Missing documents can be sent for 12 months after registration. After that, the eligibility start date is delayed.</td>
            </tr>
            <tr>
                <td><a href="${NB}">New Brunswick</a></td>
                <td>As of June 17, 2010, newcomers and Canadian citizens returning from another country may be entitled from the first day of arrival, if they meet the eligibility requirements and the Director deems that they have established a permanent residence in New Brunswick. Applications are case by case.</td>
                <td>First day of the third month following the month permanent residence is established. New Brunswick's example is a July 20 move and an October 1 start. Contact the former province for the three-month wait. Canadian Armed Forces dependants can have first-day coverage.</td>
                <td>Medicare application, online or on paper, only after you have physically moved.</td>
            </tr>
            <tr>
                <td><a href="${NS}">Nova Scotia</a></td>
                <td>For a Canadian citizen or permanent resident moving permanently from outside Canada, coverage usually starts on the date you become a resident.</td>
                <td>Usually the first day of the third month after you become a resident. Nova Scotia's example is a resident on 27 September and coverage on 1 December. Contact the previous plan until then. Military families do not wait.</td>
                <td>Apply for a Nova Scotia Health Card. The move page names MSI Resident Services as the contact. It does not print a processing time or say when the card is mailed.</td>
            </tr>
            <tr>
                <td><a href="${PEISEN}">Prince Edward Island</a></td>
                <td>The January 2026 seniors' guide does not print a separate start date for someone arriving from outside Canada. <a href="${PEIFORM}">The health-card application guide</a> says you must be legally in Canada, make your home on the Island, and be present at least six months plus a day each year.</td>
                <td>The January 2026 seniors' guide says residents moving from another province have a three-month waiting period. <a href="${PEI}">The hospital-regulations PDF</a>, an office consolidation current to April 23, 2022, is marked revoked on the copy read today, so its first-day-of-the-third-month formula and its day-one rule for landed immigrants are not used here as the current rule.</td>
                <td>PEI Medicare. The application guide says you must be legally in Canada, make your home on the Island, and be present at least six months plus a day each year.</td>
            </tr>
            <tr>
                <td><a href="${NL}">Newfoundland and Labrador</a></td>
                <td><a href="${NLREG}">The beneficiaries regulation the department posts</a> says a person who enters from other than a participating province is entitled from the date of arrival, if they become a resident. The FAQ's worked sentence is the interprovincial one.</td>
                <td>The FAQ says the former plan covers the remainder of the month you arrive, plus two additional months. Contact MCP on arrival or you may have no coverage after that window.</td>
                <td>MCP, with the application and citizenship or immigration documents. <a href="${NLMCP}">The Medical Care Plan page</a> says a complete application with the supporting documents typically has a response time of two weeks.</td>
            </tr>
            <tr>
                <td><a href="${YT}">Yukon</a></td>
                <td>New and returning residents must wait three months for coverage to start. Apply when you arrive. Delays can affect the eligibility date. You do not have to be in the Yukon for three months before you apply. A study or tourist visa cannot be used to apply.</td>
                <td>The apply page says a new resident from another jurisdiction is covered by the former plan during the three-month wait.</td>
                <td>In person in Whitehorse, or a form from a territorial agent in a rural community. You must be physically present.</td>
            </tr>
            <tr>
                <td><a href="${NT}">Northwest Territories</a></td>
                <td>The general-information page's dated example is the move from elsewhere in Canada. A separate newcomer start date is not printed on that page. The host page also says the site is no longer being updated and points readers to GNWT.ca.</td>
                <td>First day of the third month immediately following the month you became a resident. The page's example is July 4 and October 1. The former plan continues during the wait. The page's Ontario example is to show the old card. Military families are waived.</td>
                <td>NWT Health Care Card application. Confirm the current form with the Health Services Administration office, because the page carries an "no longer being updated" notice.</td>
            </tr>
            <tr>
                <td><a href="${NU}">Nunavut</a></td>
                <td>Not published on the about-the-plan page read for this article.</td>
                <td>Not published on that page. Eligibility is printed: Nunavut must be your primary residence, or you hold an employment or student visa of one year or more with a Nunavut address.</td>
                <td>Nunavut Health Insurance Programs Office in Rankin Inlet, using the application form.</td>
            </tr>
        </tbody>
    </table>
    <p class="did-you-know" data-info-gain>Dated from the pages linked here: Ontario prints no OHIP wait; B.C. prints the rest of the arrival month plus two months; <a href="${ABMOVE}">Alberta's</a> own interprovincial example is residency on July 12 and coverage on October 1; <a href="${MB}">Manitoba's</a> is April 29 and July 1; <a href="${NB}">New Brunswick's</a> is July 20 and October 1; <a href="${NS}">Nova Scotia's</a> is 27 September and 1 December. <a href="${NU}">Nunavut's about page</a> does not print a wait. The Ontario-to-B.C. timeline further down is a labelled illustration, not a second official example.</p>

    <h2 id="gap">Who pays for care during an interprovincial waiting period?</h2>
    <p>The province you left, for insured services, during the new province's wait. <a href="${CHA}">Section 11 of the Canada Health Act</a> says a provincial plan must not impose a minimum period of residence, or a waiting period, in excess of three months before residents are eligible. The same section says the plan must pay, during any waiting period imposed by the plan of another province, the cost of insured health services for people who stopped being insured because they became residents of that other province, on the same basis as if they had not left.</p>
    <p>That is the federal criterion. The provincial pages say how to use it. <a href="${BCWAIT}">British Columbia</a> tells someone moving from another part of Canada to keep the former health plan during the wait, and tells someone arriving from outside Canada to arrange private insurance instead. <a href="${ABMOVE}">Alberta</a> says that if you are in the waiting period you can continue using the card from the previous province or territory. <a href="${QC}">Quebec</a> says that during its maximum three-month period for someone arriving from another province or territory, you remain covered by the home plan under interprovincial agreements. <a href="${NB}">New Brunswick</a> recommends contacting the former place of residence so coverage stays continuous during the three-month wait. <a href="${NS}">Nova Scotia</a> says to contact the previous province or territory until the Nova Scotia card starts. <a href="${NL}">Newfoundland and Labrador's FAQ</a> puts a length on the old plan: the remainder of the month of arrival, plus two additional months. <a href="${YT}">Yukon</a> says a new resident from another jurisdiction is covered by the former plan during the three-month wait. <a href="${NT}">The Northwest Territories page</a> says the same, and uses an Ontario card at a doctor's office during the wait as its example.</p>
    <p>The Act's "not exceeding three months" is a ceiling on the new plan, not a promise that every plan uses the full three months. Ontario's apply page is the clearest shorter rule: there is no longer a waiting period. A move into Ontario does not, on that page, leave a gap for the old plan to fill. A move out of Ontario into a province that does impose a wait is the case the Act and the new province's page are both talking about.</p>
    <p>Students are a frequent exception, and they are not "movers" for this purpose. Manitoba and New Brunswick tell full-time students from another province to keep the home plan. The Northwest Territories page read for this article describes students who leave the territory, not students arriving from another province. Quebec says a citizen or permanent resident working in Quebec for 12 months or less stays on the home plan. Do not register in the study province and also keep the home card as if both were in force for the same services.</p>

    <h2 id="timeline">What does a move from Ontario to B.C. look like on the calendar?</h2>
    <p>British Columbia's wait is the rest of the month you become a resident, plus two more months, and the ministry decides that date. The dates below are a labelled illustration so the sentence can be counted. They are not a decision Health Insurance BC has made about anyone.</p>
    <div class="example-box">
        <div class="example-title">Illustration only: one household, Ontario card, residence in B.C. treated as January 15</div>
        <p>The illustration household establishes a home in British Columbia on January 15. If the ministry uses that date as the date they become residents, the wait is the rest of January, plus February, plus March. MSP would start on April 1. They apply when they arrive, which is what the wait-period page tells new residents to do, rather than waiting until April to file. They arrived from Ontario, so the instruction on that page is to keep the former plan during the wait, not to buy a newcomer policy as the primary bridge. A child or spouse who arrives on a later date has a separate wait, counted from that later arrival. Family members who have not arrived yet may stay on the former plan, which is also what the page says.</p>
        <p>This illustration is not a bill, a premium or a promise that January 15 will be accepted as the residency date. Immigration status can push the start of the wait later than the landing date. The page's own example of that delay is someone who arrives as a visitor and only later obtains a status that qualifies for MSP.</p>
    </div>
    <p>The same household, if it had moved the other way, would be reading a different page. <a href="${ON}">Ontario</a> says there is no longer a waiting period. If you are eligible, coverage is immediate. You still have to meet the presence tests: physically in Ontario for 153 days in any 12-month period, and for at least 153 of the first 183 days after you begin living there. Those tests are eligibility, not a waiting period that delays the start date once you qualify. In the emergency-authorization section of the same page, including the Canada-Ukraine Authorization for Emergency Travel, the page says you do not need to be physically present for 153 days before you apply, and that you can apply as soon as you arrive.</p>
    <p>Drugs, routine dental and most vision care are outside both cards. The provincial plan, once it starts, is physician and hospital insurance. What a private health and dental contract is for, and when a dental plan can block the Canadian Dental Care Plan, is the <a href="/blog/private-health-dental-insurance-canada/">private health and dental guide</a>. A trip that is still a trip, rather than a change of residence, is <a href="/blog/travel-medical-insurance-canada/">travel medical insurance</a>. A move that is really a pay and rent decision, with health coverage as one section, is <a href="/blog/geographic-arbitrage-canada/">geographic arbitrage</a>.</p>

    <h2 id="outside">How is someone arriving from outside Canada different from someone moving provinces?</h2>
    <p>Several governments start coverage earlier for people who were not already inside a Canadian plan. <a href="${ABMOVE}">Alberta</a> says someone moving, immigrating or returning from outside Canada might be eligible from the date residency is established, if the application arrives within three months. <a href="${MB}">Manitoba</a> says Canadian citizens and permanent residents may apply from the date of arrival. <a href="${NB}">New Brunswick</a> says that, as of June 17, 2010, newcomers and returning citizens may be entitled from the first day of arrival if the Director deems that permanent residence has been established. <a href="${NS}">Nova Scotia</a> says coverage usually starts on the day you become a resident when the move is from outside Canada. <a href="${PEISEN}">Prince Edward Island's January 2026 seniors' guide</a> prints a three-month waiting period for residents moving from another province, and it does not print a separate start date for someone arriving from outside Canada.</p>
    <p>Quebec is the outlier in the other direction for many newcomers. <a href="${QC}">RAMQ</a> says that when you register, coverage usually begins after a maximum of three months, called the waiting period, even if you are a Canadian citizen, and that the period does not apply to children under 18. The period starts on the registration date if you are in Quebec and you have the required documents. You then have 12 months to send anything missing. RAMQ does not reimburse care received before the eligibility start date, and it lists care that is free during the wait: services for victims of conjugal or sexual violence, care related to pregnancy, childbirth or termination of pregnancy, and care for infectious diseases that affect public health. Exceptions that can start at registration include a social-security agreement country, refugee or protected-person status, a Canadian repatriated by the government, last-resort financial assistance, certain fellowships, and specified agricultural worker programs.</p>
    <p>Saskatchewan's outside-Canada line is softer than a fixed three months. <a href="${SK}">eHealth Saskatchewan</a> says you may qualify on or before the first day of the third month after you arrive. "On or before" is the page's wording. It is not a promise of day-one coverage, and it is not a statement that the wait always runs the full three months.</p>
    <p>British Columbia does not split the length of the wait by origin. <a href="${BCWAIT}">The wait-period page</a> uses one formula for new and returning residents. What changes is the bridge: the former Canadian plan if you moved inside Canada, and private insurance if you arrived from outside Canada. The page says most private insurers do not cover pre-existing conditions, including pregnancy, and that you should keep that insurance until MSP starts. Care before MSP starts is available, and you pay the full cost unless another insurer pays. The page also says waivers of the wait are only for the most serious and exceptional cases, after you have been found eligible, and that the process is not a way around another province's limits.</p>
    <p>Armed forces families are waived in several provinces that otherwise use the three-month clock. Alberta, Manitoba, New Brunswick, Nova Scotia and the Northwest Territories say so on the pages linked above. British Columbia waives the wait for discharged members and for spouses and children of members. Regular serving members themselves are generally outside provincial plans, because the federal government covers them. A spouse who moves is not in that exclusion.</p>

    <h2 id="bridge">How do you cover the weeks before the new card starts?</h2>
    <p>Use the old provincial card if you are moving inside Canada and the new province's page tells you the old plan continues. That is insured physician and hospital care on the old plan's terms, not a travel policy, and not drugs or dental. Carry the old card. Tell the old plan you have moved, because a plan that thinks you have left for good can end coverage before the new one starts. Newfoundland and Labrador's leaving rule, on the same FAQ, is the mirror image: MCP continues for the remainder of the month you arrive in the new province, plus two additional months, if you register there so the new coverage picks up when MCP ends.</p>
    <p>If you are arriving from outside Canada, there is often no old provincial card. The bridge is a private contract sold as visitors to Canada coverage or newcomer coverage. This page does not quote a price. Before you buy, read four things on the certificate. First, whether a change of residence, or an intention to become a resident, is an exclusion. A trip policy often ends when you are no longer travelling. Second, the start and end dates, set so the contract is in force on the day you land and until the provincial start date the page actually gave you, plus a buffer if the card is slow. Third, pre-existing conditions, pregnancy, and any waiting period inside the private contract itself. Fourth, whether the insurer pays the hospital or you pay and claim. <a href="${BCWAIT}">British Columbia</a> says to arrange that insurance before you arrive and to keep it until MSP starts. <a href="${QC}">Quebec</a> says to take out private insurance as soon as you arrive because care before the eligibility date is not reimbursed.</p>
    <p>A credit-card travel certificate is a poor fit for a move. Those certificates are written for trips, with day limits and age cutoffs. The certificate comparison is <a href="/blog/credit-card-travel-insurance-canada/">credit card travel insurance</a>. Do not assume a card that covered a holiday will cover the month you are establishing a home. The broader order of insurance decisions, once you are a resident, is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>. Costs that continue after the health card starts, including drugs in retirement, are <a href="/blog/healthcare-costs-retirement/">healthcare costs in retirement</a>.</p>

    <h2 id="apply">Where do you apply, and what should you not cancel?</h2>
    <p>Apply as soon as you have a home in the new province, not on the morning the wait ends. British Columbia, Yukon and Newfoundland and Labrador all say a late application can leave a hole after the old plan stops. Alberta says that if the application is late, the effective date is determined when you register, which can be later than the first day of the third month. Quebec's 12-month window for missing documents is a document deadline, not permission to postpone registration.</p>
    <p>Bring proof you can be in Canada and proof you live at the new address. Passports, permanent-resident documents, work permits of the length the province requires, and a lease or a local pay stub are the usual set. <a href="${YT}">Yukon</a> lists a utility bill, a Yukon pay stub, an offer letter or a tenancy agreement of at least one year, and it requires you to register in person. Study permits are not interchangeable: <a href="${MB}">Manitoba</a> says study-permit holders have not been eligible since September 1, 2018, while Yukon says a study or tourist visa cannot be used to apply at all. Read the row you are actually moving to.</p>
    <p>Do not cancel the old card on the day the truck leaves. Cancel it, or let it expire under that plan's move-out rule, when the new plan's start date is in writing. If a spouse or child is arriving later, ask the old plan to keep them until they arrive. Alberta, British Columbia, Manitoba and the Northwest Territories each describe that split arrival. The person who arrived first should not assume the whole family switched on one date.</p>
    <p>Employer group health is a third card. It can cover drugs during a provincial wait, and it can also be the reason a dental plan blocks a public dental benefit later. That interaction is the private health and dental guide, not this page. A facility years from now is <a href="/blog/long-term-care-costs/">long-term care costs</a>. Neither replaces the provincial registration.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does OHIP still have a three-month wait?</h3>
    <p>No. <a href="${ON}">The apply page</a> says there is no longer a waiting period for OHIP coverage. If you are eligible, coverage is immediate. The 153-day presence tests still decide whether you are eligible. The statement that you do not have to finish those 153 days before you apply is in the emergency-authorization section of that page.</p>
    <h3>Does the old province really cover me in the new one?</h3>
    <p>For insured services, during the new plan's waiting period, that is what the Canada Health Act requires, and it is what British Columbia, Alberta, Quebec, New Brunswick, Nova Scotia, Newfoundland and Labrador, Yukon and the Northwest Territories tell movers to rely on. Confirm the end date with the plan you are leaving. A travel policy is not a substitute for that phone call.</p>
    <h3>Can a visitors-to-Canada policy cover a move from Alberta to Nova Scotia?</h3>
    <p>That is the wrong product for an interprovincial move. Nova Scotia tells you to stay on the previous plan until the first day of the third month. A visitors policy is aimed at someone who is not already insured by a province. Read any residence exclusion before you rely on one.</p>
    <h3>What if my spouse arrives two months later?</h3>
    <p>Count two waits. <a href="${BCWAIT}">British Columbia</a> says each person's wait runs from that person's arrival, and people who have not arrived may stay on the former plan. <a href="${ABMOVE}">Alberta</a> says that if a spouse and dependants join you before 12 months, coverage for everyone is effective on the first day of the third month after they arrive, or on the first day of the thirteenth month for the person who arrived first, whichever comes first. Ask the old plan before you assume.</p>
    <h3>Why does Nunavut's row say not published?</h3>
    <p>The about-the-plan page states who is eligible and where to apply. It does not state when coverage starts for a new resident or for someone moving from another territory. This article does not fill that blank from an old staff manual or from another territory's rule.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Government of Ontario: Apply for OHIP and get a health card</a>, reviewed December 9, 2026</li>
        <li><a href="${BCWAIT}">Government of British Columbia: MSP coverage wait period</a>, reviewed December 9, 2026</li>
        <li><a href="${BCELIG}">Government of British Columbia: Eligibility for MSP</a>, reviewed December 9, 2026</li>
        <li><a href="${ABMOVE}">Government of Alberta: Apply for health care coverage if you move to Alberta</a>, reviewed December 9, 2026</li>
        <li><a href="${ABELIG}">Government of Alberta: AHCIP eligibility</a>, reviewed December 9, 2026</li>
        <li><a href="${SK}">eHealth Saskatchewan: Apply for a health card</a>, reviewed December 9, 2026</li>
        <li><a href="${MB}">Government of Manitoba: Moving to Manitoba</a>, reviewed December 9, 2026</li>
        <li><a href="${QC}">RAMQ: Know the eligibility conditions for health insurance</a>, reviewed December 9, 2026</li>
        <li><a href="${NB}">Government of New Brunswick: Applying for Medicare coverage</a>, reviewed December 9, 2026</li>
        <li><a href="${NS}">Government of Nova Scotia: Healthcare coverage if you move to Nova Scotia</a>, reviewed December 9, 2026</li>
        <li><a href="${PEI}">Prince Edward Island: Hospital and Diagnostic Services Insurance Act regulations, office consolidation current to April 23, 2022, marked revoked on the PDF read December 9, 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${PEISEN}">Government of Prince Edward Island: Seniors' Guide, January 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${PEIFORM}">Government of Prince Edward Island: Personal health card application and guide</a>, reviewed December 9, 2026</li>
        <li><a href="${NL}">Government of Newfoundland and Labrador: MCP frequently asked questions</a>, reviewed December 9, 2026</li>
        <li><a href="${NLMCP}">Government of Newfoundland and Labrador: Medical Care Plan</a>, reviewed December 9, 2026</li>
        <li><a href="${NLREG}">Government of Newfoundland and Labrador: Medical Care Insurance Beneficiaries and Inquiries Regulations, as posted by the department</a>, reviewed December 9, 2026</li>
        <li><a href="${YT}">Government of Yukon: Apply for a Yukon health care card, updated July 22, 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${NT}">Northwest Territories Health and Social Services: General information for residents</a>, reviewed December 9, 2026. The page states that the site is no longer being updated.</li>
        <li><a href="${NU}">Government of Nunavut: About the Nunavut Health Care Plan</a>, reviewed December 9, 2026</li>
        <li><a href="${CHA}">Justice Laws: Canada Health Act, section 11, portability</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental insurance</a> — drugs and dental the provincial card does not become.</li>
        <li><a href="/blog/travel-medical-insurance-canada/">Travel medical insurance</a> — a trip, not a change of residence.</li>
        <li><a href="/blog/geographic-arbitrage-canada/">Geographic arbitrage</a> — pay and rent first; the health card is one section of a move.</li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a> — the bills that remain after the card starts.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — where the health card sits among the other contracts.</li>
        <li><a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird absence rules</a> — how long you can leave and still keep the card you already have.</li>
        <li><a href="/blog/credit-card-travel-insurance-canada/">Credit card travel insurance</a> — day limits that do not cover a move.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The card is one contract. The gap beside it is the rest of the file.</strong></p>
        <p>The Canadian Insurance Guide walks through what to insure first, then health, travel, home and car, without treating a provincial health card as a complete plan. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/benefits-for-newcomers-canada/">Government benefits for newcomers to Canada: what to apply for in year one</a> &middot; <a href="/blog/snowbird-health-coverage-absence-rules-canada/">How long you can leave Canada and keep provincial health coverage</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/hearing-aid-coverage-canada/">Hearing aid coverage</a></li>
        <li><a href="/blog/ambulance-fees-canada/">Ambulance fees</a></li>
        <li><a href="/blog/physiotherapy-massage-coverage-canada/">Physiotherapy and massage coverage</a></li>
    </ul>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const provincialHealthCoverageWaitingPeriodCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'health-dental',
  slug: 'provincial-health-coverage-waiting-period-canada',
  title: 'Provincial Health Coverage Waiting Periods for Newcomers and Movers',
  excerpt:
    'Which provinces still make new residents wait for a health card, who pays during that wait, and how a move from Ontario to British Columbia is counted.',
  content,
});
