import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/budgeting-saving/budgeting-systems/';
const FCAC_BUDGET = 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html';
const FCAC_EF = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html';
const PLANNER = 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner';

const disclaimer = 'General education, not financial advice. Budgeting steps and guidance come from the Financial Consumer Agency of Canada pages read December 28, 2026. Income, expenses and category amounts in the examples are illustrations for a made-up household, not averages or recommendations. Your own take-home pay, bills and goals will differ. If debt payments are hard to meet, consider speaking with a non-profit credit counsellor.';

const content = `<div class="container">

    <div class="hook">
        A zero-based budget gives every dollar of take-home pay a job, so income minus spending, saving and debt payments equals zero. <span class="highlight">It is one way to run a household money system, and the other pieces are in the <a href="${HUB}">budgeting systems and apps hub</a>.</span>
    </div>

    <p>A zero-based budget is a monthly plan where every dollar of take-home income is assigned to spending, saving or debt repayment until nothing is left unassigned. It does not mean spending everything: savings and debt payments are jobs too. The Financial Consumer Agency of Canada says a budget helps you figure out how much money you get, spend and save, and guides your spending to help you reach your financial goals.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Zero-based means income minus every assigned dollar equals zero, not that savings are zero.</li>
            <li><a href="${FCAC_BUDGET}">FCAC</a> says to list income, savings and expenses, review the amounts, and compare your budget to what you actually spend at the end of each month.</li>
            <li>FCAC suggests dividing expenses into needs and wants, and says needs and wants aren't the same for everyone.</li>
            <li>FCAC says to update your budget with changes such as a pay raise or a bill increase.</li>
            <li>Sinking funds and emergency savings can be assigned jobs inside a zero-based budget.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a labelled zero-based worksheet for a made-up Canadian household that assigns every dollar of monthly take-home pay, then shows how to rebalance the plan when one category runs over.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a zero-based budget?</a></li>
            <li><a href="#steps">How do you build a zero-based budget?</a></li>
            <li><a href="#worksheet">Illustration: a zero-based worksheet</a></li>
            <li><a href="#over">What do you do when a category goes over?</a></li>
            <li><a href="#irregular">How do you handle bills that are not monthly?</a></li>
            <li><a href="#fit">Who does zero-based budgeting suit?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a zero-based budget?</h2>
    <p>It is a budget where income minus all planned uses of that income equals zero. Each dollar is assigned to a category: housing, groceries, transportation, debt payments, savings, sinking funds or personal spending.</p>
    <p>The "zero" is about assignment, not about having no money. If $400 is assigned to a TFSA contribution, that $400 has a job. The plan reaches zero when every dollar has a job.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says a budget is a plan that helps you manage your money, and that it helps you balance your income with your savings and expenses. Zero-based budgeting is one way to do that balancing deliberately, by deciding in advance where each dollar goes.</p>

    <h2 id="steps">How do you build a zero-based budget?</h2>
    <p>Start with take-home income, list every expense and savings goal, assign amounts until the difference is zero, then track and adjust. <a href="${FCAC_BUDGET}">FCAC</a> describes three steps to make a budget: list your income, savings and expenses; review your results; and review your next steps.</p>
    <ol>
        <li><strong>Find monthly take-home income.</strong> Use the amount deposited after tax and payroll deductions. If you are paid biweekly, remember that two months a year have three paydays.</li>
        <li><strong>List fixed needs.</strong> Rent or mortgage, utilities, insurance, phone, internet and minimum debt payments.</li>
        <li><strong>List variable needs and wants.</strong> FCAC suggests dividing expenses into needs and wants, and tracking spending for 1 or 2 months to see where money goes.</li>
        <li><strong>Assign savings and debt jobs.</strong> Emergency fund, sinking funds, registered accounts and extra debt payments.</li>
        <li><strong>Assign what remains.</strong> Keep assigning until income minus assignments equals zero.</li>
        <li><strong>Track and compare.</strong> FCAC says to compare your budget to what you actually spend at the end of each month.</li>
    </ol>
    <p>FCAC's <a href="${PLANNER}">Budget Planner</a> lets you enter income, savings and expenses, add your own items, and save the budget online. It can serve as the worksheet.</p>

    <h2 id="worksheet">What does a zero-based worksheet look like?</h2>
    <p>It shows income at the top, then every assignment, then a remainder of zero. The worksheet below is an illustration for a made-up household with $5,200 of monthly take-home pay.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: zero-based budget for a made-up household with $5,200 monthly take-home pay</caption>
            <thead>
                <tr><th>Job</th><th>Type</th><th>Assigned amount</th></tr>
            </thead>
            <tbody>
                <tr><td>Rent</td><td>Need</td><td>$1,950</td></tr>
                <tr><td>Utilities</td><td>Need</td><td>$220</td></tr>
                <tr><td>Groceries</td><td>Need</td><td>$750</td></tr>
                <tr><td>Transportation and transit</td><td>Need</td><td>$260</td></tr>
                <tr><td>Phone and internet</td><td>Need</td><td>$160</td></tr>
                <tr><td>Insurance</td><td>Need</td><td>$210</td></tr>
                <tr><td>Minimum debt payment</td><td>Debt</td><td>$150</td></tr>
                <tr><td>Sinking funds</td><td>Saving</td><td>$350</td></tr>
                <tr><td>Emergency fund</td><td>Saving</td><td>$300</td></tr>
                <tr><td>TFSA contribution</td><td>Saving</td><td>$400</td></tr>
                <tr><td>Dining out and entertainment</td><td>Want</td><td>$300</td></tr>
                <tr><td>Personal spending</td><td>Want</td><td>$150</td></tr>
                <tr class="highlight-row"><td>Total assigned</td><td></td><td>$5,200</td></tr>
                <tr class="highlight-row"><td>Income minus assigned</td><td></td><td>$0</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic</strong>
        <div class="example-calculation">
            <div class="line"><span>Needs: $1,950 + $220 + $750 + $260 + $160 + $210</span><span>$3,550</span></div>
            <div class="line"><span>Debt: minimum payment</span><span>$150</span></div>
            <div class="line"><span>Saving: $350 + $300 + $400</span><span>$1,050</span></div>
            <div class="line"><span>Wants: $300 + $150</span><span>$450</span></div>
            <div class="line total"><span>$3,550 + $150 + $1,050 + $450</span><span>$5,200</span></div>
        </div>
        <p>In this illustration, $1,050 of the $5,200, or about 20.2%, is assigned to saving, and the plan reaches zero. All amounts are made up for the illustration.</p>
    </div>

    <h2 id="over">What do you do when a category goes over?</h2>
    <p>Move money from another category before the month ends, rather than letting the plan drift. Because every dollar is assigned, an overrun in one category has to come from another category or from savings.</p>
    <p>Suppose the illustration household spends $830 on groceries instead of $750. The $80 gap can come from dining out, which drops from $300 to $220. The total stays $5,200, and the savings jobs stay intact.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says that if your actual spending often varies from your budget, you should adjust your figures to make it more realistic. It also suggests asking which categories have the largest differences, and whether differences are due to an unusual situation or likely to happen each month.</p>

    <h2 id="irregular">How do you handle bills that are not monthly?</h2>
    <p>Give them a sinking-fund job. <a href="${FCAC_EF}">FCAC</a> says occasional expenses such as school supplies, winter tires or holiday expenses should already be planned for in your budget. In the illustration worksheet, $350 a month is assigned to sinking funds for those bills.</p>
    <p>The emergency fund job is separate. FCAC describes an emergency fund as money set aside to pay for unexpected expenses, and says to aim for the equivalent of 3 to 6 months of regular expenses or income. The illustration assigns $300 a month to that job. See <a href="/blog/sinking-funds-canada/">sinking funds</a> for the calendar method.</p>

    <h2 id="fit">Who does zero-based budgeting suit?</h2>
    <p>It suits people who want a clear plan for every dollar and are willing to track spending during the month. It takes more attention than a simple automatic split, especially in the first few months.</p>
    <p>If you prefer a lighter system, automation can do much of the work. See <a href="/blog/money-automation-stack-canada/">the money automation stack</a>. If you share finances, see <a href="/blog/couples-money-system-canada/">the couples money system</a>. Apps that support category budgets are compared in <a href="/blog/best-budgeting-apps-canada/">best budgeting apps in Canada</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">After assigning all jobs, is income minus assignments zero?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">More than zero left: assign the rest to savings, debt or a sinking fund.</div>
            <div class="flow-node result">Less than zero: reduce wants or adjust categories until the plan balances.</div>
        </div>
    </div>

    <h2>When should you get help?</h2>
    <p>If the plan cannot reach zero without missing essential bills or minimum debt payments, a non-profit credit counsellor can help review options. FCAC's budget page links to its free Budget Planner as a starting point.</p>


    <h2 id="goals">What should you decide before you assign the dollars?</h2>
    <p>Decide what the plan is for. <a href="${FCAC_BUDGET}">FCAC</a> says to identify short-term and long-term goals and make saving for those goals part of your budget. Short-term examples it gives include paying off a credit card, reducing weekly expenses and starting an emergency fund. Long-term examples include paying off all debts, saving to buy a home or a car, and saving for children, school or retirement.</p>
    <p>Write the goals down before you fill in categories. A zero-based budget is easier to balance when the savings jobs have a name, such as "emergency fund" or "car replacement", rather than a vague leftover. If a goal has a dollar amount and a date, divide the amount by the months left and assign that monthly amount as its own job.</p>
    <p>FCAC also says a budget is especially useful if you do not know where your money is going, do not save regularly, have trouble paying debts, feel overwhelmed, or are planning a major purchase or life event. Those are the situations where assigning every dollar tends to show the gap quickly.</p>

    <h2 id="track-first">Should you track spending before you build the plan?</h2>
    <p>Yes, if you are not sure what you actually spend. <a href="${FCAC_BUDGET}">FCAC</a> suggests tracking everything you buy, from groceries to a daily coffee, and the bills you pay, for 1 or 2 months. It also suggests dividing expenses into needs and wants during that exercise.</p>
    <p>Use those records as the starting amounts. A zero-based plan built from memory often leaves out small recurring charges, and those missing amounts show up later as overruns. After the first month of tracking, compare the plan with what happened and change the categories that were unrealistic.</p>
    <p>FCAC gives a small-spending example: if you spend $3 a day on coffee, it will cost you more than $1,000 a year. The point is not the coffee. It is that small daily amounts belong in the plan if they happen often.</p>

    <h2 id="payday">How do you run a zero-based budget between paydays?</h2>
    <p>Assign the month when the first paycheque of the month arrives, then check the categories once a week. A weekly check is enough to catch a category that is running ahead of its job before the month ends.</p>
    <p>If you are paid biweekly, most months have two paydays and some have three. Build the plan on the two usual paycheques. Decide in advance that a third paycheque goes to a named job, such as the emergency fund, a sinking fund or extra debt repayment, so it does not disappear into unplanned spending.</p>
    <p>Keep receipts and bills. <a href="${FCAC_BUDGET}">FCAC</a> lists keeping receipts and bills, limiting spending to what is in the budget, updating the budget when pay or bills change, and comparing the budget with actual spending at month end as ways to stick to a budget. It also suggests setting a reminder or booking time to review the budget regularly.</p>

    <h2 id="month-end">What should the month-end review cover?</h2>
    <p>At the end of the month, compare each job with what was actually spent or saved. <a href="${FCAC_BUDGET}">FCAC</a> suggests asking whether there are large differences, which categories have the largest differences, whether those differences were unusual or likely to happen each month, and whether you can save enough to reach your goals or pay off debts.</p>
    <p>If a difference is likely to repeat, change next month's job amount. If it was a one-time event, leave the usual amount and cover the gap from another category this month. The aim is a plan that matches real life, not a plan that looks tidy and fails every month.</p>
    <p>Then confirm the month still added to zero. If income was higher than planned, assign the extra. If income was lower, reduce wants first, then review savings jobs, and protect essential bills and minimum debt payments.</p>


    <h2 id="debt-jobs">How do debt payments fit in a zero-based budget?</h2>
    <p>Give each debt its own job if you can: the minimum payment, and any extra payment. That shows whether the plan only keeps debts current or also reduces them.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says making a budget can help you find ways to pay down debts. If the plan reaches zero only by skipping a minimum payment, the plan is not balanced. Reduce wants, or look for a lower fixed cost, before treating a missed minimum as acceptable.</p>
    <p>If several debts compete for the extra payment, choose an order and keep it for a few months so progress is visible. Review the order if a rate or balance changes.</p>

    <h2>Frequently asked questions</h2>
    <h3>What does zero-based budgeting mean?</h3>
    <p>It means assigning every dollar of income to a job, such as spending, saving or debt repayment, until income minus assignments equals zero.</p>
    <h3>Does zero-based budgeting mean saving nothing?</h3>
    <p>No. Savings are jobs in the plan. The zero refers to unassigned dollars, not to the savings balance.</p>
    <h3>What income should I use?</h3>
    <p>Use take-home pay, the amount deposited after tax and deductions, because that is the money available to assign.</p>
    <h3>How often should I update a zero-based budget?</h3>
    <p>Monthly, and whenever income or bills change. FCAC says to update your budget with changes such as a pay raise or a bill increase.</p>
    <h3>What if I get paid biweekly?</h3>
    <p>Budget on the usual two paydays a month, and decide in advance where the third paycheque goes in months with three paydays.</p>
    <h3>Can I use an app for zero-based budgeting?</h3>
    <p>Yes. Some budgeting apps are built around assigning money to categories. Compare features and prices in the budgeting apps guide.</p>
    <h3>How do sinking funds fit in?</h3>
    <p>They are assigned jobs. Each month you assign a set amount to each sinking fund for occasional bills.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_BUDGET}">Financial Consumer Agency of Canada: Making a budget</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EF}">Financial Consumer Agency of Canada: Setting up an emergency fund</a>, reviewed December 28, 2026</li>
        <li><a href="${PLANNER}">Financial Consumer Agency of Canada: Budget Planner</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/sinking-funds-canada/">Sinking funds for irregular yearly bills</a></li>
        <li><a href="/blog/money-automation-stack-canada/">The money automation stack</a></li>
        <li><a href="/blog/fixed-cost-audit-canada/">The annual fixed-cost audit</a></li>
        <li><a href="/blog/couples-money-system-canada/">A couples money operating system</a></li>
        <li><a href="/blog/best-budgeting-apps-canada/">Best budgeting apps in Canada</a></li>
        <li><a href="/blog/cash-flow-system-canada/">A high-performance cash flow system</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A zero-based budget assigns every dollar. Knowing your take-home pay starts with understanding the tax taken off it.</strong></p>
        <p>The Canadian Tax Guide covers credits, deductions and refund planning. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const zeroBasedBudgetCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'budgeting-systems',
  slug: 'zero-based-budget-canada',
  title: 'Zero-Based Budgeting in Canada: Give Every Dollar a Job',
  excerpt:
    'A zero-based budget assigns every dollar of take-home pay to spending, saving or debt until nothing is unassigned. See a labelled worksheet and rebalancing steps.',
  content,
});
