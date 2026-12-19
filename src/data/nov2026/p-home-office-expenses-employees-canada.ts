import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/taxes/credits-deductions/';
const HOME = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses.html';
const ELIG = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/who-claim/detailed-method.html';
const USE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/work-space-use.html';
const CLAIM = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/how-claim.html';
const EXP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses/expenses-can-claim.html';
const T4044 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4044/employment-expenses.html';

const disclaimer = `General education, not tax advice. Eligibility, the temporary flat-rate years and maximums, the workspace formula, the salaried and commission expense lists, and the income limit come from the Canada Revenue Agency's home-office pages and Guide T4044 Employment Expenses 2025, read on December 1, 2026. The worked household uses labelled example areas and example bills, not a real home. Your employer’s Form T2200 and your receipts decide your own claim. Talk to a tax professional about your file.`;

const content = `<div class="container">

    <div class="hook">
        Working from the kitchen table does not, by itself, create a deduction. <span class="highlight">For 2023 and later years, including the 2025 return filed in 2026, employees claim actual home-office costs on Form T777 with a signed Form T2200. The <a href="${CLAIM}">$2</a>-a-day flat rate existed only for 2020, 2021 and 2022.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, is the workspace calculation the shorter employee-deduction pages point to.
    </div>

    <p>Employees claim 2025 home-office expenses with the detailed method, on Form T777, with a signed Form T2200. The CRA's <a href="${HOME}">home office page</a> says the temporary flat rate does not apply to 2023 or later. The <a href="${CLAIM}">how-to-claim page</a> set that older method at $2 a day, up to $400 in 2020 and $500 in 2021 and 2022.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>You must have been required to work from home, or have a formal telework agreement the CRA treats as a requirement, and you must have paid costs your employer did not reimburse.</li>
            <li>The workspace test is more than <a href="${ELIG}">50%</a> of the time for at least four consecutive weeks, or a space used only for work and used regularly to meet people in person.</li>
            <li>A designated room uses its share of the finished area. A shared room multiplies that share by your hours over the <a href="${USE}">168 hours</a> in a week.</li>
            <li>Salaried employees can claim a portion of rent, heat, electricity, water, home internet access fees and maintenance. Commission employees can also claim home insurance and property taxes. Neither can claim mortgage interest.</li>
            <li>The workspace claim cannot create an employment loss. The unused amount carries forward while you still have income from the same employer.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#years">Which years use which method</a></li>
            <li><a href="#eligible">Who qualifies</a></li>
            <li><a href="#forms">T2200 and T777</a></li>
            <li><a href="#space">How the percentage is built</a></li>
            <li><a href="#costs">Salaried and commission costs</a></li>
            <li><a href="#worked">A worked salaried and commission claim</a></li>
            <li><a href="#limit">The income limit</a></li>
            <li><a href="#records">Supplies, phone and records</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="years">Does the temporary flat-rate method still apply?</h2>
    <p>No. Not for the 2023 tax year or any later year. The CRA's <a href="${HOME}">employee home-office page</a> says the temporary flat-rate method does not apply to 2023 and later tax years. The <a href="${CLAIM}">how-to-claim page</a> limits that method to 2020, 2021 and 2022, and only where you worked more than 50% of the time from home for at least four consecutive weeks because of the COVID-19 pandemic. You could then also count extra days worked at home that year for the same reason.</p>
    <p>The rate was <a href="${CLAIM}">$2</a> for each day you worked from home. The maximum was $400 per person in 2020 and $500 per person in 2021 and in 2022. The day count itself was capped at 200 days in 2020 and 250 days in 2021 and 2022. Days off, vacation, sick leave and other leave did not count. Full days and part days that you actually worked at home did count. You did not measure the room, keep receipts, or get a Form T2200. The claim went on Form T777S, and the amount on line 9939 of that form was entered on line 22900. If you used the flat rate, you could not also claim other employment expenses on line 22900, such as motor vehicle expenses.</p>
    <p>The CRA's own illustration on that page is a person who worked at home on weekdays through 2022, 261 weekdays, minus 12 statutory holidays, 10 vacation days and 3 sick days, leaving 236 days. At $2 a day that illustration is $472, under the $500 maximum for 2022. It is a closed year. It is not a method for a 2025 return. Anyone amending 2020, 2021 or 2022 can still use the rules for that year. A 2025 return cannot.</p>

    <h2 id="eligible">Who can claim home-office expenses as an employee?</h2>
    <p>Someone who meets every condition on the CRA's <a href="${ELIG}">detailed-method eligibility page</a>, not someone who merely prefers the dining table. All of the following have to be true.</p>
    <ul>
        <li>You were required to work from home. The requirement does not have to be written into the employment contract, but the CRA says it should be a written or verbal agreement. A formal telework arrangement that you entered voluntarily still counts as being required to work from home. For 2020, 2021 or 2022 only, working at home because of COVID-19 was an alternative way to meet this condition, including where the employer offered the choice because of the pandemic.</li>
        <li>You had to pay for the workspace costs yourself. Amounts the employer reimbursed, or will reimburse, are not claimed. A partial reimbursement does not wipe out the rest of an eligible claim.</li>
        <li>Either you worked more than 50% of the time from the workspace for a period of at least four consecutive weeks (the period can be longer, and more than one period in the year can each qualify), or you use the space only to earn employment income and you use it regularly and continually for in-person meetings with clients, customers or other people in the course of the work.</li>
        <li>The expenses were used directly in your work.</li>
        <li>You have a completed, signed Form T2200. For a 2020, 2021 or 2022 detailed claim, Form T2200S can stand in for that form. The employer decides who is allowed to sign it.</li>
    </ul>
    <p>Guide <a href="${T4044}">T4044, Employment Expenses 2025</a>, puts the same two-part workspace test in both the commission chapter and the salary chapter. The salary chapter also says you had to pay the expenses under your contract of employment and that the employer has not reimbursed you and will not. The eligibility page is more explicit that a formal telework agreement, even one you asked for, can satisfy the "required" test. Read both before you assume a verbal hybrid schedule is enough. The form your employer signs is the document the CRA will ask for.</p>
    <p>The CRA's worked arrangements on the eligibility page show how the 50% test is applied. Three days at home in a five-day week, for a stretch of at least four weeks, can qualify, and the expenses claimed are the ones paid during that stretch, rather than the whole calendar year in every case. A part-time employee who works three days a week and is home for only one of them does not clear "more than 50%." A part-time employee who is home two of those three days can. Under the four-consecutive-week rule on that page, a single stretch of three weeks at home, followed by a full-time return to the office, is short of the test. Our <a href="/blog/tax-deductions-employees/">employee deductions guide</a> lists the home office as one item among many. The tests above are the ones that decide the item.</p>

    <h2 id="forms">Which forms do you file, and which do you keep?</h2>
    <p>File Form T777 with the return. Keep Form T2200. For a 2023 or later year, or for 2019 or earlier, the <a href="${CLAIM}">how-to-claim page</a> says you use Form T777 even if the home office is your only employment expense. Form T777S, including its detailed option, is only for 2020, 2021 and 2022, and only when you are not also claiming other expenses on line 22900.</p>
    <p>Enter the amount from line 9368 of Form T777 (or of Form T777S, in those older years) on line 22900. Do not attach the receipts. Do not attach Form T2200 or Form T2200S. Keep them. The same page says to keep the declaration, the receipts and the other records for six years. The CRA may review the claim. Our <a href="/blog/tax-record-keeping/">record-keeping guide</a> and the <a href="/blog/cra-audit-guide/">review and audit guide</a> cover what that request looks like. If a past year used the flat rate and the year was open to a change, the steps are in the <a href="/blog/change-tax-return-refile-t1-adj/">guide to changing a return</a>, using the rules of that year rather than the 2025 rules on this page.</p>

    <h2 id="space">How do you calculate the workspace percentage?</h2>
    <p>Divide the workspace by the finished area of the home, then, if the room is shared with ordinary living, multiply by the share of the week you work there. The CRA's <a href="${USE}">workspace-use page</a> says finished area includes hallways, bathrooms and the kitchen. Measure in square metres or square feet. The workspace itself has to be a reasonable size. An open-concept floor is not one giant office. You take a reasonable part of the open area. You cannot claim the whole floor.</p>
    <p>A designated room is used only for work, such as a spare room. Hours do not reduce that claim. The CRA's <a href="${USE}">own example</a> is someone who works 40 hours a week in a dedicated room and still uses 100% of that room's share of the home. A common area, such as a kitchen table or a family computer room, is different. The same page's example is 40 hours divided by 168 hours in a week, which is 23.8% of the time. A dining room that is 12% of the home, used 40 hours a week, becomes 12% times 23.8%, or 2.8% of the home, in that CRA example.</p>
    <p>Two employees in one home each calculate their own share. If they split one room, each starts from the part of the room they use. Expenses can be claimed only once between spouses: the CRA says you agree how to divide a bill, and the two shares cannot add up to more than the bill. A move from one home to another during an eligible stretch is two calculations, one for each address, using the bills paid while you lived there. You claim costs only for the part of the year you met the test, not for the rest of the year.</p>
    <p>Maintenance that affects the whole home is run through the percentage. Maintenance of the workspace only, such as paint or bulbs for that room, can be claimed in full if the amount is reasonable. Maintenance of a room you do not work in is not claimed at all. That split is on the <a href="${EXP}">expenses page</a> and in Guide T4044.</p>

    <h2 id="costs">What can salaried employees claim, and what is reserved for commission employees?</h2>
    <p>A shorter list if you are paid a salary, and two extra housing costs if you earn commission. The CRA's <a href="${EXP}">expenses page</a> says commission employees are people who sell goods or negotiate contracts, and they typically have an amount in box 42 of the T4. Both groups, when eligible, can claim:</p>
    <ul>
        <li>Electricity, heat and water.</li>
        <li>The utilities portion of condominium fees, meaning the electricity, heat and water inside your unit, worked out on a reasonable basis. If you pay those utilities yourself, none of the condo fee is deductible. The page's formula divides the building's utility cost by the total condo fees of all owners, then applies that percentage to the fees you paid for the period you worked from home.</li>
        <li>Reasonable monthly home internet access fees. Connection fees are out. So is the part of the bill that leases a modem or router.</li>
        <li>Maintenance and minor repairs, on the split described above.</li>
        <li>Rent for the house or apartment where you live. An owner cannot claim a made-up rental value for the room.</li>
    </ul>
    <p>Commission employees can also claim home insurance, property taxes, and the lease of a cell phone, computer, laptop, tablet, fax machine or similar item that reasonably relates to earning commission income. Guide T4044's commission chapter allows the workspace portion of electricity, heating, maintenance, property taxes and home insurance, and it says mortgage interest and capital cost allowance are not deductible. The salary chapter allows electricity, heating, maintenance, the workspace portion of rent, and reasonable monthly internet access fees, and it refuses mortgage interest, property taxes, home insurance and capital cost allowance. A salaried employee also cannot deduct the purchase or the lease of a computer, cell phone or similar equipment. A basic cell plan can be claimed by a salaried employee only when the cost is reasonable, the minutes or data were used directly in the work, and the plan is split between work and personal use. The monthly cost of a basic landline cannot.</p>
    <p>Neither group can claim mortgage interest, principal payments, furniture, wall decorations, or capital work such as replacing windows, flooring or a furnace. Office supplies that are used up in the job, such as pens, paper, folders, ink and postage, are claimed in the supplies section of Form T777. They are not multiplied by the workspace percentage. A desk, a chair, a monitor, a headset and a printer are on the CRA's "no" list for both salaried and commission employees. Software and online subscriptions are on that "no" list as well.</p>
    <p>This is an employment claim. A self-employed person deducts workspace costs against business income under a different form and a different guide. Our <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a> is that other path. Do not put business-use rules onto a T4 return, and do not put this T777 percentage onto a business statement.</p>

    <h2 id="worked">What does the same room produce for a salaried employee and a commission employee?</h2>
    <p>On these labelled example bills, the salaried renter's designated room produces a larger deduction than the commission owner's room, because rent is in the salaried pool and mortgage interest is in neither. The percentage is identical. The bills that are allowed to enter the percentage are not.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled 2025 workspace. A 15 square metre room in a 150 square metre finished home is 10% of the home. Used only as an office, that 10% stands. Used as a shared dining area for 42 of the 168 hours in a week, it falls to 2.5%. Applied to example bills, the salaried renter claims $2,520 (designated) or $630 (shared). The commission owner, who can add insurance and property taxes and cannot add rent or mortgage interest, claims $900 or $225.</p>
    <div class="example-box">
        <div class="example-title">Illustration: one floor plan, two kinds of employee, 2025 tax year</div>
        <p class="example-box">Illustration, not a real household. The finished home is 150 square metres, including the hallways, bathrooms and kitchen, which is how the CRA says to measure. The room used for work is 15 square metres. 15 divided by 150 is 10% of the home. Both employees were required to work from home for the full year under a written arrangement, paid the bills themselves, and have a signed Form T2200. The year in the illustration is 2025, so the flat rate is not available.</p>
        <p class="example-box">Illustration, designated room. The spare room is used only for work. Hours do not reduce the claim. The employment-use percentage is 10% for either employee.</p>
        <p class="example-box">Illustration, same room treated as shared. If that room were a dining area used 42 hours a week, the time share would be 42 divided by 168, which is 25%. The employment-use percentage would be 10% times 25%, which is 2.5%. The 168-hour week is the CRA's figure. The 42 hours are an example schedule, chosen because it divides evenly. It is not the CRA's 40-hour, 23.8% example.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration bills for the full eligible year. Every dollar is an example amount. The 10% and 2.5% shares are our arithmetic on those amounts and on the CRA's area-and-hours method.</caption>
                <thead><tr><th>Example bill</th><th>Salaried employee, rents</th><th>Commission employee, owns</th></tr></thead>
                <tbody>
                    <tr class="example-box"><td>Rent</td><td>$21,600</td><td>not claimable (no rent is paid)</td></tr>
                    <tr class="example-box"><td>Electricity, heat and water</td><td>$2,280</td><td>$2,280</td></tr>
                    <tr class="example-box"><td>Monthly home internet access</td><td>$960</td><td>$960</td></tr>
                    <tr class="example-box"><td>Whole-home maintenance</td><td>$360</td><td>$360</td></tr>
                    <tr class="example-box"><td>Home insurance</td><td>not claimable on a salary</td><td>$1,560</td></tr>
                    <tr class="example-box"><td>Property taxes</td><td>not claimable on a salary</td><td>$3,840</td></tr>
                    <tr class="example-box"><td>Mortgage interest</td><td>not claimable</td><td>$11,400, not claimable</td></tr>
                    <tr class="example-box"><td>Bills allowed into the percentage</td><td>$25,200</td><td>$9,000</td></tr>
                    <tr class="example-box"><td>Designated room at 10%</td><td>$2,520</td><td>$900</td></tr>
                    <tr class="example-box"><td>Shared room at 2.5%</td><td>$630</td><td>$225</td></tr>
                </tbody>
            </table>
        </div>
        <p class="example-box">Illustration continued. The salaried pool is $21,600 plus $2,280 plus $960 plus $360, which is $25,200. Ten percent is $2,520. Two and a half percent is $630. The commission pool adds the example insurance of $1,560 and the example property tax of $3,840 and excludes rent, which is $9,000. Ten percent is $900. Two and a half percent is $225. The example mortgage interest of $11,400 is shown so it is obvious that it stays out of both columns. An example $75 of stationery used up on the job would be claimed in full as supplies, not as 10% of $75.</p>
    </div>
    <p>Change the facts and the winner changes. A commission employee who rents can include rent and can still include insurance and property taxes only to the extent those costs exist. A salaried owner has heat and internet, and does not have rent, insurance or property taxes in the pool. The percentage is the second step. The allowed list is the first.</p>

    <h2 id="limit">What if the workspace costs are larger than your employment income?</h2>
    <p>You deduct only what is left of that employment income after your other employment expenses, and you carry the rest forward. The <a href="${EXP}">expenses page</a> and Guide T4044 both say work-space-in-the-home expenses cannot create or increase a loss from employment. You claim them only against the income they relate to, not against other income. What you cannot use this year can be claimed next year if you are still reporting income from the same employer, and the carry-forward still cannot create a loss. A commission employee has a further constraint: Guide T4044 says that, except for interest and capital cost allowance on a vehicle, the expenses a commission employee deducts cannot be more than the commissions or similar amounts received in the year. The expenses page also warns that workspace costs may be limited when they exceed commission income.</p>
    <div class="example-box">
        <p class="example-box">Illustration only. If the salaried employee in the table above had just $1,000 of employment income left after other employment expenses, the designated-room claim would be $1,000 this year, not $2,520. The other $1,520 would wait for a later year with income from the same employer. On the example commission income of $40,000, the $900 designated claim is under both the income left and the commissions received, so the cap does not reduce it.</p>
    </div>
    <p>Couples do not each claim the full rent. They split the bill first, then each applies their own percentage to their own share. Two people using the flat rate in 2020, 2021 or 2022 could each claim $2 a day if each met the test. That stacking does not exist on a 2025 detailed claim.</p>

    <h2 id="records">What else belongs on the form, and what should you keep?</h2>
    <p>Supplies and a qualifying phone plan go in their own section of Form T777, and the file you keep is the one the CRA will ask for years later. Claim only the work portion of anything that is partly personal. Long-distance calls made for work can be claimed. The purchase of a computer cannot, for either group. A commission employee may claim a lease of that kind of equipment when it reasonably relates to commission income. A salaried employee may not.</p>
    <p>Keep the signed T2200, the measurements, a note of whether the room is designated or shared, the hours if it is shared, and the bills for the weeks that passed the test. Six years is the retention the how-to-claim page states. The wider scan of employee items is the <a href="/blog/tax-deduction-checklist/">deduction checklist</a>. A move that put you in this home is a separate deduction, covered in our <a href="/blog/moving-expenses-deduction-canada/">moving expenses guide</a>. Credits people miss for other reasons are in the <a href="/blog/missed-tax-credits/">missed credits guide</a>. None of those replace the workspace percentage on this page.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can someone still claim $2 a day for working from home?</h3>
    <p>Only on a 2020, 2021 or 2022 return, and only under the COVID-19 rules for those years. The CRA says the temporary flat rate does not apply to 2023 and later years. The maximum was $400 in 2020 and $500 in 2021 and 2022.</p>
    <h3>Is Form T2200 required for the 2025 tax year?</h3>
    <p>Yes, for the detailed method. The employer completes and signs it. The employee keeps it, files Form T777, and enters line 9368 on line 22900.</p>
    <h3>Does two days a week at home qualify?</h3>
    <p>Not on the "more than 50%" test, if two days out of five is the schedule. The employee would need a space used only to earn employment income and used regularly and continually for in-person meetings, or a period of at least four consecutive weeks at home more than half the time.</p>
    <h3>Can mortgage interest or property tax be claimed on a salary?</h3>
    <p>No. Mortgage interest is refused for salaried and commission employees. Property taxes and home insurance are refused on a salary. Commission employees can claim the workspace portion of property taxes and home insurance.</p>
    <h3>Does a shared kitchen count the same as a spare room?</h3>
    <p>No. A designated room uses its share of the finished area for the whole claim. A shared space multiplies that share by the hours worked there, divided by the 168 hours in a week.</p>
    <h3>Can both spouses claim the rent?</h3>
    <p>They can split the rent. Each claims only the employment-use portion of that person's share. The two shares of the bill cannot add up to more than the rent paid.</p>
    <h3>What if the employer pays the internet bill?</h3>
    <p>A cost that was reimbursed, or will be reimbursed, cannot be claimed. Unreimbursed eligible costs can still be claimed if the rest of the tests are met.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${HOME}">Canada Revenue Agency: Home office expenses for employees</a>, reviewed December 1, 2026</li>
        <li><a href="${ELIG}">Canada Revenue Agency: Eligibility criteria, detailed method, home office expenses for employees</a>, reviewed December 1, 2026</li>
        <li><a href="${USE}">Canada Revenue Agency: Determine your work space use</a>, reviewed December 1, 2026</li>
        <li><a href="${CLAIM}">Canada Revenue Agency: How to claim home office expenses for employees</a>, reviewed December 1, 2026</li>
        <li><a href="${EXP}">Canada Revenue Agency: Expenses you can claim, home office expenses for employees</a>, reviewed December 1, 2026</li>
        <li><a href="${T4044}">Canada Revenue Agency: Guide T4044, Employment Expenses 2025</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/tax-deductions-employees/">Every tax deduction Canadian employees should claim</a></li>
        <li><a href="/blog/moving-expenses-deduction-canada/">Moving expenses deduction</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Canadian tax deduction and credit checklist</a></li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a></li>
        <li><a href="/blog/tax-record-keeping/">Tax record-keeping</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The workspace percentage is one line on a much larger return.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits most Canadians leave unclaimed, with the lines to put them on, so a home-office claim is filed with the rest of the return rather than instead of it.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/tax-deductions-employees/">Every tax deduction Canadian employees should claim</a> &middot; <a href="/blog/moving-expenses-deduction-canada/">Moving expenses deduction in Canada</a> &middot; <a href="/blog/tax-deduction-checklist/">Canadian tax deduction and credit checklist</a> &middot; <a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a> &middot; <a href="/blog/missed-tax-credits/">Canadian tax credits people often miss</a> &middot; <a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200 declaration of conditions of employment</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const homeOfficeExpensesEmployeesCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'home-office-expenses-employees-canada',
  title: 'Home Office Expenses for Employees: How to Claim With Form T777',
  excerpt:
    'How employees claim home-office expenses on Form T777 for the 2025 tax year, why the $2-a-day flat rate ended after 2022, the workspace percentage, and what salaried and commission employees can deduct.',
  content,
});
