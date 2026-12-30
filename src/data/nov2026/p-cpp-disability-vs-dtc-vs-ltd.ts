import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/government-benefits/disability/';
const CPPD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/eligibility.html';
const AMT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/benefit-amount.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/apply.html';
const AFTER = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/after-apply.html';
const RECV = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp-disability-benefit/receive-benefits.html';
const DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/eligible-dtc.html';
const T2201 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html';
const L316 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31600-disability-amount-self.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const RDSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-disability-savings-plan-rdsp.html';
const CDBE = 'https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/eligibility.html';
const CDBA = 'https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount.html';
const L104 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-10400-other-employment-income.html';
const L114 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/insurance/disability.html';
const CCB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html';

const disclaimer = `General education, not tax, medical, insurance or benefits advice. CPP disability rules, amounts and timelines are from Service Canada pages read on December 14, 2026. The disability tax credit description, Form T2201 and the 2025 line 31600 amounts are from the Canada Revenue Agency, read the same day. The 2026 and 2027 disability amounts are from the CRA indexation chart. The 14% figure used to price the credit is the first federal rate on the CRA's 2026 rates page, and the dollar credit is this page's multiplication. Long-term disability tax rules are the CRA's line 10400 page. The offset description and the 60% to 70% range are the Financial Consumer Agency of Canada's general words, not a plan booklet. The Canada Disability Benefit figures are from Canada.ca for July 2026 to June 2027. No insurer's contract is quoted. Confirm a file with Service Canada, the CRA and the insurer.`;

const content = `<div class="container">

    <div class="hook">
        Three programs use the word disability and then pay, credit or insure completely different things. Mixing them up is how a household waits for a cheque that was never going to arrive. The map of who pays, and what approval unlocks, is in our <a href="${HUB}">disability benefits hub</a>.
    </div>

    <p>They are three different tests. The Canada Pension Plan disability benefit is a monthly pension from Service Canada, and, if you live in Canada, tax is not taken off the monthly payment automatically. The disability tax credit is a non-refundable credit the Canada Revenue Agency approves. Private long-term disability is an insurance contract, and the Financial Consumer Agency of Canada says many plans reduce their payment when other disability income starts.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>CPP disability, for 2026, is a basic $610.46 a month plus an amount tied to contributions, up to $1,741.20. You must be 18 to 65, unable to work any job regularly, and meet a contribution test.</li>
            <li>The disability amount on a 2025 return is $10,138 on line 31600 if the CRA has approved Form T2201. The indexation chart lists $10,341 for 2026 and $10,610 for 2027. That chart amount is not a monthly cheque.</li>
            <li>Approval for one program is not approval for the others. The Canada Disability Benefit asks for the tax credit. CPP disability does not.</li>
            <li>If you paid the whole wage-loss plan yourself, the CRA says the benefits are not taxable. If the employer paid any of the premium, the Financial Consumer Agency of Canada says the benefits are taxed.</li>
            <li>Service Canada aims to decide a CPP disability application in 120 calendar days, or 5 business days when it confirms a terminal illness.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#table">The comparison</a></li>
            <li><a href="#cpp">What CPP disability pays</a></li>
            <li><a href="#dtc">What the tax credit is worth</a></li>
            <li><a href="#ltd">What private long-term disability does</a></li>
            <li><a href="#interact">How the three interact</a></li>
            <li><a href="#unlocks">What the tax credit unlocks</a></li>
            <li><a href="#apply">How to apply, and how long it takes</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="table">How do CPP disability, the disability tax credit and long-term disability differ?</h2>
    <p>They answer different questions: income you cannot earn, tax you might owe, and a contract you or your employer bought. Passing one test does not pass the others.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> one comparison of who qualifies, who administers the file, whether the money is taxed, what an approval unlocks, and how you apply. The 2026 disability amount of $10,341 times the 14% federal rate is $1,447.74, this page's multiplication, not a figure the CRA prints as a refund.</p>
    <div class="table-wrapper">
        <table>
            <caption>CPP disability, the disability tax credit and private long-term disability. Amounts are the ones the named page prints. The credit dollar is this page's multiplication.</caption>
            <thead>
                <tr><th>Question</th><th>CPP disability</th><th>Disability tax credit</th><th>Private long-term disability</th></tr>
            </thead>
            <tbody>
                <tr><td>Who qualifies</td><td>Age 18 to 65, a disability that stops regular work at any job and is long-term or likely to cause death, plus a contribution test</td><td>A medical practitioner certifies a severe and prolonged impairment in one category, significant limitations in two or more, or life-sustaining therapy</td><td>The contract. FCAC says coverage generally starts when short-term disability, sick leave or EI sickness ends</td></tr>
                <tr><td>Who runs it</td><td>Service Canada</td><td>Canada Revenue Agency</td><td>The insurer. There is no national administrator</td></tr>
                <tr><td>Is it taxed?</td><td>You can owe tax at filing. If you live in Canada, tax is not taken off the monthly payment unless you ask</td><td>It is a non-refundable credit. It is not a payment</td><td>Not taxable if you paid the whole premium. Taxed if the employer paid any of it</td></tr>
                <tr><td>What it unlocks</td><td>A pension, and a child's benefit can be claimed on the same application. Not the tax credit</td><td>The credit, an RDSP, and the Canada Disability Benefit</td><td>A contractual income. Many plans then shrink that income if CPP disability is paid</td></tr>
                <tr><td>How you apply</td><td>My Service Canada Account or a paper form, then a medical form. Aim is 120 calendar days</td><td>Form T2201, digital or by mail. A practitioner completes part of it</td><td>The employer's booklet or the insurer. Not a government form</td></tr>
            </tbody>
        </table>
    </div>
    <p>The deep file on the pension itself is <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>. The form, the refusals and the transfer of unused credit are <a href="/blog/disability-tax-credit-canada-guide/">the disability tax credit guide</a>. Whether a group benefit is taxed, including the slip, is <a href="/blog/long-term-disability-benefits-taxable-canada/">whether long-term disability benefits are taxable</a>. This page is the interaction, not a second copy of any of those.</p>

    <h2 id="cpp">What is the CPP disability benefit, and what does it pay in 2026?</h2>
    <p>It is a monthly pension for someone who cannot work regularly because of a disability, paid by Service Canada out of the Canada Pension Plan. For 2026 the basic monthly amount is $610.46 and the maximum monthly payment is $1,741.20.</p>
    <p>The <a href="${ELIG}">eligibility page</a> lists three requirements, and you need all of them. Age: between 18 and 65. Someone who recently turned 65 is still encouraged to apply because a retroactive payment may remain. Someone already on a CPP retirement pension for less than 15 months may still qualify. Someone on that pension for more than 15 months is pointed to the post-retirement disability benefit, and a disability application is also considered for that other payment. Disability: a mental or physical disability that stops you from working at any job on a regular basis, and that is long-term and not expected to get better, or is likely to cause death. Contributions: Service Canada looks at the six years before the disability stopped the work. Enough means contributions in 4 of those 6 years, or in 3 of those 6 years with at least 25 years of contributions in total. A late-applicant look-back can use the years before the disability began. Quebec residents apply to the Quebec Pension Plan instead. The statute's "severe and prolonged" wording is the legal version of that second test. This article uses the plain-language test the eligibility page prints.</p>
    <p>The <a href="${AMT}">amount page</a> splits the 2026 payment into the basic $610.46 and a further amount based on contributions. It prints the maximum of $1,741.20 and says neither the maximum nor an average is guaranteed. A disability benefit combined with a survivor's pension has a maximum of $1,756.14 as of January 2026 on that page. The amount page also says CPP disability does not pay for medications or devices, and that disability income from a private insurer or a province may continue alongside it. Those other payers may change their own payment if CPP disability is approved. The page tells you to ask them. It does not print an offset percentage.</p>
    <p>Tax is a filing event, not a deduction on the way in. The <a href="${RECV}">page on receiving the benefit</a> says that if you live in Canada, taxes are not automatically taken off monthly CPP payments, and that you can ask for monthly tax deductions so you do not owe when you file. The <a href="${L114}">line 11400 page</a>, written for benefits received in 2025, puts the disability benefit in box 16 of the T4A(P). That box is included in box 20. The page says the disability amount is earned income for RRSP and PRPP purposes. Use the slip for the year you are filing. The pension, the contribution record and the appeal path in full are the <a href="/blog/cpp-disability-benefit-canada/">CPP disability guide</a>.</p>
    <p>Work is allowed inside published lines, and outside them it can end the benefit. The receiving page says you must contact Service Canada once you earn over $7,400 before tax in 2026. If you return to work on a regular basis, you may be able to keep the benefit for three months while Service Canada evaluates whether the work is sustainable. Volunteering or school that totals more than 15 hours a week for four months or longer has to be reported. Below that hours line, the page's own example does not require a report. Stopping the benefit and then being unable to continue, for the same or a related disability, may qualify you for reinstatement. The page's example of automatic reinstatement is a disability that returns within two years, so the benefit can restart without a new application.</p>

    <h2 id="dtc">What is the disability tax credit, and what is the 2026 amount?</h2>
    <p>It is a non-refundable credit that reduces federal tax someone owes. It is not a monthly pension, and a diagnosis by itself is not the approval.</p>
    <p>The <a href="${DTC}">credit overview</a> says you may apply if you have a severe and prolonged impairment, and that you claim the credit at tax time if the CRA approves. The point of the credit, in the CRA's words, is to offset some of the extra costs of the impairment by reducing tax. If nobody in the transfer rules owes federal tax, a non-refundable credit does not become a refund by itself.</p>
    <p>The <a href="${WHO}">eligibility page</a> says a medical practitioner certifies a severe and prolonged impairment in one category, significant limitations in two or more categories, or therapy to support a vital function. Marked restriction, on that page, means you are unable to do the activity, or it takes three times longer than someone of similar age without the impairment, even with therapy, medication and devices. The restriction is present all or almost all of the time, which the page interprets as generally at least 90%, and it has lasted or is expected to last at least 12 months. The categories include walking, mental functions, dressing, feeding, eliminating, hearing, speaking, vision and life-sustaining therapy. Two or more significant limitations can be combined when one of them is not, on its own, a marked restriction. The practitioner describes effects. The CRA decides.</p>
    <p><a href="${T2201}">Form T2201</a> is the paper certificate. You complete your part, the practitioner completes theirs, and you send the form in. The <a href="${DTC}">credit overview</a> says the other route is the digital application form or mail, and that you may not send DTC forms through the submit-documents section of a CRA account.</p>
    <p>Amounts depend on which page you are reading, because they are for different years. <a href="${L316}">Line 31600</a> says that if you are approved, you may claim a disability amount of $10,138 on the 2025 return, plus up to $5,914 if you were under 18 at the end of 2025. The <a href="${INDEX}">indexation chart</a> lists the disability amount as $10,341 for 2026 and $10,610 for 2027, and the supplement for children with disabilities as $6,032 for 2026 and $6,189 for 2027. The line 31600 page has not been rewritten onto those later figures. The <a href="${RATES}">2026 rates page</a> puts the first federal rate at 14%. Multiplying the 2026 disability amount by that rate gives $1,447.74. That product is this page's arithmetic. It is the federal tax the credit can offset in 2026 if the return has at least that much federal tax left and the person can claim the full amount. It is not a cheque, and the CRA does not print $1,447.74 on the indexation chart.</p>

    <h2 id="ltd">What is private long-term disability, and when is it taxable?</h2>
    <p>It is income replacement under an insurance contract, usually arranged by an employer and sometimes bought individually. There is no national monthly maximum, because the contract sets the benefit.</p>
    <p>The <a href="${FCAC}">Financial Consumer Agency of Canada</a> says disability insurance generally replaces between 60% and 85% of income, up to a maximum, for a specified time. It says most long-term plans replace 60% to 70% of normal income, and that long-term coverage generally begins when short-term disability, employer sick leave or EI sickness benefits end. Some plans, it says, may pay for up to two years if you cannot return to your own job, and after two years you may continue to receive benefits if you cannot do any job. Those are FCAC's general ranges. They are not your booklet. The short-term layer, and how it sits beside EI sickness, is <a href="/blog/short-term-disability-vs-ei-sickness-canada/">short-term disability versus EI sickness</a>. The contract's own-occupation and any-occupation wording is <a href="/blog/disability-insurance-canada-guide/">the disability insurance guide</a>.</p>
    <p>Tax turns on who paid the premium. The <a href="${L104}">line 10400 page</a> says amounts for loss of employment income payable under a sickness, accident, disability or income-maintenance plan must be reported as income, and that if you pay the entire cost of the plan the amounts are not taxable. If you made contributions to the plan after 1967 that you did not report on a previous return, you report what you received minus those contributions. FCAC says the same split in plain words: benefits are generally tax-free when you pay the entire premium, and they are subject to income tax when the employer pays all or part of the premium. A plan that lets you take over the premium is a contract choice. This page does not describe any one insurer's election. The slip and the line on the return are the <a href="/blog/long-term-disability-benefits-taxable-canada/">taxable-benefits article</a>.</p>

    <h2 id="interact">How do CPP disability and a private plan affect each other?</h2>
    <p>The pension can continue beside a private benefit, and the private benefit often shrinks when the pension is approved. The tax credit does not pay either of them, and neither of them approves the tax credit.</p>
    <p>Service Canada's amount page says you may still be eligible for CPP disability if you already receive disability income from a private insurer or a provincial program, and that those other sources may change their payments if you are approved. FCAC is more direct about the direction of the change. It says any benefits from an insurance plan may reduce, or offset, the income you get from another one, and that many long-term plans reduce their benefit as soon as you get other disability income. It also says that with more than one insurance plan, income usually will not be higher than 60% to 85% of regular pay, and that you should ask the insurer how that plan handles the offset. This article stops there. It does not state a percentage for a named company, and it does not say every Canadian contract offsets CPP disability. Some may not. The booklet is the contract.</p>
    <p>The tax credit is a third file. The Canada Disability Benefit eligibility page requires the credit. The CPP disability eligibility page does not. People who receive CPP disability, a private benefit, or both, still complete T2201 if they want the credit. A refusal on the pension is not a refusal of the credit, and an approval of the credit is not an approval of the pension. The tests are written differently on purpose: one is about regular work at any job, the other is about a marked restriction in daily living or life-sustaining therapy.</p>
    <p>Order follows the gate each program actually prints. The credit comes first if the goal is the Canada Disability Benefit or an RDSP, because those ask for an approval that already exists. CPP disability can be filed without that approval, and an insurer may ask you to file it because the contract offsets. Filing the pension because an insurer asked is not the same step as filing T2201. Doing both, when both might apply, is two applications, not one package.</p>

    <h2 id="unlocks">What does disability tax credit approval unlock?</h2>
    <p>The credit itself, a registered disability savings plan, and the Canada Disability Benefit for a working-age adult who also meets that benefit's other tests. The child disability benefit, paid with the Canada child benefit, is a further CRA payment that uses the same approval.</p>
    <p>The <a href="${RDSP}">RDSP page</a> describes the plan as a way for someone approved for the credit to save for long-term security. Grants and bonds hang off that approval. The dollar match and the repayment rules are <a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a>. This page does not restate the grant table.</p>
    <p>The <a href="${CDBE}">Canada Disability Benefit eligibility page</a> says you must be 18 to 64, approved for the disability tax credit, a resident of Canada for tax purposes, and one of the listed immigration statuses, and that you and a spouse or partner must have filed the 2025 return to receive payments. Someone under 18 can apply up to six months before turning 18. The application is not processed until that birthday, and no eligibility decision or payment is made until after it. The <a href="${CDBA}">amount page</a> says that for July 2026 to June 2027 the maximum is $204.20 a month, that a single person has a working-income exemption of up to $10,210, and that a couple has a combined exemption of up to $14,294. The same page warns that its worked examples and the estimator are still on July 2025 to June 2026 data, when the maximum was $200 a month and the single exemption was $10,000. Use the July 2026 to June 2027 lines for a current estimate, and treat a printout from the estimator as the older period until the page says otherwise. Who qualifies in full, and the payment calendar, is <a href="/blog/canada-disability-benefit-guide/">the Canada Disability Benefit guide</a>.</p>
    <p>A child who is approved for the credit can also bring a child disability benefit on top of the Canada child benefit. It is not the adult Canada Disability Benefit, and the letters both get shortened to the same initials. The amounts and the reduction are <a href="/blog/child-disability-benefit-canada/">the child disability benefit</a>. The <a href="${INDEX}">indexation chart</a> lists a maximum child disability benefit of $3,480 in its 2026 column and $3,570 in its 2027 column, and a family-net-income line where that benefit starts to phase out. The <a href="${CCB}">child-benefit calculation page</a> says Canada child benefit payments are not taxable, and it still walks through a child disability benefit maximum of $3,411 for July 2025 to June 2026. Match the figure to the benefit year before you budget it.</p>

    <h2 id="apply">How do you apply, and how long does CPP disability take?</h2>
    <p>CPP disability is a Service Canada application plus a medical form. The tax credit is Form T2201. Long-term disability is a claim on the contract. They do not share a queue.</p>
    <p>The <a href="${APPLY}">CPP apply page</a> gives two steps. First, apply online through My Service Canada Account, or on paper. The paper choice splits into a terminal-illness form and a form for a severe and prolonged disability that is not terminal. Second, after the application is in, a health professional completes the medical form. Service Canada pays up to $175 toward that form. If the professional charges more, you pay the difference. The date Service Canada receives the application can affect when the benefit starts.</p>
    <p>The same page says the aim is a decision within 120 calendar days. If Service Canada confirms a terminal illness, the aim is 5 business days. It defines a terminal illness as a disease that cannot be cured or adequately treated and is likely to result in death within 6 months. The <a href="${AFTER}">after-you-apply page</a> says you have 90 days from the date you receive the decision letter to ask for a reconsideration. A later appeal, if the reconsideration fails, is a separate step. The deadlines and the tribunal are in the CPP disability guide. This page does not restate them beyond the 90 days the reconsideration page prints.</p>
    <p>T2201 does not publish a processing-time promise on the pages read for this article. The overview explains that the CRA reviews the certificate and then you claim the credit on a return, including prior years the approval covers, under the CRA's own window. Do not assume a CPP disability decision date is a T2201 decision date. They are different offices.</p>
    <p>An insurer's claim form is whatever the booklet names. FCAC tells you to ask the employer first whether a group plan already exists, and to ask whether benefits are taxable and whether premiums continue while you are disabled, before you buy a second policy. A group plan that ends when the job ends is a different problem from the tax question. The insurance guide is the place for that gap.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does CPP disability approval also approve the disability tax credit?</h3>
    <p>No. The pension asks whether you can work regularly at any job. The credit asks whether a practitioner will certify a marked restriction or life-sustaining therapy, and whether the CRA agrees. Each application stands on its own.</p>
    <h3>Is the disability tax credit a monthly payment?</h3>
    <p>No. It reduces federal tax. The monthly amounts people confuse with it are the CPP disability pension and, for someone who already has the credit, the Canada Disability Benefit.</p>
    <h3>Will my long-term disability cheque fall if CPP disability is approved?</h3>
    <p>It may. Service Canada says other payers may change their payment, and the Financial Consumer Agency of Canada says many long-term plans reduce the benefit when other disability income starts. The contract, not this page, sets the offset.</p>
    <h3>What is the CPP disability maximum in 2026?</h3>
    <p>Service Canada prints $1,741.20 a month, which includes a basic $610.46. A combined disability benefit and survivor's pension is listed at $1,756.14 as of January 2026. Your award can be lower.</p>
    <h3>Does the Canada Disability Benefit require CPP disability?</h3>
    <p>No. It requires the disability tax credit, age 18 to 64, residence, a filed return, and one of the status tests on the eligibility page. A CPP disability refusal does not close it.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ELIG}">Service Canada: CPP disability benefits, do you qualify</a>, reviewed December 14, 2026</li>
        <li><a href="${AMT}">Service Canada: CPP disability benefit amount</a>, reviewed December 14, 2026</li>
        <li><a href="${APPLY}">Service Canada: apply for CPP disability benefits</a>, reviewed December 14, 2026</li>
        <li><a href="${AFTER}">Service Canada: after you apply for CPP disability benefits</a>, reviewed December 14, 2026</li>
        <li><a href="${RECV}">Service Canada: receiving CPP disability benefits</a>, reviewed December 14, 2026</li>
        <li><a href="${DTC}">Canada Revenue Agency: disability tax credit</a>, reviewed December 14, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: who is eligible for the disability tax credit</a>, reviewed December 14, 2026</li>
        <li><a href="${T2201}">Canada Revenue Agency: Form T2201</a>, reviewed December 14, 2026</li>
        <li><a href="${L316}">Canada Revenue Agency: line 31600, disability amount for self</a>, reviewed December 14, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 14, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: current year tax rates and income brackets (2026)</a>, reviewed December 14, 2026</li>
        <li><a href="${RDSP}">Canada Revenue Agency: registered disability savings plan</a>, reviewed December 14, 2026</li>
        <li><a href="${CDBE}">Canada.ca: Canada Disability Benefit, do you qualify</a>, reviewed December 14, 2026</li>
        <li><a href="${CDBA}">Canada.ca: Canada Disability Benefit, how much you could receive</a>, reviewed December 14, 2026</li>
        <li><a href="${L104}">Canada Revenue Agency: line 10400, other employment income</a>, reviewed December 14, 2026</li>
        <li><a href="${L114}">Canada Revenue Agency: line 11400, CPP or QPP benefits</a>, reviewed December 14, 2026</li>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: disability insurance</a>, reviewed December 14, 2026</li>
        <li><a href="${CCB}">Canada Revenue Agency: Canada child benefit, how payments are calculated</a>, reviewed December 14, 2026</li>
        <li><a href="${CPPD}">Service Canada: CPP disability benefit overview</a>, reviewed December 14, 2026</li>
    </ul>

    <div class="cta-section">
        <p><strong>A credit, a pension and a contract are three files.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for the federal benefits that sit beside a private plan.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/dtc-retroactive-adjustment-canada/">Claiming the Disability Tax Credit retroactively</a></li>
        <li><a href="/blog/cpp-post-retirement-disability-benefit-canada/">CPP Post-Retirement Disability Benefit</a></li>
        <li><a href="/blog/odsp-ontario-disability-support-program-canada/">Ontario Disability Support Program (ODSP)</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppDisabilityVsDtcVsLtdPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'disability',
  slug: 'cpp-disability-vs-dtc-vs-ltd',
  title: 'CPP Disability vs Disability Tax Credit vs Long-Term Disability',
  excerpt:
    'CPP disability is a taxable monthly pension. The disability tax credit is a non-refundable credit that unlocks the RDSP and the Canada Disability Benefit. Private long-term disability is a contract that often offsets the pension.',
  content,
});
