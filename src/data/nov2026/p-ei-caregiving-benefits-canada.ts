import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/government-benefits/employment-insurance/';
const OFFER = 'https://www.canada.ca/en/services/benefits/ei/caregiving.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/ei/caregiving/eligibility.html';
const AMT = 'https://www.canada.ca/en/services/benefits/ei/caregiving/benefits-amounts.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/ei/caregiving/apply.html';
const AFTER = 'https://www.canada.ca/en/services/benefits/ei/caregiving/after-applying.html';
const MED = 'https://www.canada.ca/en/services/benefits/ei/caregiving/individuals-medical-professionals.html';
const TEMP = 'https://www.canada.ca/en/services/benefits/ei/temporary-measures-for-major-economic-conditions.html';
const WWC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/working-while-claim.html';
const TOP = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers-maternity-parental-benefits.html';
const MIE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const SELFEL = 'https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html';
const CLC = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/leaves.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-12.html';

const disclaimer = `General education, not tax, employment or benefits advice. Week limits, the 55% rate, the 2026 weekly maximum, the hours test, the sharing rules and the federal unpaid-leave lengths come from Service Canada, Employment and Social Development Canada, the Canada Revenue Agency, the Canada Labour Code leave page and the Employment Insurance Act, read on December 1, 2026. The $900 earnings and the 18-week plus 8-week split are labelled illustrations. A real claim uses each caregiver's own record of employment. Provincial job-protection weeks are not copied here. Confirm the benefit type with Service Canada before weeks are shared.`;

const content = `<div class="container">

    <div class="hook">
        EI caregiving is three benefits, not one bucket of weeks. <span class="highlight">Compassionate care is 26 weeks, a critically ill child is 35, and a critically ill adult is 15. In 2026 each week stops at $729.</span> The comparison lives in our <a href="${HUB}">employment insurance hub</a>.
    </div>

    <p>Compassionate care pays up to 26 weeks for end-of-life care at any age. A critically ill child under 18 can be covered for up to 35 weeks, and a critically ill adult 18 or older for up to 15. All three pay 55% of earnings, to $729 a week in 2026, and caregivers can share the weeks.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${OFFER}">caregiving overview</a> prints the three caps on one table: 35 weeks, 15 weeks and 26 weeks.</li>
            <li>End-of-life care means a serious medical condition with a significant risk of death within 26 weeks. Critical illness means a significant change in baseline health that puts life at risk. A chronic condition, by itself, does not qualify.</li>
            <li>You do not have to live with the person, and you do not have to be a relative, if you are considered to be like family and that is attested.</li>
            <li>Employees need 600 insured hours and a drop of more than 40% in regular weekly earnings for at least one week. Self-employed caregivers need a 12-month agreement and at least $9,254 of net self-employed earnings in 2025 to be paid in calendar 2026.</li>
            <li>One medical certificate covers every caregiver claiming for the same person. Each caregiver still files their own application.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#three">The three benefits</a></li>
            <li><a href="#who">Who can be cared for</a></li>
            <li><a href="#hours">Hours, earnings and the 40% test</a></li>
            <li><a href="#rate">The 2026 weekly amount</a></li>
            <li><a href="#share">Sharing weeks</a></li>
            <li><a href="#certificate">The medical certificate</a></li>
            <li><a href="#wait">Waiting week and when to apply</a></li>
            <li><a href="#job">Job protection under the Canada Labour Code</a></li>
            <li><a href="#topup">Employer top-ups</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="three">What is the difference between compassionate care and the family caregiver benefits?</h2>
    <p>The difference is the medical test and the week cap, not the weekly rate. <a href="${OFFER}">Service Canada's caregiving overview</a> sets compassionate care at up to 26 weeks for end-of-life care, whether the person is a child or an adult. Family caregiver benefits for children are up to 35 weeks for a critically ill or injured child under 18. Family caregiver benefits for adults are up to 15 weeks for a critically ill or injured person 18 or older. The <a href="${AFTER}">after-you-apply page</a> repeats those three caps and says you have 52 weeks to use the weeks, counted from the date a medical doctor or nurse practitioner certifies the person. Weeks can be taken in one stretch or in separate periods.</p>
    <div class="table-wrapper">
        <table>
            <caption>The three EI caregiving benefits, from Service Canada, with the federal unpaid leave beside them</caption>
            <thead>
                <tr><th>Benefit</th><th>Who is cared for</th><th>EI weeks</th><th>2026 weekly maximum</th><th>Unpaid leave, federally regulated workplaces</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Compassionate care</td>
                    <td>Any age, if a doctor or nurse practitioner certifies a significant risk of death within 26 weeks</td>
                    <td>Up to <a href="${OFFER}">26</a></td>
                    <td><a href="${AMT}">$729</a></td>
                    <td>Up to <a href="${CLC}">28 weeks</a> inside 52 weeks</td>
                </tr>
                <tr>
                    <td>Family caregiver, children</td>
                    <td>Critically ill or injured, under 18</td>
                    <td>Up to <a href="${OFFER}">35</a></td>
                    <td><a href="${AMT}">$729</a></td>
                    <td>Up to <a href="${CLC}">37 weeks</a> inside 52 weeks</td>
                </tr>
                <tr>
                    <td>Family caregiver, adults</td>
                    <td>Critically ill or injured, 18 or older</td>
                    <td>Up to <a href="${OFFER}">15</a></td>
                    <td><a href="${AMT}">$729</a></td>
                    <td>Up to <a href="${CLC}">17 weeks</a> inside 52 weeks</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p><a href="${ACT}">Section 12 of the Employment Insurance Act</a> matches the EI column: 26 weeks for compassionate care, 35 weeks for a critically ill child, and 15 weeks for a critically ill adult. The same section keeps those ceilings when more than one claim is made for the same person, inside a 52-week period. Your own illness, which is a different benefit and a different certificate, is <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>.</p>

    <h2 id="who">Who counts as someone you can care for?</h2>
    <p>A family member, or someone treated as family, whose condition a medical doctor or nurse practitioner has certified. <a href="${OFFER}">The overview</a> says you do not have to live with the person and you do not have to be related. Care means taking part in the care. Support means psychological or emotional support. The person must need at least one caregiver.</p>
    <p>Critically ill or injured, on that page, means the baseline state of health has changed significantly because of illness or injury, life is at risk as a direct or indirect result, and care or support is required. If the person already lives with a chronic condition, caregivers are not eligible unless the health changes significantly because of a new and acute life-threatening event. End-of-life care is narrower: a serious medical condition with a significant risk of death within 26 weeks, which the page also writes as six months.</p>
    <p>Age is measured on the first day of the period the doctor or nurse practitioner writes on the certificate. The <a href="${MED}">page for medical professionals</a> says a child is under 18 on that day and an adult is 18 or older on that day. The same page lists who "family member" includes: a spouse or common-law partner, children, parents, siblings, grandparents, grandchildren, aunts, uncles, nieces, nephews, current or former foster parents, foster children, wards and guardians, and the spouses or common-law partners of many of those people, plus a person considered to be like a close relative whether or not there is a marriage, a common-law partnership, or a legal parent-child relationship. The page is the full list. This sentence is not a substitute for it.</p>
    <p>Someone who is like family, but is not on that relative list, needs an attestation. The <a href="${ELIG}">eligibility page</a> says the person who needs care, or their legal representative, completes the form. For a child, a parent or legal guardian signs. The form goes in with the application. The person being cared for can be outside Canada. The certificate then comes from a medical doctor or nurse practitioner in the country where that person is receiving care, and the medical-professionals page allows a signer whose local authority and qualifications are substantially similar to a Canadian doctor or nurse practitioner.</p>

    <h2 id="hours">How many hours do you need?</h2>
    <p>Employees need 600 insured hours in the 52 weeks before the claim, or since the last claim if that is shorter, and regular weekly earnings from work must have fallen by more than 40% for at least one week because of the time off to provide care. <a href="${ELIG}">The eligibility page</a> states those two conditions and tells you to apply so Service Canada can decide.</p>
    <p>Self-employed caregivers have a different trio of conditions on the same page. The agreement with the Canada Employment Insurance Commission has to have been active for 12 months or more. Net self-employed earnings have to be at least $9,254 in 2025 if you want to be eligible for benefits from January 1, 2026 to December 31, 2026. And the time spent on the business has to drop by more than 40% for at least one week. The <a href="${SELFEL}">self-employed special-benefits eligibility page</a> states the same earnings floor and the same 12-month agreement for special benefits generally, and it says you are in this group if you own the business or control more than 40% of the corporation's voting shares. Signing the agreement in the week the family member becomes ill does not satisfy the 12 months.</p>
    <p>Fishers are a third test, and only one condition is printed: at least $3,760 from self-employment in fishing during the qualifying period. That figure is on the caregiving eligibility page. It is not a dollar amount for employees.</p>

    <h2 id="rate">How much is a caregiving week in 2026?</h2>
    <p>55% of earnings, up to $729 a week for 2026. The <a href="${AMT}">how-much page</a> states that rate and that 2026 maximum, and it links an estimator. It does not reprint the best-weeks steps, and it does not print a family-supplement formula, so neither is invented here. The earnings those weeks are drawn from cannot exceed the 2026 maximum insurable earnings of $68,900 on the <a href="${MIE}">CRA premiums page</a>. That table also shows $70,800 for 2027. The caregiving amount page states a weekly maximum for 2026 only.</p>
    <p>At an illustration of $900 of average insurable weekly earnings, 55% is $495, which sits under the $729 cap. Our multiplication, not a second maximum published by Service Canada: 26 compassionate-care weeks at $495 are $12,870, 35 weeks for a child are $17,325, and 15 weeks for an adult are $7,425. At the published 2026 cap, the same three lengths are 26 times $729, which is $18,954; 35 times $729, which is $25,515; and 15 times $729, which is $10,935. The $900 row is an example chosen because the percentage lands on a round weekly figure. A real week uses your best weeks.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: one caregiver, no earnings during the weeks, our multiplication of the published rate and week caps</caption>
            <thead>
                <tr><th>Average insurable weekly earnings</th><th>One week</th><th>26 weeks, compassionate care</th><th>35 weeks, a child</th><th>15 weeks, an adult</th></tr>
            </thead>
            <tbody>
                <tr><td>$900 (example)</td><td>$495</td><td>$12,870</td><td>$17,325</td><td>$7,425</td></tr>
                <tr><td>2026 maximum</td><td>$729</td><td>$18,954</td><td>$25,515</td><td>$10,935</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain>Illustration, not a household on file: at $900 a week, 26 compassionate-care weeks total $12,870, 35 weeks for a critically ill child total $17,325, and 15 weeks for a critically ill adult total $7,425. Two caregivers who take 18 and 8 of the compassionate-care weeks use the full shared 26 and do not create a 27th week. At the 2026 cap of $729, those three lengths total $18,954, $25,515 and $10,935.</p>

    <h2 id="share">Can two caregivers split the weeks?</h2>
    <p>Yes. Eligible caregivers share the weeks at the same time or one after another, and the combined total cannot pass the cap for that benefit and that person. <a href="${OFFER}">The overview</a> says the weeks can be shared. <a href="${AFTER}">The after-you-apply page</a> says each caregiver submits their own application. The Act subsections cited above are the ceiling when more than one claim, or more than one certificate, exists for the same person.</p>
    <p>Illustration, compassionate care only. Caregiver A takes 18 weeks and caregiver B takes 8 weeks. Added, that is 26, which is the whole shared entitlement, not a bonus on top of it. At the example week of $495, A's 18 weeks are $8,910 and B's 8 weeks are $3,960. Together that is $12,870, the same dollars as one person taking every compassionate-care week at that example rate. If each of them tried to take 16 weeks, the sum would be 32, which is 6 weeks past the 26-week ceiling, and those extra weeks are not payable for that family member inside the 52-week window. The split is a choice about who is away from work. It does not raise the family's combined week count.</p>
    <p>The same arithmetic applies to the other caps. Two people cannot collect 20 and 20 weeks for one critically ill child, because 40 is past 35. They can collect 20 and 15 of the child's weeks. Two people cannot collect 10 and 10 for one critically ill adult, because 20 is past 15. They can collect 10 and 5. Service Canada does not publish a required split.</p>
    <p>One certificate covers every caregiver claiming for the same person, on the <a href="${MED}">medical-professionals page</a>. A second certificate extends the period if care outlasts the first end date. For the family caregiver benefits, the second certificate does not require another change in baseline health. Weeks still cannot pass 35 for a child or 15 for an adult, inside 52 weeks measured from the date on the certificate. If your own health fails, sickness benefits are a separate claim. The after-you-apply page says each benefit has its own conditions. It does not say two benefit types are paid for the same week.</p>

    <h2 id="certificate">What does the medical certificate have to say?</h2>
    <p>A medical doctor or nurse practitioner signs it, and the form depends on the benefit. For a critically ill or injured child or adult, the <a href="${APPLY}">apply page</a> requires the Medical Certificate for Employment Insurance Family Caregiver Benefits. It confirms the critical illness or injury, confirms that one or more caregivers are needed, and gives the specific period care is expected to last. The weeks you can be paid, and the start, follow that certificate. For end-of-life care, the Medical Certificate for Employment Insurance Compassionate Care Benefits confirms a serious medical condition, a significant risk of death within 26 weeks, and the need for at least one caregiver.</p>
    <p>An authorization to release medical information goes in at the same time as the certificate. The doctor or nurse practitioner marks whether the patient can consent. If the patient can, the patient signs. If not, the legal representative signs. A parent or legal guardian signs for a child. The apply page says you can send these documents after you submit the application, except that the authorization and the certificate travel together. The application itself should not wait on them. Anything you type is kept for 72 hours. After that the draft is deleted.</p>
    <p>The apply page says to apply as soon as you stop working, or as soon as earnings are reduced, or you may lose benefits. It does not print a four-week outer limit. The four-week line on sickness applications is a different page, explained in the <a href="/blog/ei-sickness-benefits-canada/">sickness benefits article</a>. Do not borrow it.</p>

    <h2 id="wait">Does someone serve a waiting week?</h2>
    <p>The ordinary rule is one unpaid week, and only one caregiver serves it when people share benefits for the same person. The <a href="${AFTER}">after-you-apply page</a> says so, and it says you name, on the application, which caregiver will serve it. <a href="${TEMP}">The temporary-measures page</a> then waives that week for every new EI claim that starts from March 30, 2025 until October 9, 2027. You may still serve the week when a Supplemental Unemployment Benefit top-up makes serving it worthwhile. A claim opened on the date of this article is inside the waiver. The waiver is not described as permanent.</p>
    <p>If you qualify and the file is complete, the first payment is about 28 days after you apply. A refusal can be reconsidered. The request has to reach Service Canada within 30 days of the date you were notified. While benefits are in pay, a report every two weeks has to show dates and hours worked, earnings before deductions, employers, school or training hours, any training allowance, availability, time outside the country, and other money, including money you will receive later. Earnings affect the week under <a href="${WWC}">working while on claim</a>: you keep 50 cents of the EI payment for each dollar earned, up to 90% of previous weekly earnings, and above that cap the deduction is dollar for dollar. A full week of work pays no EI that week and does not use up a week of the entitlement. Report the week. An unreported dollar can be an overpayment.</p>

    <h2 id="job">Does the job have to be held open?</h2>
    <p>For employees in federally regulated workplaces, the Canada Labour Code provides unpaid leave that is longer than the EI week cap, and the employer must reinstate you. <a href="${CLC}">The federal labour-standards leave page</a> says it applies to employees working in federally regulated industries and workplaces. Compassionate care leave is up to 28 weeks inside a 52-week period. Leave related to critical illness is up to 37 weeks for a child under 18 and up to 17 weeks for an adult, each inside a 52-week period. The Code does not provide pay for either leave. On return, the employer reinstates you in the former position, or a comparable one, in the same location, with the same wages and benefits.</p>
    <p>The leave page does not say the extra weeks, beyond the EI caps of 26, 35 and 15, are paid by Employment Insurance. EI pays its own maximum. The longer leave is time away, unpaid by the Code, which can cover a week EI does not pay. Two or more employees can share the federal leave, and the combined leave still cannot pass 28, 37 or 17 weeks inside the 52-week period. You cannot take critical-illness leave while another employee is on compassionate care leave for the same person, or the reverse. The page says the two leaves can be taken one after the other. Separate episodes need a certificate for each period, and each period is at least one week.</p>
    <p>That protection is not a provincial employment-standards act. Provinces and territories set leave for workplaces they regulate. Those week counts are not printed on the federal page, and they are not stated here. Read the statute that actually covers the employer before you treat 28, 37 or 17 as your number.</p>

    <h2 id="topup">Can an employer top up a caregiving week?</h2>
    <p>Yes, and the plan does not have to be registered, if two conditions are met. <a href="${TOP}">The employer page on supplementing caregiving benefits</a> covers compassionate care and both family caregiver benefits, along with maternity and parental top-ups. The supplement is not deducted from EI when the payment plus the EI week does not exceed the employee's normal weekly earnings, which the page calls 100% of gross salary, and when the payment is not used to reduce banked sick leave, vacation credits or severance. The employee declares the supplement on the application. Money from work actually performed in the period is different: it is declared and may be deducted. The supplement can be paid during the EI waiting period without moving the start of benefits. A plan may add its own rule, such as a return to work for at least six months, as long as the two conditions still hold.</p>
    <p>Illness top-ups are not this rule. A registered Supplemental Unemployment Benefit plan, used when the absence is the employee's own illness, is described on the <a href="/blog/ei-sickness-benefits-canada/">sickness benefits</a> page. Parental top-ups sit on the same employer page as caregiving. The week counts and the lower extended rate are the <a href="/blog/maternity-parental-benefits-standard-vs-extended/">standard versus extended comparison</a>. A year with a caregiving payment in it is still a year of income for other tests. The map of those tests is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>. A private lump sum bought in case of a diagnosis is <a href="/blog/critical-illness-insurance-canada/">critical illness insurance</a>, and it is not these weeks. How regular benefits treat other income, without this three-way split, is the <a href="/blog/employment-insurance-benefits-canada/">employment insurance guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Which caregiving benefit is the longest?</h3>
    <p>The family caregiver benefit for children, at up to 35 weeks. Compassionate care is up to 26 weeks. The family caregiver benefit for adults is up to 15 weeks. Length follows the medical test, not a choice to pick the larger number.</p>
    <h3>Can both parents be paid for the same child in the same week?</h3>
    <p>Yes. Caregivers can be paid at the same time or in sequence. The weeks still add up to one cap. For one child that cap is 35 weeks of the family caregiver benefit, shared, inside 52 weeks from the certification.</p>
    <h3>Do we each need a medical certificate?</h3>
    <p>No. One certificate is enough when more than one caregiver will claim for the same person. Each person still submits an application. An authorization to release medical information is filed with the certificate.</p>
    <h3>What is the weekly maximum in 2026?</h3>
    <p>$729, at 55% of earnings. The CRA's maximum insurable earnings for 2026 are $68,900. The caregiving amount page does not print a 2027 weekly maximum. The CRA table does print 2027 maximum insurable earnings of $70,800.</p>
    <h3>Is the leave paid by the Canada Labour Code?</h3>
    <p>No. For federally regulated employees the Code leave is unpaid: 28 weeks for compassionate care, 37 weeks for a critically ill child, and 17 weeks for a critically ill adult. EI is the payment, up to 26, 35 or 15 weeks. Provincial workplaces follow their own statutes, which this page does not copy.</p>
    <h3>What if the caregiver becomes ill too?</h3>
    <p>You may qualify for sickness benefits if you meet that benefit's conditions. The caregiving pages say to contact Service Canada when your own health changes, and that each benefit has its own conditions. They do not say two benefit types are paid for the same week. The sickness rules, including the medical certificate for your own condition, are a separate claim.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OFFER}">Service Canada: EI caregiving benefits, the three types and week caps</a>, reviewed December 1, 2026</li>
        <li><a href="${ELIG}">Service Canada: EI caregiving benefits, who can qualify</a>, reviewed December 1, 2026</li>
        <li><a href="${AMT}">Service Canada: EI caregiving benefits, how much you could get</a>, reviewed December 1, 2026</li>
        <li><a href="${APPLY}">Service Canada: EI caregiving benefits, how to apply</a>, reviewed December 1, 2026</li>
        <li><a href="${AFTER}">Service Canada: EI caregiving benefits, after you apply</a>, reviewed December 1, 2026</li>
        <li><a href="${MED}">Service Canada: EI caregiving benefits, information for medical professionals</a>, reviewed December 1, 2026</li>
        <li><a href="${TEMP}">Service Canada: temporary EI measures, waiting-period waiver through October 9, 2027</a>, reviewed December 1, 2026</li>
        <li><a href="${WWC}">Employment and Social Development Canada: working while on claim</a>, reviewed December 1, 2026</li>
        <li><a href="${TOP}">Employment and Social Development Canada: supplementing maternity, parental, compassionate care or family caregiver benefits</a>, reviewed December 1, 2026</li>
        <li><a href="${MIE}">Canada Revenue Agency: EI premium rates and maximums</a>, reviewed December 1, 2026</li>
        <li><a href="${SELFEL}">Service Canada: eligibility for self-employed special benefits</a>, reviewed December 1, 2026</li>
        <li><a href="${CLC}">Canada.ca: Canada Labour Code leaves, compassionate care and critical illness</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT}">Justice Laws: Employment Insurance Act, section 12</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — your own illness, the 26-week cap, and which sick-pay plan pays first.</li>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular benefits beside these special benefits.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> — the other shared weeks, at 55% or 33%.</li>
        <li><a href="/blog/critical-illness-insurance-canada/">Critical illness insurance</a> — a lump sum that does not replace these weeks.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — other income tests a caregiving year can move.</li>
        <li><a href="/blog/tax-tips-families/">Family tax tips</a> — the return in a year when earnings dropped.</li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a> — cash for the weeks before the first deposit.</li>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit</a> — a different medical test, for a credit, not for these weeks.</li>
    </ul>

    <div class="cta-section">
        <p><strong>Caregiving benefits are one payment in a year that also changes the return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so none of them is left unclaimed.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/ei-working-while-on-claim-canada/">Working while on EI: how earnings reduce your benefits</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment: what it is and what to do if it is wrong</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ei-biweekly-reports-canada/">EI biweekly reports</a></li>
        <li><a href="/blog/ei-outside-canada-travel/">EI while travelling outside Canada</a></li>
        <li><a href="/blog/combining-ei-benefits-canada/">Combining EI benefits</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const eiCaregivingBenefitsCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'ei-caregiving-benefits-canada',
  title: 'EI Caregiving Benefits: Compassionate Care vs Family Caregiver',
  excerpt:
    'Compassionate care is 26 weeks, a critically ill child is 35, and a critically ill adult is 15. In 2026 each pays 55% of earnings, up to $729 a week, and caregivers can share the weeks.',
  content,
});
