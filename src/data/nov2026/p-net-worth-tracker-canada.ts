import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/budgeting-saving/budgeting-systems/';
const FCAC_BUDGET = 'https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html';
const FCAC_GOALS = 'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/savings-investment-goals.html';
const FCAC_EQUITY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/borrow-home-equity.html';
const PLANNER = 'https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner';

const disclaimer = 'General education, not financial or tax advice. Guidance on goals and home equity comes from the Financial Consumer Agency of Canada pages read December 28, 2026. Asset values, debts and net worth figures in the examples are illustrations for a made-up household, not averages, benchmarks or valuations. Home values, vehicle values and investment balances change, and registered account withdrawals can have tax consequences. Check account values on your statements and get advice for your situation.';

const content = `<div class="container">

    <div class="hook">
        Net worth is what you own minus what you owe, and tracking it once or twice a year shows whether the budget is actually building wealth. <span class="highlight">The budgeting methods that feed it are in the <a href="${HUB}">budgeting systems and apps hub</a>.</span>
    </div>

    <p>To track your net worth in Canada, list your assets at current values, list your debts at current balances, and subtract debts from assets. Do it on the same date each time, such as January 1 or twice a year, and compare the change. A net worth record is one way to see progress toward savings goals.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Net worth = total assets − total debts.</li>
            <li><a href="${FCAC_EQUITY}">FCAC</a> describes home equity as the difference between the home's appraised value and how much you owe on the mortgage, HELOC and other loans secured by the home.</li>
            <li><a href="${FCAC_GOALS}">FCAC</a> says to set a dollar amount and a timeframe for each goal, and to review savings and investing plans from time to time.</li>
            <li>Use statement balances and realistic values, and record the date of each snapshot.</li>
            <li>Track the trend over time rather than comparing yourself with others.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a labelled net worth worksheet for a made-up Canadian household, with a second snapshot one year later that splits the change into debt paid down, savings added and value changes.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is net worth?</a></li>
            <li><a href="#assets">What counts as an asset?</a></li>
            <li><a href="#debts">What counts as a debt?</a></li>
            <li><a href="#worksheet">Illustration: a net worth worksheet</a></li>
            <li><a href="#change">Illustration: what changed in a year</a></li>
            <li><a href="#how">How often should you track net worth?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is net worth?</h2>
    <p>Net worth is the value of everything you own minus everything you owe. A positive net worth means assets exceed debts. A negative net worth means debts exceed assets, which can happen early in a career or after borrowing for school.</p>
    <p>Net worth is a snapshot, not cash flow. A household can have a high net worth tied up in a home and still feel short of cash each month. That is why net worth tracking works best alongside a budget. <a href="${FCAC_BUDGET}">FCAC</a> says a budget helps you figure out how much money you get, spend and save.</p>

    <h2 id="assets">What counts as an asset?</h2>
    <p>Assets include cash, savings, investments, registered accounts, your home and other property, and sometimes vehicles. Use current values, not what you paid.</p>
    <ul>
        <li>Chequing and savings accounts, including emergency funds and sinking funds.</li>
        <li>TFSA, RRSP, FHSA, RESP and other investment accounts, at statement value.</li>
        <li>Workplace pension value, if your statement shows one.</li>
        <li>Home and other real estate, at a realistic current value.</li>
        <li>Vehicles, at a conservative resale value.</li>
    </ul>
    <p>Be consistent. If you include a vehicle one year, include it the next year too, so the change is meaningful.</p>

    <h2 id="debts">What counts as a debt?</h2>
    <p>Debts include mortgages, HELOCs, lines of credit, credit card balances, car loans, student loans and money owed to others. Use the current balance on each statement.</p>
    <p>For the home, <a href="${FCAC_EQUITY}">FCAC</a> says home equity is the difference between the home's appraised value and how much you owe on your mortgage, HELOC and other loans secured by the home. That equity is part of net worth, but it is not cash until the home is sold or borrowed against.</p>

    <h2 id="worksheet">What does a net worth worksheet look like?</h2>
    <p>It lists assets, totals them, lists debts, totals them, and subtracts. The worksheet below is an illustration for a made-up household.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: net worth worksheet for a made-up household, first snapshot</caption>
            <thead>
                <tr><th>Item</th><th>Type</th><th>Illustration value</th></tr>
            </thead>
            <tbody>
                <tr><td>Chequing and savings</td><td>Asset</td><td>$12,000</td></tr>
                <tr><td>TFSA</td><td>Asset</td><td>$28,000</td></tr>
                <tr><td>RRSP</td><td>Asset</td><td>$45,000</td></tr>
                <tr><td>Home</td><td>Asset</td><td>$650,000</td></tr>
                <tr><td>Vehicle</td><td>Asset</td><td>$18,000</td></tr>
                <tr><td>Total assets</td><td></td><td>$753,000</td></tr>
                <tr><td>Mortgage</td><td>Debt</td><td>$410,000</td></tr>
                <tr><td>Car loan</td><td>Debt</td><td>$9,000</td></tr>
                <tr><td>Credit card balance</td><td>Debt</td><td>$3,000</td></tr>
                <tr><td>Student loan</td><td>Debt</td><td>$11,000</td></tr>
                <tr><td>Total debts</td><td></td><td>$433,000</td></tr>
                <tr class="highlight-row"><td>Net worth: $753,000 − $433,000</td><td></td><td>$320,000</td></tr>
            </tbody>
        </table>
    </div>
    <p>In this illustration, home equity is $650,000 − $410,000 = $240,000, which is most of the $320,000 net worth. That is common for homeowners, and it shows why it helps to look at net worth with and without the home.</p>

    <h2 id="change">How do you see what changed in a year?</h2>
    <p>Take a second snapshot on the same date a year later, then compare each line. The second snapshot below is an illustration.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: second snapshot one year later, and the change on each line</caption>
            <thead>
                <tr><th>Item</th><th>First snapshot</th><th>One year later</th><th>Change</th></tr>
            </thead>
            <tbody>
                <tr><td>Chequing and savings</td><td>$12,000</td><td>$15,000</td><td>+$3,000</td></tr>
                <tr><td>TFSA</td><td>$28,000</td><td>$36,500</td><td>+$8,500</td></tr>
                <tr><td>RRSP</td><td>$45,000</td><td>$52,000</td><td>+$7,000</td></tr>
                <tr><td>Home</td><td>$650,000</td><td>$660,000</td><td>+$10,000</td></tr>
                <tr><td>Vehicle</td><td>$18,000</td><td>$15,000</td><td>−$3,000</td></tr>
                <tr><td>Mortgage</td><td>$410,000</td><td>$396,000</td><td>−$14,000</td></tr>
                <tr><td>Car loan</td><td>$9,000</td><td>$4,000</td><td>−$5,000</td></tr>
                <tr><td>Credit card balance</td><td>$3,000</td><td>$0</td><td>−$3,000</td></tr>
                <tr><td>Student loan</td><td>$11,000</td><td>$7,000</td><td>−$4,000</td></tr>
                <tr class="highlight-row"><td>Net worth</td><td>$320,000</td><td>$371,500</td><td>+$51,500</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic for the change</strong>
        <div class="example-calculation">
            <div class="line"><span>Assets one year later: $15,000 + $36,500 + $52,000 + $660,000 + $15,000</span><span>$778,500</span></div>
            <div class="line"><span>Debts one year later: $396,000 + $4,000 + $0 + $7,000</span><span>$407,000</span></div>
            <div class="line"><span>Net worth one year later</span><span>$371,500</span></div>
            <div class="line"><span>Debts paid down: $14,000 + $5,000 + $3,000 + $4,000</span><span>$26,000</span></div>
            <div class="line"><span>Savings and investments added, including value changes: $3,000 + $8,500 + $7,000</span><span>$18,500</span></div>
            <div class="line"><span>Home value change minus vehicle value change: $10,000 − $3,000</span><span>$7,000</span></div>
            <div class="line total"><span>$26,000 + $18,500 + $7,000</span><span>$51,500</span></div>
        </div>
        <p>In this illustration, net worth rose by $51,500. About $26,000 came from paying down debt, $18,500 from savings, investments and their growth, and $7,000 from the net change in home and vehicle values. Splitting the change shows which part came from the household's own saving and debt payments. All amounts are made up.</p>
    </div>

    <h2 id="how">How often should you track net worth?</h2>
    <p>Once or twice a year is enough for most households. Monthly changes are often noise from market moves and bill timing. <a href="${FCAC_GOALS}">FCAC</a> says to review your savings and investing plans from time to time, and that as you get older, your financial goals will change.</p>
    <p>Use the same date each year, collect statements from that date, and keep the worksheet in a spreadsheet or notebook. FCAC's <a href="${PLANNER}">Budget Planner</a> helps with the monthly budget that drives the change.</p>
    <p>Connect the record to your goals. If the savings line is not growing as planned, revisit the budget method, such as <a href="/blog/zero-based-budget-canada/">zero-based budgeting</a> or <a href="/blog/fifty-thirty-twenty-budget-canada/">the 50/30/20 budget</a>. Saving-rate targets are covered in <a href="/blog/saving-rate-targets-canada/">saving-rate targets</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Did net worth rise since the last snapshot?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: check how much came from saving and debt payments versus value changes.</div>
            <div class="flow-node result">No: look for new debt, missed savings or falling values, and adjust the budget.</div>
        </div>
    </div>

    <h2>When should you get help?</h2>
    <p>If debts keep growing or net worth keeps falling, a non-profit credit counsellor can help with a debt plan. For questions about pension values or tax on withdrawals, a financial planner or tax professional can help.</p>


    <h2 id="home">Should you look at net worth without the home?</h2>
    <p>Yes, as a second view. Home equity can dominate the total, as in the illustration above, and a change in the estimated home value can move net worth even when saving and debt payments did not change. A second total that leaves out the home and the mortgage shows the financial assets and other debts more clearly.</p>
    <p>Do the same with a vehicle if its value is uncertain. The point is consistency: calculate the extra view the same way each year. <a href="${FCAC_EQUITY}">FCAC</a> describes home equity as the difference between the home's appraised value and the amounts owed on the mortgage, HELOC and other loans secured by the home. If there is a HELOC balance, subtract it when you calculate equity.</p>
    <p>An estimated home value is not a sale price. Use a conservative figure and note the source of the estimate, such as a recent assessment or a range from comparable sales, and use a similar method next year.</p>

    <h2 id="registered">How should registered accounts and pensions be recorded?</h2>
    <p>Record the statement value on the snapshot date. TFSA, RRSP, FHSA and RESP balances belong on the asset side at that value. If a workplace pension statement shows a value, include it and note that it is a statement value, not cash you can withdraw today.</p>
    <p>Do not subtract future tax from an RRSP unless you do it every year and label it. Mixing a before-tax value one year and an after-tax estimate the next year makes the change hard to read. If you want an after-tax view, keep it as a separate line and apply it consistently.</p>
    <p>RESP money saved for a child is still an asset on the household worksheet if you are tracking the household, but label it so you remember the purpose. The same applies to money held for someone else.</p>

    <h2 id="steps-nw">What are the steps for a yearly net worth snapshot?</h2>
    <p>Use one date each year, list assets and debts from statements, subtract debts from assets, and compare the result with last year.</p>
    <ul class="checklist">
        <li>Pick one date and use it every year.</li>
        <li>Collect statements for accounts, loans and cards dated on or near that day.</li>
        <li>List assets at current values, using the same items as last year.</li>
        <li>List debts at current balances, including any HELOC or line of credit.</li>
        <li>Subtract total debts from total assets.</li>
        <li>Calculate a second total without the home and mortgage.</li>
        <li>Compare each line with last year's snapshot and note what changed.</li>
        <li>Write one action for the next year, such as a savings amount or a debt to pay down.</li>
    </ul>
    <p><a href="${FCAC_GOALS}">FCAC</a> says to identify and prioritize goals, set a dollar amount for each goal, and set a timeframe. It also says to review savings and investing plans from time to time, because goals change. A yearly net worth snapshot is a practical time to do that review.</p>
    <p>FCAC says you are generally better off paying down debt first, because the interest paid on debt is usually more than what you can earn by investing. If the debt lines are growing while savings are flat, that comparison belongs in the next year's action.</p>
    <p>Keep the worksheet private and backed up. It lists account balances, so store it where you store other financial records, not in a shared document you would not want exposed.</p>


    <h2 id="mistakes">What mistakes make a net worth comparison misleading?</h2>
    <p>Changing the list of items is the most common problem. If a vehicle is included one year and left out the next, the change mixes a method change with a real change. Keep the same items, and note any item you add or remove.</p>
    <p>Using purchase prices instead of current values is another problem. A home or vehicle should be recorded at a current estimate, and investments at statement value. Purchase price can stay in your notes, but it should not replace the current value on the worksheet.</p>
    <p>Comparing snapshots from different times of year can also mislead, because bonuses, tax refunds and annual bills change cash balances. Use the same date, and note anything unusual that happened near that date.</p>
    <p>Finally, do not treat a rise caused only by a higher home estimate as proof that saving improved. Split the change into debt payments, savings and value changes, as in the illustration, before deciding what to do next.</p>


    <p>Date each snapshot and keep the previous year's worksheet beside the new one. Seeing both columns makes missed items easier to spot, and it keeps the yearly comparison together in one place for the next review.</p>

    <h2>Frequently asked questions</h2>
    <h3>How do I calculate my net worth?</h3>
    <p>Add up what you own at current values, add up what you owe at current balances, and subtract debts from assets.</p>
    <h3>Should I include my home in net worth?</h3>
    <p>Yes, if you own it, along with the mortgage. It can help to also look at net worth without the home, because home equity is not cash.</p>
    <h3>Should I include my car?</h3>
    <p>You can, at a conservative resale value. Be consistent from one snapshot to the next.</p>
    <h3>Are RRSP and TFSA balances included?</h3>
    <p>Yes, at statement value. Keep in mind that RRSP withdrawals are taxable, so the after-tax value can be lower.</p>
    <h3>How often should I update my net worth?</h3>
    <p>Once or twice a year, on the same date, is enough for most households.</p>
    <h3>What is a good net worth?</h3>
    <p>There is no single number. The useful comparison is your own trend over time and progress toward your goals.</p>
    <h3>Can net worth be negative?</h3>
    <p>Yes. If debts exceed assets, net worth is negative. Paying down debt and saving can move it up over time.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_BUDGET}">Financial Consumer Agency of Canada: Making a budget</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_GOALS}">Financial Consumer Agency of Canada: Setting savings and investment goals</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EQUITY}">Financial Consumer Agency of Canada: Borrowing against home equity</a>, reviewed December 28, 2026</li>
        <li><a href="${PLANNER}">Financial Consumer Agency of Canada: Budget Planner</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/zero-based-budget-canada/">Zero-based budgeting in Canada</a></li>
        <li><a href="/blog/fifty-thirty-twenty-budget-canada/">The 50/30/20 budget in Canada</a></li>
        <li><a href="/blog/sinking-funds-canada/">Sinking funds for irregular yearly bills</a></li>
        <li><a href="/blog/irregular-income-budget-canada/">Budgeting with irregular income</a></li>
        <li><a href="/blog/saving-rate-targets-canada/">Saving-rate targets</a></li>
        <li><a href="/blog/money-automation-stack-canada/">The money automation stack</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Net worth tracks what you keep. Tax on income and withdrawals affects how much you keep.</strong></p>
        <p>The Canadian Tax Guide covers credits, deductions and refund planning. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const netWorthTrackerCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'budgeting-systems',
  slug: 'net-worth-tracker-canada',
  title: 'How to Track Your Net Worth in Canada: A Simple Yearly Worksheet',
  excerpt:
    'Net worth is what you own minus what you owe. See a labelled worksheet and a one-year comparison that splits the change into debt paid, savings and values.',
  content,
});
