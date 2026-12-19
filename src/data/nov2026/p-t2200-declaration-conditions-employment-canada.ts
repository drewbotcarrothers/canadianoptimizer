import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/taxes/forms-slips/';
const FORM = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2200.html';
const PDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2200/t2200-lp-25e.pdf';
const L229 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses.html';
const HOME = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/how-claim.html';
const T2200S = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2200s.html';

const disclaimer = `General education, not tax advice. The requirement that the employer complete Form T2200, and the list of 2025 and earlier forms, are from the CRA T2200 page read December 19, 2026. The 2025 form questions, including the home-office questions and the statement that the employee keeps the form rather than filing it, are from the 2025 large-print T2200, read the same day. Motor-vehicle and home-office conditions, and the statement that T2200S applied only for 2020, 2021 and 2022, are from the line 22900 page and the home-office claim page, read the same day. The archived T2200S page was read the same day. The illustration expense amounts are not a real claim. The line 22900 page also prints vehicle ceiling amounts for a stated year; those ceilings are not used in the illustration. Talk to a tax professional about your own employment expenses.`;

const content = `<div class="container">

    <div class="hook">
        Form T2200 is not a deduction. <span class="highlight">It is the employer's declaration that the job required you to pay expenses, and Form T777 is where the claim is calculated.</span> The form sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>Form T2200 is completed by the employer so the employee can deduct employment expenses. The <a href="${FORM}">CRA form page</a> says the employer must complete it. The employee keeps it and does not file it. For 2025, qualifying claims use Form T777, and the allowable total goes on line 22900.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>If the employer answers no to the first question, that the contract did not require the employee to pay expenses, the employee is not entitled to claim employment expenses and the employer does not answer the rest.</li>
            <li>Home-office questions ask whether the employee was required to use part of the home, whether more than 50 percent of the time was worked there for at least four consecutive weeks, and whether the space was used regularly for in-person meetings.</li>
            <li>Motor-vehicle expenses need a T2200 kept with the records, a requirement to pay the expenses, and no non-taxable allowance, unless the expenses exceed a reasonable allowance.</li>
            <li>Form T2200S was the shorter COVID-era form for 2020, 2021 and 2022. The CRA page says it is no longer current. For later years, including 2025, the form is T2200.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who needs a T2200</a></li>
            <li><a href="#sign">Employer sign-off</a></li>
            <li><a href="#unlock">What the form unlocks</a></li>
            <li><a href="#home">Home office</a></li>
            <li><a href="#vehicle">Vehicle and supplies</a></li>
            <li><a href="#s">T2200 versus T2200S</a></li>
            <li><a href="#example">A labelled claim</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who needs Form T2200?</h2>
    <p>An employee who wants to deduct employment expenses that the Income Tax Act allows only when the employment contract required the employee to pay them. The <a href="${PDF}">2025 form</a> starts with that question. A yes answer, even if some expenses were reimbursed, leads to the rest of the form. A no answer stops the claim. Salaried employees, commission employees and people who work from home can all need the form. The form does not itself calculate the deduction.</p>
    <p>The broader list of employee deductions is on <a href="/blog/tax-deductions-employees/">tax deductions for employees</a>. The home-office calculation is on <a href="/blog/home-office-expenses-employees-canada/">home office expenses for employees</a>. This page is the declaration: who signs it, what it unlocks, and what it does not replace.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 walkthrough of the 2025 T2200 questions, the T777 link to line 22900, and the archived status of T2200S, plus a labelled claim that keeps a reimbursed amount out of the deduction.</div>

    <h2 id="sign">Who signs the form, and is it filed?</h2>
    <p>The employer completes and signs it. The CRA's home-office page says it is up to the employer to decide who is authorized to sign. The employee keeps the signed form. The 2025 form says it is not filed with the return. If the CRA reviews the claim, the form is part of the records. A missing form is a common reason a claim fails, even when the expenses were real.</p>
    <p>The employer is declaring conditions of employment, not approving the dollar claim. An employer can refuse to sign if the conditions were not required. An employee cannot complete the employer section. If the employer will not sign and the contract did require the expenses, that is a conversation to have with the employer and, if needed, a tax professional. This page does not say the CRA will accept an unsigned form.</p>

    <h2 id="unlock">What expenses can a T2200 unlock?</h2>
    <p>The <a href="${L229}">line 22900 page</a> covers employment expenses claimed on Form T777. The allowable total from T777 goes on line 22900. The page lists motor vehicle expenses, travelling expenses, and home-office expenses for employees who meet the conditions. Commission employees have additional expense rules, and the T2200 asks whether the employee was paid wholly or partly by commission.</p>
    <div class="table-wrapper">
        <table>
            <caption>What the 2025 T2200 asks, and the claim it supports. Sources: the 2025 T2200 and the line 22900 page, read December 19, 2026.</caption>
            <thead>
                <tr><th>Form question</th><th>What it unlocks</th><th>What still has to be true</th></tr>
            </thead>
            <tbody>
                <tr><td>Contract required the employee to pay expenses</td><td>The rest of the form</td><td>A no answer ends the employment-expense claim</td></tr>
                <tr><td>Supplies, cell phone, office away from the workplace, assistant</td><td>Those expenses on T777, if not reimbursed</td><td>Receipts, and no deduction for a reimbursed amount</td></tr>
                <tr class="highlight-row"><td>Required to use part of the home for work</td><td>Work-space-in-the-home expenses</td><td>The workspace tests on the form, and the T777 calculation</td></tr>
                <tr><td>Required to pay motor-vehicle expenses</td><td>Vehicle expenses on T777</td><td>Kilometre records, and the allowance rules</td></tr>
                <tr><td>Reimbursement</td><td>Nothing, for the reimbursed portion</td><td>Only the unreimbursed amount can be claimed</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="home">What does the T2200 ask about a home office?</h2>
    <p>Question 4 asks whether the employee was required to use part of the home for work. The form notes that this does not have to be in the written contract and may be a written or verbal agreement. If yes, the employer answers whether the employee worked more than 50 percent of the time from that space for at least four consecutive weeks in the year, and whether the space was used regularly and continually for in-person meetings with clients or other people.</p>
    <p>The <a href="${HOME}">home-office claim page</a> says the detailed method uses Form T777 and a signed T2200. The temporary flat-rate method and Form T2200S belonged to 2020, 2021 and 2022. For a 2025 claim, do not use the archived short form. The workspace percentage, the expenses a renter can claim, and the expenses an owner can claim are on the home-office guide. This page does not repeat that calculation.</p>

    <h2 id="vehicle">What does the form do for a vehicle or supplies?</h2>
    <p>The line 22900 page says motor-vehicle expenses can be deducted only if several conditions are met, including that the contract required the employee to pay those expenses, that the employee did not receive a non-taxable allowance, and that a completed T2200 is kept with the records. Driving between home and the regular workplace is personal use. A log of employment kilometres supports the employment percentage. Supplies and a cell phone follow the same pattern: the contract required the cost, the amount was not reimbursed, and the T2200 supports the claim.</p>
    <p>An allowance based only on a reasonable per-kilometre rate is generally non-taxable, and the page says the employee then cannot deduct the vehicle expenses unless the expenses exceed the allowance and the other conditions are met. A taxable allowance is a different fact. The T4 may show the allowance. The T2200 does not replace the T4.</p>

    <h2 id="s">How is T2200 different from T2200S?</h2>
    <p>The <a href="${T2200S}">T2200S page</a> is marked archived. It says the form declared conditions of employment for working at home due to COVID-19, and that it is no longer current. Previous versions listed on that page are 2020 and 2021. The home-office pages also refer to 2022. For a 2025 return, the current declaration is Form T2200. Using an old T2200S for a later year is the wrong form, even if the employee still works from home.</p>

    <h2 id="example">What does a labelled claim leave out?</h2>
    <p>The illustration leaves out the reimbursed portion of the supplies. Only the unreimbursed amount, plus the labelled home-office result, is carried toward line 22900, and only with a signed T2200.</p>
    <div class="example-box">
        <strong>Example: illustration supplies and home-office costs for 2025</strong>
        <div class="example-calculation">
            <div class="line"><span>Supplies the contract required</span><span>$420</span></div>
            <div class="line"><span>Employer reimbursement</span><span>$120</span></div>
            <div class="line"><span>Unreimbursed supplies</span><span>$300</span></div>
            <div class="line"><span>Illustration home-office amount from T777</span><span>$780</span></div>
            <div class="line total"><span>Illustration amount toward line 22900</span><span>$1,080</span></div>
        </div>
        <p>$300 is $420 minus $120. $1,080 is $300 plus $780. The $780 is a labelled result, not a workspace calculation. The home-office guide shows how a percentage is built. Without a signed T2200, this illustration claim is not supported. The reimbursement is left out because the form asks the employer to report reimbursed expenses.</p>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong> A T2200 signed for a year when the employee chose to work from home, without a requirement to do so, does not match the form's question. The form asks what the employment required. A preference is not the same declaration.
    </div>

    <h2>How do you get and keep the form?</h2>
    <p>Ask the employer for the current-year T2200, check the yes-or-no answers against the contract, calculate the claim on Form T777, and keep the signed form with the receipts. Do not mail it unless the CRA asks.</p>
    <ol>
        <li>Ask the employer for the T2200 for the tax year, using the current form for that year.</li>
        <li>Check that the yes-or-no answers match the contract and any home-office agreement.</li>
        <li>Calculate the claim on Form T777. Do not write the claim on the T2200.</li>
        <li>Subtract reimbursements.</li>
        <li>Enter the T777 total on line 22900.</li>
        <li>Keep the T2200, T777, receipts and kilometre log. Do not mail the T2200 unless the CRA asks.</li>
    </ol>
    <ul class="checklist">
        <li>Current-year T2200 signed by the employer.</li>
        <li>T2200S not used for 2025.</li>
        <li>Reimbursed amounts removed.</li>
        <li>Home-office percentage calculated on the home-office guide, not guessed.</li>
        <li>Vehicle log kept if vehicle expenses are claimed.</li>
    </ul>
    <div class="example-box">
        <strong>Example: script for the employer</strong>
        <p>"Please complete Form T2200 for [tax year]. The contract required me to pay [supplies / vehicle / home office]. I am not asking you to approve the dollar claim. I will calculate that on Form T777 and keep both forms."</p>
    </div>

    <h2>What records sit beside the form?</h2>
    <p>The T2200 supports the claim. The receipts prove the amount. For a vehicle, the kilometre log separates employment driving from personal driving, including the trip between home and the regular workplace. For a home office, the workspace measurement and the household bills support the percentage. For supplies, the receipt and the employment purpose are the record. The CRA can ask for these even though the T2200 itself is not filed.</p>
    <p>Commission employees should read the commission questions on the form before assuming the salaried home-office rules are the whole claim. The form asks whether pay was wholly or partly by commission, the amount, and whether a business development account exists. Commission claims can include expenses a salaried employee cannot claim, and they still need the declaration where the form requires it. The self-employed rules do not apply merely because part of the pay is commission. The person is still an employee.</p>
    <p>A change of employer during the year can mean two T2200 forms. Each employer declares the conditions for the period of that employment. Expenses from the first job are not supported by the second employer's form. Keep the periods separate on the T777 working papers.</p>
    <p>Quebec employees may also have a provincial employment-expense form. The federal T2200 does not replace a Quebec requirement. This page does not describe the Quebec form. Ask the employer which forms the province requires for the same year.</p>
    <div class="tip-box">
        <strong>Pro tip:</strong> Ask for the T2200 before the filing deadline, not after the CRA writes. Employers often need payroll or human resources to confirm the conditions, and that takes longer than downloading the blank form.
    </div>
    <p>If the CRA denies the claim because the form was missing, the signed form and the receipts are the documents for a later review or objection. Recreating a form after the fact is weaker than keeping the one signed for that year. Store it with the return records for the retention period the <a href="/blog/tax-record-keeping/">tax record-keeping guide</a> describes. A T4 can show a taxable allowance that changes the vehicle claim, so keep that slip with the form as well; the boxes are on the <a href="/blog/t4-slip-explained-canada/">T4 slip page</a>.</p>
    <p>The form is annual. A T2200 for 2024 does not support a 2025 claim. Download the form for the year of the return. The CRA page lists prior-year versions separately from the 2025 form.</p>
    <p>Employment expenses reduce employment income. They are not a credit. The value depends on the person's tax rate, which this page does not calculate. A claim that is not allowed is removed on assessment, and interest can apply to the unpaid tax. Getting the declaration and the calculation right is cheaper than repairing the claim later.</p>

    <h2>Frequently asked questions</h2>
    <h3>Who completes Form T2200?</h3>
    <p>The employer. The CRA form page says the employer must complete it so the employee can deduct employment expenses. The employee keeps the signed form.</p>
    <h3>Do I file the T2200 with my return?</h3>
    <p>No. The 2025 form says the employee does not have to file it, and must keep it in case the CRA asks to see it.</p>
    <h3>What does the T2200 unlock?</h3>
    <p>It supports employment-expense claims on Form T777, including qualifying home-office, vehicle, travel and supply expenses. The allowable total goes on line 22900. The form is not itself the deduction.</p>
    <h3>Can I use Form T2200S for 2025?</h3>
    <p>No. The CRA page says T2200S is archived and no longer current. It was used for working at home due to COVID-19. A 2025 claim uses Form T2200.</p>
    <h3>What if my employer reimbursed the expenses?</h3>
    <p>You cannot deduct the reimbursed amount. The form asks the employer to report reimbursements. Claim only the unreimbursed portion that the other conditions allow.</p>
    <h3>Is a home office deductible just because I worked from home?</h3>
    <p>No. The form asks whether the employee was required to use part of the home, and it asks the 50 percent and meeting questions. The home-office guide explains the detailed calculation.</p>
    <h3>When should I ask a tax professional?</h3>
    <p>Ask when the employer refuses to sign, when commission expenses are involved, when a vehicle allowance was paid, or when the CRA has questioned a prior claim. This page does not decide a file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FORM}">CRA: Form T2200</a>, reviewed December 19, 2026</li>
        <li><a href="${PDF}">CRA: T2200 large print, 2025</a>, reviewed December 19, 2026</li>
        <li><a href="${L229}">CRA: line 22900 other employment expenses</a>, reviewed December 19, 2026</li>
        <li><a href="${HOME}">CRA: how to claim home office expenses</a>, reviewed December 19, 2026</li>
        <li><a href="${T2200S}">CRA: archived Form T2200S</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/home-office-expenses-employees-canada/">Home office expenses and Form T777</a></li>
        <li><a href="/blog/tax-deductions-employees/">Tax deductions for employees</a></li>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
        <li><a href="/blog/tax-record-keeping/">Tax record keeping</a></li>
        <li><a href="/blog/t4fhsa-slip-explained-canada/">T4FHSA slip explained</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The declaration is useful only if the rest of the return is complete.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through employment expenses, slips and the lines employees miss. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/home-office-expenses-employees-canada/">Home office expenses</a> &middot; <a href="/blog/tax-deductions-employees/">Employee tax deductions</a> &middot; <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a> &middot; <a href="/blog/tax-record-keeping/">Tax records</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t2200DeclarationConditionsEmploymentCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't2200-declaration-conditions-employment-canada',
  title: 'Form T2200 Explained: Declaration of Conditions of Employment',
  excerpt:
    'Form T2200 is the employer declaration that lets an employee claim expenses on Form T777. It is kept, not filed. T2200S is archived. A 2025 home-office or vehicle claim needs the current T2200.',
  content,
});
