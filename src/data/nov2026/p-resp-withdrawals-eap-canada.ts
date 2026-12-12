import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/taxes/registered-accounts-tax/';
const PAY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/payments-resp.html';
const ESDC = 'https://www.canada.ca/en/services/benefits/education/education-savings/paying-education.html';
const CAPSULE = 'https://www.canada.ca/en/employment-social-development/services/student-financial-aid/education-savings/resp/resp-promoters/infocapsules/withdrawals.html';
const MANAGE = 'https://www.canada.ca/en/services/benefits/education/education-savings/managing-plan.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const WHATS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/whats-new.html';
const CARRY = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/transferring-carrying-forward-amounts.html';
const TUIT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts.html';
const FIN = 'https://www.canada.ca/en/department-finance/services/publications/report-impact-reducing-lowest-marginal-personal-income-tax-rate-non-refundable-tax-credits.html';

const disclaimer = `General education, not tax, financial or benefits advice. Payment types, the $8,000 and $4,000 educational assistance payment limits, the T4A reporting rule and the grant-repayment conditions are from the Canada Revenue Agency's RESP payments page and Employment and Social Development Canada pages, read on December 12, 2026. The 2025 and 2026 federal rates, brackets and basic personal amounts are from the CRA rates pages and the indexation table, read the same day. Dollar amounts inside the labelled example are illustration figures, not a real student's slip, and the arithmetic is federal only. Provincial and territorial tax is not calculated. Confirm the promoter's withdrawal form and the student's notice of assessment before you rely on a result.`;

const content = `<div class="container">

    <div class="hook">
        The form at the promoter asks which pot the money comes from, and that choice changes the tax and can send grant money back to Ottawa. <span class="highlight">An educational assistance payment is the student's income. A refund of contributions is the subscriber's own money.</span> Limits, grant repayment and a two-year federal example sit in our <a href="${HUB}">registered-account tax rules</a>.
    </div>

    <p>An educational assistance payment is the grants and earnings an RESP pays for school, and the student includes it in income. A refund of contributions is the subscriber's own money and is tax-free. The <a href="${PAY}">Canada Revenue Agency</a> caps educational assistance payments at $8,000 for the first 13 consecutive weeks of a qualifying program, and at $4,000 per 13-week period for a specified program.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>An educational assistance payment is grants, the Canada Learning Bond, provincial incentives and investment earnings. The student reports it. Contributions come out as a refund and the CRA says they are not income.</li>
            <li>For a qualifying program the <a href="${PAY}">CRA</a> ceiling is $8,000 during the first 13 consecutive weeks. After those weeks, that page states no dollar ceiling while the student still qualifies. A 12-month gap brings the $8,000 ceiling back.</li>
            <li>A specified program, the part-time test, is capped at $4,000 for the 13-week period on the same CRA page. <a href="${ESDC}">Employment and Social Development Canada</a> asks the promoter for official proof of enrolment before an EAP is paid.</li>
            <li>Withdrawing assisted contributions when nobody in the plan can receive an EAP can require a CESG repayment. The promoter page prints the formula. A withdrawal while a beneficiary can receive an EAP does not, on that page, require the repayment.</li>
            <li>How the grant gets into the plan, and whether an RESP was the right account to open, are other guides. This page starts when the money comes out.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#pots">What comes out, and who is taxed</a></li>
            <li><a href="#eap">What an EAP contains</a></li>
            <li><a href="#contributions">What a refund of contributions is</a></li>
            <li><a href="#limit">What the first-13-weeks limit is</a></li>
            <li><a href="#proof">What proof the promoter needs</a></li>
            <li><a href="#repay">When a withdrawal repays the grant</a></li>
            <li><a href="#tax">How two years of EAPs are taxed</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="pots">What comes out of an RESP, and who pays the tax?</h2>
    <p>Four movements of money, and only two of them are income to a person. The <a href="${PAY}">CRA payments page</a> lists a refund of contributions, an educational assistance payment, an accumulated income payment, and a repayment under the Canada Education Savings Act or a designated provincial program. The table is the map. The dollar limits and the tax calculation are in the sections under it.</p>
    <div class="table-wrapper">
        <table>
            <caption>What can leave an RESP, who receives it, and whether the CRA treats it as that person's income. Dollar limits are in the sections below, not in this table.</caption>
            <thead>
                <tr><th>What leaves the plan</th><th>Who receives it</th><th>Income?</th></tr>
            </thead>
            <tbody>
                <tr><td>Educational assistance payment: grants, Canada Learning Bond, provincial incentives and earnings</td><td>The student (the beneficiary)</td><td>Yes. The student includes it for the year it is received. The promoter reports it on a T4A.</td></tr>
                <tr><td>Refund of contributions, including a withdrawal promoters call PSE or capital</td><td>The subscriber, or the beneficiary</td><td>No. The CRA says not to include it as income, and no T4A is issued for it.</td></tr>
                <tr><td>Accumulated income payment</td><td>One subscriber, not a joint payment</td><td>Yes, to that subscriber, with an additional tax unless an RRSP rollover reduces it. That payment has its own guide.</td></tr>
                <tr><td>Repayment of the Canada Education Savings Grant, the Canada Learning Bond or a provincial incentive</td><td>The government, through the promoter</td><td>Not a payment to the family. It reduces what is left for an EAP.</td></tr>
            </tbody>
        </table>
    </div>
    <p>This page is the withdrawal map. <a href="/blog/resp-grants-cesg-clb-canada/">RESP grants</a> explains how the Canada Education Savings Grant and the Canada Learning Bond get in. <a href="/blog/resp-vs-tfsa-vs-in-trust-account/">RESP versus TFSA versus an in-trust account</a> is the choice of account before any withdrawal exists. <a href="/blog/resp-investing-age-glide-path-canada/">RESP investing by age</a> is what the plan holds while it is growing. <a href="/blog/resp-accumulated-income-payment-canada/">Accumulated income payments</a> is the subscriber's payment when the earnings are not paid as an EAP.</p>

    <h2 id="eap">What is an educational assistance payment?</h2>
    <p>It is the amount paid to a beneficiary from an RESP to help pay for post-secondary education, and it is made of the Canada Education Savings Grant, the Canada Learning Bond, amounts from a designated provincial program, and the earnings on the money in the plan. That composition is the <a href="${PAY}">CRA's definition</a>. Contributions are not inside an EAP. The <a href="${PAY}">CRA</a> says the promoter reports the EAP in box 042 of a T4A slip and sends a copy to the student. The student includes the EAP as income on the return for the year the student receives it. How to read the rest of that slip is the <a href="/blog/t4a-slip-explained-canada/">T4A guide</a>.</p>
    <p>A beneficiary has to be a resident of Canada to receive the Canada Education Savings Grant or the Canada Learning Bond as part of the EAP. The CRA tells readers to ask the province about residency conditions for a provincial grant. An EAP can still be earnings. The residency sentence is about the grant and the bond riding inside the payment.</p>
    <p>The promoter can pay an EAP only in the situations the CRA lists. The student is in a qualifying educational program. That includes a student at a post-secondary institution and a student in a distance course, such as a correspondence course, from such an institution. Or, on that same <a href="${PAY}">CRA page</a>, the student has reached 16 years of age and is in a specified educational program. A beneficiary may receive EAPs for up to six months after stopping, if the payments would have qualified had they been made immediately before the student stopped. Employment and Social Development Canada states the same six-month window on its <a href="${ESDC}">paying-for-education page</a>, and that page adds that the plan's terms have to allow the payment.</p>
    <p>On the <a href="${PAY}">CRA payments page</a>, a qualifying educational program is at the post-secondary level, lasts at least three consecutive weeks, and requires at least 10 hours per week on courses or work in the program. A specified educational program on that page is at the post-secondary level, lasts at least three consecutive weeks, and requires at least 12 hours per month on courses in the program. The same page's list of institutions covers a university, college or other designated educational institution in Canada; a Canadian institution certified by Employment and Social Development Canada for non-credit courses that develop or improve skills in an occupation; a university outside Canada where the beneficiary was in a full-time course of at least three consecutive weeks; and a university, college or other institution outside Canada where the beneficiary was in a course of at least 13 consecutive weeks. The ESDC page uses the same hour tests for a program in Canada, and it says a foreign institution does not have to be on the designated list if the course is at least 13 consecutive weeks, or three weeks for a university program.</p>
    <p>ESDC says the beneficiary can use EAP money for expenses such as tuition, books, tools, transportation and rent. The promoter decides what a reasonable expense is, because the promoter administers the plan under the Income Tax Act and the plan's terms. The CRA does not publish a national price list of allowed purchases. A student loan is a different pot of money, with its own repayment rules, covered in <a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment</a>. An RRSP withdrawal for school is the Lifelong Learning Plan, covered in <a href="/blog/lifelong-learning-plan-llp-canada/">the Lifelong Learning Plan guide</a>, and it is not an EAP.</p>

    <h2 id="contributions">What is a refund of contributions, including a PSE withdrawal?</h2>
    <p>Subject to the plan's terms, the promoter can return contributions to the subscriber tax-free when the contract ends or at any time before. The <a href="${PAY}">CRA</a> says promoters do not issue a T4A for these payments, and says not to include them as income. The promoter can also pay the contributions tax-free to the beneficiary, in addition to any taxable EAP. ESDC describes the same withdrawal from the subscriber's side: the subscriber asks for it, the contributions come out tax-free, and the subscriber may give the money to the beneficiary.</p>
    <p>Promoters often use two labels that are not headings on the CRA payments page. A post-secondary education withdrawal, or PSE withdrawal, is a refund of contributions made while a beneficiary can receive an EAP. A non-educational withdrawal is a refund made when no beneficiary in the plan can receive an EAP. The tax result on the contribution itself is the same in both cases: the CRA's refund rule does not turn the contribution into income. The grant result is different, and it is in the repayment section below. The contribution still belongs to the subscriber. <a href="${CAPSULE}">ESDC's promoter capsule</a> says contributions are non-tax-deductible, are not part of an EAP, and have a lifetime limit of $50,000 per beneficiary.</p>
    <p>There is no annual contribution cap on the <a href="${MANAGE}">ESDC managing page</a>. The lifetime ceiling of $50,000 per beneficiary is the one that page prints, across every RESP for that person. An amount over that lifetime limit is an over-contribution, and the <a href="${CAPSULE}">promoter capsule</a> says each subscriber pays a 1% per month tax on their share of the over-contribution that is not withdrawn by the end of the month. That penalty is a contribution problem, not an EAP problem. The room table for registered accounts is <a href="/blog/contribution-limits/">contribution limits</a>.</p>

    <h2 id="limit">What is the EAP limit in the first 13 weeks?</h2>
    <p>The <a href="${PAY}">CRA</a> states the maximum EAP that can be made to a student as soon as they qualify. For studies in a qualifying educational program, the maximum is $8,000 for the first 13 consecutive weeks in such a program. After the student has completed the 13 consecutive weeks, there is no limit on the amount of EAPs that can be paid if the student continues to qualify. If there is a 12-month period in which the student is not in a qualifying educational program for 13 consecutive weeks, the $8,000 maximum applies again. For studies in a specified educational program, the maximum is $4,000 for the 13-week period ending at the time of the payment, whether or not the student is in such a program throughout that 13-week period.</p>
    <p>ESDC's <a href="${ESDC}">paying-for-education page</a> states the same dollar ceilings in program language: $8,000 during the first 13 consecutive weeks of a full-time program, then any available amount unless the beneficiary takes a break and does not re-enter a qualifying program for 12 months, in which case the original limit is reinstated; and $4,000 for every 13-week period of a part-time program. The CRA page is the tax rule. The ESDC page is the same ceiling written for families. Neither page prints a higher 2027 figure. The ceilings on both pages are $8,000 and $4,000.</p>
    <p>The contribution refund can sit on top of that ceiling. The CRA says that, subject to the plan, the promoter can supplement the $8,000 or the $4,000 EAP by paying a portion of the contributions tax-free to the beneficiary. A family that needs more than the EAP ceiling in the first term can ask for contributions as well, without turning those contributions into the student's income. If the family needs an EAP above the ceiling itself, ESDC says the promoter must send the request, with verified receipts for school-related expenses, to the Canada Education Savings Program. If that program approves the request, it tells the promoter. The pages do not print a guaranteed approval, a processing time, or a higher default ceiling.</p>

    <h2 id="proof">What proof does the promoter need before it pays an EAP?</h2>
    <p>The subscriber requests the EAP. The beneficiary provides proof. ESDC's <a href="${ESDC}">paying-for-education page</a> says the promoter will ask to see official proof of enrolment before paying the EAP. The promoter may also list allowable expenses, or ask for receipts. The promoter, not a single national form, decides what it will accept as that proof, because the promoter is responsible for paying only when the Income Tax Act and the plan allow it. The CRA page states the enrolment tests and does not name one mandatory document. A school letter, a timetable or an invoice can be what a given promoter asks for. That is the promoter's list, and it is not printed as one federal checklist on the pages read for this guide.</p>
    <p>The promoter also has to be satisfied the school qualifies. ESDC says that is the promoter's job before the money is released. Canadian universities and colleges are checked against the list of designated educational institutions, and other schools against the list of certified institutions. A school that is on neither list can still be eligible, on that page, if a province has designated it under the Canada Student Loans Act. A school outside Canada does not have to be on the designated list for an EAP. The course-length tests above are the ones that page uses instead.</p>

    <h2 id="repay">When does a contribution withdrawal repay the Canada Education Savings Grant?</h2>
    <p>When no beneficiary in the RESP is eligible to receive an EAP, a withdrawal of contributions can require a repayment of the Canada Education Savings Grant and of the Saskatchewan Advantage Grant for Education Savings. That is the rule on ESDC's <a href="${CAPSULE}">promoter capsule on contribution withdrawals</a>. The same page says the repayment of those two incentives is not required when a beneficiary of the RESP is eligible for an EAP, or when the contributions are withdrawn to remove an over-contribution and the excess is $4,000 or less at the time of the withdrawal. If the over-contribution is more than $4,000, the <a href="${MANAGE}">managing page</a> says the grant is repayable on the entire amount withdrawn, and the repaid grant does not restore grant room.</p>
    <p>For an assisted contribution, which the capsule defines as a contribution for which a grant payment has been received, the promoter uses A divided by B, multiplied by C. A is the balance in the RESP's CESG account immediately before the withdrawal. B is the balance of the total assisted contributions in the RESP immediately before the withdrawal. C is the amount of the assisted contribution withdrawn. The page gives that formula to promoters. It does not give families a second, simpler percentage.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> These balances are made-up figures, not a published account. Suppose the CESG account holds $1,800, assisted contributions still in the plan are $9,000, and the subscriber withdraws $3,000 of assisted contributions while no beneficiary can receive an EAP. The capsule's formula is $1,800 divided by $9,000, multiplied by $3,000, which is $600. The promoter repays that $600 of grant. The $3,000 of contributions themselves are still a tax-free refund under the CRA rule. The $600 is grant leaving the plan, not income to the subscriber.</p>
    </div>
    <p>The capsule also prints an anti-churning rule. If assisted contributions are withdrawn before a beneficiary is eligible for an EAP, every beneficiary under the RESP loses the additional Canada Education Savings Grant for the rest of that year and the next two calendar years. They remain eligible for the basic grant. The rule applies across plans for each beneficiary the withdrawal taints. A withdrawal that waits until a beneficiary can receive an EAP avoids that rule on the page as written, because the repayment section's exception is that a beneficiary is eligible for an EAP.</p>
    <p>Two further repayment triggers sit on the same capsule. If unassisted contributions are withdrawn before a pending grant is paid, the grant must be repaid to ESDC when it arrives, because the contribution no longer meets the condition for the payment. Separately, when an EAP is paid, ESDC's education page says the beneficiary receives a notice of how much Canada Education Savings Grant was in that EAP, and that the beneficiary cannot receive more than $7,200 of that grant in a lifetime. Anything over the $7,200 limit has to be repaid, and the beneficiary is the person the page tells to keep track. The lifetime grant patterns are in the <a href="/blog/resp-grants-cesg-clb-canada/">grants guide</a>. This page uses the $7,200 only as the cap on grant that can ride out inside EAPs.</p>
    <p>If the plan is never used for education, the <a href="${MANAGE}">managing page</a> says the Canada Education Savings Grant can be shared with a sibling who still has grant room, and otherwise must be returned to the Government of Canada. The Canada Learning Bond, on that page, can only be used by an eligible beneficiary for education, so an unused bond is returned to the Government of Canada. Closing the plan returns benefit money to the government and returns personal contributions to the subscriber untaxed. Earnings that are not paid as an EAP are the accumulated income payment, or a gift to a designated educational institution. That choice is the <a href="/blog/resp-accumulated-income-payment-canada/">accumulated income payment guide</a>.</p>

    <h2 id="tax">How is a student's EAP taxed across two years?</h2>
    <p>The student includes the EAP in income for the year it is received. Federal tax on that income uses the bracket for the tax year, then non-refundable credits. The <a href="${WHATS}">CRA's what's-new page for 2025</a> says the rate for most non-refundable tax credits stays the same as the lowest marginal rate. For the 2025 tax year that lowest rate is 14.5% on taxable income from $0 to $57,375, on the <a href="${R25}">2025 rates page</a>. The footnote on that page says the federal rate decreased from 15% to 14% on July 1, 2025, making the 2025 rate 14.5%. For the 2026 tax year the lowest rate is 14% on taxable income from $0 to $58,523, on the <a href="${R26}">2026 rates page</a>. <a href="${FIN}">Finance Canada's report</a> on the rate cut says the 2026 credit rate for most non-refundable credits in its table, including the tuition amount, is that same 14%. Provincial tax is real and is not in the arithmetic below.</p>
    <p>The basic personal amount that applies here is the maximum on the <a href="${INDEX}">CRA indexation table</a>, for a person whose net income is at or below the start of the 29% bracket. That table puts the maximum at $16,129 for 2025 and $16,452 for 2026, and it puts the 29% bracket's start at $177,882 for 2025 and $181,440 for 2026. Both years of the example are under those lines, so the maximum amount is the one used. <a href="${FIN}">Finance Canada's report</a> on the rate cut describes the 2026 basic personal amount as a non-refundable credit that lets a person earn up to $16,452 in 2026 before owing federal income tax. Tax on $16,452 at 14% is $2,303.28, which is the same product as the credit at that rate, so federal tax on income sitting exactly at the 2026 maximum basic personal amount is zero before any other credit.</p>
    <p class="did-you-know" data-info-gain>In this labelled example, an EAP of $8,000 in the 2025 tax year produces no federal tax, because $8,000 times 14.5% is $1,160 and the $16,129 basic personal amount times 14.5% is $2,338.705. An EAP of $36,000 in the 2026 tax year, with $14,000 of example tuition credited at 14%, produces $776.72 of federal tax after the $16,452 basic personal amount. Provincial tax is not in either year.</p>
    <div class="example-box">
        <p><strong>Example only.</strong> The student is a resident of Canada outside Quebec, has no income other than the EAP, transfers no tuition, and has eligible tuition on the certificate the school issues. The EAP amounts and the tuition amounts are made-up figures. The $8,000 in 2025 is chosen because it matches the qualifying-program ceiling; it is not a second published tax figure. The $36,000 in 2026 is chosen because the student has already completed 13 consecutive weeks and still qualifies, so the CRA's "no limit" sentence applies, and because $36,000 sits inside the 14% bracket that ends at $58,523.</p>
        <p>2025 tax year. Federal tax on the example EAP before credits is $8,000 times 14.5%, which is $1,160. The basic personal amount credit is $16,129 times 14.5%, which is $2,338.705. That credit is larger than the tax, and a non-refundable credit does not create a refund of the difference, so federal tax on this example EAP is zero. Example tuition of $6,000 is not needed to reduce tax. The <a href="${CARRY}">CRA carry-forward page</a> says unused current-year federal tuition that is not transferred can be carried forward, and that the carry-forward has to be claimed in the first year the student has income tax to pay. This example transfers nothing. The same page says a transfer of the current year's federal tuition is limited to a maximum of $5,000 minus the amount the student uses to reduce tax owing. The student in this example needs none of it in 2025. The $6,000 waits for 2026. The certificate itself is described on the <a href="${TUIT}">tuition line 32300 page</a>, and the credit's filing steps are the <a href="/blog/tuition-tax-credit-canada/">tuition tax credit guide</a>.</p>
        <p>2026 tax year. Federal tax on the example EAP of $36,000 before credits is $36,000 times 14%, which is $5,040. The basic personal amount credit is $16,452 times 14%, which is $2,303.28. Tax left after that credit is $2,736.72. Example tuition of $8,000 in 2026 plus the $6,000 carried from 2025 is $14,000. The example tuition credit, at the 14% rate <a href="${FIN}">Finance Canada's report</a> gives the credits in its table, including tuition, is $1,960. Federal tax is $2,736.72 minus $1,960, which is $776.72. The tuition credit does not wipe out the tax, so the example uses the full $14,000 and carries nothing further. That report describes a top-up that keeps a 15% rate on non-refundable credit amounts above the first bracket for 2025 through 2030. The what's-new page describes the same top-up for the 2025 tax year, above $57,375. These example credits sit inside the first bracket, so the example does not add that top-up.</p>
    </div>
    <p>The 2025 result and the 2026 result are the point of splitting the withdrawal. The same student, with no other income, can receive an EAP up to the basic personal amount and owe no federal tax on it. An EAP that is larger than the basic personal amount plus the tuition the student can use produces federal tax at the lowest rate on the gap. The $776.72 is that gap for these example figures only. A summer job, a scholarship reported on a different line, or a province's own tax changes the bill. None of those are in the arithmetic.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can the subscriber take contributions out tax-free while the student is in school?</h3>
    <p>Yes. The CRA allows a refund of contributions to the subscriber or to the beneficiary at any time the plan permits, and says those payments are not income and do not get a T4A. While a beneficiary can receive an EAP, ESDC's promoter capsule says a CESG repayment is not required for that contribution withdrawal.</p>
    <h3>Does the student pay tax on the whole EAP, including the grant?</h3>
    <p>Yes. The grant, the bond, provincial incentives and the earnings are one EAP, and the student includes the EAP in income for the year it is received. The contribution refund is the piece the CRA tells you to leave off the return.</p>
    <h3>What if the first term needs more than $8,000 of EAP?</h3>
    <p>The CRA ceiling for a qualifying program is $8,000 for the first 13 consecutive weeks. Contributions can be paid on top of that ceiling, tax-free. An EAP above the ceiling needs a request the promoter sends to the Canada Education Savings Program with verified receipts. The pages do not promise that the request will be approved.</p>
    <h3>Does part-time study use the $8,000 limit?</h3>
    <p>No. A specified educational program uses the $4,000 limit for the 13-week period, on both the CRA page and the ESDC page. The hour test for that program is at least 12 hours per month, for a program of at least three consecutive weeks.</p>
    <h3>Who asks the promoter for the money?</h3>
    <p>The subscriber requests the EAP. The beneficiary gives the promoter official proof of enrolment. ESDC says the promoter may also ask for receipts, and the promoter decides which expenses are reasonable under the Act and the plan.</p>
    <h3>What if the student never uses the plan for school?</h3>
    <p>Contributions come back to the subscriber untaxed. Unused Canada Education Savings Grant is shared with a sibling who has room or returned to the Government of Canada. An unused Canada Learning Bond is returned. Earnings that are not paid as an EAP are handled as an accumulated income payment or paid to a designated educational institution.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PAY}">Canada Revenue Agency: RESP payments, transfers and rollovers, including EAP limits, refunds of contributions and T4A box 042</a>, reviewed December 12, 2026</li>
        <li><a href="${ESDC}">Employment and Social Development Canada: pay for education with an RESP, including proof of enrolment and the $8,000 and $4,000 limits</a>, reviewed December 12, 2026</li>
        <li><a href="${CAPSULE}">Employment and Social Development Canada, promoter InfoCapsule: contribution withdrawals and the CESG repayment formula</a>, reviewed December 12, 2026</li>
        <li><a href="${MANAGE}">Employment and Social Development Canada: managing an RESP, taxes and transfers, including the $50,000 lifetime contribution limit and closing the plan</a>, reviewed December 12, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: 2026 federal income tax rates and brackets</a>, reviewed December 12, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: 2025 federal income tax rates and brackets</a>, reviewed December 12, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts, 2025 and 2026 basic personal amounts</a>, reviewed December 12, 2026</li>
        <li><a href="${WHATS}">Canada Revenue Agency: what's new for 2025, lowest rate and the rate on most non-refundable credits</a>, reviewed December 12, 2026</li>
        <li><a href="${FIN}">Department of Finance Canada: report on the lowest-rate cut and non-refundable credits, 2026 basic personal amount</a>, reviewed December 12, 2026</li>
        <li><a href="${CARRY}">Canada Revenue Agency: transferring and carrying forward the federal tuition amount</a>, reviewed December 12, 2026</li>
        <li><a href="${TUIT}">Canada Revenue Agency: line 32300, your federal tuition amount</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments</a> — the subscriber's payment when earnings are not an EAP.</li>
        <li><a href="/blog/resp-grants-cesg-clb-canada/">RESP grants</a> — how the grant and the bond get into the plan.</li>
        <li><a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> — the credit that can offset tax on an EAP.</li>
        <li><a href="/blog/t4a-slip-explained-canada/">T4A slip</a> — where box 042 lands on the return.</li>
        <li><a href="/blog/lifelong-learning-plan-llp-canada/">Lifelong Learning Plan</a> — an RRSP withdrawal for school, which is not an EAP.</li>
        <li><a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment</a> — borrowing for school, separate from the RESP.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The EAP is one line on the student's return.</strong></p>
        <p>The 2026 tax guide walks through the credits and the registered-account lines that sit around that payment, including tuition and the basic personal amount. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/resp-grants-cesg-clb-canada/">RESP grants explained: CESG, the Canada Learning Bond and provincial grants</a> &middot; <a href="/blog/resp-vs-tfsa-vs-in-trust-account/">Saving for kids: RESP vs TFSA vs an in-trust account</a> &middot; <a href="/blog/tuition-tax-credit-canada/">Tuition tax credit: who claims it, the transfer and the carry-forward</a> &middot; <a href="/blog/lifelong-learning-plan-llp-canada/">RRSP Lifelong Learning Plan: withdraw for school and repay it</a> &middot; <a href="/blog/resp-accumulated-income-payment-canada/">RESP accumulated income payments: tax, rules and the RRSP rollover</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const respWithdrawalsEapCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'registered-accounts-tax',
  slug: 'resp-withdrawals-eap-canada',
  title: 'RESP Withdrawals: How EAPs and PSE Payments Work',
  excerpt:
    'An RESP educational assistance payment is the student\u2019s income. Contributions come out tax-free. CRA limits: $8,000 for the first 13 weeks of a qualifying program, and $4,000 for a specified program.',
  content,
});
