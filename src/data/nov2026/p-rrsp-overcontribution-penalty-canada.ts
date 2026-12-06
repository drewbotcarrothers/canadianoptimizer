import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/registered-accounts-tax/';
const EXCESS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-happens-you-over-your-rrsp-prpp-deduction-limit.html';
const UNUSED = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-unused-rrsp-prpp-contributions.html';
const WITHDRAW = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/withdrawing-unused-contributions.html';
const T1OVP = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-ovp.html';
const T1OVPS = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-ovp-s.html';
const T3012A = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t3012a.html';
const T746 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t746.html';
const RC2503 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc2503.html';
const OBJ = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html';

const disclaimer = `General education, not tax advice. The $2,000 allowance, the 1% monthly tax, the 90-day filing rule, the form names and the withdrawal conditions come from the Canada Revenue Agency pages and form pages cited below, read on December 4, 2026. Jonah's month-by-month amounts are a labelled illustration, not a notice of assessment. The figure on your latest notice, or on Form T1028, is the one that counts. Talk to a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        An RRSP deposit that sits above your deduction limit does not sit there for free. <span class="highlight">Once you are past the allowance on the CRA's excess-contributions page, a monthly tax starts.</span> This guide, in our <a href="${HUB}">TFSA, RRSP and FHSA tax rules</a> hub, measures that excess for 2026, names the return, and walks through getting the money back out. How the limit itself is built is <a href="/blog/rrsp-deduction-limit-explained/">the deduction-limit guide</a>.
    </div>

    <p>The <a href="${EXCESS}">CRA's excess-contributions page</a> treats an excess as unused RRSP, PRPP and SPP contributions from earlier years plus this calendar year's contributions, above the deduction limit on your latest notice or Form T1028 for 2026, and above a $2,000 allowance if you were 18 or older at any time in 2026. The tax is 1% per month on that excess. File a T1-OVP or T1-OVP-S and pay within 90 days after the year ends.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The test is cumulative. Undeducted contributions from earlier years count, not only the deposit you made this month.</li>
            <li>The <a href="${EXCESS}">$2,000 allowance</a> is not extra deduction room. It only keeps the 1% tax off, and only if you were 18 or older at any time in 2026.</li>
            <li>A withdrawal before the end of the month the excess went in may keep that month off the tax. A Home Buyers' Plan or Lifelong Learning Plan withdrawal does not.</li>
            <li>The return is due <a href="${EXCESS}">90 days</a> after the calendar year. For a 2026 excess, that day is March 31, 2027. A late return draws a separate penalty.</li>
            <li>T3012A is the waiver of withholding before you withdraw. T746 is the deduction after a withdrawal that was already taxed at source. RC2503 is the request to cancel the <a href="${EXCESS}">1%</a> tax itself.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#measure">How the excess is measured</a></li>
            <li><a href="#allowance">The $2,000 allowance</a></li>
            <li><a href="#monthly">The 1% month by month</a></li>
            <li><a href="#return">Which return, and when</a></li>
            <li><a href="#months">If the CRA does not have the months</a></li>
            <li><a href="#withdraw">Taking the excess out</a></li>
            <li><a href="#forms">Which form</a></li>
            <li><a href="#waiver">Asking for a waiver</a></li>
            <li><a href="#notice">The notice of assessment</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="measure">How does the CRA measure an RRSP excess?</h2>
    <p>It adds two pools and compares them with your deduction limit plus $2,000. On the <a href="${EXCESS}">excess-contributions page</a>, you generally have an excess if your unused RRSP, PRPP and SPP contributions from prior years, together with contributions in the current calendar year, are more than the RRSP deduction limit on your latest notice of assessment, notice of reassessment, or Form T1028, Your RRSP Information for 2026, plus $2,000.</p>
    <p>The <a href="${UNUSED}">unused-contributions page</a> defines those prior-year amounts as contributions you made after 1990 to your own RRSP, PRPP or SPP, or to an RRSP or SPP for your spouse or common-law partner, that you have not deducted on line 20800 of any earlier return and have not designated as a Home Buyers' Plan or Lifelong Learning Plan repayment. Leaving them in the plan is allowed. They still sit in the excess test.</p>
    <p>Three practical results follow from that wording, without any extra arithmetic.</p>
    <ul>
        <li>A contribution your employer makes for PRPP purposes is in the same pool. The excess page opens with contributions by you or by your employer for a pooled plan.</li>
        <li>A contribution you make to a spousal or common-law partner's RRSP or SPP is your contribution for this test. It uses your limit, which is the same point covered in <a href="/blog/spousal-rrsp-canada/">spousal RRSPs</a>. Attribution on a later withdrawal is a different rule. It does not move the excess off your side.</li>
        <li>You can be over without a new deposit this year. If undeducted contributions from earlier years are already above the limit plus the allowance, the page's test is met. A pension adjustment that shrinks next year's limit is one way the limit falls while the undeducted balance stays. The limit formula itself is <a href="/blog/rrsp-deduction-limit-explained/">the deduction-limit guide</a>.</li>
    </ul>

    <h2 id="allowance">Who gets the $2,000 allowance?</h2>
    <p>Only someone who was 18 or older at any time in 2026. The <a href="${EXCESS}">excess page</a> says you can qualify for the additional $2,000 only if you were 18 or older at any time in 2026. Under that age, the allowance is not available, and the 1% tax is measured from the first dollar of unused contributions above the deduction limit.</p>
    <p>The allowance is not a deduction. You still deduct only up to the limit on line 20800. The $2,000 can sit in the plan, undeducted, until a later year's room covers it. Until then it is an unused contribution. It is inside the buffer, so it is not the amount the 1% tax is charged on, provided the age test is met. Timing of a contribution that you want to land on the 2026 return is <a href="/blog/rrsp-deadline-first-60-days/">the first-60-days deadline</a>.</p>

    <h2 id="monthly">How is the 1% tax calculated, month by month?</h2>
    <p>It is 1% of the excess for each month the excess exists. The <a href="${EXCESS}">excess page</a> says you generally pay a tax of 1% per month on unused contributions that exceed your RRSP deduction limit by more than $2,000. You may not have to pay that tax on all of the excess if you withdrew the excess before the end of the month in which the excess contribution was made, if the contributions were qualifying group plan amounts, or if the contributions were made before February 27, 1995. A withdrawal under the Home Buyers' Plan or the Lifelong Learning Plan does not get that break: the same page says you may still have to pay the 1% tax on all of the excess.</p>
    <p class="did-you-know" data-info-gain><strong>Illustration, not a notice:</strong> Jonah's taxable excess is $6,000 at each month-end from March through December. At the CRA's 1% per month, that is $60 a month, and $600 across those ten months. The balances are labelled illustration amounts. The 1% rate is the rate on the CRA page.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Jonah's 2026 excess, limit held constant</div>
        <p>Jonah (a labelled illustration) was over 18 throughout 2026. His 2026 deduction limit is $15,000. At the end of January and February his unused contributions are $15,000, so he is not above the limit and the $2,000 allowance is untouched. During March he contributes another $8,000 and does not deduct it. Unused contributions at the end of March, and at the end of each later month, are $23,000.</p>
        <div class="example-calculation">
            <div class="line"><span>Unused contributions at a March-to-December month-end (illustration)</span><span>$23,000</span></div>
            <div class="line"><span>Minus the deduction limit (illustration)</span><span>$15,000</span></div>
            <div class="line"><span>Minus the $2,000 allowance (illustration)</span><span>$2,000</span></div>
            <div class="line"><span>Amount the 1% applies to (illustration)</span><span>$6,000</span></div>
            <div class="line"><span>Tax for one of those months, 1% of $6,000 (illustration)</span><span>$60</span></div>
            <div class="line total"><span>March through December, ten months (illustration)</span><span>$600</span></div>
        </div>
        <p>If Jonah withdraws the excess before the end of March, the month the contribution was made, the CRA page says he may not have to pay the 1% on that withdrawn excess. A withdrawal in a later month does not rewind months that already ended with the excess still in the plan. It lowers unused contributions at later month-ends, so those later months are calculated on the smaller balance. This illustration holds the limit flat all year. A later notice can change the limit, and each year the excess is subject to tax needs its own return.</p>
    </div>

    <h2 id="return">Which return do you file, and by when?</h2>
    <p>The <a href="${EXCESS}">excess page</a> says that if you have to pay the 1% tax, you send a completed T1-OVP, 2026 Individual Tax Return for RRSP, PRPP and SPP Excess Contributions, and you pay the tax no later than 90 days after the end of the year in which you had the excess. For an excess in the 2026 calendar year, 90 days after December 31, 2026 is March 31, 2027: January has 31 days, February 2027 has 28, and March 31 is the 90th day.</p>
    <p>The same page then splits the return:</p>
    <ul>
        <li>If the excess contributions were made from January 1, 1991 to December 31, 2026 and are subject to the tax, fill out a T1-OVP-S, 2026 Simplified Individual Tax Return for RRSP, PRPP and SPP Excess Contributions, for each applicable tax year.</li>
        <li>If you made mandatory contributions to a group RRSP or a PRPP in 2024 or 2025 that are subject to the tax, you must fill out a T1-OVP for each applicable tax year.</li>
    </ul>
    <p>The <a href="${T1OVPS}">T1-OVP-S form page</a> describes the simplified form as the one for people who overcontributed to an RRSP after February 27, 1995 and did not make mandatory contributions to a group RRSP. The <a href="${T1OVP}">T1-OVP form page</a> describes the full form as the one for individuals who have overcontributed in a given year. Both catalogue pages still offer the 2025 PDF as the current download. A 2026 PDF was not published on either form page. The excess page is the page that names the 2026 return. If you want the CRA to complete the return, that page says to send written authorization and the supporting documents for the years in question.</p>
    <p>Filing late has its own penalty, separate from the 1% tax. The excess page says the penalty is 5% of the balance owing, plus 1% of the balance owing for each month the T1-OVP is late, to a maximum of 12 months. It may be higher if the CRA charged a late-filing penalty on a T1-OVP for any of the three previous years. The page does not print the higher percentages. Interest is compounded daily on unpaid tax and on an unpaid late-filing penalty, starting on the 91st day of the following year. The interest rate is not published on that page. The ordinary late-filing penalty on a T1 income tax return is a different calculation, covered in <a href="/blog/late-filing-penalty-canada/">the late-filing penalty guide</a>.</p>

    <h2 id="months">What if your receipts do not show the month?</h2>
    <p>The CRA may guess the months, and the guess is unfavourable if the excess sat there all year. The <a href="${EXCESS}">excess page</a> says that when you file you must send documents that identify the exact months of all RRSP, PRPP and SPP contributions and of RRSP, PRPP, SPP or RRIF withdrawals in 2026. Official receipts and T4RSP or T4RIF slips do not contain that information. If the documents do not show the months, the CRA may assess using its own records: contributions from the first 60 days of the year go in January, contributions from the rest of the year go in March, and withdrawals go in December.</p>
    <p>That convention matters because the tax is monthly. A June deposit that your papers do not date can be treated as a March deposit, so the 1% runs for more months than the money was actually in the plan. A withdrawal you made in July can be treated as a December withdrawal, so the excess is left in place for the rest of the year. Keep the issuer's transaction history, not only the tax receipt. The same instruction appears again on the page's waiver section.</p>

    <h2 id="withdraw">How do you withdraw the excess?</h2>
    <p>You can leave the unused contributions in the plan, or you can withdraw them. The <a href="${WITHDRAW}">withdrawing-unused-contributions page</a> says either way you may owe the 1% per month on the part that is an excess. If you withdraw, you include the withdrawal in income, and you may deduct an equal amount if the payment came out of an RRSP, PRPP, SPP or RRIF in the year you contributed, the following year, or the year you were sent a notice for the contribution year, or the year after that.</p>
    <p>The deduction has conditions, all from that page. You have not already deducted the contributions. You have not designated the withdrawal as a qualifying withdrawal to certify a past-service pension adjustment. No part of the withdrawal was a direct transfer of a lump sum from a registered pension plan, an SPP, a PRPP, or certain deferred profit sharing plan amounts. And it has to be reasonable for the CRA to consider either that you expected to deduct the contributions for the year you made them or the year before, or that you did not contribute intending to withdraw and claim an offsetting deduction. Once you deduct the offset, the CRA no longer treats those amounts as RRSP contributions, so you cannot deduct them again.</p>
    <p>Withholding is the practical fork. If you meet those conditions and you have not yet withdrawn, you fill out <a href="${T3012A}">Form T3012A</a>, Tax Deduction Waiver on the Refund of Your Unused RRSP, PRPP, or SPP Contributions, and the issuer can pay you without withholding. The form page describes T3012A in those words. It cannot be used for unused RRSP contributions that have already moved to a RRIF. Without an approved T3012A, the issuer must withhold, and you claim that withheld tax on line 43700.</p>
    <p>The slip you report depends on whether T3012A was approved. From the withdraw page, for the 2026 tax year:</p>
    <ul>
        <li>No T3012A, from an RRSP: the <a href="${WITHDRAW}">withdraw page</a> says T4RSP box 22, reported on line 12900. Then fill out <a href="${T746}">Form T746</a> to calculate the deduction. The T746 page says the form is for people claiming a deduction for a withdrawal of unused contributions made to their own, or a spouse's or common-law partner's, RRSP after 1990.</li>
        <li>T3012A approved, from an RRSP: the <a href="${WITHDRAW}">withdraw page</a> says T4RSP box 20, reported on line 12900. Deduct the unused contributions withdrawn in the year on line 23200, and attach the T3012A and the slip.</li>
        <li>A RRIF payment of unused contributions that started in an RRSP is deducted on line 23200. T3012A is not available for that withdrawal. The <a href="${WITHDRAW}">withdraw page</a> puts a RRIF or PRPP payment on line 11500 if you are 65 or older on December 31, 2026, and on line 13000 otherwise, with a spouse's-death exception for a RRIF.</li>
    </ul>
        <p>Withdrawing stops later months of the 1% tax only once the money has left. It does not, by itself, cancel months that already accrued, and it does not replace the T1-OVP for a year in which the tax applies. Contributions you do not deduct are reported on Schedule 7. The <a href="${UNUSED}">unused-contributions page</a> says to fill out Schedule 7 for contributions made from March 3, 2026 to March 1, 2027. If you have already filed, it says to send Schedule 7 with Form T1-ADJ. How that adjustment works is <a href="/blog/change-tax-return-refile-t1-adj/">changing a return the CRA has assessed</a>.</p>

    <h2 id="forms">Which form do you use?</h2>
    <p>Match the job to the form the CRA names. The rows below restate the <a href="${EXCESS}">excess page</a>, the <a href="${T1OVPS}">T1-OVP-S page</a>, the <a href="${WITHDRAW}">withdraw page</a>, and the <a href="${RC2503}">RC2503 page</a>. They are not a substitute for the form instructions.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which CRA form, taken from the pages linked in this section</caption>
            <thead><tr><th>What you are doing</th><th>Form</th><th>What the CRA page says it is for</th></tr></thead>
            <tbody>
                <tr><td>Excess from <a href="${EXCESS}">January 1, 1991</a> through December 31, 2026 that is subject to the 1% tax, and you did not make mandatory group contributions</td><td>T1-OVP-S for each year</td><td>The excess page tells you to use the simplified 2026 return. The <a href="${T1OVPS}">form page</a> limits that simplified return to an overcontribution after February 27, 1995 with no mandatory group RRSP contributions.</td></tr>
                <tr><td>Mandatory contributions to a group RRSP or a PRPP in 2024 or 2025 that are subject to the tax</td><td>T1-OVP for each year</td><td>The excess page says you must use the full return, and you include the contract or collective agreement that shows the contributions were mandatory.</td></tr>
                <tr><td>Withdraw unused contributions before the issuer withholds</td><td>T3012A</td><td>The withdraw page says this is how you receive the refund without tax withheld. It cannot be used after the funds have moved to a RRIF.</td></tr>
                <tr><td>You already withdrew, tax was withheld, and you are claiming the offsetting deduction</td><td>T746</td><td>The withdraw page says to use T746 to calculate the deduction, and to claim the withheld tax on line 43700.</td></tr>
                <tr><td>Ask the CRA to waive or cancel the 1% tax</td><td>RC2503</td><td>The excess page requires both a reasonable error and reasonable steps to eliminate the excess. The form page titles it as the request for waiver or cancellation of Part X.1 tax.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="waiver">Can you ask the CRA to waive the 1% tax?</h2>
    <p>Yes, and only if both conditions on the <a href="${EXCESS}">excess page</a> are met. The excess on which the tax is based arose because of a reasonable error, and you are taking, or have taken, reasonable steps to eliminate the excess. The page distinguishes a waiver (relief before the tax is assessed or charged) from a cancellation (relief after it has been assessed or charged). The request is <a href="${RC2503}">Form RC2503</a>, Request for Waiver or Cancellation of Part X.1 Tax – RRSP, PRPP and SPP Excess Contribution Tax. Explain why the excess was a reasonable error and what you are doing to remove it. Send documents that show the exact months of contributions and withdrawals. Receipts and T4RSP or T4RIF slips are not accepted for that purpose.</p>
    <p>If the CRA refuses, and the documents still do not show the months, the page says the CRA may assess or reassess the T1-OVP using the January, March and December convention described above. A refusal of the waiver is not the same thing as a notice you disagree with on the facts or the law. An objection about RRSP contributions has its own deadline: the <a href="${OBJ}">income-tax objection page</a> says that if the objection relates to RRSP or TFSA contributions, the deadline is 90 days from the date of the notice of assessment, not the later of one year after the tax filing deadline for the return and 90 days from the notice of assessment or determination that applies to other individual objections. How to file that objection is <a href="/blog/cra-notice-of-objection/">the notice-of-objection guide</a>.</p>
    <p>The excess page also points people who gave the CRA wrong or incomplete information toward the Voluntary Disclosures Program, and it says that program does not apply to a return the CRA has already started to review. The current program rules, including the October 1, 2025 changes, are <a href="/blog/voluntary-disclosures-program-canada/">the voluntary disclosures guide</a>. Cancelling a late-filing penalty and interest, as distinct from the 1% tax itself, is the taxpayer-relief circular the excess page names, and the walkthrough is <a href="/blog/cra-taxpayer-relief-penalties-interest/">taxpayer relief</a>.</p>

    <h2 id="notice">Where does this show up on your notice?</h2>
    <p>On the RRSP deduction limit statement, and in a warning if unused contributions already exceed the limit. The <a href="${EXCESS}">excess page</a> says your notice of assessment or reassessment will indicate that you may have to pay the 1% tax if your unused RRSP, PRPP or SPP contributions exceed your RRSP deduction limit. You can also view the information in your CRA account. How to get into that account is <a href="/blog/cra-my-account-guide/">the CRA account guide</a>.</p>
    <p>The <a href="${UNUSED}">unused-contributions page</a> says the amount from previous years is the line "Unused RRSP contributions previously reported and available to deduct" on the RRSP Deduction Limit Statement of your latest notice, or on Form T1028 for 2026. A later assessment can change that statement. Contribute, and file the T1-OVP, against the latest statement, not against an older notice or a guess. The dollar limits that feed a future year's room are listed with every registered account in <a href="/blog/contribution-limits/">contribution limits</a>, and the strategy side of using the room is the <a href="/blog/rrsp-playbook/">RRSP playbook</a>. The same style of monthly tax inside a TFSA is a different statute and a different return, covered in <a href="/blog/tfsa-overcontribution-penalty/">the TFSA over-contribution penalty</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the $2,000 allowance extra RRSP room you can deduct?</h3>
    <p>No. The excess page uses the $2,000 to decide whether the 1% tax applies. The deduction on line 20800 is still limited to your RRSP deduction limit. The allowance is available only if you were 18 or older at any time in 2026.</p>
    <h3>Do you owe the 1% tax at $2,000 over or less?</h3>
    <p>The excess page charges the 1% on unused contributions that exceed the deduction limit by more than $2,000. The age test still has to be met. At or under that allowance, that monthly tax is not the charge the page describes.</p>
    <h3>A contribution was made in the first 60 days. Which month is it?</h3>
    <p>The month on your transaction record. If you do not send documents that show the month, the excess page says the CRA may put contributions from the first 60 days into January.</p>
    <h3>Does a spousal RRSP contribution count as my excess?</h3>
    <p>Yes, if you are the contributor. The excess page includes amounts you contribute to a spouse's or common-law partner's RRSP or SPP in your excess, measured against your deduction limit.</p>
    <h3>Will next year's new room erase the tax?</h3>
    <p>New room can shrink the excess at later month-ends, because the tax is measured against the limit each month. It does not, on the excess page, cancel the 1% for months that already ended while the excess was still there. File for each year the excess was subject to tax.</p>
    <h3>What if you disagree with the T1-OVP assessment?</h3>
    <p>The <a href="${OBJ}">income-tax objection page</a> gives you 90 days from the date of the notice of assessment when the objection relates to RRSP contributions. That is shorter than the usual individual deadline. A waiver request on Form RC2503 is a different step, and it needs both a reasonable error and steps to remove the excess.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${EXCESS}">CRA: What happens if you go over your RRSP deduction limit</a>, reviewed December 4, 2026</li>
        <li><a href="${UNUSED}">CRA: What to do with unused RRSP, PRPP or SPP contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${WITHDRAW}">CRA: Withdrawing the unused contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${T1OVP}">CRA: Form T1-OVP, Individual Tax Return for RRSP, PRPP and SPP Excess Contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${T1OVPS}">CRA: Form T1-OVP-S, Simplified Individual Tax Return for RRSP, PRPP and SPP Excess Contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${T3012A}">CRA: Form T3012A, Tax Deduction Waiver on the Refund of Your Unused RRSP Contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${T746}">CRA: Form T746, Calculating Your Deduction for Refund of Unused RRSP, PRPP, and SPP Contributions</a>, reviewed December 4, 2026</li>
        <li><a href="${RC2503}">CRA: Form RC2503, Request for Waiver or Cancellation of Part X.1 Tax</a>, reviewed December 4, 2026</li>
        <li><a href="${OBJ}">CRA: File an objection – income tax</a>, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the CRA calculates your RRSP deduction limit</a></li>
        <li><a href="/blog/rrsp-deadline-first-60-days/">The RRSP deadline and the first 60 days</a></li>
        <li><a href="/blog/spousal-rrsp-canada/">Spousal RRSPs and whose room is used</a></li>
        <li><a href="/blog/tfsa-overcontribution-penalty/">The TFSA over-contribution penalty</a></li>
        <li><a href="/blog/contribution-limits/">Registered account contribution limits</a></li>
        <li><a href="/blog/rrsp-playbook/">The RRSP playbook</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has assessed</a></li>
        <li><a href="/blog/cra-notice-of-objection/">How to file a notice of objection</a></li>
        <li><a href="/blog/voluntary-disclosures-program-canada/">The CRA Voluntary Disclosures Program</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The 1% tax is what happens after the deduction limit is already wrong.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 line by line, including the RRSP deduction, Schedule 7 and the credits that change the limit before you contribute.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/pension-adjustment-canada/">Pension adjustment: how a workplace pension cuts RRSP room</a> &middot; <a href="/blog/rrsp-deduction-limit-explained/">How the CRA calculates the RRSP deduction limit</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const rrspOvercontributionPenaltyCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'rrsp-overcontribution-penalty-canada',
  title: 'RRSP Over-Contribution: The $2,000 Buffer, 1% Tax and How to Fix It',
  excerpt:
    'How the CRA measures an RRSP excess for 2026: unused contributions above your deduction limit plus the $2,000 allowance, the 1% monthly tax, T1-OVP and T1-OVP-S, and T3012A, T746 and RC2503.',
  content,
});
