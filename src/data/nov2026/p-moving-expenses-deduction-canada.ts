import { batchFooter, batchPost } from './types';

const D = '2026-12-01';
const HUB = '/category/taxes/credits-deductions/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-21900-moving-expenses.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-25500-northern-residents-deductions/meal-vehicle-rates-used-calculate-travel-expenses.html';
const T1M = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1-m.html';
const T1MPDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t1-m/t1-m-25e.pdf';

const disclaimer = `General education, not tax advice. The distance test, eligible and ineligible costs, the 15-day temporary-living limit, the $5,000 vacant-home cap, the income limit and the carry-forward rule come from the Canada Revenue Agency's moving-expenses page and the 2025 Form T1-M, read on December 1, 2026. Simplified meal and vehicle rates are the CRA's published figures for the 2025 tax year; that rates page does not publish a 2026 table. Jordan's distances, receipts, allowance and income are a labelled illustration, not a real household and not a measured route. Your notice of assessment is the authority for your own claim. Talk to a tax professional about your file.`;

const content = `<div class="container">

    <div class="hook">
        A work or school move can be one of the largest deductions on a Canadian return, and a new job on its own does not meet the test. <span class="highlight">The new home has to be at least <a href="${LINE}">40 kilometres</a> closer to the new workplace or school by the shortest public route, and the costs come off only the income you earn at that new location.</span> This guide, in our <a href="${HUB}">credits and deductions hub</a>, covers who qualifies, which bills count, and how the simplified and detailed methods change the number on line 21900.
    </div>

    <p>You deduct eligible moving expenses on line 21900, using Form T1-M, when you moved to work, to run a business, or to study full-time at a post-secondary school, and the new home is at least <a href="${LINE}">40 kilometres</a> closer to that workplace or school by the shortest public route. The deduction cannot exceed income from the new work location, or the taxable award income of a student, and any unused amount carries forward.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Employees, self-employed people and full-time post-secondary students can qualify. The income the costs come off is different for each group.</li>
            <li>Distance is the old-home trip minus the new-home trip, by the shortest public route. A shortfall under <a href="${LINE}">40 kilometres</a> on Form T1-M ends the claim.</li>
            <li>Selling costs, a lease cancellation, up to <a href="${LINE}">15 days</a> of temporary living, and a vacant-home carrying cost capped at <a href="${LINE}">$5,000</a> can be eligible. House-hunting, staging, a loss on the sale and mortgage default insurance are not.</li>
            <li>Meals and vehicle costs use either your receipts or the CRA's simplified rates for the year of the move. For 2025 the meal flat rate is <a href="${RATES}">$23</a> a meal, to a maximum of <a href="${RATES}">$69</a> a day.</li>
            <li>An employer allowance that is not in your income reduces the expenses. Amounts above the income at the new location wait for a later year. They cannot be carried back.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who can claim</a></li>
            <li><a href="#distance">The distance test</a></li>
            <li><a href="#eligible">Costs you can claim</a></li>
            <li><a href="#refused">Costs that are refused</a></li>
            <li><a href="#methods">Simplified or detailed</a></li>
            <li><a href="#rates">2025 meal and vehicle rates</a></li>
            <li><a href="#employer">Employer payments</a></li>
            <li><a href="#limit">The income limit</a></li>
            <li><a href="#worked">A worked move</a></li>
            <li><a href="#claim">How to file</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who can claim the moving expenses deduction?</h2>
    <p>An employee or a self-employed person who moved to work or to run a business from a new location, or a student who moved to attend a post-secondary program full-time. The CRA's <a href="${LINE}">moving expenses page</a> for the 2025 tax year (with 2024 and earlier years listed as prior years) splits the rules that way, and the <a href="${T1MPDF}">2025 Form T1-M</a> repeats them.</p>
    <p>If you are employed or self-employed, you deduct the expenses from employment or self-employment income earned at the new work location. That income includes amounts received under the Wage Earner Protection Program for employment at the new location. You cannot deduct moving expenses from investment income or from employment insurance benefits, even when you received that income at the new location. The same page says you generally must have moved from one place in Canada to another place in Canada.</p>
    <p>A move to Canada, from Canada, or between two places outside Canada can still qualify if you are a full-time student, including a co-operative student, or a factual or deemed resident, and you moved from a place where you normally lived to another place where you normally lived. Renting a flat abroad while your spouse and children stay in the Canadian home does not qualify, because the CRA treats the Canadian home as where you normally live.</p>
    <h3>What income can a student use?</h3>
    <p>Only the parts of scholarships, fellowships, bursaries, certain prizes and research grants that must be included in income. A student who moved for a job, including summer work, or to run a business, uses the employment or self-employment income at the new work location instead. The CRA says you can claim a move at the start of each academic period when the distance test is met and you have income at the new location. A co-operative student moving back after a summer break or a work term can claim as well, on the same conditions. This page does not set out the scholarship exemption that decides how much of an award is taxable. That is a separate CRA rule. Until an award is actually included in income, it does not create room for this deduction.</p>
    <p>The employee list of other deductions sits in our <a href="/blog/tax-deductions-employees/">employee deductions guide</a>. Moving is one line on that list. The calculation, the rate table and the income cap are the subject of this page. A self-employed move uses the same form and a different income figure, which the <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a> places beside business expenses rather than beside a T4.</p>

    <h2 id="distance">How does the 40 kilometre test work?</h2>
    <p>Your new home must be at least <a href="${LINE}">40 kilometres</a> closer to the new work location or school than your old home was, measured by the shortest public route. Form T1-M, Part 2, makes you write three numbers: the distance from the old home to the new workplace or school, minus the distance from the new home to that same place. If the difference is less than <a href="${T1MPDF}">40 kilometres</a>, the form tells you to stop. You cannot deduct the expenses.</p>
    <p>The test is not how far you travelled on moving day, and it is not a straight line on a map. Both the <a href="${LINE}">CRA page</a> and the 2025 form say "the shortest public route." A move across a large city can fail if the new home does not shorten the commute by the full threshold. A long-distance move can pass even when the new workplace is not next door, as long as the new home is closer than the old one by at least that margin. You also have to establish the new home as the place where you ordinarily live. The CRA's example of establishing a new home is that you sold or rented the old one, or advertised it for sale or rent.</p>
    <p>One form is required for each eligible move. Two moves in one year are two forms, and the total of each form's line 29 is what you enter on line 21900.</p>

    <h2 id="eligible">Which moving costs can you claim?</h2>
    <p>Most amounts you paid to move yourself, your household and your household goods, if you otherwise qualify. Not everyone has to travel together or on the same day. The <a href="${LINE}">eligible list</a> on the CRA page, and Part 4 of the 2025 T1-M, group the costs as follows.</p>
    <ul>
        <li><strong>Transportation and storage (line 4).</strong> Packing, hauling, movers, in-transit storage and insurance for household items, including boats and trailers.</li>
        <li><strong>Travel from the old home to the new one (lines 5 to 7).</strong> Vehicle expenses, meals and accommodation. Meals and vehicle costs can use the detailed method or the simplified method, described below.</li>
        <li><strong>Temporary living (line 9 and line 10).</strong> Meals and temporary lodging near the old home or the new home, for you and your household, for a maximum of 15 days.</li>
        <li><strong>Cancelling the lease (line 12).</strong> The cancellation cost of the old home. Rent for the period before the lease was cancelled is not part of this line.</li>
        <li><strong>Incidental costs (line 13).</strong> Changing your address on legal documents, replacing driving licences and non-commercial vehicle permits (not insurance), and utility hook-ups and disconnections.</li>
        <li><strong>Keeping a vacant old home (line 14).</strong> Interest, property taxes, insurance premiums, and heat and utilities, up to a maximum of $5,000 after you moved, while you made reasonable efforts to sell, and only while the home was not occupied by you or by anyone who lived with you at the old home just before the move. You cannot claim these costs for a period when the old home was rented.</li>
        <li><strong>Selling the old home (line 16 to line 19).</strong> Advertising, notary or legal fees, real estate commission, and a mortgage penalty when the mortgage is paid off before maturity.</li>
        <li><strong>Buying the new home (line 21 and line 22).</strong> Only if you or your spouse or common-law partner sold the old home because of the move. The claim is legal or notary fees, plus taxes for the transfer or registration of title, other than GST/HST. The purchase price itself is not a moving expense.</li>
    </ul>
    <p>Costs you pay in a year after the year of the move are claimed on the return for the year you pay them, against the same kind of eligible income. The CRA gives the late sale of the old home as the usual case, and says it may ask for the form, the receipts and an explanation of the delay. You cannot carry the expenses back to the year you moved.</p>

    <h2 id="refused">Which costs does the CRA refuse?</h2>
    <p>Anything on the ineligible list, even when the distance test is met. The <a href="${LINE}">CRA page</a> and the 2025 T1-M both refuse the following:</p>
    <ul>
        <li>Work done to make the old home more saleable.</li>
        <li>A loss on the sale of the home.</li>
        <li>House-hunting trips before the move, and job-hunting travel in another city.</li>
        <li>The value of items the movers refused, such as plants, frozen food, ammunition, paint and cleaning products.</li>
        <li>Cleaning or repairs so a rented home meets the landlord's standards.</li>
        <li>Replacing personal-use items such as tool sheds, firewood, drapes and carpets.</li>
        <li>Mail forwarding, including Canada Post.</li>
        <li>Transformers or adaptors for appliances.</li>
        <li>Selling costs where you delayed the sale for investment reasons or until the market improved.</li>
        <li>Mortgage default insurance.</li>
    </ul>
    <p>A mobile home is generally not a deductible moving cost. If personal items are inside it when it is moved, you can deduct the cost of moving the home only up to the estimated cost of moving those items separately. The claim also fails, the CRA says, when the new home is not at least 40 kilometres closer, when the employer reimbursed you and that reimbursement is not included in your income, or when you do not have the supporting documents.</p>

    <h2 id="methods">Should you use the simplified method or the detailed method?</h2>
    <p>Whichever is higher for the meals and the driving you can support, and you choose separately in the sense that each method has its own records. The CRA lets you calculate meal expenses and vehicle expenses by the detailed method or the simplified method. Accommodation is the amount you paid. The methods do not apply to the mover's invoice, the commission or the legal bill.</p>
    <p>Under the detailed method you keep every receipt and claim the actual amount spent. For the vehicle, the CRA's <a href="${RATES}">meal and vehicle rates page</a> says detailed vehicle expenses include operating costs (fuel, oil, tires, licence fees, insurance, maintenance and repairs) and ownership costs (depreciation, provincial or territorial tax, and finance charges). You track total kilometres and the kilometres driven for the move, and you claim the portion of the vehicle's costs that those moving kilometres represent. The CRA's own illustration on that page: if you drove 10,000 km in the year and half of that related to the move, you claim half of the vehicle expenses.</p>
    <p>Under the simplified method you do not need a receipt for each meal or each tank of fuel. You still have to be able to show the claim. For meals, that is a flat rate per person. For the vehicle, you multiply the kilometres by the cents-per-kilometre rate for the province or territory where the travel began, and you keep a record of those kilometres. The CRA may still ask for documents. A short trip with receipts below the flat rate can produce a larger simplified claim. A long trip with high fuel prices, or meals above the flat rate, can favour the receipts.</p>

    <h2 id="rates">What are the simplified meal and vehicle rates?</h2>
    <p>For the 2025 tax year the simplified meal rate is $23 per meal, to a maximum of $69 per day per person, sales tax included, in Canadian or US funds. The CRA's <a href="${RATES}">rates page</a> lists that same $23 meal rate and $69 daily maximum for each year from 2020 through 2024, and $17 per meal to a maximum of $51 a day for each year from 2013 through 2019. The page does not publish a 2026 meal rate or a 2026 kilometre table.</p>
    <p>The 2025 vehicle rates, in cents per kilometre, apply to the province or territory where the travel began. On that same page they are 56.5 in Alberta, 59.5 in British Columbia, 56.0 in Manitoba, 59.5 in New Brunswick, 61.5 in Newfoundland and Labrador, 70.0 in the Northwest Territories, 59.5 in Nova Scotia, 70.5 in Nunavut, 62.0 in Ontario, 58.5 in Prince Edward Island, 60.5 in Quebec, 55.5 in Saskatchewan and 70.5 in Yukon. Ontario's rate on the same page is 60.5 cents for 2024 and 62.0 cents for 2025, so the year the travel began changes the simplified vehicle claim. Use the row for the year of the move, not the year you happen to be filing.</p>
    <div class="table-wrapper">
        <table>
            <caption>Simplified vehicle rate for the 2025 tax year, cents per kilometre, by where the travel began (Canada Revenue Agency meal and vehicle rates page)</caption>
            <thead><tr><th>Province or territory</th><th>Cents per kilometre</th></tr></thead>
            <tbody>
                <tr><td>Alberta</td><td>56.5</td></tr>
                <tr><td>British Columbia</td><td>59.5</td></tr>
                <tr><td>Manitoba</td><td>56.0</td></tr>
                <tr><td>New Brunswick</td><td>59.5</td></tr>
                <tr><td>Newfoundland and Labrador</td><td>61.5</td></tr>
                <tr><td>Northwest Territories</td><td>70.0</td></tr>
                <tr><td>Nova Scotia</td><td>59.5</td></tr>
                <tr><td>Nunavut</td><td>70.5</td></tr>
                <tr><td>Ontario</td><td>62.0</td></tr>
                <tr><td>Prince Edward Island</td><td>58.5</td></tr>
                <tr><td>Quebec</td><td>60.5</td></tr>
                <tr><td>Saskatchewan</td><td>55.5</td></tr>
                <tr><td>Yukon</td><td>70.5</td></tr>
            </tbody>
        </table>
    </div>
    <p>These rates are the simplified method the CRA publishes for moving expenses, northern residents deductions and medical travel. Use that table for a personal return.</p>

    <h2 id="employer">What happens if your employer pays for the move?</h2>
    <p>You can claim the expenses only if you include the reimbursement or allowance in your income, or if you subtract it from the expenses. The <a href="${LINE}">CRA page</a> and line 25 of the 2025 T1-M use that exact choice. Line 25 is where you enter a reimbursement or allowance that is not already included in your income. Line 24 minus line 25, not below zero, is your net moving expenses on line 26. The CRA may ask for a letter from the employer saying you were not reimbursed for the expenses you are claiming.</p>
    <p>A payment that the employer has already included on your T4 is not entered again on line 25. Reducing the expenses and also leaving the amount out of income would claim the same dollars twice. If you are not sure whether a moving allowance was included in income, the slip and the employer letter settle it before you file. Our <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is the place to see the slips the CRA already holds.</p>

    <h2 id="limit">How does the income-at-the-new-location limit work?</h2>
    <p>You deduct the lesser of your net moving expenses and your net eligible income at the new location, and you carry the rest forward. On the 2025 T1-M, line 27 repeats line 26. Line 28 is net eligible income. Line 29, which goes to line 21900, is whichever of line 27 or line 28 is less. Line 30, line 27 minus line 28, is the unused amount you can carry forward. It is zero when the income is larger than the expenses.</p>
    <p>For an employee, the 2025 form says line 28 is the amounts on your T4 or T4A slips that relate to the new work location and that you included on line 10100 or line 10400, minus amounts that relate to the new work location and that you claimed on line 20700, line 21200, line 22215, line 22900, line 23100 and line 23200. For a student, line 28 is the scholarships, bursaries, fellowships, research grants or certain prizes that must be included in income. For a self-employed person, the form says to use the net amounts earned at the new work location that are included on line 13500, line 13700, line 13900, line 14100 and line 14300, minus related amounts claimed on line 21200 and line 22200. The CRA's moving-expenses web page describes the self-employed figure more loosely, as the net amounts on line 13499 to line 14300 minus line 21200 and line 22200. Follow the form you are filing. The web page's "usually" wording is the reason to read both.</p>
    <p>The carry-forward can be used in a later year against the same type of income from that new location. It cannot be used against investment income, and it cannot be moved back to a previous year. If you left the new job before the expenses were used up, later income has to be from that same new work location to absorb the balance. A deduction missed on an earlier return is a change request, which our <a href="/blog/change-tax-return-refile-t1-adj/">guide to changing a return</a> separates from a notice of objection.</p>

    <h2 id="worked">What does a simplified claim look like next to a detailed one?</h2>
    <p>In the labelled illustration below, the simplified method produces the larger moving claim, and the income at the new job still caps what you can deduct this year. The flat rates beat modest receipts. The selling costs, not the drive, are most of the total. None of the dollar figures in the illustration are a quote from a mover or a provincial land-transfer schedule. They are example amounts chosen so the arithmetic can be checked.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled 2025 Ontario move that puts the same costs through the simplified method and the detailed method. Simplified meals and driving come to $730.20 for the trip plus $1,672 of temporary living, against $354 and $1,430 on the example receipts. Net expenses are $26,992.20 simplified and $26,374 detailed. With example income of $19,400 at the new job, both claims are capped at $19,400 this year, and the unused balance carries forward.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Jordan's 2025 move, one person, travel began in Ontario</div>
        <p class="example-box">Illustration, not a real file. Jordan's old home is an example 410 kilometres from the new workplace by the shortest public route. The new home is an example 22 kilometres from that workplace. The difference is 388 kilometres, which clears the form's test. Jordan drove an example 760 kilometres on moving day. The 2025 simplified vehicle rate where that travel began, Ontario, is 62.0 cents per kilometre on the CRA rates page. One person, one travel day, one night on the road.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration amounts for Jordan. Receipts and distances are examples. The 62.0 cent Ontario rate and the $69 daily meal maximum are the CRA's 2025 simplified figures.</caption>
                <thead><tr><th>Cost</th><th>Simplified method</th><th>Detailed method</th></tr></thead>
                <tbody>
                    <tr class="example-box"><td>Mover and storage (example invoice)</td><td>$3,600</td><td>$3,600</td></tr>
                    <tr class="example-box"><td>Night on the road (example hotel)</td><td>$190</td><td>$190</td></tr>
                    <tr class="example-box"><td>Vehicle for 760 km</td><td>$471.20</td><td>$118</td></tr>
                    <tr class="example-box"><td>Meals for the travel day</td><td>$69</td><td>$46</td></tr>
                    <tr class="example-box"><td>Lease cancellation (example)</td><td>$800</td><td>$800</td></tr>
                    <tr class="example-box"><td>Licence replacement and utility hook-ups (example)</td><td>$140</td><td>$140</td></tr>
                    <tr class="example-box"><td>Temporary lodging, 8 nights at an example $140</td><td>$1,120</td><td>$1,120</td></tr>
                    <tr class="example-box"><td>Temporary meals, 8 days</td><td>$552</td><td>$310</td></tr>
                    <tr class="example-box"><td>Selling the old home (example commission, legal fees, advertising, mortgage penalty)</td><td>$16,100</td><td>$16,100</td></tr>
                    <tr class="example-box"><td>Buying the new home, because the old one was sold for the move (example legal fees and a transfer tax)</td><td>$3,950</td><td>$3,950</td></tr>
                    <tr class="example-box"><td>Net moving expenses before any employer allowance</td><td>$26,992.20</td><td>$26,374</td></tr>
                </tbody>
            </table>
        </div>
        <p class="example-box">Illustration continued. The simplified vehicle amount is 760 times 62.0 cents, which is $471.20. The simplified travel-day meals use the $69 daily maximum rather than three separate $23 meals, because one person on one day cannot claim more than the maximum. Temporary meals are 8 times $69, which is $552. Eight days is inside the 15-day temporary-living maximum. The selling figure of $16,100 is an example $12,500 commission, $1,450 of legal fees, $350 of advertising and an $1,800 mortgage penalty. The buying figure of $3,950 is an example $1,750 of legal fees and an example $2,200 transfer tax. That transfer tax is not a provincial schedule. It only shows where a title-transfer tax, other than GST/HST, would sit.</p>
        <p class="example-box">Illustration continued. Jordan's example T4 income from the new workplace is $19,400, with no other deductions that relate to that location, so line 28 is $19,400. Line 29 is the lesser amount, $19,400, under either method. The unused simplified balance is $7,592.20. The unused detailed balance is $6,974. The simplified claim is $618.20 higher before the cap, and that entire advantage sits in the carry-forward because the income cap binds either way.</p>
        <p class="example-box">Illustration continued. If the employer paid an example allowance of $4,000 that was not included in income, line 25 subtracts it. Simplified net expenses fall to $22,992.20. The deduction for the year is still $19,400, and the carry-forward falls to $3,592.20. If those same meal receipts during the eight temporary days had been $90 a day, or $720, instead of the example $310, the detailed temporary meals would have beaten the $552 simplified figure by $168. The method is a comparison, not a default.</p>
        <p class="example-box">Illustration, left out on purpose. An example house-hunting weekend of $640 and example staging of $900 are refused. They are left off line 24. GST/HST on the new home is also outside lines 21 and 22.</p>
    </div>
    <p>A student with the same bills and only a small taxable award would be capped at that award, not at employment income. Build line 28 from the income the form names for your situation before you celebrate the total on line 24.</p>

    <h2 id="claim">How do you claim moving expenses on the return?</h2>
    <p>Complete a separate Form T1-M for each move and enter the total of each form's line 29 on line 21900. The form page is on Canada.ca as <a href="${T1M}">T1-M, Moving Expenses Deduction</a>, and the <a href="${T1MPDF}">2025 standard-print PDF</a> is the file that matches the line numbers in this guide. Do not send receipts with the return. Keep them in case the CRA asks. If you are filing electronically or on paper, do not send the documents. If you use EFILE, show the documents to the EFILE service provider.</p>
    <p>Keep the employer's letter if you were not reimbursed, the mover's invoice, the sale statement for the old home, and a note of the kilometres and the dates of temporary lodging. How long to keep records is covered in our <a href="/blog/tax-record-keeping/">tax record-keeping guide</a>, and what a review looks like is covered in the <a href="/blog/cra-audit-guide/">CRA review and audit guide</a>. The <a href="/blog/tax-deduction-checklist/">deduction checklist</a> is the wider scan. This page is the one to open when the move is the item you are checking. Home-office costs after you arrive are a different claim, on Form T777, explained in our <a href="/blog/home-office-expenses-employees-canada/">employee home-office guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a move of less than 40 kilometres be claimed?</h3>
    <p>No. If the new home is not at least 40 kilometres closer by the shortest public route, Form T1-M says you cannot deduct the expenses.</p>
    <h3>Can the real estate commission be claimed?</h3>
    <p>Yes, when it is a cost of selling the old home because of an eligible move. It goes on the selling lines of Form T1-M. A loss on that sale is not deductible.</p>
    <h3>Can land transfer tax on the new home be claimed?</h3>
    <p>Only the taxes for transfer or registration of title, other than GST/HST, and only if you or your spouse or common-law partner sold the old home because of the move. Legal or notary fees on the purchase can be claimed on the same condition. The purchase price cannot.</p>
    <h3>Is the simplified meal rate required?</h3>
    <p>No. Actual meal receipts can be claimed under the detailed method, or the flat rate under the simplified method. For 2025 the flat rate is $23 a meal, to a maximum of $69 a day per person.</p>
    <h3>Can two moves in one year both be claimed?</h3>
    <p>Yes, if each move meets the tests on its own. Complete a separate Form T1-M for each, and add the line 29 amounts onto line 21900.</p>
    <h3>What if the old home sells the next year?</h3>
    <p>Claim the selling costs on the return for the year they are paid. Those costs cannot be carried back to the year of the move. The unused balance from the year of the move still carries forward.</p>
    <h3>Does a moving allowance always reduce the deduction?</h3>
    <p>It reduces the expenses when it is not included in your income. If it is included in your income, you do not also subtract it on line 25.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: Line 21900, Moving expenses</a>, reviewed December 1, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Meal and vehicle rates used to calculate travel expenses</a>, reviewed December 1, 2026</li>
        <li><a href="${T1M}">Canada Revenue Agency: Form T1-M, Moving Expenses Deduction</a>, reviewed December 1, 2026</li>
        <li><a href="${T1MPDF}">Canada Revenue Agency: Form T1-M (2025), Moving Expenses Deduction</a>, reviewed December 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/tax-deductions-employees/">Every tax deduction Canadian employees should claim</a></li>
        <li><a href="/blog/tax-deduction-checklist/">Canadian tax deduction and credit checklist</a></li>
        <li><a href="/blog/home-office-expenses-employees-canada/">Home office expenses for employees</a></li>
        <li><a href="/blog/tax-record-keeping/">Tax record-keeping</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a tax return</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A move is one line. The rest of the return still has to be built around it.</strong></p>
        <p>The Canadian Optimizer Tax Guide covers the deductions and credits most Canadians leave unclaimed, with the lines to put them on, so a large moving claim does not crowd out the rest of the return.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/northern-residents-deductions-canada/">Northern residents deductions: zone A, zone B, and the travel amount</a> &middot; <a href="/blog/tax-deductions-employees/">Every tax deduction Canadian employees should claim</a> &middot; <a href="/blog/tax-deduction-checklist/">Canadian tax deduction and credit checklist</a> &middot; <a href="/blog/missed-tax-credits/">Canadian tax credits people often miss</a> &middot; <a href="/blog/home-office-expenses-employees-canada/">Home office expenses for employees: Form T777</a> &middot; <a href="/blog/cost-of-selling-a-house-canada/">Selling costs when the move is not a work relocation</a> &middot; <a href="/blog/downsizing-home-retirement-canada/">Downsizing in retirement, when the 40 kilometre test is not met</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const movingExpensesDeductionCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'credits-deductions',
  slug: 'moving-expenses-deduction-canada',
  title: 'Moving Expenses Deduction in Canada: The 40 km Rule and What You Can Claim',
  excerpt:
    'Who can deduct moving expenses in Canada, how the 40 kilometre test works, eligible and refused costs, 2025 simplified meal and vehicle rates, employer allowances, and the income limit on line 21900.',
  content,
});
