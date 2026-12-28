import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/budgeting-saving/budgeting-systems/';
const FCAC_BUDGET = 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html';
const FCAC_EF = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html';
const FCAC_JOB = 'https://www.canada.ca/en/financial-consumer-agency/services/losing-job.html';
const PLANNER = 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner';

const disclaimer = 'General education, not financial or tax advice. Budgeting guidance comes from the Financial Consumer Agency of Canada pages read December 28, 2026. Income, expenses and account balances in the examples are illustrations for a made-up household, not averages or recommendations. Self-employed and commission income can have tax instalment obligations that depend on your situation. Check your own tax obligations with the CRA or a tax professional.';

const content = `<div class="container">

    <div class="hook">
        When income changes from month to month, the budget has to be built on a low month, with good months filling a buffer for the lean ones. <span class="highlight">Other household budgeting methods are in the <a href="${HUB}">budgeting systems and apps hub</a>.</span>
    </div>

    <p>To budget with irregular income in Canada, base your monthly spending on a low or typical month, pay yourself a steady monthly amount from a holding account, and save part of higher months to cover lower ones. The Financial Consumer Agency of Canada says a budget helps you balance your income with your savings and expenses, and says to update your budget with any changes. Irregular income simply means those updates happen more often.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Build the monthly budget on a low month, not on the best month.</li>
            <li><a href="${FCAC_BUDGET}">FCAC</a> says to track income and spending, and suggests tracking for 1 or 2 months to see where money goes.</li>
            <li>FCAC says to compare your budget to what you actually spend at the end of each month, and adjust figures to make it more realistic.</li>
            <li><a href="${FCAC_EF}">FCAC</a> says occasional expenses should be planned for in the budget, which matters when income is uneven.</li>
            <li>A buffer account smooths income: deposits arrive unevenly, and a steady monthly transfer goes to spending.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a labelled 12-month illustration for a made-up commission earner that sets a baseline monthly pay, tracks the buffer account balance month by month, and shows the lowest point the buffer reaches.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#why">Why is irregular income hard to budget?</a></li>
            <li><a href="#baseline">How do you choose a baseline income?</a></li>
            <li><a href="#buffer">How does a buffer account work?</a></li>
            <li><a href="#example">Illustration: 12 months of uneven income</a></li>
            <li><a href="#tax">What about taxes on irregular income?</a></li>
            <li><a href="#steps">Steps to set up the system</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="why">Why is irregular income hard to budget?</h2>
    <p>Because most bills are monthly, while the income is not. Commission, seasonal work, contract payments, tips and self-employment income can vary widely, so a budget based on an average month can fall short in a low month.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says a budget is especially important if you don't know where your money is going, don't save regularly, or feel overwhelmed by your finances. With irregular income, knowing where money goes matters even more, because the cushion has to come from earlier months.</p>
    <p>A drop in income is also a budget event. <a href="${FCAC_JOB}">FCAC's page on losing your job</a> says the first step to budgeting with less income is to understand how you spend your money, and to look for areas where you can cut expenses to free up more money for priority items.</p>

    <h2 id="baseline">How do you choose a baseline income?</h2>
    <p>Look at the last 12 months of income, find the lowest months, and set the baseline at or near a low month that you can realistically count on. Using the average can leave gaps in months below average.</p>
    <p>FCAC suggests tracking income and spending, and says to review your amounts to make sure you didn't forget anything. For irregular income, a full year of records captures seasonal highs and lows better than one or two months.</p>
    <p>Then build the spending plan on the baseline. Fixed needs come first, then variable needs, then wants. Savings for occasional bills can be a fixed monthly amount. See <a href="/blog/sinking-funds-canada/">sinking funds</a>.</p>

    <h2 id="buffer">How does a buffer account work?</h2>
    <p>All income lands in one holding account, and a steady baseline amount moves to the spending account each month. In high months the holding account grows; in low months it tops up the baseline.</p>

    <div class="diagram">
        <div class="diagram-step">Uneven income arrives: commission, contracts, seasonal pay</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Holding (buffer) account receives every deposit</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step">Steady baseline transfer each month to the spending account</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Bills, sinking funds and savings paid from the spending plan</div>
    </div>
    <p>The buffer account is not the emergency fund. <a href="${FCAC_EF}">FCAC</a> describes an emergency fund as money set aside for unexpected expenses. The buffer covers expected swings in income; the emergency fund covers surprises.</p>

    <h2 id="example">What does a year of irregular income look like with a buffer?</h2>
    <p>The illustration below follows a made-up commission earner whose monthly take-home income ranges from $2,600 to $6,800. The baseline monthly pay is set at $3,800. The buffer starts at $3,000.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: monthly income, baseline pay of $3,800, and buffer balance for a made-up commission earner</caption>
            <thead>
                <tr><th>Month</th><th>Illustration income</th><th>Baseline paid out</th><th>Change in buffer</th><th>Buffer at month end</th></tr>
            </thead>
            <tbody>
                <tr><td>Start</td><td></td><td></td><td></td><td>$3,000</td></tr>
                <tr><td>January</td><td>$3,100</td><td>$3,800</td><td>−$700</td><td>$2,300</td></tr>
                <tr><td>February</td><td>$2,600</td><td>$3,800</td><td>−$1,200</td><td>$1,100</td></tr>
                <tr><td>March</td><td>$4,200</td><td>$3,800</td><td>+$400</td><td>$1,500</td></tr>
                <tr><td>April</td><td>$4,900</td><td>$3,800</td><td>+$1,100</td><td>$2,600</td></tr>
                <tr><td>May</td><td>$5,600</td><td>$3,800</td><td>+$1,800</td><td>$4,400</td></tr>
                <tr><td>June</td><td>$6,800</td><td>$3,800</td><td>+$3,000</td><td>$7,400</td></tr>
                <tr><td>July</td><td>$5,900</td><td>$3,800</td><td>+$2,100</td><td>$9,500</td></tr>
                <tr><td>August</td><td>$4,400</td><td>$3,800</td><td>+$600</td><td>$10,100</td></tr>
                <tr><td>September</td><td>$3,700</td><td>$3,800</td><td>−$100</td><td>$10,000</td></tr>
                <tr><td>October</td><td>$3,300</td><td>$3,800</td><td>−$500</td><td>$9,500</td></tr>
                <tr><td>November</td><td>$4,600</td><td>$3,800</td><td>+$800</td><td>$10,300</td></tr>
                <tr class="highlight-row"><td>December</td><td>$6,100</td><td>$3,800</td><td>+$2,300</td><td>$12,600</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic</strong>
        <div class="example-calculation">
            <div class="line"><span>Total illustration income over 12 months</span><span>$55,200</span></div>
            <div class="line"><span>Average monthly income: $55,200 ÷ 12</span><span>$4,600</span></div>
            <div class="line"><span>Baseline paid out: $3,800 × 12</span><span>$45,600</span></div>
            <div class="line"><span>Buffer growth: $55,200 − $45,600</span><span>$9,600</span></div>
            <div class="line total"><span>Buffer at end: $3,000 + $9,600</span><span>$12,600</span></div>
        </div>
        <p>The lowest buffer point is $1,100 at the end of February, after two low months. If the baseline had been set at the $4,600 average, February's top-up would have been $2,000 instead of $1,200, and the buffer would have fallen lower. All amounts are made up for the illustration.</p>
    </div>
    <p>By the end of the illustration year, the buffer holds $12,600. That surplus can rebuild the buffer for next year, fund a tax set-aside, or move to savings goals, depending on the household's priorities.</p>

    <h2 id="tax">What about taxes on irregular income?</h2>
    <p>Some irregular income has no tax withheld, so part of each deposit may need to be set aside for taxes. Self-employed people may also have to pay income tax by instalments, depending on their situation. Keep a separate tax set-aside so it is not mistaken for buffer money.</p>
    <p>See <a href="/blog/side-income-benefits-tax-clawbacks-canada/">side income, benefits and clawbacks</a> for how extra income can affect benefits, and check CRA guidance for instalment rules that apply to you.</p>

    <h2 id="steps">What are the steps to set up an irregular-income budget?</h2>
    <p>Gather a year of income records, choose a baseline, set up the buffer account, and review monthly.</p>
    <ul class="checklist">
        <li>Collect 12 months of income deposits.</li>
        <li>Identify the lowest months and choose a baseline at or near them.</li>
        <li>List essential monthly costs and check they fit within the baseline.</li>
        <li>Open a holding account for all income.</li>
        <li>Set a monthly transfer of the baseline to spending.</li>
        <li>Set aside tax money separately if tax is not withheld.</li>
        <li>Review the buffer balance monthly and adjust the baseline if needed.</li>
    </ul>
    <p>FCAC's <a href="${PLANNER}">Budget Planner</a> can hold the spending plan. If you want every dollar assigned, see <a href="/blog/zero-based-budget-canada/">zero-based budgeting</a>. For automation, see <a href="/blog/money-automation-stack-canada/">the money automation stack</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Is this month's income above the baseline?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: pay the baseline, and leave the extra in the buffer.</div>
            <div class="flow-node result">No: pay the baseline anyway, and top it up from the buffer.</div>
        </div>
    </div>

    <h2>When should you get help?</h2>
    <p>If low months regularly leave bills unpaid, a non-profit credit counsellor can help review the budget. If you are self-employed, a tax professional can help with instalments and deductions.</p>


    <h2 id="essentials">How do you set spending when income changes from month to month?</h2>
    <p>Build the spending plan on the baseline, not on a good month. List essential costs first: housing, food, utilities, transportation, insurance and minimum debt payments. If those essentials do not fit inside the baseline, the baseline is too high for the household, or the fixed costs need a review. <a href="/blog/fixed-cost-audit-canada/">The annual fixed-cost audit</a> is the place to look for recurring bills that can be reduced.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says a budget helps you balance income with savings and expenses, and that it is especially important if you do not know where your money is going or do not save regularly. With irregular income, the same idea applies, except the income line is a chosen baseline rather than one paycheque.</p>
    <p>Keep wants flexible. In a strong month, extra income can stay in the buffer instead of raising the spending plan. In a weak month, wants are the first place to pause if the buffer is thin. That keeps the baseline stable.</p>

    <h2 id="separate">How is a buffer different from an emergency fund?</h2>
    <p>A buffer smooths income that is expected to vary. An emergency fund pays for surprises. <a href="${FCAC_EF}">FCAC</a> describes an emergency fund as money set aside for unexpected expenses, and says to aim for the equivalent of 3 to 6 months of regular expenses or income. It also says occasional expenses, such as winter tires or holiday expenses, should already be planned for in the budget.</p>
    <p>Keep the three jobs separate if you can: the buffer for lean months, sinking funds for known occasional bills, and the emergency fund for events such as a repair or a health cost. If one account holds all three, track the balances separately so a lean month does not quietly use the emergency money.</p>
    <p>FCAC says an emergency fund can seem out of reach, and suggests starting by saving a small amount on a regular basis. For irregular income, that small amount can be a fixed transfer in months when income is above the baseline.</p>

    <h2 id="review-buffer">When should you change the baseline?</h2>
    <p>Review it after several months, not after one unusual deposit. If the buffer keeps growing and lean months are rare, the baseline may be lower than the income can support, and you can raise it carefully. If the buffer keeps falling, the baseline is higher than recent income, and it should come down.</p>
    <p><a href="${FCAC_BUDGET}">FCAC</a> says to update a budget when income or bills change, and to compare the budget with actual spending at the end of each month. For irregular income, compare both spending and the buffer balance. A spending plan that matches the baseline can still fail if the buffer is being drained.</p>
    <p>Seasonal work often has a known quiet season. If last year's records show the same quiet months, build the buffer before those months rather than waiting for them to arrive. Use your own deposit history, not a typical season for someone else.</p>


    <h2 id="records">What records help you choose and keep a baseline?</h2>
    <p>Keep a simple list of deposits by month for at least a year if you have it. Mark months that were unusually high or low, and note why, such as a seasonal contract or a delayed payment. The baseline should reflect ordinary lean months, not a one-time windfall and not a one-time gap that will not repeat.</p>
    <p>Also list essential monthly costs beside that income list. The baseline has to cover those essentials, or the spending plan needs to change. If essentials are higher than ordinary lean income, the buffer alone will not fix the gap for long.</p>
    <p>Update the list when a new income source starts or an old one ends. A baseline chosen from last year's deposits can be wrong after the work changes. Review it when the pattern changes, not only at year end.</p>


    <p>Write the baseline and the date you chose it on the same page as the monthly spending plan. When you review the buffer, you can see whether the baseline is still the one you meant to use, and whether a later change was deliberate.</p>

    <h2>Frequently asked questions</h2>
    <h3>How do I budget when my income changes every month?</h3>
    <p>Base spending on a low month, hold all income in a buffer account, and pay yourself a steady baseline each month.</p>
    <h3>Should I budget using my average income?</h3>
    <p>An average can be too high for low months. A baseline near your lower months leaves fewer gaps.</p>
    <h3>How big should the buffer be?</h3>
    <p>Large enough to cover the gap between low-month income and the baseline across your lean season. The illustration shows how to track the lowest point.</p>
    <h3>Is the buffer the same as an emergency fund?</h3>
    <p>No. The buffer smooths expected income swings. FCAC describes an emergency fund as money for unexpected expenses.</p>
    <h3>What should I do with extra income in good months?</h3>
    <p>Leave it in the buffer first, then direct any surplus to taxes, sinking funds or savings goals.</p>
    <h3>Do I need to set aside money for taxes?</h3>
    <p>If tax is not withheld from your income, yes, you may need to set money aside. Check CRA guidance for your situation.</p>
    <h3>How often should I review the budget?</h3>
    <p>Monthly. FCAC says to compare your budget to actual spending at the end of each month.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_BUDGET}">Financial Consumer Agency of Canada: Making a budget</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EF}">Financial Consumer Agency of Canada: Setting up an emergency fund</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_JOB}">Financial Consumer Agency of Canada: Losing your job</a>, reviewed December 28, 2026</li>
        <li><a href="${PLANNER}">Financial Consumer Agency of Canada: Budget Planner</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/sinking-funds-canada/">Sinking funds for irregular yearly bills</a></li>
        <li><a href="/blog/zero-based-budget-canada/">Zero-based budgeting in Canada</a></li>
        <li><a href="/blog/fifty-thirty-twenty-budget-canada/">The 50/30/20 budget in Canada</a></li>
        <li><a href="/blog/money-automation-stack-canada/">The money automation stack</a></li>
        <li><a href="/blog/side-income-benefits-tax-clawbacks-canada/">Side income, benefits and clawbacks</a></li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A buffer smooths uneven income. Setting aside the right amount for tax keeps the buffer honest.</strong></p>
        <p>The Canadian Tax Guide covers credits, deductions and instalments. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const irregularIncomeBudgetCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'budgeting-systems',
  slug: 'irregular-income-budget-canada',
  title: 'Budgeting With Irregular Income in Canada: Baseline Pay and a Buffer',
  excerpt:
    'Budget irregular income from a low month, hold deposits in a buffer account, and pay yourself a steady baseline. See a 12-month illustration with buffer balances.',
  content,
});
