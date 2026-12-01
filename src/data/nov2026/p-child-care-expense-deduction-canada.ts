import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/taxes/credits-deductions/';
const ELIG = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/who-eligible.html';
const EXP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/expenses-claim.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/who-claim-deduction.html';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21400-child-care-expenses/how-claim.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c1-child-care-expense-deduction.html';
const T778 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t778.html';
const IDX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const S63 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-63.html';

const disclaimer = `General education, not tax advice. The 2025 eligibility rules come from the Canada Revenue Agency's line 21400 pages, read on December 1, 2026. The annual caps, the two-thirds limit, the one-fortieth weekly limit, and the earned-income definition come from Income Tax Folio S1-F3-C1 and section 63 of the Income Tax Act, read the same day. The folio says those annual caps apply for 2015 and subsequent years. The child's income ceiling and the disability-supplement threshold come from the CRA indexation table, also read December 1, 2026. The two-earner tables use illustration incomes and illustration fees, not a real household. Form T778 is what produces the deduction on a return.`;

const content = `<div class="container">

    <div class="hook">
        Daycare, a day camp, and a nanny are not a credit. <span class="highlight">They are a deduction on line 21400, and for 2025 the lower-income spouse is the one who has to claim it unless a listed exception applies.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, is the cap per child, the two-thirds test, and what the receipt has to show.
    </div>

    <p>Child care paid for 2025 so you could work, run a business, or study is deducted on line 21400 using Form T778. The cap is $8,000 for a child under 7 at year-end, $5,000 for an older eligible child, and $11,000 if the disability tax credit applies to that child. It also cannot exceed two-thirds of the claimant's earned income, and the spouse with the lower net income must claim it unless an exception applies.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The annual caps have been $8,000, $5,000, and $11,000 since the 2015 tax year. The folio, modified December 9, 2024, still states them for 2015 and later years. They are not a new 2026 indexed figure.</li>
            <li>The deduction is the least of the fees that qualify, two-thirds of the claimant's earned income, and the total of the annual caps. The person with the lower net income claims it.</li>
            <li>The higher-income spouse claims only in the situations in Part C or Part D of Form T778: student, infirmity, prison, or a separation that meets the 90-day test. Their claim is limited by the weeks or months that situation lasted.</li>
            <li>A week of boarding school or overnight camp counts only up to one-fortieth of that child's annual cap. For a child under 7 that weekly figure is $200.</li>
            <li>You cannot carry unused fees to another year. The receipt stays in your file. If an individual provided the care, the receipt needs their social insurance number.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who is an eligible child</a></li>
            <li><a href="#caps">The annual caps</a></li>
            <li><a href="#two-thirds">Who claims, and the two-thirds test</a></li>
            <li><a href="#exception">When the higher-income spouse can claim</a></li>
            <li><a href="#counts">What counts</a></li>
            <li><a href="#excluded">What does not count</a></li>
            <li><a href="#receipts">Receipts and Form T778</a></li>
            <li><a href="#quebec">Quebec and the disability supplement</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who is an eligible child for 2025?</h2>
    <p>A child under 16 at any time in 2025, or a child who has a mental or physical infirmity and was dependent on you or your spouse or common-law partner. The CRA's <a href="${ELIG}">who-is-eligible page</a> for line 21400, which is written for the 2025 tax year, also requires that the child be yours or your spouse's or common-law partner's, or that the child be dependent on one of you and have 2025 net income of $16,129 or less.</p>
    <p>That $16,129 is the 2025 maximum basic personal amount. <a href="${FOLIO}">Income Tax Folio S1-F3-C1</a> defines an eligible child who is not your or your spouse's or common-law partner's child as a child dependent on you whose income does not exceed the unreduced maximum basic personal amount for the year, and it points to the indexation table for the current figure. The <a href="${IDX}">indexation table</a> sets that maximum at $16,452 for 2026 and $16,879 for 2027. The 2025 eligibility page is the one that prints $16,129 for a 2025 return. A child of you or your spouse does not face that income ceiling on the eligibility page. The child has to have lived with you or the other supporting person when the expense was incurred.</p>
    <p>Someone else has to have been paid to look after the child so that you, or the other person, could earn employment income, carry on a business alone or as an active partner, carry on research for which a grant was received, or attend school in a program that qualifies. The program has to be offered by a secondary school, college, university, or other designated educational institution, including an institution certified by the Minister of Employment and Social Development Canada for courses that develop or improve occupational skills. It has to last at least three consecutive weeks. Full-time means at least 10 hours a week on courses or work in the program. Part-time means at least 12 hours in a calendar month on courses in the program.</p>
    <p>The services have to have been provided in Canada by a Canadian resident, with the exceptions the eligibility page prints. A factual resident or a deemed resident who lived outside Canada for all or part of 2025 can claim fees paid to a non-resident for services outside Canada. Someone who immigrated or emigrated in 2025 can claim fees for the period they were in Canada, if they otherwise qualify. The folio adds a border rule: services in the United States can qualify for a resident who lives near the border when the place is closer, by a reasonably accessible route, than any place in Canada where the services are available. That rule does not cover a boarding school or camp outside Canada.</p>
    <p>There also has to be a supporting-person test. Either you are the only person supporting the child, or another person lived with you at any time in 2025 and at any time in the first 60 days of 2026 and that person was the child's parent, your spouse or common-law partner if you are the child's father or mother, or someone claiming line 30400, 30425, 30450, or 30500 for the child. Those caregiver lines are a separate claim, covered in the <a href="/blog/canada-caregiver-credit-canada/">Canada caregiver credit guide</a>.</p>

    <h2 id="caps">What is the annual cap for each child?</h2>
    <p>For 2015 and later years the folio sets four amounts. They are the annual child care expense amount, and they are the cap even when you paid more.</p>
    <div class="table-wrapper">
        <table>
            <caption>Annual child care expense amount for 2015 and subsequent years, from Folio S1-F3-C1</caption>
            <thead><tr><th>The child</th><th>Annual cap</th><th>Weekly boarding or overnight-camp limit</th></tr></thead>
            <tbody>
                <tr><td>Under 7 at the end of the year, and the disability tax credit cannot be claimed for the child</td><td>$8,000</td><td>$200, which is one-fortieth of $8,000</td></tr>
                <tr><td>Over 6 at the end of the year and under 16 at any time during the year, disability tax credit not claimable</td><td>$5,000</td><td>$125, which is one-fortieth of $5,000</td></tr>
                <tr><td>Over 15 throughout the year, with a physical or mental infirmity, and dependent on you or your spouse or common-law partner</td><td>$5,000</td><td>$125</td></tr>
                <tr><td>A child for whom the disability tax credit may be claimed under section 118.3, at any of those ages</td><td>$11,000</td><td>$275, which is one-fortieth of $11,000</td></tr>
            </tbody>
        </table>
    </div>
    <p>The weekly figures are not a second cap on daycare. The folio defines the periodic child care expense amount as one-fortieth of the annual amount, and it uses that periodic amount to limit board and lodging at a boarding school, an overnight sports school, or a camp. Total charges for that attendance cannot exceed the periodic amount times the number of weeks the child attended. A week of overnight camp for a child under 7 therefore counts only up to $200, even if the camp billed more. Daycare, a day camp, and a nanny are not cut down to the weekly figure. They are cut down only by the annual cap, by two-thirds of earned income, and by what you actually paid.</p>
    <p>A child who turns 7 during the year is in the $5,000 row if they were over 6 at year-end and under 16 at some point in the year, unless the disability tax credit applies, in which case the cap is $11,000. The disability tax credit is a separate approval. The <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a> is the certificate. This deduction does not require that certificate unless you want the $11,000 cap.</p>

    <h2 id="two-thirds">Who has to claim, and when does the two-thirds test bind?</h2>
    <p>The person with the lower net income, including a net income of zero, has to claim the deduction. The <a href="${WHO}">who-can-claim page</a> says that if you lived with another supporting person at any time in 2025 and at any time in the first 60 days of 2026. Net income for this test is computed without the child care deduction itself. <a href="${S63}">Section 63</a> says the comparison ignores this section and two other deductions, paragraphs 60(v.1) and 60(w). If the two net incomes are equal, you have to agree which one of you claims. The Act says that without that joint choice, neither of you gets the deduction.</p>
    <p>The amount that person can deduct is the least of three figures. The first is the qualifying fees paid for services rendered in the year, minus anything another person already deducted and minus anything that was reimbursed or is going to be reimbursed, unless that reimbursement is included in income and is not deductible. The second is two-thirds of the claimant's earned income. The third is the total of the annual caps for the eligible children. The folio states the two-thirds test as the general rule. Earned income is not the same number as net income. The folio's list is employment income, including tips and taxable benefits and employee stock-option benefits, business income from a business you carry on alone or as an active partner, excluding losses, a disability pension under the Canada Pension Plan or the Quebec Pension Plan, scholarships, fellowships, bursaries, prizes, and research grants to the extent they are included in income, apprenticeship grants included in income, and government financial assistance included under paragraph 56(1)(r). Amounts that are tax-free under paragraph 81(1)(a) or subsection 81(4) still count in this list. Investment income, pensions other than that disability pension, and business losses do not.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration two-earner household for 2025 showing which spouse must claim and which limit binds, the fees, two-thirds of earned income, or the total of the annual caps.</p>
    <div class="example-calculation">
        <p>Illustration, not a real household. Two spouses, both employees, so earned income and net income are the same number in this illustration. No reimbursement. Two children at the end of 2025: one under 7, and one who is 10. Neither child is approved for the disability tax credit. Annual caps: $8,000 plus $5,000, which is $13,000. Fees paid for 2025 care: $20,000.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration: which limit binds for a two-earner household</caption>
                <thead><tr><th>Illustration case</th><th>Higher-income spouse</th><th>Lower-income spouse</th><th>Who claims</th><th>The binding limit</th><th>Deduction</th></tr></thead>
                <tbody>
                    <tr><td>Ordinary year</td><td>Earned income $66,000. Two-thirds is $44,000.</td><td>Earned income $36,000. Two-thirds is $24,000.</td><td>The lower-income spouse</td><td>The annual caps of $13,000, which are less than the fees of $20,000 and less than two-thirds of $36,000</td><td>$13,000 on the lower-income spouse's line 21400. The higher-income spouse claims nothing.</td></tr>
                    <tr><td>The lower income is smaller</td><td>Earned income $66,000. Two-thirds is $44,000.</td><td>Earned income $12,000. Two-thirds is $8,000.</td><td>The lower-income spouse</td><td>Two-thirds of earned income, $8,000, which is less than the caps of $13,000 and less than the fees of $20,000</td><td>$8,000. The other $12,000 of fees is not deductible this year and cannot be carried forward.</td></tr>
                    <tr><td>Lower-income spouse is a full-time student for 10 weeks</td><td>Same $66,000</td><td>Same $36,000, and a full-time student for 10 weeks while the fees were incurred</td><td>The higher-income spouse claims first, then the lower-income spouse claims the rest</td><td>The higher-income claim is limited to 10 weeks times $325</td><td>Higher-income spouse: $3,250. Lower-income spouse: $9,750. Together they use the full $13,000 cap.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>The $325 weekly figure in the third row is one-fortieth of the $13,000 combined caps. Ten weeks times $325 is $3,250. That is the higher-income spouse's ceiling under the week rule, and it is smaller than the $13,000 they could otherwise have claimed and smaller than two-thirds of $66,000. After that $3,250 is claimed, the lower-income spouse's own ceiling is the $13,000 of caps minus the $3,250 already claimed, which is $9,750. Two-thirds of $36,000 is $24,000, and the fees left are $16,750, so neither of those is the number that binds. The family deducts $13,000 in total, the same annual cap as the ordinary year, but it is split across two returns. The folio's own worked examples use different names and different dollars. These three rows are a separate illustration.</p>
    <p>The ordinary row is the one most two-earner households are in. Putting the fees on the higher-income return because that person "pays more tax" does not follow the rule. The deduction is worth the claimant's marginal rate, and the law assigns it to the lower net income unless an exception applies. This page does not pick a provincial marginal rate. The tax saved is that rate times the deduction, after the rest of the return. A deduction is not a credit: it reduces taxable income. The caregiver amounts in the other guide are credits.</p>

    <h2 id="exception">When can the higher-income spouse claim part of the fees?</h2>
    <p>Only when the lower-income spouse was in one of the situations on the who-can-claim page, which match Part C and Part D of Form T778. The higher-income spouse calculates first. Each of you files a separate Form T778.</p>
    <p>The situations are: enrolled in an educational program that lasts at least three consecutive weeks, either full-time at 10 hours a week or part-time at 12 hours in a month; incapable of caring for children because of a mental or physical infirmity and confined for at least two weeks to a bed, a wheelchair, or a hospital or similar institution; incapable of caring for children because of an infirmity that is likely to continue for an indefinite period; confined to a prison or similar institution for at least two weeks; or living separate and apart at the end of the year for at least 90 days beginning in the year because of a relationship breakdown, even if you reconciled in the first 60 days of the next year. The separation claim works only if the higher-income spouse paid the fees and the lower-income person is still a supporting person. Section 63 allows a medical doctor or a nurse practitioner to certify the infirmity. The who-can-claim page says a statement from the attending physician has to be attached to the higher-income spouse's claim. The Act uses the same list of situations: student, certified infirmity with the two-week confinement or the indefinite incapacity, prison for at least two weeks, or the 90-day separation.</p>
    <p>The higher-income claim is not the whole bill. Section 63 multiplies the total of the periodic amounts by the number of weeks the situation lasted, and for a part-time program it counts months instead of weeks, without double-counting a month that already contains a counted week. In the illustration, 10 full-time weeks produce $3,250, not $20,000. A student who was in school for the whole year can cover many more weeks, up to the annual caps and up to two-thirds of that spouse's own earned income. Both spouses can be students. The Act has a further rule for child care while the claimant is in school, including a case with no supporting person. The dollar is still the least of the unpaid-by-the-other-rule remainder, two-thirds of income computed without this deduction, and the periodic amount times the weeks or months in school.</p>
    <p>Marriage or common-law status that starts during 2025 does not split the year. The who-can-claim page says you both use net income for the whole year and include fees both of you paid for the whole year. If you are filing for someone who died in 2025, you claim the fees paid while that person was living with the child, as if they were the only supporting person. Another person who also lived with the child can claim the fees they paid while living with the child, as long as those fees were not claimed on the other return.</p>

    <h2 id="counts">What expenses count?</h2>
    <p>Payments for care that let you do one of the qualifying activities. The <a href="${EXP}">expenses page</a> includes caregivers providing child care, day nursery schools and daycare centres, the child-care portion of fees paid to an educational institution, day camps and day sports schools whose primary goal is to care for children, and boarding schools, overnight sports schools, or camps where lodging is involved, subject to the note in Part A of Form T778. An institution offering a sports-study program is not a sports school. The folio says the cost of meals is not disqualified when it is included in babysitting, day nursery, or day camp fees. Board and lodging is disqualified except to the extent it sits inside the weekly limit described above.</p>
    <p>If you paid an individual to provide care in your home, the page says you may have employer obligations. The share of Canada Pension Plan contributions and employment insurance premiums that you paid for that individual is also a child care expense. The individual cannot be the child's parent, your spouse or common-law partner if you are the child's father or mother, a person for whom anyone claimed line 30400, 30425, 30450, or 30500, or a person under 18 who is related to you. Related, on that page, means connected by blood, marriage, common-law partnership, or adoption. A brother, sister, brother-in-law, sister-in-law, and your or your spouse's child are related. A niece, nephew, aunt, or uncle is not, on the example the page gives. The page's own example is a 14-year-old daughter paid to look after her brother: that payment does not qualify, because the caregiver is under 18 and related.</p>
    <p>Quebec residents get one extra sentence on the federal page. You can also claim the basic contribution you paid directly to the subsidized childcare provider. That is a federal deduction for the reduced fee, not a number for Quebec's own credit. Quebec's refundable tax credit for childcare is administered by Revenu Québec. That page did not return the credit amounts when it was opened for this article, so this guide does not quote a Quebec rate or a Quebec maximum.</p>

    <h2 id="excluded">What expenses do not count?</h2>
    <p>Medical or hospital care, clothing, transportation, tuition or other education fees for a regular program or a sports-study program, and leisure or recreation such as tennis lessons or the annual registration for Scouts. The expenses page is explicit about that list. Fees you or someone else were reimbursed for, or are entitled to be reimbursed for, do not count, and neither does financial assistance you received or are entitled to receive. The page names the hiring credit for small business and the small business job credit under the Employment Insurance Act as examples of assistance that blocks the claim. If your employer paid the care and the amount was included in your income, you can claim the part that was included.</p>
    <p>The folio treats a day sports school as care only when there is a sufficient degree of child care, and it says that is a question of fact: the children's ages, the instructors' qualifications, how far progress is measured, and how much of the time is supervision rather than training. A program that is essentially instruction is not converted into child care by a supervision element. The eligibility page's purpose test still applies. Care that let you do something other than work, run the business, do the funded research, or attend the qualifying program is outside the deduction, even if the provider would otherwise qualify.</p>

    <h2 id="receipts">What do you file, and what do you keep?</h2>
    <p>Form T778 for 2025, and the receipt in your own records. The <a href="${HOW}">how-to-claim page</a> says you claim only fees for services provided in 2025, and that you cannot carry unclaimed fees to another year. Parts A and B of <a href="${T778}">Form T778</a> are the fees and the basic limit. Part C is only for the higher-net-income spouse in one of the listed situations. Part D is for a claimant who was enrolled in an educational program in 2025. The result goes on line 21400.</p>
    <p>The provider has to give a receipt that shows the services. If the provider is an individual, the receipt has to show their social insurance number. The receipt can be in your name or your spouse's or common-law partner's name. If you file online, you do not attach the form or the receipts. You keep them in case the CRA asks. If you file on paper, you attach the completed T778 and you still do not send the other documents. What to keep, and for how long, is the <a href="/blog/tax-record-keeping/">record-keeping guide</a>. A missing receipt is how a claimed deduction gets reversed. The checklist habit for the rest of the return is the <a href="/blog/tax-deduction-checklist/">tax deduction checklist</a>.</p>

    <h2 id="quebec">How does this affect a disability supplement, and benefits that use net income?</h2>
    <p>A child care claim can reduce the disability tax credit supplement for a child under 18. Folio paragraph 1.48 says the supplement is reduced by the child care expenses claimed for that child, to the extent they exceed a threshold. The indexation table labels that threshold "allowable child care and attendant care expenses." For 2025 the amount on that row is $3,464. For 2026 it is $3,533. For 2027 it is $3,625. This page does not compute the supplement. The disability amount itself is a different credit, and the supplement's own dollar is on the disability forms, not on the child care pages.</p>
    <p>The deduction also lowers net income. Benefits that are calculated from net income, including the Canada child benefit, move when net income moves. How that payment changes is the <a href="/blog/why-did-my-ccb-change/">Canada child benefit guide</a>. This page does not quote a benefit dollar. Families comparing the deduction with credits they might be missing can start from <a href="/blog/tax-tips-families/">family tax tips</a> and <a href="/blog/missed-tax-credits/">missed tax credits</a>. Employee expenses that are not child care, such as a signed T2200, are a different line and are covered in <a href="/blog/tax-deductions-employees/">employee deductions</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can the higher-income spouse claim the daycare because they pay more tax?</h3>
    <p>No, not in an ordinary year. The person with the lower net income has to claim the fees. The higher-income spouse claims only in the student, infirmity, prison, or separation situations, and then only up to the week or month limit.</p>
    <h3>Do the $8,000 and $5,000 caps get indexed for 2026?</h3>
    <p>No. The folio states those amounts for 2015 and subsequent years. They are not on the indexation table. The child's separate income ceiling, for a child who is not yours or your spouse's, does move: it is the maximum basic personal amount, $16,129 for 2025 and $16,452 for 2026.</p>
    <h3>Is a week of overnight camp limited to the weekly amount?</h3>
    <p>Yes. Board and lodging at a boarding school or camp cannot exceed the periodic amount times the weeks of attendance. For a child under 7 the periodic amount is $200. Daycare across the year uses the annual cap instead.</p>
    <h3>Can you pay an older child to watch a younger one?</h3>
    <p>Not if the older child is under 18 and related to you. The expenses page says that payment does not qualify. A niece or nephew is not "related" on the example that page gives, but the provider still cannot be the child's parent or a person claimed on the caregiver lines.</p>
    <h3>Can unused fees be claimed next year?</h3>
    <p>No. The how-to-claim page says you cannot carry unclaimed expenses to another year. Fees over the cap, or over two-thirds of earned income, are simply not deductible.</p>
    <h3>Does a Quebec parent claim only the provincial credit?</h3>
    <p>No. A Quebec resident still has the federal deduction, and the federal expenses page says the basic contribution paid to a subsidized provider can be included. Quebec's own refundable credit is separate. This guide does not quote its rate.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ELIG}">Canada Revenue Agency: Line 21400, who is eligible, 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${EXP}">Canada Revenue Agency: Line 21400, expenses you can claim</a>, reviewed December 1, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Line 21400, who can claim the deduction</a>, reviewed December 1, 2026</li>
        <li><a href="${HOW}">Canada Revenue Agency: Line 21400, how to claim</a>, reviewed December 1, 2026</li>
        <li><a href="${T778}">Canada Revenue Agency: Form T778, Child Care Expenses Deduction, 2025</a>, reviewed December 1, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F3-C1, Child Care Expense Deduction</a>, modified 2024-12-09, reviewed December 1, 2026</li>
        <li><a href="${IDX}">Canada Revenue Agency: Indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 1, 2026</li>
        <li><a href="${S63}">Justice Laws: Income Tax Act, section 63</a>, current to 2026-11-12, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canada-caregiver-credit-canada/">Canada caregiver credit: who qualifies and how much you can claim</a></li>
        <li><a href="/blog/tax-tips-families/">Family tax tips</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Tax deduction and credit checklist</a></li>
        <li><a href="/blog/missed-tax-credits/">Tax credits people miss</a></li>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit</a></li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada child benefit payment changes</a></li>
        <li><a href="/blog/tax-deductions-employees/">Employee deductions</a></li>
        <li><a href="/blog/tax-record-keeping/">What tax records to keep</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The deduction is only as good as the receipt and the right spouse's return.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits that belong on the return the first time, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const childCareExpenseDeductionCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'child-care-expense-deduction-canada',
  title: 'Child Care Expense Deduction: Limits, Who Claims and What Counts',
  excerpt:
    'The 2025 child care expense deduction on line 21400: per-child caps, the two-thirds earned-income limit, who has to claim, and what Form T778 counts.',
  content,
});
