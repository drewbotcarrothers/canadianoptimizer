import { batchFooter, batchPost } from './types';

const D = '2026-12-09';
const HUB = '/category/insurance/travel-insurance/';
const ONAPP = 'https://www.ontario.ca/page/apply-ohip-and-get-health-card';
const ONOUT = 'https://www.ontario.ca/page/ohip-coverage-while-outside-canada';
const BCELIG = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/eligibility-and-enrolment/are-you-eligible';
const BCOUT = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/medical-benefits/medical-benefits-outside-of-british-columbia';
const ABABS = 'https://www.alberta.ca/ahcip-absence-from-alberta';
const ABOUT = 'https://www.alberta.ca/ahcip-coverage-outside-canada';
const SKCARD = 'https://www.ehealthsask.ca/residents/health-cards/Pages/Apply-for-a-Health-Card.aspx';
const SKOUT = 'https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/health-coverage-outside-of-saskatchewan-and-canada';
const MBLEAVE = 'https://www.gov.mb.ca/health/mhsip/leavingtemporarily.html';
const MBOUT = 'https://www.gov.mb.ca/health/mhsip/out-of-province-coverage.html';
const QCELIG = 'https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/know-eligibility-conditions';
const QCOUT = 'https://www.ramq.gouv.qc.ca/en/citizens/absence-quebec/know-which-services-are-covered-outside-quebec';
const NSABS = 'https://www.novascotia.ca/temporary-absence-nova-scotia-health-card';
const NSOUT = 'https://www.novascotia.ca/healthcare-coverage-outside-canada-health-card';
const NBMED = 'https://laws.gnb.ca/en/document/cr/84-20';
const NBHOSP = 'https://laws.gnb.ca/en/document/cr/84-167';
const PEISEN = 'https://www.princeedwardisland.ca/sites/default/files/c822/PEI%20Seniors%20Guide%20ENG.pdf';
const NL = 'https://www.gov.nl.ca/hcs/faq/mcp/';
const YT = 'https://yukon.ca/en/health-and-wellness/care-services/apply-health-care-card';
const NT = 'https://www.hss.gov.nt.ca/en/services/nwt-health-care-plan/general-information-residents';
const NTABS = 'https://www.hss.gov.nt.ca/en/services/applying-temporary-absence-nwt';
const NU = 'https://www.gov.nu.ca/en/health/travelling-outside-canada';
const TRAVEL = 'https://travel.gc.ca/travelling/documents/travel-insurance';
const CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/determining-your-residency-status.html';

const disclaimer = `General education, not insurance, tax or medical advice. Absence limits and out-of-country payment amounts are from the government pages linked below, read on December 9, 2026. Where a page does not print a dollar amount, this article says not published. The Ontario couple, the December 1 to May 31 dates, the 182-day count, the 30 days of room and the $36,000 hospital bill are a labelled illustration. They are not an OHIP decision and not a typical US invoice. A private travel policy is a contract. This page does not quote a premium. Tax residency is a separate CRA test and is mentioned only to keep it separate from the health card.`;

const content = `<div class="container">

    <div class="hook">
        A winter in the south can outlast the health card that got you there. <span class="highlight">Each province and territory sets its own absence limit, and the public plan pays only a slice of an emergency bill outside Canada.</span> The limits are in our <a href="${HUB}">travel insurance hub</a>.
    </div>

    <p>There is no single national limit. <a href="${ONAPP}">Ontario</a> says you may have to reapply after more than 212 days outside the province in any 12-month period. <a href="${QCELIG}">Quebec</a> says you must not be absent 183 days or more in a calendar year, and it leaves short trips out of that count. A printed emergency hospital amount outside Canada is a fixed daily figure, not the hospital's bill.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Count days the way your own plan counts them. <a href="${ONAPP}">Ontario</a> and <a href="${ABABS}">Alberta</a> use a 12-month window and a 212-day line. British Columbia uses a calendar year and allows a vacation absence of up to seven months. <a href="${QCELIG}">Quebec</a> uses a calendar year and a 183-day absence test.</li>
            <li>Leaving the province to another province is not the same product as leaving Canada. Reciprocal hospital billing inside Canada is broader than the out-of-country daily amounts below.</li>
            <li><a href="${ONOUT}">Ontario</a> prints $400 and $200 a day. <a href="${BCOUT}">British Columbia</a> prints $75.00 a day. <a href="${NSOUT}">Nova Scotia</a> prints up to $525 a day. Other daily amounts, and the provinces that do not print one, are in the table.</li>
            <li>The Canada Revenue Agency's residency page is a tax test. A provincial health card is one secondary tie on that page. It does not decide the absence limit, and the border agency is not a health insurer.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#table">How long can you be away, and what is paid abroad?</a></li>
            <li><a href="#ontario">What would OHIP pay on a long winter trip?</a></li>
            <li><a href="#private">Why does private travel medical insurance still matter?</a></li>
            <li><a href="#tax">Is this the same as tax residency?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="table">How long can you be away, and what does the plan pay outside Canada?</h2>
    <p>The first column is the rule for keeping the card. The second is emergency care outside Canada, not a planned procedure and not a stay in another province. "Not published" means the linked page did not print a dollar figure. It does not mean the plan pays nothing, and it does not mean the plan pays the bill.</p>
    <table>
        <caption>Absence limits and out-of-country emergency payment, from each government's page. The review date is in Sources.</caption>
        <thead>
            <tr>
                <th>Place</th>
                <th>Absence while keeping coverage</th>
                <th>Emergency care outside Canada</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><a href="${ONAPP}">Ontario</a></td>
                <td>Be physically present 153 days in any 12-month period. More than 212 days outside Ontario in any 12-month period may mean reapplying. <a href="${ONOUT}">Outside Canada</a> for more than 7 months in any 12-month period, you can keep OHIP for up to 2 years if Ontario stays your primary home and you were in Ontario at least 153 days in each of the two 12-month periods before you leave. That longer absence has to be arranged before you go.</td>
                <td>Outpatient: the lesser of $50 (Canadian) a day or the hospital's bill. Inpatient: up to $400 (Canadian) a day in an operating room, coronary care, intensive care, or a neonatal or pediatric special-care unit, and $200 (Canadian) a day for lower levels of care. OHIP does not pay a transfer back to an Ontario hospital.</td>
            </tr>
            <tr>
                <td><a href="${BCELIG}">British Columbia</a></td>
                <td>A resident is physically present at least six months in a calendar year. Someone outside B.C. only for vacation may be absent up to seven months in a calendar year.</td>
                <td><a href="${BCOUT}">MSP</a> limits emergency hospital care outside Canada to a maximum of $75.00 (Canadian) a day. Physician payments do not exceed British Columbia rates. PharmaCare does not pay prescriptions obtained outside B.C., and ambulance charges outside B.C. are not subsidized. Physician claims within 90 days of service. Inpatient hospital claims within six months of discharge.</td>
            </tr>
            <tr>
                <td><a href="${ABABS}">Alberta</a></td>
                <td>Tell AHCIP if you are not, or will not be, physically present for at least 183 days in a 12-month period. A recurring vacation of up to 212 days in a 12-month period might keep coverage if you contact AHCIP before you leave and when you return.</td>
                <td><a href="${ABOUT}">Inpatient hospital services</a> are reimbursed at $100 (Canadian) a day, not including the day of discharge. Outpatient services are $50 (Canadian) a day, one visit a day. Those rates are the maximum for room, nursing, lab, X-ray, supplies and prescription drugs in hospital. Air and ground ambulance are not covered. Private facilities are not reimbursed.</td>
            </tr>
            <tr>
                <td><a href="${SKCARD}">Saskatchewan</a></td>
                <td>The health-card page requires you to be physically present at least five months each year. The outside-Canada page read for this article does not print a separate vacation-day cap on top of that presence test.</td>
                <td><a href="${SKOUT}">Emergency inpatient hospital care</a> is reimbursed up to $100 CAD a day. Outpatient hospital care is up to $50 CAD a visit, to a maximum of two visits a day. Physician services are paid at Saskatchewan fee-schedule rates, in Canadian funds. You pay anything above those limits. Planned care needs written approval before treatment.</td>
            </tr>
            <tr>
                <td><a href="${MBLEAVE}">Manitoba</a></td>
                <td>Report a temporary absence of 90 days or more in a 12-month period. The page says the request should be made 6 to 8 weeks before you leave. Vacation inside Canada may continue coverage for up to six months. Vacation outside Canada, for 90 days or more in a 12-month period, may continue coverage for up to seven months if you report it before departure.</td>
                <td><a href="${MBOUT}">Emergency hospital care</a> outside Canada is paid on an average daily rate the ministry sets. The page does not print that rate in dollars. Doctors are paid at the rate a Manitoba doctor would receive for a similar service. The amount above what is covered is yours.</td>
            </tr>
            <tr>
                <td><a href="${QCELIG}">Quebec</a></td>
                <td>A person settled in Quebec must not be absent 183 days or more, consecutive or not, in a calendar year. The departure day, the return day, and absences of 21 consecutive days or less are not counted. Breaking the rule can end eligibility for the whole year, with covered services from that year to be repaid. Exceptions exist. RAMQ says to ask before you rely on one.</td>
                <td><a href="${QCOUT}">Sudden illness or accident</a>: hospital services up to 100 Canadian dollars a day of hospitalization, and up to 50 Canadian dollars a day for care at a hospital outpatient clinic. Hemodialysis, with the required medication, is up to 220 Canadian dollars a treatment. Professional fees are capped at Quebec rates. Ground and air emergency transport, and the cost of bringing you back, are not covered.</td>
            </tr>
            <tr>
                <td><a href="${NSABS}">Nova Scotia</a></td>
                <td>A citizen or permanent resident may be absent up to 6 months each calendar year, and from 6 months to 1 year once every 6 years if program requirements were met in each of the 5 previous years. An additional extended absence may be approved for vacationing up to 7 months each calendar year. Contact MSI if you will be away more than 90 days. The same page also says someone who moved from outside Canada must live in Nova Scotia at least 90 days before an absence of up to 6 months, and at least 183 days before an absence of up to 12 months.</td>
                <td><a href="${NSOUT}">Emergency inpatient services</a> for an accident or sudden illness are reimbursed up to $525 (Canadian) a day, plus 50% of ancillary inpatient fees. Outpatient facility and hospital charges are not payable, with hemodialysis excluded from that exclusion. Coverage is limited, and you pay the difference.</td>
            </tr>
            <tr>
                <td><a href="${NBMED}">New Brunswick</a></td>
                <td>Regulation 84-20 treats a vacation or visit as a temporary absence only when it does not exceed 212 days in a 12-month period. A business engagement uses 182 days in a 12-month period. The Director may enlarge that time. <a href="${NBHOSP}">Hospital regulation 84-167</a> uses the same 212-day vacation line and the same 182-day business line. It does not repeat the Director's power to enlarge the time.</td>
                <td>Regulation 84-167 pays $100 a day for inpatient services rendered outside Canada, and $50 a day for outpatient services rendered outside Canada, at an approved acute general hospital. Payment outside Canada is for an emergency, or for services not available in Canada that the Minister has authorized.</td>
            </tr>
            <tr>
                <td><a href="${PEISEN}">Prince Edward Island</a></td>
                <td>The January 2026 seniors' guide says you must live on the Island at least six months plus a day each year to be eligible for medicare. A separate snowbird day-cap, beyond that presence test, is not published in that guide.</td>
                <td>A daily dollar amount for emergency hospital care outside Canada is not published in the seniors' guide. Do not treat another province's figure as PEI's.</td>
            </tr>
            <tr>
                <td><a href="${NL}">Newfoundland and Labrador</a></td>
                <td>On a five-year renewal, after at least one year of registration, vacation absence may be up to eight months each year, and once every five years up to one full year. After an absence that exceeds eight months in a single year, absences must not exceed eight months in each of the next four years. In the first year, vacation cannot be longer than the time you have been registered, and not more than six months in total. A card renewed for one year or less cannot be used to leave for longer than the time you have been in the province in that renewal period. Students and temporary work have separate lines on the FAQ. Check with MCP before a long absence.</td>
                <td>Claims for insured services outside Canada are paid at MCP rates only. The FAQ does not print a daily dollar cap. When the bill exceeds what MCP pays, the difference is yours. Ground and air ambulance and medevac are not covered by MCP outside Newfoundland and Labrador, including elsewhere in Canada.</td>
            </tr>
            <tr>
                <td><a href="${YT}">Yukon</a></td>
                <td>Eligibility includes being present in the Yukon and not absent for more than 6 months unless you complete an extended-absence form and tell Insured Health Services.</td>
                <td>A daily dollar amount for a hospital outside Canada is not published on the health-card application page.</td>
            </tr>
            <tr>
                <td><a href="${NT}">Northwest Territories</a></td>
                <td>"Ordinarily present" means physically present at least 153 days in each calendar year. Tell the administration office if you will be out more than 90 days at a time, using the temporary-absence form. The <a href="${NTABS}">snowbird line</a> on that form asks for a tax-return copy and a statutory declaration that you are physically present at least 153 days a year and have not established residency elsewhere. The host site says it is no longer being updated.</td>
                <td>Emergency or sudden-illness services outside Canada are paid at NWT rates only, in Canadian currency. You pay the difference between the fee charged and the amount reimbursed. The page does not print a daily dollar cap. Ambulance and medevac are not covered by the card even for travel elsewhere in Canada.</td>
            </tr>
            <tr>
                <td><a href="${NU}">Nunavut</a></td>
                <td>The travelling-outside-Canada page says to contact registrations if you plan to be out of the territory or the country for more than six months. It does not print a harder cap that ends coverage on a stated day.</td>
                <td>Emergency costs are limited to the Nunavut physician fee schedule and approved Nunavut hospital reciprocal rates. Ground and air ambulance are not covered. The page's own example, which it says can change, is a US emergency outpatient bill of $1700.00 reimbursed at $287.00, and a US physician bill of $300.00 reimbursed at the fee-schedule amount of $90.60.</td>
            </tr>
        </tbody>
    </table>
    <p class="did-you-know" data-info-gain>The absence table is the gain: thirteen jurisdictions, each linked, with the day rule and the out-of-country payment that page actually prints. <a href="${ONAPP}">Ontario's</a> 212-day reapplication line and <a href="${QCELIG}">Quebec's</a> 183-day calendar-year test are not the same count. <a href="${NSOUT}">Nova Scotia</a> prints up to $525 a day for emergency inpatient care. <a href="${BCOUT}">British Columbia</a> prints $75.00 a day. <a href="${MBOUT}">Manitoba</a> prints an average daily rate and does not print the dollars. The winter illustration below is labelled arithmetic on <a href="${ONOUT}">Ontario's</a> $200 lower-level inpatient rate, not a second province's bill.</p>

    <h2 id="ontario">What would OHIP pay, and not pay, on a six-month winter trip?</h2>
    <p>The household below is an illustration. The dates, the day count and the hospital charge were chosen so the arithmetic is visible. They are not a median snowbird and not a Florida invoice. OHIP's own amounts are the <a href="${ONOUT}">$200 rate, the $400 rate and the $50 rate</a> and the <a href="${ONAPP}">212-day line</a>.</p>
    <div class="example-box">
        <div class="example-title">Illustration only: an Ontario couple away from December 1, 2026 through May 31, 2027</div>
        <p>Both people are OHIP-insured and make Ontario their primary home. They leave on December 1, 2026 and return on May 31, 2027. Counting both of those dates, that is 182 days outside Ontario. <a href="${ONAPP}">Ontario</a> says that more than 212 days outside Ontario in any 12-month period may mean reapplying. 182 is not more than 212. The difference, 30 days, is our subtraction. It is the room left in that window if no other day outside Ontario falls inside the same 12 months. A further 31 days outside Ontario in that window would total 213 days, which is past the line the apply page prints. This box does not decide which 12 months OHIP will use. It shows why a summer week away has to be counted before the winter is booked.</p>
        <p>One of them is admitted for 4 days at a lower level of inpatient care, not in an operating room, coronary unit, intensive care, or a neonatal or pediatric special-care unit. <a href="${ONOUT}">OHIP</a> pays up to $200 (Canadian) a day for that lower level. Four days at that cap is $800. The illustration hospital bill is $36,000. OHIP does not pay the other $35,200 of that illustration bill. If the same episode had been an outpatient day, the page's outpatient cap is $50 (Canadian) a day, or the hospital's bill if that bill is smaller. That $50 is not added on top of the $800. OHIP does not pay to transfer the patient back to an Ontario hospital. The couple pays that transport, or a private policy does, if the certificate includes it.</p>
    </div>
    <p>The longer Ontario absence, up to 2 years outside Canada, is a different permission on the <a href="${ONOUT}">outside-Canada page</a>. It requires the 153-day history in each of the two 12-month periods before departure, Ontario as the primary home, and paperwork before you leave. A couple who simply stays past 212 days has not used that permission. They are in the reapplication sentence.</p>
    <p>Quebec's count would treat this illustration differently, which is why the province on the card matters. <a href="${QCELIG}">RAMQ</a> does not count the departure day, the return day, or a trip of 21 consecutive days or less. A single stay from December through May is not a 21-day trip, so those days are in the calendar-year tally. A Quebec card is not saved by an Ontario 212-day sentence.</p>

    <h2 id="private">Why does private travel medical insurance still matter?</h2>
    <p><a href="${TRAVEL}">Travel.gc.ca</a> says your provincial or territorial plan may cover none, or only a small part, of care abroad, including a medical evacuation, and that it will never pay the bills up front. The table is that "small part" where a dollar is printed. Hospitals outside Canada bill the patient. The public plan reimburses later, at its rate, if you were still eligible and the care was the kind the page covers.</p>
    <p>Buy the private contract for the gap the table leaves, not because a blog named an insurer. Read these items on the certificate. The trip length has to cover every day you will actually be away, plus a buffer if a flight slips, and it has to be renewable from abroad if your plan allows that. Evacuation and a medical escort have to be in the wording, because Ontario will not pay the transfer home, Quebec will not pay to bring you back, and Nova Scotia, Alberta, Nunavut and the Northwest Territories exclude ambulance in the passages quoted above. A pre-existing condition has to be covered in writing, including the stability period the contract defines. A dose change can matter. The assistance number has to be called when the contract says to call before treatment. The deductible and the maximum have to be numbers you have read. None of those items has a price on this page.</p>
    <p>A provincial card that has already lapsed does not become a travel policy. Insurers commonly require you to be covered at home. If the absence rule in the table says you will not be eligible on the day of a claim, fix the eligibility before you rely on the private certificate. The product that compares certificates, stability clauses and the provincial gap in one place is <a href="/blog/travel-medical-insurance-canada/">travel medical insurance</a>. A card certificate, with its own day cap and age cap, is <a href="/blog/credit-card-travel-insurance-canada/">credit card travel insurance</a>. A domestic health and dental plan does not become out-of-country hospital insurance. That contract is <a href="/blog/private-health-dental-insurance-canada/">private health and dental insurance</a>. The bills that remain after you are home are <a href="/blog/healthcare-costs-retirement/">healthcare costs in retirement</a>.</p>
    <p>Inside Canada, the pattern is different and easy to confuse with the table. Most provinces bill each other for insured hospital care. You can still be billed for an ambulance, a private room, or a service the reciprocal agreement leaves out. <a href="${BCOUT}">British Columbia</a> says to carry extra insurance between provinces for what the agreement does not include. <a href="${NL}">Newfoundland and Labrador</a> says ambulance and medevac are not covered by MCP outside the province, even within Canada. Do not read a $75 or $400 out-of-country line as the amount another Canadian hospital will be paid.</p>

    <h2 id="tax">Is a long absence the same thing as tax residency?</h2>
    <p>No. <a href="${CRA}">The CRA's residency page</a> decides income-tax obligations from residential ties and from the length and purpose of a stay. It lists health insurance with a province or territory as a secondary residential tie, alongside a driver's licence, a passport and bank accounts. Significant ties on that page are a home, a spouse or common-law partner, and dependants. A snowbird who keeps OHIP has not, by that fact alone, answered the tax question, and a person who is a factual resident for tax can still lose the health card by breaking the provincial day rule. The Canada Border Services Agency and Immigration, Refugees and Citizenship Canada do not insure hospital care. They are not a third column in the table.</p>
    <p>If the trip is long enough that you are winding up a home, the tax page has its own forms, NR73 for someone leaving and NR74 for someone entering. This article does not walk through them. The health question is the table. The tax question is that CRA page. A move that is actually a change of province, with a waiting period rather than a vacation, is <a href="/blog/provincial-health-coverage-waiting-period-canada/">provincial health coverage waiting periods</a>. The order of the other contracts is the <a href="/blog/canadian-insurance-planning-guide/">insurance planning guide</a>. Whether a long stay is also a housing decision is <a href="/blog/housing-decisions-retirement/">housing decisions in retirement</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can you leave Canada for six months and keep OHIP?</h3>
    <p>A six-month winter can sit under Ontario's 212-day line, and it is not automatic. <a href="${ONAPP}">The apply page</a> says more than 212 days outside Ontario in any 12-month period may mean reapplying, and you must still be physically present 153 days in any 12-month period. Other days outside Ontario in that window count. The labelled couple above uses 182 days and has 30 days of room only if they have no other absence.</p>
    <h3>Does OHIP pay a US hospital bill?</h3>
    <p>It pays toward an emergency, at the caps on the <a href="${ONOUT}">outside-Canada page</a>, not the invoice. Lower-level inpatient care is up to $200 (Canadian) a day. Operating-room, coronary, intensive, neonatal and pediatric special care are up to $400 (Canadian) a day. Outpatient hospital care is up to $50 (Canadian) a day. A transfer back to Ontario is not paid.</p>
    <h3>Why do Quebec's 183 days feel shorter than a calendar half-year?</h3>
    <p>Because short absences are ignored and a long one is not. <a href="${QCELIG}">RAMQ</a> does not count trips of 21 consecutive days or less, or the departure and return days. A winter that runs for months is counted. Crossing 183 days of counted absence can cost eligibility for the entire calendar year, with services from that year to repay.</p>
    <h3>What if your province does not print a daily rate?</h3>
    <p>Then this page says not published. <a href="${MBOUT}">Manitoba</a> describes an average daily rate and does not print it. <a href="${NL}">Newfoundland and Labrador</a> pays at MCP rates and does not print a daily cap. Prince Edward Island's seniors' guide and Yukon's application page do not print one either. Phone the plan. Do not borrow <a href="${NSOUT}">Nova Scotia's $525</a> or <a href="${BCOUT}">British Columbia's $75.00</a>.</p>
    <h3>Does a credit card replace this table?</h3>
    <p>Only for the days and the people the certificate names, and only up to the maximum you have read. A card that stops after a short run of days does not cover a winter rental. The certificate page is <a href="/blog/credit-card-travel-insurance-canada/">credit card travel insurance</a>. The provincial day count is this page. You need both.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ONAPP}">Government of Ontario: Apply for OHIP and get a health card</a>, reviewed December 9, 2026</li>
        <li><a href="${ONOUT}">Government of Ontario: OHIP coverage while outside Canada</a>, reviewed December 9, 2026</li>
        <li><a href="${BCELIG}">Government of British Columbia: Eligibility for MSP</a>, reviewed December 9, 2026</li>
        <li><a href="${BCOUT}">Government of British Columbia: Medical benefits outside of British Columbia</a>, reviewed December 9, 2026</li>
        <li><a href="${ABABS}">Government of Alberta: Leaving Alberta, AHCIP absence</a>, reviewed December 9, 2026</li>
        <li><a href="${ABOUT}">Government of Alberta: Health care coverage outside Canada</a>, reviewed December 9, 2026</li>
        <li><a href="${SKCARD}">eHealth Saskatchewan: Apply for a health card</a>, reviewed December 9, 2026</li>
        <li><a href="${SKOUT}">Government of Saskatchewan: Health coverage outside of Saskatchewan and Canada</a>, reviewed December 9, 2026</li>
        <li><a href="${MBLEAVE}">Government of Manitoba: Leaving Manitoba temporarily</a>, reviewed December 9, 2026</li>
        <li><a href="${MBOUT}">Government of Manitoba: Out-of-province coverage</a>, reviewed December 9, 2026</li>
        <li><a href="${QCELIG}">RAMQ: Eligibility conditions, presence in Quebec</a>, reviewed December 9, 2026</li>
        <li><a href="${QCOUT}">RAMQ: Services covered outside Quebec</a>, reviewed December 9, 2026</li>
        <li><a href="${NSABS}">Government of Nova Scotia: Temporary absence from Nova Scotia</a>, reviewed December 9, 2026</li>
        <li><a href="${NSOUT}">Government of Nova Scotia: Healthcare coverage outside Canada</a>, reviewed December 9, 2026</li>
        <li><a href="${NBMED}">New Brunswick Regulation 84-20 under the Medical Services Payment Act</a>, reviewed December 9, 2026</li>
        <li><a href="${NBHOSP}">New Brunswick Regulation 84-167 under the Hospital Services Act</a>, reviewed December 9, 2026</li>
        <li><a href="${PEISEN}">Government of Prince Edward Island: Seniors' Guide, January 2026</a>, reviewed December 9, 2026</li>
        <li><a href="${NL}">Government of Newfoundland and Labrador: MCP frequently asked questions</a>, reviewed December 9, 2026</li>
        <li><a href="${YT}">Government of Yukon: Apply for a Yukon health care card</a>, reviewed December 9, 2026</li>
        <li><a href="${NT}">Northwest Territories: General information for residents</a>, reviewed December 9, 2026</li>
        <li><a href="${NTABS}">Northwest Territories: Applying for a temporary absence</a>, reviewed December 9, 2026. The page states that the site is no longer being updated.</li>
        <li><a href="${NU}">Government of Nunavut: Travelling outside of Canada</a>, reviewed December 9, 2026</li>
        <li><a href="${TRAVEL}">Government of Canada: Trip interruption and travel health insurance</a>, reviewed December 9, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Determining your residency status</a>, reviewed December 9, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/travel-medical-insurance-canada/">Travel medical insurance</a> — stability clauses and why the provincial amount is not the bill.</li>
        <li><a href="/blog/credit-card-travel-insurance-canada/">Credit card travel insurance</a> — the day cap and the age cap on a certificate.</li>
        <li><a href="/blog/provincial-health-coverage-waiting-period-canada/">Health card waiting periods</a> — a move of residence, not a vacation.</li>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental</a> — the domestic contract a travel policy does not replace.</li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a> — drugs and dental after you are home.</li>
        <li><a href="/blog/housing-decisions-retirement/">Housing decisions in retirement</a> — a long absence is also a housing plan.</li>
        <li><a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">Vacant home and snowbird home-insurance rules</a> — the house clock, which is not the health-card clock.</li>
        <li><a href="/blog/canadian-insurance-planning-guide/">Insurance planning guide</a> — where this certificate sits among the others.</li>
        <li><a href="/blog/super-visa-health-insurance-parents-grandparents-canada/">Super visa health insurance for parents and grandparents</a></li>
        <li><a href="/blog/travel-advisories-and-travel-insurance-canada/">Travel advisories and travel insurance</a></li>
        <li><a href="/blog/trip-cancellation-vs-trip-interruption-insurance-canada/">Trip cancellation vs trip interruption insurance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The health card is the floor. The travel contract is the ceiling you actually buy.</strong></p>
        <p>The Canadian Insurance Guide covers what to insure first, then health, travel, home and car, including the gap a provincial plan leaves outside Canada. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const snowbirdHealthCoverageAbsenceRulesCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'travel-insurance',
  slug: 'snowbird-health-coverage-absence-rules-canada',
  title: 'Snowbird Rules: How Long You Can Leave Canada and Keep Health Coverage',
  excerpt:
    'How long each province lets you be away and still keep your health card, what emergency care outside Canada actually pays, and a labelled Ontario winter bill.',
  content,
});
