import { batchFooter, batchPost } from './types';

const D = '2026-11-30';
const HUB = '/category/government-benefits/employment-insurance/';
const OFFER = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html';
const ELIG = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/eligibility.html';
const APPLY = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/apply.html';
const AFTER = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/after-applying.html';
const SPECIAL = 'https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/special-circumstances.html';
const MIE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const MAX2027 = 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2027-maximum-insurable-earnings.html';
const QPIP = 'https://www.quebec.ca/en/family-and-support-for-individuals/pregnancy-parenthood/financial-support-pregnant-women-families/quebec-parental-insurance-plan';

const disclaimer = `General education, not tax, employment or benefits advice. Rates, week limits, the 2026 and 2027 maximum insurable earnings, the 2027 weekly maximums and the waiting-period rules come from Service Canada, Employment and Social Development Canada and the Canada Revenue Agency, read on November 30, 2026. The dollar tables use labelled example weekly earnings, and they assume those earnings are the average insurable weekly earnings Service Canada would use. A real claim uses your best weeks and your record of employment. Quebec parental benefits are a different program; this page does not state Quebec amounts. Confirm the choice with Service Canada before a week of parental benefits is paid, because the option cannot be switched after that.`;

const content = `<div class="container">

    <div class="hook">
        The parental-benefit choice is a weekly amount and a number of weeks, and the longer option is not a larger cheque stretched out. <span class="highlight">Standard pays 55% for fewer weeks. Extended pays 33% for more weeks. In 2026 those rates stop at $729 and $437. For claims that start on or after December 27, 2026, the caps rise to $749 and $449.</span> This comparison, in our <a href="${HUB}">employment insurance hub</a>, puts both options in total dollars at the same earnings.
    </div>

    <p>Outside Quebec, maternity benefits and standard parental benefits pay 55% of average insurable weekly earnings, and extended parental benefits pay 33%. Service Canada caps those 2026 rates at $729 a week and $437 a week, and claims that begin on or after December 27, 2026 get the new maximums of $749 and $449. One parent can take 35 weeks at the higher rate or 61 weeks at the lower rate, and the choice cannot be changed once a parental week is paid.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Maternity is up to 15 weeks at 55%, only for the person who gives birth, and it is the same rate whether parental benefits are standard or extended.</li>
            <li>Standard parental benefits are up to 35 weeks for one parent, or 40 weeks if parents share, at 55% and a 2026 maximum of $729 a week.</li>
            <li>Extended parental benefits are up to 61 weeks for one parent, or 69 weeks if parents share, at 33% and a 2026 maximum of $437 a week.</li>
            <li>At every earnings level below the maximum, extended pays less in total than a full 35 weeks of standard until about 58.33 weeks of extended have been paid. Taking all 61 weeks pays more in total than taking all 35, and much less each week.</li>
            <li>For claims beginning on or after December 27, 2026, the weekly maximums rise to $749 for maternity and standard parental benefits and $449 for extended, because the 2027 maximum insurable earnings are $70,800.</li>
            <li>Parents who share must pick the same option. The extra 5 standard weeks, or 8 extended weeks, are for the other parent. Quebec residents claim the Québec Parental Insurance Plan instead of these EI benefits.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#difference">The two options</a></li>
            <li><a href="#weekly">The 2026 weekly amount</a></li>
            <li><a href="#max-2027">The 2027 maximums</a></li>
            <li><a href="#totals">Total dollars at example earnings</a></li>
            <li><a href="#breakeven">When extended pays less</a></li>
            <li><a href="#share">Sharing weeks</a></li>
            <li><a href="#maternity">Maternity on top</a></li>
            <li><a href="#waiting">The waiting period</a></li>
            <li><a href="#switch">Changing your mind</a></li>
            <li><a href="#qualify">Who qualifies, and the window</a></li>
            <li><a href="#quebec">Quebec</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="difference">What is the difference between standard and extended parental benefits?</h2>
    <p>Standard pays a higher share of earnings for fewer weeks. Extended pays a lower share for more weeks. <a href="${OFFER}">Service Canada's maternity and parental page</a> prints both options on one table. The <a href="${AMOUNT}">benefit-amount page</a> is where those weekly maximums are dated to 2026.</p>
    <div class="table-wrapper">
        <table>
            <caption>Maternity and parental benefits, as Service Canada states them</caption>
            <thead>
                <tr><th>Benefit</th><th>Weeks</th><th>Rate</th><th>2026 weekly maximum</th></tr>
            </thead>
            <tbody>
                <tr><td>Maternity, for the person giving birth</td><td>Up to 15. Cannot be shared.</td><td>55%</td><td>$729</td></tr>
                <tr><td>Standard parental</td><td>Up to 40 can be shared. One parent cannot receive more than 35.</td><td>55%</td><td>$729</td></tr>
                <tr><td>Extended parental</td><td>Up to 69 can be shared. One parent cannot receive more than 61.</td><td>33%</td><td>$437</td></tr>
            </tbody>
        </table>
    </div>
    <p>The choice is made on the claim, and every parent who shares the leave must choose the same option. Weeks can be taken at the same time or one after another. They do not all have to be consecutive, but they have to fall inside a fixed window: 52 weeks for standard, counted as 12 months on the page, and 78 weeks for extended, counted as 18 months. The window starts the week of the child's birth, or the week the child is placed for adoption. How regular benefits differ from these special benefits, and how other income is treated on a claim, is the <a href="/blog/employment-insurance-benefits-canada/">employment insurance guide</a>. This page is only the standard-versus-extended decision.</p>

    <h2 id="weekly">How is the weekly amount calculated in 2026?</h2>
    <p>Service Canada multiplies average insurable weekly earnings by 55% for maternity and standard parental benefits, or by 33% for extended parental benefits, and then applies the weekly maximum. The <a href="${AMOUNT}">benefit-amount page</a> says the 2026 maximum is $729 a week at 55% and $437 a week at 33%. The average comes from your best weeks: the highest-paid weeks in the period, and the number of those weeks is 14 to 22 depending on the unemployment rate where you live. Insurable earnings are wages, tips, bonuses, commissions and the other kinds of pay the CRA treats as insurable.</p>
    <p>The ceiling on those earnings for 2026 is the maximum insurable earnings of $68,900, from the <a href="${MIE}">CRA's EI premium rates and maximums page</a>. Dividing $68,900 by 52 gives $1,325 of insurable earnings in a week at that ceiling. Fifty-five percent of $1,325 is $728.75. Thirty-three percent of $1,325 is $437.25. Those two products are our arithmetic. Service Canada states the weekly maximums claimants actually see as $729 and $437. The total-dollar tables later in this page use $729 and $437 whenever the example reaches the ceiling, and they use the exact 55% and 33% when the example sits below it.</p>
    <p>An employer top-up is extra money from the employer, not from EI. The benefit-amount page says to ask the employer whether one exists. This page does not assign a top-up percentage, because Service Canada does not publish one. A family supplement can raise the EI payment itself when annual net family income is $25,921 or less, there is at least one child under 18, and you or your spouse receive the Canada child benefit. Service Canada adds it automatically and says the total weekly amount cannot exceed $729. The supplement's own dollar formula is not printed on that page, so it is not estimated here.</p>

    <h2 id="max-2027">What changes for claims that start on or after December 27, 2026?</h2>
    <p>The weekly caps go up. <a href="${MAX2027}">Employment and Social Development Canada's notice on 2027 maximum insurable earnings</a> says that for claims beginning on or after December 27, 2026, the maximum weekly benefit is $749, up from $729, and the extended parental maximum is $449, up from $437. The rates themselves stay at 55% and 33%. Only parents whose earnings reach the ceiling see a bigger cheque.</p>
    <div class="table-wrapper">
        <table>
            <caption>Weekly maximums by claim start date (ESDC and Service Canada)</caption>
            <thead>
                <tr><th></th><th>Claims starting in 2026</th><th>Claims starting on or after December 27, 2026</th></tr>
            </thead>
            <tbody>
                <tr><td>Maximum insurable earnings</td><td>$68,900</td><td>$70,800</td></tr>
                <tr><td>Maternity and standard parental, 55%</td><td>$729</td><td>$749</td></tr>
                <tr><td>Extended parental, 33%</td><td>$437</td><td>$449</td></tr>
            </tbody>
        </table>
    </div>
    <p>To reach the new cap, average insurable weekly earnings have to be about $1,361.54, which is $70,800 divided by 52 (our division). At the 2027 maximums, 35 standard weeks total $26,215 and 61 extended weeks total $27,389, so using every extended week pays $1,174 more. The same 35 weeks on extended pay $15,715, which is $10,500 less than standard. Fifteen maternity weeks at $749 are $11,235. Those totals are our multiplication of the published maximums. The break-even is 35 times $749, divided by $449, which is 58.39 weeks, the same answer as in 2026 to within a day. A parent who is under the cap gets the same weekly amount on either side of the date, because the benefit is still 55% or 33% of their own average earnings.</p>

    <h2 id="totals">What do the two options pay in total at example earnings?</h2>
    <p>At an example of $1,000 of average insurable weekly earnings, 35 weeks of standard parental benefits pay $19,250 and 61 weeks of extended parental benefits pay $20,130. Extended pays about $880 more in total if every extended week is taken, and $7,700 less if both options are taken for 35 weeks. The weekly earnings below are examples. The totals are our multiplication of the published rates and week limits.</p>
    <p class="did-you-know" data-info-gain>At an example of $1,000 a week of insurable earnings, 35 weeks of standard parental benefits total $19,250 and 61 weeks of extended total $20,130. Below the 2026 maximum, extended pays less in total than a full standard claim until 58.33 weeks, and taking all 61 weeks pays more in total than taking all 35, at every salary under the cap and at the published maximums.</p>
    <p>The assumption under every row: average insurable weekly earnings equal the figure in the first column, every one of those dollars is insurable, and the claim pays the full week count with no earnings during the leave. A real file uses 14 to 22 best weeks, so a year with uneven pay will not match a flat salary divided by 52. Two of the rows are examples we chose because they divide evenly. $800 a week is $41,600 over 52 weeks. $1,000 a week is $52,000 over 52 weeks. The third row is not an example salary. It is the 2026 maximum Service Canada publishes, $729 and $437, which sits on the CRA's $68,900 ceiling.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: parental benefits only, one parent, full weeks available (our calculation)</caption>
            <thead>
                <tr><th>Average insurable weekly earnings</th><th>Standard week</th><th>35 standard weeks</th><th>Extended week</th><th>61 extended weeks</th></tr>
            </thead>
            <tbody>
                <tr><td>$800 (example)</td><td>$440</td><td>$15,400</td><td>$264</td><td>$16,104</td></tr>
                <tr class="highlight-row"><td>$1,000 (example)</td><td>$550</td><td>$19,250</td><td>$330</td><td>$20,130</td></tr>
                <tr><td>2026 maximum</td><td>$729</td><td>$25,515</td><td>$437</td><td>$26,657</td></tr>
                <tr><td>2027 maximum (claims from December 27, 2026)</td><td>$749</td><td>$26,215</td><td>$449</td><td>$27,389</td></tr>
            </tbody>
        </table>
    </div>
    <p>At the example of $800, the standard week is 55% of $800, which is $440, and 35 weeks is $15,400. The extended week is 33% of $800, which is $264, and 61 weeks is $16,104. Extended pays $704 more if the parent uses every week. At $1,000 the same steps are $550 and $19,250 against $330 and $20,130, a difference of $880. At the published maximum, 35 weeks at $729 is $25,515 and 61 weeks at $437 is $26,657, a difference of $1,142. In all three rows, using the entire extended entitlement pays more in total than using the entire standard entitlement. The weekly deposit is far smaller.</p>
    <p>The comparison that matches how many families actually decide is the same number of weeks. If the leave will last 35 parental weeks either way, extended pays 33% instead of 55% for each of those weeks.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: the same 35 parental weeks on each option (our calculation)</caption>
            <thead>
                <tr><th>Average insurable weekly earnings</th><th>35 weeks standard</th><th>35 weeks extended</th><th>Extended pays less by</th></tr>
            </thead>
            <tbody>
                <tr><td>$800 (example)</td><td>$15,400</td><td>$9,240</td><td>$6,160</td></tr>
                <tr><td>$1,000 (example)</td><td>$19,250</td><td>$11,550</td><td>$7,700</td></tr>
                <tr><td>2026 maximum</td><td>$25,515</td><td>$15,295</td><td>$10,220</td></tr>
            </tbody>
        </table>
    </div>
    <p>Below the ceiling, 33% divided by 55% is 60%, so 35 weeks of extended is exactly 60% of 35 weeks of standard. The $6,160 and $7,700 gaps are that 40% shortfall. At the published maximums the ratio is $437 divided by $729, which is slightly under 60%, and the gap on 35 weeks is $10,220. A household that will be back at work around the 35-week mark gives up that gap by choosing extended, and does not collect the later weeks that would have narrowed it.</p>

    <h2 id="breakeven">When does extended pay less in total?</h2>
    <p>Extended pays less in total than a full 35-week standard claim until the extended weeks pass a break-even count, and that count does not depend on salary below the maximum. Divide 35 weeks times 55% by 33%. The result is 58.33 weeks. Our calculation is 35 × 0.55 / 0.33, which is 58.333... weeks, printed here as 58.33. At the example of $800, $15,400 divided by the $264 extended week is the same 58.33 weeks. At $1,000, $19,250 divided by $330 is 58.33 weeks again. Every salary under the cap has the same break-even week because both options are a fixed share of the same earnings.</p>
    <p>At the published maximums the shares are no longer exactly 55% and 33% of one identical base, because Service Canada states $729 and $437 rather than the $728.75 and $437.25 our division of $68,900 produced. The break-even there is 35 times $729, divided by $437, which is 58.39 weeks when rounded to two decimals. Past that week, each additional extended week is money the standard option has already stopped paying. By week 61, extended is ahead on the total in every row of the first table: by $704 at the $800 example, by $880 at the $1,000 example, and by $1,142 at the 2026 maximum.</p>
    <p>That is the decision in one sentence. If the parent will stop parental benefits before roughly 58 weeks, standard pays more in total at every earnings level in these tables, and it pays a larger amount each week. If the parent will use close to 61 weeks, extended pays a bit more in total and a much smaller amount each week. The weekly amount is what has to cover the household's bills during the leave. The total is what the claim pays before the parent is back at full earnings. An emergency fund sized to the smaller weekly amount is a different problem from an emergency fund sized to a layoff. The calculator that uses EI as an input is the <a href="/blog/emergency-fund-calculator-canada/">emergency fund calculator</a>.</p>

    <h2 id="share">How do parents share the weeks?</h2>
    <p>Sharing raises the combined maximum by 5 weeks on standard and by 8 weeks on extended, and one parent still cannot take more than 35 or 61. <a href="${APPLY}">The application page</a> calls the extra weeks use-it-or-lose-it: if they are taken, only the other parent can take them. Combined, standard parental benefits can cover 40 weeks and extended can cover 69. Each parent files their own application, and both must select the same option. They may be paid in the same weeks or in sequence.</p>
    <p>At the example of $1,000 a week, 40 standard weeks at $550 total $22,000 and 69 extended weeks at $330 total $22,770. At the 2026 maximum, 40 weeks at $729 total $29,160 and 69 weeks at $437 total $30,153. Using every shared extended week pays somewhat more in total than using every shared standard week. The weekly amount is still the lower rate. Weeks the second parent does not take are not paid to the first.</p>

    <h2 id="maternity">How do maternity benefits fit with either choice?</h2>
    <p>Maternity is up to 15 weeks at 55%, to the same $729 maximum, and it does not drop to 33% when the parents choose extended parental benefits. Only the person who is pregnant or has given birth can receive it, and it cannot be shared. Service Canada says that person may also receive parental benefits, and that you can apply for both at once. Add the maternity weeks on top of the parental totals when the person giving birth takes both.</p>
    <p>At the example of $1,000 a week, 15 maternity weeks at $550 are $8,250. A birth parent who then takes the full 35 standard parental weeks receives $8,250 plus $19,250, which is $27,500. The same parent who takes the full 61 extended parental weeks receives $8,250 plus $20,130, which is $28,380. At the 2026 maximum, 15 weeks at $729 is $10,935. Added to 35 standard weeks that is $36,450. Added to 61 extended weeks that is $37,592. Maternity is identical on both sides, so it does not change which parental option pays more. It does change the cash the birth parent receives, and it uses the higher rate even when the parental weeks that follow are extended.</p>
    <p>Maternity can start as early as 12 weeks before the due date or the birth. It cannot be paid more than 17 weeks after the due date or the birth, whichever is later. The maximum remains 15 weeks inside that window. The <a href="${ELIG}">eligibility page</a> states both ends of the window.</p>

    <h2 id="waiting">What is the waiting period?</h2>
    <p>There is one unpaid week before benefits start, and it is served once. <a href="${AFTER}">The after-you-apply page</a> calls that week the waiting period and compares it to a deductible. A claim for both maternity and parental benefits serves it only once. If parents share parental benefits for the same child, only one parent serves it. The first payment arrives about 28 days after you apply, if you are eligible and the file is complete.</p>
    <p>The waiting period is not an extra week of benefits you can collect by some other route. It is a week in the claim for which EI pays nothing. Budget it as a week of no EI deposit at the start, on top of whatever the employer pays, or does not pay, for that week. The page also says temporary measures will improve access to EI and points to a separate notice. This article does not restate those measures. The rates and weeks here are the ones printed on the maternity and parental pages.</p>

    <h2 id="switch">Can you switch after payments start?</h2>
    <p>No. Once a week of parental benefits has been paid to you, or to the other parent when the benefits are shared, the option is fixed. <a href="${OFFER}">Service Canada</a> says this in the overview, and the <a href="${SPECIAL}">special-circumstances page</a> repeats it. You can still change how many weeks you ask for, as long as you stay inside the maximum for the option already chosen. That is a different decision from flipping 55% to 33% after the first deposit.</p>
    <p>The practical consequence is to run the totals before anyone in the household is paid a parental week. A birth parent who starts maternity has not yet locked the parental option. The lock happens when a parental week is paid. If two parents will share, they need the same choice on both applications before that first parental payment, because a payment to either parent locks both. If the two applications name different options, the <a href="${APPLY}">apply page</a> says the choice on the first application received is the one used for every parent.</p>

    <h2 id="qualify">Who qualifies, and when do the weeks have to be used?</h2>
    <p>You need 600 insured hours in the 52 weeks before the claim, or since the last claim if that is shorter, and your regular weekly earnings have to have fallen by more than 40% for at least one week. The <a href="${ELIG}">eligibility page</a> lists those tests, along with pregnancy or a recent birth for maternity, and caring for a newborn or a newly adopted child for parental benefits. The page says to apply and let Service Canada decide. It also says a claim in the past 52 weeks may mean you cannot receive the full number of weeks, and that enough new hours can start a fresh claim.</p>
    <p>Apply as soon as you stop working. The <a href="${APPLY}">application page</a> says that waiting more than 4 weeks after your last day may cost you benefits. You do not need every document in hand to submit. The record of employment can follow. Parental weeks, standard or extended, must be taken inside the 52-week or 78-week window already described. The pages do not say that unused standard weeks convert into extended weeks. Each option stays inside its own window, and the option is fixed once a parental week is paid.</p>
    <p>A few situations change what is available, and they are easy to get wrong. The <a href="${SPECIAL}">special-circumstances page</a> says a multiple birth or adopting more than one child at the same time does not add weeks. A surrogate can receive maternity benefits and cannot receive parental benefits. If a pregnancy ends before week 20, sickness benefits could be available. If it ends in week 20 or later, maternity benefits could be available. Parental benefits are not available in either case. If a child dies, maternity of up to 15 weeks can still be paid, and parental benefits are not available. If parental benefits were already being paid, they stop as of the week following the death. None of those outcomes is something to calculate from this table. They are reasons to call Service Canada and, where the page itself says so, to tell them promptly so the file can be adjusted.</p>
    <p>EI paid during a parental year is income on the return that follows, and a lower income year often changes the next Canada child benefit payment. This page does not estimate that tax or that benefit. The interaction is the point of the <a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit guide</a> and of <a href="/blog/why-did-my-ccb-change/">why a payment changes in July</a>. Family credits in a year when one salary has been replaced by benefits are covered in <a href="/blog/tax-tips-families/">family tax tips</a>. Where EI sits among the other federal tests is the <a href="/blog/government-benefits-stacking-map-canada/">benefits stacking map</a>.</p>

    <h2 id="quebec">What does Quebec pay instead?</h2>
    <p>Quebec residents do not receive EI maternity or EI parental benefits. <a href="${OFFER}">Service Canada</a> says the province provides maternity, paternity, parental and adoption benefits, and it points to the Québec Parental Insurance Plan. The <a href="${QPIP}">Quebec plan's overview</a>, read the same day, describes benefits for pregnancy or childbirth, for adoption, and for surrogacy, and it links to a simulator. That overview does not print rates or week counts. This page does not invent them. A Quebec worker who wants the standard-versus-extended comparison has to run it on the provincial plan, not on the EI table above.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is extended parental leave more money overall?</h3>
    <p>Only if most of the extra weeks are actually taken. At an example of $1,000 a week, 61 extended weeks pay $20,130 and 35 standard weeks pay $19,250. The same 35 weeks on extended pay $11,550. Below the 2026 maximum, extended pays less in total than a full standard claim until 58.33 weeks.</p>
    <h3>What is the weekly maximum in 2026?</h3>
    <p>Service Canada states $729 a week for maternity and standard parental benefits, and $437 a week for extended parental benefits. The CRA's maximum insurable earnings for 2026 are $68,900. Dividing that ceiling by 52 gives $1,325, and 55% and 33% of $1,325 are $728.75 and $437.25, which are our figures. The amounts Service Canada pays at the ceiling are the $729 and $437 it prints.</p>
    <h3>What is the maximum weekly amount for 2027?</h3>
    <p>For claims beginning on or after December 27, 2026, Employment and Social Development Canada sets the maximum at $749 a week for maternity and standard parental benefits and $449 a week for extended parental benefits. The 2027 maximum insurable earnings are $70,800.</p>
    <h3>Can one parent take all the shared weeks?</h3>
    <p>No. One parent cannot receive more than 35 weeks of standard or 61 weeks of extended. The other 5 standard weeks, or 8 extended weeks, can only be taken by another parent. If nobody takes them, they are not paid.</p>
    <h3>Does choosing extended reduce the maternity weeks?</h3>
    <p>No. Maternity stays at up to 15 weeks and at 55%, with the $729 maximum, whether the parental benefits that follow are standard or extended. Extended changes only the parental weeks.</p>
    <h3>Can the family switch to standard after trying extended?</h3>
    <p>Not after a week of parental benefits has been paid to either parent. The number of weeks inside the chosen option can still be changed, up to that option's maximum. Decide before the first parental payment.</p>
    <h3>Do these amounts apply in Quebec?</h3>
    <p>No. Quebec pays maternity, paternity, parental and adoption benefits through the Québec Parental Insurance Plan. The provincial overview read for this article does not print the rates, so none are stated here.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OFFER}">Service Canada: EI maternity and parental benefits, what these benefits offer</a>, reviewed November 30, 2026</li>
        <li><a href="${AMOUNT}">Service Canada: EI maternity and parental benefits, how much you could receive</a>, reviewed November 30, 2026</li>
        <li><a href="${ELIG}">Service Canada: EI maternity and parental benefits, eligibility</a>, reviewed November 30, 2026</li>
        <li><a href="${APPLY}">Service Canada: EI maternity and parental benefits, apply</a>, reviewed November 30, 2026</li>
        <li><a href="${AFTER}">Service Canada: EI maternity and parental benefits, after you apply</a>, reviewed November 30, 2026</li>
        <li><a href="${SPECIAL}">Service Canada: EI maternity and parental benefits, special circumstances</a>, reviewed November 30, 2026</li>
        <li><a href="${MIE}">Canada Revenue Agency: EI premium rates and maximums, including 2026 and 2027 maximum insurable earnings</a>, reviewed November 30, 2026</li>
        <li><a href="${MAX2027}">Employment and Social Development Canada: important notice about maximum insurable earnings for 2027 ($749 and $449 for claims beginning on or after December 27, 2026)</a>, reviewed November 30, 2026</li>
        <li><a href="${QPIP}">Gouvernement du Québec: Québec Parental Insurance Plan overview</a>, reviewed November 30, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/employment-insurance-benefits-canada/">Employment insurance</a> — regular benefits, other special benefits, and income while on claim.</li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit</a> — why a lower-income parental year can change the next payment.</li>
        <li><a href="/blog/why-did-my-ccb-change/">Why a Canada Child Benefit payment changes</a> — the July reset after a year of benefits.</li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a> — sizing cash to an EI-sized income.</li>
        <li><a href="/blog/tax-tips-families/">Family tax tips</a> — the return in a year when a salary became benefits.</li>
        <li><a href="/blog/government-benefits-stacking-map-canada/">Benefits stacking map</a> — which other test a parental year bumps into.</li>
    </ul>

    <div class="cta-section">
        <p><strong>Parental benefits are one payment in a year that also changes the return.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much and how to apply for each major federal benefit, so none of them is left unclaimed.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4e-slip-explained-canada/">T4E slip: taxes on EI benefits and repayments</a> &middot; <a href="/blog/ei-sickness-benefits-canada/">EI sickness benefits: eligibility, weeks and how to apply</a> &middot; <a href="/blog/ei-caregiving-benefits-canada/">EI caregiving benefits: compassionate care vs family caregiver</a> &middot; <a href="/blog/ei-working-while-on-claim-canada/">Working while on EI: how earnings reduce your benefits</a> &middot; <a href="/blog/record-of-employment-roe-canada/">Record of employment: what it is and what to do if it is wrong</a> &middot; <a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment: what you may owe</a> &middot; <a href="/blog/maternity-parental-job-protected-leave-canada/">Job-protected maternity and parental leave</a></p>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/ei-biweekly-reports-canada/">EI biweekly reports</a></li>
        <li><a href="/blog/ei-outside-canada-travel/">EI while travelling outside Canada</a></li>
        <li><a href="/blog/combining-ei-benefits-canada/">Combining EI benefits</a></li>
    </ul>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const maternityParentalBenefitsStandardVsExtendedPost = {
  ...batchPost({
    date: D,
    category: 'Government Benefits',
    categorySlug: 'government-benefits',
    subcategory: 'employment-insurance',
    slug: 'maternity-parental-benefits-standard-vs-extended',
    title: 'EI Maternity and Parental Benefits: Standard vs Extended',
    excerpt:
      'Standard parental benefits pay 55% for up to 35 weeks; extended pays 33% for up to 61. The weekly caps are $729 and $437 in 2026 and $749 and $449 for claims from December 27, 2026. Worked totals show which pays more.',
    content,
  }),
  youtubeId: 'MO3-HZzE8vw',
  youtubeTitle: 'Standard vs Extended Parental Leave: Which Pays More?',
  youtubeUploadDate: '2026-12-03T09:24:29-05:00',
  youtubeDuration: 'PT5M39S',
};
