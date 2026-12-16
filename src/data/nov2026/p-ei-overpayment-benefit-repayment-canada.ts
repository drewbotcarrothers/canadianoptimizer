import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/employment-insurance/';
const CRA235 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html';
const PREM = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const ACT43 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-43.html';
const ACT38 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-38.html';
const ACT144 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-144.html';
const ACT145 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-145.html';
const ACT146 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-146.html';
const ACT147 = 'https://laws-lois.justice.gc.ca/eng/acts/e-5.6/section-147.html';
const OVER = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/overpayments.html';
const REPAY = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/overpayments/repayments.html';
const RECON = 'https://www.canada.ca/en/services/benefits/ei/ei-reconsideration.html';
const IC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic13-2/ic13-2r1-government-programs-collection-policies.html';

const disclaimer = `General education, not tax, legal or benefits advice. The 2025 threshold of $82,125, the 30% rate, the T4E boxes and the line 23500 income test are from the Canada Revenue Agency page read on December 3, 2026. Maximum insurable earnings are from the CRA payroll table read the same day. The repayment formula, the ten-year exception and the April 30 rule are from the Employment Insurance Act, current to November 12, 2026 on the Justice Laws pages used here. The $86,125 and $88,500 figures are this page's multiplication of 1.25 by the published 2026 and 2027 maximums. The CRA line 23500 page has not printed those two dollars. Illustration incomes and benefit amounts are made up. The chart on your T4E is the amount you enter. Confirm the notice before you pay.`;

const content = `<div class="container">

    <div class="hook">
        Two EI bills get mixed up because both use the word repayment. <span class="highlight">One is a debt for benefits you were not entitled to. The other is a tax-time repayment tied to income.</span> Both sit under the <a href="${HUB}">Employment Insurance hub</a>, and they are not collected the same way.
    </div>

    <p>An EI overpayment and the EI benefit repayment are different debts. An overpayment is benefits Service Canada says you were not entitled to, and it is collected as a debt. The benefit repayment is a tax-time repayment of part of your benefits when income is over a threshold. For benefits received in 2025, the <a href="${CRA235}">Canada Revenue Agency</a>'s test uses $82,125 and a 30% rate, and some benefits are left out.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>An overpayment is a Service Canada debt. The <a href="${OVER}">overpayments page</a> says it can be reviewed for up to 36 months, or 72 months if a declaration was false or misleading, and that ongoing benefits can be reduced by 50% of the weekly rate.</li>
            <li>The benefit repayment is <a href="${ACT145}">section 145</a> of the Employment Insurance Act: 30% of the lesser of the included benefits and the income above 1.25 times that year's maximum insurable earnings.</li>
            <li>For benefits received in 2025, the <a href="${CRA235}">line 23500 page</a> prints the threshold as $82,125. Special benefits, Part VII.1 benefits, and a claimant with less than one week of regular benefits in the ten years before the year are outside that charge.</li>
            <li>Box 30 on the T4E is an overpayment you repaid directly to the payer. Line 23500 is the benefit repayment. The line 23500 page says a box 30 amount at line 23200 is not that repayment.</li>
            <li>Disagreeing with the debt is a reconsideration at Service Canada. Disagreeing with the tax is an objection. The CRA collects both once the amount is established.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#over">What an overpayment is</a></li>
            <li><a href="#collect">How an overpayment is collected</a></li>
            <li><a href="#repay">What the benefit repayment is</a></li>
            <li><a href="#year">The 2025 test, and later years</a></li>
            <li><a href="#example">A worked illustration</a></li>
            <li><a href="#slip">The T4E and the return</a></li>
            <li><a href="#dispute">How to dispute or repay</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="over">What is an EI overpayment?</h2>
    <p>Benefits the Commission paid you that you have to return because you were not entitled to them, or because you were disqualified for that period. <a href="${ACT43}">Section 43</a> of the Employment Insurance Act says a claimant is liable to repay an amount paid as benefits for any period for which the claimant is disqualified, or benefits to which the claimant is not entitled. The <a href="${OVER}">overpayments page</a> says that if you receive benefits you are not entitled to, the amount counts as a debt and you must repay it. That debt is not the income test on your tax return.</p>
    <p>The same page lists how the debt arises. A mistake or a false declaration on the application or on an EI report. A mistake or a false declaration by the employer on the record of employment. A mistake by Service Canada in processing the application. New facts from you, the employer or someone else, after an inquiry or a verification. A Canada Revenue Agency decision about whether the employment was insurable. A mistake, the page says, is an unintentional act. Concealing or falsifying information is fraud, and the page says fraud may bring a penalty or prosecution. <a href="${ACT38}">Section 38</a> says the Commission may impose a penalty where, in its opinion, the facts establish a knowing false or misleading representation, a knowing failure to declare earnings, or the other acts that section lists. The maximum the section states for each act is not more than three times the claimant's rate of weekly benefits, with different ceilings where the act was a failure to declare earnings or where no benefit period was established. This page does not turn those ceilings into a dollar, because the weekly rate is the rate on the claim.</p>
    <p>The review is not open forever. The <a href="${OVER}">overpayments page</a> says that, according to the Act, claims can be reviewed up to 36 months after benefits were paid or became payable, and that the period extends to 72 months if, in Service Canada's opinion, you made a false or misleading declaration. A week you were paid, and that a later decision says you should not have been paid, becomes this debt. A quit without just cause is one way a week becomes a disqualified week. That test is <a href="/blog/ei-quit-job-just-cause-canada/">quitting and just cause</a>. Regular versus special benefits, and why a report that omits earnings creates this debt, is <a href="/blog/employment-insurance-benefits-canada/">employment insurance</a>.</p>

    <h2 id="collect">How is an overpayment collected?</h2>
    <p>Service Canada establishes the debt and sends the statement. The CRA collects it. The <a href="${OVER}">overpayments page</a> says Service Canada issues a notice of debt when the overpayment is established and sends monthly statements, that you repay as the payment instructions say, and that if you cannot pay in full you make the minimum monthly payment on the statement or ask the CRA for a repayment arrangement by calling 1-866-864-5823. When interest applies, that page says interest accumulates until the account is paid in full, and it does not print the interest rate. Do not borrow a rate from a tax-debt article and assume it is this one.</p>
    <p>If you are still receiving benefits, the <a href="${OVER}">overpayments page</a> says the debt is recovered from those payments at 50% of your weekly benefit rate, unless you ask for a different amount to be withheld, and the call for that request is 1-866-864-5823. The <a href="${REPAY}">repayments page</a> says the CRA collects EI overpayments and penalties, that a monthly statement shows principal, interest where it applies, and the previous month's payments, and that the balance is due in full on receipt unless a payment arrangement is on file. It tells you to pay online by choosing Employment and Social Development Canada as the payee and using the client identifier the page describes, or to send a cheque or money order payable to the Receiver General for Canada to the payment office on the statement, with the client identifier on the front and the remittance slip included, and not to send cash. That page says a postdated cheque you no longer want deposited has to be stopped by calling the CRA at 1-866-864-5823 at least 10 business days before the deposit date, and that the cheque will not be returned.</p>
    <p>The CRA's <a href="${IC}">information circular IC13-2</a> draws the line that keeps people on the wrong phone. Employment and Social Development Canada establishes the debt and issues the statements. The CRA collects accounts ESDC has placed in recoverable status. If you disagree with the notice of debt, or you do not understand it, the circular says you contact ESDC. The CRA is not the office that re-decides whether the week was payable. A payment arrangement for this debt is negotiated on the collection call the overpayments page prints. A payment arrangement for income tax you cannot pay is the neighbouring problem, covered in <a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements</a>. The two arrangements can both be with the CRA and still be different accounts.</p>

    <h2 id="repay">What is the benefit repayment?</h2>
    <p>A repayment of part of your benefits when income for the taxation year is over a multiple of that year's maximum insurable earnings. <a href="${ACT145}">Section 145</a> says that if income exceeds 1.25 times the maximum yearly insurable earnings, the claimant shall repay 30% of the lesser of two amounts: the total benefits paid in the year other than special benefits and benefits under Part VII.1, and the amount by which income exceeds 1.25 times the maximum yearly insurable earnings. Special benefits, and the self-employed benefits in Part VII.1, are outside the benefits side of that comparison. They can still be taxable. They are not what this repayment percentage is applied to. The self-employed agreement that produces Part VII.1 benefits is <a href="/blog/ei-self-employed-canada/">EI for the self-employed</a>.</p>
    <p>There is an exception for someone who has barely received regular benefits in the prior decade. <a href="${ACT145}">Section 145</a> says the repayment does not apply to a claimant who was paid regular benefits for less than one week in the ten years before the taxation year, and that regular benefits for weeks beginning before June 30, 1996 are not counted in that test. A repayment does not change the ten-year count: weeks repaid because of a penalty act are still treated as weeks paid for that exception, under <a href="${ACT38}">section 38</a>. <a href="${ACT145}">Section 145</a> sets the deadline on or before April 30 in the next year, except where the claimant dies after October in the year and before May in the next year, in which case the repayment is due within six months after the day of death.</p>
    <p><a href="${ACT144}">Section 144</a> defines the income that section 145 reads. It is the amount that would be the person's income under the Income Tax Act, with the exclusions that section lists. It is not gross salary, and it is not line 15000 by another name. The working test the CRA prints for a 2025 return is below. <a href="${ACT146}">Section 146</a> says that if a repayment is required, a return in the form the Minister authorizes is filed with the T1, on or before the filing-due date in any case other than the death window that section names, and by the legal representative within six months after the day of death in that window. <a href="${ACT147}">Section 147</a> says the person who files that return estimates the repayment in it. The estimate is part of the return. It is not a separate bill you invent in December.</p>

    <h2 id="year">What does the CRA require for benefits received in 2025, and what is not yet printed for later years?</h2>
    <p>For benefits received in 2025, the <a href="${CRA235}">line 23500 page</a> says you repay part of the EI on line 11900 when box 15 of the T4E has an amount, the rate in box 7 is 30%, and the income result on that page is more than $82,125. That result is line 23400, minus line 11700 and line 12500, plus line 21300 or a repayment of RDSP income included on line 23200, or both. The same page tells you to use the repayment chart on the back of the T4E when line 11900 has an amount and line 23400 is more than $82,125, and to enter the result on line 23500. The repayment is not part of taxable income. It is included at line 23500 to increase total payable.</p>
    <p>The <a href="${PREM}">CRA payroll table</a> prints maximum annual insurable earnings of $65,700 for 2025, $68,900 for 2026 and $70,800 for 2027. <a href="${ACT145}">Section 145</a> sets the threshold at 1.25 times the maximum yearly insurable earnings for the taxation year. 1.25 times the <a href="${PREM}">$65,700</a> figure is $82,125, the same dollar the <a href="${CRA235}">line 23500 page</a> prints for benefits received in 2025. 1.25 times the <a href="${PREM}">$68,900</a> figure is $86,125, and 1.25 times the <a href="${PREM}">$70,800</a> figure is $88,500, under the multiple in <a href="${ACT145}">section 145</a>. The line 23500 page read for this article has not printed $86,125 or $88,500. Those two amounts are this page's multiplication, for a 2026 or 2027 return that will use whatever threshold the CRA prints when that return's guide is published. Do not enter them on a 2025 return.</p>
    <p>Which benefits are inside box 15 is the slip's job. The Act excludes special benefits and Part VII.1 benefits from the amount the 30% can hit. Sickness benefits are special benefits, described in <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a>. Maternity and parental benefits are special benefits, described in <a href="/blog/maternity-parental-benefits-standard-vs-extended/">maternity and parental benefits</a>. Caregiving benefits are special benefits, described in <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a>. A year that is only those benefits does not become a benefit repayment merely because net income is high. A year that mixes regular benefits with a salary, a severance or a bonus can. The page's income result is the figure to test, not the salary alone.</p>

    <h2 id="example">What does the 30% repayment come to at illustration incomes?</h2>
    <p>It is 30% of whichever is smaller: the regular benefits that enter the test, or the income above $82,125. The dollars below are an illustration, not a household, and not the chart on a real T4E. They apply the formula in <a href="${ACT145}">section 145</a> to made-up incomes and made-up regular-benefit totals, using the <a href="${CRA235}">$82,125</a> threshold and the 30% rate for benefits received in 2025. If your slip's chart prints a different cent, enter the chart.</p>
    <p class="did-you-know" data-info-gain>Illustration only, for benefits received in 2025, using the <a href="${CRA235}">$82,125</a> threshold and the <a href="${ACT145}">30%</a> rate. At a made-up adjusted income of $90,000 and made-up regular benefits of $8,000, the excess over $82,125 is $7,875, and 30% of that smaller amount is $2,362.50. At $100,000 of made-up income and $4,000 of made-up regular benefits, the excess is larger than the benefits, so 30% applies to the $4,000 and the repayment is $1,200.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration only. 2025 benefit repayment under <a href="${ACT145}">section 145</a>, using the CRA threshold of <a href="${CRA235}">$82,125</a> and the 30% rate. Incomes and benefit amounts are made up. Annual figures are this page's arithmetic.</caption>
            <thead>
                <tr><th>Illustration</th><th>Adjusted income</th><th>Regular benefits in the test</th><th>Excess over the 2025 threshold</th><th>Amount the rate applies to</th><th>Repayment</th></tr>
            </thead>
            <tbody>
                <tr><td>Illustration A, under the threshold</td><td>$70,000</td><td>$8,000</td><td>None. Income is not over the threshold.</td><td>None</td><td>No repayment</td></tr>
                <tr><td>Illustration B, excess smaller than the benefits</td><td>$90,000</td><td>$8,000</td><td>$7,875</td><td>$7,875</td><td>$2,362.50</td></tr>
                <tr><td>Illustration C, benefits larger than the excess</td><td>$100,000</td><td>$20,000</td><td>$17,875</td><td>$17,875</td><td>$5,362.50</td></tr>
                <tr><td>Illustration D, benefits smaller than the excess</td><td>$100,000</td><td>$4,000</td><td>$17,875</td><td>$4,000</td><td>$1,200</td></tr>
                <tr><td>Illustration E, special benefits only</td><td>$100,000</td><td>None. Special benefits are excluded.</td><td>$17,875 would be the excess if regular benefits existed.</td><td>None</td><td>No repayment from those excluded benefits</td></tr>
            </tbody>
        </table>
    </div>
    <p>Illustration B is the one to do by hand. $90,000 minus the <a href="${CRA235}">$82,125</a> threshold is $7,875. The made-up regular benefits are $8,000, so the lesser amount is $7,875, and 30% of $7,875, the rate in <a href="${ACT145}">section 145</a>, is $2,362.50. Illustration D flips the lesser-of test: the excess on the made-up $100,000 is $17,875, the made-up regular benefits are $4,000, and 30% of $4,000 is $1,200. Illustration C is the case where the benefits are the larger number, so the excess caps the charge: 30% of $17,875 is $5,362.50. Illustration A never reaches the threshold, so the percentage is not applied. Illustration E can have a high income and still no benefit repayment, because the Act's benefits amount excludes special benefits.</p>
    <p>The same made-up Illustration B facts against the 2026 multiple are a different year. Illustration: $90,000 of adjusted income and $8,000 of regular benefits, measured against the $86,125 figure calculated above from the 2026 maximum on the <a href="${PREM}">CRA payroll table</a>, leaves an excess of $3,875, and 30% of that excess, the rate in <a href="${ACT145}">section 145</a>, is $1,162.50. That pair of dollars is this page's arithmetic for a year whose threshold the <a href="${CRA235}">line 23500 page</a> has not printed. It is not an amount to enter on the 2025 return. A 2026 return uses the chart and the threshold in the package for that year.</p>

    <h2 id="slip">How do the T4E and the T1 report each amount?</h2>
    <p>The overpayment you paid back and the benefit repayment go on different lines. The <a href="${CRA235}">line 23500 page</a> says that if an overpayment was deducted from your benefits, the T4E shows only the net amount received and you cannot claim a deduction at line 23500, and that if you repaid the excess directly to the payer the amount appears in box 30 of the T4E and is included at line 23200. The same page says that entering an amount on line 23200 is not the same as repaying a social benefit on line 23500. Line 23500 is the income test.</p>
    <p>The benefit repayment is calculated when box 15 has an amount, box 7 shows 30%, and the income result is over the threshold. You enter it at line 23500. It increases tax payable. It does not get claimed again as a deduction that shrinks taxable income. If you also repay old age security, the page says to complete the line 23500 chart in the Federal worksheet. This article does not restate the old age security threshold. That recovery is a different program with its own guide on this site. EI benefits that were paid, including special benefits, still belong in the income the return reports. Keeping them off the return because they feel like insurance is how a reassessment starts. How to change a return that omitted the slip is <a href="/blog/change-tax-return-refile-t1-adj/">how to change a tax return</a>. The screen where the slip and the line sit is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>
    <p>A year with both problems needs both entries, and they are not substitutes. You can owe an overpayment for weeks you were not entitled to, and also owe a benefit repayment on the regular benefits you were entitled to, if the income test is met. Paying the notice of debt does not, by itself, fill in line 23500. Entering line 23500 does not, by itself, clear a notice of debt. The statement of account and the notice of assessment are the two documents. Read the year on each one before you add the numbers together.</p>

    <h2 id="dispute">How do you dispute the debt or the tax, and how do you pay?</h2>
    <p>Dispute the reason for an overpayment with Service Canada, not with a tax objection. The <a href="${RECON}">reconsideration page</a> says you can request a reconsideration if you were denied benefits or told to repay benefits you already received, and that the request is made within 30 days after the decision was communicated to you. The form, the further time the Commission may allow, and the appeal to the Employment Insurance Board of Appeal are on that page. <a href="${IC}">IC13-2</a> says a disagreement with the notice of debt goes to ESDC, because the CRA's role is collection. Paying while you disagree is a cash decision. The circular does not say collection stops because you believe the week was payable. The overpayments page says interest, when it applies, accumulates until the debt is paid. The rate itself is not published on that page.</p>
    <p>Dispute the benefit repayment, once it is assessed, as a tax amount. If the notice of assessment has the repayment wrong, the path is <a href="/blog/cra-notice-of-objection/">a notice of objection</a>, filed against the assessment, not a second EI application. If you agree with the tax and cannot pay it, the arrangement is the one in <a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements</a>. If the problem is penalties or interest the CRA charged on the tax account, and you want them cancelled, that request is <a href="/blog/cra-taxpayer-relief-penalties-interest/">taxpayer relief</a>. The overpayments page does not say the taxpayer-relief form cancels interest on an EI overpayment. Use the relief request for the tax account it was written for. Use the collection number on the overpayment statement for the EI debt.</p>
    <p>Pay the benefit repayment with the return, by the rule in section 145, which for a living claimant is on or before April 30 in the next year. Pay the overpayment by the instructions on the statement, in full, or by the minimum the statement lists while an arrangement is in place. A cheque for the overpayment is payable to the Receiver General for Canada, mailed where the statement says, as the repayments page describes. A balance that is only the line 23500 amount is paid the way any other amount owing on the notice of assessment is paid. Combining them into one transfer, without the client identifier the EI statement asks for, is how a payment sits on the wrong account.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is an EI overpayment the same as the benefit repayment?</h3>
    <p>No. An overpayment is benefits you were not entitled to. Service Canada establishes it and the CRA collects it. The benefit repayment is the section 145 charge when income is over the year's threshold. The <a href="${CRA235}">line 23500 page</a> says a box 30 repayment claimed at line 23200 is not the line 23500 repayment.</p>
    <h3>What is the EI repayment threshold for benefits received in 2025?</h3>
    <p>The <a href="${CRA235}">line 23500 page</a> prints $82,125, and it applies the charge when box 15 has an amount and the rate in box 7 is 30%. That dollar matches 1.25 times the <a href="${PREM}">$65,700</a> maximum insurable earnings the CRA prints for 2025, which is the multiple in <a href="${ACT145}">section 145</a>.</p>
    <h3>Has the CRA printed the 2026 and 2027 repayment thresholds?</h3>
    <p>Not on the <a href="${CRA235}">line 23500 page</a> read for this article. The <a href="${PREM}">payroll table</a> prints maximum insurable earnings of $68,900 for 2026 and $70,800 for 2027. 1.25 times those amounts is $86,125 and $88,500, which is this page's multiplication under <a href="${ACT145}">section 145</a>, not a figure the line 23500 page has printed.</p>
    <h3>Do maternity, sickness or caregiving benefits get clawed back?</h3>
    <p>Not by section 145. The benefits side of the repayment excludes special benefits and Part VII.1 benefits. Those benefits can still be taxable, and they can still create an overpayment if you were paid weeks you were not entitled to. The income test does not apply the 30% rate to them.</p>
    <h3>Who is exempt as a first-time claimant?</h3>
    <p><a href="${ACT145}">Section 145</a> says the repayment does not apply if you were paid regular benefits for less than one week in the ten years before the taxation year, and that weeks beginning before June 30, 1996 are ignored for that count. The Act does not use the phrase "first-time claimant" in that subsection. The week-count is the test.</p>
    <h3>Can an overpayment be objected to at the CRA?</h3>
    <p>No. <a href="${IC}">IC13-2</a> says you take a disagreement with the notice of debt to ESDC. The <a href="${RECON}">reconsideration page</a> gives 30 days after the decision is communicated to you. An objection is for the assessed tax, including a benefit repayment you think the CRA calculated wrongly, and that route is <a href="/blog/cra-notice-of-objection/">the notice of objection</a>, not the EI form.</p>
    <h3>What if the overpayment was already taken off my benefits?</h3>
    <p>The <a href="${CRA235}">line 23500 page</a> says the T4E then shows only the net benefits and you cannot claim a deduction at line 23500 for that withheld overpayment, while a direct repayment to the payer is the case that shows in box 30 and goes to line 23200.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRA235}">Canada Revenue Agency: line 23500, social benefits repayment, including the 2025 EI threshold, T4E boxes and the income test</a>, reviewed December 3, 2026.</li>
        <li><a href="${PREM}">Canada Revenue Agency: EI premium rates and maximums, 2025, 2026 and 2027 maximum insurable earnings</a>, reviewed December 3, 2026.</li>
        <li><a href="${ACT145}">Justice Laws: Employment Insurance Act, section 145, benefit repayment</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${ACT144}">Justice Laws: Employment Insurance Act, section 144, definition of income</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${ACT146}">Justice Laws: Employment Insurance Act, section 146, filing the repayment with the return</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${ACT147}">Justice Laws: Employment Insurance Act, section 147, estimating the repayment</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${ACT43}">Justice Laws: Employment Insurance Act, section 43, liability for overpayments</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${ACT38}">Justice Laws: Employment Insurance Act, section 38, penalties</a>, reviewed December 3, 2026. Act current to November 12, 2026.</li>
        <li><a href="${OVER}">Employment and Social Development Canada: Employment Insurance and overpayments</a>, reviewed December 3, 2026.</li>
        <li><a href="${REPAY}">Employment and Social Development Canada: overpayments and repayments, how to pay</a>, reviewed December 3, 2026.</li>
        <li><a href="${RECON}">Service Canada: request for reconsideration of an Employment Insurance decision</a>, reviewed December 3, 2026.</li>
        <li><a href="${IC}">Canada Revenue Agency: IC13-2R1, government programs collection policies</a>, reviewed December 3, 2026.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular benefits, special benefits, and reporting earnings while on claim.</li>
        <li><a href="/blog/ei-quit-job-just-cause-canada/">Quitting and just cause</a> — one way a week becomes a disqualification and then a debt.</li>
        <li><a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> — a special benefit section 145 leaves out of the repayment.</li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> — special benefits, still taxable, not this clawback.</li>
        <li><a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits</a> — the other special benefits outside the 30% test.</li>
        <li><a href="/blog/ei-self-employed-canada/">EI for the self-employed</a> — Part VII.1 benefits, which section 145 also excludes.</li>
        <li><a href="/blog/cra-payment-arrangement-tax-debt-canada/">CRA payment arrangements</a> — paying a tax balance you cannot clear at once.</li>
        <li><a href="/blog/cra-taxpayer-relief-penalties-interest/">Taxpayer relief</a> — cancelling penalties and interest on a tax account.</li>
        <li><a href="/blog/cra-notice-of-objection/">Notice of objection</a> — disputing an assessment, including a benefit repayment you think is wrong.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip, the debt and the return are three files.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including Employment Insurance and the income tests that sit next to it. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4e-slip-explained-canada/">T4E slip: taxes on EI benefits and repayments</a> &middot; <a href="/blog/employment-insurance-benefits-canada/">Employment insurance benefits</a> &middot; <a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> &middot; <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits</a> &middot; <a href="/blog/cra-notice-of-objection/">Notice of objection</a></p>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const eiOverpaymentBenefitRepaymentCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'employment-insurance',
  slug: 'ei-overpayment-benefit-repayment-canada',
  title: 'EI Overpayments and the Benefit Repayment: What You May Owe',
  excerpt:
    'An EI overpayment is a Service Canada debt. The benefit repayment is a 2025 tax charge: 30% above $82,125, with special benefits left out. Here is how each one is reported and repaid.',
  content,
});
