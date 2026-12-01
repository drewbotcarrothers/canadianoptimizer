import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/taxes/credits-deductions/';
const CCC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/canada-caregiver-amount.html';
const L30300 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30300-spouse-common-law-partner-amount.html';
const L30400 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30400-amount-eligible-dependant.html';
const L30425 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30425-caregiver-spouse-dependant.html';
const L30450 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30450-caregiver-infirm-dependant.html';
const L30500 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30499-30500-canada-caregiver-infirm-children-under-18-years.html';
const IDX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const ON = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/tax-packages-years/general-income-tax-benefit-package/ontario/5006-pc.html';
const S118 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html';

const disclaimer = `General education, not tax advice. The 2025, 2026 and 2027 indexed amounts come from the Canada Revenue Agency's indexation table. The line rules come from the CRA's Canada caregiver credit page and its line 30300, 30400, 30425, 30450 and 30500 pages, the 2025 federal rates page, the 2026 federal rates page, and the 2025 Ontario tax instructions, all read on December 1, 2026. The Income Tax Act section 118 formula was read the same day; the Act is current to November 12, 2026. Dollar results in the illustration tables use example dependant incomes, not a real family. Schedule 5 is what produces the number on a return. Confirm your own claim with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        Supporting a spouse, a parent, or a child who has an impairment is not one line on the return. <span class="highlight">The Canada caregiver credit is several lines, and the 2025 dollar depends on who the person is and on their net income.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, is the line, the maximum, and the income where the claim shrinks.
    </div>

    <p>On the 2025 return the Canada caregiver credit is non-refundable. An infirm child under 18 is $2,687 on line 30500. Another infirm dependant 18 or older is up to $8,601 on line 30450, unavailable once net income reaches $28,798. Line 30425 applies only when a spouse or eligible dependant has 2025 net income between $8,624 and $28,798.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Line 30500 is a flat $2,687 for 2025 for each infirm child under 18 at year-end. The CRA's line page does not reduce it by the child's income.</li>
            <li>Line 30450 is up to $8,601 for 2025 for each other infirm dependant 18 or older. It is reduced as their net income rises, and the line page requires net income under $28,798.</li>
            <li>A spouse or an eligible dependant is lines 30300 or 30400. The infirmity raises the income ceiling by $2,687 for 2025. Line 30425 is a separate claim, and it cannot be split.</li>
            <li>A new doctor's letter is not required when the CRA already has an approved Form T2201 for that period. A temporary illness is not an infirmity.</li>
            <li>The same rows are indexed for 2026 and 2027 on the CRA's indexation table. The line pages themselves still say tax year 2025.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#table">The 2025 lines</a></li>
            <li><a href="#who">Who counts</a></li>
            <li><a href="#child">Children under 18</a></li>
            <li><a href="#spouse">Spouse and eligible dependant</a></li>
            <li><a href="#other">Other dependants 18 or older</a></li>
            <li><a href="#examples">Illustration at several incomes</a></li>
            <li><a href="#doctor">The medical statement</a></li>
            <li><a href="#split">Splitting the claim</a></li>
            <li><a href="#dtc">Eligible dependant and the disability transfer</a></li>
            <li><a href="#ontario">Ontario's income test</a></li>
            <li><a href="#years">2026 and 2027 amounts</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="table">Which line, which 2025 maximum, and where does it shrink?</h2>
    <p>Match the person to one row. The maximums and the income tests below are the 2025 figures on the CRA's line pages and its <a href="${IDX}">indexation table</a>. The credit is non-refundable: it reduces federal tax at the lowest rate, which the CRA's <a href="${R25}">2025 rates page</a> sets at 14.5 percent, and it does not by itself create a refund.</p>
    <div class="table-wrapper">
        <table>
            <caption>2025 Canada caregiver credit: who you support, the line, the maximum, and the dependant's net income</caption>
            <thead><tr><th>Who you support</th><th>Line</th><th>2025 maximum</th><th>Where it starts to shrink</th><th>Where it reaches zero</th></tr></thead>
            <tbody>
                <tr><td>Your or your spouse's or common-law partner's infirm child under 18 at year-end</td><td>30500</td><td>$2,687</td><td>The line 30500 page states a flat amount. It does not describe an income reduction.</td><td>Not an income test on that page. The full $2,687 is also allowed in the year of birth, death, or adoption.</td></tr>
                <tr><td>Infirm dependant 18 or older who is not your spouse and not an eligible dependant on line 30300 or 30400</td><td>30450</td><td>$8,601</td><td>The indexation table names a net income threshold of $20,197. Under the Act's formula, income at or below that threshold does not reduce the maximum.</td><td>The line 30450 page requires net income under $28,798. That ceiling equals $20,197 plus $8,601.</td></tr>
                <tr><td>Spouse, common-law partner, or eligible dependant 18 or older with an infirmity, when you claim them on line 30300 or 30400</td><td>30300 or 30400, and 30425 if the income window is met</td><td>The income ceiling rises by $2,687. Line 30425 itself is calculated on Schedule 5. The overview page says up to $8,601 on line 30425; the September 2026 line page does not repeat that dollar.</td><td>Line 30425 applies when 2025 net income is between $8,624 and $28,798. Below $8,624 the line 30425 page's window is not met.</td><td>Above the line 30300 or 30400 ceiling there is no spouse or eligible-dependant amount. The line 30450-style claim is unavailable at $28,798.</td></tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a 2025 table that maps who you support to the line, the maximum, and the dependant's net income where the amount starts to shrink and where it reaches zero, using the CRA's indexed figures, plus illustration claims at several dependant incomes.</p>
    <p>Two published checks sit under that table. For 2025 the indexation table's spouse-or-eligible-dependant maximum, when you are eligible for the caregiver amount and your own income is at or above the start of the 33 percent bracket, is $17,225. That equals the minimum basic personal amount of $14,538 plus the $2,687 caregiver amount. Subtract the other-infirm maximum of $8,601 and the remainder is $8,624, which is the bottom of the window on the <a href="${L30425}">line 30425 page</a>. Add the threshold of $20,197 to $8,601 and the sum is $28,798, which is the ceiling on the <a href="${L30450}">line 30450 page</a>.</p>

    <h2 id="who">Who counts as a dependant with an impairment?</h2>
    <p>A spouse or common-law partner with a mental or physical infirmity, and a short list of relatives who depend on you for support because of that infirmity. The CRA's <a href="${CCC}">Canada caregiver credit page</a> names your or your spouse's or common-law partner's child or grandchild, and your or your spouse's or common-law partner's parent, grandparent, brother, sister, aunt, uncle, niece, or nephew if that person resided in Canada at any time in the year.</p>
    <p>Dependent, on that page, means the person regularly and consistently relies on you for the basic necessities of life, such as food, shelter, and clothing. The line 30450 and line 30500 pages add a stricter test: the dependency has to be because of the infirmity, the infirmity has to require that dependence for a considerable period, and a temporary illness or injury is not an infirmity for this credit. A parent, on the line 30450 page, includes someone you were completely dependent on, and who had custody and control of you, when you were under 19. A child includes someone under your custody and control who is wholly dependent on you for support, even if they are older than you.</p>
    <p>The line 30450 page does not state a rule that the relative has to live with you. It allows an aunt, uncle, niece, or nephew, and a parent or grandparent, if they were resident in Canada at any time in the year. A child or grandchild does not need that Canada-residence test. The person you claim as a spouse on line 30300, or as an eligible dependant on line 30400, is a different support test: you contributed to their living costs, and for line 30400 you lived with them in a home you maintained.</p>

    <h2 id="child">What can you claim for an infirm child under 18?</h2>
    <p>$2,687 for each eligible child on line 30500 for the 2025 tax year. The <a href="${L30500}">line 30500 page</a> says you can claim that full amount in the year of the child's birth, death, or adoption. It does not publish a net-income reduction for this line.</p>
    <p>The child has to be under 18 at the end of the year. For this line a child is your or your spouse's or common-law partner's biological or adopted child, your child's spouse or common-law partner, or a child under your custody and control who is completely dependent on you for support. The infirmity has to be one that will make the child dependent on others for a long, continuous period of indefinite duration, and the child has to need much more help with personal needs and care than other children of the same age.</p>
    <p>In most cases the parent who can claim the child on line 30400 is the parent who claims line 30500. If the child lives with only one parent, only the parent, or that parent's spouse or common-law partner, who claims line 30400 can claim line 30500. The page still allows line 30500 when line 30400 was blocked because you claimed line 30300 for a spouse, because you or someone in your household claimed line 30400 for a different dependant, or because the child's income was too high for line 30400. The amount can be claimed only once per child. If you share custody and cannot agree who claims it, neither of you can. If both of you paid support, you can claim it only if you agree who claims it. If only you paid support, the page says you may not be eligible for that child.</p>
    <p>The federal amount can be transferred to a spouse or common-law partner, in whole or in part, under the line 32600 rules. The line 30500 page says Yukon is the only province or territory with its own caregiver amount for an infirm child under 18: residents of Yukon at year-end enter the federal line 30500 amount on line 58189 of Form YT428. Other provinces are told, on that page, that they do not have this particular amount.</p>

    <h2 id="spouse">How do lines 30300, 30400, and 30425 fit together?</h2>
    <p>Lines 30300 and 30400 are the spouse amount and the amount for an eligible dependant. The caregiver figure of $2,687 for 2025 raises the income ceiling on those lines. Line 30425 is an extra claim, and only when that person's 2025 net income is inside the published window.</p>
    <p>The <a href="${L30300}">line 30300 page</a> says you can claim the spouse or common-law partner amount if you supported them at any time in 2025 and their net income was less than your basic personal amount, or less than your basic personal amount plus $2,687 if they were dependent on you because of a mental or physical infirmity. The <a href="${L30400}">line 30400 page</a> uses the same income test for an eligible dependant. For 2025 the indexation table sets the basic personal amount at $16,129 if your net income is at or below the start of the 29 percent bracket, and at $14,538 if your net income is at or above the start of the 33 percent bracket. The <a href="${R25}">2025 rates page</a> puts the 29 percent bracket at taxable income over $177,882 and the 33 percent bracket at taxable income over $253,414. With the infirmity add-on, the indexation table's maximum is $18,816 at the low end and $17,225 at the high end. Those are $16,129 plus $2,687, and $14,538 plus $2,687.</p>
    <p>Line 30400 has its own gate, separate from the income math. You cannot have claimed the spouse amount. You cannot have been living with, supporting, or supported by a spouse or common-law partner. The dependant has to be your parent or grandparent, or your child, grandchild, brother, or sister who is under 18 or who has an impairment, and you have to have lived together in a home you maintained. Only one claim is allowed for the household. If two people can claim the same child and cannot agree, neither claims it. Child-support payments can block the claim, with the exception the page describes for a part-year separation: you may choose the dependant credits or the deductible support on line 22000, whichever is better.</p>
    <p>The <a href="${L30425}">line 30425 page</a>, updated September 18, 2026, says you can claim it only if you can claim that person on line 30300 or line 30400, they are 18 or older, they have a mental or physical infirmity, and their 2025 net income was between $8,624 and $28,798. Only one claim can be made. You cannot split this amount with another person. The dollar is not printed on that page. It tells you to complete Schedule 5. If you have a spouse and cannot use line 30425 for an eligible dependant, the same page points you to line 30450.</p>
    <p>The overview page, which shows a modified date of January 20, 2026, lists "$2,687 on line 30300" and "up to $8,601 on line 30425" for a spouse, and the same pair for an eligible dependant 18 or older. Read beside the later line pages, the $2,687 is the add-on to the income ceiling, not a flat amount you type on line 30300. The $8,601 matches the line 30450 maximum and the indexation row for other infirm dependants, not the $2,687 row the indexation table labels for a dependant spouse or eligible dependant. Enter the Schedule 5 result on line 30425.</p>
    <p><a href="${S118}">Section 118 of the Income Tax Act</a> is the formula behind those lines. Paragraph 118(1)(d) is a caregiver amount for a spouse or for a dependant who is 18 or older and who is dependent because of an infirmity: a dollar maximum minus the dependant's income above a threshold. Paragraph 118(1)(e) is an additional amount when you already claim that person under the spouse or eligible-dependant paragraph: the excess of the paragraph (d) amount over the spouse or eligible-dependant amount. The dollars printed in the consolidated Act are base figures. The CRA's indexation table is the source for the 2025, 2026, and 2027 claim amounts used on this page. Do not enter the Act's base figures on the return.</p>

    <h2 id="other">How does line 30450 shrink as income rises?</h2>
    <p>You can claim up to $8,601 for each qualifying dependant for 2025, and the allowable amount is reduced based on that dependant's net income. The <a href="${L30450}">line 30450 page</a> says their net income, line 23600 or an estimate if they do not file, must be less than $28,798, and that nobody else is claiming them on line 30300 or line 30400.</p>
    <p>The dependant has to be 18 or older and dependent on you because of the infirmity. They can be your or your spouse's or common-law partner's child, grandchild, parent, grandparent, brother, sister, aunt, uncle, niece, or nephew. Unless they are your or your spouse's or common-law partner's child or grandchild, they have to have been a resident of Canada at any time in the year. You can claim more than one person if each person meets every condition. You cannot claim a parent or grandparent who does not have an infirmity. If you had to pay child support for that dependant, the page says you cannot claim line 30450, except the part-year separation choice between this amount plus any line 31800 transfer, and deductible support on line 22000.</p>
    <p>The reduction follows the Act's paragraph (d) shape, using the indexed dollars. The maximum is $8,601. The indexation table's net income threshold for the Canada caregiver amount is $20,197 for 2025. Income at or below the threshold does not reduce the maximum, because the Act subtracts only the excess over the threshold. Income of $28,798 is $20,197 plus $8,601, so the formula is zero there, which matches the line page's rule that net income must be under $28,798. Schedule 5 is the form that applies this to the return.</p>

    <h2 id="examples">What does the claim become at a few illustration incomes?</h2>
    <p>These are illustration dependant incomes, not a real household. Each row uses the 2025 line 30450 formula: $8,601 minus the amount by which the illustration net income exceeds $20,197, and not below zero. Line 30500 stays $2,687 at every one of these incomes, because that page does not reduce the child's amount. Line 30425 is marked only as inside or outside the published window. Its dollar is Schedule 5.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration: 2025 claims at five dependant net incomes</caption>
                <thead><tr><th>Illustration net income</th><th>Line 30500, infirm child under 18</th><th>Line 30450, other infirm dependant 18 or older</th><th>Line 30425 window</th></tr></thead>
                <tbody>
                    <tr><td>$18,000</td><td>$2,687</td><td>$8,601. Income is under the $20,197 threshold, so the excess is zero.</td><td>Met. $18,000 is between $8,624 and $28,798.</td></tr>
                    <tr><td>$24,000</td><td>$2,687</td><td>$4,798. The excess over $20,197 is $3,803, and $8,601 minus $3,803 is $4,798.</td><td>Met.</td></tr>
                    <tr><td>$28,000</td><td>$2,687</td><td>$798. The excess is $7,803, and $8,601 minus $7,803 is $798.</td><td>Met. Still under $28,798.</td></tr>
                    <tr><td>$28,798</td><td>$2,687</td><td>$0. The excess equals the maximum.</td><td>The line 30450 page requires income under $28,798, so this income does not qualify there.</td></tr>
                    <tr><td>$32,000</td><td>$2,687</td><td>Not available. Income is not under $28,798.</td><td>Not met.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>The same illustration income of $24,000 against the 2026 indexed figures is a different claim. The 2026 threshold is $20,601 and the 2026 maximum for other infirm dependants is $8,773, so the excess is $3,399 and the result is $5,374. That row is for a 2026 return, not for the 2025 return. The line pages on Canada.ca still say tax year 2025, so the 2026 arithmetic uses the indexation table and the same Act formula, not a 2026 line page.</p>
    <p>A spouse example shows why the ceiling and the window are different tests. Take an illustration claimant with taxable income of $260,000 in 2025, which is over the $253,414 start of the 33 percent bracket, so the basic personal amount is the minimum $14,538. The infirmity ceiling for line 30300 is $14,538 plus $2,687, which is $17,225. An illustration spouse with net income of $24,000 is over that ceiling, so line 30300 is not available on the line 30300 income test. The same $24,000 is inside the line 30425 window, but the line 30425 page also requires that you be eligible to claim the person on line 30300 or 30400. On these illustration numbers that eligibility test fails. The person is then a line 30450 dependant only if they are not your spouse and nobody claims them on line 30300 or 30400. A spouse is not a line 30450 dependant.</p>

    <h2 id="doctor">Do you need a doctor's certificate?</h2>
    <p>Not with the return, and not at all if the CRA already has an approved Form T2201 for the period. The Canada caregiver credit page says you do not send documents when you file. Keep them in case the CRA asks. What they may ask for is a signed statement from a medical practitioner showing when the infirmity began and how long it is expected to last.</p>
    <p>For a child under 18 the statement also has to confirm that the child is, and will likely continue to be, dependent on others for a long and continuous period of indefinite duration because of the infirmity, and that the child needs much more help with personal needs and care than other children of the same age. The line 30425 and line 30450 pages ask for the timing statement and say you do not need a new one when an approved T2201 already covers the period. The line 30500 page adds the two sentences about dependence and personal care. A T2201 is the disability tax credit certificate. It is not this credit, and this credit does not require that the disability tax credit already be approved. The <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a> is the certificate. The <a href="/blog/medical-expense-tax-credit-canada/">medical expense credit</a> is the receipts.</p>

    <h2 id="split">Can two caregivers split one dependant?</h2>
    <p>Only on line 30450, and the combined claim cannot exceed the maximum for that dependant. The line 30450 page says if you and another person supported the same dependant, you can split the claim, and the total of the two claims cannot be more than the maximum allowed for that dependant. On the illustration row where the 2025 result is $4,798, a split still has to add to no more than $4,798, not to $8,601.</p>
    <p>Line 30425 cannot be split. The page says only one claim can be made for that amount. Line 30500 can be claimed only once for each child. Shared custody does not create two line 30500 claims, and a failure to agree means neither person claims it. Line 30400 is also one claim for the household, even when more than one dependant lives there.</p>

    <h2 id="dtc">How does this interact with the eligible-dependant amount and a disability transfer?</h2>
    <p>The eligible-dependant amount is line 30400, and it is what makes an impaired dependant 18 or older eligible for the line 30425 add-on. It is not a second copy of line 30450. If someone claims line 30300 or line 30400 for that person, the line 30450 page says you cannot also claim line 30450 for them.</p>
    <p>A disability amount transferred from a dependant is line 31800. The line 30425 page lists it as a related credit, and the line 30450 page mentions it in the child-support choice. It is a transfer of the dependant's own disability amount, not a renaming of the caregiver amount. This page does not quote the disability amount. Whether a transfer is available is in the <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a>. Caregiving costs that show up as attendants, renovations, or travel are the medical expense rules, not line 30450.</p>
    <p>If the credit was missed on a return the CRA has already assessed, the change is a request to adjust that return, not a new credit with a new name. How to send the change is the <a href="/blog/change-tax-return-refile-t1-adj/">refile and T1-ADJ guide</a>. The broader list of credits families skip is <a href="/blog/missed-tax-credits/">missed tax credits</a>, and the family context is <a href="/blog/tax-tips-families/">family tax tips</a>. Retirees who are supporting a parent should read this page next to <a href="/blog/seniors-tax-credits-canada/">tax credits for seniors</a>, which covers the age amount and the pension amount rather than the caregiver lines.</p>

    <h2 id="ontario">What does Ontario publish for its caregiver amount?</h2>
    <p>An income ceiling, not a maximum dollar. The CRA's <a href="${ON}">2025 Ontario tax instructions</a> say you may claim the Ontario caregiver amount for an eligible relative who was dependent on you because of a mental or physical impairment at any time in the year, and that the dependant's net income must be less than $26,562. An eligible relative is a dependant 18 or older before the end of the year who is your or your spouse's or common-law partner's child or grandchild, or a parent, grandparent, brother, sister, aunt, uncle, niece, or nephew who was resident in Canada at any time in the year. You can claim it if the federal rules are met for line 30400 for an impaired dependant 18 or older, or for line 30450. Parents and grandparents qualify only if they have an impairment. The amount can be claimed whether or not the relative lives with you, still subject to that income test.</p>
    <p>Those instructions do not print the maximum Ontario caregiver dollar. The federal line 30450 page tells an Ontario resident to complete line 58185 on Worksheet ON428. This page does not invent that dollar. The federal line 30450 page tells every other province and territory, except Quebec, to use its own Form 428 line, and it does not print those provincial maximums either, so they are not repeated here. Quebec is referred to Revenu Québec. The Revenu Québec caregiver page did not return amounts when it was opened for this article, so no Quebec dollar is quoted.</p>

    <h2 id="years">What are the 2026 and 2027 indexed amounts?</h2>
    <p>They are on the same indexation table. The line pages have not been rewritten for those years: each of them still says tax year 2025. Use the 2025 column for a 2025 return. Use the later columns for the later returns, and run Schedule 5 for that year when it is released.</p>
    <div class="table-wrapper">
        <table>
            <caption>Indexed caregiver amounts from the CRA indexation table</caption>
            <thead><tr><th>Amount</th><th>2025</th><th>2026</th><th>2027</th></tr></thead>
            <tbody>
                <tr><td>Canada caregiver amount for a child under 18, a dependant spouse, or an eligible dependant</td><td>$2,687</td><td>$2,740</td><td>$2,812</td></tr>
                <tr><td>Maximum for other infirm dependants age 18 or older</td><td>$8,601</td><td>$8,773</td><td>$9,001</td></tr>
                <tr><td>Net income threshold</td><td>$20,197</td><td>$20,601</td><td>$21,136</td></tr>
                <tr><td>Income where the other-infirm maximum reaches zero (threshold plus maximum)</td><td>$28,798</td><td>$29,374</td><td>$30,137</td></tr>
                <tr><td>Basic personal amount, maximum, income at or below the 29 percent bracket</td><td>$16,129</td><td>$16,452</td><td>$16,879</td></tr>
                <tr><td>Basic personal amount, minimum, income at or above the 33 percent bracket</td><td>$14,538</td><td>$14,829</td><td>$15,214</td></tr>
                <tr><td>Spouse or eligible dependant maximum if eligible for the caregiver amount, low end</td><td>$18,816</td><td>$19,192</td><td>$19,691</td></tr>
                <tr><td>Same maximum at the 33 percent bracket</td><td>$17,225</td><td>$17,569</td><td>$18,026</td></tr>
            </tbody>
        </table>
    </div>
    <p>The zero rows for 2026 and 2027 are the sum of that year's threshold and that year's maximum. The 2025 zero of $28,798 is also that sum, and it is the figure the line 30450 page prints. The low-end spouse maximums equal that year's maximum basic personal amount plus that year's $2,687-style caregiver amount. The 2026 federal credit, when there is tax to absorb it, uses the lowest rate on the <a href="${R26}">2026 rates page</a>, which is 14 percent. The 2025 credit uses 14.5 percent. Provincial tax is a separate calculation on Form 428.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the Canada caregiver credit refundable?</h3>
    <p>No. It is a non-refundable credit. It reduces federal tax you would otherwise owe. It does not pay you the unused portion as a refund.</p>
    <h3>Can you claim a parent who is healthy but has a low income?</h3>
    <p>No. The line 30450 page says you cannot claim the amount if the dependant does not have a mental or physical infirmity, even when they are your parent or grandparent.</p>
    <h3>Does a broken arm for six weeks qualify?</h3>
    <p>No. The line 30450 and line 30500 pages say a temporary illness or injury is not an infirmity for this credit.</p>
    <h3>Can both parents claim line 30500 for the same child?</h3>
    <p>No. The line 30500 page says the amount can be claimed only once per child. If you share custody and cannot agree, neither of you can claim it.</p>
    <h3>Where do the records go if you file online?</h3>
    <p>You keep them. The Canada caregiver credit page says not to send documents with the return. The CRA can ask later for the medical statement, unless an approved T2201 already covers the period.</p>
    <h3>Which year's column do you use on a return filed in spring 2026?</h3>
    <p>The 2025 column. A return filed in spring 2026 is the 2025 tax year. The 2026 column is for the 2026 return filed in 2027. The line pages still label themselves as tax year 2025.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CCC}">Canada Revenue Agency: Canada caregiver credit</a>, reviewed December 1, 2026</li>
        <li><a href="${L30500}">Canada Revenue Agency: Line 30500, Canada caregiver amount for infirm children under 18</a>, reviewed December 1, 2026</li>
        <li><a href="${L30450}">Canada Revenue Agency: Line 30450, Canada caregiver amount for other infirm dependants age 18 or older</a>, reviewed December 1, 2026</li>
        <li><a href="${L30425}">Canada Revenue Agency: Line 30425, Canada caregiver amount for spouse or eligible dependant age 18 or older</a>, reviewed December 1, 2026</li>
        <li><a href="${L30300}">Canada Revenue Agency: Line 30300, spouse or common-law partner amount</a>, reviewed December 1, 2026</li>
        <li><a href="${L30400}">Canada Revenue Agency: Line 30400, amount for an eligible dependant</a>, reviewed December 1, 2026</li>
        <li><a href="${IDX}">Canada Revenue Agency: Indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 1, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: 2025 federal income tax rates and brackets</a>, reviewed December 1, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: 2026 federal income tax rates and brackets</a>, reviewed December 1, 2026</li>
        <li><a href="${ON}">Canada Revenue Agency: Ontario tax information for 2025, line 58185</a>, reviewed December 1, 2026</li>
        <li><a href="${S118}">Justice Laws: Income Tax Act, section 118</a>, current to 2026-11-12, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/child-care-expense-deduction-canada/">Child care expense deduction: limits, who claims, and what counts</a></li>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit: the certificate and the transfer</a></li>
        <li><a href="/blog/medical-expense-tax-credit-canada/">Medical expense tax credit</a></li>
        <li><a href="/blog/tax-tips-families/">Family tax tips</a></li>
        <li><a href="/blog/missed-tax-credits/">Tax credits people miss</a></li>
        <li><a href="/blog/seniors-tax-credits-canada/">Tax credits for seniors</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Tax deduction and credit checklist</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return the CRA has already assessed</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The caregiver lines are one piece of a family return.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks the deductions and credits that belong on the return the first time, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const canadaCaregiverCreditCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'canada-caregiver-credit-canada',
  title: 'Canada Caregiver Credit: Who Qualifies and How Much You Can Claim',
  excerpt:
    'Who qualifies for the Canada caregiver credit on the 2025 return, the line 30425, 30450 and 30500 amounts, and the income where each claim shrinks to zero.',
  content,
});
