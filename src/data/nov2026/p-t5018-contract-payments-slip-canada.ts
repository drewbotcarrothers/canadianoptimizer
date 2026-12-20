import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/taxes/forms-slips/';
const T5018 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/completing-filing-information-returns/t5018-slip-statement-contract-payments.html';
const WHEN = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/when-to-file.html';
const SUM = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/completing-filing-information-returns/t5018-summary-statement-contract-payments.html';

const disclaimer = `General education, not tax advice. Box meanings, return lines, thresholds and dates are from the CRA pages cited in Sources, read December 20, 2026. Labelled example amounts are illustrations, not a real slip or receipt. Quebec reporting can differ. Talk to a tax professional about your own slips and return.`;

const content = `<div class="container">

    <div class="hook">
        A T5018 is issued by a construction contractor to report payments to subcontractors. <span class="highlight">It is required when construction is more than 50% of the payer's business income and payments to a Canadian resident subcontractor were more than $500, not including GST/HST, but box 22 itself includes GST/HST and PST.</span> The slip sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T5018 slip, the Statement of Contract Payments, identifies the total contract payments a contractor made to a recipient in a calendar year or fiscal period. The reporting requirement is part of the CRA's effort to promote compliance in the construction industry. A subcontractor who receives one has a record of what the contractor reported paying them, and a contractor may have to file it.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The payer must issue a T5018, or provide a listing, if all three conditions apply: construction is more than 50% of its primary source of business income, payments were to Canadian resident subcontractors for construction services, and total payments to a subcontractor in the calendar year were more than $500, not including GST/HST.</li>
            <li>Box 20 is the period ending. Box 22 is construction subcontractor payments, including GST/HST and PST where applicable. Box 24 is the recipient's program account number or SIN.</li>
            <li>Payments to non-resident subcontractors are reported on a T4A-NR slip. If construction is not the payer's primary source of business income, a T4A slip is used.</li>
            <li>Payments for goods only are not reported on a T5018.</li>
            <li>The T5018 return is due 6 months after the end of the reporting period chosen by the payer.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the T5018 is</a></li>
            <li><a href="#when">When a contractor must issue it</a></li>
            <li><a href="#boxes">Boxes 20, 22 and 24</a></li>
            <li><a href="#report">What is and is not reported</a></li>
            <li><a href="#received">If you received a T5018</a></li>
            <li><a href="#deadline">Filing deadline</a></li>
            <li><a href="#example">Labelled examples</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T5018 Statement of Contract Payments?</h2>
    <p>It is an information slip for construction contract payments. The CRA page says it identifies the total contract payments made to a recipient by a contractor in a calendar year or fiscal period. The payer can be an individual, partnership, trust or corporation involved in construction activities. A contractor can issue slips or provide a listing or printout with the same information.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 explanation that separates the $500 test, which excludes GST/HST, from box 22, which includes GST/HST and PST, sets out the three conditions together, and uses labelled payment amounts and the CRA's own joint-cheque example to show who reports which payment.</div>

    <h2 id="when">When must a contractor issue a T5018?</h2>
    <p>The payer must issue a T5018 slip or provide a listing if all of the following apply:</p>
    <ul>
        <li>Its primary source of business income is more than 50% from construction activities.</li>
        <li>Payments were made to Canadian resident subcontractors for construction services performed inside or outside Canada.</li>
        <li>The total of all payments in the calendar year to a subcontractor was more than $500, not including GST/HST.</li>
    </ul>
    <p>The primary source of business income is considered to be construction if more than 50% of a business's income-earning activities are construction. Some businesses have significant construction done for them or by them, but construction is not their principal business, so they do not have to report under the contract payment reporting system. The CRA's example is a natural gas company that does large amounts of construction to install pipelines; its principal business is gas transmission, so it is not required to report, although the CRA will accept the T5018 return if the company sends it.</p>
    <p>The CRA lists common construction activities such as electrical work, plumbing, drywalling, roofing, painting and decorating, excavating and grading, and insulation work. Heavy equipment rental with an operator is a construction activity; without an operator, it is just rental. Structures include personal homes, apartment buildings, highways and pipelines. Planes, satellites and ships are not considered structures or surface or sub-surface construction.</p>

    <h2 id="boxes">What do boxes 20, 22 and 24 show?</h2>
    <p>The slip has three numbered boxes, and box 22 is the one that includes GST/HST and PST where applicable.</p>
    <div class="table-wrapper">
        <table>
            <caption>T5018 slip boxes from the CRA T5018 slip page, read December 20, 2026.</caption>
            <thead>
                <tr><th>Box</th><th>What it shows</th></tr>
            </thead>
            <tbody>
                <tr><td>Box 20</td><td>For the period ending: the last day of the payer's reporting period in which the payment was made</td></tr>
                <tr class="highlight-row"><td>Box 22</td><td>Construction subcontractor payments: total payments to the subcontractor during the period, including GST/HST and PST where applicable</td></tr>
                <tr><td>Box 24</td><td>Recipient's program account number or social insurance number</td></tr>
            </tbody>
        </table>
    </div>
    <p>The slip also shows the recipient's business name and address, the payer's name, and the payer's program account number. The payer enters its account number on its own copy and the copy sent to the CRA only, not on the copies given to the contractors. If a subcontractor was paid through bartering, the fair market value of the bartered goods or services forms part or all of the amount reported.</p>
    <p>The $500 test and box 22 use different amounts. The test excludes GST/HST. Box 22 includes GST/HST and PST where applicable. A subcontractor comparing box 22 with its own invoices should expect the slip amount to be higher than the pre-tax payments when tax was charged.</p>

    <h2 id="report">What is reported, and what is not?</h2>
    <p>Payments to resident subcontractors for construction services are reported, while payments to non-residents, payments for goods only, and payers whose main business is not construction are handled differently.</p>
    <div class="table-wrapper">
        <table>
            <caption>What to report on a T5018, from the CRA T5018 slip page read December 20, 2026.</caption>
            <thead>
                <tr><th>Payment</th><th>Treatment</th></tr>
            </thead>
            <tbody>
                <tr><td>Payments to resident subcontractors for construction services, inside or outside Canada</td><td>Report</td></tr>
                <tr><td>Amounts paid or credited by cheque, cash, barter, or offset against an amount owing</td><td>Report</td></tr>
                <tr><td>Payments to non-resident subcontractors</td><td>Do not report on T5018; use T4A-NR</td></tr>
                <tr><td>Construction is not the payer's primary source of business income</td><td>Use T4A</td></tr>
                <tr><td>Payments for goods only</td><td>Do not report</td></tr>
            </tbody>
        </table>
    </div>
    <p>If a subcontractor also performs services as an employee, the employment income should be reported on a T4 and the subcontract work on a T5018. T4 boxes are covered in <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a>, and T4A boxes in <a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a>.</p>
    <p>Contractors sometimes write a cheque in the name of multiple subcontractors so that a subcontractor's sub-trades are paid. Contractors report only on subcontractors they deal with directly. In the CRA's example, ABC General Contractor Inc. contracts with XYZ Drywallers Ltd., which has part of the work done by MNOP Plasters Inc. XYZ owes MNOP $1,000, and ABC writes a cheque to both XYZ and MNOP for $1,000. ABC reports the $1,000 as a payment to XYZ, and XYZ reports the $1,000 as a payment to MNOP.</p>
    <p>Amounts are reported for the year in which they are paid, in dollars and cents, and in Canadian dollars even if paid in another currency. Negative amounts are not shown to correct previous years.</p>

    <h2 id="received">What should a subcontractor do with a T5018?</h2>
    <p>The CRA slip page is written for the payer, and it does not assign box 22 to a line on the recipient's return. Treat the slip as a record of payments the contractor reported, and compare it with your own invoices and books. Business income is reported on the self-employment part of the return. Because box 22 includes GST/HST and PST where applicable, a difference between box 22 and your revenue before tax is not by itself an error. Keep the slip with your records. If the slip is wrong, ask the contractor to correct it; the CRA page points to corrections after filing.</p>
    <p>If you did not fill out a T5018, the CRA says the payer must send a listing or printout of all payments to subcontractors, line by line, with the information required on the slip, plus summary information and the signature of an authorized person. A subcontractor may therefore receive the information in a listing rather than on a slip.</p>

    <h2 id="deadline">When is the T5018 return due?</h2>
    <p>The <a href="${WHEN}">CRA's when-to-file page</a> says T5018 returns are due 6 months after the end of the reporting period, calendar year or fiscal period, chosen by the payer. A payer can choose a calendar year or its fiscal period. The <a href="${SUM}">T5018 Summary page</a> says a separate summary is filed for each payroll account, and the totals on the summary have to agree with the totals of the slips for that payroll account. If there are no amounts to report on a T5018 slip or summary, that page says there is no need to send either form.</p>

    <h2 id="example">What do labelled T5018 examples look like?</h2>
    <p>These are illustrations, except the joint-cheque example, which is the CRA's. The payment amounts are not from a real slip, and the arithmetic is this page's own.</p>
    <div class="example-box">
        <strong>Example:</strong> Labelled construction payments.
        <ul>
            <li>Below the threshold: a contractor whose primary business is construction pays a resident subcontractor $480 before GST/HST during the year. The total is not more than $500, so the $500 condition is not met for that subcontractor.</li>
            <li>Above the threshold: the same contractor pays another resident subcontractor $500 + $40 = $540 before GST/HST. The total is more than $500, so a slip is required if the other conditions apply.</li>
            <li>Box 22: payments of $540 plus GST/HST of $70.20 are $610.20. Box 22 includes the tax, so it shows $610.20, while the $500 test uses $540.</li>
            <li>Goods only: a supplier delivers materials and does no construction service. Payments for goods only are not reported on a T5018.</li>
            <li>Joint cheque, CRA example: ABC reports $1,000 to XYZ, and XYZ reports $1,000 to MNOP.</li>
        </ul>
    </div>

    <h2 id="summary">What does the T5018 Summary report?</h2>
<p>The <a href="${SUM}">T5018 Summary page</a> says the summary represents the total of the information reported on all of the T5018 slips prepared for each recipient. A separate summary is filed for each payroll account, and its totals have to agree with the totals of the slips for that account. Line 80 is the total number of T5018 slips filed, and line 82 is the total construction subcontractor payments. All amounts are reported in Canadian dollars, even if paid in another currency. The summary is not used to change an address.</p>
<p>If a payer has multiple payroll accounts, it files a separate T5018 return for each payroll account, based on the account the payments were made from. The slip guidelines also say not to show negative dollar amounts to change previous years, to leave a box blank if it has no value rather than entering "nil" or "N/A", not to change box headings, and not to enter hyphens, dashes or dollar signs.</p>

<h2 id="activities">Which activities count as construction?</h2>
<p>The CRA lists common construction activities, including air conditioning work, asphalt paving, concrete pouring and finishing, demolition, drywalling, electrical work, excavating and grading, insulation work, masonry, painting and decorating, plumbing, roofing and shingling, siding, and water well drilling. Heavy equipment rental with an operator is a construction activity; if there is no operator, it is just rental and not a construction activity. Structures and surface or sub-surface construction include apartment buildings, personal homes and residences, highways, streets and bridges, gas and oil pipelines, and waterworks and sewage systems. Planes, satellites and ships are not included.</p>
<p>Subcontractors who also work as employees receive both kinds of slips: the employment income on a T4 and the subcontract work on a T5018. A subcontractor who is registered for GST/HST may see the program account number in box 24 rather than a SIN. GST/HST registration itself is covered in <a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration and the small supplier threshold</a>.</p>

<h2 id="contractor-check">How can a contractor check whether a T5018 is required?</h2>
<p>Work through the three conditions in order. First, is construction more than 50% of the business's income-earning activities? If not, the CRA says to use a T4A slip for payments that would otherwise be reported. Second, were the payments made to Canadian resident subcontractors for construction services? Payments to non-residents go on a T4A-NR slip, and payments for goods only are not reported. Third, was the total paid to that subcontractor in the calendar year more than $500, not including GST/HST? If all three apply, issue a T5018 slip or provide a listing.</p>
<p>Then check the amount in box 22. It is the total paid to the subcontractor during the period, including GST/HST and PST where applicable, and it includes the fair market value of bartered goods or services. Report amounts for the year in which they were paid. If a cheque was written to more than one subcontractor, report only the subcontractor you deal with directly.</p>

<h2 id="faq">Frequently asked questions</h2>
    <h3>Who issues a T5018?</h3>
    <p>A contractor, which can be an individual, partnership, trust or corporation, whose primary source of business income is more than 50% from construction, when the other conditions apply.</p>
    <h3>What is the $500 threshold?</h3>
    <p>Total payments to a subcontractor in the calendar year must be more than $500, not including GST/HST.</p>
    <h3>Does box 22 include GST/HST?</h3>
    <p>Yes. Box 22 includes GST/HST and PST where applicable.</p>
    <h3>Are payments to non-resident subcontractors on a T5018?</h3>
    <p>No. They are reported on a T4A-NR slip.</p>
    <h3>When is the T5018 due?</h3>
    <p>Six months after the end of the reporting period chosen by the payer.</p>
    <h3>Is a T5018 the same as a T4A?</h3>
    <p>No. If construction is not the payer's primary source of business income, the CRA says to use a T4A slip instead.</p>

    <p>Other slip and receipt guides in this batch: <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a> &middot; <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T5018}">CRA: T5018 slip, Statement of Contract Payments</a>, reviewed December 20, 2026</li>
        <li><a href="${WHEN}">CRA: When to file information returns</a>, reviewed December 20, 2026</li>
        <li><a href="${SUM}">CRA: T5018 Summary, Statement of contract payments</a>, reviewed December 20, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a></li>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
        <li><a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200 explained</a></li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and the self-employed</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Contract payments are business income that still has to be reported.</strong></p>
        <p>The 2026 Tax Guide walks through slips, self-employment income and deductions.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a> &middot; <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a> &middot; <a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200</a> &middot; <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a> &middot; <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t5018ContractPaymentsSlipCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't5018-contract-payments-slip-canada',
  title: 'T5018 Statement of Contract Payments: Who Issues It and Box 22',
  excerpt:
    'A T5018 reports construction contract payments to subcontractors. The three conditions, the $500 test that excludes GST/HST, why box 22 includes tax, and the filing deadline.',
  content,
});
