import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/taxes/forms-slips/';
const T4A = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4a-slip.html';
const RC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4157/deducting-income-tax-on-pension-other-income-filing-t4a-slip-summary.html';
const SCH = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-13000-other-income/line-13010-scholarships-fellowships-bursaries-artists-project-grants-awards.html';
const SE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/self-employment-income-lines-13499-14299-gross-income-lines-13500-14300-net-income.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax, payroll or legal advice. Who must issue a T4A, the reporting thresholds and the February filing rule are from CRA guide RC4157, read December 10, 2026. Box routing is from the CRA's T4A page for individuals, read the same day. The scholarship exemption, including the $500 basic amount and the part-time chart, is from the CRA's line 13010 page, read the same day. Form T2125 is named on the CRA's self-employment lines page. Evan's fees, expenses, scholarship and tuition are a labelled illustration. The $5,300 net and the $1,000 taxable scholarship are this page's arithmetic from those illustration amounts and the published $500 basic exemption, following the structure of the CRA's part-time chart. They are not a filled-in T2125 and not a notice of assessment. Talk to a tax professional about your own slips.`;

const content = `<div class="container">

    <div class="hook">
        A T4A shows up for a pension, a freelance invoice, a bursary or a lump sum, and none of those amounts belong on a T4. This page is in the <a href="${HUB}">CRA forms, lines and slips</a> hub. It follows the codes payers print today to the line that actually receives them.
    </div>

    <p>A T4A reports pension, a lump sum, self-employed commissions, fees for services or a scholarship. The <a href="${T4A}">CRA's T4A page</a> sends box 016 to line 11500, box 020 to lines 13899 and 13900, box 048 to the self-employment lines, and box 105 to line 13010. The scholarship exemption on that line can remove part or all of box 105. Wages stay on a T4.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Guide RC4157 says a payer files a T4A when the year's payments of the listed kinds total more than $500, or when any tax was deducted. An individual who hired you to repair or maintain their principal residence is a stated exception.</li>
            <li>Slips go to you, and the return goes to the CRA, on or before the last day of February. The guide prints Sunday, February 28, 2027 as the due date for 2026 T4As, and a weekend or holiday moves the due date to the next business day.</li>
            <li>Box 048 is fees for services. It is not employment income. It goes on the self-employment lines, and the CRA's lines page names Form T2125 for business or professional activities. GST or HST is not inside the box.</li>
            <li>Box 105 is a scholarship, fellowship, bursary or artist's project grant, reported at line 13010. Elementary and secondary awards are not taxable. A full-time qualifying student at a post-secondary program can have the award fully exempt. Someone who is not a qualifying student generally reports only the part above $500.</li>
            <li>Box 016 is pension or superannuation on line 11500. It can also support the pension income amount on line 31400. A wage is not this box. Employment income is a <a href="/blog/t4-slip-explained-canada/">T4</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who issues a T4A</a></li>
            <li><a href="#when">When it has to be filed</a></li>
            <li><a href="#table">Which code goes where</a></li>
            <li><a href="#pension">Pension, lump sums and tax withheld</a></li>
            <li><a href="#fees">Commissions and fees for services</a></li>
            <li><a href="#school">Scholarships and the exemption</a></li>
            <li><a href="#example">A freelancer who is also a student</a></li>
            <li><a href="#wrong">Missing or corrected slips</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who has to issue a T4A?</h2>
    <p>A payer, not every customer. Guide <a href="${RC}">RC4157</a> says to use it if you are a payer such as an employer, a trustee, an estate executor or liquidator, an administrator or a corporate director, and you pay a pension or superannuation, a lump sum, self-employed commissions, an annuity, patronage allocations, RESP accumulated income payments, RESP educational assistance payments, fees or other amounts for services, income-replacement payments under the Veterans Well-being Act, or other income. That "other" list includes research grants, registered disability savings plan payments, wage-loss replacement plan payments when CPP and EI did not have to be withheld, death benefits, and certain benefits paid to partnerships or shareholders.</p>
    <p>The guide then sets the threshold. You fill out a T4A if you made any of those payments and either the total of all payments in the calendar year was more than $500, or you deducted tax from any payment. Two lower floors sit beside that rule. A subscriber gets a slip when RESP accumulated income payments total $50 or more in the year. A beneficiary gets one when RESP educational assistance payments total $50 or more. The $500 floor does not apply when the only amount is a group term life insurance benefit for a former employee or a retiree: report code 119 if it is greater than $50.</p>
    <p>One waiver matters to freelancers. The guide says the CRA will waive the T4A when the payer is an individual who hired you in a personal capacity, such as repair or maintenance of that person's principal residence. No slip does not mean no income. You still report the fee. The guide also lists what is not a T4A: government contract payments use a T1204, construction subcontract payments use a T5018, amounts paid to a non-resident use an NR4, a retirement compensation arrangement uses a T4A-RCA, and a life income fund uses a T4RIF unless a life annuity bought from the fund is reported in box 024. Tips, group term life for a current employee, and other employment income go on a T4. Employer-paid maternity and parental top-ups that are not a registered supplementary unemployment benefit plan also go on a T4, not here.</p>

    <h2 id="when">When is the T4A due?</h2>
    <p>On or before the last day of February after the calendar year, both for the copy you receive and for the return the payer files. Guide RC4157 says that in the payer's list of duties, and it repeats it for the filing date. It prints one calendar date in the due-date section: the due date for filing the 2026 T4As is Sunday, February 28, 2027. If a due date falls on a Saturday, a Sunday, or a public holiday the CRA recognizes, the return is due the next business day, and the guide notes that a provincial or territorial holiday can move the date depending on where you reside. The guide considers the return on time if the CRA receives it, or it is postmarked, by the due date.</p>
    <p>Failing to hand over the slips has its own penalty in that guide: $25 per day for each failure, at least $100 and at most $2,500. The <a href="${SLIPS}">CRA tax-slips page</a> says T4A slips, like T4 slips, are sent by the issuer by the end of February. That page is also the employee's instruction when nothing arrives. Ask the payer. The CRA will not give you a copy until the payer has filed it. After that, My Account may show it. If you still do not have it at filing time, estimate from invoices or statements, report the income, and include a note with the payer's name and address, the type of income, and what you are doing to get the slip. Electronic filers keep the documents. Paper filers attach copies and keep the originals.</p>

    <h2 id="table">Which T4A box goes on which line?</h2>
    <p>Use the code the payer printed, not the nearest T4 box. The individuals' page is the routing. Amounts the page says are "already included" in another box are not entered twice.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the code-to-line table dated December 10, 2026, from the CRA's T4A page, plus a labelled illustration of one person with a box 048 fee and a box 105 scholarship. Following the part-time chart on the line 13010 page, a $2,400 illustration award and $900 of illustration tuition and materials produce a $1,400 exemption and $1,000 to report.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4A code, return line, and what to check. Routing is the CRA T4A page for individuals, read December 10, 2026. Payer rules in the last column are guide RC4157, read the same day.</caption>
            <thead>
                <tr><th>Box</th><th>What it is</th><th>Where it goes</th><th>What to check</th></tr>
            </thead>
            <tbody>
                <tr><td>016</td><td>Pension or superannuation</td><td>Line 11500. Eligible amounts may also support line 31400. Includes box 128</td><td>Pension splitting uses Form T1032. This is not a wage.</td></tr>
                <tr><td>018</td><td>Lump-sum payments</td><td>Line 13000. The page says it already includes boxes 102, 108, 110, 158, 180 and 190</td><td>Do not enter those inner codes again.</td></tr>
                <tr><td>020</td><td>Self-employed commissions</td><td>Gross on line 13899, net on line 13900</td><td>RC4157 says this is commissions paid to an independent agent, and GST/HST paid to the recipient is not in the box.</td></tr>
                <tr><td>022</td><td>Income tax deducted</td><td>Line 43700, together with tax withheld on your other Canadian slips</td><td>It is a prepayment. Quebec provincial tax is not in this box.</td></tr>
                <tr><td>028</td><td>Other income</td><td>Line 13000, or lines 13499 to 14300 if it is self-employment. A retired employee's non-group insurance premiums go on line 10400</td><td>Fees for services do not belong here. RC4157 says those are box 048.</td></tr>
                <tr class="highlight-row"><td>048</td><td>Fees for services</td><td>The applicable self-employment line, lines 13499 to 14300. The lines page names Form T2125 for business or professional activities</td><td>Do not include GST/HST or PST. Do not put daycare subsidies here. Use code 028 for those.</td></tr>
                <tr><td>105</td><td>Scholarships, fellowships, bursaries, artists' project grants</td><td>Line 13010</td><td>Report the taxable part only. Postdoctoral income in code 210 is already inside this box.</td></tr>
                <tr><td>130</td><td>Apprenticeship incentive or completion grant</td><td>Line 13000</td><td>Not a scholarship and not box 105.</td></tr>
                <tr><td>135</td><td>Recipient-paid premiums for a private health services plan</td><td>Line 33099. RC4157 says using the code is optional</td><td>A medical expense, not income.</td></tr>
                <tr><td>015</td><td>Payer-offered dental benefits</td><td>Do not report the code</td><td>For 2023 and later, it is mandatory when box 016 is filled. It supports the Canadian Dental Care Plan.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="pension">How do pension, lump-sum and tax-withheld boxes work?</h2>
    <p>Box 016 is pension or superannuation, and the <a href="${T4A}">individuals' page</a> says to enter it on line 11500. An eligible pension may qualify for the pension income amount. The page points that credit to line 31400 and says to see line 11500 for other pensions and line 13000 if the amount is other income that is not reported anywhere else. Box 016 includes box 128, veterans' benefits eligible for pension splitting. Splitting uses Form T1032. A periodic payment from an unregistered plan is code 109 and goes on line 13000, not into box 016. Variable pension benefits and variable payment life annuities use code 133, and the page says not to report those under box 024.</p>
    <p>Box 018 is a lump sum, entered on line 13000. The page says the box already includes several inner codes: non-resident services transferred under paragraph 60(j), a registered pension plan lump sum you cannot transfer, amounts accrued to December 31, 1971, other lump sums you cannot transfer, a deferred profit-sharing plan lump sum you cannot transfer, and a lump sum from an unregistered plan. Enter box 018 once. The guide says not to include certain direct transfers of registered pension plan or deferred profit-sharing plan lump sums in box 018. That exclusion does not cover a paragraph 60(j) direct transfer, which the same guide says to report in box 018 and under code 102.</p>
    <p>Box 022 is income tax deducted. The individuals' page says to enter on line 43700 the total income tax deducted from all your Canadian information slips, not only this T4A. RC4157 says the box is federal, provincial (except Quebec) and territorial tax, and that a garnishment for old arrears is left out. Withholding on a lump sum is a prepayment. The return taxes the whole payment. A <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withdrawal</a> is usually a T4RIF, not this slip, unless the guide's annuity rule put a life annuity in box 024.</p>

    <h2 id="fees">Where do box 020 and box 048 go?</h2>
    <p>They are self-employment, and they are not the same line. The <a href="${T4A}">T4A page</a> says box 020, self-employed commissions, goes in as gross commissions on line 13899 and net commissions on line 13900. Guide RC4157 says to enter commissions paid to an independent agent and not to include GST/HST paid to that person. Box 048, fees for services, goes on the applicable self-employment line, which the page names as lines 13499 to 14300. The <a href="${SE}">self-employment lines page</a> says to report gross and net self-employment income or loss on those lines, and it lists Form T2125, Statement of Business or Professional Activities, among the forms. Guide T4002 is the guide that page names for the calculation. Employment income is not business income, the same page says. A T4 wage does not move onto T2125 because a client also sent a T4A.</p>
    <p>RC4157 tells the payer to leave GST/HST and provincial sales tax out of box 048, and not to put daycare subsidies in that box. Daycare subsidies use code 028. For 2025 and later years, the guide says businesses in the trucking industry will be assessed penalties for failing to report, in box 048, fees for services over $500 in the year paid to a Canadian-controlled private corporation in the trucking industry. That penalty note is about the payer. The recipient still reports the fee.</p>
    <p>Net income is gross minus the expenses that belong to the work. The slip often shows only the fee. Your invoices, supplies and the business portion of a phone or a vehicle are on T2125, not on the T4A. The <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a> is the longer return. A platform or a side business that may never send a slip is still income, which is the point of the <a href="/blog/side-hustle-taxes-canada/">side-hustle tax page</a>. If the relationship was really employment, you should have a T4 and this box should be empty. The line for that argument is not this page.</p>

    <h2 id="school">How much of box 105 is actually taxed?</h2>
    <p>Only the part above the scholarship exemption, and sometimes none of it. The T4A page says to enter box 105 at line 13010. The <a href="${SCH}">line 13010 page</a>, headed as the 2026 tax year and also covering 2025 and earlier, says you may need to report the taxable portion of a scholarship, fellowship, bursary, artist's project grant or certain prizes when the amount is not fully exempt. A research grant does not go on line 13010. The T4A page puts research grants, code 104, on line 10400, after allowable expenses. Code 210, postdoctoral fellowship income, is already included in box 105. The line 13010 page says a person doing a postdoctoral fellowship is not in a qualifying educational program for this exemption.</p>
    <p>Elementary and secondary school scholarships and bursaries are not taxable, the line page says. A post-secondary scholarship, fellowship or bursary may be fully exempt when you are a full-time qualifying student and the award is meant to support that program. The page limits a program that is mainly research: it qualifies only if it leads to a college or CEGEP diploma, or a bachelor's, master's or doctoral degree, or an equivalent degree. Full-time awards are generally not taxable if you were a full-time qualifying student in the tax year, the year before, or the year after, to the extent the award was meant to support the program.</p>
    <p>The page describes a qualifying educational program as one that lasts at least three consecutive weeks and requires at least 10 hours a week of instruction or work in the program, not counting study time. Lectures, practical training, laboratory work and thesis research count toward those 10 hours. The school decides full-time or part-time status. If you are not a qualifying student, and box 105 has an amount, you generally report only the part of the year's total that is more than $500. The page says the amount more than $500 is taxable at line 13010.</p>
    <p>Part-time status uses a smaller exemption. The page says the exemption equals the tuition you paid plus the cost of materials the program requires, and the chart on that page adds a basic scholarship exemption of $500. The chart's order is specific. It takes the award, limits the tuition-and-materials piece to the award, then applies the $500 only against what is left above those costs, and not for more than $500. The CRA's own example on that page is a part-time student, Sofia, with a $2,000 award and $1,300 of fees and materials. The page gives her an exemption of $1,800 and $200 to report. That example is the CRA's. The illustration below uses different amounts so you can see the same chart on a second set of figures. A student who qualifies for the disability tax credit, or who meets the impairment conditions the page describes, may be treated as full-time for this exemption even if the school records part-time study. Tuition you paid is a separate credit, on the <a href="/blog/tuition-tax-credit-canada/">tuition tax credit</a> page. The exemption does not replace that credit, and the line page says not to reuse fees you already used for a scholarship exemption in an earlier year.</p>

    <h2 id="example">What does a freelancer who is also a student report?</h2>
    <p>Two slips, two lines, and only one of them is reduced by the scholarship exemption. Evan is a labelled illustration for a 2025 tax year return. A client company paid fees for services and issued a T4A with box 048. A college issued a second T4A with box 105 for a part-time program in which Evan is a qualifying student. The dollar amounts are assumed. They are not a real invoice and not the CRA's Sofia example.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Evan, box 048 and box 105</div>
        <p>The fee slip shows $6,400 in box 048. That figure is the fee only. GST is not in it, which is what RC4157 requires of the payer. Evan's illustration expenses against that fee are $1,100. Net self-employment income in the illustration is $5,300, which is $6,400 minus $1,100. Gross and net go on the self-employment lines through Form T2125. The slip does not calculate the expenses.</p>
        <p>The scholarship slip shows $2,400 in box 105. Illustration tuition and required materials are $900. Using the structure of the part-time chart on the line 13010 page: the costs piece is the lesser of $2,400 and $900, so $900. The award above those costs is $1,500. The basic exemption is $500, and $500 is less than $1,500, so $500 of that slice is exempt. The exemption is $900 plus $500, which is $1,400. The amount to report at line 13010 is $2,400 minus $1,400, which is $1,000. If Evan were not a qualifying student, the same page would instead tax the part of box 105 above $500, and this part-time chart would not be the one to use.</p>
    </div>
    <p>Nothing in that illustration is added to a T4. The fee is not box 14. The bursary is not employment income. Tax withheld, if the fee slip has an amount in box 022, joins every other Canadian slip on line 43700. The illustration does not assume a withheld amount.</p>

    <h2 id="wrong">What if the T4A is wrong or never comes?</h2>
    <p>Ask the payer to amend it, and do not wait for a perfect slip before you report the income. Guide RC4157 says that if you notice an error after filing, you prepare an amended slip. You do not file an amended slip when the only change is the recipient's address. On paper, the guide says to write "AMENDED" at the top, send two copies to the recipient, and send one copy to the National Verification and Collections Centre with a letter. Web filing has its own amended option in the same chapter. A pension adjustment has a tolerance the guide states separately: you do not have to report an amended PA when the difference from the previously reported PA is less than $250, unless the employee or the CRA asks for the accurate figure.</p>
    <p>If the slip never comes, the tax-slips page still expects the income. A payer whose listed payments are not more than $500 does not have to fill out a T4A under that rule, and the CRA says it will waive the T4A for the principal-residence case described above. Your invoices are the record. Correcting a return you already filed, once the real slip arrives, is a change request rather than a second return.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is a T4A the same as a T4?</h3>
    <p>No. A T4 is employment income and the amounts an employer withheld. A T4A is pension, a lump sum, commissions, fees for services, a scholarship and the other payments guide RC4157 lists. Putting wages on a T4A, or a freelance fee on a T4, uses the wrong lines.</p>
    <h3>Does the fee still get reported when no T4A arrives?</h3>
    <p>Yes. The slip is the payer's duty when the listed payments are more than $500, with a waiver for an individual who hired you, in a personal capacity, to repair or maintain their principal residence. The income is yours to report on the self-employment lines either way.</p>
    <h3>Does box 048 include GST?</h3>
    <p>No. Guide RC4157 says not to include GST/HST or provincial sales tax in box 048, and not to include GST/HST in box 020 either. The box is the fee or the commission, not the tax you collected.</p>
    <h3>Is every scholarship in box 105 taxable?</h3>
    <p>No. Elementary and secondary awards are not taxable. A full-time qualifying student can have a post-secondary award fully exempt. Someone who is not a qualifying student generally reports only the part of box 105 above $500. Part-time students use the tuition, materials and the $500 basic exemption on the CRA's chart.</p>
    <h3>Where does a pension on a T4A go?</h3>
    <p>Box 016 goes on line 11500. An eligible amount may also support the pension income amount on line 31400. Splitting with a spouse uses Form T1032. The box already includes veterans' benefits reported under box 128.</p>
    <h3>When should the slip arrive?</h3>
    <p>By the last day of February after the year the payments were made. Guide RC4157 prints Sunday, February 28, 2027 as the filing due date for 2026 T4As, and a weekend or holiday moves a due date to the next business day.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4A}">Canada Revenue Agency: T4A slip, Statement of Pension, Retirement, Annuity, and Other Income, information for individuals</a>, reviewed December 10, 2026</li>
        <li><a href="${RC}">Canada Revenue Agency: guide RC4157, Deducting Income Tax on Pension and Other Income, and Filing the T4A Slip and Summary</a>, reviewed December 10, 2026</li>
        <li><a href="${SCH}">Canada Revenue Agency: line 13010, taxable scholarships, fellowships, bursaries, and artists' project grants</a>, reviewed December 10, 2026</li>
        <li><a href="${SE}">Canada Revenue Agency: lines 13499 to 14300, self-employment income, including Form T2125</a>, reviewed December 10, 2026</li>
        <li><a href="${SLIPS}">Canada Revenue Agency: tax slips, including how to handle a missing slip</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip: what every employment box means</a></li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a></li>
        <li><a href="/blog/side-hustle-taxes-canada/">Side-hustle tax</a></li>
        <li><a href="/blog/tuition-tax-credit-canada/">The tuition tax credit</a></li>
        <li><a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withholding</a></li>
        <li><a href="/blog/t5008-slip-cost-base-canada/">The T5008 slip</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital on T3 and T5 slips</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A fee slip and a bursary slip are two different lines.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through self-employment on the T1, the scholarship lines, and the slips employees and freelancers mix up. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t5-slip-explained-canada/">T5 slip: every box and where it goes</a> &middot; <a href="/blog/t4e-slip-explained-canada/">T4E slip: taxes on EI benefits and repayments</a> &middot; <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a> &middot; <a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a> &middot; <a href="/blog/side-hustle-taxes-canada/">Side-hustle taxes</a> &middot; <a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> &middot; <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withholding</a> &middot; <a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips</a> &middot; <a href="/blog/t3-slip-explained-canada/">T3 slip explained</a> &middot; <a href="/blog/t5018-contract-payments-slip-canada/">T5018 contract payments slip</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4aSlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4a-slip-explained-canada',
  title: 'T4A Slip Explained: Box 020, 048 and Other Income Codes',
  excerpt:
    'What a T4A slip reports in Canada: who issues it, where boxes 016, 020, 048 and 105 go on the return, the scholarship exemption, and the February filing deadline.',
  content,
});
