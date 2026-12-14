import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/taxes/life-events-estates/';
const DISP = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/dispositions-property.html';
const LEAVE = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/leaving-canada-emigrants.html';
const S38 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html';

const disclaimer = `General education, not tax advice. The deemed-disposition rule, the property the CRA excepts, the $25,000 Form T1161 threshold, the personal-use item under $10,000, the $25-a-day penalty with a $100 minimum and a $2,500 maximum, the April 30 election deadline, and the security thresholds of more than $16,500 of federal tax and more than $13,777.50 for a former resident of Quebec are from the Canada Revenue Agency's dispositions-of-property page for emigrants, read on December 5, 2026. The residency timing, the emigration-year return, and the TFSA sentences are from the CRA leaving-Canada page, read the same day. The one-half taxable capital gain is from section 38 of the Income Tax Act, current to 2026-11-12, read on December 5, 2026. The share prices, the adjusted cost base, the fair market value, the $50,000 gain, and the $25,000 taxable capital gain in the illustration are an example portfolio, not a departure and not a tax bill. Confirm a departure with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        Stopping Canadian residence can create a capital gain on property you still hold. <span class="highlight">The CRA treats that deemed sale as departure tax and expects it on the return for the year you leave.</span> This page, in the <a href="${HUB}">life events and estates</a> hub, is the deemed disposition and the forms that report it.
    </div>

    <p>Departure tax is a deemed sale at fair market value on the day you stop being a resident of Canada, followed by a deemed reacquisition at that same value. The CRA's dispositions page applies it to most property, and lists Canadian real property, a Canadian permanent-establishment business, and registered plans such as an RRSP and a TFSA as exceptions. Report the resulting gain on Form T1243 and Schedule 3.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The deemed sale hits most property you own when you cease to be a resident. You are treated as having sold it at fair market value and as having bought it back at that value.</li>
            <li>Canadian real or immovable property, Canadian resource property, timber resource property, and Canadian business property used in a permanent establishment in Canada are outside the deemed sale unless you elect to include them on Form T2061A.</li>
            <li>RRSPs, RRIFs, TFSAs, RESPs, RDSPs, and the other plans the dispositions page lists are outside the deemed sale. The page points to the definition of an excluded right or interest for the complete list.</li>
            <li>If the fair market value of the property you owned when you left was more than $25,000, after the exclusions the page names, file Form T1161. The penalty for missing it is $25 for each day the return is late, at least $100 and at most $2,500.</li>
            <li>Form T1244 defers the tax until you actually dispose of the property, without interest. File it by April 30 of the year after you emigrate. Security is required when the federal tax on the deemed disposition is more than $16,500, or more than $13,777.50 if you were a Quebec resident.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">The deemed sale</a></li>
            <li><a href="#except">Property that is excepted</a></li>
            <li><a href="#short">A short period of residence</a></li>
            <li><a href="#report">Reporting the gain</a></li>
            <li><a href="#t1161">Form T1161</a></li>
            <li><a href="#defer">Deferral and security</a></li>
            <li><a href="#return">The year you leave</a></li>
            <li><a href="#accounts">TFSA and RRSP</a></li>
            <li><a href="#example">An illustration portfolio</a></li>
            <li><a href="#forms">Which form, when</a></li>
            <li><a href="#later">Coming back, or selling later</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is departure tax?</h2>
    <p>A deemed disposition of most property at fair market value on the day you cease to be a resident of Canada, and a deemed reacquisition at that same amount. The CRA's <a href="${DISP}">dispositions of property page for emigrants</a> calls that deemed disposition the event people also call departure tax, and the <a href="${LEAVE}">leaving Canada page</a> uses both names for the same rule. You may have to report a capital gain even though no buyer paid you and you still hold the property. The new cost of that property, for a later actual sale, is the fair market value used on the deemed sale.</p>
    <p>The date you become a non-resident is not always the morning you board the flight. The leaving Canada page says that when you leave to settle in another country, you usually become a non-resident on the latest of the date you leave Canada, the date your spouse or common-law partner and dependants leave Canada, and the date you become a resident of the country you settle in. If you lived in the destination country before you lived in Canada and you leave to resettle there, the same page says you usually become a non-resident on the date you leave Canada, even if your spouse or common-law partner stays temporarily to dispose of the home. Someone who keeps a home, a spouse, or dependants in Canada is usually a factual resident, and a treaty tie-breaker can instead make that person a deemed non-resident. The leaving page says deemed non-residents are subject to the same rules as emigrants. The residence test itself is the folio the leaving page points to, not this article.</p>
    <p>A capital gain on the deemed sale is calculated the ordinary way: fair market value, minus the adjusted cost base, minus outlays. <a href="${S38}">Section 38</a> of the Income Tax Act, current to 2026-11-12, makes the taxable capital gain one-half of that capital gain, subject to the gift rules in the later paragraphs of that section. How that half is taxed once it is on the return is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>. A loss that survives the deemed sale follows the <a href="/blog/capital-loss-carryforward-canada/">net capital loss rules</a>. A gain on shares that meet the qualified small business corporation tests is a different claim, the <a href="/blog/lifetime-capital-gains-exemption-canada/">lifetime capital gains exemption</a>.</p>

    <h2 id="except">Which property is not deemed sold?</h2>
    <p>The dispositions page excepts four groups. The first is Canadian real or immovable property, Canadian resource property, and timber resource property. The second is Canadian business property, including inventory, if the business is carried on through a permanent establishment in Canada. The third is a long list of plans and rights: pension plans, annuities, registered retirement savings plans, pooled registered pension plans, registered retirement income funds, registered education savings plans, registered disability savings plans, tax-free savings accounts, deferred profit-sharing plans, employee profit-sharing plans, employee benefit plans, salary deferral arrangements, retirement compensation arrangements, employee life and health trusts, rights or interests in certain other trusts, employee security options subject to Canadian tax, interests in certain personal trusts resident in Canada, and interests in life insurance policies in Canada other than segregated fund policies. The page says the complete list is the definition of an excluded right or interest. The fourth is property you owned when you last became a resident of Canada, or property you inherited afterward, if you were a resident of Canada for 60 months or less during the 10-year period before you emigrated and you are not a trust.</p>
    <p>Canadian real property stays inside the Canadian tax system after you leave, which is why the departure rule does not force a gain on the house the day you go. A later sale of that house by a non-resident has its own reporting. A house you designate under the principal residence rules is the <a href="/blog/principal-residence-exemption-canada/">principal residence exemption</a>, and it is a separate form from T1243. You can elect to pull the first group, or the Canadian business property, into the deemed sale. The dispositions page says to include those properties in the deemed-disposition calculation and to complete Form T2061A if you make that election. The election is a choice to recognize the gain on the way out. It is not the default.</p>

    <h2 id="short">Who can skip the deemed sale because residency was short?</h2>
    <p>An individual who was a resident of Canada for 60 months or less during the 10-year period before emigrating, and who is not a trust, skips the deemed sale on property owned when they last became a resident, and on property inherited afterward. The dispositions page states that limit as the fourth exception. Property acquired after becoming a resident, other than by inheritance, is not in that sentence. A person who has been resident for more than 60 months in that ten-year window does not get the exception. Count months of residence, not months since the most recent landing, and count them across the ten years before the departure.</p>

    <h2 id="report">How do you report the deemed gain?</h2>
    <p>On Form T1243, and then on Schedule 3. The dispositions page says that on your 2025 return you report any capital gains or capital losses from the deemed disposition, and that Form T1243 is where you calculate them. The gains and losses on T1243 are included on Schedule 3. The page is written for the 2025 return. It does not print a form package for a year other than 2025. The leaving Canada page adds the mechanical lines around that gain: enter the date of departure on page 1 of the return, use the income tax package for the province or territory where you resided on the date you left, and report world income, in Canadian dollars, for the part of the year you were a resident. After you leave, the same page says you pay Canadian income tax on Canadian-source income, some of it on the return and some of it by non-resident withholding.</p>
    <p>You file a Canadian return if you owe tax or if you want a refund. The leaving page also says that if you decide you do not have to file, you should tell the CRA the date you left as soon as possible, and that property you owned when you left may still require a capital gain to be reported. Form T1161 has its own rule for the person who does not otherwise file, below.</p>

    <h2 id="t1161">When do you file Form T1161?</h2>
    <p>When the fair market value of all of the properties you owned when you left Canada was more than $25,000, after you remove the properties the dispositions page tells you to leave out. The form lists properties inside and outside Canada and is attached to the 2025 return on the page as it is written today. The leaving Canada page states the same more-than-$25,000 test in shorter form. The properties you do not include in that total, and do not list, are these. Cash, including bank deposits. The plans and trusts the page names, which overlap the excluded-right list but which the page tells you to read without three of the paragraphs of that definition. Property you owned when you last became a resident, or inherited afterward, if you were resident for 60 months or less during the 10-year period before you emigrated, you are not a trust, and the property is not taxable Canadian property. Any item of personal-use property, such as household effects, clothing, cars, or collectibles, with a fair market value of less than $10,000. The page points to the definition of personal-use property for that last item. Amounts on the page are in Canadian dollars.</p>
    <p>A house in Canada is not in that do-not-include list. It can push the total over $25,000 even when the deemed-sale rule itself does not tax the house. Public shares and a non-registered portfolio are on the list you do file. The penalty for failing to file Form T1161 by the due date is $25 for each day the return is late, with a minimum of $100 and a maximum of $2,500. Even if you do not have to file a return, the page says you must send Form T1161 on or before your filing due date. Foreign property you reported on Form T1135 while you were a resident is a different form, for a different year. That filing is the <a href="/blog/foreign-property-t1135-canada/">Form T1135 guide</a>.</p>

    <h2 id="defer">Can you defer the tax, and when is security required?</h2>
    <p>Yes. You can elect to defer the payment of the tax on income from the deemed disposition, whatever the amount, and pay it later without interest when you sell or otherwise dispose of the property. The dispositions page says the election does not apply to the deemed disposition of an employee benefit plan. The form is T1244. You must make the election by April 30 of the year after you emigrate from Canada. If the federal tax owing on income from the deemed disposition is more than $16,500, you have to provide adequate security to cover the amount. For a former resident of Quebec the page sets that federal figure at more than $13,777.50. The page also says you may have to provide security for provincial or territorial tax, and to contact the CRA to make arrangements before April 30. Security is about payment. It does not remove the gain from the return.</p>

    <h2 id="return">What goes on the return for the year you leave?</h2>
    <p>World income for the resident part of the year, the departure date on page 1, the provincial or territorial package for the place you lived on the day you left, and the deemed-disposition forms if they apply. The leaving Canada page says a spouse's or common-law partner's net world income for 2025 goes on page 1 as well, and it defines that net world income as net income from all sources inside and outside Canada for the period you were a resident. Most deductions that otherwise apply can still be claimed. Moving expenses for a move out of Canada generally cannot, unless you left to study full-time at the post-secondary level abroad and you received a taxable Canadian scholarship, bursary, fellowship, or research grant to attend. Federal non-refundable credits are limited to the credits that apply to the resident part of the year plus the credits that apply to the non-resident part. Provincial or territorial credits on Form 428 can be limited on the same idea. The page says you are generally not entitled to the provincial or territorial credits on Form 479 unless you were a resident of Canada on December 31.</p>
    <p>Tell Canadian payers and financial institutions that you are no longer a resident if you keep bank accounts or amounts are still paid to you from Canada. That notice is on the leaving page, and it is separate from T1161.</p>

    <h2 id="accounts">What happens to a TFSA or an RRSP after you leave?</h2>
    <p>Neither plan is deemed sold on the day you leave. The dispositions page puts both on the exception list. The leaving Canada page then says, for the TFSA only, that you can keep the account and continue to benefit from the exemption from Canadian tax on investment income and withdrawals, that you cannot contribute while you are a non-resident, and that contribution room will not increase. The same page names the Home Buyers' Plan and the Lifelong Learning Plan as having their own special rules if you leave while you are in them, and it does not restate an RRSP withdrawal tax. Account-level withholding, contribution room, and what a non-resident can do with each plan are the <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">TFSA and RRSP guide for someone leaving Canada</a>. Old Age Security and the Canada Pension Plan after a move are a third subject, the <a href="/blog/oas-living-outside-canada/">guide to OAS and CPP outside Canada</a>.</p>

    <h2 id="example">What does a deemed gain on a non-registered portfolio look like?</h2>
    <p>Fair market value on the day residence ends, minus the adjusted cost base, minus selling costs, with one-half of a positive result included in income. The figures below are an illustration portfolio, not a departure, not a quote, and not a completed T1243. No commission is assumed. No other capital gains or losses are assumed. The taxable half uses the one-half fraction in section 38. This illustration does not compute federal or provincial tax, because the page that sets the brackets is not needed to see the deemed gain, and the security test depends on tax, not on the gain alone.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration non-registered holding of public shares, adjusted cost base $40,000 and fair market value $90,000 on the day residence ends, produces a deemed capital gain of $50,000 and a taxable capital gain of $25,000, beside a form table for T1161, T1243, T1244, and T2061A.</p>
    <div class="example-calculation">
        <p>Illustration assumptions, stated so the arithmetic can be checked. One lot of shares of a public company, held outside an RRSP, a TFSA, and any other registered plan. Adjusted cost base $40,000. Fair market value on the day the person ceases to be a resident, $90,000. Outlays and expenses, zero. The shares are not Canadian real property and they are not an excluded right. The person has been resident for longer than the short-residence exception, so the fourth exception does not cover shares bought while resident. A house in Canada and an RRSP are owned as well and are left out of this gain, because the dispositions page excepts both from the deemed sale. The house would still be listed on Form T1161. These dollars are an example, not a valuation.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration: deemed gain on public shares the day residence ends. Example amounts, not a real account.</caption>
                <thead><tr><th>Step</th><th>Amount</th></tr></thead>
                <tbody>
                    <tr><td>Deemed proceeds, the fair market value on that day</td><td>$90,000</td></tr>
                    <tr><td>Adjusted cost base</td><td>$40,000</td></tr>
                    <tr><td>Outlays</td><td>$0</td></tr>
                    <tr><td>Capital gain. $90,000 minus $40,000 minus $0.</td><td>$50,000</td></tr>
                    <tr><td>Taxable capital gain, one-half of $50,000</td><td>$25,000</td></tr>
                </tbody>
            </table>
        </div>
        <p>The $90,000 fair market value of this lot, on its own, is more than $25,000, so the illustration person files Form T1161 even before the house is added to the list. Form T1243 carries the $50,000 gain onto Schedule 3. Form T1244 is available if the person wants to defer the tax on that income. Whether security has to be posted depends on whether the federal tax on the deemed disposition is more than $16,500, which this illustration does not calculate. Form T2061A stays blank unless the person elects to deem the house or the Canadian business property.</p>
    </div>

    <h2 id="forms">Which form do you use, and when?</h2>
    <p>Use T1243 for the gain, T1161 for the list when the fair-market-value test is met, T1244 to defer payment, and T2061A only if you elect to deem property the default rule leaves out. The dispositions page is the source of each of those triggers. The dates below are the dates that page prints.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which departure form, from the CRA dispositions page for emigrants.</caption>
            <thead><tr><th>Form</th><th>When it applies</th><th>When it is due</th></tr></thead>
            <tbody>
                <tr><td>T1243</td><td>You ceased to be a resident and property was deemed sold. Calculate the capital gain or loss and include it on Schedule 3.</td><td>With the 2025 return, which is the return the page names.</td></tr>
                <tr><td>T1161</td><td>Fair market value of property owned at departure was more than $25,000, after the exclusions. List property inside and outside Canada. Skip cash, the plans the page names, the short-residence property that is not taxable Canadian property, and personal-use items under $10,000.</td><td>By the filing due date. Send it even if you do not otherwise have to file a return. Late-filing penalty: $25 a day, minimum $100, maximum $2,500.</td></tr>
                <tr><td>T1244</td><td>You elect to defer tax on the deemed-disposition income until an actual disposition. The election does not cover an employee benefit plan. Security is required if federal tax on that income is more than $16,500, or more than $13,777.50 for a former Quebec resident.</td><td>By April 30 of the year after you emigrate. Contact the CRA about security before that April 30.</td></tr>
                <tr><td>T2061A</td><td>You elect to report a deemed disposition of Canadian real or resource property, or of Canadian business property, that the default rule excepts.</td><td>With the deemed-disposition calculation for the year you leave.</td></tr>
                <tr><td>Schedule 3</td><td>The capital gains and losses you calculated on T1243.</td><td>With the same return.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="later">What if you later move back, or you sell after you have left?</h2>
    <p>A return to Canadian residence can unwind the earlier deemed sale, and an actual sale while you are still a non-resident can make deferred departure tax payable. The dispositions page says that if you ceased to be a resident after October 1, 1996, and you later re-establish Canadian residency, you can elect to adjust the deemed dispositions you reported, for property you still own. For taxable Canadian property you can reduce the gain you reported in the emigration year by an amount you specify, up to that reported gain. For other property you can reduce the proceeds you reported by the least of the gain you reported, the fair market value on the day you return, and any other amount up to the lesser of those two. The request is in writing, on or before the filing due date for the year you re-establish residency, with a list of the properties and the fair market value of each one the election covers. Security you posted for a deferral may be returned in whole or in part. The page notes that the definition of taxable Canadian property changed on March 5, 2010, and that special rules can apply if property was taxable Canadian property when you left and is not when you return.</p>
    <p>If you disposed of the property after emigration and you had deferred the tax, the actual disposition can require some or all of the deferred amount to be paid. Send a list to the non-resident T1 adjustments area at the Winnipeg Tax Centre: the description as it appeared on the original T1243, the number of shares if any, and the date of disposition. Payment is due by April 30 of the year following the disposition. Taxable Canadian property, such as Canadian real property, Canadian business property, and unlisted shares of Canadian corporations, can have additional reporting on an actual sale. The page points that reporting to the section 116 procedures. The system those forms sit in is <a href="/blog/how-canadian-taxes-work/">how Canadian taxes work</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you pay departure tax on your house?</h3>
    <p>The default rule does not deem Canadian real property to be sold when you leave. The house can still belong on Form T1161, because real property is not in the do-not-include list for that form. You can elect, on Form T2061A, to recognize a deemed gain on it. A later sale while you are a non-resident is a separate filing.</p>
    <h3>Do you pay departure tax on an RRSP or a TFSA?</h3>
    <p>The dispositions page excepts both from the deemed sale. The leaving Canada page says a TFSA can stay open, that Canadian tax does not apply to its investment income and withdrawals, and that a non-resident cannot contribute and does not earn new contribution room. That page does not state an RRSP withdrawal rate.</p>
    <h3>Is the $25,000 test the tax you owe?</h3>
    <p>No. More than $25,000 is the fair-market-value test for filing Form T1161, after the exclusions. The tax, if any, is computed from the deemed gains on Form T1243, not from that threshold.</p>
    <h3>Can the tax be postponed?</h3>
    <p>Yes, on Form T1244, filed by April 30 of the year after you emigrate. The deferred amount is paid, without interest, when you dispose of the property. Security is required when the federal tax on the deemed-disposition income is more than $16,500, or more than $13,777.50 if you were a Quebec resident.</p>
    <h3>What if you were in Canada for only a few years?</h3>
    <p>If you were a resident for 60 months or less during the 10-year period before you emigrated, and you are not a trust, property you owned when you last became a resident, and property you inherited afterward, is outside the deemed sale. Other property you acquired while resident is still in the deemed sale.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${DISP}">Canada Revenue Agency: Dispositions of property for emigrants of Canada</a>, reviewed December 5, 2026</li>
        <li><a href="${LEAVE}">Canada Revenue Agency: Leaving Canada (emigrants)</a>, reviewed December 5, 2026</li>
        <li><a href="${S38}">Justice Laws: Income Tax Act, section 38</a>, current to 2026-11-12, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">TFSA, RRSP, and investments when you leave Canada</a></li>
        <li><a href="/blog/foreign-property-t1135-canada/">Form T1135 and foreign property</a></li>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/capital-loss-carryforward-canada/">Net capital losses</a></li>
        <li><a href="/blog/principal-residence-exemption-canada/">Principal residence exemption</a></li>
        <li><a href="/blog/lifetime-capital-gains-exemption-canada/">Lifetime capital gains exemption</a></li>
        <li><a href="/blog/oas-living-outside-canada/">OAS and CPP if you live outside Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The deemed sale is one schedule.</strong></p>
        <p>The rest of the emigration-year return is brackets, credits, and the income from the months you were still resident. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/us-citizen-living-in-canada-taxes/">U.S. citizens living in Canada: what to file on both sides</a> &middot; <a href="/blog/retiring-abroad-canadian/">Retiring abroad: what to file before you leave</a> &middot; <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada: what happens to a TFSA, an RRSP, and investments</a> &middot; <a href="/blog/foreign-property-t1135-canada/">Form T1135: reporting foreign property over $100,000</a> &middot; <a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada: the one-half inclusion</a> &middot; <a href="/blog/lifetime-capital-gains-exemption-canada/">Lifetime capital gains exemption: limits, shares, and farm property</a> &middot; <a href="/blog/principal-residence-exemption-canada/">Principal residence exemption: how it works and how to report a sale</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const departureTaxCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'life-events-estates',
  slug: 'departure-tax-canada',
  title: 'Departure Tax in Canada: The Deemed Sale and How to Report It',
  excerpt:
    'Departure tax is the deemed sale at fair market value when you stop being a Canadian resident. Which property is excepted, and how T1161, T1243, and T1244 work.',
  content,
});
