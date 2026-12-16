import { batchFooter, batchPost } from './types';

const D = '2026-12-16';
const HUB = '/category/earning-more/career-employment-rights/';
const CLC = 'https://laws-lois.justice.gc.ca/eng/acts/l-2/section-239.html';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/sick-leave';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/paid-sick-leave';
const AB = 'https://www.alberta.ca/personal-family-responsibility-leave';
const SK = 'https://www.saskatchewan.ca/business/employment-standards/absence-from-work-due-to-illness-or-injury';
const MB = 'https://web2.gov.mb.ca/laws/statutes/ccsm/e110.php';
const QC = 'https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/accidents-and-illnesses/non-work-related-accident-or-illness';
const NS = 'https://novascotia.ca/lae/employmentrights/leaves.asp';
const NB = 'https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/other-leaves.html';
const PEI = 'https://www.princeedwardisland.ca/en/information/workforce-and-advanced-learning/sick-leave';
const NL = 'https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf';
const YT = 'https://yukon.ca/sites/default/files/cs/cs-special-leave-without-pay-fact-sheet.pdf';
const NT = 'https://www.ece.gov.nt.ca/sites/ece/files/resources/2025-09_-employment_standards_fact_sheet.pdf';
const NU = 'https://www.gov.nu.ca/en/employment-training-and-career-development/labour-and-employment-standards-nunavut';

const disclaimer = `General education, not tax, legal or employment advice. Paid days, unpaid days, service periods and medical-note rules are taken from the statute or government page named beside each row, read on December 16, 2026. Where that page does not print a sick-leave day count, this article says not published. It does not fill the gap from another website. A contract or collective agreement can require more than the statute. Employment insurance sickness benefits are a separate federal payment and are not restated here. Confirm which statute covers the workplace before you rely on a day count.`;

const content = `<div class="container">

    <div class="hook">
        Paid sick days are not a national benefit. <span class="highlight">The Canada Labour Code and each province print a different mix of paid days, unpaid days, and rules on a doctor's note.</span> Those minimums sit in the <a href="${HUB}">employment standards and rights hub</a>, beside vacation and the hourly wage floor.
    </div>

    <p>There is no single paid-sick-day count for a job in Canada. A federally regulated employee can earn up to 10 paid medical-leave days in a calendar year under the Canada Labour Code, after 30 days of continuous employment, and that medical leave can last up to 27 weeks. Provinces and territories print their own day counts, waiting periods and rules on a doctor's note. The comparison below uses each government's own page.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federally regulated employees earn paid medical leave: 3 days after 30 days of continuous employment, then one day at the start of each later month, up to 10 days in a calendar year. Unused paid days carry into the next year and reduce what can be earned that year.</li>
            <li>British Columbia's paid-sick-leave page prints 5 paid days a year after 90 days, plus 3 unpaid days. Quebec prints 2 paid days a year after 3 months of uninterrupted service, inside a longer protected absence of up to 26 weeks. Prince Edward Island prints paid days that grow with service, up to 3 paid days after 36 months, on top of unpaid days.</li>
            <li>Ontario, Alberta, Saskatchewan, Manitoba, Nova Scotia, New Brunswick, Newfoundland and Labrador, Yukon and the Northwest Territories do not print a paid sick day on the pages read here. Several of them still protect unpaid days, and several also print a longer unpaid illness leave.</li>
            <li>Employment insurance sickness benefits are a different payment. Eligibility and weeks are on <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>, not in this table. How an employer plan lines up with that payment is on <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which sick-leave law applies</a></li>
            <li><a href="#federal">Federal medical leave, paid and unpaid</a></li>
            <li><a href="#table">Province and territory comparison</a></li>
            <li><a href="#notes">When a doctor's note can be required</a></li>
            <li><a href="#longer">Short days versus a long illness</a></li>
            <li><a href="#ei">What this page does not decide</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which sick-leave rule applies to your job?</h2>
    <p>The statute that regulates the employer. Part III of the Canada Labour Code, including <a href="${CLC}">section 239</a>, is the medical-leave rule for a federally regulated employee. A provincial employer is under that province's employment standards statute, even if the worker lives in another province. The <a href="${FED}">Labour Program leaves page</a> says the Code is a minimum: a collective agreement or arrangement that is better applies instead. The same idea appears on the provincial pages that discuss a contract. A workplace policy that pays more than the statute is allowed. A policy that pays less does not replace the statutory day.</p>
    <p>Federal public servants are a different case from the Code's 10 paid days. Their sick-leave credits are set in collective agreements and terms of employment, not in section 239. This article does not restate those credits. It also does not restate employment insurance. If the question is a weekly benefit after earnings drop, start with <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>. If the question is which plan pays during a short absence from work, start with <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>. The question on this page is the employment-standards day: how many, whether any are paid, how long you must have worked, and whether a note can be demanded.</p>

    <h2 id="federal">How many paid sick days does the Canada Labour Code require?</h2>
    <p>Up to 10 paid days in a calendar year, earned gradually, inside a medical leave that can last up to 27 weeks. <a href="${CLC}">Section 239</a> entitles every employee to a medical leave of up to 27 weeks for personal illness or injury, organ or tissue donation, a medical appointment during working hours, or quarantine. Subject to the regulations, the employee earns paid days as follows: after 30 days of continuous employment, 3 days of medical leave with pay, and then, at the beginning of each month after completing one further month of continuous employment, one more paid day. The employee may earn up to 10 paid days in a calendar year.</p>
    <p>Each paid day is paid at the regular rate of wages for the normal hours of work, and that pay is wages for all purposes. Paid leave may be taken in one or more periods. The employer may require that each period be at least one day. A paid day that is not taken carries forward to January 1 of the next calendar year and decreases, by one, the maximum that can be earned in that next year under the 10-day cap. The <a href="${FED}">Labour Program leaves page</a> says the same accrual in plain language, and it adds that paid medical leave is available on a day the employer schedules you to work or expects you to be available. It is not available on a day the employer does not schedule you and does not expect you to be available. The page also says student interns are not entitled to medical leave with pay. The interpretation materials are not restated here. The statute and the leaves page are the two texts this section uses.</p>
    <p>A certificate is not the price of the first day. Section 239 says the employer may, in writing and no later than 15 days after the employee returns, require a certificate from a health care practitioner if the medical leave lasted at least five consecutive days. The certificate is that the employee was incapable of working for the period of the leave. Notice of a planned leave is written notice of the start and the expected duration, at least four weeks before the start, unless there is a valid reason that notice cannot be given, in which case notice is given as soon as possible. A change in length is also written notice as soon as possible. Pension, health and disability benefits, and seniority, accumulate during the whole medical leave.</p>

    <h2 id="table">How do provincial and territorial sick-leave rules compare?</h2>
    <p>Read the row for the government that regulates the employer. Paid days are only those the page calls paid. A longer unpaid illness leave is listed only where the same reading printed a week count. "Not published" means the page read on December 16, 2026 did not print that item.</p>
    <p class="did-you-know" data-info-gain>The comparison table is this page's own grid of employment-standards sick leave: paid days, unpaid short days, the service period, whether a doctor's note can be required, and any longer illness leave the same official page printed. It is built only from those pages, not from a payroll summary.</p>
    <table>
        <caption>Employment-standards sick leave, from each government's page read on December 16, 2026</caption>
        <thead>
            <tr>
                <th>Jurisdiction</th>
                <th>Paid sick days</th>
                <th>Unpaid short leave</th>
                <th>Service before the leave</th>
                <th>Doctor's note</th>
                <th>Source</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Federal</td>
                <td>Up to 10 days a calendar year, earned as 3 days after 30 days and then one day a month</td>
                <td>Medical leave of up to 27 weeks, which includes the paid days</td>
                <td>30 days of continuous employment before the first paid days. Section 239 does not put that wait on the 27-week leave itself.</td>
                <td>A written demand, no later than 15 days after the return, only if the leave was at least five consecutive days</td>
                <td><a href="${CLC}">Canada Labour Code, section 239</a></td>
            </tr>
            <tr>
                <td>Ontario</td>
                <td>Not printed. The guide's sick leave is unpaid.</td>
                <td>Up to 3 days each calendar year</td>
                <td>At least 2 consecutive weeks</td>
                <td>Since October 28, 2024, an employer cannot require a certificate from a qualified health practitioner for this leave</td>
                <td><a href="${ON}">Ontario sick leave guide</a></td>
            </tr>
            <tr>
                <td>British Columbia</td>
                <td>Up to 5 days a year</td>
                <td>3 days, in addition to the paid days</td>
                <td>At least 90 days for the paid days</td>
                <td>The employer may request reasonably sufficient proof of illness</td>
                <td><a href="${BC}">B.C. paid sick leave</a></td>
            </tr>
            <tr>
                <td>Alberta</td>
                <td>Not printed. Employers are not required to pay wages during the leave unless a contract says so.</td>
                <td>Up to 5 days in a calendar year, for the employee's health or for family responsibilities</td>
                <td>At least 90 days with the same employer</td>
                <td>A medical certificate is not required by the legislation. An employer may set its own documentation policy.</td>
                <td><a href="${AB}">Alberta personal and family responsibility leave</a></td>
            </tr>
            <tr>
                <td>Saskatchewan</td>
                <td>Not provided for in The Saskatchewan Employment Act, as the page states it</td>
                <td>Protected absence of up to 12 days in a calendar year for an illness or injury that is not serious, and up to 27 weeks in a period of 52 weeks for a serious illness or injury</td>
                <td>More than 13 consecutive weeks, unless the absence is to follow a public health emergency order</td>
                <td>No medical note unless the absence is more than five consecutive working days, or the employee has had non-consecutive absences of two or more working days in the preceding 12 months. The request must be in writing.</td>
                <td><a href="${SK}">Saskatchewan illness and injury</a></td>
            </tr>
            <tr>
                <td>Manitoba</td>
                <td>Not printed for this leave. Section 59.3 is unpaid.</td>
                <td>Up to 3 days each year, for the employee's health or for family responsibilities</td>
                <td>At least 30 days</td>
                <td>Reasonable verification may be required. A sick note is forbidden unless the absence is more than one week or the employee has been absent more than 10 scheduled workdays in the calendar year. The employer reimburses a required sick note.</td>
                <td><a href="${MB}">Manitoba Employment Standards Code</a></td>
            </tr>
            <tr>
                <td>Quebec</td>
                <td>The first 2 days in the calendar year, if not already used for the other listed reasons</td>
                <td>The absence can protect the job for up to 26 weeks in any 12-month period. Days beyond the 2 paid days are without pay.</td>
                <td>3 months of uninterrupted service for the paid days</td>
                <td>A medical note is not mandatory. The employer may request an official document if the duration or frequency warrants it.</td>
                <td><a href="${QC}">CNESST, non-work-related accident or illness</a></td>
            </tr>
            <tr>
                <td>Nova Scotia</td>
                <td>Not printed for sick leave. The sick days on this page are unpaid.</td>
                <td>Up to 5 days a year for the employee's own illness or injury, plus up to 3 days a year to care for an ill parent, child or family member or for a similar appointment</td>
                <td>Not printed on the sick-leave paragraphs. Serious illness or injury leave, a separate unpaid leave of up to twenty-seven weeks, requires at least three months.</td>
                <td>No medical note unless the employee has missed more than five consecutive working days, or has already had at least two non-consecutive absences of five or fewer days in the preceding 12-month period</td>
                <td><a href="${NS}">Nova Scotia leaves</a></td>
            </tr>
            <tr>
                <td>New Brunswick</td>
                <td>Not printed. Sick leave on this page is without pay.</td>
                <td>Up to 5 days during a 12-month period</td>
                <td>More than 90 days with the same employer</td>
                <td>If the requested leave is four or more consecutive days, the employer can require a medical certificate</td>
                <td><a href="${NB}">New Brunswick other leaves</a></td>
            </tr>
            <tr>
                <td>Prince Edward Island</td>
                <td>1 paid day after 12 months, 2 paid days after 24 months, and 3 paid days after 36 months, in each 12-month period</td>
                <td>Up to four unpaid days in a 12-month period. Paid days may be used before unpaid days. Unused days do not carry over.</td>
                <td>30 days for the unpaid days. The paid days use the longer service above.</td>
                <td>Only after the employee has missed 5 consecutive days, from a qualified health practitioner who is giving care at that time</td>
                <td><a href="${PEI}">P.E.I. sick leave</a></td>
            </tr>
            <tr>
                <td>Newfoundland and Labrador</td>
                <td>Not printed. The booklet's sick and family-responsibility leave is unpaid.</td>
                <td>Seven days in a year, shared with family-responsibility leave</td>
                <td>A continuous period of 30 days with the same employer</td>
                <td>The Act does not require a note for sick leave, and it does not stop an employer from requiring one. Family-responsibility leave of three consecutive days or more needs a written statement of the nature of the leave.</td>
                <td><a href="${NL}">Your Rights at Work</a></td>
            </tr>
            <tr>
                <td>Yukon</td>
                <td>Not printed. The fact sheet is a leave-without-pay sheet.</td>
                <td>One day of sick leave for every month worked, up to a maximum of 12 days</td>
                <td>The days are earned by months worked. The fact sheet does not print a separate qualifying period.</td>
                <td>The employer may require a certificate from a qualified medical practitioner or a nurse practitioner</td>
                <td><a href="${YT}">Yukon special leave without pay</a></td>
            </tr>
            <tr>
                <td>Northwest Territories</td>
                <td>Not printed. The fact sheet calls sick leave unpaid.</td>
                <td>Up to five days in a 12-month period</td>
                <td>30 days or more with the same employer</td>
                <td>The employer can ask for a medical certificate if the sick leave is more than three days</td>
                <td><a href="${NT}">N.W.T. employment standards fact sheet</a></td>
            </tr>
            <tr>
                <td>Nunavut</td>
                <td>Not published</td>
                <td>Not published. The labour standards page read here sets out pregnancy, parental and compassionate care leave and does not print a sick-leave day count.</td>
                <td>Not published</td>
                <td>Not published</td>
                <td><a href="${NU}">Nunavut labour standards</a></td>
            </tr>
        </tbody>
    </table>
    <p>British Columbia's <a href="${BC}">paid sick leave page</a> was last updated on January 27, 2022, and a second line on the page says January 10, 2022. It still prints 5 paid days and 3 unpaid days, paid at regular wages, not necessarily consecutive, for employees covered by the Employment Standards Act, including part-time, temporary and casual employees, after at least 90 days. Yukon's <a href="${YT}">fact sheet</a> says it was updated in August 2021. It places sick leave under leave without pay and cites subsection 59(2) for one day per month worked, up to 12 days, and subsection 59(3) for the certificate. The Northwest Territories <a href="${NT}">fact sheet</a> is the September 2025 employment standards overview. Prince Edward Island's <a href="${PEI}">sick leave page</a> says it was published on June 30, 2026, and it tells the reader that the Employment Standards Act controls if the page and the Act differ. The Act was not substituted for that page in this row.</p>

    <h2 id="notes">When can an employer require a doctor's note?</h2>
    <p>Only inside the limit the page prints, and the limits are not the same sentence. Ontario's <a href="${ON}">sick-leave guide</a> says that effective October 28, 2024 an employer cannot require a certificate from a qualified health practitioner, defined as a physician, registered nurse or psychologist, as evidence for sick leave under the Employment Standards Act. The guide says the employer may still need medical documentation for a purpose outside that leave, such as accommodation or a return to work. The prohibition is about proving the statutory sick day, not about every medical form a workplace might use.</p>
    <p>The federal rule, in <a href="${CLC}">section 239</a>, is a written request no later than 15 days after the return, and only after a leave of at least five consecutive days. Saskatchewan's <a href="${SK}">page</a> bars a medical note until the absence is more than five consecutive working days, or until non-consecutive absences of two or more working days have occurred in the preceding 12 months, and the request has to be in writing. Nova Scotia's <a href="${NS}">leaves page</a> uses a similar gate under the Medical Certificates for Employee Absence Act: more than five consecutive working days, or at least two non-consecutive absences of five or fewer days in the preceding 12-month period. The page's own example says an employer who already has one absence of six consecutive days cannot then demand a note for a later absence of two days and a later absence of four days, because those later absences are not more than five consecutive days and the employee has not had more than two short absences in the period.</p>
    <p>Manitoba's <a href="${MB}">Employment Standards Code</a> section 51.2 says an employer must not require a sick note for an absence caused by injury or illness unless the absence continues for more than one week, or the employee has been absent because of injury or illness on more than 10 scheduled workdays in that calendar year, counting a part day as a day if the employer chooses. A required note must be reimbursed for the reasonable amount the health professional charges, and the employee provides evidence of that charge within 30 days after obtaining the note. Section 59.3, the three-day unpaid leave, allows reasonable verification and forbids a sick note that Division 8.1 does not allow. New Brunswick's <a href="${NB}">leave page</a> allows a certificate when the requested sick leave is four or more consecutive days. Prince Edward Island allows a note only after 5 consecutive days. The Northwest Territories fact sheet allows a certificate if sick leave is more than three days. Alberta says the legislation does not require a certificate for personal and family responsibility leave. Newfoundland and Labrador says the Act does not require a sick-leave note and does not prevent the employer from asking. Quebec says a note is not mandatory and may be requested if duration or frequency warrants it. Yukon allows a certificate from a medical practitioner or a nurse practitioner. Those are nine different rules. A note that is lawful in one jurisdiction is not evidence that it is lawful in another.</p>

    <h2 id="longer">Does a short sick-day entitlement end job protection?</h2>
    <p>Not where the same page prints a longer unpaid illness leave. The short row is the leave people mean by "sick days." Several statutes add a separate, longer, unpaid leave for a serious or long illness, with its own notice and certificate. Quoting only the short row would understate the protection.</p>
    <p>Federally, the longer leave is the 27-week medical leave in <a href="${CLC}">section 239</a> itself. <a href="${SK}">Saskatchewan</a> protects up to 27 weeks in 52 weeks for a serious illness or injury, or an absence while the employee receives workers' compensation, after more than 13 consecutive weeks of employment. <a href="${QC}">Quebec</a> protects the employment relationship for up to 26 weeks in any 12-month period for a non-work-related illness or injury. The 2 paid days sit inside that absence. They are not deferred to the next calendar year and they are not replaced with an indemnity. <a href="${NS}">Nova Scotia's</a> serious illness or injury leave is an unpaid leave of up to twenty-seven weeks, for an employee employed at least three months who has been diagnosed with a serious illness or injury, and it may not exceed twenty-seven weeks in any fifty-two week period. Periods must be at least one week. <a href="${NB}">New Brunswick's</a> long-term illness and injury leave is unpaid leave of up to 27 weeks during any 52-week period if the employee has worked continuously for more than 90 days and cannot work because of illness or injury. Each period is at least one week, and the employer may require a certificate. <a href="${NL}">Newfoundland and Labrador's booklet</a> prints up to 27 weeks of unpaid leave within 52 weeks for long-term illness, long-term injury or organ donation, after at least 30 days with the same employer, and up to 104 weeks in a 104-week period if the long-term illness or injury results from a criminal offence. A medical or nurse practitioner's certificate is required for that longer leave. Ontario's sick-leave chapter does not print a longer week count, and this article does not import one from another chapter that was not the text used here. British Columbia's paid-sick-leave page does not print a longer week count either.</p>
    <p>Quebec's pay for a paid day is not described as a normal day's wages. The <a href="${QC}">CNESST page</a> says the paid days are calculated the same way as the statutory holiday indemnity, for full-time, part-time and commission workers. The page's worked examples divide wages from the earlier pay weeks by twenty for a regular schedule and by sixty where commission is part of the pay. This article does not copy those example paycheques. The rule the page states is two paid days a year after three months, calculated like holiday pay, and not cashed out if unused. If the employee is absent for only part of a day, the page says the paid day is not divided unless the employer authorizes the split, in which case pay follows the hours missed, and the worker keeps the unused full paid days.</p>

    <h2 id="ei">What does an employment-standards sick day not decide?</h2>
    <p>It does not decide an employment insurance payment. EI sickness benefits have their own hours test, medical certificate and week limit. Those rules are on <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>. An employer short-term disability plan can pay during some of the same weeks, and the order of those payments is on <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>. A statutory unpaid day does not, by itself, start either payment. A statutory paid day is wages from the employer for that day. It is not an EI week.</p>
    <p>It also does not decide the hourly minimum or vacation pay. Those floors are on <a href="/blog/minimum-wage-by-province-canada/">minimum wage by province</a> and <a href="/blog/vacation-pay-canada/">vacation pay</a>. Using a vacation day when you are sick is a workplace agreement, not the sick-leave statute, except where a page mentions it. Saskatchewan's illness page says some employers and employees agree to use vacation when an employee is sick, and that those days should be identified on the pay and attendance records. That sentence is not a right to convert vacation into sick pay. The record of a separation, if the illness ends the job, is a different form, covered on <a href="/blog/record-of-employment-roe-canada/">the record of employment</a>.</p>

    <h2 id="faq">FAQ</h2>
    <h3>Do federally regulated workers get 10 paid sick days on the first day of work?</h3>
    <p>No. <a href="${CLC}">Section 239</a> pays the first 3 days only after 30 days of continuous employment. Further paid days arrive one a month after that, and the calendar-year cap is 10. A day carried forward from last year reduces how many new days can be earned this year. The 27-week medical leave is the longer protection, and most of those weeks are unpaid once the earned paid days are used.</p>
    <h3>Which provinces require paid sick days?</h3>
    <p>On the pages read for this article, British Columbia, Quebec and Prince Edward Island print paid sick days, and the Canada Labour Code prints paid medical-leave days for federally regulated employees. Ontario's guide, Alberta's personal-and-family page, Saskatchewan's illness page, Manitoba's Code, Nova Scotia's leaves page, New Brunswick's leave page, Newfoundland and Labrador's booklet, Yukon's fact sheet and the Northwest Territories fact sheet do not print a paid sick day. Nunavut's labour standards page does not print a sick-leave count at all.</p>
    <h3>Can my employer demand a note for one sick day?</h3>
    <p>In several jurisdictions, no. Ontario forbids a qualified-practitioner certificate for the statutory sick leave. The federal Code, Saskatchewan, Nova Scotia, New Brunswick, Prince Edward Island and Manitoba set a length or a frequency before a note can be required. Alberta says the legislation does not require a certificate for the five-day leave. Newfoundland and Labrador does not require a note and does not forbid the employer from asking. The row in the table is the rule. A company handbook does not widen the employer's right past the statute, and it can be more generous to the employee.</p>
    <h3>Do unused sick days get paid out when the job ends?</h3>
    <p>Not on the pages that address it. Quebec says the two paid days may not be deferred to the next year or replaced with an indemnity. Prince Edward Island says sick days do not carry over. Alberta says unused personal and family responsibility days do not have to be paid out if employment ends. The federal Code carries unused paid medical-leave days to January 1 and shrinks the next year's accrual. It does not, in section 239 as read here, say those days are cashed out at termination.</p>
    <h3>Is a paid sick day the same as EI sickness?</h3>
    <p>No. A paid statutory day is wages for a day you were scheduled to work. EI sickness is a federal benefit with its own tests, described on the EI sickness page. Nova Scotia's serious-illness paragraph points employees who may qualify for EI to Service Canada. That pointer is not the eligibility rule. The eligibility rule stays on the EI page.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CLC}">Justice Laws: Canada Labour Code, section 239, medical leave</a>, reviewed December 16, 2026</li>
        <li><a href="${FED}">Labour Program: leaves for federally regulated employees, including medical leave with pay</a>, reviewed December 16, 2026</li>
        <li><a href="${ON}">Ontario: Your guide to the Employment Standards Act, sick leave</a>, reviewed December 16, 2026</li>
        <li><a href="${BC}">British Columbia: paid sick leave</a>, reviewed December 16, 2026. The page says it was last updated on January 27, 2022.</li>
        <li><a href="${AB}">Alberta: personal and family responsibility leave</a>, reviewed December 16, 2026</li>
        <li><a href="${SK}">Saskatchewan: illness, injury and accommodation in the workplace</a>, reviewed December 16, 2026</li>
        <li><a href="${MB}">Manitoba: Employment Standards Code, C.C.S.M. c. E110, including sections 51.2, 51.3 and 59.3</a>, reviewed December 16, 2026</li>
        <li><a href="${QC}">CNESST: non-work-related accident or illness</a>, reviewed December 16, 2026</li>
        <li><a href="${NS}">Nova Scotia: leaves from work, including sick leave and the medical-certificate limits</a>, reviewed December 16, 2026</li>
        <li><a href="${NB}">New Brunswick: other employment leaves of absence, including sick leave and long-term illness</a>, reviewed December 16, 2026</li>
        <li><a href="${PEI}">Prince Edward Island: sick leave</a>, reviewed December 16, 2026. The page says it was published on June 30, 2026.</li>
        <li><a href="${NL}">Newfoundland and Labrador: Your Rights at Work, Labour Standards Division booklet last updated April 2026</a>, reviewed December 16, 2026</li>
        <li><a href="${YT}">Yukon: Employment Standards Act fact sheet, special leave without pay, updated August 2021</a>, reviewed December 16, 2026</li>
        <li><a href="${NT}">Northwest Territories: employment standards fact sheet, September 2025</a>, reviewed December 16, 2026</li>
        <li><a href="${NU}">Nunavut: labour and employment standards</a>, reviewed December 16, 2026. The page does not print a sick-leave day count.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits, the federal payment that is not a statutory sick day</a></li>
        <li><a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability and EI sickness, and which one pays</a></li>
        <li><a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province, the hourly floor for a day that is worked</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay, which is not a substitute sick day unless the workplace agrees</a></li>
        <li><a href="/blog/record-of-employment-roe-canada/">The record of employment if the absence ends the job</a></li>
        <li><a href="/blog/long-term-disability-benefits-taxable-canada/">Whether long-term disability benefits are taxable</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The statute sets the floor. The offer is where extra sick pay is negotiated.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for pay and for the parts of a package the statute does not require, including paid time the contract can add.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> &middot; <a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability vs EI sickness</a> &middot; <a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province: who gets paid and the 2027 dates</a> &middot; <a href="/blog/temporary-layoff-rules-canada/">Temporary layoffs: how long before a layoff becomes a termination</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const paidSickDaysCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'paid-sick-days-canada',
  title: 'Paid Sick Days in Canada: Federal and Provincial Rules Compared',
  excerpt:
    'Federally regulated employees can earn up to 10 paid medical-leave days a year after 30 days on the job. Provinces differ: some pay a few days, and many protect unpaid days only.',
  content,
});
