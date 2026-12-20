import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/taxes/forms-slips/';
const T2202 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t2202-tuition-enrolment-certificate.html';
const L323 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts.html';
const ETF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/eligible-tuition-fees.html';
const S11 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/completing-schedule-11.html';
const TR = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax advice. Box meanings, return lines, thresholds and dates are from the CRA pages cited in Sources, read December 20, 2026. Labelled example amounts are illustrations, not a real slip or receipt. Quebec reporting can differ. Talk to a tax professional about your own slips and return.`;

const content = `<div class="container">

<div class="hook">
    A tuition certificate can list several sessions, months and fee totals, and not every box is a number you enter on the return. <span class="highlight">The T2202 shows eligible tuition fees and months of enrolment, and the total in box 26 is the starting point for Schedule 11 and line 32300.</span> This page is in the <a href="${HUB}">CRA forms, lines and slips hub</a>.
</div>

<p>The T2202 is the Tuition and Enrolment Certificate, and its boxes run from the school type in box 11 to the total eligible tuition fees in box 26. For the 2026 tax year, you can rely on a T2202, or on forms TL11A, TL11C or TL11D for schools outside Canada, to claim eligible federal tuition amounts. This page follows the certificate itself; the tuition tax credit guide covers how much you can use.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Box 26 is the total eligible tuition fees for part-time and full-time sessions. Schedule 11 line 1 shows the eligible tuition fees paid as shown on the tax certificate.</li>
        <li>Boxes 21 and 22 show part-time and full-time months for a session, and boxes 24 and 25 show the totals.</li>
        <li>To qualify, the fees paid to attend each educational institution must be more than $100.</li>
        <li>Schedule 11 must be filed even if someone else paid the fees, and even if you have no tax to pay, so unused amounts can be carried forward.</li>
        <li>You may transfer a maximum of $5,000 of the current year's federal tuition amount, minus the amount used to reduce your own tax.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What the T2202 is</a></li>
        <li><a href="#boxes">Box by box</a></li>
        <li><a href="#eligible">Which fees are eligible</a></li>
        <li><a href="#schedule">From box 26 to Schedule 11</a></li>
        <li><a href="#transfer">Transfer and carry forward</a></li>
        <li><a href="#missing">Missing or wrong certificates</a></li>
        <li><a href="#example">A labelled certificate</a></li>
        <li><a href="#faq">FAQ</a></li>
    </ul>
</nav>

<h2 id="what">What is a T2202 Tuition and Enrolment Certificate?</h2>
<p>The T2202 is issued by an educational institution and reports the eligible tuition fees and enrolment months for a student. The CRA's list of tax slips includes the T2202 among the slips students may receive. The line 32300 page says that if you have not received one of the listed forms, you should contact your educational institution, and that the institution may instead issue an official tax receipt showing the eligible tuition fees paid for a calendar year.</p>
<p>The federal education and textbook amounts were eliminated in 2017. If you have eligible tuition amounts, and federal education and textbook amounts from a previous year that were not reported, the line 32300 page points to changing a tax return and obtaining a copy of your notice of assessment or reassessment. Changing a filed return is covered in <a href="/blog/change-tax-return-refile-t1-adj/">how to change your tax return</a>.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 box-by-box map of the T2202, showing which boxes are identifiers, which are enrolment months and which feed Schedule 11, plus a labelled certificate that follows box 26 through Schedule 11 line 1 and the $5,000 transfer limit.</div>

<h2 id="boxes">What does each box on the T2202 mean?</h2>
    <p>Each box identifies the school, the session, the months of enrolment or the eligible tuition fees, as the table shows.</p>
<div class="table-wrapper">
    <table>
        <caption>T2202 boxes as described on the CRA's T2202 page, read December 20, 2026.</caption>
        <thead>
            <tr><th>Box</th><th>What it shows</th><th>Used on the return?</th></tr>
        </thead>
        <tbody>
            <tr><td>Box 11</td><td>School type: 1 university, 2 college, 3 other post-secondary institution, 4 institution certified by ESDC, 5 flying school or club</td><td>Identifier</td></tr>
            <tr><td>Box 12</td><td>Flying school or club type, if attended</td><td>Identifier</td></tr>
            <tr><td>Box 13</td><td>Name of program or course</td><td>Identifier</td></tr>
            <tr><td>Box 14</td><td>Student number</td><td>Identifier</td></tr>
            <tr><td>Box 17</td><td>Social insurance number</td><td>Identifier</td></tr>
            <tr><td>Box 19</td><td>Start date of the session (yy/mm)</td><td>Enrolment period</td></tr>
            <tr><td>Box 20</td><td>End date of the session (yy/mm)</td><td>Enrolment period</td></tr>
            <tr><td>Box 21</td><td>Number of months part-time</td><td>Enrolment months</td></tr>
            <tr><td>Box 22</td><td>Number of months full-time</td><td>Enrolment months</td></tr>
            <tr class="highlight-row"><td>Box 23</td><td>Eligible tuition fees, part-time or full-time</td><td>Session fees</td></tr>
            <tr><td>Box 24</td><td>Total number of months part-time</td><td>Enrolment months</td></tr>
            <tr><td>Box 25</td><td>Total number of months full-time</td><td>Enrolment months</td></tr>
            <tr class="highlight-row"><td>Box 26</td><td>Total eligible tuition fees, part-time and full-time</td><td>Starting amount for Schedule 11</td></tr>
        </tbody>
    </table>
</div>
<p>The session rows show the start and end dates and the months for each session, with the eligible fees for that session in box 23. The totals summarize the certificate. Box 26 is the amount the page describes as the total eligible tuition fees for part-time and full-time sessions for the qualifying or specified educational program.</p>
<p>Box 12 uses its own codes for flying schools or clubs: 1 private pilot's licence, 2 commercial pilot's licence, 3 civil flying instructor rating, 4 helicopter category rating, 5 instrument rating and 6 other.</p>

<h2 id="eligible">Which fees count as eligible tuition fees?</h2>
<p>The <a href="${ETF}">eligible tuition fees page</a> says that, generally, fees paid for a course taken in 2026 at an educational institution in Canada qualify if the course was taken at a post-secondary educational institution, or at an institution certified by the Minister of Employment and Social Development Canada providing courses other than those designed for university credit, if the individual was developing or improving skills in an occupation and was 16 or older at the end of the year.</p>
<p>To qualify, the fees paid to attend each educational institution must be more than $100. If you attended two institutions, the amount on each tax certificate must be more than $100.</p>
<p>Eligible tuition fees include admission fees, charges for use of library or laboratory facilities, exemption fees, examination fees integral to a program of study, application fees if the student subsequently enrols in the institution, confirmation fees, charges for a certificate, diploma or degree, certain membership or seminar fees related to an academic program, mandatory computer service fees and academic fees.</p>
<p>You cannot claim the tuition amount if the fees were paid or reimbursed by your employer, or an employer of one of your parents, where the amount is not included in your or your parent's income; if they were paid by a federal, provincial or territorial job training program where the amount is not included in your income; or if they were paid under a federal program to help athletes where the payment has not been included in income.</p>
<p>Examination fees for an occupational, trade or professional examination required to get a professional status recognized by statute, or to be licensed or certified as a tradesperson, may be eligible if they are more than $100. Ancillary fees exceeding $250 paid for such an examination are not eligible unless required of all individuals taking the examination. The <a href="/blog/canada-training-credit-canada/">Canada Training Credit</a> is claimed on the same Schedule 11.</p>

<h2 id="schedule">How does the T2202 flow to Schedule 11 and line 32300?</h2>
<p>The <a href="${S11}">Schedule 11 page</a> says you must complete and file Schedule 11, Federal Tuition Amount and Canada Training Credit, with your return, even if someone else paid your fees. Line 1 of Schedule 11 shows the eligible tuition fees paid as shown on your tax certificate. Line 9 is unused amounts from previous years shown on last year's notice of assessment or reassessment. The amount from line 17 is entered on line 32300 of the return.</p>
<p>Even if you have no tax to pay, you file the return and a completed Schedule 11 so the CRA can update its records with unused amounts available to carry forward. If filing on paper, attach Schedule 11 but do not include other supporting documents for the amount claimed. If filing electronically, keep documents in case the CRA asks to see them.</p>
<p>Depending on the province or territory of residence, a provincial or territorial Schedule (S11) may be needed to calculate provincial transfer or carry forward amounts.</p>

<h2 id="transfer">How much can be transferred or carried forward?</h2>
<p>The <a href="${TR}">transfer or carry forward page</a> says you must first claim your current year's eligible tuition fees and unused amounts carried forward on your own return, even if someone else paid the fees. The amount you must use is equal to the credit required to reduce the taxes you owe, as calculated on Schedule 11.</p>
<p>You may transfer a maximum of $5,000 of the current year's federal tuition amount, minus the amount you used to reduce your tax payable. You can transfer all or part to your spouse or common-law partner, to your spouse's or common-law partner's parent or grandparent, or to your parent or grandparent. To designate the transfer, fill out the second box on the back of the T2202, or the relevant part of TL11A or TL11C.</p>
<p>You cannot transfer to a parent or grandparent if your spouse or common-law partner claims the spouse or common-law partner amount on line 30300 or amounts transferred from spouse or common-law partner on line 32600. If you transfer to a spouse or common-law partner, they fill out federal Schedule 2.</p>
<p>You can carry forward current year's unused federal tuition fees that you did not transfer, and you must claim the carry forward in the first year you have to pay income tax. If you carry forward an amount, you will not be able to transfer that amount to anyone in the future.</p>

<h2 id="missing">What if the T2202 is missing or looks wrong?</h2>
<p>The line 32300 page says to contact your educational institution if you have not received one of the listed forms. The CRA's <a href="${SLIPS}">tax slips page</a> says most slips are sent by the end of February, and that if a slip is missing you can ask the issuer, get it from the CRA after the issuer sends it, or estimate income. Check that box 26 matches the sessions listed, and that the fees were not paid or reimbursed in one of the situations where the amount cannot be claimed.</p>

<h2 id="example">What does a labelled T2202 look like?</h2>
<p>The amounts below are an illustration, not a real certificate. The rules are from the CRA pages read December 20, 2026. The arithmetic is this page's own.</p>
<div class="example-box">
    <strong>Example:</strong> a labelled T2202 for a student at a university (box 11 indicator 1), with two sessions in the year.
    <ul>
        <li>Session one: box 22 shows 4 full-time months, and box 23 shows $3,200 of eligible tuition fees.</li>
        <li>Session two: box 22 shows 4 full-time months, and box 23 shows $3,000 of eligible tuition fees.</li>
        <li>Box 25, total full-time months: 4 + 4 = 8. Box 26, total eligible tuition fees: $3,200 + $3,000 = $6,200.</li>
        <li>The $6,200 is more than $100, so the $100 threshold for that institution is met.</li>
        <li>Schedule 11 line 1 shows $6,200. If the student needs only $2,000 of the current year's federal tuition amount to reduce their own tax to zero, the unused amount is $6,200 − $2,000 = $4,200, which is below the $5,000 transfer maximum, so up to $4,200 could be transferred if the recipient can use it.</li>
    </ul>
</div>
<p>If the unused amount were larger than $5,000, only $5,000 of the current year's federal tuition amount could be transferred, and the rest could be carried forward. The credit value of the tuition amount depends on the lowest federal rate, which is explained in the tuition tax credit guide.</p>

<h2 id="check">How do you check the T2202 against your own records?</h2>
<p>Start with the identification boxes. Box 11 is a one-digit school type: 1 university, 2 college, 3 other education institution providing courses at a post-secondary school level, 4 institution certified by the Minister of Employment and Social Development Canada, and 5 flying school or club. If box 11 is 5, box 12 shows the flying school or club type, such as 1 for a private pilot's licence or 2 for a commercial pilot's licence. Box 13 names the program or course, and box 14 is the student number.</p>
<p>Then check the sessions. Boxes 19 and 20 give the start and end dates of each session as a two-digit year and month. Boxes 21 and 22 give the part-time and full-time months for the session, and box 23 gives the eligible tuition fees for that session. Boxes 24 and 25 total the part-time and full-time months, and box 26 totals the eligible tuition fees for part-time and full-time sessions. The months matter for credits that depend on enrolment, such as the Canada Training Credit, which is calculated on Schedule 11.</p>
<p>Compare box 26 with the fees you actually paid for the calendar year, not the academic year. The eligible tuition fees page says the official tax receipt or form from the institution indicates the eligible tuition fees paid for that calendar year. If your employer, a parent's employer, a government job training program or a federal athlete program paid or reimbursed the fees and the amount was not included in income, the tuition amount cannot be claimed even if it appears on the certificate.</p>
<p>If you studied outside Canada, or paid fees to a foreign institution, the certificate may be a TL11 form rather than a T2202. The transfer page refers to the relevant part of TL11A or TL11C for designating a transfer. Eligible fees paid to Canadian institutions go on line 1 of Schedule 11, and eligible fees paid to foreign institutions go on line 7.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Which T2202 box is the total eligible tuition?</h3>
<p>Box 26, total eligible tuition fees, part-time and full-time.</p>
<h3>Do I have to file Schedule 11 if someone else paid my tuition?</h3>
<p>Yes. The Schedule 11 page says you must file it even if someone else paid your fees.</p>
<h3>What is the minimum fee to claim tuition?</h3>
<p>The fees paid to attend each educational institution must be more than $100.</p>
<h3>How much tuition can I transfer?</h3>
<p>A maximum of $5,000 of the current year's federal tuition amount, minus the amount used to reduce your own tax payable.</p>
<h3>Can I transfer tuition I carried forward?</h3>
<p>No. If you carry forward an amount, you will not be able to transfer that amount to anyone in the future.</p>
<h3>What if my school issued a receipt instead of a T2202?</h3>
<p>The line 32300 page says an educational institution may instead issue an official tax receipt showing eligible tuition fees paid for a calendar year.</p>
<h3>Are education and textbook amounts still on the T2202?</h3>
<p>The federal education and textbook amounts were eliminated in 2017.</p>

    <p>Other slip and receipt guides in this batch: <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a> &middot; <a href="/blog/rrsp-contribution-receipt-explained-canada/">RRSP Contribution Receipt Explained: Periods, Line 24500 and Line 20800</a>.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${T2202}">CRA: T2202 Tuition and Enrolment Certificate</a>, reviewed December 20, 2026</li>
    <li><a href="${L323}">CRA: Line 32300, your federal tuition amount</a>, reviewed December 20, 2026</li>
    <li><a href="${ETF}">CRA: Eligible tuition fees</a>, reviewed December 20, 2026</li>
    <li><a href="${S11}">CRA: Completing Schedule 11</a>, reviewed December 20, 2026</li>
    <li><a href="${TR}">CRA: Transfer or carry forward amount</a>, reviewed December 20, 2026</li>
    <li><a href="${SLIPS}">CRA: Tax slips</a>, reviewed December 20, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/tuition-tax-credit-canada/">Tuition tax credit in Canada</a></li>
    <li><a href="/blog/canada-training-credit-canada/">Canada Training Credit</a></li>
    <li><a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200</a></li>
    <li><a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a></li>
</ul>

<div class="cta-section">
    <p><strong>Tuition is one of the credits worth checking before you file.</strong></p>
    <p>The 2026 Tax Guide walks through credits, deductions and slips for your return.</p>
    <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
</div>

<p><strong>Related:</strong> <a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> &middot; <a href="/blog/canada-training-credit-canada/">Canada Training Credit</a> &middot; <a href="/blog/lifelong-learning-plan-llp-canada/">Lifelong Learning Plan</a> &middot; <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a> &middot; <a href="/blog/rrsp-contribution-receipt-explained-canada/">RRSP Contribution Receipt Explained: Periods, Line 24500 and Line 20800</a></p>

${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t2202TuitionEnrolmentCertificateCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't2202-tuition-enrolment-certificate-canada',
  title: 'T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers',
  excerpt:
    'The T2202 shows eligible tuition fees and months of enrolment. What each box means, how box 26 flows to Schedule 11 and line 32300, and how much can be transferred or carried forward.',
  content,
});
