import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/real-estate/landlords-rental/';
const T4036 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html';
const S122 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.92.html';
const S117 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html';
const S248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';
const CMHC = 'https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income';

const disclaimer = `General education, not tax, legal, or lending advice. Expense splits, the ancillary-use conditions, and the short-term rental definition are from Guide T4036, read December 5, 2026. The multigenerational home renovation tax credit formula, the $50,000 cap, the ages, and the secondary-unit definition are from section 122.92 of the Income Tax Act. The 14 percent rate is the lowest rate in subsection 117(2) for taxation years after 2024, and appropriate percentage is defined in section 248. The consolidated Act was current to November 12, 2026 on the section pages read the same day. Application provisions are not in that consolidated text. The $7,000 figure is 14 percent of $50,000, not a CRA-published maximum for a named benefit year. CMHC ratios are from the rental-income page published May 22, 2024, read December 5, 2026. No Canada Secondary Suite Loan Program amount or rate is stated, because no official page stating one was opened. Floor areas, rents, and expenses in the table are an illustration, not your house.`;

const content = `<div class="container">

    <div class="hook">
        A suite in the house you live in is not a second property and it is not automatically tax-free. <span class="highlight">The rent, the floor area, and whether you claim capital cost allowance decide the file.</span> This page, in the <a href="${HUB}">landlords and rentals</a> hub, is that file: the expense split, the principal residence, the renovation credit, and what CMHC prints for rental income on an insured mortgage.
    </div>

    <p>Renting part of your home means you report the rent and deduct only the expenses that relate to the rented area, split by square metres or by rooms. The whole house can stay a principal residence if the rental use is ancillary, you make no structural change, and you claim no capital cost allowance. A suite built for a qualifying relative can be a renovation credit instead of a rental write-off.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Shared costs are divided. Costs that belong only to the suite are deducted in full. Costs that belong only to your own rooms are not deducted. A token payment from a relative for groceries is cost-sharing, not rent.</li>
            <li>A self-contained suite is often a structural change. That usually ends the administrative exception that lets the whole house stay a principal residence while you also deduct capital cost allowance.</li>
            <li>The multigenerational home renovation tax credit is a deemed tax payment, not a rental expense. <a href="${S122}">Section 122.92</a> caps qualifying expenditures at $50,000 for one renovation in the qualifying person's lifetime.</li>
            <li>CMHC's rental-income page, published May 22, 2024, does not use the words secondary suite. It sorts properties by owner-occupancy, whether the property is the one being financed, and the number of units.</li>
            <li>No loan amount, interest rate, lender list, or open-or-closed status for a federal secondary-suite loan is stated on this page. The program addresses checked for this article did not return a page that prints those terms.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#expenses">Splitting expenses</a></li>
            <li><a href="#residence">Principal residence</a></li>
            <li><a href="#credit">The renovation credit</a></li>
            <li><a href="#cmhc">CMHC and rental income</a></li>
            <li><a href="#loan">The federal suite loan</a></li>
            <li><a href="#table">Who files what</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="expenses">How do you split expenses when you rent part of your home?</h2>
    <p>You claim the amount that relates to the rented area, and you divide costs that relate to the whole building between the personal part and the rented part. Guide <a href="${T4036}">T4036</a> says you can make that split using square metres or the number of rooms you are renting. It also says you cannot claim the expenses of renting part of the property if you have no reasonable expectation of making a profit. The same guide's chart note uses a different wording for the personal part: if you use 25 percent of the building you live in for rental operations, the personal part is the other 75 percent. That 25 percent is the guide's own illustration of a split, not a required ratio. A suite that is a quarter of the floor area is a quarter of the shared costs only when square metres are the reasonable method you actually use.</p>
    <p>Not every payment from someone in the house is rental income. The guide says you may ask a child, or anyone else living with you, to pay a small amount for upkeep or groceries. You do not report that amount, and you cannot claim rental expenses. The guide calls that a cost-sharing arrangement, so you also cannot claim a rental loss. If you lose money because you rent to someone you know for less than you would charge a stranger, you cannot claim a rental loss. When expenses are consistently higher than the rent, the guide says the rental operation may not be a source of income at all. You can claim a loss if you rent to a relative at the same rate you would charge other tenants and you expect to make a profit. Those sentences are about the annual T776. They are not a rule that a below-market suite is exempt from capital gains on a later sale. The sale is the <a href="/blog/selling-rental-property-tax-canada/">rental-sale guide</a>.</p>
    <p>A short stay is a different column on the same form. <a href="${T4036}">Guide T4036</a> defines a short-term rental as a residential property rented or offered for rent for a period of less than 90 consecutive days. Expenses and capital cost allowance that relate to a non-compliant short-term rental are denied for the non-compliant days. Non-compliant, in the guide, means the province or municipality does not permit the rental at that location, or it requires registration, a licence, or a permit and the rental does not meet those requirements. A basement suite on a one-year lease is not that definition. A suite listed by the night can be. The ordinary list of current expenses, interest, and why the annual allowance cannot create a rental loss is the <a href="/blog/rental-property-tax-deductions-canada/">rental deductions guide</a>. Keep the floor-area sketch, the lease, and the bills that show which costs were shared and which were only the suite.</p>

    <h2 id="residence">When can you still designate the house as your principal residence?</h2>
    <p>When the income use is ancillary to the main use as a residence, you make no structural change, and you claim no capital cost allowance. Guide T4036 says that in that situation the whole property can keep its nature as a principal residence despite some income use. The guide's example is a home daycare, not a suite with its own kitchen. If only part of the home qualifies and you used the other part to earn income, the guide says you split the selling price and the adjusted cost base by square metres or by rooms, if the split is reasonable, and you report the income-portion gain on line 13800 of Schedule 3.</p>
    <p>A partial change in use is the usual suite. The guide says that even if you do not elect, the CRA usually treats you as having changed the use of that part unless three conditions all hold: the rental or business use is relatively small in relation to the use as your principal residence, you do not make structural changes to make the property more suitable for rent, and you do not deduct capital cost allowance on the rented part. Miss any one of them and there is a deemed disposition of the portion that changed, at its share of fair market value. The designation rules, the one-plus formula, and the elections that postpone a deemed sale are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. The choice between living there and holding a pure rental is the <a href="/blog/primary-residence-vs-rental-property-canada/">principal residence versus rental guide</a>. This page's point is the operating test: a new entrance, a new kitchen, and a claim for capital cost allowance are the facts that usually take a suite out of the "still the whole house" exception.</p>

    <h2 id="credit">What is the multigenerational home renovation tax credit?</h2>
    <p>It is a deemed payment on the return for the year the renovation is completed, equal to the year's appropriate percentage times the least of three amounts. <a href="${S122}">Section 122.92</a> sets those amounts at $50,000, the individual's qualifying expenditures for a qualifying renovation that ended in the year, and nil if the individual was not resident in Canada throughout the year. <a href="${S248}">Section 248</a> defines appropriate percentage as the lowest percentage in subsection 117(2) for the year. <a href="${S117}">Subsection 117(2)</a>, under the marginal note for taxation years after 2024, sets that lowest rate at 14 percent. Fourteen percent of the $50,000 cap is $7,000. The consolidated section says application provisions are not included in the text, so a renovation that ended in 2025 should be checked against the rate that year's return uses before $7,000 is treated as the credit on the filing. A CRA topic page for this credit, at the address that would carry the form line, returned Not Found when opened for this article. This page does not cite a line number the CRA did not print on a page that opened.</p>
    <p>The secondary unit the renovation has to create is defined in <a href="${S122}">section 122.92</a>. It is a self-contained housing unit with a private entrance, a kitchen, a bathroom, and a sleeping area. If local rules say what counts as a secondary dwelling unit, the unit has to meet them. It also has to meet any prescribed conditions. The renovation has to be enduring and integral to the dwelling, and it has to be undertaken so the qualifying individual can live in the dwelling with a qualifying relation, by establishing that secondary unit for one of them. A qualifying individual, for the year the renovation period ends, is a person who is 65 before the end of that year, or a person who is 18 before the end of that year and in respect of whom the disability tax credit under section 118.3 is deductible, ignoring the income test in paragraph 118.3(1)(c). A qualifying relation is 18 before the end of that year and, at any time in the year, is a parent, grandparent, child, grandchild, brother, sister, aunt, uncle, niece, or nephew of the qualifying individual or of that person's cohabiting spouse or common-law partner.</p>
    <p>The person who claims is an eligible individual under <a href="${S122}">section 122.92</a>. That is someone who ordinarily lives in the dwelling, or intends to within 12 months after the renovation period ends, and who is the qualifying individual, their cohabiting spouse or common-law partner, or a qualifying relation. A qualifying relation who owns the dwelling, or is the beneficiary of a trust that owns it, is also an eligible individual under the section. The dwelling has to be in Canada. The qualifying individual or a qualifying relation, or a trust for one of them, has to own it at some time in the year. It has to be ordinarily inhabited, or reasonably expected to be, within 12 months after the renovation ends, by both the qualifying individual and a qualifying relation. Land that comes with the unit is included only up to the greater of one-half of a hectare and the land the unit needs as a residence.</p>
    <p><a href="${S122}">Section 122.92</a> defines qualifying expenditures as reasonable costs of goods and services, including permits and equipment rental, made before the renovation period ends, and directly attributable to the renovation. The section excludes routine repair and maintenance, household appliances, electronic home-entertainment devices, housekeeping, security monitoring, gardening, outdoor maintenance and similar services, financing costs, amounts that were reimbursed, and goods or services from a person not at arm's length unless that person is registered for GST/HST under Part IX of the Excise Tax Act. All taxpayers together get one qualifying renovation in the qualifying individual's lifetime, and $50,000 is the most that can be claimed by everyone for the same renovation. If two people cannot agree on the split, the Minister may fix the portions. The credit is not a deduction against rent. A suite you build in order to charge market rent to a tenant who is not this relative is a rental-property cost, not this credit, unless the Act's relationship and age tests are actually met.</p>

    <h2 id="cmhc">What does CMHC say about rental income and a suite?</h2>
    <p>It publishes ratios by unit count, not a suite-by-suite rule. The <a href="${CMHC}">CMHC rental-income page</a>, date published May 22, 2024, says CMHC offers different approaches whether the property is owner-occupied or not and whether or not it is the subject of a mortgage-loan-insurance application. The page's own text version of the diagram is the rule this paragraph uses. An owner-occupied property that is the subject of the application uses up to 100 percent of gross rental income when it has 2 units. The same property with 3 to 4 units uses either up to 50 percent of gross rental income or the net rental income approach. An owner-occupied property that is not the subject of the application, with 2 to 4 units, uses the 50 percent approach or the net approach. A property that is not owner-occupied and is the subject of the application uses the 50 percent approach or the net approach when it has 2 to 4 units, and a 1-unit property cannot proceed because it is not eligible for mortgage loan insurance. A property that is not owner-occupied and is not the subject of the application uses the net rental income approach.</p>
    <p>On the gross rental income approach, when the property is the subject of the application, the page says taxes and heat for the subject property may be excluded, and the percentage of gross rents is added to gross annual income. On the "up to 50 percent" approach for an owner-occupied 2-to-4-unit property that is not the subject of the application, principal and interest on that property are included in the total debt service ratio. Net rental income is gross rents minus operating expenses. The page says that approach is permitted when the property is the subject of the application but is not likely to be used, and it points the detail to a handbook. If the tenant pays the heat, the page says heat can be excluded. This page does not restate debt-service ceilings. Those ceilings, and the premium tables, are the <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance guide</a>. A house with one suite is the 2-unit row only if that is how the application is actually counted. The CMHC page does not define a secondary suite, and it does not say that every municipal suite is a second unit.</p>

    <h2 id="loan">Is a federal secondary-suite loan amount published?</h2>
    <p>Not on a page this review could open. Addresses on the CMHC site that used the name Canada Secondary Suite Loan Program did not resolve to a program page. The CMHC search results page did not include a program description in the HTML that loaded. No amount, interest rate, list of lenders, list of provinces, or statement that the program is open or closed is printed here, because none of those terms was read on an official page. A lender's own loan, if you are offered one, is that lender's contract. It is not a CMHC term unless CMHC's page says so. Municipal zoning, building-permit, and fire rules for a suite are local. They are not in the Income Tax Act sections above, and this page does not invent a national building code.</p>

    <h2 id="table">Who does each rule apply to, and what do you keep?</h2>
    <p>Use the row that matches the facts, not the row that matches the word suite. A market tenant, a parent who meets the age test, and an insured mortgage can be three different files in the same house. The floor-area arithmetic under the table is an illustration of the T4036 split. It is not the credit, and it is not a CMHC qualification.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a decision table that separates a rented suite, the multigenerational renovation credit, and CMHC's unit-count ratios, plus an illustration that applies the guide's floor-area split to stated shared bills.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which rule applies, what is filed, and what to keep. Official conditions only.</caption>
            <thead><tr><th>Situation</th><th>Who it applies to</th><th>What is filed</th><th>What to keep</th></tr></thead>
            <tbody>
                <tr><td>Renting part of the home for income</td><td>You have a reasonable expectation of profit. The amount is rent, not a contribution to groceries.</td><td>Form T776 for the rent and the rented portion of expenses. A short-term rental uses the short-term columns and, if it is non-compliant, the denial charts.</td><td>The lease, the floor area or the room count, and bills that show shared costs versus suite-only costs.</td></tr>
                <tr><td>Cost-sharing with someone who lives with you</td><td>The payment is a small amount for upkeep or groceries. The guide says this is not rental income.</td><td>Nothing on Form T776 for that payment, and no rental expenses against it.</td><td>Enough of a note to show it was cost-sharing if the question ever arises. The guide does not prescribe a form.</td></tr>
                <tr><td>Ancillary rental, no structural change, no capital cost allowance</td><td>The income use is ancillary to living there. The guide's example is a home daycare.</td><td>The net income is still reported. The whole property can keep its character as a principal residence on the guide's conditions.</td><td>A record that no structural change was made and that no capital cost allowance was claimed.</td></tr>
                <tr><td>A suite that is a structural change, or a claim for capital cost allowance, or a use that is not relatively small</td><td>You changed part of a principal residence into a rental and you miss at least one of the three "usually ignored" conditions.</td><td>A deemed disposition of that portion, unless an election the sale guide describes postpones it. Later, a split of the selling price.</td><td>The fair-market-value support for the portion, and the designation papers if you file them. The sale page is the disposition.</td></tr>
                <tr><td>Multigenerational renovation</td><td>A person at the age the Act sets, or an adult who meets the disability-tax-credit test, and a listed relative, with a secondary unit so they can live together.</td><td>The deemed payment on the return for the year the renovation ends. One renovation in that person's lifetime, and one expenditure cap shared by every claimant.</td><td>Invoices for goods, services, permits, and equipment rental. Not appliances, not financing costs, and not a non-arm's-length supplier who is not registered for GST/HST.</td></tr>
                <tr><td>CMHC-insured mortgage and rent</td><td>The row depends on owner-occupancy, whether this property is the one being insured, and whether it is counted as two units or as three or four.</td><td>The lender's application, not a tax form. The owner-occupied subject property with two units is the full-gross-rent row on the CMHC page linked above.</td><td>Whatever rent evidence the lender asks for. The CMHC page does not print a document list.</td></tr>
            </tbody>
        </table>
    </div>
    <div class="example-calculation">
        <p>Illustration only. A house of 160 square metres includes a suite of 40 square metres. The rented share of shared costs is 40 divided by 160, which is 25 percent. Shared bills for the year, chosen for the illustration, are property tax of $4,800, insurance of $1,600, utilities of $2,000, and mortgage interest of $14,000. Those four bills total $22,400. Twenty-five percent is $5,600. A repair that is only the suite is $900 and is deducted in full. Furniture that is only in the owner's rooms is $500 and is not deducted. Deductible costs in the illustration are $5,600 plus $900, which is $6,500. Rent collected is $14,400. Net before any capital cost allowance is $14,400 minus $6,500, which is $7,900. The illustration claims no capital cost allowance, because a claim on a house you still want to designate is the condition the guide treats as a change in use. No goods and services tax is computed. The rent is not the multigenerational credit, and the tenant is not described as a qualifying relative.</p>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can you deduct the whole mortgage interest because the suite helped you qualify?</h3>
    <p>No. The guide deducts the rental portion of expenses that relate to the whole property. Interest on money borrowed for a personal use is not turned into a rental expense by the fact that a lender counted the rent. In the illustration, only 25 percent of the interest on the whole-house mortgage is in the rental column, and that percentage is the floor-area assumption, not a rule that interest is always split that way. A loan used only to build the suite is a different tracing question. This page does not invent a percentage for that loan.</p>
    <h3>Does the renovation credit also let you claim those invoices as rental expenses?</h3>
    <p>The Act does not say the credit is a rental deduction, and it does not say you may deduct the same outlay twice. Qualifying expenditures are the costs that enter the credit formula. Routine repairs are excluded from the credit. A capital renovation is not a current expense on the T776 in any event. The rental-deductions guide is where current versus capital is sorted. If the suite is rented to a stranger for profit, you are in the T776 row. If the suite is the secondary unit for the parent or the adult who meets the disability test, you are in the credit row. Meeting neither test means neither row.</p>
    <h3>Does CMHC insure a house just because it has a legal suite?</h3>
    <p>The rental-income page does not say that. It says a property that is not owner-occupied, has 1 unit, and is the subject of the application cannot proceed. An owner-occupied property is sorted by whether it has 2 units or 3 to 4 units. A municipal licence for a suite is not, on that page, a substitute for the unit count. Premiums and the price cap are the mortgage-insurance guide, not this one.</p>
    <h3>Do you have to charge market rent to a parent to keep the principal residence exemption?</h3>
    <p>The guide's ancillary test does not set a rent. It looks at whether the income use is ancillary, whether you made a structural change, and whether you claimed capital cost allowance. A small contribution for groceries is cost-sharing, and the guide says you do not report it and cannot deduct expenses. A real lease of a reconfigured suite is the partial-change file. The exemption guide is the designation. This page does not add a dollar test the guide does not print.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4036}">Canada Revenue Agency: Guide T4036, Rental Income</a>, page modified March 27, 2026, reviewed December 5, 2026</li>
        <li><a href="${S122}">Justice Laws: Income Tax Act, section 122.92, Multigenerational home renovation tax credit</a>, consolidated text current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${S117}">Justice Laws: Income Tax Act, subsection 117(2)</a>, consolidated text current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${S248}">Justice Laws: Income Tax Act, section 248, definition of appropriate percentage</a>, read in the consolidated Act XML on December 5, 2026, reviewed December 5, 2026</li>
        <li><a href="${CMHC}">CMHC: Rental income, for mortgage loan insurance qualification</a>, date published May 22, 2024, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions</a></li>
        <li><a href="/blog/selling-rental-property-tax-canada/">Selling a rental property</a></li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The suite is a floor plan and a return.</strong></p>
        <p>The rent, the credit, and a later sale land on the same filing. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions</a> &middot; <a href="/blog/selling-rental-property-tax-canada/">Selling a rental property: gain, recapture, and terminal loss</a> &middot; <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a> &middot; <a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a> &middot; <a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const secondarySuiteHouseHackingCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'landlords-rental',
  slug: 'secondary-suite-house-hacking-canada',
  title: 'Secondary Suites in Canada: Rent, Tax and Financing Rules',
  excerpt:
    'Renting part of a Canadian home: how to split expenses, when the principal residence is affected, the multigenerational renovation credit, and CMHC rental-income ratios.',
  content,
});
