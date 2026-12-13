import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/real-estate/landlords-rental/';
const T4036 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html';
const T776 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t776.html';
const T2125 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2125.html';
const TIP = 'https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2025/changes-rules-eligible-deductions-short-term-rental-income.html';
const GST = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-specific-situations/gst-hst-information-travel-convention-industry.html';
const REG = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms/who-is-affected.html';
const PLAT = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c2-principal-residence.html';

const disclaimer = `General education, not tax or legal advice. The short-term rental definition, the non-compliant amount formula, and the basic-services test are from Guide T4036, read December 13, 2026. The denial for a tax year after 2023, the 2024 transition rule, and the 2025 licence example, including every dollar and day count in that example, are from the Canada Revenue Agency tax tip dated January 22, 2025, read December 13, 2026. GST/HST rules for a stay under one month, a stay of one month or more, and a charge of $20 or less per day are from the CRA travel and convention page. The $30,000 small-supplier tests are from the CRA registration page. Platform-operator reporting, including the entity exclusion above 2,000 relevant services on one property listing, is from the CRA digital-platform pages. None of the tax tip's nights, rates, or profits are this site's estimate. Municipal licence fees and provincial tenancy rules are not restated. Confirm the year's Form T776.`;

const content = `<div class="container">

    <div class="hook">
        A payout from a booking app is not a category of income, and a missing municipal licence is not a detail you fix at filing time. <span class="highlight">For a tax year after 2023, a non-compliant short-term rental loses the expenses that belong to the days it was offside.</span> The rules sit in the <a href="${HUB}">landlords and rental property</a> hub, beside the long-term room page.
    </div>

    <p>Income from an Airbnb-style stay in Canada is usually rental income on Form T776. It is business income on Form T2125 only when you provide services beyond the basic list in <a href="${T4036}">Guide T4036</a>. For a tax year after 2023, the <a href="${TIP}">Canada Revenue Agency</a> denies expenses and capital cost allowance for the days a short-term rental breaks provincial or municipal rules. A continuous stay under one month can also be taxable for GST/HST.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A short-term rental, in Guide T4036 and in the CRA's tax tip, is a residential property rented or offered for rent for less than 90 consecutive days.</li>
            <li>Non-compliant means the province or municipality does not allow the rental at that location, or it requires registration, a licence, or a permit and the rental does not meet those requirements.</li>
            <li>For a tax year after 2023, the denied amount is the otherwise deductible short-term rental expenses, times the non-compliant days, divided by the days the property was a short-term rental. A 2024-only transition can treat the year as compliant if the rules were met by December 31, 2024.</li>
            <li>The income is still reported. The denial removes expenses. It does not erase the revenue.</li>
            <li>GST/HST follows a different clock: a continuous stay of one month or more in a residential complex is exempt on the CRA's travel page, and a shorter stay is generally taxable once you are no longer a small supplier.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Rental or business</a></li>
            <li><a href="#deny">What is denied</a></li>
            <li><a href="#table">Compliant and non-compliant</a></li>
            <li><a href="#gst">GST/HST</a></li>
            <li><a href="#platform">What the platform reports</a></li>
            <li><a href="#home">Your own home</a></li>
            <li><a href="#file">What to keep</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Is Airbnb income rental income or business income?</h2>
    <p>It is rental income when you rent space and provide only basic services. <a href="${T4036}">Guide T4036</a> lists those services as heat, light, parking, and laundry facilities. If you provide additional services such as cleaning, security, and meals, the guide says you may be carrying on a business, and the chance rises as the services increase. A business does not use the rental guide. Guide T4036 sends that file to Guide T4002. The statement for business or professional income is <a href="${T2125}">Form T2125</a>, not <a href="${T776}">Form T776</a>. The app that paid you does not choose the form. A weekend guest who gets the code to a lockbox, heat, and a washing machine is still on the rental side of the guide's line. Daily cleaning and meals are the facts that move it.</p>
    <p>The guide's definition of a short-term rental is a residential property that is rented or offered for rent for a period of less than 90 consecutive days. Offering it counts, not only the nights someone slept there. A one-year lease of a basement is not that definition. A room let for a continuous month or more, with no extra services, is the <a href="/blog/renting-a-room-tax-canada/">room-rental guide</a>. The ordinary list of current expenses on a long-term rental, and why capital cost allowance cannot create a rental loss, is the <a href="/blog/rental-property-tax-deductions-canada/">rental deductions guide</a>. This page is the denial that applies only when the stay is short and the local rules are missed.</p>

    <h2 id="deny">Which expenses are denied on a non-compliant short-term rental?</h2>
    <p>The non-compliant amount, for a tax year after 2023. The <a href="${TIP}">CRA tax tip dated January 22, 2025</a> says changes to the income tax rules now deny income tax deductions related to non-compliant short-term rentals after 2023. When you calculate income from a short-term rental for a tax year after 2023, the rules do not allow the deduction of a non-compliant amount. <a href="${T4036}">Guide T4036</a> defines that amount as A times B divided by C. A is the total of all amounts that would normally be deductible in calculating income from using the residential property as a short-term rental in the tax year. B is the number of days in the tax year that the property was a non-compliant short-term rental. C is the number of days in the tax year that it was a short-term rental. The guide's definition of non-compliant matches the tax tip: the province or municipality does not permit the rental at that location, or it requires registration, a licence, or a permit and the rental does not comply with all of those requirements.</p>
    <p><a href="${T4036}">Guide T4036</a> tells you to put the short-term rental portion of each expense in its own column on Form T776, total that column on line 9365, complete Chart A, and enter the non-compliant amount on line 9366. Capital cost allowance that is non-compliant goes on line 9367. The revenue is not on those lines. You still report what the guests paid. The denial reduces the expenses. It does not erase the revenue, and it does not make the profit smaller. The effective-date words on this page are the tax tip's: after 2023, and for a tax year after 2023. The Justice Laws page for section 67.7 returned only a browser-check response when these pages were read, so the Act is not quoted. The formula, the non-compliant definition, and the form lines are Guide T4036's. The effective date, the 2024 transition, and the 2025 example are the tax tip's.</p>
    <p>There is a one-year transition, and the tax tip limits it. If the short-term rental meets all applicable registration, licensing, and permit requirements by December 31, 2024, it is deemed compliant for the entire 2024 tax year. The tip says this exception applies only to persons, including corporations, and to partnerships, and only for the 2024 tax year. It also says that if the 2025 fact pattern had happened in 2024 and the rental was not compliant by that December date, the same formula used for 2025 would apply to 2024. A licence you obtain in 2025 does not rewrite 2024, and a licence you obtain in 2024 does not, on the tip's wording, deem any later year compliant.</p>

    <h2 id="table">What does the CRA's own example allow you to deduct?</h2>
    <p>In the tax tip's 2025 example, a unit offered all year for periods of less than 30 consecutive days, rented 300 nights at $250 a night, with expenses of $60,000 and a municipal licence only from July 1, produces $75,000 of revenue and a denied amount of $29,753. Only $30,247 of the expenses are deductible, and the profit is $44,753. The same revenue and the same expenses, if the rental had been compliant all year, would have left a profit of $15,000. Those figures are the <a href="${TIP}">tax tip's</a>, not an estimate.</p>
    <p class="did-you-know" data-info-gain>The CRA's 2025 example treats January 1 through June 30 as 181 non-compliant days and July 1 through December 31 as 184 compliant days, with the property a short-term rental for 365 days. It multiplies $60,000 of expenses by 181, divides by 365, and prints $29,753 denied. Deductible expenses are the $30,247 it prints. Profit is $44,753 on $75,000 of revenue, against $15,000 of profit if every day had been compliant.</p>
    <div class="table-wrapper">
        <table>
            <caption>What the CRA tax tip allows, using its own 2025 example and its 2024 transition rule</caption>
            <thead>
                <tr><th>Situation, as the tip or the guide describes it</th><th>Revenue</th><th>What you can deduct</th></tr>
            </thead>
            <tbody>
                <tr><td>Compliant for the whole time it was a short-term rental. The tip's example if the licence had covered every day of 2025.</td><td>$75,000, which is 300 nights at $250.</td><td>The $60,000 of expenses. Profit printed by the tip: $15,000.</td></tr>
                <tr class="highlight-row"><td>Non-compliant from January 1 to June 30 (181 days) and compliant from July 1 to December 31 (184 days). Offered all year. The tip uses 365 days as the days it was a short-term rental.</td><td>$75,000.</td><td>$29,753 denied. $30,247 deductible. Profit printed by the tip: $44,753.</td></tr>
                <tr><td>The same pattern in 2024, and the rental meets the registration, licensing, and permit rules by December 31, 2024.</td><td>The tip does not restate a revenue figure for this row.</td><td>The tip says the full $60,000 of short-term rental expenses would be deductible for that 2024 year.</td></tr>
                <tr><td>The same pattern in 2024, and the rental is still non-compliant on December 31, 2024.</td><td>Not restated.</td><td>The tip says the formula used for the 2025 year also applies to 2024.</td></tr>
                <tr><td>The province or municipality does not permit a short-term rental at that location.</td><td>Still reported. The tip does not print a second dollar example for a banned location.</td><td>The days it was a short-term rental while not permitted are non-compliant days in the same formula.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Read the 181, the 184, and the 365 as the tip's day counts, not as a licence term you can copy. The tip says the individual offered the unit for periods of less than 30 consecutive days throughout the 2025 calendar year, and obtained the city licence on July 1, 2025, after offering it during the first 181 days. A different city, a different start date, or a leap year is not this example. The formula in <a href="${T4036}">Guide T4036</a> is what you apply to your own day counts. Do not replace B with "days a guest stayed" if the property was offered, and non-compliant, on vacant nights. C is days it was a short-term rental, which the definition ties to rented or offered for rent.</p>
    <p>The tip also says you have to keep books and records, including documents that show the property was in a place that permits short-term rentals and that the rental met the registration, licensing, and permit requirements. It says the CRA may audit. A screenshot of a listing, without the municipal approval, does not answer the B count.</p>

    <h2 id="gst">When do you charge GST/HST on a short stay?</h2>
    <p>When the stay is taxable short-term accommodation and you are required to be registered, or you have registered. The <a href="${GST}">CRA's travel and convention page</a> says you do not charge the GST/HST if you rent a residential complex, or a unit in one, to the same individual as a place of residence for a continuous period of one month or more. Billing weekly does not change that, if the arrangement itself gives continuous possession for at least one month. The same page says a stay for less than one month, for which the GST/HST is payable, is short-term accommodation. It also says you do not charge the tax if the residential unit is rented for $20 or less per day of occupancy, whatever the length of the stay. A long-term stay in a hotel is generally taxable on that page, because a hotel is usually not a residential complex.</p>
    <p>Registration is a separate test from the income-tax denial. The <a href="${REG}">CRA registration page</a> says you are a small supplier if you do not exceed the $30,000 threshold over four consecutive calendar quarters, and you do not have to register. If you exceed $30,000 in a single calendar quarter, you stop being a small supplier and you charge GST/HST on the supply that put you over, with an effective registration date no later than that day. If you exceed $30,000 only by adding quarters, and not inside one quarter, you stop being a small supplier at the end of the month after the quarter in which you went over. The page says the threshold is taxable supplies, and its footnote excludes financial services, sales of capital property, and goodwill from the sale of a business. It does not print a special short-term-rental threshold. A weekend booking that the travel page treats as taxable is the kind of supply those tests measure. An exempt month-long stay is not a supply you charge tax on. The worked quarter tests are the <a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration guide</a>. This page does not restate Quebec's provincial sales tax.</p>

    <h2 id="platform">Does the booking platform tell the CRA what you earned?</h2>
    <p>A reporting platform operator can, when the activity is a relevant service. The <a href="${PLAT}">CRA's digital-platform page</a> says a relevant service includes the rental of real or immovable property, and it lists rental of residential and commercial property among the activities whose sellers may be reported. The <a href="${WHO}">who-is-affected page</a> says the rules do not affect you if you are an excluded seller. One excluded seller is an entity seller with more than two thousand relevant services for the rental of real or immovable property in respect of a property listing during the reportable period. That test is a count of relevant services on a listing, not a count of listings. A seller who did not provide more than two thousand relevant services on a listing is not excluded by it. A separate exclusion for sellers of goods is a different rule, with a different count, and it is not a tax-free amount. That goods test, and what the operator sends you, is <a href="/blog/platform-reporting-rules-canada/">platform reporting</a>. A slip, or the absence of a slip, does not decide whether the income is rental or business, and it does not decide the non-compliant day count. You report the income either way.</p>

    <h2 id="home">What happens to the principal residence if you list your own home?</h2>
    <p>Listing it does not, by itself, cancel the exemption, and it does not preserve the exemption if you change the use of part of the house. <a href="${FOLIO}">Income Tax Folio S1-F3-C2</a> describes an administrative practice that can keep the entire property a principal residence where the income use is ancillary, there is no structural change, and no capital cost allowance is claimed. Renting rooms is one of the folio's examples of that practice. Converting part of a house into a self-contained rental, or claiming the allowance on the altered part, is the folio's description of a deemed disposition of that part. The day-to-day version of those conditions, for a room rather than a whole-home listing, is the <a href="/blog/renting-a-room-tax-canada/">room-rental guide</a>. The designation formula and the elections are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. A non-compliant listing does not switch this analysis off. You can have a denied expense under the tax tip and a change-in-use question under the folio in the same year. They are different computations.</p>
    <p>Selling the property later is also a different computation. Recapture of capital cost allowance you were allowed to claim, and the gain on the portion that was not a principal residence, are the <a href="/blog/selling-rental-property-tax-canada/">rental-sale guide</a>. The tax tip's denial means some allowance may never have been claimed. Folio S1-F3-C2 describes recapture as capital cost allowance previously claimed, so an amount the tax tip does not let you deduct is not that recapture. Failing the folio's conditions can bring a deemed disposition of the part that changed. Guide T4036 still lets you designate that portion in the year of the change, on page 2 of Schedule 3 and page 2 of Form T2091(IND). It does not refuse every designation.</p>

    <h2 id="file">What do you keep, and when do you get help?</h2>
    <p>Keep the day count, the permission, and the services, in three separate notes. The tax tip's audit sentence is about the permission. The guide's form is about the day count and the column for the non-compliant amount. The services note is what keeps the file on Form T776 or moves it to Form T2125.</p>
    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Write the local rule before the first guest</div>
            <p>Whether the municipality permits the use at that address, and whether a registration, licence, or permit is required. The date it was actually in force is B's start, not the date you meant to apply.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">Count offered days, not only paid nights</div>
            <p>Guide T4036's definition includes days the property is offered for rent for less than 90 consecutive days. The tax tip's example uses 365 days as C because the unit was offered all year.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Sort the income and the tax</div>
            <p>Basic services stay on Form T776. Extra services may be Form T2125. GST/HST follows the length of the stay and the $30,000 tests, not the income-tax denial.</p>
        </div>
    </div>
    <ul class="checklist">
        <li>The municipal or provincial permission, with the date it started and the date it would have lapsed.</li>
        <li>A calendar of days offered and days occupied, for each listing, for the tax year.</li>
        <li>Invoices for the expenses you would otherwise deduct, split between the short-term use and any long-term unit in the same building.</li>
        <li>A note of the services the guest actually received, against the guide's basic-services list.</li>
        <li>Whether capital cost allowance was claimed on a home you also want to designate.</li>
        <li>Any copy the platform gave you of what it reported, reconciled to your own revenue, not used as a substitute for it.</li>
    </ul>
    <div class="warning-box">
        <strong>The denial is not a reason to leave the income off.</strong>
        <p>The tax tip's non-compliant host still has $75,000 of revenue in the example. The denied expenses make the profit $44,753 instead of $15,000. Reporting nothing, because a licence was missing, is the opposite of what that example does.</p>
    </div>
    <p>Get a tax professional for your own file when part of the year was unlicensed, when the property is your home and you have claimed or want to claim capital cost allowance, when guests received services that may be a business, or when a platform slip does not match your deposits. That is help with a return. It is not a review of this page. Provincial penalty schemes for an unlicensed listing are not in the tax tip. They are not stated here.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you report Airbnb income if you did not make a profit?</h3>
    <p>Yes. The CRA tax tip's non-compliant example still reports the revenue. The denial removes expenses. It does not remove the income. A loss that remains after allowed expenses is a separate question, and capital cost allowance still cannot create or increase a rental loss under Guide T4036.</p>
    <h3>What counts as a short-term rental for the expense denial?</h3>
    <p>A residential property rented or offered for rent for less than 90 consecutive days. That is the definition in Guide T4036 and in the CRA tax tip. The tip's 2025 example happens to describe stays of less than 30 consecutive days. Thirty days is that example's pattern, not a second legal definition.</p>
    <h3>When did the non-compliant expense denial start?</h3>
    <p>The CRA tax tip says the rules deny deductions related to non-compliant short-term rentals after 2023, and it applies the formula to a tax year after 2023. A separate transition can deem the rental compliant for the entire 2024 tax year if the registration, licensing, and permit requirements were met by December 31, 2024. That exception is only for 2024.</p>
    <h3>Does a licence on July 1 repair the earlier months?</h3>
    <p>Not in the tax tip's 2025 example. The licence on July 1 covers the remaining 184 days. The first 181 days stay non-compliant, and $29,753 of the $60,000 of expenses is denied. The 2024 transition is a different rule, and only for that year, and only if the requirements were met by December 31, 2024.</p>
    <h3>Is a short stay exempt from GST/HST?</h3>
    <p>Not as a class. The CRA travel page treats a continuous occupancy of one month or more in a residential complex as exempt, and a shorter stay as short-term accommodation for which GST/HST can be payable. A rent of $20 or less per day is exempt on that page regardless of length. You charge the tax when you have to be registered. The registration page's line is the $30,000 threshold.</p>
    <h3>Does the platform's report replace Form T776?</h3>
    <p>No. The CRA's platform pages describe what an operator may send the CRA about a rental of real property. They do not calculate the non-compliant amount, and they do not choose between Form T776 and Form T2125. You still report the income.</p>
    <h3>Can you list your principal residence for a few weekends?</h3>
    <p>You can have both a reporting obligation and a principal-residence question. The folio's practice that keeps the whole house a principal residence depends on ancillary use, no structural change, and no capital cost allowance. The tax tip's denial depends on local permission. One does not answer the other. The room-rental guide is the ancillary-use file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4036}">Canada Revenue Agency: Guide T4036, Rental Income, including the short-term rental definition, the non-compliant amount, and basic services</a>, reviewed December 13, 2026</li>
        <li><a href="${T776}">Canada Revenue Agency: Form T776, Statement of Real Estate Rentals</a>, reviewed December 13, 2026</li>
        <li><a href="${T2125}">Canada Revenue Agency: Form T2125, Statement of Business or Professional Activities</a>, reviewed December 13, 2026</li>
        <li><a href="${TIP}">Canada Revenue Agency: Changes to rules for eligible deductions from short-term rental income, tax tip dated January 22, 2025</a>, reviewed December 13, 2026</li>
        <li><a href="${GST}">Canada Revenue Agency: GST/HST information for the travel and convention industry</a>, reviewed December 13, 2026</li>
        <li><a href="${REG}">Canada Revenue Agency: Find out if you must register for a GST/HST account</a>, reviewed December 13, 2026</li>
        <li><a href="${PLAT}">Canada Revenue Agency: Reporting rules for digital platforms</a>, reviewed December 13, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Who is affected by the reporting rules for digital platforms</a>, reviewed December 13, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F3-C2, Principal Residence</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/renting-a-room-tax-canada/">Renting out a room</a> — a continuous let of one room, the expense fraction, and cost-sharing.</li>
        <li><a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions</a> — current expenses and capital cost allowance when the non-compliant denial does not apply.</li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a> — the designation and the change-in-use elections.</li>
        <li><a href="/blog/selling-rental-property-tax-canada/">Selling a rental property</a> — gain and recapture on a later sale.</li>
        <li><a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration</a> — the $30,000 quarter tests in full.</li>
        <li><a href="/blog/platform-reporting-rules-canada/">Platform reporting rules</a> — what an operator files, and the goods-seller exclusion.</li>
        <li><a href="/blog/secondary-suite-house-hacking-canada/">Secondary suites</a> — a self-contained unit on a longer let.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The denial is a line on the T776, and the revenue is still income.</strong></p>
        <p>The 2026 tax guide is the filing companion for the return this listing lands on. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/renting-a-room-tax-canada/">Renting out a room: how the income is taxed</a> &middot; <a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions: expenses, CCA, and recapture</a> &middot; <a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration and the $30,000 tests</a> &middot; <a href="/blog/platform-reporting-rules-canada/">Platform reporting: what an operator sends the CRA</a> &middot; <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: how it works and how to report a sale</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const shortTermRentalIncomeTaxCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'landlords-rental',
  slug: 'short-term-rental-income-tax-canada',
  title: 'Airbnb Income Tax in Canada: Rules, Deductions and the Denial',
  excerpt:
    'How Airbnb and other short-term rental income is taxed in Canada: Form T776 versus a business, the non-compliant expense denial after 2023, GST/HST, and what a platform reports.',
  content,
});
