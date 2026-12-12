import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/taxes/credits-deductions/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions.html';
const T2222 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2222/t2222-25e.pdf';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions/meal-vehicle-rates-used-calculate-travel-expenses.html';
const FORM = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2222.html';

const disclaimer = `General education, not tax advice. Zone A and zone B, the $11.00 and $5.50 daily amounts, the six-month rule, the $1,200 standard amount, the lowest-of-three travel test, and the special-work-site reduction are from the Canada Revenue Agency's line 25500 page, labelled tax year 2025, and from the 2025 Form T2222 instructions, both read on December 12, 2026. The 2025 simplified meal rate of $23 a meal and $69 a day is from the CRA meal and vehicle rates page, read the same day. That page does not print a 2026 table, and the line 25500 page does not print 2026 daily amounts. The $4,015, $8,030, $2,007.50, and $4,015 zone B figures are this page's multiplication of those daily amounts by 365 days. 2025 is not a leap year. Yellowknife and Vanrena are places the CRA's own examples name as zone A and zone B. The full-year residents are a labelled illustration, not those examples' March move and not a real household. A deduction reduces taxable income. This page does not apply a marginal rate. The 2026 daily residency amounts, the 2026 standard amount, and the 2026 simplified meal rate are not published. Confirm the place list and your own Form T2222 with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        Living in the North is not a flat annual cheque. <span class="highlight">The northern residents deductions are a daily residency amount plus a travel claim, and a prescribed intermediate zone gets half.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, is zone A and zone B for the 2025 tax year, Form T2222, and what a full year is worth before any trip.
    </div>

    <p>For the 2025 tax year, zone A residency is <a href="${LINE}">$11.00</a> a day, plus <a href="${LINE}">$11.00</a> a day if you maintained a dwelling and you alone claim the basic amount. Zone B is half: <a href="${LINE}">$5.50</a> and <a href="${LINE}">$5.50</a>. You must have lived in a prescribed zone for six consecutive months. The standard travel amount on the same page is <a href="${LINE}">$1,200</a> a person.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Zone A is a prescribed northern zone and takes the full deduction. Zone B is a prescribed intermediate zone and takes one-half. The <a href="${LINE}">line 25500 page</a> is labelled tax year 2025.</li>
            <li>The basic residency amount is for days you lived in the zone. The additional amount is the same daily rate again, only if you maintained a dwelling and no one else claims the basic amount for that dwelling and those days.</li>
            <li>The six-month period can start or end in the tax year. If it is not finished when you file, you file without the claim and ask for an adjustment later.</li>
            <li>Travel is the lowest of a taxable benefit or the $1,200 standard amount, the trip cost, and the lowest return airfare to the nearest designated city. Zone B cuts that result in half.</li>
            <li>2026 daily amounts are not published. Do not index the 2025 rate of $11.00.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#zones">Zone A and zone B</a></li>
            <li><a href="#months">The six-month rule</a></li>
            <li><a href="#residency">The residency deduction</a></li>
            <li><a href="#example">A full year, labelled</a></li>
            <li><a href="#travel">The travel deduction</a></li>
            <li><a href="#standard">The $1,200 standard amount</a></li>
            <li><a href="#form">Form T2222</a></li>
            <li><a href="#records">Receipts</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="zones">What is zone A, and what is zone B?</h2>
    <p>Zone A is a prescribed northern zone, and you claim the full residency and travel deductions. Zone B is a prescribed intermediate zone, and you claim one-half. The <a href="${LINE}">line 25500 page</a> states both rules for the 2025 tax year, and it prints the place names by province and territory. A place that is not on that list is not something this page will add. The page says to contact the Canada Revenue Agency if you think an unlisted place is in a prescribed zone.</p>
    <p>Some lines on that list cover every community in a territory. All places in Yukon, Nunavut, and the Northwest Territories are in a prescribed northern zone. All places in Labrador, including Belle Isle, are in a prescribed northern zone. Nova Scotia's table is only Sable Island, and it is zone B. Everywhere else is a named place, sometimes with a reserve number after the name. The page says place names followed by numbers are Indian reserves.</p>
    <p>The CRA's own residency examples use two of those names. Yellowknife, Northwest Territories, is a prescribed northern zone. Vanrena, Alberta, is a prescribed intermediate zone. A later travel example describes Fort McMurray, Alberta, as a prescribed intermediate zone and cuts the travel result in half for that reason. Whitehorse is in Yukon, so the territory-wide rule puts it in zone A. The old shortcut that treats "the North" as one daily rate, or that adds a third "remote" rate on top of $11.00, is not what this page prints. There are two zones, and zone B is half of zone A, not a surcharge.</p>

    <h2 id="months">Who meets the six-month rule?</h2>
    <p>You lived, on a permanent basis, for a continuous period of at least six consecutive months in a prescribed northern zone, a prescribed intermediate zone, or both. The <a href="${LINE}">line page</a> says that period can begin or end in the tax year named in Step 1 of Form T2222. A move that starts in November can still count, once the six months exist, even though most of them fall in the next calendar year. You then claim only the days that fall inside the year on the return.</p>
    <p>A temporary absence does not usually break a permanent residency. The CRA looks at how many absences there were, why you left, and how long you were gone. Moving from one place in a prescribed zone directly to another place in a prescribed zone does not break the period. A person who died in the year qualifies if they lived in a prescribed zone for six months or more before the date of death.</p>
    <p>If the six months are not finished when you file, you do not qualify yet. File without the claim. When the period is complete, ask the CRA to adjust the return. That request is the <a href="/blog/change-tax-return-refile-t1-adj/">change-my-return guide</a>. Do not hold the whole return for a deduction the page tells you to add later.</p>

    <h2 id="residency">How is the residency deduction calculated?</h2>
    <p>Two daily amounts, for the days in the year that you lived in the zone, and only the days between January 1 and December 31 of 2025. The <a href="${LINE}">line page</a> sets a basic residency amount of $11.00 for each day in zone A, and $5.50 for each day in zone B. The additional residency amount is another $11.00 a day in zone A, or another $5.50 a day in zone B, for those same days, if you maintained and lived in a dwelling and you are the only person claiming the basic amount for that dwelling and that period.</p>
    <p>A dwelling is a self-contained domestic establishment: a complete and separate living unit with a kitchen, a bathroom, sleeping facilities, and its own private access. The page includes a house, an apartment, a mobile home, or a similar place where a person usually sleeps and eats. It does not include a bunkhouse, a dormitory, a hotel room, or a room in a boarding house. The CRA still treats you as having maintained the dwelling if your employer let you live there rent-free and paid the utilities and the upkeep.</p>
    <p>Every person in the dwelling can claim the basic amount. If more than one person claims the basic amount for the same period and the same dwelling, nobody in that household can claim the additional amount for that period and that dwelling. If you are the only one who claims the basic amount, you can also claim the additional amount. The page says to look at the taxable income of everyone in the household before you decide who claims. The deduction sits on the return of the person who claims it. This page does not turn that into a tax saving, because a deduction is worth the marginal rate on that return, and the line page does not print a rate.</p>
    <p>A special work site can support some or all of the basic amount even when your principal residence is outside a prescribed zone, if the site is in a prescribed zone and you lived there for at least six consecutive months. Non-taxable board and lodging, shown in box 31 of the T4 or box 124 of the T4A, reduces the residency amounts. You enter that benefit on line 4 or line 9 of Form T2222, unless the special work site is 30 kilometres or more from the nearest point on the boundary of any population centre that has a population of at least 40,000. The page points the special-work-site details to archived Interpretation Bulletin IT-91R4. The bulletin is archived. The reduction rule above is the rule the line page still prints.</p>

    <h2 id="example">What does a full year come to in each zone?</h2>
    <p>These are labelled illustrations, not the CRA's mid-March move and not a real household. The daily rates are the 2025 rates. The day count is every day of 2025, which is not a leap year, so the count is 365. Each person maintained a house and is the only one claiming the basic amount, so the additional amount is available.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled full-year illustration. A zone A resident of Yellowknife who alone claims the basic amount has a 2025 residency deduction of $8,030. A zone B resident of Vanrena, on the same facts, has $4,015.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration only. Official 2025 daily rates. The day count is the full 2025 calendar.</caption>
                <thead><tr><th>Illustration</th><th>Basic</th><th>Additional</th><th>Residency deduction</th></tr></thead>
                <tbody>
                    <tr><td>Zone A. Lived in Yellowknife every day of 2025. Only claimant of the basic amount. Maintained a house.</td><td>365 days × $11.00 = $4,015</td><td>365 days × $11.00 = $4,015</td><td>$8,030</td></tr>
                    <tr><td>Zone B. Lived in Vanrena, Alberta, every day of 2025. Same dwelling and claimant facts.</td><td>365 days × $5.50 = $2,007.50</td><td>365 days × $5.50 = $2,007.50</td><td>$4,015.00</td></tr>
                    <tr><td>Zone A, two claimants. Each claims the basic amount for the same house and the same 365 days. The additional amount is not available.</td><td>$4,015 on each return</td><td>Zero for both</td><td>$8,030 for the household, split across two returns</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>The zone B total is half of the zone A total, which is what the one-half rule produces when both the basic and the additional amounts are claimed. Splitting the basic amount between two people in zone A does not create a second additional amount. The household deduction in that third row is still $8,030. What changes is whose taxable income falls. The CRA's own Yellowknife example is a different file: a move on March 15, 2025, which that page counts as 292 days, with a spouse who does not claim because they had no taxable income. This table is the full year, so the two files are not the same claim.</p>

    <h2 id="travel">How does the travel deduction work?</h2>
    <p>It is a separate claim for a trip that started in a prescribed zone, taken by you or by an eligible family member, for medical reasons or for other reasons such as a vacation. You can claim it even when someone else claims both residency amounts. The maximum for each eligible trip is the lowest of three amounts on the <a href="${LINE}">line page</a>.</p>
    <p>The first amount is either the taxable travel benefit your employer provided for that trip, or the part of the $1,200 standard amount you allocate to the trip. You cannot use both for the same person in the same year. The taxable-benefit option requires that you deal at arm's length with your employer and that you included the benefit in income in the same year as the expenses. A trip that starts in one year and is reimbursed in the next cannot use that later benefit. A trip that starts in one year and ends in the next can use the benefit if it was included in the year the trip began. Box 32 of the T4, or box 028 of the T4A, is the taxable travel benefit for the year, and it includes medical travel shown in box 33 of the T4 or box 116 of the T4A. The medical-travel benefit can be used in the calculation only if the services were for you or an eligible family member and were not available where you lived. A benefit that is not tied to one trip has to be split reasonably across the trips you claim.</p>
    <p>The second amount is the travel cost: air, train, and bus fare, vehicle expenses, meals, hotel or motel, camping fees, and incidentals such as taxis and road or ferry tolls. The total includes travel assistance the employer provided and the amounts you paid, including amounts the employer paid. Meals and vehicle costs can be detailed, with receipts, or simplified. For the 2025 tax year the <a href="${RATES}">meal and vehicle rates page</a> sets the simplified meal rate at $23 a meal, to a maximum of $69 a day per person, sales tax included, without receipts. The same page prints a cents-per-kilometre table for 2025 by the province or territory where the travel begins. This guide does not copy that table. It also does not print a 2026 meal or vehicle rate, because that page's previous-year list stops at 2024 and its current simplified rate is labelled 2025.</p>
    <p>The third amount is the lowest return airfare available at the time of the trip, from the airport closest to your residence to the nearest designated city to that airport, even if you did not fly and even if you did not go to that city. It is the fare ordinarily available on a regularly scheduled commercial flight on the day travel began. It excludes promotions that are not ordinarily available. It includes GST, PST, or HST and airport taxes. It excludes flight-cancellation insurance, meals, and baggage surcharges. The designated cities on the page are Vancouver, Calgary, Edmonton, Saskatoon, Winnipeg, North Bay, Toronto, Ottawa, Montréal, Québec, Moncton, Halifax, and St. John's. The page says the CRA is introducing airfare tables and tells you where to read them. This guide does not copy those fares.</p>
    <p>You can claim up to two non-medical trips taken by you, and up to two non-medical trips taken by each eligible family member. All taxpayers together cannot claim more than two non-medical trips for any one individual in the year. Medical trips are not capped at two. You cannot claim the trip if you or the family member received, or were entitled to receive, non-taxable travel assistance, a non-taxable allowance, or a non-taxable reimbursement, or if someone else already claimed that trip. If you claim a medical trip on Form T2222, nobody, including you, can claim those expenses as medical expenses. An attendant's travel, when the patient needs an attendant, is part of the patient's cost. The <a href="/blog/medical-expense-tax-credit-canada/">medical expense credit</a> is the other door, and it is closed for a trip that used this deduction.</p>
    <p>An eligible family member lived with you at the time of the trip and was your spouse or common-law partner, your or your spouse's child under 18, or another person wholly dependent on you or your spouse for support who is your or your spouse's parent or grandparent, or who is related to you and wholly dependent because of a mental or physical infirmity. Zone B applies the one-half rule to the travel deduction as well as to residency. That is the same "one-half of the deductions" sentence, and it is why the page's Fort McMurray trip ends at half of the lowest of the three amounts.</p>

    <h2 id="standard">When is the $1,200 standard amount the right first number?</h2>
    <p>When you are not using a taxable travel benefit for that person, for any trip, in that year. The <a href="${LINE}">line page</a> says that if anyone uses the taxable benefit to calculate a travel deduction for an individual, then nobody, including that individual, can use any part of that individual's $1,200 standard amount for any trip that individual took in the year. If you use the standard amount, $1,200 is the maximum for that person for all trips in the year, medical and non-medical together. It is per person, not per trip. Chart A of Form T2222 is where the allocation is shown. The portions allocated to a person cannot add to more than $1,200.</p>
    <p>The page's Rankin Inlet example uses the full standard amount because the taxable benefit was smaller, and the deduction becomes the lowest of that $1,200, the trip cost, and the airfare. This guide does not repeat that example's fares. The rule to copy is the comparison: pick the benefit or the standard amount for the person for the year, then take the lowest of the three columns. A larger employer benefit is not always the better column if the airfare or the receipts are smaller.</p>

    <h2 id="form">Where does Form T2222 land on the return?</h2>
    <p>On line 25500. You calculate the residency deduction in Step 2 and the travel deduction in Step 3 of <a href="${T2222}">Form T2222</a> for 2025, add them, and enter the amount from line 19 on <a href="${LINE}">line 25500</a>. Step 1 is the places you lived, the zone, and the dates the six-month period started and ended. The form page on Canada.ca is the <a href="${FORM}">T2222 form index</a>. The 2025 instructions repeat the daily rates, the $1,200 cap, and the six-year retention rule.</p>
    <p>The 2026 Form T2222 daily rate is not published on the page read for this guide. The 2025 form is the one that matches a return for the 2025 tax year, filed in 2026. Using a remembered daily rate from a blog, including an older page on this site that prints a different period or a different daily amount, is not a substitute for the form for the year you are filing. The short mentions in the <a href="/blog/tax-deduction-checklist/">deduction checklist</a>, the <a href="/blog/tax-deductions-employees/">employee deductions guide</a>, and the <a href="/blog/missed-tax-credits/">missed-credits page</a> are pointers. The amounts for 2025 are the ones in this section.</p>
    <p>The simplified vehicle rate and the moving-expense meal rate live on the same rates page, because the CRA uses one table for northern travel, moving expenses, and medical travel. A move for work is a different deduction, with a distance test, and it is the <a href="/blog/moving-expenses-deduction-canada/">moving-expenses guide</a>. Do not put moving-truck receipts on Form T2222, and do not put a northern trip on the moving form because the meal rate looks familiar.</p>

    <h2 id="records">What do you keep, and for how long?</h2>
    <p>Everything that supports the claim, for at least six years. The line page says to have the supporting documents, including the lowest return airfare, while you complete the form, and to keep the receipts and documents for at least six years in case the return is reviewed. A travel itinerary or other proof of travel, including accommodation receipts, may be required for the travel part.</p>
    <p>If you file electronically, you do not send the documents. You keep them. If you file on paper, you attach the completed Form T2222 and you still do not send the receipts. The CRA can ask later. The simplified meal method does not need a receipt for each meal, and the page still says the CRA may ask for some documentation. Accommodation receipts are not optional in that sentence about proof of travel. A quote or an airfare-table amount for the lowest return airfare is part of what you keep, not a number you reconstruct from memory a year later.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is zone B a remote top-up on top of zone A?</h3>
    <p>No. Zone B is the prescribed intermediate zone, and the deduction is one-half of the zone A amounts. For 2025 that is $5.50 a day for the basic amount and $5.50 a day for the additional amount, not $11.00 plus something more.</p>
    <h3>Do both spouses get the additional $11.00 a day?</h3>
    <p>No. If more than one person claims the basic amount for the same dwelling and the same days, nobody gets the additional amount. One claimant can take basic plus additional. Two claimants can each take basic only.</p>
    <h3>Can you claim a trip without claiming residency?</h3>
    <p>Yes. The line page says you can claim a travel deduction even if you are not claiming a residency deduction. A spouse can claim both residency amounts while you claim the trip.</p>
    <h3>Is the standard amount $1,200 per trip?</h3>
    <p>No. It is $1,200 per person for all trips in the year, if you are using the standard amount for that person. Using a taxable travel benefit for that person blocks the standard amount for every trip they took that year.</p>
    <h3>How many trips can you claim?</h3>
    <p>Up to two non-medical trips for you, and up to two for each eligible family member. Medical trips are not limited to two. All claimants together still cannot claim more than two non-medical trips for the same individual.</p>
    <h3>What if you have not lived there for six months on filing day?</h3>
    <p>File without the claim. The line page says you do not qualify yet. When the six months are complete, ask the CRA to adjust the return.</p>
    <h3>Are the 2026 daily amounts published?</h3>
    <p>Not published. The line 25500 page read for this guide is labelled tax year 2025 and prints $11.00 and $5.50 for days in 2025. It does not print a 2026 daily amount. The meal and vehicle page labels its simplified rate as 2025 and does not print a 2026 row. Do not carry the 2025 amounts forward.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 25500, northern residents deductions</a>, reviewed December 12, 2026</li>
        <li><a href="${T2222}">Canada Revenue Agency: Form T2222, Northern Residents Deductions (2025)</a>, reviewed December 12, 2026</li>
        <li><a href="${FORM}">Canada Revenue Agency: Form T2222 index</a>, reviewed December 12, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Meal and vehicle rates used to calculate travel expenses</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/moving-expenses-deduction-canada/">Moving expenses: a different deduction that shares the meal-rate table</a></li>
        <li><a href="/blog/tax-deductions-employees/">Employee deductions, including the short northern mention</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Deduction and credit checklist</a></li>
        <li><a href="/blog/missed-tax-credits/">Credits and deductions people miss</a></li>
        <li><a href="/blog/medical-expense-tax-credit-canada/">Medical expenses, which cannot include a trip already claimed here</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">Changing a return after the six months are complete</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account, where an adjustment shows up</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The northern deduction is one line. The rest of the return still has to be built around it.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks the deductions and credits that belong on the return the first time, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const northernResidentsDeductionsCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'northern-residents-deductions-canada',
  title: 'Northern Residents Deductions: Residency and Travel Amounts Explained',
  excerpt:
    'Zone A and zone B residency amounts for the 2025 tax year, the six-month rule, the $1,200 standard travel amount, and Form T2222.',
  content,
});
