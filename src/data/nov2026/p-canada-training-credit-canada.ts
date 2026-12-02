import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/earning-more/employee/';
const L453 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45350-canada-training-credit.html';
const P105 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/p105/p105-students-income-tax.html';
const IDX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.91.html';
const ACT5 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.5.html';
const S11 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/5000-s11.html';
const FEES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-32300-your-tuition-education-textbook-amounts/eligible-tuition-fees.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';

const disclaimer = `General education, not tax, career, or financial advice. The $250 annual addition, the $5,000 lifetime cap, the age test, the 50 percent claim, and the indexed income thresholds are taken from the Canada Revenue Agency pages and Income Tax Act section 122.91 linked below, read on December 1, 2026. The 2025 tax year is the return filed in 2026. The 2026 tax year is the return filed in 2027. The 2027 row is the figure printed on the CRA indexation table, not a guess. Jordan's room table and the course-cost table use labelled example balances and example fees. Your notice of assessment is the authority for your own limit. A course does not produce a raise. Confirm the slip and the limit before you enrol or file.`;

const content = `<div class="container">

    <div class="hook">
        The Canada training credit is a small refundable amount that builds while you work, then comes off the bill for a later course. <span class="highlight">The CRA adds <a href="${L453}">$250</a> to your limit in a year you qualify, and the credit you claim cannot exceed that limit or <a href="${L453}">50 percent</a> of the eligible fees.</span> This page, in our <a href="${HUB}">employee pay hub</a>, is about using that room for a course that supports a raise or a switch, and about what the credit does to the tuition claim.
    </div>

    <p>The Canada training credit is a refundable credit on line 45350. Your limit, printed on your notice of assessment, grows by <a href="${L453}">$250</a> a year when you qualify, up to a <a href="${ACT}">$5,000</a> lifetime cap. The claim is the lesser of that limit and half the eligible fees, and claiming it reduces the tuition credit.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The limit for a year is on the notice of assessment or reassessment for the prior year. Do not rebuild it from memory.</li>
            <li>The <a href="${L453}">$250</a> is added only when the prior year meets the residence, filing, age, working-income, and net-income tests the CRA publishes for that limit year.</li>
            <li>You can still receive the next <a href="${L453}">$250</a> in a year after you claim. The claim reduces the limit; it does not freeze it.</li>
            <li>The credit is the lesser of the limit and <a href="${L453}">50 percent</a> of eligible fees. Fees above twice the limit do not raise the credit.</li>
            <li>It is not paid when you enrol. You pay the school, file the return, and the refundable part arrives with the assessment.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the credit is</a></li>
            <li><a href="#room">How the yearly room builds</a></li>
            <li><a href="#tests">Age and income tests</a></li>
            <li><a href="#claim">How much you can claim</a></li>
            <li><a href="#notice">The notice and line 45350</a></li>
            <li><a href="#tuition">What it does to the tuition credit</a></li>
            <li><a href="#raise">A course, a raise, or a switch</a></li>
            <li><a href="#table">Room and net cost</a></li>
            <li><a href="#not">What it is not</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the Canada training credit?</h2>
    <p>It is a refundable tax credit for eligible tuition and fees for courses you took in the year, or for certain occupational, trade, or professional examinations. The <a href="${L453}">line 45350 page</a> says that if the credit is greater than the tax you owe, you may receive a refund for the difference. That is the point of it for a worker. The ordinary <a href="/blog/tuition-tax-credit-canada/">tuition tax credit</a> only reduces tax you already owe. This one can pay you even when the tuition credit has nothing left to reduce.</p>
    <p>You claim it for the year you take the course, not for the year the room was added. The room is a limit. The credit is a claim against that limit. Both numbers live on Schedule 11, and the result of the credit calculation goes on line 45350. There is no provincial version. The same CRA page marks the provincial or territorial column as not applicable.</p>

    <h2 id="room">How does the yearly room actually build?</h2>
    <p>Every year you file, the CRA reviews the tests and, if you qualify, increases your Canada training credit limit by <a href="${L453}">$250</a> up to a lifetime maximum of <a href="${L453}">$5,000</a>. The page also says that even in a year you claim the credit, you can still accumulate $250 toward the following year's limit. A claim spends room. It does not stop the next addition.</p>
    <p>The <a href="${ACT}">Income Tax Act, section 122.91</a>, writes the same idea as a formula. The limit for a year is the lesser of two amounts. The first is A plus B minus C. A is last year's limit. B is $250 when the prior year meets the tests, and nil otherwise. C is the training credit deemed paid for the prior year, which is the amount you claimed. The second amount is $5,000 minus every training credit you have already been deemed to have paid in earlier years. The Act's text of the working-income test still shows $10,000, and the CRA's indexation footnote says that original threshold applied to 2019 income for the 2020 limit. The dollar tests you use today are the indexed amounts in the table below, not the unindexed $10,000.</p>
    <p><a href="${P105}">Guide P105</a> prints the same formula in words: A is the previous limit, B is the $250 if you meet the conditions and zero if you do not, and C is the credit claimed in the previous year. The guide is the plain-language version. The notice of assessment is the number the CRA will accept.</p>

    <h2 id="tests">Who gets the next addition, and which year's income counts?</h2>
    <p>To claim the credit for a year, the <a href="${L453}">line 45350 page</a> says you generally must file a return, have a limit above zero, have been resident in Canada throughout the year, have paid eligible fees, and have been at least 26 years old and less than 66 years old at the end of the year. The income test is not restated there, because the income test is what built the limit in the first place.</p>
    <p>The limit itself looks backward. The <a href="${IDX}">CRA indexation footnote</a> says you accumulate $250 for a year when, in the preceding year, you met the conditions, including a minimum working-income threshold and a maximum net-income threshold. Its example is the 2020 limit, which depended on 2019 income. <a href="${P105}">Guide P105</a> is explicit about the next pair: you accumulate $250 toward your 2026 limit if, in 2025, you file, you were resident all year, you were at least 26 and less than 66 at the end of 2025, your working income including maternity and parental benefits was at least $12,058 and your net income was not greater than $177,882.</p>
    <p>The <a href="${ACT}">statute's</a> opening words test age at the end of the year the limit is for, and the $250 addition looks at the prior year's filing, residence, working income, and income. P105 lists age together with the 2025 conditions for the 2026 limit. If those two readings ever diverge on a birthday, the figure that matters is the limit the CRA prints on the notice, not a reconstruction from either paragraph.</p>
    <div class="table-wrapper">
        <table>
            <caption>Canada training credit income thresholds by limit year, from the Canada Revenue Agency indexation table. The footnote says the income test is on the preceding year. P105 states the 2026 row in those words.</caption>
            <thead>
                <tr><th>Limit year</th><th>Income year the CRA's footnote points at</th><th>Minimum working income</th><th>Maximum net income</th></tr>
            </thead>
            <tbody>
                <tr><td>2025</td><td>2024</td><td><a href="${IDX}">$11,821</a></td><td><a href="${IDX}">$173,205</a></td></tr>
                <tr><td>2026</td><td>2025</td><td><a href="${P105}">$12,058</a></td><td><a href="${P105}">$177,882</a></td></tr>
                <tr><td>2027</td><td>2026</td><td><a href="${IDX}">$12,371</a></td><td><a href="${IDX}">$181,440</a></td></tr>
            </tbody>
        </table>
    </div>
    <p>Working income for this test is not every dollar on the return. The <a href="${ACT}">Act</a> counts working income as defined for the Canada workers benefit, plus certain Employment Insurance amounts (the provisions it names are subsections 22(1), 23(1), 152.04(1), and 152.05(1) of the Employment Insurance Act), plus the amount that would be included under subparagraph 56(1)(a)(vii). <a href="${P105}">Guide P105</a> describes that total as working income including maternity and parental benefits. It does not reprint the subsections named in the Act. Net income for the ceiling is the person's income for the year, and it must not exceed the threshold. A year above the ceiling adds nothing. A year below the working-income floor adds nothing. The age window is the other hard stop: under 26 at the relevant year-end, or 66 or older, and the addition is nil.</p>
    <p>The maximum net income on each row lines up with the start of the 29 percent federal bracket for the preceding year. The <a href="${R25}">2025 rate table</a> starts the 29 percent bracket at taxable income above $177,882. That is the ceiling P105 uses on 2025 income for the 2026 limit. The <a href="${R26}">2026 rate table</a> starts that bracket above $181,440. That figure is the ceiling in the 2027 row of the indexation table. You do not need a separate calculator for the ceiling. It is that bracket threshold.</p>

    <h2 id="claim">How much of the credit can you claim in the year you study?</h2>
    <p>The lesser of two numbers. The <a href="${L453}">line 45350 page</a> says the claim is the lesser of your limit for the year and 50 percent of the fees claimed on line 32000 of Schedule 11. <a href="${P105}">Guide P105</a> says the same thing for 2025 fees: your limit, or 50 percent of eligible tuition and other fees paid to an institution in Canada for courses taken in 2025, or fees paid to certain bodies for an occupational, trade, or professional examination taken in 2025. You enter the amount from line 5 of Schedule 11 on line 45350.</p>
    <p>The fees have to be fees that would otherwise qualify for the tuition credit. The line 45350 page points at the same eligible-fee rules. The <a href="${FEES}">eligible tuition fees page</a> requires more than $100 paid to each institution, with the list of what counts and what an employer-paid or government-paid amount cannot include when it was not in your income. A course that fails the tuition-fee test fails the training credit as well. Institutions, for the training credit, are a university, college, or other institution in Canada providing courses at a post-secondary level, or an institution in Canada providing occupational-skills courses certified by the Minister of Employment and Social Development.</p>
    <p>Half the fees is a ceiling, not a promise. If the limit on your notice is smaller than half the invoice, the credit stops at the limit. If the limit is larger than half the fees, the extra room stays for another course. It is not refunded as cash in a year you do not study.</p>

    <h2 id="notice">Where is the limit written, and how do you claim it?</h2>
    <p>On your latest notice of assessment or reassessment. The <a href="${L453}">line 45350 page</a> says the CRA calculates the limit and shows it there. For a 2025 claim, <a href="${P105}">P105</a> says the notice for 2024 shows the limit for 2025. You do not add $250 yourself and hope the assessment agrees. If the notice is wrong because a prior return was missing, fix that return first. The path is <a href="/blog/change-tax-return-refile-t1-adj/">changing a return</a>, and the place you read the limit is <a href="/blog/cra-my-account-guide/">CRA My Account</a>.</p>
    <p>The claim itself is <a href="${S11}">Schedule 11</a>. Complete the Canada training credit section, then move line 5 to line 45350. The credit you claim reduces your limit for later years. File the return even when you are only trying to keep the $250 additions going and you are not taking a course. The Act adds the $250 only if you filed for the preceding year.</p>

    <h2 id="tuition">How does the claim reduce the tuition credit?</h2>
    <p>Dollar for dollar on the fee base, then at the lowest rate. <a href="${ACT5}">Subsection 118.5(1.2)</a> reduces the tuition amount you may deduct by the year's appropriate percentage multiplied by the training credit you claimed. The tuition credit is itself that same percentage multiplied by eligible fees. After the training credit, the tuition credit left is the lowest rate multiplied by fees minus the training credit. You do not stack a full tuition credit on top of a full training credit.</p>
    <p>For the 2026 tax year the lowest federal rate on the <a href="${R26}">2026 rate table</a> is 14 percent. For the 2025 tax year the <a href="${R25}">2025 rate table</a> is 14.5 percent. <a href="${P105}">Guide P105</a> still says non-refundable credits are calculated at 15 percent. The cents below follow the rate table for the year on the return, because the Act uses that year's appropriate percentage. A training-credit claim of a given size therefore costs you 14 cents of tuition credit per dollar on a 2026 return, and 14.5 cents on a 2025 return, and it pays you the full dollar as a refundable credit. The swap is favourable whenever you have the room and the fees. The non-refundable piece you give up is smaller than the refundable piece you gain. The piece you give up helps only if you have federal tax to absorb it. The refundable piece helps either way.</p>
    <p>The tuition page walks through who can claim, transfer, or carry the tuition amount that remains. Use that page for the transfer cap and the carry-forward. Use this page for the room and the refundable claim.</p>

    <h2 id="raise">Can you use the credit to pay for a course that supports a raise?</h2>
    <p>You can use it to reduce the after-tax cost of a course you were going to pay for. You cannot use it as a reason the employer owes you a raise. The credit arrives after you file, not as a voucher at registration. A worker who already has tax owing will usually see both parts: the refundable training credit, and whatever tuition credit remains after the reduction, if the return has federal tax left to absorb a non-refundable credit. A year with little taxable income, which is common in a career switch, still gets the refundable part. The leftover tuition amount can be carried forward on the rules in the tuition guide. It cannot be handed to a parent once it has been carried forward.</p>
    <p>Price the course before you enrol. The credit covers at most half the eligible fees, and only up to the limit already on the notice. The other half, plus anything above the limit, plus anything the slip does not call eligible tuition, is your money. A licence exam can qualify when it meets the tuition-fee rules for occupational, trade, or professional examinations. A conference that is not on a T2202 or an official tuition receipt does not become eligible because you hope it will. The conversation with your manager is a separate job. The benchmarks and the script are <a href="/blog/how-to-ask-for-a-raise-canada/">how to ask for a raise</a>. If the course is a multi-year switch rather than a credential inside the job you have, the after-tax comparison of the two paths is <a href="/blog/career-switch-after-tax-lifetime-earnings-canada/">career-switch math</a>. Neither of those pages knows your limit. The notice does.</p>
    <p>Two practical sequences follow from the way the room builds. If you are still outside the age window and the course can wait until the first year you are inside it, you may have a limit by then, but only if the prior year qualified. If you are already inside the age window and a large invoice is coming, look at the limit before you pay. Room above half the fees does not increase this year's credit. Room of zero means the training credit is zero, and you are left with the tuition credit alone. Employer-paid training that is not included in your income does not qualify, on the eligible-fee rules. A taxable benefit that is in your income can. Ask payroll which one the course is before you count on either credit.</p>

    <h2 id="table">How much room builds, and what does a course cost after both credits?</h2>
    <p class="example-calculation">Both tables are illustrations. Jordan is not a real person. The $250 addition and the $5,000 cap are the published figures, applied here to an example of uninterrupted qualifying years and to example course fees. The 14 percent used in the cost table is the lowest federal rate for the 2026 tax year. The 2027 rate is not used.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: training-credit limit if $250 is added every year and nothing is ever claimed (example of the published $250 and $5,000 rules, not a notice)</caption>
            <thead>
                <tr class="example-calculation"><th>Qualifying years with no claim</th><th>Limit</th></tr>
            </thead>
            <tbody>
                <tr class="example-calculation"><td>1</td><td>$250</td></tr>
                <tr class="example-calculation"><td>4</td><td>$1,000</td></tr>
                <tr class="example-calculation"><td>8</td><td>$2,000</td></tr>
                <tr class="example-calculation"><td>20</td><td>$5,000</td></tr>
            </tbody>
        </table>
    </div>
    <p class="example-calculation">The last row is the cap, not a twenty-first year of additions. Twenty times $250 is $5,000. After that, B can still be $250 on the formula, but the lifetime branch, $5,000 minus credits already claimed, is what binds if nothing has been claimed. The moment you claim, C and the lifetime subtraction both move. Illustration: a limit of $1,000, a claim of $400, and a qualifying next year. The next limit is $1,000 plus $250 minus $400, which is $850, and the lifetime remainder is $5,000 minus $400, which is $4,600. The lesser of $850 and $4,600 is $850.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: net cost of a $2,400 eligible course on a 2026 return, at the 14 percent lowest federal rate, for example limits (half of $2,400 is $1,200)</caption>
            <thead>
                <tr class="example-calculation"><th>Limit on the notice</th><th>Training credit</th><th>Tuition credit left</th><th>Net cost if that tuition credit is used</th><th>Net cost if it is not</th></tr>
            </thead>
            <tbody>
                <tr class="example-calculation"><td>$0</td><td>$0</td><td>$336</td><td>$2,064</td><td>$2,400</td></tr>
                <tr class="example-calculation"><td>$400</td><td>$400</td><td>$280</td><td>$1,720</td><td>$2,000</td></tr>
                <tr class="example-calculation"><td>$1,000</td><td>$1,000</td><td>$196</td><td>$1,204</td><td>$1,400</td></tr>
                <tr class="example-calculation"><td>$1,200</td><td>$1,200</td><td>$168</td><td>$1,032</td><td>$1,200</td></tr>
                <tr class="example-calculation"><td>$2,000</td><td>$1,200</td><td>$168</td><td>$1,032</td><td>$1,200</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know example-calculation" data-info-gain><strong>What this page adds:</strong> an example of room built by untouched $250 additions ($250, $1,000, $2,000, then the $5,000 cap at 20 years) and a net-cost table for a $2,400 course at the 2026 rate of 14 percent. At a $1,000 limit the training credit is $1,000, the tuition credit left is $196, and the net cost is $1,204 if that tuition credit is used, or $1,400 if it is not. A $2,000 limit does not beat a $1,200 limit on this invoice, because half the fees is $1,200.</p>
    <p class="example-calculation">Read a row like this. Fees are $2,400. Half is $1,200, so the training credit is the lesser of the limit and $1,200. The tuition credit left is 14 percent of the fees minus that training credit. On the $1,000 row, the fees minus the credit are $1,400, and 14 percent of $1,400 is $196. The refundable $1,000 plus the $196 is $1,196 of federal tax value, and $2,400 minus $1,196 is $1,204. If there is no federal tax to absorb the $196, the net cost is $2,400 minus only the refundable $1,000, which is $1,400. The bottom row matches the $1,200 row because extra room above half the fees cannot be claimed against this course.</p>
    <p>None of those net costs is a quote from a school or from the CRA. Change the fee, the limit, or the year's lowest rate and the row changes. A 2025 return would use the <a href="${R25}">14.5 percent</a> rate on the tuition-credit column, not the <a href="${R26}">14 percent</a> rate. The training credit column would not change, because it is half the fees, capped by the limit, and it does not depend on the bracket rate.</p>

    <h2 id="not">What do people confuse this credit with?</h2>
    <p>It is not the tuition credit, and it is not a grant paid to the school. It is not the Lifelong Learning Plan, which is a withdrawal from an RRSP under different rules and a different repayment clock. This page does not restate those RRSP rules. It is not a provincial credit. It is not available for the year if the limit on the notice is zero, no matter how large the invoice is. And it is not a benefit you keep building after the lifetime claims have used up the <a href="${ACT}">$5,000</a> cap. Once the credits you have claimed across the years total that cap, the second branch of the formula is zero.</p>
    <p>It also does not replace a conversation about pay. A credential can be the evidence you take into a raise meeting. The credit only changes what the credential cost you after the return is assessed. Put the course, the limit, and the half-fee ceiling on one line before you enrol. Then decide whether the job will pay for the course as a taxable benefit, as a non-taxable reimbursement, or not at all. Those three answers produce three different tax results, and only the eligible-fee rules decide which credit survives.</p>

    <h2 id="faq">Questions that come up when the invoice arrives</h2>
    <h3>Can you claim the credit and still get next year's addition?</h3>
    <p>Yes. The <a href="${L453}">CRA</a> says you can still accumulate $250 for the following year in a year you claim. The claim reduces the limit. It does not cancel the next addition if that next year qualifies.</p>
    <h3>Is half the tuition always refunded?</h3>
    <p>No. The refundable amount is the lesser of half the eligible fees and the limit on your notice. A short course and a large limit refunds only half the fees. A long program and a small limit refunds only the limit.</p>
    <h3>Do you have to be in school to build the room?</h3>
    <p>No. The <a href="${L453}">$250</a> is added because of the prior year's age, residence, filing, and income. The course is what lets you spend the limit. People who never study still have a limit on the notice if they qualified, and it sits there until they claim or the lifetime cap, <a href="${ACT}">$5,000</a>, is the only thing left.</p>
    <h3>Does a spouse or parent get this credit?</h3>
    <p>No. The training credit is claimed by the person who paid the eligible fees and who has the limit. It is not a transfer. The tuition amount that remains after the reduction can still be transferred under the tuition rules, up to that credit's own cap, and only for the current year.</p>
    <h3>What if the notice shows a limit and the school's slip is late?</h3>
    <p>Wait for the slip or the official receipt. The credit uses fees that qualify for the tuition credit, and those fees are the ones the institution certifies. File on time with what you have, and adjust the return when the slip arrives if the course belonged to that tax year.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${L453}">Canada Revenue Agency: Line 45350, Canada training credit</a>, reviewed December 1, 2026</li>
        <li><a href="${P105}">Canada Revenue Agency: Guide P105, Students and Income Tax 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${IDX}">Canada Revenue Agency: Indexation of the Canada training credit income thresholds</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT}">Justice Laws: Income Tax Act, section 122.91</a>, reviewed December 1, 2026</li>
        <li><a href="${ACT5}">Justice Laws: Income Tax Act, subsection 118.5(1.2)</a>, reviewed December 1, 2026</li>
        <li><a href="${S11}">Canada Revenue Agency: Schedule 11 (2025)</a>, reviewed December 1, 2026</li>
        <li><a href="${FEES}">Canada Revenue Agency: Eligible tuition fees</a>, reviewed December 1, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: Federal tax rates for 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: Federal tax rates for 2026</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/tuition-tax-credit-canada/">Tuition tax credit: claim, transfer, or carry forward</a></li>
        <li><a href="/blog/how-to-ask-for-a-raise-canada/">How to ask for a raise</a></li>
        <li><a href="/blog/career-switch-after-tax-lifetime-earnings-canada/">Career-switch math, after tax</a></li>
        <li><a href="/blog/missed-tax-credits/">Tax credits people miss</a></li>
        <li><a href="/blog/negotiate-job-offer-canada/">How to negotiate a job offer</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A course changes what you can ask for. The return only changes what it cost.</strong></p>
        <p>The Canadian Raise Guide covers how to price your work, ask for the increase, and handle a no, which is the conversation this credit does not have for you.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> &middot; <a href="/blog/how-to-ask-for-a-raise-canada/">How to ask for a raise</a> &middot; <a href="/blog/career-switch-after-tax-lifetime-earnings-canada/">Career-switch math</a> &middot; <a href="/blog/tax-deduction-checklist/">Deduction and credit checklist</a> &middot; <a href="/blog/lifelong-learning-plan-llp-canada/">RRSP Lifelong Learning Plan: withdraw for school and repay it</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const canadaTrainingCreditCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'employee',
  slug: 'canada-training-credit-canada',
  title: 'Canada Training Credit: How the $250-a-Year Room Works',
  excerpt:
    'How the Canada training credit limit grows by $250 a year, the age and income tests for 2025, 2026, and 2027, the 50 percent claim on line 45350, and the net cost of a course after the tuition credit.',
  content,
});
