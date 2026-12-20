import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/sick-leave';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/time-off/leaves-of-absence';
const AB = 'https://www.alberta.ca/personal-family-responsibility-leave';
const SK = 'https://www.saskatchewan.ca/business/employment-standards/absence-from-work-due-to-illness-or-injury';
const MB = 'https://www.gov.mb.ca/labour/standards/doc,family-leave,factsheet.html';
const MBN = 'https://www.gov.mb.ca/labour/standards/doc,sick-notes,factsheet.html';
const QC = 'https://www.cnesst.gouv.qc.ca/en/working-conditions/leave/accidents-and-illnesses/non-work-related-accident-or-illness';
const NB = 'https://www.gnb.ca/en/topic/jobs-workplaces/labour-market-workforce/employment-standards/other-leaves.html';
const NS = 'https://novascotia.ca/lae/employmentrights/leaves.asp';
const PE = 'https://www.princeedwardisland.ca/en/information/workforce-and-advanced-learning/sick-leave';
const NL = 'https://www.gov.nl.ca/gs/files/Your-Rights-At-Work.pdf';
const YT = 'https://yukon.ca/en/employment/employment-standards/find-out-about-special-leave-without-pay';
const YTA = 'https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0072/2002-0072.pdf';
const NT = 'https://gnwt.ca/sites/default/files/documents/Employment%20Standards%20Act_0.pdf';
const NU = 'https://www.gov.nu.ca/sites/default/files/policies-legislations/2025-11/Labour_Standards_Act__2022_.pdf';
const EI = 'https://www.canada.ca/en/services/benefits/ei/ei-sickness.html';

const disclaimer = `General education, not legal, employment or benefits advice. Day counts, pay, qualifying service and medical-note rules are from the Labour Program leaves page, the Ontario sick-leave guide, the British Columbia leaves-of-absence page, the Alberta personal and family responsibility leave page, the Saskatchewan illness page, the Manitoba family-leave and sick-note pages, the CNESST non-work illness page, the New Brunswick other-leaves page, the Nova Scotia leaves page, the Prince Edward Island sick-leave page, the Newfoundland and Labrador rights booklet updated April 2026, the Yukon special-leave page and Employment Standards Act consolidation, the Northwest Territories Employment Standards Act PDF issued October 23, 2026, and the Nunavut Labour Standards Act consolidation dated June 13, 2022. All were read December 19, 2026. Justice Laws pages for the Canada Labour Code returned a Cloudflare challenge from this environment, so the federal counts below are the Labour Program page, not a fresh HTML read of section 239. The illustration daily wage of $180 is not a published wage. EI sickness weeks are not restated here. Confirm the statute that covers the workplace.`;

const content = `<div class="container">

    <div class="hook">
        A sick day is not one national rule. <span class="highlight">Some jobs earn paid medical leave. Most provincial statutes protect unpaid days, and the counts do not match.</span> The comparison sits in the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>Paid sick leave is not the Canadian default. The <a href="${FED}">Labour Program leaves page</a> says a federally regulated employee can earn up to 10 days of medical leave with pay per year. Ontario's guide, read December 19, 2026, gives most employees up to 3 unpaid sick days a calendar year after 2 consecutive weeks. Other provinces print their own counts, and Nunavut's Labour Standards Act consolidation does not print a general sick-day bank.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federal medical leave can reach 27 weeks. Paid days start after 30 days of continuous employment: 3 days, then 1 more at the start of each later month, up to 10 in a year. Unused paid days carry forward and reduce the next year's maximum.</li>
            <li>British Columbia, after 90 days, prints 5 paid days and 3 unpaid days a calendar year. Quebec prints 2 paid days a calendar year after 3 months, inside a longer unpaid absence of up to 26 weeks in 12 months. Prince Edward Island prints 4 unpaid days after 30 days, plus 1, 2 or 3 paid days after 12, 24 or 36 months.</li>
            <li>Northwest Territories section 29 gives unpaid sick leave of at least five days in each 12-month period after 30 days. A medical certificate may be required when the leave exceeds three consecutive days.</li>
            <li>A contract or collective agreement can pay more. Employment Insurance sickness benefits are a separate federal payment, not a provincial sick day.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Which law covers the job?</a></li>
            <li><a href="#federal">Federal medical leave</a></li>
            <li><a href="#table">Thirteen provinces and territories</a></li>
            <li><a href="#notes">Medical notes</a></li>
            <li><a href="#example">A labelled illustration</a></li>
            <li><a href="#ei">Sick leave versus EI sickness</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Which sick-leave law covers the job?</h2>
    <p>The workplace decides the statute. Banks, airlines, railways, telecom, and most federal Crown work sit under the Canada Labour Code. Most other jobs sit under the province or territory where the work is done. A remote worker follows the employment-standards law that covers that employment, not the city named on a mailing address. If the contract is silent, the statute is the floor. If the contract pays more, the better term usually governs, and Ontario's sick-leave guide says a paid sick day under the contract can also use up an ESA sick day.</p>
    <p>Two clocks often run at once. The employment-standards clock protects the job for a stated number of days. The income clock is a workplace sick-pay plan, or Employment Insurance if the absence is long enough. This page is the job-protection clock. The EI weeks are on <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>.</p>

    <h2 id="federal">How does federal medical leave work?</h2>
    <p>Federally, medical leave is unpaid up to 27 weeks, and a slice of it can be paid. The <a href="${FED}">leaves page</a> lists illness or injury, organ or tissue donation, medical appointments, and quarantine. After 30 days of continuous employment the employee earns 3 days of medical leave with pay. After that, 1 further day is earned at the start of each month after completing 1 month of continuous employment, up to 10 days per year. Each paid day is paid at the regular rate for normal hours, and that pay is wages.</p>
    <p>Unused paid days carry over to the new year, up to 10 days, and they count toward the 10 days that can be earned that year. Leave can be taken in more than one period, but the employer may require each period to be at least 1 day. If a paid or unpaid medical leave is 5 days or longer, the employer may require a health-care practitioner's certificate, requested in writing within 15 days of the return. Written notice of the start day and expected length is generally due at least 4 weeks ahead, unless there is a valid reason it cannot be given.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 table of federal medical leave and all 13 provincial and territorial sick-leave rules, including the Northwest Territories Act wording of at least five unpaid days in each 12-month period and a certificate when the leave exceeds three consecutive days.</div>

    <h2 id="table">What does each province and territory protect?</h2>
    <p>The table is the short count. The paragraphs under it are the conditions that change the count. A blank would be worse than a sentence that says the page did not print a number.</p>
    <div class="table-wrapper">
        <table>
            <caption>Job-protected sick or illness leave read December 19, 2026. Paid means the statute requires pay. Unpaid means the job is protected and the statute does not require wages.</caption>
            <thead>
                <tr><th>Place</th><th>Short leave</th><th>Qualifying service</th><th>Pay</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Federal</td><td>Up to 27 weeks; up to 10 paid days a year</td><td>Paid days after 30 days</td><td>Paid days at regular wages</td></tr>
                <tr><td>Ontario</td><td>Up to 3 days a calendar year</td><td>2 consecutive weeks</td><td>Unpaid</td></tr>
                <tr><td>British Columbia</td><td>5 paid days and 3 unpaid days a calendar year</td><td>90 days</td><td>Paid days use average day's pay</td></tr>
                <tr><td>Alberta</td><td>Up to 5 days a calendar year, shared with family responsibility</td><td>90 days</td><td>Unpaid</td></tr>
                <tr><td>Saskatchewan</td><td>Protection for up to 12 days a calendar year for non-serious illness</td><td>More than 13 consecutive weeks</td><td>Paid sick leave is not required</td></tr>
                <tr><td>Manitoba</td><td>Up to 3 unpaid family-leave days a year, including personal illness</td><td>30 days</td><td>Unpaid</td></tr>
                <tr><td>Quebec</td><td>Up to 26 weeks in 12 months; first 2 days a calendar year paid after 3 months</td><td>Paid days after 3 months</td><td>2 paid days, then unpaid</td></tr>
                <tr><td>New Brunswick</td><td>Up to 5 days in a 12-month period</td><td>More than 90 days</td><td>Unpaid</td></tr>
                <tr><td>Nova Scotia</td><td>Up to 5 days a year for own illness or injury</td><td>The leaves page does not add a waiting period for these 5 days</td><td>Unpaid</td></tr>
                <tr><td>Prince Edward Island</td><td>4 unpaid days in a 12-month period, plus paid days by service</td><td>Unpaid after 30 days</td><td>1, 2 or 3 paid days after 12, 24 or 36 months</td></tr>
                <tr><td>Newfoundland and Labrador</td><td>7 unpaid sick or family responsibility days a year</td><td>30 continuous days</td><td>Unpaid</td></tr>
                <tr><td>Yukon</td><td>1 unpaid day for every month worked, maximum 12</td><td>Accrues by month employed</td><td>Unpaid</td></tr>
                <tr><td>Northwest Territories</td><td>At least 5 days in each 12-month period</td><td>30 days</td><td>Unpaid</td></tr>
                <tr><td>Nunavut</td><td>No general sick-day count printed in the consolidation read</td><td>Not stated for a general sick bank</td><td>Not stated</td></tr>
            </tbody>
        </table>
    </div>
    <p>Ontario's <a href="${ON}">sick leave guide</a> says the 3 days are not pro-rated, cannot be carried over, and can be taken in part days. The employer may count a part day as a full day of leave, but must still pay the hours worked. Since October 28, 2024, an employer cannot require a certificate from a qualified health practitioner for ESA sick leave. Evidence that is reasonable in the circumstances can still be requested.</p>
    <p>British Columbia's <a href="${BC}">leaves page</a> says that after 90 days an employee can take up to 5 paid days and 3 unpaid days per calendar year, from January 1 to December 31, with no carry-over. A doctor's note cannot be requested unless the leave lasts longer than 5 consecutive days, or the employee takes more than 2 health-related leaves of 5 consecutive days or less in the same calendar year. A separate serious-illness leave of up to 27 weeks in 52 weeks is unpaid.</p>
    <p>Alberta does not use the words "sick leave" on the page read today. <a href="${AB}">Personal and family responsibility leave</a> is up to 5 unpaid days a calendar year after 90 days, for the employee's health or family responsibilities. Unused days do not carry over. A medical certificate is not required by the legislation, though an employer can set a documentation policy. Longer illness leave is a different Alberta leave and is not folded into those 5 days here.</p>
    <p>Saskatchewan's <a href="${SK}">illness page</a> says paid sick leave is not provided in The Saskatchewan Employment Act. After more than 13 consecutive weeks, the employer may not take discriminatory action for an absence of up to 12 days in a calendar year for illness or injury that is not serious, or up to 27 weeks in 52 weeks for serious illness or injury. A medical note cannot be required unless the absence continues for more than five consecutive working days, or the employee has had non-consecutive absences of two or more working days in the preceding 12 months.</p>
    <p>Manitoba's <a href="${MB}">family leave page</a> gives 3 unpaid days a year after 30 days, for personal illness or family needs, with no carry-over. The <a href="${MBN}">sick-note page</a> says that from October 1, 2026 an employer cannot ask for a sick note when the absence is a week or less, or 10 days or less in the same calendar year. Those restrictions apply to paid and unpaid sick leave the employer provides.</p>
    <p>Quebec's <a href="${QC}">CNESST page</a> protects the employment relationship for up to 26 weeks in any 12-month period for a non-work accident or illness. After 3 months of uninterrupted service, the first 2 days of absence in a calendar year are paid, shared with certain family and caregiver absences. Those 2 days cannot be deferred or cashed out. A medical note is not mandatory, but the employer may request an official document if duration or frequency warrants it.</p>
    <p>New Brunswick's <a href="${NB}">other-leaves page</a> gives employees with more than 90 days up to five unpaid sick days during a 12-month period. A certificate can be required when the leave is four or more consecutive days. A newer long-term illness leave of up to 27 weeks in 52 weeks is also unpaid. Nova Scotia's <a href="${NS}">leaves page</a> gives up to five unpaid days a year for the employee's own illness or injury, plus three unpaid days for family illness or appointments. Prince Edward Island's <a href="${PE}">sick-leave page</a>, published June 30, 2026, gives four unpaid days after 30 days, and paid days of 1, 2 or 3 after 12, 24 or 36 months of continuous service. Sick days do not carry over. A note can be requested after 5 consecutive days.</p>
    <p>Newfoundland and Labrador's <a href="${NL}">rights booklet</a>, updated April 2026, gives seven unpaid sick or family responsibility days a year after 30 continuous days. The Act does not require a sick note, and it does not prevent an employer from requiring one. Yukon's <a href="${YT}">special-leave page</a> and the <a href="${YTA}">Act consolidation</a> give one unpaid day for every month worked, up to 12, and allow a certificate from a qualified medical practitioner or nurse practitioner. The Northwest Territories <a href="${NT}">Employment Standards Act</a> section 29 is quoted in the next section. The Nunavut <a href="${NU}">Labour Standards Act consolidation</a> dated June 13, 2022, as read today, does not set a general private-sector sick-day entitlement. Government of Nunavut employee handbooks describe a public-service sick-leave credit system, which is not the Labour Standards Act.</p>

    <h2 id="notes">When can an employer ask for a medical note?</h2>
    <p>The note rule is not the same as the day count. Ontario bars a practitioner certificate for ESA sick leave. British Columbia limits a doctor's note to longer or repeated leaves. Saskatchewan and Nova Scotia use a five-day threshold, with a second trigger for repeated short absences. Manitoba's October 1, 2026 rule uses one week and 10 days. New Brunswick uses four or more consecutive days. The Northwest Territories uses a leave that exceeds three consecutive days. Federal leave uses 5 days or longer. Prince Edward Island uses 5 consecutive days. Yukon may require a certificate as a condition of the entitlement. Alberta's short leave page says legislation does not require a certificate. Newfoundland and Labrador's booklet says the Act neither requires nor prevents a note.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> A workplace policy that asks for a note on day one does not rewrite a statute that forbids that request. The reverse is also true: a statute that allows a note does not force the employer to ask. Read the page for the jurisdiction before treating a clinic receipt as a legal requirement.
    </div>

    <h2 id="nwt">What does Northwest Territories section 29 actually say?</h2>
    <p>The live consolidation is the Employment Standards Act PDF linked from the GNWT page, issued October 23, 2026. Section 29(1) says that, subject to subsections (2) and (3), an employee is entitled to sick leave, without pay, for a period of at least five days during each 12-month period. That is a floor of at least five days, not a cap of five days.</p>
    <p>Section 29(2) requires the employee to be incapable of working because of an illness or injury, to have been employed for at least 30 days, and to submit a request at the earliest reasonable opportunity advising of the duration or expected duration. Section 29(3) says that if the duration or expected duration exceeds three consecutive days and if requested by the employer, the employee must provide a medical certificate stating that the employee is incapable of working because of an illness or injury. Section 29(4) keeps workers' compensation duties separate. An earlier fact sheet that redirected away from the statute is not the source used here.</p>

    <h2 id="example">What does a labelled week of illness cost?</h2>
    <p>The dollars below are an illustration, not a wage survey and not a benefit quote. Assume a regular day of $180 and a five-day illness after the qualifying period. The unpaid column is wages the statute does not require the employer to pay. A contract can change the paid column.</p>
    <div class="example-box">
        <strong>Example: illustration only, $180 a day, five scheduled days missed</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration wages for five days</span><span>$900</span></div>
            <div class="line"><span>Federal paid medical days if 5 have been earned</span><span>$900</span></div>
            <div class="line"><span>British Columbia, 5 paid days used</span><span>$900</span></div>
            <div class="line"><span>Ontario, 3 unpaid ESA days</span><span>$0 statutory sick pay</span></div>
            <div class="line total"><span>Northwest Territories, unpaid leave of at least five days</span><span>$0 statutory sick pay</span></div>
        </div>
        <p>$900 is 5 times $180. The illustration does not calculate British Columbia average day's pay, which uses a 30-day formula on the interpretation page. It also does not subtract tax.</p>
    </div>

    <h2 id="ei">Is a sick day the same as EI sickness benefits?</h2>
    <p>No. A sick day is job protection, and sometimes wages, under employment standards. EI sickness benefits are a federal income payment with their own hours test, medical certificate, and week count. The <a href="${EI}">EI sickness page</a> is the place for that claim. Short absences that stay inside the provincial bank usually never become an EI claim. A longer absence can use the job-protected leave and, if the EI tests are met, the benefit. This page does not restate the EI week count or the weekly maximum.</p>
    <p>Longer unpaid leaves also exist beside the short bank: federal 27 weeks, British Columbia 27 weeks, Saskatchewan 27 weeks for serious illness, Quebec 26 weeks, New Brunswick 27 weeks, Nova Scotia 27 weeks. Those longer leaves are not extra short sick days. They are a different entitlement with their own service and certificate rules.</p>
    <p>A short absence can sit beside other job-protected leaves. Pregnancy complications can overlap with <a href="/blog/maternity-parental-job-protected-leave-canada/">maternity and parental job-protected leave</a>. A workplace plan that pays during illness is compared with EI on <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>. Vacation pay is a different bank, covered on <a href="/blog/vacation-pay-canada/">vacation pay</a>. Bereavement is a separate protected absence, on <a href="/blog/bereavement-leave-canada/">bereavement leave</a>.</p>

    <h2>What should you do before the absence?</h2>
    <p>Start with the statute that covers the workplace, then count qualifying service, paid days and unpaid protected days before asking for a medical note. The steps below are the order to use.</p>
    <ol>
        <li>Identify the statute: federal, or the province or territory of employment.</li>
        <li>Count qualifying service against that page's waiting period.</li>
        <li>Separate paid days, unpaid protected days, and any longer illness leave.</li>
        <li>Tell the employer as soon as the page requires, and keep the message.</li>
        <li>Ask whether a note is allowed for this length of absence before paying for one.</li>
        <li>If the absence will outlast the short bank, read the longer-leave page and the EI sickness page.</li>
    </ol>
    <ul class="checklist">
        <li>Contract or collective agreement checked for paid sick days.</li>
        <li>Short-leave count and waiting period taken from the official page, not from a memory of another province.</li>
        <li>Northwest Territories wording checked against section 29, not against a redirected fact sheet.</li>
        <li>Pay stub checked after the absence: paid days, unpaid days, and any contract top-up.</li>
    </ul>

    <h2>Frequently asked questions</h2>
    <h3>How many paid sick days do federally regulated employees get?</h3>
    <p>The Labour Program page says up to 10 days of medical leave with pay per year. The first 3 days are earned after 30 days of continuous employment, then 1 further day at the start of each later month, up to that maximum. Unused paid days carry forward and reduce what can be earned in the next year.</p>
    <h3>Does Ontario require paid sick days?</h3>
    <p>No. The Ontario sick-leave guide says most employees can take up to 3 unpaid days each calendar year after 2 consecutive weeks. A contract can add paid days. Since October 28, 2024, the employer cannot require a practitioner certificate for ESA sick leave.</p>
    <h3>How many sick days does British Columbia require?</h3>
    <p>After 90 days, the leaves page says up to 5 paid days and 3 unpaid days per calendar year. Unused days do not carry over. Paid days use the average day's pay formula in the Act.</p>
    <h3>What is the Northwest Territories sick-leave rule?</h3>
    <p>Section 29 of the Employment Standards Act gives unpaid sick leave of at least five days in each 12-month period, after 30 days of employment. A medical certificate may be required when the leave exceeds three consecutive days and the employer requests it.</p>
    <h3>Does Nunavut require sick days under the Labour Standards Act?</h3>
    <p>The official consolidation dated June 13, 2022, read December 19, 2026, does not print a general private-sector sick-day bank. Public-service handbooks are a different set of rules. A contract can still provide sick leave.</p>
    <h3>Can unused sick days be carried into next year?</h3>
    <p>It depends on the statute. Federal unused paid medical days carry forward, up to 10, and reduce the next year's maximum. Ontario, British Columbia, Alberta, Prince Edward Island and Manitoba pages read here say unused short-leave days do not carry over. Check the page for the workplace.</p>
    <h3>When should an employment lawyer or the standards branch be called?</h3>
    <p>Call the employment-standards office for that jurisdiction if wages or job protection were refused. Speak with an employment lawyer if the absence led to dismissal, a human-rights issue, or a contract dispute. This page is not a finding on any file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: federal labour standards leaves, including medical leave</a>, reviewed December 19, 2026</li>
        <li><a href="${ON}">Ontario: sick leave under the Employment Standards Act</a>, reviewed December 19, 2026</li>
        <li><a href="${BC}">British Columbia: leaves of absence, illness or injury leave</a>, reviewed December 19, 2026</li>
        <li><a href="${AB}">Alberta: personal and family responsibility leave</a>, reviewed December 19, 2026</li>
        <li><a href="${SK}">Saskatchewan: illness, injury and accommodation</a>, reviewed December 19, 2026</li>
        <li><a href="${MB}">Manitoba: family leave</a>, reviewed December 19, 2026</li>
        <li><a href="${MBN}">Manitoba: sick notes for employee absences</a>, reviewed December 19, 2026</li>
        <li><a href="${QC}">CNESST: non-work-related accident or illness</a>, reviewed December 19, 2026</li>
        <li><a href="${NB}">New Brunswick: other employment leaves of absence</a>, reviewed December 19, 2026</li>
        <li><a href="${NS}">Nova Scotia: leaves from work</a>, reviewed December 19, 2026</li>
        <li><a href="${PE}">Prince Edward Island: sick leave</a>, reviewed December 19, 2026</li>
        <li><a href="${NL}">Newfoundland and Labrador: Your Rights at Work</a>, reviewed December 19, 2026</li>
        <li><a href="${YT}">Yukon: special leave without pay</a>, reviewed December 19, 2026</li>
        <li><a href="${YTA}">Yukon Employment Standards Act consolidation</a>, reviewed December 19, 2026</li>
        <li><a href="${NT}">Northwest Territories Employment Standards Act</a>, reviewed December 19, 2026</li>
        <li><a href="${NU}">Nunavut Labour Standards Act consolidation</a>, reviewed December 19, 2026</li>
        <li><a href="${EI}">Service Canada: EI sickness benefits</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits: the income payment beside the job protection</a></li>
        <li><a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability versus EI sickness</a></li>
        <li><a href="/blog/bereavement-leave-canada/">Bereavement leave, a different protected absence</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay, which is not a sick-day bank</a></li>
        <li><a href="/blog/maternity-parental-job-protected-leave-canada/">Maternity and parental job-protected leave</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A protected sick day keeps the job. The next conversation is what the job pays.</strong></p>
        <p>The Canadian Raise Guide covers how to price the work and ask for the increase, including paid time the statute does not require.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> &middot; <a href="/blog/short-term-disability-vs-ei-sickness-canada/">Short-term disability vs EI sickness</a> &middot; <a href="/blog/bereavement-leave-canada/">Bereavement leave</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/domestic-or-sexual-violence-leave-canada/">Domestic or sexual violence leave</a> &middot; <a href="/blog/long-term-illness-leave-canada/">Long-term illness leave</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const paidSickDaysCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'paid-sick-days-canada',
  title: 'Paid Sick Days in Canada: Federal and Provincial Leave Rules',
  excerpt:
    'Federally regulated jobs can earn up to 10 paid medical days a year. Ontario protects 3 unpaid days. The Northwest Territories Act gives at least five unpaid days. Each province prints its own count.',
  content,
});
