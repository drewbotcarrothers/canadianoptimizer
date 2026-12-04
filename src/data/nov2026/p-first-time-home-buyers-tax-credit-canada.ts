import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/credits-deductions/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31270-home-buyers-amount.html';
const ACT = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.05.html';
const DEF = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';
const R25 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html';
const R26 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const GST = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4028/gst-hst-new-housing-rebate.html';
const RQ = 'https://www.revenuquebec.ca/en/businesses/source-deductions-and-employer-contributions/calculating-source-deductions-and-contributions/special-cases-source-deductions-and-employer-contributions/payments-from-an-rrsp-a-vrsp-a-prpp-or-a-rrif/';

const disclaimer = `General education, not tax, legal, or mortgage advice. The $10,000 home buyers' amount, the four-year test, the disability rule, and the instruction not to file receipts with the return are taken from the Canada Revenue Agency line 31270 page for the 2025 tax year and from Income Tax Act section 118.05, both read on December 4, 2026. The Act consolidation was current to 2026-11-12. The 14.5 percent rate is the CRA's lowest federal rate for the 2025 tax year. The 14 percent rate is the lowest federal rate for the 2026 tax year. The credit dollars $1,450 and $1,400 are this page's multiplication of the statutory $10,000 by those rates. They are not a figure the line 31270 page prints. The four-buyer table is a labelled illustration, not a notice of assessment. A 2026 line-instruction page was not the page served at the line 31270 address on December 4, 2026. Confirm the year's return instructions before you file, and talk to a tax professional about your own purchase.`;

const content = `<div class="container">

    <div class="hook">
        The home buyers' amount does not arrive as cash on closing day. <span class="highlight">It is a non-refundable federal credit, claimed on the return for the year you acquire the home.</span> This page, in our <a href="${HUB}">credits and deductions hub</a>, is only that credit: who meets the four-year test, when a disability changes the test, how spouses share one claim, and what the credit is worth once the lowest federal rate is applied.
    </div>

    <p>The home buyers' amount is a non-refundable federal credit on line 31270. For a qualifying home bought in 2025, the Canada Revenue Agency lets you claim up to $10,000. That <a href="${ACT}">$10,000</a> is multiplied by the year's lowest federal rate, <a href="${R25}">14.5 percent</a> for 2025 and <a href="${R26}">14 percent</a> for 2026. You must pass the four-year test, unless a disability rule applies, and intend to live in the home within a year.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${LINE}">line 31270 page</a> for the 2025 tax year says you can claim up to $10,000 for a qualifying home acquired in 2025. The credit reduces federal tax. It does not produce a refund if you have no tax to pay.</li>
            <li><a href="${ACT}">Section 118.05</a> computes the credit as $10,000 multiplied by the appropriate percentage for the taxation year. That percentage is the lowest rate in the federal brackets. A separate 2026 instruction page was not what the line 31270 address returned when this article was checked.</li>
            <li>You, and your spouse or common-law partner, must not have lived in a home either of you owned in the year of acquisition or in any of the four preceding years. The home can be in Canada or outside Canada. A disability rule can replace that test.</li>
            <li>If only one spouse qualifies, only that spouse claims, and the claim is the full amount. A split is allowed only when each person claiming is eligible, and the claims together cannot exceed the year's maximum.</li>
            <li>This credit is not the GST/HST new housing rebate, not the Home Buyers' Plan, and not a First Home Savings Account withdrawal. Those are different statutes. Passing one does not prove the others.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the credit is</a></li>
            <li><a href="#first">The four-year test</a></li>
            <li><a href="#home">Qualifying home</a></li>
            <li><a href="#disability">Disability</a></li>
            <li><a href="#split">Splitting the claim</a></li>
            <li><a href="#worth">What it is worth</a></li>
            <li><a href="#buyers">Four example buyers</a></li>
            <li><a href="#claim">How to claim</a></li>
            <li><a href="#others">GST rebate, HBP, and FHSA</a></li>
            <li><a href="#mistakes">Mistakes</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the first-time home buyers' tax credit?</h2>
    <p>It is the home buyers' amount on <a href="${LINE}">line 31270</a>. The Canada Revenue Agency describes it as a non-refundable tax credit that helps with some of the costs of purchasing a qualifying home. Non-refundable means it can reduce federal income tax you owe. If federal tax is already zero, the unused credit is not paid out as a cheque. The page's header is the 2025 tax year, with prior years listed as 2024 and earlier. The <a href="${R25}">2025 rate page</a> says that return is filed in 2026.</p>
    <p><a href="${ACT}">Subsection 118.05(3)</a> is the computation. In the taxation year a qualifying home is acquired, the individual may deduct $10,000 multiplied by the appropriate percentage for that year. <a href="${DEF}">Section 248</a> defines appropriate percentage as the lowest percentage in subsection 117(2) for the year, which is the bottom federal bracket rate. The consolidation read for this page was current to 2026-11-12 and last amended on 2026-06-18. The consolidation notes a 2022 amending statute. This page does not summarize that bill. The operative sentence in the consolidation is still $10,000 times the year's lowest rate.</p>
    <p>The line 31270 page also prints a history. The amount is $10,000 for 2022, 2023, 2024, and 2025. It is $5,000 for each year from 2015 through 2021. A purchase in 2021 is not claimed at the later amount. The year of acquisition picks the row. The wider map of first-purchase programs, which is not this credit, is the <a href="/blog/first-time-home-buyer-guide-canada/">first-time home buyer guide</a>.</p>

    <h2 id="first">Who counts as a first-time buyer for line 31270?</h2>
    <p>You did not live in another home, inside or outside Canada, that you or your spouse or common-law partner owned, in the year you acquire the qualifying home or in any of the four preceding years. That is the <a href="${LINE}">CRA's plain-language test</a>. It looks at a home you lived in, not at a property you held and never occupied. It looks at both spouses. One partner's occupancy of a home the other owned can fail the test for the couple.</p>
    <p>The statute draws the same window with calendar edges. <a href="${ACT}">Paragraph (a) of the definition of qualifying home</a> requires that the individual did not own a home the individual occupied in a period that begins at the start of the fourth preceding calendar year that ended before the acquisition, and that ends the day before the acquisition. The spouse or common-law partner must not, in that same period, have owned a home the individual inhabited during the marriage or common-law partnership, including a co-operative share that relates to a housing unit the individual inhabited. For an acquisition in 2025, the CRA's "year of acquisition plus four preceding years" is 2021 through 2025. A home last lived in during 2020 sits outside that window. A home lived in during 2021 does not.</p>
    <p>The test is not "I have never owned anything." It is a five-calendar-year occupancy test ending with the year of the purchase: the purchase year and the four years before it. Owning a cottage you never lived in is a different question from living in a home you owned. The CRA's sentence is about living in a home you or your spouse owned. Read the statute's "occupied" and "inhabited" against the same facts before you assume a vacant lot, a rental you did not own, or a home a parent still owns in their own name, has the same answer. This page does not extend the sentence to a fact pattern the CRA page does not describe.</p>

    <h2 id="home">What home qualifies?</h2>
    <p>Both of the CRA's conditions have to be true. The home is registered in your name, or in your spouse's or common-law partner's name, under the land registration system that applies. And the home is located in Canada. <a href="${ACT}">Subsection 118.05(2)</a> says you are considered to have acquired the home only if your interest, or in civil law your right, is registered in the system that applies where the home is located. A deal that has not closed, and a right that is not registered, is not yet this credit.</p>
    <p>The home can already exist, or it can be under construction. The <a href="${LINE}">line 31270 page</a> lists a single-family house, a semi-detached house, a townhouse, a mobile home, a condominium unit, and an apartment in a duplex, triplex, fourplex, or apartment building. A share in a co-operative housing corporation qualifies when the share entitles you to own and gives you an equity interest in a housing unit in Canada. A share that only gives a right to tenancy does not. The list is about the kind of home, not about a price cap. The line 31270 page does not print a maximum purchase price.</p>
    <p>You must intend that you, or a related person with a disability, will occupy the home as a principal place of residence no later than one year after it is acquired. An investment unit you plan to rent out, with no occupancy by you or by that related person, misses the intention the page requires. The page does not say the credit is clawed back on a later move. It states the intention that has to exist for the claim.</p>

    <h2 id="disability">When can a person with a disability claim without being a first-time buyer?</h2>
    <p>The four-year test is waived only in the disability case the CRA describes. You do not have to be a first-time buyer if you are eligible for the disability tax credit, or if you acquired the home for the benefit of a related person who is eligible for the disability tax credit. The person with the disability has to be eligible for that credit for the year the home is acquired. The purchase has to be made so that person can live in a home that is more accessible, or better suited to their needs.</p>
    <p>The Act's version is the purpose test in the definition. The home is acquired for the benefit of a specified person. You intend that the specified person will inhabit it as a principal place of residence no later than one year after acquisition. The purpose is to let that person live in a home that is more accessible, or in which they are more mobile or functional, or in an environment better suited to their personal needs and care. A specified person is you, or a person related to you, who would be entitled to the disability credit for the year that includes that time, reading the credit without its certification paragraph. The CRA page points to Form T2201, Disability Tax Credit Certificate, and uses the shorter phrase "eligible for the disability tax credit." Use the certificate and the year's eligibility, not a household guess about accessibility.</p>
    <p>Buying a larger house, or a house closer to work, is not the purpose the section names. The purpose is accessibility, mobility, function, or a home better suited to care. A relative who is eligible for the disability tax credit does not, by that fact alone, make every purchase this credit. The buyer in the illustration later on this page qualifies only because the illustration states that purpose.</p>

    <h2 id="split">Can two people share the home buyers' amount?</h2>
    <p>Only when each person who claims is eligible. If only one spouse or common-law partner meets the conditions, the <a href="${LINE}">CRA says</a> only that person can claim, and that person claims the full home buyers' amount. The credit cannot be split unless both are eligible. There is no half-claim for a spouse who fails the four-year test.</p>
    <p>When more than one person is eligible for the same home, each can claim part of the credit. The split can be between eligible spouses or common-law partners, or between any other eligible persons who jointly acquired the home. The total claimed by everyone for that home cannot be more than the maximum for the year. On a 2025 acquisition that maximum claim is $10,000, not $10,000 each. <a href="${ACT}">Subsection 118.05(4)</a> says the same thing in credit language: the total of all amounts deductible for the home cannot exceed the maximum any one of those individuals could have deducted alone. If the individuals cannot agree, the Minister may fix the portions.</p>
    <p>Enter up to $10,000 on line 31270 if you are not splitting. If you are splitting, enter your agreed part, and make sure the parts add to no more than $10,000. Two eligible people who each enter $10,000 have claimed twice the maximum the section allows.</p>

    <h2 id="worth">What is the credit worth for 2025 and for 2026?</h2>
    <p>The claim is an amount. The credit is that amount times the lowest federal rate for the tax year. On the <a href="${R25}">2025 federal rate table</a>, the first bracket is 14.5 percent. The footnote says the rate decreased from 15 percent to 14 percent on July 1, 2025, which is why the 2025 rate for the year is 14.5 percent. On the <a href="${R26}">2026 federal rate table</a>, the first bracket is 14 percent. A non-refundable credit uses that bottom rate. It is not worth your marginal rate on the next dollar of salary.</p>
    <p>For a full $10,000 claim on a 2025 return, $10,000 times 14.5 percent is $1,450 of federal tax. For a full $10,000 claim on a 2026 return, $10,000 times 14 percent is $1,400 of federal tax. Those two products are arithmetic on this page. The <a href="${LINE}">line 31270 page</a> prints the $10,000 claim for a 2025 purchase. It does not print $1,450 or $1,400. The <a href="${ACT}">Act</a> prints the $10,000 multiplier and points at the year's appropriate percentage. It does not print the 2025 or 2026 rate. If you have less than $1,450 of federal tax on the 2025 return before this credit, the credit stops at the tax you have. The unused slice is not refunded, and the line 31270 page does not describe a carry-forward.</p>
    <p>The line 31270 page says the provincial or territorial column is not applicable. This is a federal claim. A provincial land-transfer refund is a different bill, collected or rebated under provincial rules, and it is not computed on line 31270. Those closing amounts are the <a href="/blog/land-transfer-tax-closing-costs-canada/">closing cost guide</a>. Do not add a provincial percentage to $1,450 unless that province's own form tells you to. The credits people confuse with a marginal-rate deduction are surveyed in <a href="/blog/missed-tax-credits/">missed tax credits</a>. The filing list around them is the <a href="/blog/tax-deduction-checklist/">deduction and credit checklist</a>.</p>

    <h2 id="buyers">Which of these four buyers can claim?</h2>
    <p>The four rows are an illustration. The people are not a real file. The purchase year in every row is 2025, so the claim amount in the illustration is the <a href="${LINE}">$10,000</a> the CRA prints for a 2025 acquisition, and the federal credit on a full claim is the $1,450 computed above at <a href="${R25}">14.5 percent</a>. No provincial credit is added. "Outside the window" means the buyer did not live in a home they or their spouse owned in 2021, 2022, 2023, 2024, or 2025.</p>
    <div class="table-wrapper example-calculation">
        <table>
            <caption>Illustration: four buyers and the 2025 home buyers' amount (example facts, official $10,000 claim and 14.5 percent rate)</caption>
            <thead>
                <tr><th>Buyer</th><th>Facts in this illustration</th><th>Result for the 2025 claim</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Single buyer</td>
                    <td>Never lived in a home they owned. The home is in Canada, will be registered in their name, and they will move in within the year.</td>
                    <td>Qualifies for the full $10,000 claim, a federal credit of $1,450 if they have at least that much federal tax.</td>
                </tr>
                <tr>
                    <td>Couple, both eligible</td>
                    <td>Neither spouse lived in a home either of them owned in 2021 through 2025. They both want to claim.</td>
                    <td>They may split the $10,000. Together they cannot claim more than $10,000, so the federal credit on the whole claim is still $1,450, not $2,900.</td>
                </tr>
                <tr>
                    <td>Buyer helping a relative</td>
                    <td>The buyer lived in a home they owned in 2024, so the four-year test fails. They are buying a bungalow, registered in their name, for a related person who is eligible for the disability tax credit in 2025, so that person can live in a more accessible home within the year.</td>
                    <td>The disability rule can apply. The four-year failure does not, by itself, block the claim. The purpose has to be the one the CRA and section 118.05 describe.</td>
                </tr>
                <tr>
                    <td>Owned earlier</td>
                    <td>Last lived in a home they owned in 2020. Rented after that. No spouse owned a home the buyer lived in during 2021 through 2025. Buying in 2025.</td>
                    <td>2020 is outside the year of acquisition and the four preceding years. They can qualify if the home, the registration, and the occupancy intention are met.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know example-calculation" data-info-gain><strong>What this page adds:</strong> the four-buyer illustration uses the 2025 claim of $10,000 and the 14.5 percent rate. One eligible buyer, or a couple splitting one claim, gets a federal credit of $1,450 on a full claim, not $1,450 each. A buyer who owned and lived in a home in 2024 can still qualify when the purchase is for a related person eligible for the disability tax credit and the home is more accessible. A buyer whose last owned home was lived in during 2020 is outside the 2021-to-2025 window.</p>
    <p class="example-calculation">The couple's row is the split, not a second credit. Two eligible people do not each multiply $10,000 by 14.5 percent. The section caps the total deduction at the amount one person could have claimed alone. Splitting $6,000 and $4,000 is still one $10,000 claim. Splitting $10,000 and $10,000 is too much. If their federal tax cannot absorb $1,450, the credit stops at the tax payable. It does not become a refund, and it does not move to the other spouse unless that spouse is eligible and the split is agreed within the cap.</p>
    <p class="example-calculation">The relative's row is the disability exception, not a gift rule. The buyer fails the four-year test because of the home they lived in during 2024. The exception is available only because the illustration states that a related person is eligible for the disability tax credit for 2025 and that the bungalow is acquired so that person can live in a more accessible home. Drop the disability, or drop the accessibility purpose, and the row fails. A parent who buys an ordinary house for an adult child who is not eligible for the disability tax credit is not this row.</p>
    <p class="example-calculation">The 2020 row is the edge of the window. The CRA's test for a 2025 acquisition reaches back through 2021, not through 2020. Living in an owned home in 2020, and not after that, does not fail the test the page prints. Living in an owned home in any one of 2021, 2022, 2023, 2024, or 2025 does. A spouse who lived in a home the buyer owned during those years fails it too, even when the buyer's own name was never on an earlier deed.</p>

    <h2 id="claim">How do you claim the amount, and what do you keep?</h2>
    <p>You claim it on the return for the year you acquire the home. A purchase that closes in 2025 is a 2025 claim, entered on line 31270, up to $10,000 if you are not splitting. The <a href="${LINE}">CRA says</a> not to send supporting documents with the return. Keep them in case the CRA asks later. The page does not list a mandatory attachment. It does list Form T2201 among the references, which is the disability certificate, not a home-buyer form you mail with every claim.</p>
    <p>Keep the evidence that matches the test you are relying on: the registration, the year of acquisition, and, if you need the disability rule, the basis for disability-tax-credit eligibility in that year and the reason the home is more accessible or better suited. A missed claim on a return the CRA has already assessed is a change to that return, which is the <a href="/blog/change-tax-return-refile-t1-adj/">refile and T1-ADJ guide</a>, not a new credit invented the following April. The line 31270 page does not give the credit a carry-forward.</p>

    <h2 id="others">How is this different from the GST/HST rebate, the Home Buyers' Plan, and the FHSA?</h2>
    <p>Line 31270 is a federal income-tax credit on the T1 for the year of acquisition. It does not reduce the cheque you bring to the lawyer. <a href="${GST}">Guide RC4028</a> is a different tax. That guide is for an individual who bought a new or substantially renovated house from a builder, built a house, substantially renovated one, converted a non-residential property, or bought a co-op share. A partnership or a corporation cannot claim the new housing rebate. In Quebec, Revenu Québec generally administers the GST/HST, and a rebate for a house in Quebec is filed with Revenu Québec.</p>
    <p>The same guide's "what's new" section describes the first-time home buyers' GST/HST rebate as a full or partial rebate of the GST, or the federal part of the HST, on the purchase or construction of a new or substantially renovated home. Combined with the GST/HST new housing rebate, the guide says first-time buyers may be eligible for a rebate of 100 percent of the GST or the federal part of the HST on homes valued at or under $1 million. The rebate is gradually reduced for homes valued between $1 million and $1.5 million. No rebate is available at $1.5 million or more. Those thresholds are sales-tax rules. They are not a cap on line 31270. An ordinary resale is not the purchase RC4028's opening list describes. The rebate guide on this site is <a href="/blog/first-time-home-buyers-gst-rebate/">the first-time home buyers' GST/HST rebate</a>.</p>
    <p>The Home Buyers' Plan is an RRSP withdrawal under a plan, not a line on the credit schedule. <a href="${RQ}">Revenu Québec's source-deduction page</a> tells a payer not to withhold Quebec income tax on a Home Buyers' Plan withdrawal, up to $60,000. That sentence is about withholding on a registered withdrawal. It does not decide the four-year test for line 31270, and it does not put $60,000 on the T1 as a credit. Repayment, the federal participation conditions, and what happens when a repayment is missed are the <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan guide</a>.</p>
    <p>A First Home Savings Account is a registered account with its own opening rules and its own withdrawal rules. Those dollar limits are not printed on the line 31270 page, so this page does not restate them. The account guide is the <a href="/blog/fhsa-guide/">FHSA guide</a>, and the order of withdrawals before closing is <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing</a>. Qualifying for line 31270 does not, by itself, open an FHSA or authorize a Home Buyers' Plan withdrawal. Run each test against each name on the offer.</p>

    <h2 id="mistakes">Which mistakes waste the claim?</h2>
    <p>The credit is small next to a down payment, and it is easy to lose on a technical miss.</p>
    <ul>
        <li>Treating it as cash at closing. It reduces federal tax on the return for the year of acquisition, and only if there is federal tax to reduce.</li>
        <li>Ignoring a spouse's earlier home. The CRA test includes a home your spouse or common-law partner owned and that you lived in, during the year of acquisition or the four preceding years.</li>
        <li>Splitting with a spouse who is not eligible, or entering $10,000 on both returns. The total for one home cannot exceed the year's maximum.</li>
        <li>Using the disability sentence for a purchase that is not for accessibility or a better-suited home, or for a person who is not eligible for the disability tax credit in the year of acquisition.</li>
        <li>Claiming the GST/HST new-housing rebate, or a Home Buyers' Plan withdrawal, as if it were line 31270. They answer different statutes.</li>
        <li>Using the 2021 amount of $5,000 for a 2022 or later acquisition, or assuming a 2026 instruction page has already replaced the 2025 page when the address still serves the 2025 page.</li>
    </ul>

    <h2 id="faq">Questions people ask while the offer is open</h2>
    <h3>Does the credit send me $10,000?</h3>
    <p>No. $10,000 is the amount you claim for a 2025 acquisition. The federal credit is that amount times the lowest rate, $1,450 at 14.5 percent for 2025, and only against federal tax you otherwise owe.</p>
    <h3>I owned a home six years ago. Can I claim?</h3>
    <p>Count the year you acquire the new home and the four calendar years before it. For a 2025 acquisition the window is 2021 through 2025. A home you lived in and owned only before that window does not fail the test the CRA prints. A home you lived in during any year inside the window does.</p>
    <h3>Can we each claim $10,000?</h3>
    <p>No. Eligible people can share one maximum. For 2025 that maximum claim is $10,000 for the home, not $10,000 per person. A spouse who fails the test cannot take a share.</p>
    <h3>Is a resale condo eligible?</h3>
    <p>The line 31270 list includes a condominium unit and an existing home, if the home is in Canada, the interest is registered, and the occupancy intention is met. The GST/HST new housing rebate in RC4028 is aimed at new or substantially renovated housing. A resale can be one and not the other.</p>
    <h3>What if we close in 2026?</h3>
    <p>The credit belongs on the 2026 return, filed in 2027. The Act, current to 2026-11-12, still multiplies $10,000 by the year's appropriate percentage, and the 2026 lowest rate on the CRA table is 14 percent, which is $1,400 on a full claim. The line 31270 address, as checked for this article, is labelled as the 2025 tax year. Read the 2026 return instructions when they are the page for that year.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 31270, home buyers' amount, 2025 tax year</a>, reviewed December 4, 2026</li>
        <li><a href="${ACT}">Justice Laws: Income Tax Act, section 118.05, current to 2026-11-12</a>, reviewed December 4, 2026</li>
        <li><a href="${DEF}">Justice Laws: Income Tax Act, section 248, definition of appropriate percentage</a>, reviewed December 4, 2026</li>
        <li><a href="${R25}">Canada Revenue Agency: Federal tax rates for 2025</a>, reviewed December 4, 2026</li>
        <li><a href="${R26}">Canada Revenue Agency: Federal tax rates for 2026</a>, reviewed December 4, 2026</li>
        <li><a href="${GST}">Canada Revenue Agency: Guide RC4028, GST/HST new housing rebate</a>, reviewed December 4, 2026</li>
        <li><a href="${RQ}">Revenu Québec: payments from an RRSP, a VRSP, a PRPP or a RRIF, Home Buyers' Plan withholding exclusion</a>, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/first-time-home-buyer-guide-canada/">First-time home buyer guide: the order of the programs</a></li>
        <li><a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan: the RRSP withdrawal and the repayment</a></li>
        <li><a href="/blog/first-time-home-buyers-gst-rebate/">First-time home buyers' GST/HST rebate</a></li>
        <li><a href="/blog/fhsa-guide/">First Home Savings Account</a></li>
        <li><a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA purchase sequencing</a></li>
        <li><a href="/blog/missed-tax-credits/">Tax credits people miss</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The credit is one line. The return has the rest of the purchase.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions Canadians most often leave unclaimed, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/first-time-home-buyer-guide-canada/">First-time home buyer guide</a> &middot; <a href="/blog/home-buyers-plan-hbp-guide/">Home Buyers' Plan</a> &middot; <a href="/blog/first-time-home-buyers-gst-rebate/">First-time GST/HST rebate</a> &middot; <a href="/blog/fhsa-guide/">FHSA guide</a> &middot; <a href="/blog/tax-deduction-checklist/">Deduction and credit checklist</a> &middot; <a href="/blog/land-transfer-tax-closing-costs-canada/">Land transfer tax and closing costs</a> &middot; <a href="/blog/fhsa-transfer-to-rrsp-canada/">Moving an unused FHSA to an RRSP: deadlines and tax</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const firstTimeHomeBuyersTaxCreditCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'first-time-home-buyers-tax-credit-canada',
  title: "First-Time Home Buyers' Tax Credit: Who Qualifies and How to Claim",
  excerpt:
    'The home buyers\' amount on line 31270 is up to $10,000 for a 2025 purchase. At 14.5% that is a $1,450 federal credit. Here is the four-year test, the disability rule, and the split.',
  content,
});
