import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/budgeting-saving/budgeting-systems/';
const FCAC_BUDGET = 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html';
const FCAC_EF = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html';
const FCAC_GOALS = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/savings-investment-goals.html';
const PLANNER = 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner';

const disclaimer = 'General education, not financial advice. Budgeting guidance comes from the Financial Consumer Agency of Canada pages read December 28, 2026. The 50/30/20 split is a common rule of thumb, not a government rule. Income and spending amounts in the examples are illustrations for made-up households, not averages or recommendations. Housing costs vary widely across Canada, so your own split may differ. If debt payments are hard to meet, consider speaking with a non-profit credit counsellor.';

const content = `<div class="container">

    <div class="hook">
        The 50/30/20 budget splits take-home pay into 50% needs, 30% wants and 20% savings and debt repayment, but high housing costs can push needs well past half. <span class="highlight">Other ways to organize a household budget are in the <a href="${HUB}">budgeting systems and apps hub</a>.</span>
    </div>

    <p>The 50/30/20 budget is a rule of thumb that divides monthly take-home pay into about 50% for needs, 30% for wants and 20% for savings and extra debt repayment. It is a starting point, not a Canadian government rule. The Financial Consumer Agency of Canada suggests dividing expenses into needs and wants, and says needs and wants aren't the same for everyone, which is the same split this method builds on.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>50/30/20 means roughly half of take-home pay for needs, 30% for wants and 20% for savings and extra debt payments.</li>
            <li><a href="${FCAC_BUDGET}">FCAC</a> says a need is something necessary, required or essential, and a want is something you'd like but don't necessarily need.</li>
            <li>FCAC says needs and wants aren't the same for everyone, and may change over time.</li>
            <li>FCAC says to compare your budget to what you actually spend at the end of each month and adjust figures to make it more realistic.</li>
            <li>If needs take more than 50%, adjust the wants and savings shares rather than abandoning the budget.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a labelled comparison of three made-up Canadian households at the same 50/30/20 targets, showing how rent changes the needs share, plus an adjusted split for a household whose needs exceed 50%.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is the 50/30/20 budget?</a></li>
            <li><a href="#income">Which income should you use?</a></li>
            <li><a href="#sort">What counts as a need, a want, or savings?</a></li>
            <li><a href="#example">Illustration: three households</a></li>
            <li><a href="#adjust">What if needs are more than 50%?</a></li>
            <li><a href="#track">How do you track the split?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the 50/30/20 budget?</h2>
    <p>It is a simple way to divide take-home pay: about 50% for needs, 30% for wants and 20% for savings and extra debt repayment. The appeal is speed. Instead of tracking dozens of categories, you watch three.</p>
    <p>It is a rule of thumb, not a requirement. <a href="${FCAC_BUDGET}">FCAC</a> says a budget is a plan that helps you manage your money and guides your spending to help you reach your financial goals. Any split that meets your bills and goals can work.</p>

    <h2 id="income">Which income should you use for 50/30/20?</h2>
    <p>Use monthly take-home pay, the amount deposited after income tax and payroll deductions. Gross pay overstates what you can spend.</p>
    <p>If you are paid biweekly, most months have two paydays and two months a year have three. A simple approach is to base the monthly split on two paydays and decide in advance where any third paycheque goes, such as savings or a sinking fund.</p>

    <h2 id="sort">What counts as a need, a want, or savings?</h2>
    <p>Needs are essentials, wants are optional spending, and savings include emergency savings, goal savings and extra debt repayment. <a href="${FCAC_BUDGET}">FCAC</a> says a need is something necessary, required or essential, such as a roof over your head, clothing, food or medication, and a want is something you'd like but don't necessarily need, such as meals at a restaurant, a trip, a gym membership or designer shoes.</p>
    <p>FCAC notes that one person's want may be another person's need. For example, if you live near a bus route, a car may be a want rather than a need, but if you don't have access to public transit, you may need a car.</p>

    <div class="table-wrapper">
        <table>
            <caption>Sorting spending into the three 50/30/20 buckets, using FCAC's needs and wants descriptions</caption>
            <thead>
                <tr><th>Bucket</th><th>Target share</th><th>Typical items</th></tr>
            </thead>
            <tbody>
                <tr><td>Needs</td><td>50%</td><td>Rent or mortgage, utilities, groceries, basic transportation, insurance, phone, minimum debt payments</td></tr>
                <tr><td>Wants</td><td>30%</td><td>Dining out, entertainment, subscriptions, travel, hobbies</td></tr>
                <tr class="highlight-row"><td>Savings and extra debt repayment</td><td>20%</td><td>Emergency fund, sinking funds, TFSA, RRSP, FHSA, extra payments on debt</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="example">What does 50/30/20 look like for three households?</h2>
    <p>The targets are the same percentages, but the dollar amounts depend on income, and the needs share depends heavily on housing. The table below is an illustration with made-up incomes and rents.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: 50/30/20 targets for three made-up households, with rent shown separately</caption>
            <thead>
                <tr><th>Illustration household</th><th>Monthly take-home pay</th><th>50% needs target</th><th>30% wants target</th><th>20% savings target</th><th>Illustration rent</th><th>Rent as share of take-home</th></tr>
            </thead>
            <tbody>
                <tr><td>Household A</td><td>$4,000</td><td>$2,000</td><td>$1,200</td><td>$800</td><td>$1,400</td><td>35.0%</td></tr>
                <tr><td>Household B</td><td>$6,000</td><td>$3,000</td><td>$1,800</td><td>$1,200</td><td>$2,400</td><td>40.0%</td></tr>
                <tr class="highlight-row"><td>Household C</td><td>$5,000</td><td>$2,500</td><td>$1,500</td><td>$1,000</td><td>$2,300</td><td>46.0%</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic for Household C</strong>
        <div class="example-calculation">
            <div class="line"><span>50% of $5,000</span><span>$2,500</span></div>
            <div class="line"><span>30% of $5,000</span><span>$1,500</span></div>
            <div class="line"><span>20% of $5,000</span><span>$1,000</span></div>
            <div class="line"><span>Rent $2,300 ÷ $5,000</span><span>46.0%</span></div>
            <div class="line total"><span>Needs target left after rent: $2,500 − $2,300</span><span>$200</span></div>
        </div>
        <p>In this illustration, Household C's rent alone uses 46.0% of take-home pay, leaving $200 of the $2,500 needs target for groceries, utilities, transportation and other essentials. The 50% target does not fit without changes. All amounts are made up.</p>
    </div>

    <h2 id="adjust">What if needs are more than 50%?</h2>
    <p>Adjust the split rather than giving up. If needs take 65%, the remaining 35% can be split between wants and savings in a way that still funds your goals, such as 20% wants and 15% savings.</p>
    <p>Suppose the illustration Household C finds that needs total $3,250, or 65% of $5,000. The remaining $1,750 could be split as $1,000 for wants and $750 for savings, a 65/20/15 split. Savings are lower than 20%, but they are still planned.</p>
    <p>You can also work on the needs side. <a href="/blog/fixed-cost-audit-canada/">The annual fixed-cost audit</a> covers reviewing recurring bills. <a href="${FCAC_GOALS}">FCAC</a> says you're generally better off paying down debt first, because the interest you pay on debt is usually more than what you can earn by investing, which matters when deciding how to use the savings bucket.</p>

    <div class="flowchart">
        <div class="flow-node decision">Do your needs fit within about 50% of take-home pay?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: use 50/30/20 as a starting split and track it monthly.</div>
            <div class="flow-node result">No: set a realistic needs share, then split the rest between wants and savings.</div>
        </div>
    </div>

    <h2 id="track">How do you track the 50/30/20 split?</h2>
    <p>Track spending for a month, sort each expense into one of the three buckets, and compare the totals with your targets. <a href="${FCAC_BUDGET}">FCAC</a> suggests tracking everything you buy for 1 or 2 months and dividing expenses into needs and wants.</p>
    <p>FCAC's <a href="${PLANNER}">Budget Planner</a> creates charts that show where your money is going and lets you compare your budget with those of other Canadians like you. FCAC says to compare your budget to actual spending at the end of each month.</p>
    <p>Occasional expenses can distort one month. <a href="${FCAC_EF}">FCAC</a> says occasional expenses such as school supplies, winter tires or holiday expenses should already be planned for in your budget. A monthly sinking-fund transfer can sit in the savings bucket, so the bill doesn't spike one month's needs or wants. See <a href="/blog/sinking-funds-canada/">sinking funds</a> and <a href="/blog/zero-based-budget-canada/">zero-based budgeting</a> for more detailed methods.</p>

    <h2>When should you get help?</h2>
    <p>If needs take most of your income and debt payments are falling behind, a non-profit credit counsellor can help review your budget and options. FCAC's budget page links to its free Budget Planner.</p>


    <h2 id="buckets">How do you sort expenses into the three buckets?</h2>
    <p>Start with take-home pay, then put each expense in one bucket. <a href="${FCAC_BUDGET}">FCAC</a> describes a need as something necessary, required or essential, such as a roof over your head, clothing, food or medication. It describes a want as something you would like but do not necessarily need, such as restaurant meals, a trip, a gym membership or designer shoes.</p>
    <p>FCAC also says needs and wants are not the same for everyone. A car may be a want if you live near a bus route, and a need if you do not have access to public transit. Needs and wants can change over time, for example when a household size changes. Use your own situation, and write down the rule you used so next month is sorted the same way.</p>
    <p>Savings and debt repayment go in the 20% bucket. Minimum payments on debt are still debt payments, but many households treat required minimums as a fixed obligation and put extra payments in the savings bucket. Pick one treatment and keep it, so the percentages stay comparable from month to month.</p>
    <p>Split mixed bills only if the split is clear. A phone plan that is required for work can sit with needs. Streaming services usually sit with wants. If a bill is partly essential, put the whole bill in needs rather than inventing a split you will not repeat.</p>

    <h2 id="annual">How do yearly bills fit into 50/30/20?</h2>
    <p>Turn them into a monthly amount. A yearly insurance bill or a holiday budget is still spending, even in months when it is not paid. Divide the yearly amount by 12 and place that monthly amount in needs or wants, depending on what the bill is for.</p>
    <p>Set that monthly amount aside in a separate savings balance if the bill is paid once a year. Otherwise the month the bill arrives will look far above the target, and the other months will look better than they are. <a href="/blog/sinking-funds-canada/">Sinking funds</a> cover that calendar method.</p>
    <p><a href="${FCAC_EF}">FCAC</a> says occasional expenses such as school supplies, winter tires or holiday expenses should already be planned for in the budget, and should not be confused with unexpected expenses. In a 50/30/20 plan, that planning happens inside the needs or wants bucket, with the money held until the bill is due.</p>

    <h2 id="review">How do you review the split each month?</h2>
    <p>Add up each bucket and compare it with the target. <a href="${FCAC_BUDGET}">FCAC</a> says to compare your budget with what you actually spend at the end of each month, and to adjust the figures if actual spending often varies from the budget.</p>
    <p>Ask which bucket missed its target and why. If needs are consistently above 50% because of housing, change the targets, as in the adjusted split above, rather than cutting a need that cannot be cut. If wants are above 30% and savings are below 20%, move part of the wants spending into savings next month.</p>
    <p>FCAC suggests asking whether differences are due to an unusual situation or are likely to happen each month, and whether you can save enough to reach your goals or pay off debts. A single expensive month is different from a split that misses every month.</p>
    <p>If you share money with a partner, agree on the bucket rules together. The <a href="/blog/couples-money-system-canada/">couples money system</a> covers shared and personal spending. If you want every dollar assigned to a named category instead of three buckets, see <a href="/blog/zero-based-budget-canada/">zero-based budgeting</a>.</p>


    <h2 id="payday-split">How can you split paycheques into the three buckets?</h2>
    <p>On payday, move the savings share first, then pay needs, and leave wants for what remains. Moving savings first makes the 20% target less likely to be spent by accident.</p>
    <p>If you are paid twice a month, you can move half of the monthly savings target on each payday. If a month has an extra payday, decide in advance whether that extra pay goes to savings, debt repayment or a sinking fund.</p>
    <p>Keep the split based on take-home pay for the month, not on gross pay. Deductions that never reach your account are not available to assign to needs, wants or savings.</p>
    <p>After a few months, compare the average split with the targets. If the average is close, the plan is working even if one month was unusual. If the average misses, change the targets or the spending, rather than ignoring the difference.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is the 50/30/20 rule?</h3>
    <p>It is a rule of thumb that splits take-home pay into about 50% needs, 30% wants and 20% savings and extra debt repayment.</p>
    <h3>Is 50/30/20 based on gross or net income?</h3>
    <p>Net, or take-home, pay. That is the money deposited after tax and payroll deductions.</p>
    <h3>Is rent a need?</h3>
    <p>Yes. FCAC lists a roof over your head as an example of a need.</p>
    <h3>Do debt payments count as savings?</h3>
    <p>Minimum payments are usually treated as needs. Extra payments can count toward the savings and debt repayment bucket.</p>
    <h3>What if my needs are more than 50%?</h3>
    <p>Use a realistic needs share and split the rest between wants and savings, while looking for ways to reduce fixed costs.</p>
    <h3>Is 50/30/20 a government guideline?</h3>
    <p>No. It is a common rule of thumb. FCAC's guidance focuses on listing income, savings and expenses and comparing budget to actual spending.</p>
    <h3>How is 50/30/20 different from zero-based budgeting?</h3>
    <p>50/30/20 uses three broad buckets. Zero-based budgeting assigns every dollar to a specific job.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_BUDGET}">Financial Consumer Agency of Canada: Making a budget</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EF}">Financial Consumer Agency of Canada: Setting up an emergency fund</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_GOALS}">Financial Consumer Agency of Canada: Setting savings and investment goals</a>, reviewed December 28, 2026</li>
        <li><a href="${PLANNER}">Financial Consumer Agency of Canada: Budget Planner</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/zero-based-budget-canada/">Zero-based budgeting in Canada</a></li>
        <li><a href="/blog/sinking-funds-canada/">Sinking funds for irregular yearly bills</a></li>
        <li><a href="/blog/fixed-cost-audit-canada/">The annual fixed-cost audit</a></li>
        <li><a href="/blog/saving-rate-targets-canada/">Saving-rate targets</a></li>
        <li><a href="/blog/money-automation-stack-canada/">The money automation stack</a></li>
        <li><a href="/blog/best-budgeting-apps-canada/">Best budgeting apps in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The split starts with take-home pay, and take-home pay depends on the tax withheld.</strong></p>
        <p>The Canadian Tax Guide covers credits, deductions and refund planning. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const fiftyThirtyTwentyBudgetCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'budgeting-systems',
  slug: 'fifty-thirty-twenty-budget-canada',
  title: 'The 50/30/20 Budget in Canada: Needs, Wants, and Savings',
  excerpt:
    'The 50/30/20 budget splits take-home pay into needs, wants and savings. See three illustration households and how to adjust when housing pushes needs past 50%.',
  content,
});
