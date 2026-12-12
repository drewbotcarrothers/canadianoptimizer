import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/taxes/credits-deductions/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts.html';
const FEES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/eligible-tuition-fees.html';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/completing-schedule-11.html';
const XFER = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const P105 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/p105/p105-students-income-tax.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-2-students/income-tax-folio-s1-f2-c2-tuition-tax-credit.html';
const S11 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/5000-s11.html';
const L326 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32600-amounts-transferred-your-spouse-common-law-partner.html';
const L453 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45350-canada-training-credit.html';
const ACT5 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.5.html';
const ACT81 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.81.html';
const PROV = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/provincial-territorial-tax-credits-individuals.html';

const disclaimer = `General education, not tax, legal, or financial advice. Federal tuition rules, the $100 fee test, the $5,000 transfer cap, and the lowest federal rates are taken from the Canada Revenue Agency pages and Income Tax Act sections linked below, read on December 1, 2026. The 2025 tax year is the return filed in 2026. The 2026 tax year is the return filed in 2027. Guide P105 still describes non-refundable credits as 15 percent; the CRA rate tables linked here say 14.5 percent for 2025 and 14 percent for 2026, and this page follows those tables. Priya's three-year story and the short training-credit illustration use labelled example fees and example tax owing. They are not a notice of assessment. A provincial or territorial tuition amount, if that province or territory provides one, is on Form 428 or, in Quebec, on the Quebec return. Confirm the slip and the year's rate before you file, and talk to a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        A tuition slip is not a refund. It is a non-refundable credit, and the useful decision is who uses it this year. <span class="highlight">For the 2025 tax year the credit is worth <a href="${R25}">14.5 percent</a> of the tuition amount you claim, and you may transfer at most <a href="${XFER}">$5,000</a> of the current year's unused federal amount.</span> This page, in our <a href="${HUB}">credits and deductions hub</a>, covers the slip, Schedule 11, the transfer, and the carry-forward.
    </div>

    <p>The federal tuition tax credit is non-refundable. Claim eligible fees from a T2202 or TL11 slip on line 32300 of the return. For the <a href="${R25}">2025 tax year</a> the lowest federal rate is 14.5 percent, and for <a href="${R26}">2026</a> it is 14 percent. Use what you need to zero your own federal tax, transfer up to <a href="${XFER}">$5,000</a> of unused current-year fees, or carry the rest forward.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The federal education and textbook credits ended in 2017. Tuition remains. Unused education and textbook amounts from 2016 and earlier can still sit on line 32300.</li>
            <li>Fees paid to one institution must be more than <a href="${FEES}">$100</a>, except full-time tuition at a university outside Canada in a course that leads to a degree.</li>
            <li>You claim the credit on your own return first, even when a parent paid the bill. Only the current year's unused amount can be transferred, and a carried-forward amount cannot be transferred later.</li>
            <li>File a return and Schedule 11 in every year you want the unused amount kept on the CRA's books. Skip a year in between and the carry-forward is gone.</li>
            <li>The Canada training credit is refundable and it reduces the tuition credit. The two are calculated on the same Schedule 11.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the credit is</a></li>
            <li><a href="#slips">Which slip</a></li>
            <li><a href="#fees">Eligible fees and the minimum</a></li>
            <li><a href="#excluded">What you cannot claim</a></li>
            <li><a href="#rate">What it is worth in 2025 and 2026</a></li>
            <li><a href="#schedule">Schedule 11</a></li>
            <li><a href="#transfer">Transfer</a></li>
            <li><a href="#carry">Carry forward</a></li>
            <li><a href="#ctc">Canada training credit</a></li>
            <li><a href="#example">Three-year example</a></li>
            <li><a href="#province">Provinces</a></li>
            <li><a href="#mistakes">Mistakes</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the federal tuition tax credit?</h2>
    <p>It is a non-refundable credit that reduces federal tax on the return for the year the fees were paid. It does not send you a cheque for the tuition, and it cannot reduce federal tax below zero. The <a href="${LINE}">line 32300 page</a> is the CRA's starting point: you need a T2202, a TL11 slip, or an official receipt from the school, and you report the result of Schedule 11 on line 32300.</p>
    <p>The <a href="${FOLIO}">Income Tax Folio S1-F2-C2</a>, effective May 3, 2021, describes the credit as the lowest federal rate multiplied by eligible fees. That folio's worked sentences still use 15 percent, which was the lowest rate when the chapter was written. The rate tables below are the ones to use for a 2025 or 2026 return. The folio remains the CRA's technical description of which fees qualify, who may receive a transfer, and the rule that an amount carried forward cannot be transferred in a later year.</p>
    <p>The same line 32300 page says the federal education and textbook credits were eliminated in 2017. <a href="${P105}">Guide P105 for 2025</a> adds that this did not erase a balance of unused education and textbook amounts from 2016 and earlier. Those old amounts, if they are still on your notice of assessment, are claimed on the same line as tuition. They are not a new credit.</p>

    <h2 id="slips">Which slip do you need before you claim?</h2>
    <p>One of the four certificates named on the <a href="${LINE}">line 32300 page</a>, or an official tax receipt the school issues for the calendar year. The form follows where you studied:</p>
    <ul>
        <li>Form T2202, Tuition and Enrolment Certificate, for an institution in Canada.</li>
        <li>Form TL11A, for a university outside Canada.</li>
        <li>Form TL11C, for a commuter to the United States.</li>
        <li>Form TL11D, for a deemed resident of Canada who paid fees to an institution outside Canada.</li>
    </ul>
    <p>The CRA says to contact the institution if the slip has not arrived. The amount you claim is the eligible fees the slip or receipt shows for that calendar year, not the invoice for a term that the school has not yet certified. If someone else paid the fees, you still complete Schedule 11. The <a href="${HOW}">Schedule 11 instructions</a> say you file it even when another person paid.</p>

    <h2 id="fees">Which fees qualify, and when is the minimum not met?</h2>
    <p>A course taken in 2025 at an institution in Canada generally qualifies if it was at a post-secondary institution, or if you were 16 or older at the end of the year and the course developed or improved skills in an occupation at an institution certified by the Minister of Employment and Social Development. The <a href="${FEES}">eligible tuition fees page</a> sets that out, and it says the fees you paid to attend each institution must be more than $100. Two schools mean two tests. A slip that falls short and a second slip that also falls short do not get added together to clear the minimum.</p>
    <p>The <a href="${ACT5}">Income Tax Act, subsection 118.5(1.1)</a>, says no amount may be deducted for fees paid to a particular institution unless the total of the fees described in paragraphs 118.5(1)(a) and (d) and paid to that institution in the year exceeds $100. The <a href="${FOLIO}">folio</a> adds the exception: fees paid to a university outside Canada for a full-time course leading to a degree, under paragraph 118.5(1)(b), have no minimum.</p>
    <p>Eligible fees, on the CRA's list, include admission fees, library or laboratory charges, exemption fees, examination fees that are integral to a program (including re-reading charges), application fees only if you later enrol, confirmation fees, charges for a certificate, diploma, or degree, membership or seminar fees that are specifically related to an academic program and its administration, mandatory computer-service fees, and academic fees.</p>
    <p>Examination fees for a licence or a trade can qualify when the exam is required to obtain a professional status recognized by a federal or provincial statute, or to be licensed or certified to practise a trade in Canada. The fee is paid to an educational institution, a professional association, a provincial ministry, or a similar body. Ancillary fees or charges that exceed <a href="${FEES}">$250</a> and are paid for that kind of examination are not eligible unless every person taking the examination has to pay them. Keep the receipt. The CRA's page shows the wording a proper certification uses.</p>

    <h2 id="excluded">What can you not claim as tuition?</h2>
    <p>The <a href="${FEES}">eligible fees page</a> blocks the claim when any of these is true. The fees were paid or reimbursed by your employer, or by an employer of one of your parents, and that amount is not included in your income or your parent's income. The fees were paid by a federal, provincial, or territorial job-training program and the amount is not included in your income. The fees were paid, or eligible to be paid, under a federal program for athletes, and that payment was not included in your income.</p>
    <p>Read that the other way when the reimbursement was a taxable benefit. If the amount is in your income, the credit is not blocked by that rule. A scholarship that is exempt is a different question from an employer reimbursement. The slip is still the record of eligible fees. Do not add residence, meal plans, or student-association fees unless the slip has already included an amount the CRA treats as eligible tuition. If it is not on the certificate, do not invent a line for it.</p>

    <h2 id="rate">What is the credit worth for the 2025 and 2026 tax years?</h2>
    <p>The credit equals the tuition amount you are allowed to claim, multiplied by the lowest federal rate for that tax year. On the CRA's <a href="${R25}">2025 rate table</a>, the first bracket is 14.5 percent on taxable income up to $57,375. The footnote on that page says the federal rate decreased from 15 percent to 14 percent on July 1, 2025, which is why the 2025 rate is 14.5 percent for the year. On the <a href="${R26}">2026 rate table</a>, the first bracket is 14 percent on taxable income up to $58,523.</p>
    <p><a href="${P105}">Guide P105</a> still says non-refundable credits are calculated at 15 percent. That sentence does not match the <a href="${R25}">2025</a> or <a href="${R26}">2026</a> rate tables. This page uses the tables: 14.5 percent on a 2025 return and 14 percent on a 2026 return. A dollar of tuition claimed for 2025 is worth 14.5 cents of federal tax. The same dollar claimed for 2026 is worth 14 cents. The credit is not worth your marginal rate. A deduction, such as an RRSP contribution, is. People who compare the tuition credit with a deduction and expect their marginal rate on the dollar are using the wrong kind of tax cut. The survey of credits people miss is <a href="/blog/missed-tax-credits/">missed tax credits</a>. The line-by-line filing list is the <a href="/blog/tax-deduction-checklist/">deduction and credit checklist</a>.</p>
    <p>Because the credit is non-refundable, a student with little taxable income often cannot use all of it. The unused current-year amount can be transferred, within the cap, or carried forward. The unused amount from an earlier year can only be carried forward. That split is the rest of this page.</p>

    <h2 id="schedule">How do you complete Schedule 11?</h2>
    <p>You file <a href="${S11}">Schedule 11</a> with the return. The <a href="${HOW}">CRA's line-by-line note</a> for the 2025 return tells you to report eligible tuition for 2025 and any unused federal tuition, education, and textbook amounts carried forward, as shown on last year's notice of assessment or reassessment.</p>
    <ul>
        <li>Line 1, which is also line 32000, is the eligible tuition fees from the Canadian certificate.</li>
        <li>Foreign fees go on line 7 of the same schedule.</li>
        <li>Line 9 is the unused amount from previous years, taken from the notice, not from memory.</li>
        <li>Line 17 is the total federal tuition amount. That figure goes on line 32300 of the return.</li>
        <li>The closing lines of the schedule are the transfer and the carry-forward. If you are transferring, complete that whole group. If you are not transferring, the <a href="${HOW}">CRA's note</a> says to complete only the lines it lists for a carry-forward with no transfer.</li>
    </ul>
    <p>File the schedule even when you owe no tax, if you are transferring or if you want the unused amount recorded for a later year. A paper return gets the schedule attached. An electronic return does not get the slip attached. Keep the slip in case the CRA asks. If an old unused amount never made it onto a notice, the CRA points you to <a href="/blog/change-tax-return-refile-t1-adj/">changing the earlier return</a> so the record can be updated. The balance you will actually use next year is the one on the notice, which you can read in <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>

    <h2 id="transfer">How much tuition can you transfer, and to whom?</h2>
    <p>You may transfer a maximum of <a href="${XFER}">$5,000</a> of the current year's federal tuition amount, minus the part you used to reduce your own tax, as calculated on Schedule 11. The <a href="${ACT81}">Income Tax Act, section 118.81</a>, reaches the same cap from the credit side: the transferable credit cannot exceed the year's appropriate percentage multiplied by <a href="${ACT81}">$5,000</a>. The section then subtracts the student's federal tax, computed without this year's tuition credit and without most other credits in that division, except the personal, disability, carry-forward, and CPP, QPIP, and employment-insurance credits the section names. What remains, up to the amount the student designates, is the transfer. In plain words, you cannot transfer tuition you needed yourself, and you cannot transfer more than $5,000 of the current year's amount.</p>
    <p>The people who may receive it, on the CRA's transfer page, are your spouse or common-law partner, that person's parent or grandparent, or your own parent or grandparent. You cannot transfer to a parent or grandparent, or to your spouse's parent or grandparent, if your spouse or common-law partner claims the spouse or common-law partner amount on line 30300 or claims amounts transferred from a spouse on line 32600.</p>
    <p>The CRA's own illustration on the <a href="${XFER}">transfer page</a> is Tanya and her son Philip. Philip studies and works part-time. Tanya may claim the unused part of his current-year federal tuition, up to $5,000 minus whatever Philip needed to bring his own federal tax to zero. Philip claims the transferred figure in field 32700 of his Schedule 11 and designates Tanya on the certificate. Tanya claims it on line 32400 of her return.</p>
    <p>The designation is written on the certificate, not in a letter. Use part 3 of Form TL11A, part 4 of Form TL11C, or the second box on the back of Form T2202, whichever slip you have. If the transfer is to a spouse or common-law partner, that person completes federal Schedule 2. The <a href="${L326}">line 32600 page</a> says a spouse cannot claim a transferred amount when the couple was separated because of a breakdown for <a href="${L326}">90 days</a> or more that included December 31, 2025, and cannot claim a tuition amount that was carried forward from a previous year. Only current-year tuition transfers.</p>
    <p>Transfer only what the other person can use. The CRA repeats that instruction because a dollar transferred and not needed by the parent is not available for the student to carry forward. The parent claims it on their own return. It does not become a family pool you can reassign next April.</p>

    <h2 id="carry">What happens to tuition you carry forward?</h2>
    <p>You carry forward the current year's unused federal tuition that you did not transfer, plus unused tuition, education, and textbook amounts from earlier years that you still cannot use. The <a href="${XFER}">transfer page</a> says you must claim the carry-forward in the first year you have income tax to pay. You calculate it by filing a return and Schedule 11. The page also says that if you carry an amount forward, you will not be able to transfer that amount to anyone in the future. The <a href="${FOLIO}">folio</a> states the same limit: a carried-forward credit is for the student, not for a later gift to a parent.</p>
    <p>There is a filing trap in the same CRA paragraph. You have to file a return every year if you have tuition you are carrying forward and you want to use it later. If you miss a year between the year of the expense and the year you want to claim it, the amount will not be carried forward and it will not be available to claim. A student who takes a year off from filing, because income was zero, can lose the balance. File the nil return.</p>
    <p>The CRA page does not name a last calendar year for a federal tuition carry-forward. It does require you to use the balance in the first year you owe tax. Do not treat that as permission to skip a year of filing, and do not treat a parent's unused room as a reason to leave the balance unclaimed once you yourself have tax to pay.</p>

    <h2 id="ctc">How does the Canada training credit change the tuition credit?</h2>
    <p>The <a href="${L453}">Canada training credit</a> is a refundable credit claimed on line 45350. It is calculated on the same Schedule 11. The amount for the year is the lesser of your training-credit limit and 50 percent of the fees on line 32000. The full rules, the income test, and a worked net-cost table are in our guide to the <a href="/blog/canada-training-credit-canada/">Canada training credit</a>.</p>
    <p>Claiming it reduces the tuition credit. <a href="${ACT5}">Subsection 118.5(1.2)</a> subtracts the year's appropriate percentage multiplied by the training credit you claimed. The tuition credit left is the lowest rate multiplied by eligible fees, minus that same rate multiplied by the training credit. You do not get a full tuition credit and a full training credit on the same fees.</p>
    <p class="example-calculation">Illustration, not a real file. Eligible fees are $2,000 at one Canadian institution, the training credit claimed is $1,000, and the year is 2026 so the lowest federal rate used here is 14 percent. The tuition credit before the reduction would be $280. The reduction is $140. The tuition credit left is $140. The $1,000 training credit is refundable on its own. Together they are $1,140 of federal tax value, and $140 of that helps only if there is federal tax to absorb a non-refundable credit.</p>

    <h2 id="example">What does use, transfer, and carry-forward look like over three years?</h2>
    <p>The dollars below are an illustration. Priya is not a real student. Her fees and her tax owing are chosen so the arithmetic is visible. The rates are the published lowest federal rates: <a href="${R25}">14.5 percent for the 2025 tax year</a> and <a href="${R26}">14 percent for the 2026 tax year</a>. No provincial credit is included. She studies at one Canadian institution, and each year's fees clear the per-institution minimum. She has no Canada training credit in this story.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: Priya's federal tuition amount over three years (example fees and example tax, using the published 2025 and 2026 lowest rates; 2027 is shown only as an amount, not as a credit)</caption>
            <thead>
                <tr><th>Tax year</th><th>What she does</th><th>Federal result in this example</th></tr>
            </thead>
            <tbody>
                <tr class="example-calculation"><td>2025</td><td>Fees $8,000. Federal tax before this credit is $0. She transfers $5,000 to a parent and carries forward $3,000.</td><td>Parent's federal credit is $725. Priya's carry-forward amount is $3,000.</td></tr>
                <tr class="example-calculation"><td>2026</td><td>New fees $1,000. Carry-forward $3,000. Federal tax before this credit is $560. She uses the whole amount.</td><td>The 2026 credit on $4,000 is $560. Nothing is left to transfer or carry.</td></tr>
                <tr class="example-calculation"><td>2027</td><td>New fees $4,500. No tax of her own, and the parent cannot use a transfer. She carries the current-year amount forward.</td><td>Carry-forward amount is $4,500. This page does not multiply that amount by a 2027 rate.</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know example-calculation" data-info-gain><strong>What this page adds:</strong> Priya's labelled example follows one student for three years. In 2025 she transfers the $5,000 cap and carries forward $3,000, which is worth $725 of federal tax to the parent at 14.5 percent. In 2026 the carried amount plus $1,000 of new fees is worth $560 at 14 percent and she uses all of it. In 2027 she carries forward $4,500 because a carried amount cannot be transferred and, in this example, nobody can use a current-year transfer.</p>
    <p class="example-calculation">The 2025 line of the illustration is the transfer. With no federal tax of her own, Priya uses none of the $8,000. The cap is $5,000, so that is the most she can designate. The parent, who can use it in this example, gets a federal credit of $5,000 times 14.5 percent, which is $725. The remaining $3,000 is a carry-forward of the fee amount, not a second transfer waiting for next year.</p>
    <p class="example-calculation">The 2026 line is using the credit herself. She has $3,000 brought forward and $1,000 of new fees, so $4,000 is available. At 14 percent that amount is a credit of $560, which matches the example's federal tax before the credit. Whether the schedule applies the old amount first or the new fees first, the total is exactly used up. She has no unused current-year fees left to transfer, and the old $3,000 could not have been transferred anyway. The credit she claims is worth 14 percent, the 2026 rate, not 14.5 percent, because line 32300 is an amount and the rate of the year you claim it is the rate on that year's return.</p>
    <p class="example-calculation">The 2027 line is a pure carry-forward. The fees are an example of $4,500. She has no federal tax, and the parent cannot absorb a transfer. She designates nothing. The amount she wants available later is $4,500, and she gets it only if she files a 2027 return and Schedule 11. A 2027 lowest rate is not applied on this page.</p>
    <p>Change any one of the example's assumptions and the split changes. If Priya had federal tax in 2025, she would have to use the credit herself before anything could be transferred. If the parent could use only part of the <a href="${XFER}">$5,000</a> cap, she should transfer only that part and carry forward the difference. If she skips the 2026 return, the CRA's rule is that the carry-forward does not survive the missed year.</p>

    <h2 id="province">Does your province still have its own tuition credit?</h2>
    <p>The federal credit is the same schedule in every province. A provincial or territorial tuition amount is a separate claim on Form 428, and Quebec's provincial credits are claimed on the Quebec return. The <a href="${PROV}">CRA's provincial tax page</a> says the CRA administers provincial and territorial income tax except for Quebec, and that if you reduce a federal non-refundable claim you also reduce the corresponding provincial claim in the same way.</p>
    <p>The <a href="${XFER}">federal transfer page</a> says a spouse or common-law partner who receives a transfer and who lived somewhere other than Quebec, Alberta, Ontario, or Saskatchewan on December 31 may also need a provincial or territorial Schedule (S2). It does not, on that page, state a provincial rate or say that any province has repealed its tuition credit. This page does not fill that gap with a rate the province's own site did not print in the sources below. Read your Form 428, or the Quebec return, for the year you are filing. Family claims that interact with a spouse's return are discussed in <a href="/blog/tax-tips-families/">tax tips for families</a>. Employee deductions that are not tuition sit in <a href="/blog/tax-deductions-employees/">tax deductions for employees</a>.</p>

    <h2 id="mistakes">Which mistakes cost the credit?</h2>
    <p>The expensive ones are mechanical. They show up as a missing balance on a later notice, not as a dramatic reassessment story.</p>
    <ul>
        <li>Transferring the full current-year amount when the student actually owed federal tax. The student must use the credit first. The transfer is only the unused remainder, and it stops at <a href="${XFER}">$5,000</a>.</li>
        <li>Transferring more than the parent or spouse can use. The unused gift does not come back as a carry-forward.</li>
        <li>Trying to transfer last year's balance. Only the current year transfers. A carry-forward stays with the student.</li>
        <li>Skipping a return in a year with no income. The CRA says a missed intervening year drops the carry-forward.</li>
        <li>Claiming fees an employer or a training program paid, when that payment was not included in income.</li>
        <li>Adding two schools together to pass the more-than-<a href="${FEES}">$100</a> test. Each institution stands on its own.</li>
        <li>Assuming the credit is worth your marginal rate, or assuming it is still <a href="${R25}">15 percent</a> on a 2025 or 2026 return because an older guide says so.</li>
        <li>Forgetting that a training-credit claim shrinks the tuition credit by the lowest rate times the training credit.</li>
    </ul>

    <h2 id="faq">Questions people ask while the slip is on the desk</h2>
    <h3>Can a parent claim the tuition if the parent paid it?</h3>
    <p>Only by transfer, and only up to the unused current-year amount, capped at <a href="${XFER}">$5,000</a> of federal tuition. The student still files Schedule 11 and designates the person on the slip. Paying the invoice does not move the credit by itself.</p>
    <h3>Do fees of exactly $100 qualify?</h3>
    <p>No. The <a href="${FEES}">CRA</a> and the <a href="${ACT5}">Act</a> both require fees to one institution to be more than $100, except the full-time foreign-university degree case the <a href="${FOLIO}">folio</a> describes, which has no minimum.</p>
    <h3>Is the federal credit 15 percent?</h3>
    <p>Not on the rate tables for these years. The <a href="${R25}">2025 table</a> is 14.5 percent because the rate fell from 15 percent to 14 percent on July 1, 2025. The <a href="${R26}">2026 table</a> is 14 percent. Guide P105 still prints 15 percent. Use the table for the year on the return.</p>
    <h3>Can unused tuition from 2024 be given to a parent in 2026?</h3>
    <p>No. A carried-forward amount cannot be transferred. The parent can receive only unused tuition from the current year, and only if the student designates it and the other spouse-or-partner claims described above are not in the way.</p>
    <h3>What if the slip never shows an amount that was paid?</h3>
    <p>Ask the institution for the certificate or the official receipt. The CRA will not take a tuition claim that the school has not certified, and a bank statement is not a substitute for the slip.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 32300, your federal tuition amount</a>, reviewed December 1, 2026</li>
        <li><a href="${FEES}">Canada Revenue Agency: Eligible tuition fees</a>, reviewed December 1, 2026</li>
        <li><a href="${HOW}">Canada Revenue Agency: Completing Schedule 11</a>, reviewed December 1, 2026</li>
        <li><a href="${XFER}">Canada Revenue Agency: Transfer or carry forward your tuition amount</a>, reviewed December 1, 2026</li>
        <li><a href="${S11}">Canada Revenue Agency: Schedule 11, Federal Tuition Amount and Canada Training Credit (2025)</a>, reviewed December 1, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: Federal tax rates for 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: Federal tax rates for 2026</a>, reviewed December 1, 2026</li>
        <li><a href="${P105}">Canada Revenue Agency: Guide P105, Students and Income Tax 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F2-C2, Tuition Tax Credit</a>, reviewed December 1, 2026</li>
        <li><a href="${L326}">Canada Revenue Agency: Line 32600, amounts transferred from your spouse or common-law partner</a>, reviewed December 1, 2026</li>
        <li><a href="${L453}">Canada Revenue Agency: Line 45350, Canada training credit</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT5}">Justice Laws: Income Tax Act, section 118.5</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT81}">Justice Laws: Income Tax Act, section 118.81</a>, reviewed December 1, 2026</li>
        <li><a href="${PROV}">Canada Revenue Agency: Provincial and territorial tax and credits for individuals</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canada-training-credit-canada/">Canada training credit: how the $250-a-year room works</a></li>
        <li><a href="/blog/missed-tax-credits/">Canadian tax credits people miss</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Tax deduction and credit checklist</a></li>
        <li><a href="/blog/tax-tips-families/">Tax tips for families</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA already assessed</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip is one line. The return has dozens.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions Canadians most often leave unclaimed, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/canada-training-credit-canada/">Canada training credit</a> &middot; <a href="/blog/missed-tax-credits/">Missed tax credits</a> &middot; <a href="/blog/tax-deduction-checklist/">Deduction and credit checklist</a> &middot; <a href="/blog/cra-my-account-guide/">CRA My Account</a> &middot; <a href="/blog/medical-expense-tax-credit-canada/">Medical expense tax credit</a> &middot; <a href="/blog/lifelong-learning-plan-llp-canada/">RRSP Lifelong Learning Plan: withdraw for school and repay it</a> &middot; <a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment: interest, RAP and payoff</a> &middot; <a href="/blog/resp-withdrawals-eap-canada/">RESP withdrawals: how EAPs and PSE payments work</a> &middot; <a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments: tax, rules and the RRSP rollover</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const tuitionTaxCreditCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'tuition-tax-credit-canada',
  title: 'Tuition Tax Credit in Canada: Claim, Transfer or Carry Forward',
  excerpt:
    'How the federal tuition tax credit works on a 2025 or 2026 return: the T2202, the $100 fee test, line 32300, the 14.5% and 14% rates, a $5,000 transfer, and the carry-forward.',
  content,
});
