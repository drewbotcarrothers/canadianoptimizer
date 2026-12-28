import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/real-estate/heloc-smith-manoeuvre/';
const FCAC_HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const FCAC_LOC = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html';
const FCAC_RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-lines-of-credit.html';
const FCAC_RISE = 'https://www.canada.ca/en/financial-consumer-agency/services/interest-rates-rise.html';
const BOC_RATE = 'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/';
const BOC_DEC = 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/';
const BOC_DIGEST = 'https://www.bankofcanada.ca/rates/daily-digest/';

const disclaimer = 'General education, not mortgage, tax or legal advice. Rate descriptions and borrower rights come from the Financial Consumer Agency of Canada. The policy rate and prime rate come from the Bank of Canada pages read December 28, 2026, and can change at the next announcement. Balances, margins and dollar amounts in the examples are illustrations, not a lender quote. Your own HELOC rate is the prime rate plus or minus the margin in your credit agreement. Confirm the current rate and margin with your lender before you borrow.';

const content = `<div class="container">

    <div class="hook">
        Most HELOC rates are variable and priced from the lender's prime rate, so a Bank of Canada move can change your payment within weeks. <span class="highlight">How the line fits with the rest of your home equity plan is covered in the <a href="${HUB}">HELOC and Smith Manoeuvre hub</a>.</span>
    </div>

    <p>A HELOC interest rate in Canada is usually variable and typically based on your lender's prime rate, such as prime plus 1%, according to the Financial Consumer Agency of Canada. The Bank of Canada's prime rate was 4.95% on December 23, 2026, after the policy rate rose to 2.75% on December 9, 2026. Your own rate is prime plus or minus the margin in your agreement.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_HELOC}">FCAC</a> says most HELOCs have a variable interest rate, typically based on the lender's prime rate, and gives prime plus 1% as an example.</li>
            <li>FCAC says a lender's prime rate may change when the Bank of Canada changes its policy interest rate.</li>
            <li>The <a href="${BOC_RATE}">Bank of Canada</a> lists a target for the overnight rate of 2.75% on December 9, 2026, up 0.25 percentage points.</li>
            <li>The <a href="${BOC_DIGEST}">Bank of Canada Daily Digest</a> shows a prime rate of 4.95% on December 23, 2026.</li>
            <li>FCAC says federally regulated lenders must give written notice of a HELOC interest rate change within 30 days of making the change.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the December 2026 Bank of Canada prime rate set beside the policy-rate moves of October and December 2026, with a labelled illustration of how a quarter-point prime change moves the monthly interest on three HELOC balances.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#set">How is a HELOC interest rate set?</a></li>
            <li><a href="#now">What are the policy rate and prime rate right now?</a></li>
            <li><a href="#calc">How is HELOC interest calculated?</a></li>
            <li><a href="#example">Illustration: a quarter-point change</a></li>
            <li><a href="#notice">What notice must the lender give?</a></li>
            <li><a href="#manage">How can you manage a rising rate?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="set">How is a HELOC interest rate set?</h2>
    <p>It is usually set as the lender's prime rate plus or minus a margin. <a href="${FCAC_HELOC}">FCAC's HELOC page</a> says most HELOCs have a variable interest rate, that you may be able to negotiate your interest rate with your lender, and that a variable rate is typically based on the lender's prime rate. Its example: if the rate is prime plus 1% and prime was 5.85%, the HELOC rate would be 6.85%. That 5.85% is FCAC's illustration, not today's prime rate.</p>
    <p>The same page says the lender's prime rate may change when the Bank of Canada changes its policy interest rate, and that this change may increase your minimum monthly payment amounts. FCAC adds that with a HELOC, your lender may change your interest rate at any time.</p>
    <p><a href="${FCAC_LOC}">FCAC's lines of credit page</a> adds that your credit score may affect the interest you pay on a line of credit, and that usually the higher your credit score, the lower the interest rate. It also says you pay interest on the money you borrow from the day you withdraw it until you pay the balance back in full.</p>

    <h2 id="now">What are the policy rate and prime rate right now?</h2>
    <p>The Bank of Canada's target for the overnight rate was 2.75% after the December 9, 2026 announcement, and its published prime rate was 4.95% on December 23, 2026. The <a href="${BOC_RATE}">policy interest rate page</a> shows the target at 2.25% through the September 2, 2026 announcement, 2.50% on October 28, 2026, and 2.75% on December 9, 2026.</p>
    <p>The <a href="${BOC_DEC}">December 9, 2026 press release</a> says Governing Council decided to increase the policy rate by a further 25 basis points. It names January 27, 2027 as the next scheduled announcement date. The prime rate is set by lenders, so check your own lender's posted prime rather than assuming every lender matches the Bank of Canada figure on the same day.</p>

    <div class="table-wrapper">
        <table>
            <caption>Bank of Canada policy rate decisions in late 2026, and the prime rate published by the Bank of Canada, reviewed December 28, 2026</caption>
            <thead>
                <tr><th>Date</th><th>Item</th><th>Value</th><th>Change</th></tr>
            </thead>
            <tbody>
                <tr><td>September 2, 2026</td><td>Target for the overnight rate</td><td>2.25%</td><td>None</td></tr>
                <tr><td>October 28, 2026</td><td>Target for the overnight rate</td><td>2.50%</td><td>+0.25</td></tr>
                <tr class="highlight-row"><td>December 9, 2026</td><td>Target for the overnight rate</td><td>2.75%</td><td>+0.25</td></tr>
                <tr><td>December 23, 2026</td><td>Prime rate</td><td>4.95%</td><td>0.00 from December 16, 2026</td></tr>
                <tr><td>January 27, 2027</td><td>Next scheduled announcement</td><td>Not yet announced</td><td>Not yet announced</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table reports published figures only. It does not forecast the January 27, 2027 decision.</p>

    <h2 id="calc">How is HELOC interest calculated?</h2>
    <p>Interest is charged only on the amount you have borrowed, starting from the day you withdraw it. <a href="${FCAC_HELOC}">FCAC</a> says that with a HELOC, you only pay interest on the amount you borrow, and that the lender charges interest as soon as you take money out.</p>
    <p>A simple way to estimate a month of interest is to multiply the borrowed balance by the annual rate and divide by 12. Lenders may calculate interest daily, so treat this as an estimate and compare it with the interest shown on your statement. FCAC says the monthly statement from a federally regulated lender must show the annual interest rate that applied on each day in the period and the total interest charged under those rates.</p>
    <p>The minimum payment is a separate question. FCAC says that as part of your regular payments, your lender may require that you pay only the interest, or part of the principal and the interest. If you only pay the interest, FCAC notes, you won't pay off your loan. That trade-off is covered in <a href="/blog/interest-only-heloc-payments-canada/">interest-only HELOC payments</a>.</p>

    <h2 id="example">What does a quarter-point change do to a monthly interest bill?</h2>
    <p>On a borrowed balance, each quarter-point change in the rate changes the monthly interest by roughly the balance times 0.25% divided by 12. The illustration below uses the December 23, 2026 prime rate of 4.95% and an illustration margin of prime plus 0.50%, which gives an illustration rate of 5.45%. The margin is made up for the example; your margin is in your agreement.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: estimated monthly interest at 5.45% and after a 0.25-point rise to 5.70%, using balance × rate ÷ 12</caption>
            <thead>
                <tr><th>Illustration balance borrowed</th><th>Monthly interest at 5.45%</th><th>Monthly interest at 5.70%</th><th>Difference per month</th></tr>
            </thead>
            <tbody>
                <tr><td>$20,000</td><td>$90.83</td><td>$95.00</td><td>$4.17</td></tr>
                <tr><td>$50,000</td><td>$227.08</td><td>$237.50</td><td>$10.42</td></tr>
                <tr class="highlight-row"><td>$100,000</td><td>$454.17</td><td>$475.00</td><td>$20.83</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: illustration arithmetic for a $50,000 balance</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration rate: 4.95% + 0.50%</span><span>5.45%</span></div>
            <div class="line"><span>$50,000 × 5.45% ÷ 12</span><span>$227.08</span></div>
            <div class="line"><span>$50,000 × 5.70% ÷ 12</span><span>$237.50</span></div>
            <div class="line total"><span>Difference</span><span>$10.42 a month</span></div>
        </div>
        <p>The illustration shows the direction and rough size of a quarter-point move, not a statement figure. Two quarter-point increases, like the October 28 and December 9, 2026 policy-rate increases, would roughly double the difference if prime moved by the same amount. Whether prime moves one-for-one with the policy rate is up to lenders.</p>
    </div>

    <h2 id="notice">What notice must the lender give when the rate changes?</h2>
    <p>A federally regulated lender must give you notice in writing if there is a change to your HELOC interest rate, within 30 days of making the change, according to <a href="${FCAC_HELOC}">FCAC</a>.</p>
    <p><a href="${FCAC_RIGHTS}">FCAC's line of credit rights page</a> says the disclosure you receive when you get a line of credit must include the annual interest rate or, if it is a variable rate, a brief description of the method for calculating it. It also says the monthly statement must show the annual interest rate that applied on each day in the period. Those two documents are where you confirm your margin and check that a change was applied correctly.</p>
    <p>The same rights page says banks must obtain your express consent before increasing the limit on your line of credit. A rate change and a limit change are different events: one can happen with written notice afterwards, the other needs your consent first.</p>

    <h2 id="manage">How can you manage a rising HELOC rate?</h2>
    <p>Pay down the balance, pay more than the minimum, and keep a cash buffer. <a href="${FCAC_RISE}">FCAC's page on managing money when interest rates rise</a> says a rise may affect you if you have a line of credit with a variable interest rate, and suggests reducing expenses to pay down debt, avoiding the maximum line of credit a lender offers, and keeping an emergency fund.</p>
    <p>FCAC's HELOC page says to consider a repayment schedule that includes more than your minimum payments, which may significantly reduce your interest costs. It also lists the risk that if interest rates increase, you may have a hard time repaying your HELOC, especially if you withdraw large amounts.</p>
    <p>If the HELOC is part of a borrowing strategy, the structure matters as much as the rate. See <a href="/blog/readvanceable-mortgage-canada/">readvanceable mortgages</a>, <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a> and <a href="/blog/smith-maneuver-canada-steps-risks/">the Smith Manoeuvre guide</a>. For unsecured borrowing, compare <a href="/blog/personal-line-of-credit-canada/">personal lines of credit</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Did prime change since your last statement?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: check the daily rates on your next statement against prime plus your margin, and adjust your repayment amount.</div>
            <div class="flow-node result">No: keep paying more than the minimum if you can, and review the statement for fees.</div>
        </div>
    </div>

    <h2>When should you get professional help?</h2>
    <p>Talk to your lender or a mortgage professional if a rate increase makes the minimum payment hard to meet, or if you are considering converting part of the balance to a fixed-rate portion. If you use the HELOC for investing or business, ask a tax professional whether the interest is deductible before you rely on it.</p>


    <h2 id="margin">What should you check in the credit agreement about the rate?</h2>
    <p>Check how the rate is written. <a href="${FCAC_HELOC}">FCAC</a> says that if a HELOC has a variable rate, it is typically based on the lender's prime rate, and gives prime plus 1% as an example. Your agreement should show whether your margin is added to prime, subtracted from prime, or set another way.</p>
    <p>Also check whether the lender can change the margin, and what happens to the minimum payment when the rate changes. The rate and the payment rule are separate. A higher rate raises the interest charged on the balance even if the required payment stays interest only.</p>
    <p>Ask for the current prime rate the lender is using, and the date it last changed. Compare that with the Bank of Canada prime rate only as a reference. A lender's prime rate is its own rate, and it may not match another lender's prime rate on the same day.</p>

    <h2 id="alerts">How can you keep track of a variable HELOC rate?</h2>
    <p>Read the written notice. <a href="${FCAC_HELOC}">FCAC</a> says federally regulated financial institutions must give you notice in writing if there is a change, within 30 days of making the change. Keep those notices with the credit agreement so you can see when the rate moved.</p>
    <p>FCAC also says a financial institution may send electronic alerts, including when the credit available on a line of credit falls below a certain amount. Those alerts can help you manage day-to-day use. They do not replace checking the rate and the balance on the statement.</p>
    <p>Once a month, note the balance, the rate and the interest charged. If the interest charged rose while the balance stayed similar, the rate likely changed. If both the balance and the rate rose, the payment needed to cover interest will be higher for both reasons.</p>
    <p>If the rate rises and the payment is hard to meet, <a href="${FCAC_RISE}">FCAC's page on rising interest rates</a> is a starting point for options to discuss with the lender. The payment side is covered in <a href="/blog/interest-only-heloc-payments-canada/">interest-only HELOC payments</a>.</p>

    <h2 id="limit-rate">Does the credit limit affect the interest you pay?</h2>
    <p>Interest is charged on the amount you have borrowed, not on the unused limit. A higher approved limit does not by itself raise the interest bill, but it can make it easier to borrow more.</p>
    <p><a href="${FCAC_HELOC}">FCAC</a> says you may negotiate your HELOC credit limit with your lender, and that lenders may approve a higher limit than you need. It suggests considering a lower credit limit to help stay within your budget and prevent unnecessary borrowing.</p>
    <p>If you are comparing offers, compare the margin, any monthly fee, and the limit you actually need. A slightly lower margin can be offset by fees, which are covered in <a href="/blog/heloc-fees-canada/">HELOC fees in Canada</a>. The borrowing-limit rules are covered in <a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>Are HELOC rates fixed or variable in Canada?</h3>
    <p>Usually variable. FCAC says most HELOCs have a variable interest rate, typically based on the lender's prime rate.</p>
    <h3>What is the prime rate right now?</h3>
    <p>The Bank of Canada's Daily Digest shows a prime rate of 4.95% on December 23, 2026. Your lender's prime rate is the one that applies to your HELOC.</p>
    <h3>What is the Bank of Canada policy rate?</h3>
    <p>The target for the overnight rate was 2.75% after the December 9, 2026 announcement, when it rose by 0.25 percentage points. The next scheduled announcement is January 27, 2027.</p>
    <h3>Can I negotiate my HELOC rate?</h3>
    <p>Possibly. FCAC says you may be able to negotiate your interest rate with your lender.</p>
    <h3>Does my credit score affect my HELOC rate?</h3>
    <p>It may. FCAC says your credit score may affect the interest you pay on a line of credit, and usually the higher the score, the lower the rate.</p>
    <h3>When does interest start on a HELOC withdrawal?</h3>
    <p>Right away. FCAC says the lender charges interest as soon as you take money out of your HELOC, and you pay interest until you pay the balance back in full.</p>
    <h3>Will my lender tell me if my rate changes?</h3>
    <p>A federally regulated lender must give written notice within 30 days of making a change to your HELOC interest rate, according to FCAC.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_LOC}">Financial Consumer Agency of Canada: Lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_RIGHTS}">Financial Consumer Agency of Canada: Lines of credit, know your rights</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_RISE}">Financial Consumer Agency of Canada: Managing your money when interest rates rise</a>, reviewed December 28, 2026</li>
        <li><a href="${BOC_RATE}">Bank of Canada: Policy interest rate</a>, reviewed December 28, 2026</li>
        <li><a href="${BOC_DEC}">Bank of Canada: policy rate decision press release, December 9, 2026</a>, reviewed December 28, 2026</li>
        <li><a href="${BOC_DIGEST}">Bank of Canada: Daily Digest, prime rate</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits: the 65% cap and equity rules</a></li>
        <li><a href="/blog/readvanceable-mortgage-canada/">Readvanceable mortgages and the 65% line</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre: steps, deductibility and risks</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a></li>
        <li><a href="/blog/personal-line-of-credit-canada/">Personal lines of credit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The rate decides what the interest costs. The use of the money decides whether any of it is deductible.</strong></p>
        <p>The Canadian Tax Guide covers interest deductibility and the records behind it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const helocInterestRateCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'heloc-smith-manoeuvre',
  slug: 'heloc-interest-rate-canada',
  title: 'HELOC Interest Rates in Canada: Prime, Your Margin, and Payments',
  excerpt:
    'Most HELOC rates are variable and based on prime. The Bank of Canada prime rate was 4.95% on December 23, 2026. See how a rate change moves your interest.',
  content,
});
