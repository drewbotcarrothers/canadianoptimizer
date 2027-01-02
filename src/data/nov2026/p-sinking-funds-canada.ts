import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/budgeting-saving/budgeting-systems/';
const FCAC_EF = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html';
const FCAC_BUDGET = 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html';
const FCAC_GOALS = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/savings-investment-goals.html';
const PLANNER = 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner';

const disclaimer = 'General education, not financial advice. Guidance on budgets, occasional expenses and savings accounts comes from the Financial Consumer Agency of Canada pages read December 28, 2026. Expense amounts, dates and monthly transfers in the examples are illustrations for a made-up household, not average costs or recommendations. Your own bills, due dates and account fees will differ. Check account fees and withdrawal rules with your financial institution.';

const content = `<div class="container">

    <div class="hook">
        A sinking fund turns a big bill that arrives once or twice a year into a small, predictable monthly transfer. <span class="highlight">It is one piece of a household money system, and the rest is in the <a href="${HUB}">budgeting systems and apps hub</a>.</span>
    </div>

    <p>A sinking fund is money you set aside a little at a time for a known expense that does not come every month, such as car insurance paid yearly, winter tires or holiday spending. The Financial Consumer Agency of Canada says occasional expenses should already be planned for in your budget, unlike true emergencies. The monthly amount is the expected cost divided by the months until it is due.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_EF}">FCAC</a> says not to confuse unexpected expenses with occasional expenses such as school supplies, winter tires or holiday expenses, which should already be planned for in your budget.</li>
            <li><a href="${FCAC_BUDGET}">FCAC's budget page</a> says to identify short-term and long-term goals and make saving for those goals part of your budget.</li>
            <li>FCAC describes short-term goals as 2 years or less, and says short-term savings should be protected and easily accessible.</li>
            <li>The monthly sinking-fund amount is the expected cost divided by the number of months until the bill is due.</li>
            <li>Keep sinking funds separate from the emergency fund, which FCAC describes as money set aside for unexpected expenses.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's distinction between occasional expenses and emergencies turned into a sinking-fund calendar, with a labelled illustration that converts six yearly bills into one monthly transfer and checks the balance before each due date.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a sinking fund?</a></li>
            <li><a href="#diff">How is a sinking fund different from an emergency fund?</a></li>
            <li><a href="#calc">How do you calculate a sinking fund?</a></li>
            <li><a href="#calendar">Illustration: a yearly sinking-fund calendar</a></li>
            <li><a href="#where">Where should sinking-fund money sit?</a></li>
            <li><a href="#setup">How do you set up sinking funds?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a sinking fund?</h2>
    <p>A sinking fund is a savings bucket for a planned expense that arrives less often than monthly. You add a set amount each month, then pay the bill from the bucket when it comes due, so the bill does not have to come out of that month's pay.</p>
    <p><a href="${FCAC_EF}">FCAC's emergency fund page</a> draws the line that makes this useful: don't confuse unexpected expenses with occasional expenses such as school supplies, winter tires or holiday expenses, because occasional expenses should already be planned for in your budget. A sinking fund is the plan for those occasional expenses.</p>
    <p><a href="${FCAC_BUDGET}">FCAC's budget page</a> says a budget helps you figure out how much money you get, spend and save, and that making a budget can help you live within your means. Sinking funds fit inside that budget as savings lines with a purpose and a date.</p>

    <h2 id="diff">How is a sinking fund different from an emergency fund?</h2>
    <p>A sinking fund pays for a known expense with a rough date and amount. An emergency fund pays for surprises. <a href="${FCAC_EF}">FCAC</a> describes an emergency fund as money you set aside to pay for unexpected expenses, and gives car repairs, an urgent veterinarian visit, job loss and health problems as examples.</p>
    <p>FCAC says an emergency is a major and sudden need that's not part of your current budget and that's unplanned. A bill you know is coming, even if it is large, is planned. Using the emergency fund for predictable bills leaves less for real emergencies.</p>

    <div class="table-wrapper">
        <table>
            <caption>Sinking fund compared with an emergency fund, using FCAC's descriptions of occasional and unexpected expenses</caption>
            <thead>
                <tr><th>Question</th><th>Sinking fund</th><th>Emergency fund</th></tr>
            </thead>
            <tbody>
                <tr><td>What is it for?</td><td>Occasional expenses planned in the budget, such as winter tires or holiday expenses</td><td>Unexpected expenses, such as car repairs or job loss</td></tr>
                <tr><td>Do you know the date?</td><td>Roughly, yes</td><td>No</td></tr>
                <tr><td>Do you know the amount?</td><td>Roughly, from last year's bill or a quote</td><td>No</td></tr>
                <tr class="highlight-row"><td>What happens after you use it?</td><td>Start saving again for the next due date</td><td>Rebuild it; FCAC suggests restarting savings once income recovers</td></tr>
            </tbody>
        </table>
    </div>
    <p>Emergency fund sizing is covered in the <a href="/blog/emergency-fund-calculator-canada/">emergency fund calculator</a> and <a href="/blog/emergency-fund-heloc-investments-canada/">emergency funds: cash, a HELOC and investments</a>.</p>

    <h2 id="calc">How do you calculate a sinking fund?</h2>
    <p>Divide the expected cost by the number of months until it is due. If you already have some money saved for it, subtract that first. If the bill comes every year, divide by 12 once the fund is running.</p>

    <div class="example-box">
        <strong>Example: illustration of one sinking fund</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration yearly car insurance bill</span><span>$1,800</span></div>
            <div class="line"><span>Months until due</span><span>12</span></div>
            <div class="line total"><span>Monthly transfer: $1,800 ÷ 12</span><span>$150</span></div>
        </div>
        <p>The $1,800 is made up for the illustration. Use your own renewal notice. If the bill is due in 6 months and nothing is saved yet, the monthly transfer would be $1,800 ÷ 6, or $300.</p>
    </div>

    <h2 id="calendar">What does a yearly sinking-fund calendar look like?</h2>
    <p>It lists each occasional expense, its expected amount, its due month and its monthly transfer, then adds the transfers into one monthly total. The calendar below is an illustration for a made-up household.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: six occasional expenses for a made-up household, with monthly sinking-fund transfers</caption>
            <thead>
                <tr><th>Illustration expense</th><th>Illustration yearly amount</th><th>Due</th><th>Monthly transfer</th></tr>
            </thead>
            <tbody>
                <tr><td>Car insurance paid yearly</td><td>$1,800</td><td>March</td><td>$150.00</td></tr>
                <tr><td>Holiday spending</td><td>$1,200</td><td>December</td><td>$100.00</td></tr>
                <tr><td>Winter tires replacement</td><td>$900</td><td>November</td><td>$75.00</td></tr>
                <tr><td>Home insurance paid yearly</td><td>$1,440</td><td>June</td><td>$120.00</td></tr>
                <tr><td>School supplies and activities</td><td>$600</td><td>September</td><td>$50.00</td></tr>
                <tr><td>Vehicle registration and maintenance</td><td>$480</td><td>August</td><td>$40.00</td></tr>
                <tr class="highlight-row"><td>Total</td><td>$6,420</td><td></td><td>$535.00</td></tr>
            </tbody>
        </table>
    </div>
    <p>In this illustration, the household moves $535 a month into sinking funds, which adds up to $6,420 over 12 months, matching the yearly total. Each monthly figure is the yearly amount divided by 12. When a bill is paid, that bucket empties and starts filling again for next year.</p>
    <p>If you start mid-year, the first cycle may be shorter. For example, if the illustration holiday spending of $1,200 is due in 4 months and nothing is saved, the transfer would be $300 a month until December, then $100 a month after that.</p>

    <h2 id="where">Where should sinking-fund money sit?</h2>
    <p>In a savings account that is easy to access, separate from day-to-day spending. <a href="${FCAC_GOALS}">FCAC's savings goals page</a> says that if you're saving for a major purchase within a year or two, your focus will be on building savings, and you'll want to keep your money protected and easily accessible. It lists savings accounts, short-term deposits and short-term GICs among short-term options.</p>
    <p>FCAC describes short-term goals as 2 years or less. Most sinking funds fall in that range. <a href="${FCAC_EF}">FCAC</a> suggests a savings account that is separate from the account used for day-to-day transactions, has no or low transaction fees, and allows withdrawals without penalty, in the context of emergency savings. The same features suit sinking funds.</p>
    <p>You don't need a separate account for every bucket. One savings account with a simple list or spreadsheet that tracks each bucket's balance can work. Where to hold cash is covered in <a href="/blog/hisa-vs-cash-etf-canada/">HISA vs cash ETFs</a>.</p>

    <h2 id="setup">How do you set up sinking funds?</h2>
    <p>List the occasional expenses from the last 12 months, estimate each amount, divide by the months until due, and automate the total transfer on payday.</p>
    <ul class="checklist">
        <li>Review last year's bank and card statements for bills that came once or twice a year.</li>
        <li>Add known upcoming costs, such as a planned trip or a replacement appliance.</li>
        <li>Estimate each amount, rounding up if prices may rise.</li>
        <li>Divide each amount by the months until it is due.</li>
        <li>Add the monthly amounts to get one transfer.</li>
        <li>Automate the transfer on payday, and track each bucket's balance.</li>
        <li>Update the amounts when a bill changes.</li>
    </ul>
    <p>FCAC's <a href="${PLANNER}">Budget Planner</a> lets you create a personalized budget and add your own items, so you can add sinking-fund lines. Automation is covered in <a href="/blog/money-automation-stack-canada/">the money automation stack</a>, and yearly bill reviews in <a href="/blog/fixed-cost-audit-canada/">the annual fixed-cost audit</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Is the expense known and expected?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: give it a sinking fund with a monthly transfer.</div>
            <div class="flow-node result">No, it is sudden and unplanned: that is what the emergency fund is for.</div>
        </div>
    </div>

    <h2>When should you get help?</h2>
    <p>If occasional bills keep landing on credit and the balance is not paid off each month, a non-profit credit counsellor can help you build a budget that includes sinking funds. FCAC's budget page links to its Budget Planner as a free starting point.</p>


    <h2 id="missed">What if you cannot fund every sinking fund at once?</h2>
    <p>Fund the bills with the nearest due dates first, and start smaller transfers for bills that are farther away. A bill due in two months needs a larger monthly amount than the same bill due in ten months, if nothing is saved yet.</p>
    <p>If the monthly total is more than the budget can spare, reduce the estimate only when the estimate was padded, or drop a want-type occasional expense, such as a trip, before dropping a required renewal such as insurance. <a href="${FCAC_BUDGET}">FCAC</a> says a budget can help set spending limits, reduce costs and save more, and live within your means. A sinking-fund plan that the monthly budget cannot support needs a smaller list or a lower spending amount elsewhere.</p>
    <p>Do not borrow from the emergency fund to start a sinking fund for a known bill if that leaves no money for surprises. Build the nearest sinking fund from current cash flow, even if the first cycle is only partly funded.</p>

    <h2 id="changes">What happens when the bill is higher or lower than planned?</h2>
    <p>If the bill is lower, leave the extra in that bucket for next year, or move it to another sinking fund that is behind. If the bill is higher, pay the difference from another bucket or from that month's wants, and raise next year's monthly transfer.</p>
    <p>Update the calendar when a renewal notice arrives. <a href="${FCAC_BUDGET}">FCAC</a> says to update a budget with changes such as a bill increase. A sinking fund is one of those budget lines.</p>
    <p>Once a year, review the list. Add occasional expenses that appeared during the year, and remove ones that will not repeat. Check that the monthly transfers still add up to the yearly amounts.</p>

    <h2 id="budget-fit">How do sinking funds fit with a monthly budget?</h2>
    <p>Treat the total monthly transfer as one savings line, or as several named lines, in the monthly budget. In a zero-based budget, each sinking fund is a job. In a 50/30/20 budget, the transfer sits in needs or wants depending on the bill, and the money is held until it is due.</p>
    <p>See <a href="/blog/zero-based-budget-canada/">zero-based budgeting</a> and <a href="/blog/fifty-thirty-twenty-budget-canada/">the 50/30/20 budget</a> for those methods. If income varies, fund sinking transfers from the baseline month, not from a high month only. See <a href="/blog/irregular-income-budget-canada/">budgeting with irregular income</a>.</p>
    <p>The monthly budget still has to cover regular bills. Sinking funds do not replace an emergency fund, and they do not replace the monthly grocery and housing lines. They only smooth bills that arrive less often than monthly.</p>


    <h2 id="shared">How do sinking funds work if you share expenses?</h2>
    <p>Agree on which occasional bills are shared and who moves the monthly transfer. A shared yearly bill, such as home insurance, can have one sinking fund that both people contribute to. Personal occasional costs can stay in personal buckets.</p>
    <p>Write the list down so both people use the same amounts and due months. Review it together when a renewal notice arrives. The <a href="/blog/couples-money-system-canada/">couples money system</a> covers how shared bills can be paid from a joint account.</p>
    <p>If one person pays a shared bill from a personal account, record that the sinking fund was used, so the bucket is not counted twice. The goal is a clear balance for each planned bill, not a perfect account setup.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is a sinking fund in simple terms?</h3>
    <p>It is money saved gradually for a planned expense that does not come every month, so the bill is paid from savings instead of that month's income.</p>
    <h3>Is a sinking fund the same as an emergency fund?</h3>
    <p>No. FCAC separates occasional expenses, which should be planned for in the budget, from unexpected expenses, which an emergency fund covers.</p>
    <h3>How much should I put in a sinking fund each month?</h3>
    <p>The expected cost divided by the months until it is due. For a yearly bill, that is the yearly amount divided by 12.</p>
    <h3>How many sinking funds should I have?</h3>
    <p>As many as you have regular occasional expenses. You can track them as separate buckets inside one savings account.</p>
    <h3>Where should I keep sinking-fund money?</h3>
    <p>In an accessible savings account. FCAC says short-term savings should be protected and easily accessible.</p>
    <h3>What if I start saving late for a bill?</h3>
    <p>Divide the remaining amount by the months left. The monthly transfer will be higher for that first cycle.</p>
    <h3>Should I use a credit card for occasional bills instead?</h3>
    <p>A card can pay the bill, but the money still has to come from somewhere. A sinking fund sets it aside in advance so the bill does not become card debt.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_EF}">Financial Consumer Agency of Canada: Setting up an emergency fund</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_BUDGET}">Financial Consumer Agency of Canada: Making a budget</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_GOALS}">Financial Consumer Agency of Canada: Setting savings and investment goals</a>, reviewed December 28, 2026</li>
        <li><a href="${PLANNER}">Financial Consumer Agency of Canada: Budget Planner</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/money-automation-stack-canada/">The money automation stack</a></li>
        <li><a href="/blog/fixed-cost-audit-canada/">The annual fixed-cost audit</a></li>
        <li><a href="/blog/best-budgeting-apps-canada/">Best budgeting apps in Canada</a></li>
        <li><a href="/blog/couples-money-system-canada/">A couples money operating system</a></li>
        <li><a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator</a></li>
        <li><a href="/blog/hisa-vs-cash-etf-canada/">HISA vs cash ETFs</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A sinking fund plans the bill. Planning ahead also keeps tax refunds and credits working for you.</strong></p>
        <p>The Canadian Tax Guide covers credits, deductions and refund planning. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/rent-to-own-canada/">Rent-to-Own in Canada: Total Costs, Returns and Alternatives</a></li>
        <li><a href="/blog/payday-loans-canada/">Payday Loans in Canada: Maximum Fees, Risks and Alternatives</a></li>
        <li><a href="/blog/debt-snowball-vs-avalanche-canada/">Debt Snowball vs Avalanche in Canada: Which Pays Off Faster?</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const sinkingFundsCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'budgeting-systems',
  slug: 'sinking-funds-canada',
  title: 'Sinking Funds in Canada: How to Save for Irregular Yearly Bills',
  excerpt:
    'A sinking fund saves monthly for planned occasional bills like winter tires or holiday spending. See how to calculate one and build a yearly calendar.',
  content,
});
