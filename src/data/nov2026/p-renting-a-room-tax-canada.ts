import { batchFooter, batchPost } from './types';

const D = '2026-12-13';
const HUB = '/category/real-estate/landlords-rental/';
const T4036 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html';
const T776 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t776.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-1-individuals/folio-3-family-unit-issues/income-tax-folio-s1-f3-c2-principal-residence.html';
const CCA = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plans-folio-4-capital-cost-allowance/income-tax-folio-s3-f4-c1-general-discussion-capital-cost-allowance.html';
const GST = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-specific-situations/gst-hst-information-travel-convention-industry.html';

const disclaimer = `General education, not tax or legal advice. The cost-sharing rule, the room split, the December 31 year-end, the Class 1 (4%) heading, the partial change-in-use conditions, and the March 19, 2019 election date are from Guide T4036, Rental Income, read December 13, 2026. The administrative practice that can keep an entire house a principal residence, and the deemed disposition when that practice does not apply, are from Income Tax Folio S1-F3-C2, read the same day. The rule that capital cost allowance may be any amount up to the year's maximum is from Income Tax Folio S3-F4-C1, read the same day. The GST/HST treatment of a stay of one month or more, and of a charge of $20 or less per day, is from the CRA's travel and convention industry page, read the same day. Dollar amounts in the one-room walkthrough are an illustration, not a rent, an assessment, or a CRA example. Provincial residential-tenancy notice rules are not restated. Confirm Form T776 for the year you file.`;

const content = `<div class="container">

    <div class="hook">
        A transfer from someone who sleeps in the spare room is not automatically rent, and it is not automatically ignored. <span class="highlight">Profit-seeking rent from a room is rental income, and only the rented share of the household bills comes off it.</span> The filing sits in the <a href="${HUB}">landlords and rental property</a> hub. A whole building's expense list is a different page.
    </div>

    <p>Rent from a room in your home is rental income for the 2025 tax year when you are trying to make a profit. <a href="${T4036}">Guide T4036</a> says a small payment from a child, or from anyone else living with you, for upkeep or groceries is cost-sharing: you do not report it, and you cannot deduct rental expenses. Profit-seeking rent goes on Form T776. Only the rented share of shared costs is deductible.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A token contribution toward groceries or upkeep from someone who lives with you is not rental income. Rent you charge because you expect a profit is.</li>
            <li>Shared bills are split by square metres or by the number of rooms, if the split is reasonable. Costs that belong only to the rented room are deducted in full. Your own labour is not a deduction.</li>
            <li>Claiming capital cost allowance on the house is optional. Doing it usually ends the CRA practice that lets the whole house stay a principal residence while a small part is rented.</li>
            <li>A partial change in use can be a deemed sale of that part at its share of fair market value, unless every condition of the administrative practice is met or an election applies.</li>
            <li>A room given to the same person for a continuous month or more, in a residential complex, is in the GST/HST category the CRA describes as exempt. A weekend booking is a different file.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#income">When the money is rent</a></li>
            <li><a href="#form">Form T776</a></li>
            <li><a href="#split">Splitting one room</a></li>
            <li><a href="#cca">Capital cost allowance</a></li>
            <li><a href="#change">Change in use</a></li>
            <li><a href="#gst">GST/HST</a></li>
            <li><a href="#file">What to keep</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="income">When is money from someone in the house rental income?</h2>
    <p>It is rental income when you charge it to earn a profit. It is not rental income when <a href="${T4036}">Guide T4036</a> calls the arrangement cost-sharing. The guide's own words, in the section on renting below fair market value, are that you can deduct expenses only if you incur them to earn income. In certain cases you may ask your son or daughter, or anyone else living with you, to pay a small amount for the upkeep of the house or to cover groceries. You do not report that amount, and you cannot claim rental expenses. The guide calls that a cost-sharing arrangement, so you also cannot claim a rental loss.</p>
    <p>A second sentence in the same section is about undercharging, not about groceries. If you lose money because you rent to a person you know for less than you would charge a person you do not know, you cannot claim a rental loss. When rental expenses are consistently higher than the rent, the guide says you may not be allowed a rental loss because the operation is not considered a source of income. You can claim a rental loss if you rent to a relative at the same rate you would charge other tenants and you expect to make a profit. Those sentences are about the annual result. They do not say a below-market room is free of tax on a later sale of the house. A sale of a property that was a rental is the <a href="/blog/selling-rental-property-tax-canada/">rental-sale guide</a>.</p>
    <p>The guide also separates rental income from business income before you ever reach the form. You have rental income if you rent space and provide basic services only. The guide's list of basic services is heat, light, parking, and laundry facilities. If you provide additional services such as cleaning, security, and meals, you may be carrying on a business. The more services you provide, the greater the chance the operation is a business. The guide names an interpretation bulletin for the longer test, and it says a business does not use Guide T4036. It uses Guide T4002 instead. A room with heat and a shared washer is still the rental file. A room that comes with daily cleaning and meals is the point where the guide says you may have left it. A self-contained suite, with its own kitchen and a separate entrance, is the <a href="/blog/secondary-suite-house-hacking-canada/">secondary-suite guide</a>, not this page.</p>
    <div class="table-wrapper">
        <table>
            <caption>How Guide T4036 sorts a payment from someone in the home</caption>
            <thead>
                <tr><th>What the person pays</th><th>What the guide says you do</th><th>What you do not do</th></tr>
            </thead>
            <tbody>
                <tr><td>A small amount for upkeep or groceries, from a child or anyone else living with you</td><td>Treat it as cost-sharing. Leave it off the return.</td><td>Do not claim rental expenses or a rental loss against it.</td></tr>
                <tr><td>Rent to someone you know, below what you would charge a stranger, and the result is a loss</td><td>The guide refuses the rental loss.</td><td>Do not use the shortfall to reduce salary or other income.</td></tr>
                <tr><td>The same rate you would charge other tenants, to a relative, and you expect a profit</td><td>Report the rent. A loss can be claimed on that test.</td><td>Do not skip the return because the tenant is family.</td></tr>
                <tr><td>Rent for space, with only heat, light, parking, or laundry</td><td>Rental income on Form T776.</td><td>Do not move it to a business statement only because the money arrived by e-transfer.</td></tr>
                <tr><td>Cleaning, security, or meals on top of the room</td><td>The guide says you may be carrying on a business, and a business uses Guide T4002.</td><td>Do not assume every extra chore flips the file. The guide says the chance rises as the services increase.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The guide does not print a dollar cutoff for "a small amount." A number you invent for that phrase is not in the guide. The test it does print is whether you expect a profit and whether the rent matches what you would charge someone you do not know.</p>

    <h2 id="form">Where do you report a room rental on the return?</h2>
    <p>On <a href="${T776}">Form T776, Statement of Real Estate Rentals</a>, for a rental operation that is reporting rental income or a loss. <a href="${T4036}">Guide T4036</a> says a sole proprietor fills in the parts and lines that apply. You fill in the form when you have a rental operation and you are reporting rental income or a loss. The guide says all rental properties have a December 31 year-end. In the first year, the "from" date is the day the rental operation began. After that, it is January 1 of the current year, and the "to" field is the current tax year. A room you started renting in September does not get a year-end in September.</p>
    <p>Gross rent goes in the income part. The guide's total of gross rental income is line 8299. Expenses go in Part 4. You enter the full amount of each expense under total expenses, and the part that was for personal use under personal portion of total expenses. The personal-portion total goes on line 9949. A co-owner or partner enters the personal portion for all co-owners or partners on that same line. If you own the house with a spouse or common-law partner, the guide usually treats you as co-owners. A partnership is a different relationship: people carrying on a business, with or without a written agreement, to make a profit. A couple who simply both own the house they live in, and rent one room, is the co-owner case the guide describes, unless a partnership actually exists.</p>
    <p>The guide says you cannot claim the expenses of renting part of the property if you have no reasonable expectation of making a profit. That sentence sits in the personal-portion section, immediately before the guide's own worked split. It is the same idea as the cost-sharing section, applied to the columns of the form. A room that is rented at a market rate, with a reasonable expectation of profit, is the form. A contribution that was never meant to cover more than groceries is not a set of columns.</p>
    <p>Net rental income is income from property. It is stacked with your other income on the T1 for the 2025 tax year. This page does not reprint federal or provincial brackets. The current-expense list for a whole rental building, including which interest is deductible and which fees are spread over five years, is the <a href="/blog/rental-property-tax-deductions-canada/">rental property deductions guide</a>. Use that page for a building you do not live in. Use this page for the personal portion the building page only mentions.</p>

    <h2 id="split">How do you split expenses when only one room is rented?</h2>
    <p>Divide the bills that cover the whole house between the part you live in and the part you rent, using square metres or the number of rooms, and deduct costs that relate only to the rented room in full. That is the method in <a href="${T4036}">Guide T4036</a> under personal portion of total expenses. The guide's own illustration is not a one-room house. It says that if you rent four rooms of a ten-room house, you can deduct the expenses that relate only to the rented rooms, such as repairs and maintenance of those rooms, plus four out of ten of the expenses that relate to the whole building, such as taxes and insurance. The guide then gives a second illustration, Patrick, who rents three rooms of a twelve-room house. The guide treats that as 25% of the residence, so he deducts 25% of property taxes, electricity, and insurance. He deducts the full advertising cost, because the advertising relates only to the rented area. On Form T776 he enters each full expense in the total column and 75% of the property taxes, electricity, and insurance in the personal-portion column. He enters nothing in that column for advertising.</p>
    <p>A lodger or roommate is a further split, still in the same section. You can claim all of the expenses for the part you are renting. You can also claim a portion of the expenses for rooms you are not renting that both of you use. The guide says you can use availability for use, or the number of persons sharing the room, and you can estimate the percentage of time the lodger spends in those rooms, for example the kitchen and the living room. The guide does not print a required percentage for a kitchen. An estimate you cannot explain is not the method. A sketch of the floor, with the rented room marked, is the record that makes square metres or a room count checkable.</p>
    <p class="did-you-know" data-info-gain>Illustration, not an assessment and not the guide's Patrick example: one bedroom in an eight-room house for the 2025 tax year. Shared property tax, insurance, and utilities total $6,800. One room of eight is $850 of those shared costs. A $180 lock repair and $90 of advertising relate only to the room, so deductible expenses in the illustration are $1,120 against $6,000 of rent, leaving $4,880 of net rental income. The other $5,950 of shared costs stays personal.</p>
    <div class="example-box">
        <strong>Illustration: one room of an eight-room house, 2025 tax year</strong>
        <p>These dollars are an illustration so the proportion can be checked. They are not a market rent, not Guide T4036's Patrick example, and not a figure the CRA assessed. The house is counted as eight rooms. One room is rented for the whole year. No capital cost allowance is claimed. No part of the mortgage principal is treated as an expense. The owner's own time is not given a dollar value.</p>
        <div class="example-calculation">
            <div class="line"><span>Illustration rent received</span><span>$6,000</span></div>
            <div class="line"><span>Illustration property tax</span><span>$3,200</span></div>
            <div class="line"><span>Illustration home insurance</span><span>$1,200</span></div>
            <div class="line"><span>Illustration utilities</span><span>$2,400</span></div>
            <div class="line"><span>Illustration shared bills</span><span>$6,800</span></div>
            <div class="line"><span>One room of eight, shared bills</span><span>$850</span></div>
            <div class="line"><span>Illustration lock repair, rented room only</span><span>$180</span></div>
            <div class="line"><span>Illustration advertising, rented room only</span><span>$90</span></div>
            <div class="line total"><span>Illustration expenses that relate to the room</span><span>$1,120</span></div>
            <div class="line total"><span>Illustration net rental income</span><span>$4,880</span></div>
        </div>
        <p>The personal portion of the shared bills in this illustration is $5,950. That is the shared total minus the one-room share. It is the amount the guide's personal-portion column is for. It is not deducted. The lock repair and the advertising have no personal portion in the illustration because they relate only to the rented room, which is the same idea as Patrick's advertising in the guide.</p>
    </div>
    <p>Two limits sit on top of the arithmetic. <a href="${T4036}">Guide T4036</a> says you cannot deduct the value of your own labour on repairs, and you cannot deduct the value of your own services under salaries. Painting the room yourself is not a line. Paint you bought can be, if it is a repair rather than a lasting improvement. The guide says you cannot deduct repair costs that are capital in nature. Those are claimed, if at all, as capital cost allowance. The guide also says you cannot claim the expenses at all if you have no reasonable expectation of making a profit. An illustration that shows a profit does not prove your room has one.</p>
    <p>Interest on money borrowed to buy or improve the rented part can be a current expense on a rental, and the personal use of borrowed money is not. That distinction, and the list of lines for insurance, property tax, and utilities, is the <a href="/blog/rental-property-tax-deductions-canada/">deductions guide</a>. This page's job is the fraction. If the mortgage is on the whole house, only the rented share of the interest that was incurred to earn the rent belongs on the form. Principal repaid is not an expense on either page.</p>

    <h2 id="cca">Why can capital cost allowance on your home hurt the principal residence exemption?</h2>
    <p>Because claiming it usually drops the house out of the CRA practice that lets the entire property remain a principal residence while a small part produces income. <a href="${FOLIO}">Income Tax Folio S1-F3-C2</a> says it is the CRA's practice not to apply the deemed-disposition rule, and to treat the entire property as still a principal residence, only when all of the following are met: the income-producing use is ancillary to the main use of the property as a residence, there is no structural change to the property, and no capital cost allowance is claimed on the property. The folio's examples of that practice include renting one or more rooms in the home. In those cases the folio says you report the income and may claim the expenses, other than capital cost allowance, that pertain to the income-producing portion.</p>
    <p><a href="${T4036}">Guide T4036</a> states the same three conditions in the chapter on changing part of a principal residence to a rental or the reverse. Even if you do not elect, the guide says the CRA usually considers you to have changed the use of that part unless the rental or business use is relatively small in relation to the use as your principal residence, you do not make structural changes to make the property more suitable for rental or business, and you do not deduct any capital cost allowance on the part you are using for rental or business. Miss one condition and the guide says there is generally a deemed disposition of the portion that changed, and a deemed reacquisition of that portion, at its proportionate share of fair market value. Patrick's example in the expense chapter says he can claim capital cost allowance on the rented area if it does not create or increase a rental loss and he is not designating the building as his principal residence. The two sentences are the same choice, written from opposite ends.</p>
    <p>The allowance itself is optional. <a href="${CCA}">Income Tax Folio S3-F4-C1</a> says a taxpayer may deduct any amount of capital cost allowance up to the maximum available for the year. If you deduct less than the maximum, the unused amount is not carried forward as a separate balance. It remains part of the undepreciated capital cost available in later years. <a href="${T4036}">Guide T4036</a> says the same thing in rental language: you do not have to claim the maximum in any given year, and you can claim any amount from zero up to the maximum allowed for the year. The guide also says you cannot use capital cost allowance to create or increase a rental loss, and that you calculate the overall net income or loss from all your rental properties before you claim it. A room that already shows a loss from current expenses cannot be pushed further down by the allowance. A room that shows a profit can be, up to that profit, and that is the claim that conflicts with the principal-residence practice.</p>
    <p>The guide's class heading for most buildings acquired after 1987 is Class 1 (4%), unless the building belongs in another class. Land is not depreciable. The rate, the first-year limits, the separate-class rule for a building, and what happens to the allowance on a sale are the <a href="/blog/rental-property-tax-deductions-canada/">deductions guide</a>. This page does not rebuild those charts. The point for a room in the house you live in is narrower. A Class 1 claim on the rented fraction may shelter some of this year's rent. It is also the condition the folio and the guide treat as the end of the practice that keeps the whole house a principal residence. The designation rules, the one-plus formula, and Form T2091 are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. The choice between living in a property and holding it only as a rental is the <a href="/blog/primary-residence-vs-rental-property-canada/">principal residence versus rental guide</a>.</p>
    <div class="warning-box">
        <strong>The allowance is a choice with a sale attached.</strong>
        <p>Claiming nothing keeps the third condition of the administrative practice intact, if the use is still ancillary and you have not altered the house to suit a rental. Claiming the allowance on the rented part is allowed by the capital-cost rules, and it is the claim the principal-residence practice does not survive. Neither guide tells you which choice produces the lower tax over the years you will own the house. That comparison needs the rent, the fraction, and a later sale price, which this page does not have.</p>
    </div>

    <h2 id="change">What is a partial change in use when you rent a room?</h2>
    <p>It is the point at which part of a principal residence starts to be used to earn income, and the tax result depends on whether the three conditions above all hold. <a href="${FOLIO}">Income Tax Folio S1-F3-C2</a> says the deemed-disposition rule applies where the partial change is substantial and of a more permanent nature, which it describes as a structural change. The folio's examples are converting the front half of a house into a store, converting a portion of a house into a self-contained domestic establishment for rental income such as a duplex or a triplex, and altering a house to accommodate separate business premises. In those cases you report the income and may claim a reasonable portion of the expenses, and capital cost allowance on the altered portion. Renting a room, with no structural change and no capital cost allowance, is the folio's example of the other path, the one that does not apply the deemed disposition.</p>
    <p><a href="${T4036}">Guide T4036</a> adds a date to the election that can turn the deemed disposition off. Before March 19, 2019, you could not elect to avoid the deemed disposition that occurs on a partial change in use. Starting on March 19, 2019, you can elect under subsection 45(2) or subsection 45(3), depending on the situation, that the deemed disposition on a partial change in use not apply. The guide's description of a complete change in use, including the limit on designating the property for up to four years while an election is in effect, and the condition that you cannot claim capital cost allowance if you make the election, is a different fact pattern from a spare room. The elections, the four-year window, and the form are the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption guide</a>. This page's warning is the one the room triggers first: a new wall, a new kitchen, or a capital-cost claim is how a spare room becomes the structural case.</p>
    <p>If the conditions are not all met, the guide says the proceeds and the new cost are the proportionate share of fair market value at that time. In the year of the partial change you can designate the portion that changed, using page 2 of Schedule 3 and page 2 of Form T2091(IND). When you later sell, the guide says to split the selling price and the adjusted cost base between the part used as a principal residence and the part used to earn income, by square metres or by the number of rooms, as long as the split is reasonable, and to report the gain on the income-producing part. A loss on a home that is personal-use property is not the mirror image. The principal residence page on this site is where that nil-loss rule is set out. A weekend rental of the same room is not this long-term split. <a href="${T4036}">Guide T4036</a> defines a short-term rental as a residential property rented or offered for rent for less than 90 consecutive days. That file, including the denial of expenses when the listing does not meet local rules, is the <a href="/blog/short-term-rental-income-tax-canada/">short-term rental guide</a>.</p>

    <h2 id="gst">Does GST/HST apply when you rent a room for a month or longer?</h2>
    <p>Not when the CRA's travel and convention page treats the stay as exempt residential accommodation. The <a href="${GST}">GST/HST information for the travel and convention industry</a> says you do not have to charge the GST/HST if you rent a residential complex, or a residential unit in a residential complex, for occupancy as a place of residence or lodging by the same individual for a continuous period of one month or more. It also says that when a monthly room rental is exempt, billing daily, weekly, or monthly does not change the exempt status, as long as the arrangement gives that individual continuous use or possession of the same room for at least one month. A room in the house you live in, let to the same person for a continuous month or more, is the fact pattern that sentence describes, if the house is a residential complex. A hotel is often not. The same page says a long-term stay in a hotel is generally taxable because, in most cases, a hotel is not a residential complex.</p>
    <p>The page states a second exemption that does not depend on the length of the stay. You do not have to charge the GST/HST if you rent a residential unit for $20 or less per day of occupancy, whatever the rental period. A residential unit, on that page, includes a house, an apartment, and a suite or room in a hotel that an individual occupies as a place of residence or lodging. A room priced above that daily amount, and occupied for less than a continuous month, is not this exemption. That booking is short-term accommodation on the same page: a residential unit or residential complex in Canada, occupied continuously for less than one month, for which the GST/HST is payable. Whether a host has to register and charge tax on those taxable stays is the small-supplier test, which this page does not recalculate. The registration rules are the <a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration guide</a>.</p>
    <p>Exempt and taxable are not the same as zero-rated. The travel page says that if your supply is exempt you do not charge the tax, and you are generally not entitled to input tax credits on what you bought to provide it. It also says that, generally, you cannot register if your business provides only exempt supplies. A homeowner whose only supply is an exempt month-to-month room does not, on that description, have a GST/HST account to open. This page does not restate Quebec's provincial sales tax. Provincial rules about notice to a tenant, or whether a room in an owner-occupied house is covered by a residential tenancy statute, are not in Guide T4036. They are not stated here.</p>

    <h2 id="file">What do you keep, and when do you get help?</h2>
    <p>Keep enough that a later reader can see three things: that the money was rent rather than cost-sharing, that the fraction matches the floor, and that you did not claim capital cost allowance if you are relying on the administrative practice. The guide expects records that support the income and the expenses. It does not publish a special form for a single room.</p>
    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Write down which test the payment meets</div>
            <p>Cost-sharing, a below-market arrangement that cannot produce a loss, or rent at the rate you would charge a stranger with an expectation of profit. The guide's sentences are the test. A label on the e-transfer is not.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">Fix the fraction before you fill in Part 4</div>
            <p>Square metres or a room count for the whole-house bills. Full cost for anything that serves only the rented room. A time or head-count estimate, written down, for a kitchen or living room you both use.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Decide the capital-cost question before you claim it</div>
            <p>Zero is allowed. Any claim on the house is the condition the folio and the guide treat as a change in the principal-residence result. Do not claim it and also describe the whole house as untouched.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div class="step-title">File Form T776 with the T1 for that tax year</div>
            <p>The guide's year-end for a rental is December 31. Report the gross rent and the personal portion. A month-to-month room that the travel page treats as exempt does not, by itself, create a GST/HST return.</p>
        </div>
    </div>
    <ul class="checklist">
        <li>The lease or the written rent, and the amount you would have charged someone you do not know, if the tenant is a relative.</li>
        <li>A floor sketch with the rented room and the rooms you both use.</li>
        <li>Bills for property tax, insurance, and utilities, and invoices that belong only to the rented room.</li>
        <li>A note of whether any structural work was done to make the room rentable.</li>
        <li>A note of whether capital cost allowance was claimed on the house, including in an earlier year.</li>
        <li>The GST/HST question answered from the length of the stay, not from the app that moved the money.</li>
    </ul>
    <p>Get a tax professional for your own file when the room was altered into a self-contained unit, when capital cost allowance was claimed in a prior year and you now want the exemption, when you and another owner disagree about who reports the rent, or when the stay is short enough that local licensing and the non-compliant-expense rule might apply. That is a reason to take the file to someone who can sign it. It is not a review of this page.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you report a roommate's share of groceries?</h3>
    <p>No, when Guide T4036 treats it as cost-sharing. A small amount from a child, or from anyone else living with you, for upkeep or groceries is not reported, and rental expenses are not claimed against it. Rent charged to earn a profit is reported.</p>
    <h3>Can you deduct the whole mortgage if you rent one room?</h3>
    <p>No. Only the rented share of interest that was incurred to earn the rent belongs on Form T776. Principal repaid is not an expense. The guide splits whole-house costs by square metres or by the number of rooms. The personal share stays off the form.</p>
    <h3>Does renting one room cancel the principal residence exemption?</h3>
    <p>Not by itself, under the CRA practice in Income Tax Folio S1-F3-C2 and Guide T4036, if the rental use is ancillary, you make no structural change, and you claim no capital cost allowance. Miss one of those and the guide describes a deemed disposition of the portion that changed, at its share of fair market value.</p>
    <h3>Should you claim capital cost allowance on the rented room?</h3>
    <p>Only if you have decided to give up the administrative practice that keeps the whole house a principal residence. The allowance is optional, from zero up to the maximum, and it cannot create or increase a rental loss. The guide's class heading for most buildings acquired after 1987 is Class 1 (4%).</p>
    <h3>Is a room rental business income?</h3>
    <p>Not when you rent space and provide only the basic services the guide lists: heat, light, parking, and laundry. Cleaning, security, and meals can move the operation toward a business, which the guide says is reported with Guide T4002 rather than on Form T776.</p>
    <h3>Do you charge GST/HST on a month-to-month room?</h3>
    <p>No, when the CRA's travel page treats the supply as exempt: the same individual has the room as a place of residence for a continuous period of one month or more, in a residential complex. A charge of $20 or less per day is also exempt on that page, whatever the length of the stay. A shorter booking is a different rule.</p>
    <h3>Can you claim a loss if you rent the room to your child?</h3>
    <p>You can, on the guide's test, if you charge the same rate you would charge other tenants and you expect a profit. You cannot claim a loss if you charged less than you would charge a stranger and the result is a loss. A small grocery contribution is cost-sharing, not a loss.</p>
    <h3>What if you only rented the room for part of the year?</h3>
    <p>The guide says you claim the part of the expenses that relates to the area rented in the current tax year. A rental operation still has a December 31 year-end. The first year starts on the day the operation began, not on a later month-end you choose.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4036}">Canada Revenue Agency: Guide T4036, Rental Income, including cost-sharing, the personal-portion split, Form T776, Class 1 (4%), and partial changes in use</a>, reviewed December 13, 2026</li>
        <li><a href="${T776}">Canada Revenue Agency: Form T776, Statement of Real Estate Rentals</a>, reviewed December 13, 2026</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S1-F3-C2, Principal Residence</a>, reviewed December 13, 2026</li>
        <li><a href="${CCA}">Canada Revenue Agency: Income Tax Folio S3-F4-C1, General Discussion of Capital Cost Allowance</a>, reviewed December 13, 2026</li>
        <li><a href="${GST}">Canada Revenue Agency: GST/HST information for the travel and convention industry, accommodation</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions</a> — current expenses, interest, and capital cost allowance on a property you do not live in.</li>
        <li><a href="/blog/secondary-suite-house-hacking-canada/">Secondary suites</a> — a self-contained unit, including when a structural change ends the ancillary-use practice.</li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a> — the designation, the one-plus formula, and the change-in-use elections.</li>
        <li><a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a> — living in the property or holding it only to rent.</li>
        <li><a href="/blog/selling-rental-property-tax-canada/">Selling a rental property</a> — the gain and the recapture when a rented property is sold.</li>
        <li><a href="/blog/short-term-rental-income-tax-canada/">Short-term rental income tax</a> — stays under 90 consecutive days, and the non-compliant expense denial.</li>
        <li><a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration</a> — the small-supplier tests, once a stay is taxable rather than exempt.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The room is a fraction of the house and a line on the return.</strong></p>
        <p>The 2026 tax guide is the filing companion for the T1 this room lands on. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rental-property-tax-deductions-canada/">Rental property tax deductions: expenses, CCA, and recapture</a> &middot; <a href="/blog/secondary-suite-house-hacking-canada/">Secondary suites: rent, tax, and financing rules</a> &middot; <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: how it works and how to report a sale</a> &middot; <a href="/blog/primary-residence-vs-rental-property-canada/">Principal residence versus a rental</a> &middot; <a href="/blog/short-term-rental-income-tax-canada/">Short-term rental income tax: the non-compliant expense denial</a> &middot; <a href="/blog/rental-property-insurance-canada/">Landlord insurance: what a home policy does not cover on a rental</a></p>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const rentingARoomTaxCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'landlords-rental',
  slug: 'renting-a-room-tax-canada',
  title: 'Renting Out a Room in Canada: How the Income Is Taxed',
  excerpt:
    'How renting a room in your Canadian home is taxed: cost-sharing versus rental income on Form T776, the room-by-room expense split, and why capital cost allowance can affect the principal residence exemption.',
  content,
});
