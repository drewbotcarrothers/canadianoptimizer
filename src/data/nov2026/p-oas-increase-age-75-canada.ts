import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html';
const AMT = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html';
const RECOV = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';
const WHEN = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html';

const disclaimer = `General education, not tax or benefits advice. The 10% increase, the October to December 2026 maximums, the indexation percentages and the recovery-tax thresholds come from Service Canada pages read on December 3, 2026. Dollar amounts for January to March 2027 are not on those pages. The twelve-month column, the gaps between the age bands, and the 15% products are our arithmetic on published figures. The 20-year partial-pension lines are an illustration using the published 1/40 example, not a second Service Canada table and not a quote of a payment. Confirm the monthly amount on the decision letter or in My Service Canada Account.`;

const content = `<div class="container">

    <div class="hook">
        Old Age Security gets larger the month after a 75th birthday, and that step is not a form you send in. <span class="highlight">For October to December 2026 the <a href="${PAY}">payment page</a> maxes a full pension at $762.50 a month before 75 and $838.75 after.</span> How that step works, and what it does to the recovery tax, is in our <a href="${HUB}">CPP, OAS and GIS hub</a>.
    </div>

    <p>Old Age Security rises by 10% in the month following your 75th birthday, and the <a href="${AMT}">amount page</a> calls that increase automatic. For October to December 2026 the maximum full pension on the <a href="${PAY}">payment page</a> is $762.50 a month at ages 65 to 74 and $838.75 at 75 and over. Deferral is a separate increase. Dollar amounts for January to March 2027 are not published.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${AMT}">amount page</a> gives an automatic 10% increase of the pension in the month following the 75th birthday. The <a href="${PAY}">payment page</a> dates the permanent 10% rise for seniors aged 75 and over to July 2022.</li>
            <li>On the <a href="${PAY}">payment page</a>, October to December 2026 full maximums are $762.50 a month at 65 to 74 and $838.75 at 75 and over. Ten percent of $762.50 is $76.25, and adding that to $762.50 lands on $838.75.</li>
            <li>The same <a href="${PAY}">payment page</a> says benefits will rise 0.4% for January to March 2027. It does not print those dollar maximums.</li>
            <li>The <a href="${AMT}">amount page</a> says the 10% does not change the Guaranteed Income Supplement amount. It also does not replace the 0.6% a month deferral on the <a href="${WHEN}">when-to-start page</a>, which stops at age 70.</li>
            <li>A higher pension means a higher income before the 15% recovery tax takes the whole cheque. For 2026 income the <a href="${RECOV}">recovery tax page</a> puts full repayment at $155,320 from 65 to 74 and at $161,320 at 75 and over.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the 10% is</a></li>
            <li><a href="#quarter">This quarter's maximums</a></li>
            <li><a href="#year">A full year at this quarter's rates</a></li>
            <li><a href="#index">How indexation moves the cheque</a></li>
            <li><a href="#apply">Applying, and GIS</a></li>
            <li><a href="#defer">Deferral and the 10%</a></li>
            <li><a href="#recovery">The 15% recovery tax at 75</a></li>
            <li><a href="#partial">A partial pension</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the OAS increase at 75?</h2>
    <p>It is a permanent 10% rise in the Old Age Security pension for people aged 75 and over, and it is already built into the quarterly maximum. The <a href="${PAY}">payment page</a> says that in July 2022 the pension was permanently increased by 10% for seniors aged 75 and over. The <a href="${AMT}">amount page</a> says you will get an automatic 10% increase of your OAS pension the month following your 75th birthday. Read together, the rise is not a one-time bonus and it is not a program you enrol in at 75. It is part of the pension, and it starts the month after that birthday.</p>
    <p>The amount page lists the things that change the payment: the age you start, whether you are over 75 and eligible for the increased pension, your net income, and residence in Canada. Being over 75 is its own line, separate from the age you chose to start. Someone who started at 65 and someone who started later are both described as receiving an increase of the pension they have, the month following the 75th birthday. The page does not print a different percentage for a deferred pension. It prints 10%.</p>
    <p>The pension is taxable. The payment page says it is considered taxable income and is subject to a recovery tax if individual net annual income is higher than the net world income threshold for the year, and it prints $93,454 for 2025. The recovery tax is the subject of a later section. It is not a reason the 10% fails to be added. The larger pension is added first. The recovery tax, if income is high enough, takes some or all of it back afterwards.</p>

    <h2 id="quarter">What are the OAS maximums for the quarter in effect now?</h2>
    <p>For October to December 2026, the <a href="${PAY}">payment page</a> lists a maximum of $762.50 a month at ages 65 to 74, if 2025 net world income is less than $152,062, and a maximum of $838.75 a month at 75 and over, if 2025 net world income is less than $157,923. The <a href="${AMT}">amount page</a> repeats those four figures and says the maximum amounts are not guaranteed. The actual pension can differ with age, income, and years lived in Canada.</p>
    <div class="table-wrapper">
        <table>
            <caption>Full Old Age Security pension, October to December 2026, from the payment page. The twelve-month column and the difference row are our arithmetic, not a second published table.</caption>
            <thead>
                <tr><th>Age</th><th>2025 net world income must be</th><th>Maximum monthly payment</th><th>Twelve times that month</th></tr>
            </thead>
            <tbody>
                <tr><td>65 to 74</td><td>Less than $152,062</td><td>$762.50</td><td>$9,150</td></tr>
                <tr><td>75 and over</td><td>Less than $157,923</td><td>$838.75</td><td>$10,065</td></tr>
                <tr><td>Difference</td><td>$5,861</td><td>$76.25</td><td>$915</td></tr>
            </tbody>
        </table>
    </div>
    <p>Ten percent of $762.50 is $76.25. Adding $76.25 to $762.50 produces $838.75. The two monthly maximums on the page are already 10% apart. Twelve times $762.50 is $9,150. Twelve times $838.75 is $10,065. The annual gap is $915, which is also twelve times $76.25. None of those products is a cheque Service Canada has promised for a whole year. The payment page reviews amounts in January, April, July and October. A year that crosses a review will not be twelve copies of October.</p>
    <p>Do not use the maximum table for a partial pension. The payment page says that if you lived in Canada for at least 10 years but less than 40 years after age 18, you receive a partial pension, and you should not use the tables to determine the payment. The $762.50 and the $838.75 are full-pension ceilings for this quarter. A shorter residence record is a fraction of the full pension. That fraction is below.</p>
    <p>The next quarter's dollars are not on the page. The payment page says OAS benefits will increase by 0.4% for January to March 2027. It prints the percentage. It does not print the January maximum at 65 to 74 or at 75 and over. Those amounts are not published on the page read for this article. Budget the October to December figures for a payment that arrives in this quarter, and wait for the next table before treating 0.4% as a dollar.</p>

    <h2 id="year">What does a full year at these rates look like, and what does that do to the recovery tax?</h2>
    <p>A year paid entirely at the October to December 2026 maximum would be $9,150 from 65 to 74 and $10,065 from 75 on, a difference of $915. The recovery tax does not use that $915 as its own line. It uses income thresholds. The <a href="${RECOV}">recovery tax page</a> sets full repayment of a 2025-income pension at $152,062 from 65 to 74 and at $157,923 at 75 and over, for the period July 2026 to June 2027. Those are the same two income figures the payment page prints beside this quarter's maximums. The gap between them is $5,861. At the page's 15% rate, 15% of $5,861 is $879.15.</p>
    <p class="did-you-know" data-info-gain>Twelve times the October to December 2026 maximum is $9,150 a year at ages 65 to 74 and $10,065 at 75 and over, a gap of $915. The 2025 full-repayment incomes differ by $5,861, and 15% of that gap is $879.15. The 2026 full-repayment incomes differ by $6,000, and 15% of that gap is $900. Those products are our arithmetic on the recovery tax page and the payment page. A real year is not twelve copies of this quarter, so $915 is not the extra pension the recovery tax is written against.</p>
    <p>The 2026 income year is a different recovery period. The recovery tax page lists July 2027 to June 2028 against 2026 income, with a minimum of $95,323, full repayment at $155,320 from 65 to 74, and full repayment at $161,320 at 75 and over. A footnote says that from January to September those amounts are estimates based on maximum OAS, and from October to December they are final. The gap between $161,320 and $155,320 is $6,000. Fifteen percent of $6,000 is $900. The minimum threshold itself does not change at 75. Both ages use $95,323 for 2026 income and $93,454 for 2025 income. Only the top of the band, where the pension is fully repaid, sits higher at 75, because the pension being repaid is larger.</p>
    <p>Why $879.15 is not $915, and why $900 is not $915 either: the recovery period July 2026 to June 2027 covers more than the October to December 2026 quarter, and July 2027 to June 2028 has not started. Each period's full-repayment line is the income that recovers the pension payable in that period, not twelve times whatever maximum happens to be on the board in December 2026. This page does not invent a blended annual pension to force the two gaps to match. The recovery tax page is the authority for the income at which the pension is fully repaid. The $915 column is only what this quarter's maximum would add up to if it never changed.</p>

    <h2 id="index">How does OAS indexation work?</h2>
    <p>The amount is reviewed four times a year, and it does not go down when prices fall. The <a href="${PAY}">payment page</a> says amounts are reviewed each January, April, July and October so they reflect cost-of-living increases measured by the Consumer Price Index. Monthly rates increase if the cost of living goes up. They do not decrease if the cost of living goes down. The <a href="${AMT}">amount page</a> says the same thing in shorter form: each January, April, July and October, pension amounts are increased to reflect any increases in the cost of living, and they do not decrease if the cost of living goes down.</p>
    <p>The October to December 2026 increase is 1.4%. The payment page says that is the change from the previous quarter, and that it is 3.0% over the past year, from October 2025 to October 2026. The page shows the arithmetic it used. The average index for May, June and July 2026 is 169.5. The average for the last three-month period that had already produced an increase, February, March and April 2026, is 167.1. The page says the increase is 169.5 minus 167.1, divided by 167.1, and states the result as 1.4%. This article does not replace that stated 1.4% with a longer decimal.</p>
    <p>The following quarter is already announced as a percentage and not as dollars. Benefits will increase by 0.4% for January to March 2027, which the page says is 3.1% from January 2026 to January 2027. Until the dollar table for that quarter is published, the 0.4% is a direction, not a payment. The 10% at 75 is not this quarterly indexation. Indexation moves both age bands. The 10% is why the 75-and-over band is already one-tenth above the 65-to-74 band inside the same quarter.</p>

    <h2 id="apply">Do you have to apply for the increase at 75?</h2>
    <p>No separate application is described. The <a href="${AMT}">amount page</a> calls it an automatic 10% increase of your OAS pension the month following your 75th birthday. The page does not describe a separate application for that increase. If you are not yet receiving the pension at all, that is a different question, answered in <a href="/blog/how-to-apply-for-oas/">how to apply for OAS</a>. The 10% assumes there is a pension to increase.</p>
    <p>The same amount page says this 10% increase will not affect your Guaranteed Income Supplement payment amount. It states the result and does not show a worksheet. Read it narrowly: the page is talking about the GIS amount, not about whether other income still counts towards GIS. How income changes the supplement is <a href="/blog/how-to-apply-for-gis/">how to apply for the GIS</a> and <a href="/blog/oas-gis-income-stacking-canada/">OAS and GIS income stacking</a>. Do not treat the 10% sentence as a promise that a larger OAS is invisible to every other test. The recovery tax, which is not GIS, clearly does see the larger pension, because the full-repayment income is higher at 75.</p>
    <p>The month following the birthday is the page's timing, not "the birthday month" and not "the next quarterly review." A birthday in the first week of a quarter and a birthday in the last week are both described the same way: the increase arrives the month after you turn 75. The quarterly indexation can land in the same month or in a different month. They are two adjustments. One is the 10%. The other is the Consumer Price Index review in January, April, July and October.</p>

    <h2 id="defer">Does deferring OAS change the 10% at 75?</h2>
    <p>Deferral and the age-75 increase are written as separate adjustments, and the pages do not say that deferring turns the 10% off. The <a href="${WHEN}">when-to-start page</a> says that waiting past 65 increases the pension by 0.6% each month, which is 7.2% a year, up to 36% at age 70. Its October to December 2026 table starts at $762.50 at 65, with no increase, and ends at $1,037.00 at 70, which is the 36% line. There is no 75-and-over column on that table. The 10% is not a row inside the deferral table. It is the later increase described on the amount page, applied to the pension the month following the 75th birthday.</p>
    <p>The pages do not print a dollar for a pension that was deferred and then increased at 75. That combined figure is not published. The award letter after the 75th birthday is the figure that counts. What the pages do support is the structure: deferral stops at 70, the <a href="${WHEN}">when-to-start page</a> says there is no benefit to waiting if you are already over 70, and the 10% is described for the pension you have when you pass 75, not as a reward for having deferred.</p>
    <p>There is also no benefit to waiting if you are eligible for the Guaranteed Income Supplement. The when-to-start page says that directly. GIS and the Allowance do not increase when you delay OAS, and you cannot get GIS in a period when you are not receiving OAS. A household that needs the supplement should not treat the 10% at 75, or the 36% at 70, as a reason to leave the pension unclaimed. The start-date choice itself is <a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a>. Putting CPP and OAS start months side by side is <a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing</a>, in the <a href="/category/retirement/cpp-oas-timing/">CPP and OAS timing hub</a>.</p>

    <h2 id="recovery">How does the 15% recovery tax change at 75?</h2>
    <p>The rate stays 15%. The income at which the whole pension is repaid moves up, because there is more pension to repay. The <a href="${RECOV}">recovery tax page</a> says you repay 15% of the difference between your net world income and the threshold for the year. Its reference example uses 2025: income of $100,000, threshold $93,454, difference $6,546, and $6,546 times 0.15 equals $981.90, repaid over July 2026 to June 2027. The page says that calculation is for reference and is not official. A resident uses the chart for the social benefits repayment. The rate in the example is still 15%.</p>
    <div class="table-wrapper">
        <table>
            <caption>Recovery tax thresholds from the recovery tax page. The difference column is our subtraction. The 15% column is that difference times 0.15, our arithmetic, not a third column the page prints.</caption>
            <thead>
                <tr><th>Income year</th><th>Recovery period</th><th>Minimum, both ages</th><th>Full repayment, 65 to 74</th><th>Full repayment, 75 and over</th><th>Gap</th><th>15% of the gap</th></tr>
            </thead>
            <tbody>
                <tr><td>2025</td><td>July 2026 to June 2027</td><td>$93,454</td><td>$152,062</td><td>$157,923</td><td>$5,861</td><td>$879.15</td></tr>
                <tr><td>2026</td><td>July 2027 to June 2028</td><td>$95,323</td><td>$155,320</td><td>$161,320</td><td>$6,000</td><td>$900</td></tr>
            </tbody>
        </table>
    </div>
    <p>The practical reading of the gap is this. Two people with the same net world income, one under 75 and one over, do not hit a fully repaid pension at the same dollar. For 2026 income, the pension is fully repaid at $155,320 before 75 and at $161,320 from 75. The extra $6,000 of income room is the room the larger pension takes to be fully recovered at 15%. It is not a higher tax rate, and it is not a credit. Below the minimum, $95,323 for 2026 income, the recovery tax page does not start the 15% at all, at either age. Between the minimum and the full-repayment line, the repayment is 15% of the income above the minimum, capped by the pension itself. How to keep income under the line, including which account does not count, is <a href="/blog/oas-gis-clawback-canada/">the OAS clawback</a>.</p>
    <p>One limit is easy to miss if you live outside Canada. The recovery tax page says you must pay the recovery tax if your net world income is over the threshold and you live in a country where the non-resident tax on Canadian pensions is 25% or more. If you live in a country where that non-resident tax is lower than 25%, the same page says you do not file an Old Age Security Return of Income. It also says that a person outside Canada who receives OAS must pay the non-resident tax, deducted from the monthly pension, and that the non-resident tax and the recovery tax together cannot be more than the OAS benefits received. Which country is at 25% and which country is under it is a treaty question. This page does not print a country list. The residence rules for being paid abroad at all are a separate subject from the 10%.</p>

    <h2 id="partial">What if the pension is partial, not the maximum?</h2>
    <p>The 10% still describes the pension you have. The dollar tables describe the full pension only. The <a href="${WHEN}">when-to-start page</a> says a partial pension is the years you lived in Canada after age 18, divided by 40. Its own example: 20 years after age 18 is 20 divided by 40, or 50% of the full pension. To qualify for that partial pension you need at least 10 years if you live in Canada, and at least 20 years if you live outside Canada. Once payments have started, additional years in Canada do not raise the fraction.</p>
    <div class="example-box">
        <div class="example-title">Illustration: 20 years after age 18, using this quarter's full maximum</div>
        <p>This box is an illustration, not a Service Canada table. Take the page's own 20-year example, which is 50% of the full pension. Half of the October to December 2026 full maximum of $762.50 is $381.25. Ten percent of $381.25 is $38.125, and $381.25 plus $38.125 is $419.375. Half of the 75-and-over maximum of $838.75 is the same $419.375. The pages do not print $381.25, $38.125 or $419.375, and they do not state a rounding rule for this illustration, so the products are left exact. They do print the 50% example and the two full maximums. Income can reduce a payment further. The estimator is the place a reduced amount comes from, not this box.</p>
    </div>
    <p>The illustration is only the residence fraction applied to this quarter's full ceiling, then the 10%. It is not a statement that every 20-year resident is paid half of the 75-and-over maximum. The <a href="${PAY}">payment page</a> already said not to use the maximum tables for a partial pension. The box exists so the 10% is visible on a fraction, using the only fraction the <a href="${WHEN}">when-to-start page</a> works out in public, which is one-half.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>When does the 10% OAS increase start?</h3>
    <p>The month following your 75th birthday. The <a href="${AMT}">amount page</a> calls it automatic. The <a href="${PAY}">payment page</a> says the pension was permanently increased by 10% for seniors aged 75 and over in July 2022. You do not send a separate application for the step.</p>
    <h3>What is the maximum OAS payment right now?</h3>
    <p>For October to December 2026, up to $762.50 a month at ages 65 to 74 and up to $838.75 a month at 75 and over, on the <a href="${PAY}">payment page</a>, and only for a full pension. A partial pension should not use those ceilings. January to March 2027 dollar amounts are not published. The page does say benefits will increase by 0.4% that quarter.</p>
    <h3>Does the increase at 75 raise the GIS as well?</h3>
    <p>The <a href="${AMT}">amount page</a> says this 10% increase will not affect your Guaranteed Income Supplement payment amount. It does not say that other income stops counting towards the supplement. The recovery tax is a different test, and the full-repayment income is higher at 75 because the pension is larger.</p>
    <h3>If OAS was deferred to 70, does the 10% at 75 still apply?</h3>
    <p>The pages describe deferral and the 10% as separate adjustments, and they do not say deferral removes the 10%. The <a href="${WHEN}">when-to-start page</a> stops the deferral math at 36% and $1,037.00 at age 70 for October to December 2026. It does not print that amount plus 10%. The combined dollar is not published.</p>
    <h3>Does the clawback percentage go up at 75?</h3>
    <p>No. The <a href="${RECOV}">recovery tax page</a> uses 15% at both ages. What changes is the income at which the pension is fully repaid. For 2026 income that line is $155,320 from 65 to 74 and $161,320 at 75 and over. The minimum, where the 15% starts, is $95,323 at both ages.</p>
    <h3>Will my payment fall if prices fall?</h3>
    <p>Not because of the index. The <a href="${PAY}">payment page</a> says monthly rates do not decrease if the cost of living goes down. They are reviewed in January, April, July and October. A recovery tax, a partial pension, or a change in income can still make the deposit smaller. That is not the index moving down.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PAY}">Service Canada: Old Age Security payment amounts</a>, reviewed December 3, 2026</li>
        <li><a href="${AMT}">Service Canada: Old Age Security, how much you could receive</a>, reviewed December 3, 2026</li>
        <li><a href="${RECOV}">Service Canada: Old Age Security pension recovery tax</a>, reviewed December 3, 2026</li>
        <li><a href="${WHEN}">Service Canada: Old Age Security, when to start your retirement pension</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS clawback and GIS</a></li>
        <li><a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a></li>
        <li><a href="/blog/oas-living-outside-canada/">OAS and CPP if you live outside Canada</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/how-to-apply-for-gis/">How to apply for the GIS</a></li>
        <li><a href="/blog/oas-gis-income-stacking-canada/">OAS and GIS income stacking</a></li>
        <li><a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing and benefit stacking</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The 10% is automatic. The recovery tax is not.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies, how much, how to apply and what happens next for each major federal benefit, including Old Age Security and the Guaranteed Income Supplement. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const oasIncreaseAge75CanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'oas-increase-age-75-canada',
  title: 'OAS Increase at 75: The 10% Boost and Current Pension Amounts',
  excerpt:
    'OAS rises by 10% the month after a 75th birthday. For October to December 2026, full maximums are $762.50 at 65 to 74 and $838.75 at 75 and over.',
  content,
});
