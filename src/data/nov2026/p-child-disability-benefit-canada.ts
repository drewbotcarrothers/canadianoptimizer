import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/government-benefits/family-child/';
const CDB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/child-disability-benefit.html';
const TABLE = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/cdb-table-july-2026.html';
const T4114 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4114/canada-child-benefit.html';
const T2201 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2201.html';

const disclaimer = `General education, not tax, medical or benefits advice. Amounts, the income threshold, the reduction rates, the shared-custody split and the payment rules are from the Canada Revenue Agency's child disability benefit page, its July 2026 to June 2027 guideline table, guide T4114 and the T2201 form page, read on December 2, 2026. The benefit year is July 2026 to June 2027, calculated from the 2025 return. Annual figures beside the guideline table's monthly amounts are this page's multiplication by twelve. The $100,000 walkthrough is arithmetic from the CRA formula, and the cents the table prints are the published monthly amounts. Confirm the notice in your CRA account before you rely on a payment.`;

const content = `<div class="container">

    <div class="hook">
        Approval for the disability tax credit does not, by itself, tell a parent what extra money will arrive. <span class="highlight">The child disability benefit is the tax-free amount the CRA adds to the Canada child benefit.</span> Who qualifies, the July 2026 to June 2027 maximum, and the income where it starts to shrink are in our <a href="${HUB}">family and child benefits hub</a>.
    </div>

    <p>The child disability benefit is a tax-free payment the <a href="${CDB}">Canada Revenue Agency</a> adds to the Canada child benefit for a child under 18 who is approved for the disability tax credit. For July 2026 to June 2027 the maximum is $3,480 a year, or $290.00 a month, for each eligible child. It starts to fall when adjusted family net income is over $82,847.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>You do not file a separate child disability benefit application if you already receive the Canada child benefit for that child. The CRA calculates it once Form T2201 is approved.</li>
            <li>For July 2026 to June 2027 the ceiling is $3,480 a year per eligible child. The reduction is 3.2% of income over $82,847 with one eligible child, and 5.7% with two or more.</li>
            <li>Payments for that benefit year use adjusted family net income from the 2025 return. A first approval can be calculated for the current benefit year and the two before it.</li>
            <li>Shared custody, in guide T4114, pays each parent 50% of what they would have received if the child lived with them all the time, when the child lives with them 40% to 60% of the time.</li>
            <li>This payment is not the Canada Disability Benefit, not the disability tax credit itself, and not an RDSP grant.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who receives it</a></li>
            <li><a href="#amount">The July 2026 amount</a></li>
            <li><a href="#table">Incomes and the monthly amount</a></li>
            <li><a href="#retro">Earlier years and a death</a></li>
            <li><a href="#custody">Shared custody</a></li>
            <li><a href="#apply">How to apply and keep it</a></li>
            <li><a href="#not">What it is not</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who gets the child disability benefit?</h2>
    <p>Two gates, both of them, on the <a href="${CDB}">child disability benefit page</a>. You must be eligible for the Canada child benefit, and the child must be eligible for the disability tax credit. The page describes the payment as tax-free and monthly, for a family caring for a child under 18 who has a severe and prolonged impairment in physical or mental functions. A diagnosis on a letter is not the second gate. The CRA's approval of the disability tax credit is.</p>
    <p>A child is eligible for that credit when a medical practitioner certifies, on <a href="${T2201}">Form T2201, Disability Tax Credit Certificate</a>, that the child has a severe and prolonged impairment in physical or mental functions, and the CRA approves the form. The child disability benefit page says you can send the form at any time during the year. The form page says the same thing in its own words: individuals with a severe and prolonged impairment use T2201 to apply for the credit. How a practitioner completes the form, and why some files are refused, is the <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a>. This page starts after that approval.</p>
    <p>If you already get the Canada child benefit for the child who is eligible for the credit, the CRA says you do not need to apply for the child disability benefit. You get it automatically. If you are not yet on the Canada child benefit, that application is the one that has to exist. <a href="${T4114}">Guide T4114</a> says you can apply with "Apply for child benefits" in My Account or by sending Form RC66, Canada Child Benefits Application. The Canada child benefit's own income test is <a href="/blog/canada-child-benefit-optimization-canada/">the Canada child benefit guide</a>. This page does not reprint that benefit's reduction table. A payment that moved for a reason other than this supplement is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>.</p>
    <p>Guide T4114 also says you are eligible to receive the Canada child benefit in the month following the month you become an eligible individual. The child disability benefit rides inside that payment. It does not have its own payday. Both parents, if there is a spouse or common-law partner, have to file a return every year, including a year with no income, because the CRA calculates the payment from those returns. Adjusted family net income, in the same guide, is family net income minus any universal child care benefit and registered disability savings plan income received, plus any of those amounts repaid. An RDSP withdrawal that the guide treats as RDSP income is therefore not left inside the income figure this benefit reads. The grant and bond rules that put money into that plan are <a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a>.</p>

    <h2 id="amount">How much is the child disability benefit for July 2026 to June 2027?</h2>
    <p>Up to $3,480 a year, which the CRA also writes as $290.00 a month, for each child who is eligible for the disability tax credit. That pair is for the period of July 2026 to June 2027, on the <a href="${CDB}">child disability benefit page</a> and again in <a href="${T4114}">guide T4114</a>. Those payments are based on adjusted family net income from the 2025 tax return. The same pages say July 2025 to June 2026 payments were based on the 2024 return. They do not, on the current child disability benefit page, reprint last year's dollar maximum. Use the July 2026 to June 2027 figures for a payment you are receiving now.</p>
    <p>The benefit starts being reduced when adjusted family net income is greater than $82,847. The CRA states two rates, and only two. For a family with one child eligible for the benefit, the reduction is 3.2% of the amount of adjusted family net income greater than $82,847. For a family with two or more children eligible for the benefit, the reduction is 5.7% of that same excess. A third eligible child does not move the family onto a higher percentage. The 5.7% rate already covers two or more. What changes with a third child is the starting maximum, because the $3,480 ceiling is per eligible child, before that one reduction is subtracted.</p>
    <p>The reduction is a family calculation, not a separate haircut on each child that ignores the others. Read the percentage off the number of children who are eligible for this benefit, which means children approved for the disability tax credit, not every child on the Canada child benefit. A household with three children and one DTC approval uses the 3.2% rate. A household with two DTC approvals uses 5.7%, even if other children in the home are not approved.</p>
    <p>Every July the CRA recalculates the payment from the previous year's adjusted family net income. Income earned in 2026 changes the payment from July 2027, not the deposit this month. The notice in your CRA account is the calculation that was used. How to open that account is <a href="/blog/cra-my-account-guide/">the CRA My Account guide</a>.</p>

    <h2 id="table">What does the CRA's own table show at common incomes?</h2>
    <p>The <a href="${TABLE}">guideline table for July 2026 to June 2027</a> prints a monthly amount at a list of incomes, for one, two and three eligible children. The annual column below is twelve times that monthly figure, our multiplication, not a second number the table prints. Incomes under $82,847 keep the full monthly maximum the table shows: $290.00, $580.00 or $870.00.</p>
    <p class="did-you-know" data-info-gain>At the incomes on the CRA's July 2026 to June 2027 guideline table, one eligible child at $100,000 of adjusted family net income is $244.25 a month, which is $2,931.00 a year when that monthly figure is multiplied by twelve. Two eligible children at the same income are $498.52 a month, or $5,982.24 a year on the same multiplication. The reduction rate does not rise again for a third child.</p>
    <div class="table-wrapper">
        <table>
            <caption>Child disability benefit at incomes the CRA guideline table prints for July 2026 to June 2027 (2025 base year). Monthly amounts are the table's. Annual amounts are those monthly amounts times twelve.</caption>
            <thead>
                <tr><th>Adjusted family net income</th><th>One child, per month</th><th>One child, per year</th><th>Two children, per month</th><th>Two children, per year</th></tr>
            </thead>
            <tbody>
                <tr><td>Under $82,847</td><td>$290.00</td><td>$3,480</td><td>$580.00</td><td>$6,960</td></tr>
                <tr><td>$100,000</td><td>$244.25</td><td>$2,931.00</td><td>$498.52</td><td>$5,982.24</td></tr>
                <tr><td>$145,000</td><td>$124.25</td><td>$1,491.00</td><td>$284.77</td><td>$3,417.24</td></tr>
                <tr><td>$195,000</td><td>$0.00</td><td>$0.00</td><td>$47.27</td><td>$567.24</td></tr>
            </tbody>
        </table>
    </div>
    <p>The $100,000 row is the one worth doing by hand, because it shows how the percentage becomes the table. Income above $82,847 is $17,153. At 3.2%, that excess is $548.896. Subtracting it from the $3,480 maximum leaves $2,931.104 for the year before the payment is turned into a month. The guideline table prints $244.25 a month at that income. Twelve times $244.25 is $2,931.00. That is $0.104 less than the unrounded $2,931.104. Use the monthly amount the table prints when you are checking a notice at one of these incomes. The CRA's child and family benefits calculator is the tool for an income the table does not list.</p>
    <p>At $195,000 the one-child column is $0.00. The 3.2% reduction on the excess over $82,847 is larger than the $3,480 maximum, and the table does not print a negative payment. Two children at that same income are still $47.27 a month on the table, because the higher starting maximum has not yet been used up by the 5.7% rate. A family that only reads the one-child zero, and has two approved children, will think the benefit has ended when the table says it has not.</p>

    <h2 id="retro">Can the CRA pay the child disability benefit for earlier years?</h2>
    <p>Yes, for a limited window, and then only if you ask. The <a href="${CDB}">child disability benefit page</a> says that the first time you get it, the CRA automatically calculates payments for the current benefit year and the two previous benefit years. A benefit year runs from July of one year to June of the next. For years before that two-year window, you send a written request to your tax centre. Guide T4114 says the same rule in payment-period language: if you have already applied for the Canada child benefit, or for an earlier federal child benefit such as the Canada child tax benefit, for a child who is eligible for the disability tax credit, the child disability benefit is calculated automatically for the current period and the two previous Canada child benefit payment periods. Beyond those periods, the written request is required.</p>
    <p>That window is why the date on the T2201 approval matters. An approval that reaches back several years does not, by itself, deposit every past year. The automatic piece is the current benefit year and the two before it. Older years wait for the letter. The guide also says the CRA recalculates after a reassessment of your return or your spouse's or common-law partner's return when the reassessment affects the benefit, after a change in marital status, after a change in the number of eligible children, and after you report a change. A return that was wrong is fixed through the usual change process, which is <a href="/blog/change-tax-return-refile-t1-adj/">how to change a tax return</a>, not by waiting for the next July.</p>
    <p>If an eligible child has died, guide T4114 says you must tell the CRA as soon as possible. If you were the eligible Canada child benefit recipient for a child who passed away on or after January 1, 2026, you may remain eligible for Canada child benefit payments for six additional months, or until the date the child would have turned 18. The guide says that six-month extension also applies to the child disability benefit. The month count is the guide's, and it is not a promise that every file is paid for the full six months if the 18th birthday arrives first.</p>
    <p>Guide T4114 says the CRA generally pays the benefit on the 20th of each month. If the 20th is a Saturday, a Sunday or a federal statutory holiday, the payment is the last business day before the 20th. If the monthly amount is less than $20 you get one lump-sum payment on July 20, 2026, or at a later date, covering the whole period from July 2026 to June 2027. That rule sits in the guide's payment section, immediately after the child disability benefit section, and it is stated for the benefit the guide is describing. If a payment does not arrive on the scheduled day, the guide says to wait five business days before calling. The broader calendar of federal dates is <a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a>.</p>

    <h2 id="custody">How does shared custody split the child disability benefit?</h2>
    <p>Each parent gets 50% of the payment they would have received if the child lived with them all the time, when guide T4114 treats the arrangement as shared custody. The guide calls the child disability benefit an additional monthly benefit included in the Canada child benefit, and it states that 50% split for the payment rather than as a separate percentage under the child disability benefit heading. You share custody if the child lives part of the time with you and the rest of the time with another individual, generally at a different address, on a more or less equal basis. The CRA considers it shared custody if the child lives with you 40% to 60% of the time. The guide's examples are one week with each person, or four days with one and three days with the other. A note on the same page says that, because of illness or summer vacation, the split may be 38% to 62% in a particular month.</p>
    <p>When that test is met, both individuals may be considered primarily responsible for the child's care when the child lives with them. All payments are calculated on each parent's own adjusted family net income. The guide does not describe a split other than that 50%. If you received the full payment only because the other parent chose not to apply, the guide says you may have to repay 50% of the child benefit payments you received, retroactively, if the other parent applies.</p>
    <p>A child who lives with you every second weekend, which the guide calls less than 40% of the time, does not make you eligible for the child and family benefits for that child. Tell the CRA about a new custody arrangement immediately, through "Apply for child benefits" in My Account, with Form RC66, by phone, or in a letter that explains the arrangement. The percentage is where the child lives, not the label on a separation agreement that no longer matches the week.</p>

    <h2 id="apply">How do you apply, and what keeps the payment going?</h2>
    <p>Start with the credit, then the Canada child benefit, and do not send a third form that the CRA has not asked for. The <a href="${CDB}">child disability benefit page</a> says the payment is automatic when you already receive the Canada child benefit for a child who is eligible for the disability tax credit. Guide T4114 says a child is eligible for the credit when the CRA has approved Form T2201 for that child. Send T2201 when the practitioner has completed it. Send the Canada child benefit application if no one is receiving that benefit for the child yet. Proof of birth is required if the CRA has not previously paid benefits to anyone for the child, and the guide says that proof must include the child's last name, given name and date of birth.</p>
    <p>To keep the payment, you must remain eligible for the Canada child benefit and the child must remain eligible for the disability tax credit. File a return on time every year, even with no income or with income that is tax exempt, and your spouse or common-law partner must file too. Update your address, your direct deposit and your marital status. The child disability benefit page says benefit payments can be interrupted when that information is stale. Guide T4114 says to tell the CRA by the end of the month following the month a marital status changes, and not to report a separation until you have been separated for more than 90 consecutive days. After a separation that meets that test, the payment is recalculated on the new family income starting the month after the status changed.</p>
    <p>If you were overpaid, the guide says the CRA sends a notice of the amount due and may keep all or part of future Canada child benefit payments, income tax refunds or Canada Groceries and Essentials Benefit payments until the balance is repaid. That recovery can also apply to other programs the CRA administers. A child who is born, who starts living with you, or whose custody becomes shared is reported as a change in the number of children. There is no extra child disability benefit form for those events if the credit is already approved and the Canada child benefit file is updated.</p>

    <h2 id="not">How is this different from the Canada Disability Benefit, the credit and an RDSP?</h2>
    <p>The child disability benefit is paid to the family, with the Canada child benefit, for a child under 18. It is tax-free. It uses the income test on this page. The Canada Disability Benefit is a different program, with its own application and its own amount, for an adult who has the credit. The <a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit guide</a> is that payment. An approval that puts a child on this supplement does not enrol the child in the adult benefit, and an adult benefit does not replace this one while the child is under 18.</p>
    <p>The disability tax credit itself is a non-refundable credit on a return. It can reduce tax a supporting person owes. It does not deposit the $3,480. Families can have both: the credit on a return, and this supplement inside the Canada child benefit, if each rule is met. The credit is also the gate to a registered disability savings plan. Grants and the Canada Disability Savings Bond follow that plan's own income test and contribution rules. Opening the plan does not increase the child disability benefit, and this benefit does not require a contribution. The guide's definition of adjusted family net income removes RDSP income from the figure this payment uses. That is a reason to know which dollars are which, not a reason to skip the plan.</p>
    <p>Provincial children's benefits are a separate layer. Guide T4114 says the CRA uses the Canada child benefit application for several provincial and territorial child benefits, so you do not apply to the province separately for those, and that shared custody pays 50% of the provincial or territorial amount you would have received if the child lived with you all the time. Those programs are not this supplement. The map of the tests is <a href="/blog/provincial-benefits-programs-canada/">provincial benefits</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you apply for the child disability benefit separately?</h3>
    <p>No, if you already receive the Canada child benefit for a child the CRA has approved for the disability tax credit. The child disability benefit page says you get it automatically. You still have to file Form T2201 and have it approved, and you still have to be on the Canada child benefit for that child.</p>
    <h3>What is the maximum child disability benefit right now?</h3>
    <p>For July 2026 to June 2027, up to $3,480 a year, or $290.00 a month, for each eligible child, if adjusted family net income is not over $82,847. The CRA's guideline table prints $290.00, $580.00 and $870.00 a month for one, two and three eligible children under that income.</p>
    <h3>When does the child disability benefit start to go down?</h3>
    <p>When adjusted family net income is greater than $82,847. The reduction is 3.2% of the excess with one eligible child and 5.7% of the excess with two or more eligible children. The percentage does not increase again at a third child.</p>
    <h3>Is the child disability benefit taxable?</h3>
    <p>No. The CRA calls it a tax-free monthly payment. It is added to the Canada child benefit. It is not a taxable pension, and the child disability benefit page does not tell you to report it as income.</p>
    <h3>How far back will the CRA pay after a late T2201 approval?</h3>
    <p>Automatically, for the current benefit year and the two previous benefit years, if you are already on the Canada child benefit for that child. Years before that window need a written request to your tax centre. The benefit year runs from July to June.</p>
    <h3>Does shared custody cut the child disability benefit in half?</h3>
    <p>Each parent gets 50% of the payment they would have received if the child lived with them all the time, calculated on that parent's own adjusted family net income, when the CRA treats the arrangement as shared custody. The guide uses a 40% to 60% living arrangement as that test. A weekend-only arrangement under 40% is not shared custody and is not eligibility.</p>
    <h3>What if my child dies?</h3>
    <p>Tell the CRA as soon as possible. If you were the eligible Canada child benefit recipient and the child passed away on or after January 1, 2026, guide T4114 says you may remain eligible for six additional months, or until the child would have turned 18, and that this extension applies to the child disability benefit.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CDB}">Canada Revenue Agency: child disability benefit</a>, reviewed December 2, 2026</li>
        <li><a href="${TABLE}">Canada Revenue Agency: child disability benefit guideline table, July 2026 to June 2027 (2025 base year)</a>, reviewed December 2, 2026</li>
        <li><a href="${T4114}">Canada Revenue Agency: guide T4114, Canada child benefit, including the child disability benefit, shared custody and payment rules</a>, reviewed December 2, 2026</li>
        <li><a href="${T2201}">Canada Revenue Agency: Form T2201, Disability Tax Credit Certificate</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit</a> — the T2201 approval this payment requires.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada child benefit</a> — the payment this supplement is added to.</li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a> — the July reset and the other reasons a deposit moves.</li>
        <li><a href="/blog/canada-disability-benefit-guide/">Canada Disability Benefit</a> — the adult payment that uses the same credit and is not this supplement.</li>
        <li><a href="/blog/rdsp-grants-bonds-canada/">RDSP grants and bonds</a> — the savings match that also starts with the credit.</li>
        <li><a href="/blog/canada-benefit-payment-dates/">Canada benefit payment dates</a> — the calendar the 20th sits on.</li>
        <li><a href="/blog/provincial-benefits-programs-canada/">Provincial benefits</a> — the tests a provincial children's benefit uses.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The credit, the child benefit and the adult disability benefit are three files.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, including the Canada child benefit and the disability tax credit that this supplement depends on. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/bc-family-benefit-guide/">B.C. family benefit: 2026–27 amounts, thresholds and payments</a> &middot; <a href="/blog/alberta-child-and-family-benefit-guide/">Alberta child and family benefit: amounts and how it is paid</a> &middot; <a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a> &middot; <a href="/blog/provincial-benefits-programs-canada/">Provincial benefits: a map of tests, not a directory</a> &middot; <a href="/blog/cpp-childrens-benefit-canada/">CPP children's benefit: amounts, age limits and student rules</a> &middot; <a href="/blog/ccb-shared-custody-canada/">Canada child benefit and shared custody</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ontario-child-benefit-guide/">Ontario Child Benefit: 2026–27 amounts and threshold</a></li>
        <li><a href="/blog/quebec-family-allowance-guide/">Quebec Family Allowance (Allocation famille)</a></li>
        <li><a href="/blog/nova-scotia-child-benefit-guide/">Nova Scotia Child Benefit: 2026–27 rates</a></li>
        <li><a href="/blog/new-brunswick-child-tax-benefit-guide/">New Brunswick Child Tax Benefit & NBWIS</a></li>
        <li><a href="/blog/newfoundland-labrador-child-benefit-guide/">Newfoundland & Labrador Child Benefit & ECNS</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const childDisabilityBenefitCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'family-child',
  slug: 'child-disability-benefit-canada',
  title: 'Child Disability Benefit: Who Gets It and How Much It Pays',
  excerpt:
    'The child disability benefit is a tax-free Canada child benefit supplement for a child approved for the disability tax credit. July 2026 to June 2027 maximum, the $82,847 reduction, and a CRA table.',
  content,
});
