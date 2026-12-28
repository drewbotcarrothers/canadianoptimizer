import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/real-estate/heloc-smith-manoeuvre/';
const FCAC_HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const FCAC_LOC = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html';
const FCAC_RISE = 'https://www.canada.ca/en/financial-consumer-agency/services/interest-rates-rise.html';
const BOC_DIGEST = 'https://www.bankofcanada.ca/rates/daily-digest/';

const disclaimer = 'General education, not mortgage, tax or legal advice. Payment rules and borrower guidance come from the Financial Consumer Agency of Canada pages read December 28, 2026. The prime rate comes from the Bank of Canada Daily Digest, read the same day. Balances, rates, payment amounts and timelines in the examples are illustrations, not a lender quote or a repayment promise. Minimum payment rules differ by lender and are set in your credit agreement. Confirm your minimum payment and rate with your lender.';

const content = `<div class="container">

    <div class="hook">
        Paying only the interest on a HELOC keeps the monthly payment low, but the balance you borrowed stays exactly where it is. <span class="highlight">Where repayment fits in a wider home equity plan is covered in the <a href="${HUB}">HELOC and Smith Manoeuvre hub</a>.</span>
    </div>

    <p>Interest-only HELOC payments in Canada cover the interest charged for the month and nothing more, so the principal stays owing until you pay extra. The Financial Consumer Agency of Canada says your lender may require only the interest, or part of the principal and the interest, and warns that if you only pay the interest, you won't pay off your loan. Paying more than the minimum is what reduces the balance.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_HELOC}">FCAC</a> says that as part of your regular HELOC payments, your lender may require that you pay only the interest, or part of the principal and the interest.</li>
            <li>FCAC lists "if you only pay the interest, you won't pay off your loan" among HELOC risks.</li>
            <li>FCAC says a repayment schedule that includes more than your minimum payments may significantly reduce your interest costs.</li>
            <li><a href="${FCAC_LOC}">FCAC's lines of credit page</a> says the minimum payment is usually equal to the monthly interest, and paying only the interest means you'll never pay off the debt.</li>
            <li>You can make payments or repay the balance at any time, according to FCAC.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a labelled repayment illustration that sets an interest-only payment beside fixed extra principal payments on the same balance, showing how many months each path takes and how much interest each path pays.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is an interest-only HELOC payment?</a></li>
            <li><a href="#minimum">Is the minimum payment always interest only?</a></li>
            <li><a href="#example">Illustration: interest only versus paying extra</a></li>
            <li><a href="#rates">What happens to the payment when rates rise?</a></li>
            <li><a href="#plan">How do you build a repayment plan?</a></li>
            <li><a href="#invest">What if the HELOC is used for investing?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is an interest-only HELOC payment?</h2>
    <p>It is a payment that equals the interest charged on the borrowed balance for the period, so none of it reduces the principal. <a href="${FCAC_HELOC}">FCAC</a> says you repay your HELOC by making regular payments, and that your lender may require that you pay only the interest part, or part of the principal and the interest.</p>
    <p>FCAC also says you can make payments or repay the balance at any time. So even when the required payment is interest only, you can add principal whenever you choose. The choice is yours unless your agreement says otherwise.</p>
    <p>The risk is that interest-only payments can feel affordable while the debt stays in place. FCAC lists this directly: if you only pay the interest, you won't pay off your loan. It also notes that a HELOC reduces the equity in your home, which may affect your financial stability and limit future options if you want to sell.</p>

    <h2 id="minimum">Is the minimum payment always interest only?</h2>
    <p>Not always. FCAC says the lender may require only the interest, or part of the principal and the interest. <a href="${FCAC_LOC}">FCAC's lines of credit page</a> says that usually your payment is equal to the monthly interest, but the word "usually" leaves room for lenders that require some principal.</p>
    <p>Check your credit agreement and statement. FCAC says federally regulated lenders must disclose the amount of the minimum payment required in each payment period and a brief description of how they calculate it, and that the monthly statement shows the minimum payment and its due date.</p>

    <h2 id="example">How long does it take to repay a HELOC if you pay more than the interest?</h2>
    <p>It depends on how much principal you add each month. The illustration below uses a $40,000 balance and an illustration rate of 5.45%, made up of the Bank of Canada prime rate of 4.95% on December 23, 2026, from the <a href="${BOC_DIGEST}">Daily Digest</a>, plus an illustration margin of 0.50%. Interest is estimated as balance × 5.45% ÷ 12, and the rate is assumed to stay the same.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: $40,000 HELOC balance at 5.45%, interest-only payments versus fixed principal payments</caption>
            <thead>
                <tr><th>Repayment approach</th><th>First month's payment</th><th>Months to repay</th><th>Total interest paid</th><th>Balance after 60 months</th></tr>
            </thead>
            <tbody>
                <tr><td>Interest only</td><td>$181.67</td><td>Never, while only interest is paid</td><td>$181.67 every month, indefinitely</td><td>$40,000</td></tr>
                <tr><td>Interest plus $500 principal</td><td>$681.67</td><td>80</td><td>$7,357.50</td><td>$10,000</td></tr>
                <tr class="highlight-row"><td>Interest plus $1,000 principal</td><td>$1,181.67</td><td>40</td><td>$3,724.17</td><td>$0</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic for the first month</strong>
        <div class="example-calculation">
            <div class="line"><span>Interest: $40,000 × 5.45% ÷ 12</span><span>$181.67</span></div>
            <div class="line"><span>Interest plus $500 principal</span><span>$681.67</span></div>
            <div class="line"><span>Interest plus $1,000 principal</span><span>$1,181.67</span></div>
            <div class="line total"><span>Months to clear $40,000 at $500 a month of principal</span><span>80</span></div>
        </div>
        <p>The months and total interest come from a month-by-month calculation: each month the interest is charged on the remaining balance, the fixed principal amount is subtracted, and the interest is added up until the balance reaches zero. The interest-only row never reaches zero because the principal is never reduced. Real lenders may calculate interest daily and may change the rate.</p>
    </div>
    <p>The illustration shows the trade-off in plain terms. Paying $500 a month of principal clears the illustration balance in 80 months and costs about $7,357 in interest. Paying $1,000 a month of principal clears it in 40 months and costs about $3,724. Paying only the interest keeps the payment at $181.67 but leaves the full $40,000 owing after 60 months, and after any number of months.</p>

    <h2 id="rates">What happens to an interest-only payment when rates rise?</h2>
    <p>The payment rises with the rate, because the payment is the interest. <a href="${FCAC_HELOC}">FCAC</a> says most HELOCs have a variable interest rate, and that a change in the lender's prime rate may increase your minimum monthly payment amounts. It advises making sure you can afford higher payments if interest rates change.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: interest-only payment on a $40,000 balance at three illustration rates</caption>
            <thead>
                <tr><th>Illustration rate</th><th>Monthly interest on $40,000</th></tr>
            </thead>
            <tbody>
                <tr><td>5.45%</td><td>$181.67</td></tr>
                <tr><td>5.95%</td><td>$198.33</td></tr>
                <tr class="highlight-row"><td>6.45%</td><td>$215.00</td></tr>
            </tbody>
        </table>
    </div>
    <p>In this illustration, a one-point rise adds $33.33 a month to the interest-only payment on $40,000, and the balance still does not fall. <a href="${FCAC_RISE}">FCAC's page on rising rates</a> suggests paying down debt as much as possible to deal with a rise in interest rates.</p>

    <h2 id="plan">How do you build a repayment plan for a HELOC?</h2>
    <p>Set a principal amount you can pay every month, automate it, and review it when the rate changes. <a href="${FCAC_HELOC}">FCAC</a> says to establish a repayment schedule and stick to it, and to consider a repayment schedule that includes more than your minimum payments, which may significantly reduce your interest costs.</p>
    <ul class="checklist">
        <li>Find the minimum payment rule in your credit agreement.</li>
        <li>Write down the borrowed balance and the current rate from your latest statement.</li>
        <li>Pick a monthly principal amount and a target payoff date.</li>
        <li>Set an automatic payment for the minimum plus that principal amount.</li>
        <li>Use lump sums, such as a tax refund or bonus, to reduce principal.</li>
        <li>Review the plan when prime changes.</li>
    </ul>

    <div class="flowchart">
        <div class="flow-node decision">Are you paying only the interest today?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: choose a principal amount and a payoff date, then automate the extra payment.</div>
            <div class="flow-node result">No: check that the principal portion still meets your payoff date after any rate change.</div>
        </div>
    </div>
    <p>A budget makes the extra payment easier to keep. See <a href="/blog/money-automation-stack-canada/">the money automation stack</a> for setting up automatic transfers, and <a href="/blog/emergency-fund-heloc-investments-canada/">emergency funds: cash, a HELOC and investments</a> for when a HELOC is used as a backup.</p>

    <h2 id="invest">What if the HELOC is used for investing?</h2>
    <p>Some strategies deliberately pay only the interest on the investment portion of a HELOC, but that does not remove the debt. The structure and the tracing rules are covered in <a href="/blog/smith-maneuver-canada-steps-risks/">the Smith Manoeuvre guide</a> and <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a>. Whether interest is deductible depends on how the borrowed money is used, so get tax advice for your own file.</p>
    <p>Even when interest is deductible, the principal still has to be repaid eventually, and the investment can fall in value. Keep a written plan for how and when the balance will come down.</p>

    <h2>When should you get professional help?</h2>
    <p>Contact your lender early if you can no longer afford more than the interest, or if the balance keeps growing because new withdrawals outpace payments. A credit counsellor can help you build a repayment plan. If the HELOC is used for investing or business, ask a tax professional about deductibility.</p>


    <h2 id="budget-io">How do you fit an interest-only payment into a monthly budget?</h2>
    <p>Treat the interest as a bill that can change, and add a separate principal amount if the goal is to reduce the balance. If the budget only covers the interest, the balance stays where it is.</p>
    <p><a href="${FCAC_HELOC}">FCAC</a> says that if you only pay the interest, you won't pay off your loan. A repayment plan therefore needs a principal amount, even if that amount is small at first. Write the principal amount into the budget as its own line so it is not skipped when other costs rise.</p>
    <p>If income varies, set the principal payment from a conservative month. See <a href="/blog/money-automation-stack-canada/">the money automation stack</a> for setting transfers automatically after payday.</p>

    <h2 id="redraw">What happens if you borrow again while repaying?</h2>
    <p>A HELOC is revolving. Paying principal can free up room to borrow again, depending on the product and on how much of the home's value is already borrowed. If you redraw the amount you just repaid, the balance does not fall.</p>
    <p>Keep a simple record: starting balance, interest paid, principal paid, and new amounts borrowed. The ending balance should equal the starting balance, minus principal paid, plus new borrowing. If new borrowing matches principal paid, the repayment plan is not reducing the debt.</p>
    <p>FCAC says lenders may approve a higher limit than you need, and that a lower limit may help prevent unnecessary borrowing. If redrawing is a habit, ask whether a lower limit would help. Limit rules are covered in <a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits</a>.</p>

    <h2 id="review-io">How often should you review an interest-only HELOC?</h2>
    <p>Review it when the rate changes, when the balance changes, and at least a few times a year even if nothing seems different. A variable rate can change the interest portion without any new borrowing.</p>
    <p>At each review, check whether the payment covered only interest, how much principal was paid, and whether the planned payoff date is still realistic. If the balance is not falling, raise the principal amount or stop new borrowing.</p>
    <p>If the payment is becoming hard to meet, contact the lender early and ask what options exist. <a href="${FCAC_RISE}">FCAC's rising-rates page</a> discusses pressure from higher interest costs. A second mortgage is a different repayment structure, compared in <a href="/blog/heloc-vs-second-mortgage-canada/">HELOC vs second mortgage</a>.</p>


    <h2 id="extra-payment">What should an extra payment be applied to?</h2>
    <p>Ask the lender how an extra payment is applied. If the required payment is interest only, an extra amount should reduce principal, but confirm that on the statement after the payment. The next statement should show a lower balance if no new amount was borrowed.</p>
    <p>Keep the extra payment separate from the required payment in your records. That makes it easier to see whether the repayment plan is working. If the balance is unchanged after several extra payments, ask the lender to explain how the payments were applied.</p>
    <p>A written repayment target helps. Choose a balance you want to reach by a date, then check progress against that target at each review. If the balance is not moving toward it, change the extra payment or stop new borrowing before the date arrives.</p>

    <h2>Frequently asked questions</h2>
    <h3>Do I have to pay principal on a HELOC?</h3>
    <p>Not always as part of the minimum. FCAC says your lender may require only the interest, or part of the principal and the interest. You can always pay principal voluntarily.</p>
    <h3>What happens if I only pay the interest on my HELOC?</h3>
    <p>The balance stays owing. FCAC says if you only pay the interest, you won't pay off your loan.</p>
    <h3>Can I pay off my HELOC at any time?</h3>
    <p>Yes. FCAC says you can make payments or repay the balance at any time.</p>
    <h3>Does paying more than the minimum save interest?</h3>
    <p>Yes. FCAC says a repayment schedule that includes more than your minimum payments may significantly reduce your interest costs.</p>
    <h3>Will my interest-only payment change if rates rise?</h3>
    <p>Likely yes. FCAC says a change in the lender's prime rate may increase your minimum monthly payment amounts.</p>
    <h3>Is interest charged on the full credit limit?</h3>
    <p>No. FCAC says with a HELOC, you only pay interest on the amount you borrow.</p>
    <h3>Where do I find my minimum payment?</h3>
    <p>On your statement and in your credit agreement. FCAC says the monthly statement shows the minimum payment and its due date.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_LOC}">Financial Consumer Agency of Canada: Lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_RISE}">Financial Consumer Agency of Canada: Managing your money when interest rates rise</a>, reviewed December 28, 2026</li>
        <li><a href="${BOC_DIGEST}">Bank of Canada: Daily Digest, prime rate</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/heloc-interest-rate-canada/">HELOC interest rates: prime, margin and payments</a></li>
        <li><a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits: the 65% cap and equity rules</a></li>
        <li><a href="/blog/heloc-vs-second-mortgage-canada/">HELOC vs second mortgage</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre: steps, deductibility and risks</a></li>
        <li><a href="/blog/personal-line-of-credit-canada/">Personal lines of credit</a></li>
        <li><a href="/blog/emergency-fund-heloc-investments-canada/">Emergency funds: cash, a HELOC and investments</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The payment decides how fast the balance falls. The use of the money decides whether the interest is deductible.</strong></p>
        <p>The Canadian Tax Guide covers interest deductibility and the records behind it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const interestOnlyHelocPaymentsCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'heloc-smith-manoeuvre',
  slug: 'interest-only-heloc-payments-canada',
  title: 'Interest-Only HELOC Payments in Canada: What They Cost Over Time',
  excerpt:
    'Interest-only HELOC payments keep the balance owing. FCAC warns you will not pay off the loan. See a labelled repayment illustration with extra principal.',
  content,
});
