import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/insurance/home-tenant/';
const IBC = 'https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage';
const ROOM = 'https://www.ibc.ca/news-insights/in-focus/renting-out-a-room-what-you-need-to-know-about-insurance';
const SUITE = 'https://www.ibc.ca/news-insights/in-focus/making-room-for-mom-here-s-how-an-in-law-suite-could-affect-your-home-insurance';
const MARCH = 'https://www.ibc.ca/news-insights/in-focus/what-is-covered-when-i-go-on-a-march-break-vacation';
const STR = 'https://www.ibc.ca/news-insights/in-focus/own-a-short-term-rental-in-atlantic-canada-protect-your-investment-with-these-insurance-tips';
const GLOSS = 'https://www.ibc.ca/insurance-basics/glossary';
const FSRA = 'https://www.fsrao.ca/consumers/property-and-other-insurance/helping-you-navigate-property-insurance';
const T4036 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html';

const disclaimer = `General education, not insurance, tax, or legal advice, and not a reading of your policy. Occupancy, lost rent, tenant insurance, secondary suites, and short-term rentals are Insurance Bureau of Canada pages read December 14, 2026. Ontario's regulator page tells you what to ask an agent. It does not print a landlord wording. Premium deductibility is Guide T4036 for the 2025 tax year, the edition on the CRA rental-income page read the same day. A 2026 edition of that guide was not the page retrieved. The $1,500 premium, the $600 rental share, and the $900 personal portion are a labelled illustration of the guide's 4-out-of-10 room method. They are not a quote. Catherine's $2,100 and $700 figures are the guide's own prepaid-insurance example, not yours. Have a licensed broker change the form before a tenant moves in, and confirm the T776 with the person who files the return.`;

const content = `<div class="container">

    <div class="hook">
        The policy on the house you live in is priced for your household. <span class="highlight">A tenant changes the occupancy, and the form often does not follow.</span> The map of dwelling, water, and liability gaps is the <a href="${HUB}">home and tenant insurance hub</a>. This page is only the rental.
    </div>

    <p>A <a href="${ROOM}">homeowner policy</a> covers your household, not a tenant's belongings or liability, and not telling the insurer about the tenant may void it. A house you do not live in needs its own policy. Landlord cover can replace lost rent and pay defence costs. The <a href="${T4036}">2025 rental guide</a> deducts the current-year premium, and only the rented share if you still live there.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The Bureau lists owner-occupied homes and homes rented to others as different policy types. Telling the insurer after a fire is the example it uses for a voided contract.</li>
            <li>A tenant's policy is for the tenant's possessions, the tenant's liability, and the tenant's extra living costs. It does not rebuild your building. Your policy does not replace their furniture.</li>
            <li>Lost rental income is a coverage the Bureau describes for landlords, and the glossary defines rent insurance as protection against that loss. It is not the tenant's additional-living-expense cover.</li>
            <li>A weekend booking is treated as a commercial risk on a standard home or cottage form. Short-term rental coverage may be available. A platform guarantee is not discussed on these pages as a substitute policy.</li>
            <li>Guide T4036, 2025 edition, puts insurance on line 8690. Deduct the current year only. If you rent part of the home you live in, split a whole-building premium. The guide's own ratio is 4 rooms out of 10, which is 40 percent.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#home">Why the home form fails</a></li>
            <li><a href="#landlord">What landlord cover is for</a></li>
            <li><a href="#tenant">The tenant's own policy</a></li>
            <li><a href="#suite">Suites, rooms, and family</a></li>
            <li><a href="#short">Short-term bookings</a></li>
            <li><a href="#tax">Deducting the premium</a></li>
            <li><a href="#table">Which policy responds</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="home">Why doesn't a homeowner policy cover a rental?</h2>
    <p>Because the form is built for the people in your household, and a tenant is not one of them. The <a href="${IBC}">Insurance Bureau's types of home coverage</a> page says homeowners insurance covers the property, contents, and personal liability of the policyholder, their spouse or partner, and their children. The page says the children's age is limited, and it does not print that age. It also covers relatives of you or your spouse who live in the household, and dependants under the age of 21 who are students, either living in the household or temporarily away from the principal residence. The <a href="${ROOM}">Bureau's note on renting a room</a> says the same boundary in the other direction: the home policy covers property, contents, and personal liability for you, your spouse, and your dependants. It does not include your tenant's contents or personal liability.</p>
    <p>The types page also sorts the contracts before it sorts the perils. It lists home policies for an owner-occupied house, a house rented to others, and a recreational or seasonal place, and it lists the same three occupancy choices for a condo or strata. Tenant insurance is its own type. Occupancy is not a detail you add later. It is which contract you bought. <a href="${FSRA}">Ontario's regulator</a> does not publish that list. Its property-insurance page tells you to ask what the policy covers, what it excludes, and when an exclusion would apply. The coverage facts below are the Bureau's, not a wording FSRA printed.</p>
    <p>Failing to disclose the occupancy can void the policy. The room note uses a basement fire as the example. If a tenant accidentally starts the fire and the insurer did not know you had a tenant, the policy could be voided, and you would have no cover when you need it. That is not a partial denial of the tenant's lamp. It is the contract itself being unavailable. The note's instruction is to tell the insurance representative before the living arrangement changes, and to keep a written record of that notice. A conversation after the fire is the fact pattern the note says can leave you uninsured.</p>
    <p>The wider map of rebuild limits, sewer backup, and special limits on jewellery is <a href="/blog/home-tenant-insurance-coverage-gaps-canada/">home and tenant coverage gaps</a>. This page does not repeat it. Water that comes across the ground is a different endorsement from a burst pipe, and it is <a href="/blog/overland-flood-insurance-canada/">overland flood</a>. A condo unit you rent out still sits under the corporation's building policy. What that policy leaves to the unit owner is <a href="/blog/condo-insurance-canada/">condo insurance</a>. Renting the unit does not move the corporation's deductible onto the tenant's form.</p>

    <h2 id="landlord">What does a landlord policy cover that a home policy does not?</h2>
    <p>The Bureau does not print a specimen wording called "landlord." It describes the job. If you own a rental property you do not live in, the <a href="${ROOM}">room note</a> says you need a separate insurance policy, and it tells you to ask the representative what that cover should be. Appropriate landlord cover, in that note, replaces lost rental income if tenants must leave because of an insured loss, and it covers defence costs if a tenant or their guest is injured or their property is damaged and you are sued. Those two promises are the ones a household form is not described as making for a rental you operate.</p>
    <p>The <a href="${GLOSS}">Bureau's glossary</a> defines rent insurance as a form of loss-of-use insurance that protects against loss of rental income. It says the cover is particularly valuable where a landlord depends on rent from the premises to pay the mortgages. In a fire, the rents may stop and the mortgage payment may not. That is the glossary's example, not a promise that every rented-dwelling form includes the rent cover, and not a promise about a particular lender. Ask whether lost rent is inside the form or an option, and for how long. The pages read for this article do not print a number of months.</p>
    <p>The building itself is still the point of a property policy. The types page says that if you own your home, the policy covers the building, the contents, and outbuildings, with limitations, and that the amount should match what it would cost to replace the building, which can differ from the market price and from the municipal assessment. A house rented to others is listed as its own type, so the replacement-cost conversation has to happen on that type, not on the owner-occupied form you kept out of habit. No premium for either type is printed.</p>
    <p>Personal liability on a home form is the household's liability: someone injured on the property, or injury or damage you cause anywhere, up to the limit, generally with no deductible. It does not apply to injuries to you or members of your own household. The room note's defence-cost sentence is the landlord version of a lawsuit by a tenant or a guest. Do not assume the household liability limit answers a claim the form excluded the day the tenant moved in. A voided policy does not pay defence costs.</p>

    <h2 id="tenant">What does the tenant's insurance cover, and what does it leave with you?</h2>
    <p>The tenant's contract covers the tenant. The <a href="${IBC}">types page</a> says tenant insurance covers possessions in the apartment and away from it. Tenants may be liable for damage they cause to the building, or for unintentional harm to people who live in or visit the unit. Personal liability pays, up to the limit chosen, an amount they are found to owe and the cost of defending them. Additional living expenses pay, in some circumstances and subject to limits the page does not print as dollars, the extra cost when they cannot live in the unit after a covered loss. They can insure contents on an all-risks basis, with stated exclusions, or on named perils only.</p>
    <p>None of that rebuilds your building, pays your mortgage while the unit is empty, or defends you if you are the one being sued. The <a href="${ROOM}">room note</a> tells a landlord to put in the rental agreement that the tenant must carry insurance for possessions and liability, so the tenant understands you are not insuring their possessions or their actions, and to require proof each year. The Bureau says that screening and that clause may narrow the list of applicants. It does not say a lease clause repairs your own voided policy. Their cover and yours answer different cheques after the same fire.</p>
    <p>A condo tenant and a condo landlord split a third way. The corporation's policy is not the tenant's contents policy and not your landlord contents policy. Improvements, loss assessment, and the corporation's deductible are the unit-owner questions in the condo guide. If you rent the unit out, you still have the occupancy problem on top of that split. The types page lists a condo rented to others as its own type, separate from an owner-occupied condo.</p>

    <h2 id="suite">How do a secondary suite, a room rental, and a family suite differ?</h2>
    <p>Who sleeps there is the distinction the Bureau draws, and it is not the same distinction as a house you have moved out of. The <a href="${SUITE}">in-law suite note</a> says most home policies make provisions for boarders, roomers, and tenants, meaning non-family members, who live in secondary suites. The home policy excludes the renter's personal property. It insures the unit itself, and it insures lost rent if the home becomes unliveable after an insured loss, if you have coverage for additional living expenses. You have to tell the insurer the suite exists. The note says that, once you have, the insurer may even cover the suite if it is used for a short-term rental. "May" is the note's word.</p>
    <p>A family member is inside the household wording, not the tenant wording. The same note says the home policy covers the personal property and liability of direct family members, and it gives a mother-in-law as the example, and of any person under 21 in your care, such as a foster child. The room note's "does not include your tenant" sentence and this family sentence are how the Bureau separates a paying boarder from a parent in the suite. A parent who pays a token of room and board is a question for the insurer, because the notes do not print a dollar test for when a relative becomes a tenant. Say what is actually happening. Do not pick the label that keeps the cheaper form.</p>
    <p>The lease, when the occupant is not family, should require legal liability coverage for a specified amount for the whole occupancy. The suite note says "a specified amount" and does not print one. Do not copy a limit from another article. The building rules, the mortgage, and the tax file for a suite are <a href="/blog/secondary-suite-house-hacking-canada/">secondary suites</a>. Renting a room inside a home you still occupy, and how that rent is taxed, is <a href="/blog/renting-a-room-tax-canada/">renting a room</a>. Those pages do not choose the insurance form. This one does not calculate principal-residence years.</p>

    <h2 id="short">What insurance gap does a short-term rental open?</h2>
    <p>Standard home and cottage policies often restrict or exclude cover once the property is rented, and the Bureau's answer, for a holiday rental of the home or cottage, is no. The <a href="${MARCH}">March break note</a> says that once you generate income from the property, it is a commercial risk, not a personal one. You may be able to buy short-term rental coverage if you rent the place while you are away. The <a href="${IBC}">types page</a> says the same thing without the holiday: rented property faces different risks, landlords and tenants have different responsibilities from a household, and if you plan to rent a primary or secondary property for a long or a short term you contact the insurer first. Failing to do so can void the coverage.</p>
    <p>The <a href="${STR}">Atlantic short-term rental note</a> uses a fire as the non-disclosure example as well. If you do not disclose the change in occupancy and there is an accident such as a fire, the policy could be voided, including for the building and its contents. The note also says an owner might be responsible for stolen items, damage to shared areas, or harm to a pet. It tells you to tell the representative before the listing goes up. It does not describe a booking platform's host guarantee as your policy. This page will not invent the terms of a guarantee the Bureau's notes do not print.</p>
    <p>An empty house is a related notice, even when nobody is paying rent. The March break note says most homeowner, tenant, and condo policies continue while you are on vacation, with a key exception if the home will be unoccupied for more than 30 days. In that case you have to tell the representative. The same note says that if you are away for over 30 days and you have not said so, you may not have coverage. Between tenants, a vacant rental can hit that notice even if you never listed it for a weekend. The types page adds a heating-season rule in the excluded-perils section: if you are away for more than four days in the normal heating season, you must drain the plumbing or have the home checked regularly or daily, or freezing damage is likely excluded. That is a maintenance condition, not a rental endorsement. The tax denial for a short-term rental that is not registered or not allowed is a different statute. How non-compliant days deny expenses, including insurance, is <a href="/blog/short-term-rental-income-tax-canada/">short-term rental income tax</a>. The guide's chart is cited below. This page does not rebuild it.</p>

    <h2 id="tax">Can you deduct landlord insurance premiums on a rental property?</h2>
    <p>Yes, for the year the premium relates to, on a rental you report. The <a href="${T4036}">2025 rental-income guide</a> is the edition on the CRA page read for this article. Line 8690, insurance, says you can deduct the premiums you pay on your rental property for the current year. If the policy covers more than one year, deduct only the premiums that relate to the current year, and deduct the rest in the years they relate to. The guide applies to rental income from real estate, including a residential property that is a short-term rental. It is a 2025 guide. It does not print a 2026 premium limit, because the rule is not a capped credit.</p>
    <p>The guide's prepaid example is Catherine's, and the dollars are the guide's. She paid $2,100 for insurance on her rental property, for the current tax year and the two following years. Under the accrual method she can deduct only the part that applies to the current year. The guide says she can deduct $700 in the current tax year and $700 in each of the following two years. Under the cash method, a prepaid expense that relates to a tax year two or more years after the year you paid it is not deducted yet, other than inventory, which this premium is not. You can deduct, in the later year, the part that relates to benefits you receive then, if you have not deducted it already. In most cases the guide calculates rental income on the accrual method. You can use the cash method if you have almost no amounts receivable and no expenses outstanding at year-end, and only if the net rental income or loss would be almost the same either way. Pick the method before you spread the premium. Do not use Catherine's $2,100 as your quote.</p>
    <p>If you rent part of the building you live in, you divide whole-property expenses between the personal part and the rented part. The guide says you can split by square metres or by the number of rooms. Its stated example: if you rent 4 rooms of your 10-room house, you can deduct 100 percent of expenses that relate only to the rented rooms, such as repairs in those rooms, plus 40 percent, which it calls 4 out of 10 rooms, of expenses that relate to the whole building, such as taxes and insurance. You cannot claim the expenses if you have no reasonable expectation of profit. On Form T776 you enter the full expense, then the personal portion. The personal-portion total goes to line 9949.</p>
    <div class="example-box">
        <p>Labelled illustration, not a quote and not Catherine's file. The whole-building premium for the current year is an illustration $1,500, and 4 of the 10 rooms are rented. The guide's room method deducts 40 percent of a whole-building expense such as insurance. Forty percent of $1,500 is $600, which is the rental deduction in this illustration. The rest of the premium is $900, which is the personal portion you do not deduct. If a repair invoice relates only to the rented rooms, the guide's other branch deducts 100 percent of that invoice. This illustration does not apply that branch to the $1,500, because the $1,500 was stated as a whole-building premium.</p>
    </div>
    <p>A short-term rental that is non-compliant can deny part of the expenses, and insurance is an expense. The guide tells you to put the short-term portion of each expense in its own column, total it on line 9365, and compute the non-compliant amount on Chart A, which lands on line 9366. The arithmetic is days that were non-compliant divided by days the property was a short-term rental, applied to that property's share of the expenses. The worked chart, with its own dollar figures, is in the guide and in the short-term rental tax article. It is not repeated here. A denied premium is still a premium you paid the insurer. The tax file and the insurance form fail separately. You can be fully insured and partly non-deductible, or deductible on paper and voided after a fire because the insurer was never told.</p>

    <h2 id="table">Which policy responds: the home form, a landlord form, or the tenant's?</h2>
    <p class="did-you-know" data-info-gain>The gap table matches eight events to the home form, a landlord or rented-dwelling arrangement, and the tenant's policy, using only the Bureau's descriptions. Where a page does not assign the event, the cell says so. The $1,500 illustration above is not in the table.</p>
    <div class="table-wrapper">
        <table>
            <caption>Event by event, from Insurance Bureau of Canada pages read for this article</caption>
            <thead>
                <tr>
                    <th>Event</th>
                    <th>Homeowner form, as the Bureau describes it</th>
                    <th>Landlord or rented-dwelling arrangement</th>
                    <th>Tenant's policy</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>A tenant you never disclosed starts a fire</td>
                    <td>The room note says the policy can be voided if the insurer did not know about the tenant.</td>
                    <td>The note's point is that you needed the right form before the fire. It does not say a landlord form appears after a voided claim.</td>
                    <td>Covers the tenant's own possessions and liability if they bought it. It does not restore your voided building cover.</td>
                </tr>
                <tr>
                    <td>You have moved out and the house is a full-time rental</td>
                    <td>The room note says a property you do not live in needs a separate policy. The types page lists "rented to others" as its own home type.</td>
                    <td>That separate policy is the one you ask the representative to build. Lost rent and defence costs are the two jobs the note names.</td>
                    <td>Still only the tenant's possessions, liability, and additional living expenses. Not your building.</td>
                </tr>
                <tr>
                    <td>The tenant's furniture is destroyed</td>
                    <td>The room note: the home policy does not include the tenant's contents. The suite note: the renter's personal property is excluded.</td>
                    <td>Not described as replacing the tenant's furniture. The glossary's rent insurance replaces rental income, not their sofa.</td>
                    <td>Possessions in the unit and away from it, on the all-risks or named-perils basis they bought.</td>
                </tr>
                <tr>
                    <td>A guest is hurt and sues</td>
                    <td>Household liability responds for the named household, up to the limit, if the form is still in force. It is not described as the tenant's liability.</td>
                    <td>The room note says landlord cover includes defence costs if a tenant or their guest sues you over injury or damage.</td>
                    <td>The tenant's liability responds if they caused the harm and they carried the cover the lease required.</td>
                </tr>
                <tr>
                    <td>Tenants must leave after an insured loss, and the rent stops</td>
                    <td>Additional living expenses, where the form has them, are described for the people whose unit is unliveable, not as your mortgage payment.</td>
                    <td>The room note: lost rental income if tenants must vacate because of an insured loss. The glossary: rents may cease while the mortgage continues.</td>
                    <td>Additional living expenses for the tenant's own extra costs, subject to limits the page does not print as dollars.</td>
                </tr>
                <tr>
                    <td>A weekend or holiday booking</td>
                    <td>The March break note: often restricted or excluded once the property is rented. Generating income makes it a commercial risk. You may be able to add short-term rental coverage.</td>
                    <td>The types page: contact the insurer before a long or short rental or the cover can be void. The suite note: after you disclose a suite, the insurer may cover short-term use.</td>
                    <td>A weekend guest is not described as a tenant who holds an annual policy. The notes do not assign this loss to a guest's tenant policy.</td>
                </tr>
                <tr>
                    <td>A parent lives in the suite</td>
                    <td>The suite note: personal property and liability of a direct family member, the example being a mother-in-law, stay on the home policy, as does a person under 21 in your care.</td>
                    <td>A family occupant is not the "rented to others" fact pattern. If they pay rent as a boarder, the notes do not print the dollar that flips the form. Ask.</td>
                    <td>Not required by the notes for a family member the home policy already covers. A non-family renter should carry their own.</td>
                </tr>
                <tr>
                    <td>The place sits empty</td>
                    <td>Unoccupied more than 30 days: you must tell the insurer, or you may have no cover. Away more than four days in heating season: drain the pipes or have the home checked, or freezing is likely excluded.</td>
                    <td>A vacancy between tenants is the same notice if the empty stretch passes 30 days. The pages do not print a special landlord vacancy rider.</td>
                    <td>Does not insure your empty building. The tenant's additional living expenses are for their displacement, not your vacancy.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Read the row that matches the occupancy you will have next month, not the occupancy you had when you bought the policy. Then ask the representative to put the answer in writing: which form, whether lost rent is included, and what you must report if the suite, the booking, or a long vacancy starts. <a href="/blog/insurance-shopping-without-over-insuring-canada/">Shopping without over-insuring</a> is about not buying the same loss twice. A home form plus a tenant form is not that mistake. They insure different people. A home form you kept after you moved out, plus a landlord form you also bought, might be. Cancel the one that no longer matches the occupancy, after the new one is in force, not before.</p>
    <ol class="checklist">
        <li>Tell the insurer before a tenant, a boarder, a suite, or a short-term listing. Keep the written reply.</li>
        <li>If you no longer live there, ask for the separate rented-dwelling policy. Do not assume the old home form stretched.</li>
        <li>Ask whether lost rent is included, and do not confuse it with the tenant's additional living expenses.</li>
        <li>Require the tenant's liability and contents cover in the lease, and collect proof. That clause does not insure the building.</li>
        <li>If you still live there, split the premium on the 2025 guide's room or area method. Deduct only the current year of a multi-year policy.</li>
        <li>A short-term rental that is not allowed or not registered can deny part of that deduction even when the insurer has agreed to cover the booking.</li>
    </ol>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a home policy cover a basement tenant if the owner still lives upstairs?</h3>
    <p>Not the tenant's belongings or the tenant's liability. The Bureau says the home form covers your household, and that a tenant's contents and personal liability are outside it. If the insurer was not told, a fire the tenant starts is the note's example of a policy that can be voided. Tell them before the tenant moves in. A suite you have disclosed can still insure the unit itself and lost rent if additional-living-expense cover is on the policy.</p>
    <h3>Does a landlord who has moved out need a separate policy?</h3>
    <p>Yes. The Bureau says a rental property you do not live in needs its own policy. The types page lists a home rented to others as a different type from an owner-occupied home. What that policy includes for lost rent and lawsuits is a question for the representative. No national premium is printed.</p>
    <h3>Does the tenant's insurance rebuild my house?</h3>
    <p>No. Tenant insurance covers their possessions, their liability, and, in some cases, their extra living costs if they cannot stay. Your building, your lost rent, and a lawsuit against you are the landlord side. The lease can require their policy. It cannot make their policy yours.</p>
    <h3>Are short-term rental hosts covered by a normal home policy?</h3>
    <p>Often no. The Bureau says standard home and seasonal policies often restrict or exclude cover when the property is rented, and that earning income from it makes the risk commercial. You may be able to add short-term rental coverage. Failing to tell the insurer can void the policy. These pages do not describe a booking platform's guarantee as a replacement.</p>
    <h3>Is the insurance premium deductible against rental income?</h3>
    <p>Yes, for the current year, under line 8690 of the 2025 rental guide. A multi-year premium is spread. Catherine's example in the guide is $2,100 over three years, with $700 deductible each year on the accrual method. If you live in the building, only the rented share of a whole-building premium is deductible. The guide's room example is 4 out of 10, or 40 percent.</p>
    <h3>Does a family member in a suite count as a tenant for insurance?</h3>
    <p>The Bureau's suite note treats a direct family member, its example is a mother-in-law, as someone whose property and liability stay on the home policy, along with a person under 21 in your care. A non-family boarder or tenant is the case where the renter's property is excluded and you must disclose the suite. The notes do not print a rent amount that turns a relative into a tenant. Ask with the real facts.</p>
    <h3>What if the rental sits empty for a month?</h3>
    <p>If it will be unoccupied for more than 30 days, the Bureau says you have to tell the insurer. If you do not, you may have no coverage. In the heating season, being away more than four days without draining the plumbing or having the home checked can put freezing damage outside the policy. That condition is about the pipes, not about whether a lease exists.</p>
    <h3>Does condo insurance change if the unit is rented out?</h3>
    <p>The corporation's policy still does not cover your contents, your improvements, or your liability. The types page lists a condo rented to others separately from an owner-occupied condo. You still disclose the rental. The tenant still needs their own policy. The deductible the corporation can charge back is the condo guide, not the tenant's form.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${IBC}">Insurance Bureau of Canada: Types of home coverage</a>, reviewed December 14, 2026</li>
        <li><a href="${ROOM}">Insurance Bureau of Canada: Renting out a room? What you need to know about insurance (May 22, 2025)</a>, reviewed December 14, 2026</li>
        <li><a href="${SUITE}">Insurance Bureau of Canada: Making room for Mom? How an in-law suite could affect your home insurance (December 11, 2024)</a>, reviewed December 14, 2026</li>
        <li><a href="${MARCH}">Insurance Bureau of Canada: What is covered when I go on a March break vacation (March 12, 2026)</a>, reviewed December 14, 2026</li>
        <li><a href="${STR}">Insurance Bureau of Canada: Own a short-term rental in Atlantic Canada? (July 23, 2024)</a>, reviewed December 14, 2026</li>
        <li><a href="${GLOSS}">Insurance Bureau of Canada: Glossary, rent insurance</a>, reviewed December 14, 2026</li>
        <li><a href="${FSRA}">Financial Services Regulatory Authority of Ontario: Helping you navigate property insurance</a>, reviewed December 14, 2026</li>
        <li><a href="${T4036}">Canada Revenue Agency: Guide T4036, Rental Income, 2025 edition, including line 8690 and the personal-portion rules</a>, reviewed December 14, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/home-tenant-insurance-coverage-gaps-canada/">Home and tenant coverage gaps</a> — rebuild cost, water endorsements, and special limits, which this page leaves alone.</li>
        <li><a href="/blog/condo-insurance-canada/">Condo insurance</a> — the corporation's policy versus the unit owner's, including when the unit is rented.</li>
        <li><a href="/blog/overland-flood-insurance-canada/">Overland flood</a> — water across the ground, which is not the burst-pipe peril.</li>
        <li><a href="/blog/tenant-insurance-canada-guide/">Tenant insurance</a> — the renter's contents and liability form, which a landlord policy does not replace.</li>
        <li><a href="/blog/vacant-home-and-snowbird-home-insurance-canada/">Vacant home and snowbird rules</a> — occupancy conditions when a house sits empty.</li>
        <li><a href="/blog/sewer-backup-insurance-canada/">Sewer backup insurance</a> — the drain endorsement on a house or rental.</li>
        <li><a href="/blog/secondary-suite-house-hacking-canada/">Secondary suites</a> — the tax and financing file that sits beside the insurance form.</li>
        <li><a href="/blog/renting-a-room-tax-canada/">Renting a room</a> — how the income is taxed when you still live there.</li>
        <li><a href="/blog/short-term-rental-income-tax-canada/">Short-term rental income tax</a> — the non-compliant expense denial, including insurance.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The form has to match who sleeps there. The deduction matches only the year and the share you rent.</strong></p>
        <p>The Canadian Insurance Guide covers home, tenant, condo, and landlord cover, including the gaps a household form leaves. $29 CAD.</p>
        <a href="/ebooks/insurance-guide/" class="cta-button">Get the Insurance Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const rentalPropertyInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'home-tenant',
  slug: 'rental-property-insurance-canada',
  title: "Landlord Insurance in Canada: What a Home Policy Doesn't Cover on a Rental",
  excerpt:
    "A homeowner policy does not cover a tenant's belongings or liability, and failing to tell the insurer about a tenant may void it. What landlord cover adds, what the tenant insures, and how the 2025 rental guide deducts the premium.",
  content,
});
