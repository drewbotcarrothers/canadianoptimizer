import { batchFooter, batchPost } from './types';

const D = '2026-12-15';
const HUB = '/category/taxes/forms-slips/';
const T4E = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4e-statement-employment-insurance-other-benefits.html';
const T4EPDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t4e/t4e-fill-25e.pdf';
const L119 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11900-employment-insurance-other-benefits.html';
const L11905 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11900-employment-insurance-other-benefits/line-11905-employment-insurance-maternity-and-parental-benefits-and-provincial-parental-insurance-plan-maternity-and-paternity-benefits.html';
const L235 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html';
const ESDC = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/tax-slips-itemized.html';
const MSCA = 'https://www.canada.ca/en/employment-social-development/services/my-account/ei.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax, legal or benefits advice. Box meanings are from the Canada Revenue Agency's T4E page for individuals and from the 2025 T4E fillable slip, form T4E (25), read December 15, 2026. Line 11900, line 11905 and line 23500 are from the CRA pages for those lines, read the same day. The repayment chart, the 30% rate, the $82,125 threshold and the $93,454 Old Age Security instruction are printed on that 2025 T4E. Issue dates, My Service Canada Account, the T4E(Q) and the January 14, 2027 address date are from Employment and Social Development Canada pages read the same day. Sam's boxes, the $12,400, $8,000, $1,860 and $90,000 amounts, and the $7,875 and $2,362.50 results are a labelled illustration. Those two results are this page's arithmetic from the illustration amounts and the chart printed on the 2025 T4E. They are not a filled-in return. Who is left outside the repayment is covered on the linked EI page and is not restated as a second formula. Talk to a tax professional about your own slip.`;

const content = `<div class="container">

    <div class="hook">
        Employment Insurance shows up as a T4E, and several boxes are already inside the total. Copying every box as extra income taxes the same benefit twice. This page is in the <a href="${HUB}">CRA forms, lines and slips</a> hub. It follows a 2025 T4E from the box Service Canada prints to the line on the return.
    </div>

    <p>A T4E is the Statement of Employment Insurance and Other Benefits. For the 2025 tax year, the <a href="${T4E}">CRA's T4E page</a> says line 11900 is box 14 minus any box 18, box 22 goes on line 43700, and box 30 goes on line 23200. If box 7 shows 30%, the <a href="${T4EPDF}">2025 T4E</a> repayment chart uses $82,125 and that 30% rate. <a href="${MSCA}">My Service Canada Account</a> has the slip as early as February 1.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Box 14 is the total benefits paid. Boxes 15, 17, 18, 33, 36 and 37 are already inside it. Line 11900 is box 14 minus box 18, not the sum of every box.</li>
            <li>Box 22 is income tax deducted, for line 43700. Box 23 is Quebec income tax. A Quebec resident on December 31 enters it on the Quebec return. Anyone else enters it on line 43700 as well.</li>
            <li>Box 30 is a repayment you made to the payer. It goes on line 23200. It is not the income-tested benefit repayment. That second charge is the chart on the T4E, and it uses box 7 and box 15.</li>
            <li>The 2025 chart applies when box 7 is 30% and the income test is over $82,125. Line 4 of the chart is 30% of the lesser of two amounts, and that result goes on lines 23500 and 42200.</li>
            <li>Service Canada puts the electronic slip in My Service Canada Account as early as February 1. A mailed slip is sent by the end of February. The tax-information page says to expect it before mid-March.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a T4E is</a></li>
            <li><a href="#when">When it is issued</a></li>
            <li><a href="#table">Box to line</a></li>
            <li><a href="#chart">The repayment chart</a></li>
            <li><a href="#example">A labelled example</a></li>
            <li><a href="#quebec">Quebec tax and maternity benefits</a></li>
            <li><a href="#wrong">Wrong, missing or amended slips</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T4E slip?</h2>
    <p>It is the Statement of Employment Insurance and Other Benefits. <a href="${ESDC}">Employment and Social Development Canada</a> says a person gets one if they received Employment Insurance benefits, or if they repaid an EI overpayment from an earlier tax year. The slip covers one tax year, January 1 to December 31, and it is filed with the return for that year. Benefits are taxed in the year they are paid, not the year the claim started. The department's own example is a claim that began on December 14, 2025, with the payment on or after January 1, 2026: that payment is 2026 income and belongs on the 2026 T4E.</p>
    <p>A T4E is not a T4. Wages and the EI premiums withheld from those wages are on the <a href="/blog/t4-slip-explained-canada/">T4 slip</a>. A pension, a retiring allowance or a scholarship is a <a href="/blog/t4a-slip-explained-canada/">T4A</a>. A Record of Employment is the form the employer files with Service Canada so a claim can be calculated. It does not replace the T4E, and it does not report the tax withheld from the benefits. The benefit types themselves, including regular, sickness, caregiving and maternity weeks, are in the <a href="/category/government-benefits/employment-insurance/">Employment Insurance hub</a>. This page is the slip.</p>
    <p>The <a href="${L119}">line 11900 page</a> is short on purpose. It says to read the back of the T4E, to enter box 14 minus any tax-exempt amount in box 18, and to look at three other places when they apply: line 11905 for maternity, parental and provincial parental benefits, line 23200 when box 30 is filled, and line 25600 when box 21 is filled. The repayment of benefits because income is high is a further page, <a href="${L235}">line 23500</a>. An overpayment Service Canada says you were not entitled to is a different debt from that income test. The difference, including who is left out of the 30% charge, is set out in <a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment</a>. This page uses the chart printed on the slip.</p>

    <h2 id="when">When is the T4E issued, and how do you get it?</h2>
    <p>Online first. <a href="${MSCA}">My Service Canada Account</a> says electronic slips for the current tax year are available as early as February 1. If you chose online delivery, you will not also get a paper copy, and nobody sends a separate notice that the slip is ready. On the dashboard, choose Employment Insurance benefits, then View my tax slips. The same page says you can open a slip if you received benefits this year or in the last 6 years, or if you repaid an overpayment from an earlier tax year. Paper slips are mailed by the end of February. The address on the account has to be right before December 31 of the previous year if you want the paper copy sent to the current home.</p>
    <p>The <a href="${ESDC}">tax-information page</a> describes the mail option in slightly different words: if you chose mail, you should have the slip before mid-March, and you contact Service Canada if it has not arrived by then. Both sentences are on Canada.ca. The account page says the paper is mailed by the end of February. The tax-information page tells you when to worry, which is mid-March. For the 2026 tax year, that same tax-information page says the last day to change the address used for the T4E is January 14, 2027.</p>
    <p>Two cases never appear in the account even when a slip exists. If the overpayment is greater than the benefits paid in the year, the account page says the slip is mailed instead. A new social insurance number does not unlock slips issued under the old number. Those copies have to be requested, or opened in the CRA account for the old number. A trustee, a guardian, or another legal representative cannot use the tax-slip service in My Service Canada Account for the client's slips. Service Canada says to contact them for that.</p>
    <p>Other slips, including a T4, a T4A, a T5 and a T5008, are not in My Service Canada Account. The account page sends you to the CRA for those. The CRA's <a href="${SLIPS}">tax-slips page</a> says the same thing from the other direction: for an EI slip, sign in to Service Canada. After Service Canada has filed the slip, the CRA may also show it in My Account. The sign-in steps for that account are in the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a>.</p>

    <h2 id="table">Which box goes on which line?</h2>
    <p>Read box 14 before you read the detail boxes. The <a href="${T4E}">individuals' page</a> and the back of the <a href="${T4EPDF}">2025 T4E</a> use the same routing. The detail boxes are pieces of the total, or a tax figure, or a repayment. They are not a second benefit.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the box-to-line table below, from the CRA's T4E page and the 2025 T4E repayment chart as read on December 15, 2026, plus a labelled example that runs that chart on illustration amounts and lands on a repayment of $2,362.50.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4E box and 2025 return line. Routing is the CRA T4E page for individuals and form T4E (25), read December 15, 2026.</caption>
            <thead>
                <tr><th>Box</th><th>What it is</th><th>Where it goes</th><th>What to check</th></tr>
            </thead>
            <tbody>
                <tr><td>7</td><td>Repayment rate</td><td>The chart on the slip, not a line of income</td><td>If the rate is 30%, complete the chart. See line 23500 and line 42200.</td></tr>
                <tr class="highlight-row"><td>14</td><td>Total benefits paid</td><td>Line 11900, after subtracting box 18</td><td>It already includes boxes 15, 17, 18, 33, 36 and 37. Benefits can have been earned in the prior year and paid in this one.</td></tr>
                <tr><td>15</td><td>Regular and other benefits, including work-sharing and section 25 income benefits</td><td>Already in box 14. Also line 0 of the repayment chart</td><td>Do not add it again to line 11900. The chart uses box 15, not box 14.</td></tr>
                <tr><td>17</td><td>Employment benefits and support measures</td><td>Already in box 14</td><td>Financial assistance during an approved employment program, when it is not already in box 15.</td></tr>
                <tr><td>18</td><td>Tax-exempt benefits</td><td>Subtract from box 14 before line 11900</td><td>The CRA uses this for a person registered, or eligible to be registered, under the Indian Act. See Form T90.</td></tr>
                <tr><td>20</td><td>Taxable tuition assistance</td><td>Already in box 14, and also in box 17 or box 33</td><td>The tuition credit is Form T2202, not a second entry of this box.</td></tr>
                <tr><td>21</td><td>Non-taxable tuition assistance</td><td>Line 25600</td><td>Also inside box 17 or box 33. The T4E says it does not qualify for a non-refundable credit.</td></tr>
                <tr><td>22</td><td>Income tax deducted</td><td>Line 43700</td><td>This is tax already withheld, not a benefit.</td></tr>
                <tr><td>23</td><td>Quebec income tax deducted</td><td>Quebec return, or line 43700 if you were not a Quebec resident on December 31</td><td>Residency is tested on December 31 of the tax year, not on the day the benefit was paid.</td></tr>
                <tr><td>24</td><td>Non-resident tax deducted</td><td>Line 43700</td><td>Another withholding box, not income.</td></tr>
                <tr><td>26</td><td>Overpayment recovered or repaid</td><td>Included in box 30</td><td>Recovered from later benefits, paid in cash, or a returned warrant. The year of the repayment is the year on this slip.</td></tr>
                <tr><td>27</td><td>Reversal of income tax deducted</td><td>Included in box 30</td><td>Tax that had been withheld on an amount you later repaid.</td></tr>
                <tr><td>30</td><td>Total repayment, boxes 26 and 27</td><td>Line 23200, and line 0 of the chart</td><td>Line 23500 is a different repayment. Entering line 23200 does not complete the chart.</td></tr>
                <tr><td>33</td><td>Payments out of the consolidated revenue fund</td><td>Already in box 14</td><td>Do not add it a second time.</td></tr>
                <tr><td>36</td><td>Provincial parental insurance plan benefits</td><td>Already in box 14, and also line 11905</td><td>Line 11905 does not increase line 15000. The amount is already in line 11900.</td></tr>
                <tr><td>37</td><td>EI maternity and parental benefits</td><td>Already in box 14, and also line 11905</td><td>Same warning. Report it on line 11905 and do not add it again on top of line 11900.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="chart">How does the EI benefit repayment chart work?</h2>
    <p>Only when the slip tells you to use it. The <a href="${T4EPDF}">2025 T4E</a> says to fill in the chart if box 7 is 30% and, on the return, lines 21300 and 23400 plus any registered disability savings plan income repayment included on line 23200, minus lines 11700 and 12500, is more than $82,125. The <a href="${L235}">line 23500 page</a> states the same three conditions for benefits received in 2025: an amount in box 15, a 30% rate in box 7, and that income result over $82,125. If box 7 is not 30%, the chart's instruction does not tell you to complete it.</p>
    <p>The arithmetic on the form is four lines. Line 0 is box 15 minus box 30, and a negative becomes zero. Line 1 is the income total just described. Line 2 is line 1 minus $82,125, and a negative becomes zero. Line 3 is the lesser of line 0 and line 2. Line 4 is line 3 multiplied by 30%. That line 4 amount goes on lines 23500 and 42200. The form adds one exception to doing it only there: if you also received Old Age Security and line 23400 is more than $93,454, use the chart for line 23500 on the Federal Worksheet instead of stopping at the T4E. The line 23500 page says the repayment is not part of taxable income. It is included at line 23500 so that total payable on line 43500 goes up.</p>
    <p>Box 30 is easy to put on the wrong line. The line 23500 page says an overpayment that was deducted from later benefits may leave the slip showing only the net amount, and then there is no deduction at line 23500 for that overpayment. An amount you repaid directly to the payer shows in box 30 and goes on line 23200. The page says in a note that line 23200 is not the same as the social benefits repayment on line 23500. The chart still uses box 30, but only as a subtraction inside line 0, and only against box 15. Service Canada's tax-information page adds a timing fact the slip's boxes need: a repayment is claimed in the year you repaid it. The department's example is a March 2026 notice of $100 for benefits overpaid in 2024, repaid in May 2026. Box 26 of the 2026 T4E shows the $100, and the 2024 slip does not change.</p>
    <p>Two amounts never appear on the slip even when you paid them. Service Canada says a penalty on an EI debt is not deductible and is not on the T4E, and interest on an EI debt is treated the same way. Only the part of a payment that was applied to the taxable benefit principal is reported. If the only payment in the year was against the penalty or the interest, and no benefits were received or repaid, there is no T4E at all.</p>

    <h2 id="example">What does the chart produce on a labelled example?</h2>
    <p>Every dollar in this section is an illustration. Sam is not a real person, and the slip is not a real Service Canada file. The threshold and the rate are the ones printed on the 2025 T4E. The subtractions and the 30% step are this page's arithmetic from those printed instructions.</p>
    <div class="example-box">
        <strong>Example:</strong> Sam's 2025 T4E, with no Old Age Security and with lines 11700, 12500 and 21300 at zero, and with no registered disability savings plan repayment on line 23200.
        <ul>
            <li>Box 14 is $12,400. Box 18 is blank, so line 11900 is $12,400. Box 15, the regular benefits inside that total, is $8,000. Box 22, tax withheld, is $1,860, which goes on line 43700 and is not part of the chart.</li>
            <li>Box 7 is 30%. Box 30 is zero. Line 23400 on this illustration return is $90,000.</li>
            <li>Line 0 of the chart is box 15 minus box 30, so $8,000. Line 1 is $90,000. Line 2 is $90,000 minus $82,125, so $7,875. Line 3 is the lesser of $8,000 and $7,875, so $7,875. Line 4 is 30% of $7,875, so $2,362.50.</li>
        </ul>
        <p>That $2,362.50 is the amount the 2025 chart says to enter on lines 23500 and 42200. It is not subtracted from box 14 before line 11900. The $1,860 already withheld stays on line 43700. Because this illustration has no Old Age Security, and line 23400 is $90,000, which is not more than $93,454, the T4E tells you to stop at its own chart rather than open the Federal Worksheet version.</p>
    </div>
    <p>Change one fact and the chart's result changes. If box 15 had been $4,000 instead of $8,000, line 0 would be the smaller number and line 4 would be 30% of $4,000. If line 23400 had been $82,125 or less, the form says not to fill in the chart. If box 7 were not 30%, the form says not to fill it in either. Those are the gates printed on the slip. They are not a guess about which benefit type Sam received. Maternity and parental amounts, and who else is outside the charge, are handled on the lines named in the next section and on the EI repayment page linked above.</p>

    <h2 id="quebec">How do Quebec tax and maternity benefits get reported?</h2>
    <p>Quebec residents get an extra copy. <a href="${ESDC}">Service Canada</a> says that if you were a Quebec resident on December 31, you receive a T4E(Q). It is the same slip, with an additional copy for the provincial return. Box 23 is the Quebec income tax deducted. The <a href="${T4E}">CRA's T4E page</a> says a person who was a Quebec resident on December 31 enters box 23 on the Quebec return. A person who was a resident of another province or territory on that date enters box 23 on line 43700 of the federal return. The test is December 31 of the tax year. A move during the year does not split the box by the months you lived in each place. The slip does not do that split for you.</p>
    <p>Maternity and parental benefits are inside box 14, and they also have their own line. The <a href="${L11905}">line 11905 page</a> says to report box 37, the EI maternity and parental benefits, plus box 36, the provincial parental insurance plan benefits. It then says those amounts are already included on line 11900, so they are not added again when you calculate total income on line 15000. Entering them only on line 11905, and also adding them on top of box 14, double-counts the weeks. The weeks, the standard and extended options, and the payment rates are a different guide, <a href="/blog/maternity-parental-benefits-standard-vs-extended/">maternity and parental benefits</a>. This page only places the boxes.</p>
    <p>A second T4E can arrive for the same year when you were in a training program Service Canada approved. The tax-information page says boxes 20 and 21 on that second slip are amounts paid by an employment program or a provincial government during the approved activity. The payer name in the bottom corner is how you tell the slips apart: Service Canada for Employment Insurance benefits, Service Canada for an employment activity, or the provincial government's name. Add each slip's box 14, after its own box 18, rather than assuming the second slip is a duplicate of the first.</p>

    <h2 id="wrong">What if the T4E is missing, wrong or amended?</h2>
    <p>Check the account before you estimate. Service Canada says to compare the gross payments in My Service Canada Account with the amount on the slip. If they differ, look for a message that the claim is under review. An amended slip follows if the review finds the original was wrong. If there is no such message, contact Service Canada. A slip that arrives when you received no benefits, no Canada Emergency Response Benefit payment, and made no repayment is also a reason to contact them. Canada Emergency Response Benefit amounts that Service Canada paid are included on the T4E for the year they were paid or repaid. The department's repayment example is a 2026 repayment of a 2020 amount, which lands on the 2026 slip.</p>
    <p>An amended slip does not reassess the return by itself. Service Canada says there is no time frame for issuing an amended T4E. The amended slip is sent to the CRA, and the return is not automatically reassessed. If the amended slip arrives after you have filed, you request a change. That request is covered in <a href="/blog/change-tax-return-refile-t1-adj/">how to change a tax return</a>. The same is true when you filed from an estimate because the slip was late. The CRA's tax-slips page allows an estimate from your own records, with a note naming the issuer, when the slip cannot be obtained in time. Keep the statements if you file electronically.</p>
    <p>Tax was withheld and you believe you are exempt is a CRA question, not a Service Canada amendment. The tax-information page says tax exemptions are decided by the CRA. If the T4E shows tax deducted and you are exempt, Service Canada will not issue an amended slip for that reason. You file with the amounts on the slip, and the CRA determines the reimbursement if the withholding was wrong. If you want more tax taken off future payments so the balance at filing is smaller, Service Canada says to contact them or visit an office. That choice changes later slips. It does not rewrite the one you already have.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is box 15 added on top of box 14?</h3>
    <p>No. The CRA's T4E page says box 15 is included in box 14. Line 11900 is box 14 minus any amount in box 18. Adding box 15 again taxes the same benefits twice.</p>
    <h3>What if box 7 does not show the chart's rate?</h3>
    <p>The <a href="${T4EPDF}">2025 T4E</a> says to complete the repayment chart if the rate in box 7 is 30% and the income test is over $82,125. If the rate is not 30%, that instruction does not tell you to complete the chart.</p>
    <h3>Does box 30 reduce the amount on line 11900?</h3>
    <p>No. Box 30 goes on line 23200. The line 23500 page says that deduction is not the social benefits repayment. Inside the chart, box 30 is subtracted from box 15 on line 0 only.</p>
    <h3>Where does Quebec tax go after a move?</h3>
    <p>Box 23 follows where you lived on December 31. A Quebec resident on that date uses the Quebec return. A resident of another province or territory on that date includes box 23 on line 43700.</p>
    <h3>When is a mailed T4E late enough to call?</h3>
    <p>My Service Canada Account says paper slips are mailed by the end of February. The Employment Insurance tax-information page says a mailed slip should arrive before mid-March, and to make contact if it has not.</p>
    <h3>Does an amended T4E change the return on its own?</h3>
    <p>No. Service Canada says the amended slip is sent to the CRA and the return is not automatically reassessed. You request a change to the return you already filed.</p>
    <h3>Are maternity benefits added a second time on line 11905?</h3>
    <p>They are reported on line 11905, and they are already inside line 11900. The line 11905 page says not to add them again when you calculate total income on line 15000.</p>
    <h3>Do penalty and interest on an EI debt show on the T4E?</h3>
    <p>No. Service Canada says both are non-deductible and do not appear on the slip. Only the portion of a payment applied to the taxable benefit principal is reported.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4E}">Canada Revenue Agency: T4E slip, Statement of Employment Insurance and Other Benefits</a>, reviewed December 15, 2026</li>
        <li><a href="${T4EPDF}">Canada Revenue Agency: T4E (25), Statement of Employment Insurance and Other Benefits, including the repayment chart</a>, reviewed December 15, 2026</li>
        <li><a href="${L119}">Canada Revenue Agency: Line 11900, employment insurance and other benefits</a>, reviewed December 15, 2026</li>
        <li><a href="${L11905}">Canada Revenue Agency: Line 11905, EI maternity and parental benefits and provincial parental insurance plan benefits</a>, reviewed December 15, 2026</li>
        <li><a href="${L235}">Canada Revenue Agency: Line 23500, social benefits repayment</a>, reviewed December 15, 2026</li>
        <li><a href="${ESDC}">Employment and Social Development Canada: Employment Insurance tax information</a>, reviewed December 15, 2026</li>
        <li><a href="${MSCA}">Employment and Social Development Canada: Employment Insurance services in My Service Canada Account</a>, reviewed December 15, 2026</li>
        <li><a href="${SLIPS}">Canada Revenue Agency: Tax slips</a>, reviewed December 15, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment</a></li>
        <li><a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits: standard or extended</a></li>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
        <li><a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a></li>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment Insurance benefits</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return after you have filed</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip places the benefits. The return still has the rest of the lines.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 lines that pick up a T4E, including the repayment lines and the tax already withheld. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4-slip-explained-canada/">T4 slip: what every box means</a> &middot; <a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment</a> &middot; <a href="/blog/maternity-parental-benefits-standard-vs-extended/">Maternity and parental benefits</a> &middot; <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums and maximum insurable earnings</a> &middot; <a href="/blog/change-tax-return-refile-t1-adj/">Changing a return the CRA has already assessed</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4eSlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4e-slip-explained-canada',
  title: 'T4E Slip Explained: Taxes on EI Benefits and Repayments',
  excerpt:
    'What each T4E box means on a 2025 return: line 11900, tax withheld, Quebec tax, and the EI repayment chart using the 30% rate and the $82,125 threshold.',
  content,
});
