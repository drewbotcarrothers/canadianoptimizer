import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/taxes/credits-deductions/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31285-home-accessibility-expenses.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const FIN = 'https://www.canada.ca/en/department-finance/services/publications/report-impact-reducing-lowest-marginal-personal-income-tax-rate-non-refundable-tax-credits.html';
const WS = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf';
const RC4064 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/rc4064/rc4064-25e.pdf';
const RC4065 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4065/medical-expenses.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-1-health-medical/income-tax-folio-s1-f1-c1-medical-expense-tax-credit.html';

const disclaimer = `General education, not tax advice. The qualifying-individual test, the eligible-individual paths, the $20,000 expense cap, the refusal list, the receipt rules, and the statement that a qualifying expense can also be a medical expense are from the Canada Revenue Agency's line 31285 page, labelled tax year 2025, read on December 12, 2026. The 2025 Federal Worksheet chart, Guide RC4064 (2025), Guide RC4065, and Income Tax Folio S1-F1-C1 (effective August 15, 2025) were read the same day. The 14.5 percent rate is the lowest rate on the CRA's 2025 federal rates page, which says the rate fell from 15 percent to 14 percent on July 1, 2025. The 14 percent rate for 2026 is on the CRA's 2026 rates page and in the Department of Finance report of June 2026, which lists home accessibility expenses among the credits that use that rate and lists a $20,000 maximum amount for 2026. The $2,900 and $2,800 figures are this page's multiplication of $20,000 by those rates. They are not a dollar the line page prints. The $8,600 invoice and the $1,247 result are a labelled illustration, not a real renovation and not a quote. The worksheet and the return are what produce the number on a file. Confirm your own claim with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A ramp, a wider door, or a safer bathroom is not automatically a credit. <span class="highlight">The home accessibility tax credit is line 31285, and the cap on eligible expenses is $20,000 a year.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, is who counts as a qualifying individual, which bills the Canada Revenue Agency accepts, and what that cap is worth on a 2025 return.
    </div>

    <p>For the 2025 tax year, <a href="${LINE}">line 31285</a> lets a qualifying individual, or an eligible individual claiming for them, claim up to <a href="${LINE}">$20,000</a> of eligible home accessibility expenses. The credit is non-refundable. That page does not print a rate. The Canada Revenue Agency's <a href="${R25}">2025 rates page</a> sets the lowest federal rate at 14.5 percent.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A qualifying individual is eligible for the disability tax credit at any time in the year, or is 65 or older at the end of the year. Age alone does not require Form T2201.</li>
            <li>The <a href="${LINE}">line 31285 page</a>, labelled tax year 2025, caps eligible expenses at $20,000 for the dwelling. A move in the year can involve more than one dwelling, and the same cap still covers all of them.</li>
            <li>The 2025 Federal Worksheet enters the lesser of the expenses and $20,000, minus what others claim for the same dwelling. It does not multiply. The rate is the lowest federal rate: 14.5 percent for 2025 and 14 percent for 2026.</li>
            <li>An expense that also qualifies as a medical expense can be claimed as both. A renovation whose main purpose is to raise the home's value cannot be claimed as home accessibility.</li>
            <li>Keep the invoice, the delivery slip, and proof of payment. Do not send them with the return.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualifying">Qualifying individual</a></li>
            <li><a href="#eligible">Eligible individual</a></li>
            <li><a href="#dwelling">Eligible dwelling</a></li>
            <li><a href="#renovate">What qualifies</a></li>
            <li><a href="#limit">The cap and the rate</a></li>
            <li><a href="#example">Illustration of the credit</a></li>
            <li><a href="#medical">Medical expenses</a></li>
            <li><a href="#claim">How to claim</a></li>
            <li><a href="#not">What this credit is not</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualifying">Who is a qualifying individual?</h2>
    <p>Someone who is eligible for the disability tax credit at any time in the year, or someone who is 65 or older at the end of the year. The <a href="${LINE}">line 31285 page</a> uses those two tests, and either one is enough. You do not have to meet both.</p>
    <p>Eligibility for the disability tax credit is a Canada Revenue Agency decision on Form T2201, not a diagnosis on a letter. The <a href="/blog/disability-tax-credit-canada-guide/">disability tax credit guide</a> is that certificate. Being eligible at any time in the year is enough for this renovation credit, even if the disability amount is transferred or is not needed because federal tax is already zero. The line page does not require the qualifying individual to be the person who uses the disability amount.</p>
    <p>The age test is the end of the year, not the day the contractor is paid. Turning 65 in December meets the test for that tax year. Not having reached 65 by the end of the year does not, and that person needs the disability-tax-credit path. <a href="${RC4064}">Guide RC4064</a> for 2025 shortens this to "65 years of age or older" or "eligible for the DTC," and it points back to the line page. A senior who is not eligible for the disability tax credit can still be the qualifying individual. Age does not turn an ordinary kitchen refresh into this credit. The age amount itself is the <a href="/blog/seniors-tax-credits-canada/">seniors' tax credits guide</a>.</p>

    <h2 id="eligible">Who else can claim for that person?</h2>
    <p>An eligible individual, which the line page defines as three paths. The qualifying individual can claim their own expenses. An eligible individual claims for a qualifying individual, and only if that path fits.</p>
    <p>The first path is a spouse or common-law partner of the qualifying individual. The page does not add an income test to that path. The spouse still has to have incurred eligible expenses for a qualifying renovation of an eligible dwelling. The line page uses the CRA's spouse or common-law partner wording. This credit does not create that status.</p>
    <p>The second path is a listed relative of the qualifying individual, or of the qualifying individual's spouse or common-law partner. The <a href="${LINE}">line page</a> names a parent, grandparent, child (including the child's spouse or common-law partner), grandchild, brother, sister, aunt, uncle, nephew, or niece. That relative has to have claimed, for the qualifying individual, the amount for an eligible dependant, the Canada caregiver amount for a spouse or common-law partner or for an eligible dependant age 18 or older, or the Canada caregiver amount for other infirm dependants age 18 or older. The page also allows the path when the relative could have claimed one of those amounts if the qualifying individual had no income, if a child had been 18 or older, if the qualifying individual was not married or in a common-law partnership, or, for the other-infirm caregiver amount, if the qualifying individual was 65 or older at year-end, was not eligible for the disability tax credit, and was dependent because of a mental or physical infirmity. Those "could have claimed" branches are easy to mis-assign. The line page attaches them to specific credits. The <a href="/blog/canada-caregiver-credit-canada/">Canada caregiver credit guide</a> is those lines. This page does not recalculate them.</p>
    <p>The third path applies only if the second does not. It is a person who is entitled to claim the disability amount for the qualifying individual, or who would be entitled to claim it if the qualifying individual and that person's spouse or common-law partner had not claimed the disability amount for the year. A supporting relative who already fits the second path does not need this one. A person who supports someone eligible for the disability tax credit, and who is not in the relative list's claim, reads this third path on the line page before assuming the credit is closed.</p>
    <p>More than one person can be eligible. The claim can be split between the qualifying individual and the eligible individuals. If they cannot agree, the line page says the Canada Revenue Agency will decide the amounts. The total for the dwelling still cannot pass the annual cap.</p>

    <h2 id="dwelling">What counts as an eligible dwelling?</h2>
    <p>A housing unit in Canada that is owned, jointly or otherwise, by the qualifying individual and is ordinarily inhabited, or expected to be ordinarily inhabited, by that person in the year. The other ownership pattern on the <a href="${LINE}">line page</a> is a unit owned by the eligible individual and ordinarily inhabited, or expected to be, by both the eligible individual and the qualifying individual, but only if the qualifying individual does not, throughout the year, own and ordinarily inhabit another housing unit in Canada.</p>
    <p>A co-operative share qualifies when it was acquired only to inhabit the corporation's unit. Land the unit stands on, including adjacent land up to half a hectare (the page prints 1.24 acres), is generally part of the dwelling. A qualifying individual may have only one eligible dwelling at a time, and more than one in a year after a move. The total for all of them still cannot be more than $20,000. The work has to be of an enduring nature and integral to the dwelling. Goods and work have to be acquired and performed in the tax year. An item that will not become a permanent part of the dwelling is generally not eligible.</p>
    <p>If part of the home earns business or rental income, only the personal-use portion can be claimed. A cost for the whole unit, such as a ramp, is divided between personal use and income-earning use. The line page points that split to Guide T4002 and Guide T4036. This page does not invent a percentage. A condominium owner's share of eligible common-area work can qualify. A suite the qualifying individual does not inhabit is not this credit. Renting part of a house, and the multigenerational renovation credit that cannot use the same dollars, is the <a href="/blog/secondary-suite-house-hacking-canada/">secondary suite guide</a>.</p>

    <h2 id="renovate">Which renovations qualify, and which do not?</h2>
    <p>A qualifying renovation is a renovation or alteration of an enduring nature that is integral to the dwelling, and that either lets the qualifying individual gain access to the dwelling or be mobile or functional within it, or reduces the risk of harm to that person in the dwelling or while gaining access. The <a href="${LINE}">line page</a> does not publish a product catalogue. It publishes that test, and a list of expenses that fail it.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a table that places the Canada Revenue Agency's own renovation examples and its refusal list side by side, plus a labelled illustration in which $8,600 of eligible 2025 expenses is $1,247 of federal tax at 14.5 percent.</p>
    <div class="table-wrapper">
        <table>
            <caption>Qualifies or does not: the line 31285 test, Guide RC4065, and Folio S1-F1-C1, read December 12, 2026</caption>
            <thead><tr><th>What the CRA describes</th><th>Home accessibility (line 31285)</th><th>Medical expense, if you also want that credit</th></tr></thead>
            <tbody>
                <tr><td>Work of an enduring nature, integral to the home, that gives access, mobility, or function, or that reduces the risk of harm</td><td>This is the qualifying-renovation test on the line page.</td><td>Not automatic. The medical test is narrower. See the next rows.</td></tr>
                <tr><td>Buying and installing an indoor or outdoor ramp where the person cannot use stairs</td><td>Not named as a product. It can meet the access test if it is enduring and integral.</td><td><a href="${RC4065}">Guide RC4065</a> and the folio list this as an example that can be a medical expense when their conditions are met.</td></tr>
                <tr><td>Enlarging halls and doorways so the person can reach the rooms</td><td>Same: a possible access renovation, not a catalogue item.</td><td>Listed in RC4065 and in folio paragraph 1.95.</td></tr>
                <tr><td>Lowering kitchen or bathroom cabinets so the person can use them</td><td>Same: it can be function within the dwelling if it is enduring and integral.</td><td>Listed in RC4065 and in the folio.</td></tr>
                <tr><td>An item that will not become a permanent part of the dwelling</td><td>Generally not eligible.</td><td>Not one of the renovation examples.</td></tr>
                <tr><td>Annual, recurring, or routine repair or maintenance</td><td>Not eligible.</td><td>Not a renovation expense under those guides.</td></tr>
                <tr><td>A household appliance, or an electronic home-entertainment device</td><td>Not eligible.</td><td>Not listed as an eligible renovation.</td></tr>
                <tr><td>Housekeeping, security monitoring, gardening, outdoor maintenance, or a similar service</td><td>Not eligible.</td><td>Not listed as an eligible renovation.</td></tr>
                <tr><td>Financing costs of the renovation</td><td>Not eligible.</td><td>Not listed.</td></tr>
                <tr><td>Work whose main purpose is to increase or maintain the value of the home</td><td>Not eligible. Folio paragraph 1.154.1 says a real qualifying renovation does not fail only because the value rises.</td><td>Stricter. Expenses that would normally be expected to increase value are not medical renovation expenses. The folio names hardwood flooring, hot tubs, and pools as examples that generally fail.</td></tr>
                <tr><td>Your own labour, or the value of your own tools</td><td>Not eligible. Materials, fixtures, equipment rentals, plans, and permits can be, if you do the work yourself.</td><td>The medical guides speak of amounts paid, including an architect or a contractor in the folio.</td></tr>
                <tr><td>Goods or services from a related person who is not registered for GST/HST</td><td>Not eligible. A related person who is registered, and who meets the other tests, can be paid.</td><td>The line page states the GST/HST rule for this credit. Do not assume it is identical on the medical lines.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Paid work by an electrician, a plumber, a carpenter, or an architect generally qualifies when the renovation itself qualifies. A family member's invoice does not, unless that person is registered for GST/HST and every other condition is met. Doing the work yourself leaves materials, fixtures, equipment rentals, plans, and permits as possible expenses, and leaves your labour and your tools out. The line page also refuses property that can be used independently of the qualifying renovation.</p>

    <h2 id="limit">What is the annual limit, and what rate applies?</h2>
    <p>Up to $20,000 of eligible expenses for the year, for the dwelling. The <a href="${LINE}">line 31285 page</a> says a qualifying individual can claim up to $20,000 per year. When more than one qualifying individual uses the same eligible dwelling, the total for that dwelling still cannot be more than $20,000. The prior-year table on that page prints $20,000 for 2022, 2023, and 2024, and $10,000 for each year from 2015 through 2021. The page itself is labelled tax year 2025. It does not print a separate 2026 line. The Department of Finance <a href="${FIN}">June 2026 report</a> lists home accessibility expenses with a maximum amount of $20,000 for 2026, in the same table as the other non-refundable credits that use the lowest rate.</p>
    <p>The line page does not print a percentage, and the <a href="${WS}">2025 Federal Worksheet</a> does not multiply. The worksheet's chart adds the invoices, takes whichever is less of that total or $20,000, subtracts the amount other qualifying and eligible individuals claim for the same dwelling on their line 31285, and tells you to enter the result on line 31285. The credit rate is applied with the other non-refundable credits. The Finance report says the rate on the credits in that table, which includes home accessibility expenses, is the lowest personal income tax rate, and it states that rate as 14 percent for 2026. The CRA's <a href="${R26}">2026 rates page</a> taxes the first $58,523 of taxable income at 14 percent. For a 2025 return, the <a href="${R25}">2025 rates page</a> taxes the first $57,375 at 14.5 percent, and the footnote says the rate fell from 15 percent to 14 percent on July 1, 2025, which is why the year is 14.5 percent rather than either endpoint.</p>
    <p>A full $20,000 of eligible expenses, multiplied by 14.5 percent, is $2,900 of federal tax for 2025. The same $20,000 multiplied by 14 percent is $2,800 of federal tax for 2026. Those two products are this page's arithmetic. They reduce federal tax only if there is federal tax to reduce. The credit is non-refundable. The Finance report says a non-refundable credit does not, by itself, create a refund. The same report describes a temporary top-up, for 2025 through 2030, that keeps a 15 percent rate on non-refundable credit amounts above the first-bracket threshold. The $2,900 and $2,800 figures apply the ordinary lowest rate to the whole home accessibility amount. They do not compute that top-up. A file whose non-refundable amounts already sit above the first bracket should not treat $2,900 as the last dollar.</p>
    <p>Government assistance does not reduce the home accessibility claim. The line page says the credit is not reduced by assistance from a federal, provincial, or territorial government, including grants, forgivable loans, or tax credits. Reasonable rebates or incentives from the vendor or the manufacturer generally do not reduce it either. That is a different rule from the medical expense credit, which is the next section. Provincial and territorial tax is marked "not applicable" on the line 31285 page. This guide does not quote a provincial home accessibility credit, because that page does not print one.</p>

    <h2 id="example">What is one labelled claim worth?</h2>
    <p>An illustration, not a real invoice and not a real household. The only official inputs are the $20,000 cap and the 14.5 percent rate for 2025. The invoice total is chosen so the arithmetic is visible.</p>
    <div class="example-calculation">
        <p>Illustration. A qualifying individual, 65 or older at the end of 2025, pays $8,600 in 2025 for work that meets the qualifying-renovation test on an eligible dwelling. No other person claims line 31285 for that dwelling. On the Federal Worksheet, line 1 is $8,600. Line 2 is the lesser of $8,600 and $20,000, which is $8,600. Line 3, the amount others claim, is zero. Line 31285 is $8,600. Multiplying that amount by 14.5 percent gives $1,247 of federal tax reduced, if the return has at least that much federal tax before this credit and the top-up described above is not in play. The illustration does not compute provincial tax, the goods and services tax, or a grant. It does not say the work qualified. It says what the dollars do if the work qualified and the worksheet looks like this.</p>
    </div>
    <p>The same illustration at the 2026 rate would use 14 percent, which is $1,204. That product is for a 2026 return. The line page you file against in spring 2026 is still the 2025 page. Do not put the 2026 rate on the 2025 worksheet. A second qualifying person in the same dwelling does not create a second $20,000. If the illustration's $8,600 were split, the two line 31285 amounts would still have to add to no more than $8,600, and the dwelling cap would still be $20,000.</p>

    <h2 id="medical">Can the same bill also be a medical expense?</h2>
    <p>Yes, when it qualifies for both. The <a href="${LINE}">line 31285 page</a> says an eligible expense that also qualifies as a medical expense can be claimed as a medical expense and as a home accessibility expense. <a href="${RC4064}">Guide RC4064</a> repeats that sentence. <a href="${RC4065}">Guide RC4065</a> says that if the renovation expenses qualify for this credit, you can claim both this credit and the medical expense tax credit. Folio S1-F1-C1, paragraph 1.154, says subsection 118.041(4) allows expenses that qualify for both credits to be claimed for both. This is not a choice of one line or the other.</p>
    <p>The medical test is not the home accessibility test. Guide RC4065 allows renovation or construction amounts that give a person access, or greater mobility or functioning, because the person has a severe and prolonged mobility impairment or lacks normal physical development. The amounts have to be reasonable, they would not normally be expected to increase the value of the home, and they would not normally be incurred by someone with normal physical development or without that impairment. The guide's examples are ramps where the person cannot use stairs, enlarged halls and doorways, and lowered kitchen or bathroom cabinets. The folio adds that the types are not closed, that each claim is a question of fact, and that the cost is reduced by related rebates such as the GST/HST. A home accessibility claim is not reduced by government assistance. If you claim both, read that difference before you subtract a grant from one line and leave it in the other.</p>
    <p>The medical credit also has a threshold and a 12-month period. Those rules are the <a href="/blog/medical-expense-tax-credit-canada/">medical expense tax credit guide</a>. This page does not restate that threshold. A medical trip claimed on the northern residents form is a different ban: that form says those trip costs cannot also be medical expenses. A renovation is not that rule. Folio paragraph 1.156 says an expense claimed for the medical expense credit, the home accessibility credit, or both, is not eligible for the multigenerational home renovation tax credit. The same invoice cannot feed that third credit as well.</p>

    <h2 id="claim">How do you claim it, and what do you keep?</h2>
    <p>Complete the line 31285 chart on the Federal Worksheet, then enter the result on line 31285 of the federal return. The <a href="${WS}">2025 worksheet</a> asks for the date of the sales slip or contract, the supplier or contractor's name, the GST/HST number if there is one, a description, and the amount paid, including applicable taxes. You add those amounts, cap the total at $20,000, subtract other people's claims for the same dwelling, and transfer the remainder. <a href="${RC4064}">Guide RC4064</a> puts the credit in Step 5 of the federal tax, and it says to use the worksheet to calculate it.</p>
    <p>Do not send the paperwork with the return. The line page says to keep it in case the Canada Revenue Agency asks. Acceptable support includes agreements, invoices, and receipts that show the type and quantity of goods or services. The page asks, as applicable, for the vendor's or contractor's identity and business address and, if applicable, the GST/HST registration number; a description of the goods and the date they were bought; the delivery date, with the delivery slip, or the date the work was done; a description of the work and the address; the invoice amount; and proof of payment, meaning the bill shows it was paid in full or you have a credit-card slip or a cancelled cheque. A co-operative or condominium needs a statement signed by an authorized person that identifies the amounts incurred and, for common areas, your share, plus the vendor identity and the description and dates of the work. The page points to the GST/HST registry if you need to check a registration.</p>
    <p>There is no separate form number for this credit beyond the worksheet and line 31285. A missed year is a change to that year's return, which is the <a href="/blog/change-tax-return-refile-t1-adj/">change-my-return guide</a>, not a new credit with its own deadline printed on the line page. The line page does not print how many years back you may go. Do not guess a window from this article.</p>

    <h2 id="not">What is this credit not?</h2>
    <p>It is not the disability tax credit, and it is not the Canada caregiver credit. Those have their own tests and their own lines. It is not a refundable credit. It is not reduced by a government grant, and it is not increased by one either: the grant does not become part of the $20,000 if it was not an expense you incurred. It is not a provincial line on the page the CRA labels "not applicable." It is not available for your own labour, for a routine repair, or for work done mainly to raise the value of the house. And it is not a second $20,000 because two qualifying people share the kitchen.</p>
    <p>A downsizing move can put the next house inside the "expected to be ordinarily inhabited" wording, and it can also produce two dwellings in one year that still share one $20,000. The sale itself is the <a href="/blog/downsizing-home-retirement-canada/">downsizing guide</a>. The checklist that only names this credit in a single line is the <a href="/blog/tax-deduction-checklist/">deduction and credit checklist</a> and the <a href="/blog/missed-tax-credits/">missed credits</a> page. The qualifying rules are here.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you need the disability tax credit to claim home accessibility expenses?</h3>
    <p>No. Being 65 or older at the end of the year is the other way to be a qualifying individual. The disability tax credit is the alternative, and it has to be an eligibility the CRA recognizes, not only a diagnosis.</p>
    <h3>Is the credit 15 percent of the renovation?</h3>
    <p>Not on a 2025 or 2026 return. The line page does not print a rate. The lowest federal rate is 14.5 percent for 2025 and 14 percent for 2026. A full $20,000 is $2,900 of federal tax at the 2025 rate and $2,800 at the 2026 rate, before any top-up on amounts above the first bracket.</p>
    <h3>Can two spouses each claim $20,000?</h3>
    <p>No. The total eligible expenses for the dwelling cannot be more than $20,000. They can split that total. If they cannot agree, the CRA decides.</p>
    <h3>Does a grant from a province reduce the claim?</h3>
    <p>No. The line page says the home accessibility tax credit is not reduced by government assistance, including grants, forgivable loans, or tax credits. A vendor rebate generally does not reduce it either.</p>
    <h3>Can you claim the invoice as a medical expense too?</h3>
    <p>Yes, if it meets both tests. The line page, Guide RC4064, Guide RC4065, and the medical-expense folio all say the same expense can be claimed for both credits. The medical test still requires the mobility conditions and the "would not normally increase the value" condition.</p>
    <h3>Does your own labour count?</h3>
    <p>No. Materials, fixtures, equipment rentals, building plans, and permits can count if the renovation qualifies. The value of your labour and of your tools cannot. A relative's bill counts only if that person is registered for GST/HST and the other conditions are met.</p>
    <h3>Do you attach the invoices?</h3>
    <p>No. You keep them. The return gets the worksheet result on line 31285. The invoices, the delivery slip, and proof of payment stay with you in case the CRA asks.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 31285, home accessibility expenses</a>, reviewed December 12, 2026</li>
        <li><a href="${WS}">Canada Revenue Agency: 2025 Federal Worksheet (5000-D1), line 31285 chart</a>, reviewed December 12, 2026</li>
        <li><a href="${RC4064}">Canada Revenue Agency: Guide RC4064, Disability-Related Information (2025)</a>, reviewed December 12, 2026</li>
        <li><a href="${RC4065}">Canada Revenue Agency: Guide RC4065, Medical Expenses, renovation or construction</a>, reviewed December 12, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F1-C1, Medical Expense Tax Credit</a>, effective August 15, 2025, reviewed December 12, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: 2025 federal income tax rates and brackets</a>, reviewed December 12, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: 2026 federal income tax rates and brackets</a>, reviewed December 12, 2026</li>
        <li><a href="${FIN}">Department of Finance: Report on the impact of reducing the lowest marginal personal income tax rate on non-refundable tax credits (June 2026)</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/medical-expense-tax-credit-canada/">Medical expense tax credit: the threshold and who should claim</a></li>
        <li><a href="/blog/disability-tax-credit-canada-guide/">Disability tax credit: the T2201 and the transfer</a></li>
        <li><a href="/blog/seniors-tax-credits-canada/">Tax credits for seniors: age amount, pension amount, and more</a></li>
        <li><a href="/blog/canada-caregiver-credit-canada/">Canada caregiver credit: the lines an eligible individual may already be claiming</a></li>
        <li><a href="/blog/secondary-suite-house-hacking-canada/">A secondary suite, and the multigenerational renovation credit that cannot share these dollars</a></li>
        <li><a href="/blog/downsizing-home-retirement-canada/">Downsizing: when the next house is the one you renovate</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return that missed the line</a></li>
        <li><a href="/blog/missed-tax-credits/">Credits people miss</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The renovation is one line. The rest of the return still has to be built around it.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks the deductions and credits that belong on the return the first time, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const homeAccessibilityTaxCreditCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'home-accessibility-tax-credit-canada',
  title: 'Home Accessibility Tax Credit (HATC): What Qualifies in Canada',
  excerpt:
    'Who is a qualifying individual for the home accessibility tax credit, what the CRA accepts on line 31285, the $20,000 cap, and what 14.5 percent is worth on a 2025 return.',
  content,
});
