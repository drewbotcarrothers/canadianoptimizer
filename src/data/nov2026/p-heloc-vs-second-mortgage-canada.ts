import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/real-estate/heloc-smith-manoeuvre/';
const FCAC_HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const FCAC_EQUITY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/borrow-home-equity.html';
const FCAC_RISE = 'https://www.canada.ca/en/financial-consumer-agency/services/interest-rates-rise.html';

const disclaimer = 'General education, not mortgage, tax or legal advice. Product descriptions, credit limits and fee categories come from the Financial Consumer Agency of Canada pages read December 28, 2026. Home values, balances, rates and dollar amounts in the examples are illustrations, not lender quotes or offers. Second-mortgage rates and fees vary by lender and province. Confirm the rate, fees, term and discharge costs with each lender and your lawyer or notary before you borrow.';

const content = `<div class="container">

    <div class="hook">
        A HELOC gives you revolving credit at a variable rate, while a second mortgage gives you one lump sum that you repay on a fixed schedule. <span class="highlight">Both are ways to borrow against home equity, and the wider strategy picture is in the <a href="${HUB}">HELOC and Smith Manoeuvre hub</a>.</span>
    </div>

    <p>A HELOC is usually the better fit in Canada when you need flexible access to money over time, and a second mortgage is usually the better fit when you need one lump sum with a set repayment schedule. FCAC lists a HELOC limit of 65% of the appraised value and a second mortgage limit of 80% of the appraised value minus the first mortgage balance.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_EQUITY}">FCAC</a> lists a HELOC credit limit of 65% of the appraised value of your home, with a variable rate and access as needed.</li>
            <li>FCAC lists a second mortgage credit limit of 80% of the appraised value minus the balance of your mortgage, with a fixed or variable rate that is generally higher than on the first mortgage.</li>
            <li>A second mortgage is paid as one lump sum; a HELOC is accessed as needed using regular banking methods.</li>
            <li>FCAC lists appraisal, title search, title insurance and legal fees for both products.</li>
            <li>Both are secured by your home, so missing payments can put the home at risk.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's comparison table for second mortgages and HELOCs turned into a side-by-side decision table, plus a labelled illustration that compares the borrowing room each product leaves on the same home.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#second">What is a second mortgage?</a></li>
            <li><a href="#diff">How is a HELOC different from a second mortgage?</a></li>
            <li><a href="#room">How much can you borrow with each?</a></li>
            <li><a href="#cost">Which costs more?</a></li>
            <li><a href="#choose">Which one fits which situation?</a></li>
            <li><a href="#risks">What are the risks of each?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="second">What is a second mortgage?</h2>
    <p>A second mortgage is a second loan that you take on your home, and it has the same features as a mortgage. <a href="${FCAC_EQUITY}">FCAC's borrowing against home equity page</a> says that while you pay off your second mortgage, you also need to continue to pay off your first mortgage, and that interest rates on second mortgages are usually higher than on first mortgages because they are riskier for lenders.</p>
    <p>The same page describes a home equity loan as a one-time lump sum of up to 80% of the home's value, repaid in fixed amounts on a fixed term and schedule, with payments covering principal and interest. Once you pay it back, you can't borrow it again. A second mortgage sits behind the first mortgage in priority, which is part of why lenders treat it as riskier.</p>

    <h2 id="diff">How is a HELOC different from a second mortgage?</h2>
    <p>The main differences are access, rate type and repayment. <a href="${FCAC_HELOC}">FCAC's HELOC page</a> describes a HELOC as a revolving credit product secured by your home: it lets you access funds up to your credit limit, repay them and reuse the credit as needed, and you only pay interest on the amount you borrow.</p>

    <div class="table-wrapper">
        <table>
            <caption>Second mortgage and HELOC compared, from FCAC's comparison of home equity options, reviewed December 28, 2026</caption>
            <thead>
                <tr><th>Feature</th><th>Second mortgage</th><th>HELOC</th></tr>
            </thead>
            <tbody>
                <tr><td>Credit limit</td><td>80% of the appraised value of your home, minus the balance of your mortgage</td><td>65% of the appraised value of your home</td></tr>
                <tr><td>Interest rates</td><td>Fixed or variable. Generally higher than on the first mortgage</td><td>Variable. Will change as market interest rates go up or down</td></tr>
                <tr><td>Access to money</td><td>One lump sum deposited to your bank account</td><td>As needed, using regular banking methods</td></tr>
                <tr><td>Fees</td><td>Appraisal, title search, title insurance, legal</td><td>Appraisal, title search, title insurance, legal</td></tr>
                <tr class="highlight-row"><td>Reuse after repayment</td><td>No: repaid on a fixed schedule</td><td>Yes: repay and reuse up to the limit</td></tr>
            </tbody>
        </table>
    </div>
    <p>The first four rows follow FCAC's comparison table. The last row follows FCAC's descriptions of each product: a HELOC lets you repay and reuse the credit, while a home equity loan or second mortgage is repaid in fixed amounts and can't be borrowed again once repaid.</p>

    <h2 id="room">How much can you borrow with each?</h2>
    <p>A second mortgage can reach further up the home's value, to 80% minus the mortgage balance, while a HELOC stops at 65%. <a href="${FCAC_EQUITY}">FCAC</a> says you may usually borrow up to 80% of your home's value against home equity, and gives an example: a home worth $250,000 has a maximum of $200,000, and if $150,000 is owed on the mortgage, the maximum remaining amount is $50,000.</p>

    <div class="example-box">
        <strong>Example: illustration of borrowing room on one home</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration home value</span><span>$700,000</span></div>
            <div class="line"><span>Illustration first mortgage balance</span><span>$400,000</span></div>
            <div class="line"><span>HELOC 65% line: $700,000 × 0.65</span><span>$455,000</span></div>
            <div class="line"><span>HELOC room: $455,000 − $400,000</span><span>$55,000</span></div>
            <div class="line"><span>Second mortgage 80% line: $700,000 × 0.80</span><span>$560,000</span></div>
            <div class="line total"><span>Second mortgage room: $560,000 − $400,000</span><span>$160,000</span></div>
        </div>
        <p>In this illustration, the HELOC could reach $55,000 and the second mortgage could reach $160,000, before lender policies, income and credit checks. The illustration uses FCAC's limits only. A lender may approve less, and the equity minimums for a HELOC still apply. The equity rules are covered in the <a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limit guide</a>.</p>
    </div>
    <p>The illustration shows why some homeowners look at a second mortgage: when the first mortgage balance is already close to 65% of the value, the HELOC room can be small while the room up to 80% is larger. That extra room comes with a generally higher rate and a fixed repayment schedule.</p>

    <h2 id="cost">Which costs more, a HELOC or a second mortgage?</h2>
    <p>A second mortgage rate is generally higher than a first mortgage rate, while a HELOC rate is variable and usually based on prime, so the cheaper option depends on the quotes you receive and how long you carry the balance. FCAC says HELOCs often have interest rates that are lower than the rates of other credit products, such as unsecured loans and credit cards.</p>
    <p>Fees are similar in type. FCAC lists appraisal, title search, title insurance and legal fees for both. FCAC's HELOC page also lists administration fees, monthly fees, and cancellation or discharge fees if you cancel the HELOC. Ask each lender for its fee list in writing.</p>
    <p>Interest cost also depends on the balance you actually carry. With a HELOC you pay interest only on what you borrow, so drawing gradually can cost less than taking a lump sum on day one. With a second mortgage, interest applies to the lump sum from the start, and payments cover principal and interest.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: one year of simple interest on $60,000 at three illustration rates, before fees</caption>
            <thead>
                <tr><th>Illustration rate</th><th>Interest on $60,000 for one year</th></tr>
            </thead>
            <tbody>
                <tr><td>5.45%</td><td>$3,270</td></tr>
                <tr><td>7.00%</td><td>$4,200</td></tr>
                <tr class="highlight-row"><td>Difference</td><td>$930</td></tr>
            </tbody>
        </table>
    </div>
    <p>The rates in this illustration are made up to show the arithmetic, not quoted from any lender. A 1.55-point gap on a $60,000 balance held for a full year is $930 before fees. If the HELOC balance is paid down during the year, its interest would be lower than the full-year figure.</p>

    <h2 id="choose">Which one fits which situation?</h2>
    <p>A HELOC tends to fit ongoing or uncertain costs, and a second mortgage tends to fit a single known cost that you want to repay on a schedule. <a href="${FCAC_HELOC}">FCAC</a> says a HELOC may be an option if you want to manage unexpected expenses, consolidate debt or renovate your home.</p>

    <div class="flowchart">
        <div class="flow-node decision">Do you need the money all at once, or over time?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Over time, in amounts you don't know yet: a HELOC gives revolving access, if you have room under 65%.</div>
            <div class="flow-node result">All at once, with a set payoff plan: compare a second mortgage or home equity loan, especially if you need room above 65%.</div>
        </div>
    </div>
    <p>Also consider rate certainty. A fixed-rate second mortgage keeps the payment predictable for its term. A HELOC rate can change: FCAC says a lender's prime rate may change when the Bank of Canada changes its policy interest rate. The rate mechanics are in the <a href="/blog/heloc-interest-rate-canada/">HELOC interest rate guide</a>.</p>
    <p>If the goal is consolidating debt, compare the options in <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinancing to consolidate debt</a> as well. If the goal is investing, read <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies that stay CRA-clean</a> before borrowing.</p>

    <h2 id="risks">What are the risks of each?</h2>
    <p>Both products are secured by your home. <a href="${FCAC_HELOC}">FCAC</a> says that if you don't pay back what you owe on a HELOC, your lender may take possession of your home, and that if you sell your home, you must pay back your HELOC.</p>
    <p>For a HELOC, FCAC lists the risks that rising interest rates may make repayment hard, that the line reduces your equity, and that easy access may tempt you to take on more debt than you can pay back. For a second mortgage, the risks include a generally higher rate and a second required payment on top of the first mortgage.</p>
    <p><a href="${FCAC_RISE}">FCAC's page on rising interest rates</a> suggests avoiding getting the maximum mortgage or line of credit that a lender offers you, and keeping an emergency fund to deal with unexpected expenses.</p>

    <h2>When should you get professional help?</h2>
    <p>Speak with a mortgage professional and a lawyer or notary before signing, especially if a second mortgage comes from a private lender or includes lender fees that are not obvious. Ask for the annual rate, all fees, the term, the payment schedule and the cost of discharging the loan early.</p>


    <h2 id="payments">How do the payments differ after you borrow?</h2>
    <p>A second mortgage is repaid like a mortgage. <a href="${FCAC_EQUITY}">FCAC</a> says a second mortgage is a second loan on your home and has the same features as a mortgage. While you pay off the second mortgage, you also continue to pay the first mortgage.</p>
    <p>A HELOC works much like a regular line of credit. FCAC says you can borrow money whenever you want, up to the credit limit, pay it back and borrow again. The required payment may be interest only, or part principal and part interest, depending on the lender.</p>
    <p>That difference matters for the monthly budget. A second mortgage payment is usually set by the schedule, so the amount is easier to plan. A HELOC payment can change when the balance or the variable rate changes, and paying only the interest does not reduce the balance.</p>

    <h2 id="rates-compare">Why are second-mortgage rates often higher?</h2>
    <p><a href="${FCAC_EQUITY}">FCAC</a> says interest rates on second mortgages are usually higher than on first mortgages because they are riskier for lenders. A HELOC rate is usually variable and tied to prime. Compare the actual rates offered to you, not a general description, because both products vary by lender and by borrower.</p>
    <p>Also compare fees. Setup can include appraisal, legal and title costs for either product, and closing or transferring a HELOC can involve cancellation, legal and discharge fees. Ask each lender for a written list. See <a href="/blog/heloc-fees-canada/">HELOC fees</a> for the categories FCAC names.</p>
    <p>A lower rate is not the only cost if the repayment is slow. If a HELOC balance stays outstanding for a long time because only interest is paid, the total interest can exceed a higher-rate loan that is paid down on a schedule. Compare a repayment plan, not only the starting rate.</p>

    <h2 id="questions">What should you ask before choosing?</h2>
    <p>Ask about the available equity, the rate, the required payment, the fees, and what happens if the home is sold or the first mortgage is renewed.</p>
    <ul class="checklist">
        <li>How much equity is available under each product's limit?</li>
        <li>Is the rate fixed or variable, and what is the margin?</li>
        <li>What is the required payment, and does it reduce principal?</li>
        <li>What setup, monthly, legal and discharge fees apply?</li>
        <li>Can the lender reduce or freeze the credit limit?</li>
        <li>What happens if the home is sold or the first mortgage is renewed?</li>
        <li>Is optional credit insurance being offered, and is it required?</li>
    </ul>
    <p>FCAC says to consider interest costs and other fees before you get a HELOC. The same check applies to a second mortgage. If the borrowing is for investing or for a tax-related strategy, the tracing rules are covered in <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies and CRA tracing</a>.</p>
    <p>If you need a lump sum and a fixed payoff date, a second mortgage may fit better even if its rate is higher. If you need to draw and repay more than once, a HELOC may fit better even if the rate can change. The choice depends on how the money will be used and repaid.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is a HELOC the same as a second mortgage?</h3>
    <p>No. FCAC describes a HELOC as revolving credit accessed as needed, and a second mortgage as a second loan on your home with the same features as a mortgage, paid as one lump sum.</p>
    <h3>Can a second mortgage borrow more than a HELOC?</h3>
    <p>It can reach a higher share of the home's value. FCAC lists a second mortgage limit of 80% of the appraised value minus the mortgage balance, and a HELOC limit of 65%.</p>
    <h3>Why are second mortgage rates higher?</h3>
    <p>FCAC says interest rates on second mortgages are usually higher than on first mortgages because they are riskier for lenders.</p>
    <h3>Can I have a HELOC and a second mortgage at the same time?</h3>
    <p>It depends on the lenders and the total debt secured on the home. All borrowing secured by the home counts toward the overall limits, so ask each lender how existing charges affect approval.</p>
    <h3>Do both have setup fees?</h3>
    <p>They can. FCAC lists appraisal, title search, title insurance and legal fees for both second mortgages and HELOCs.</p>
    <h3>Which is better for renovations?</h3>
    <p>FCAC lists renovating your home as one possible use of a HELOC. If the renovation is paid in stages, revolving access can match the timing; if it is one contractor payment, a lump sum may be simpler. Compare quotes.</p>
    <h3>What happens if I sell the home?</h3>
    <p>Secured debts are repaid from the sale. FCAC says that if you sell your home, you must pay back your HELOC.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_EQUITY}">Financial Consumer Agency of Canada: Borrowing against home equity</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_RISE}">Financial Consumer Agency of Canada: Managing your money when interest rates rise</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits: the 65% cap and equity rules</a></li>
        <li><a href="/blog/heloc-interest-rate-canada/">HELOC interest rates: prime, margin and payments</a></li>
        <li><a href="/blog/readvanceable-mortgage-canada/">Readvanceable mortgages and the 65% line</a></li>
        <li><a href="/blog/reverse-mortgage-canada/">Reverse mortgages in Canada</a></li>
        <li><a href="/blog/refinance-mortgage-debt-consolidation-canada/">Refinancing to consolidate debt</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre: steps, deductibility and risks</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The product decides how you borrow. The use of the money decides whether any interest is deductible.</strong></p>
        <p>The Canadian Tax Guide covers interest deductibility and the records behind it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const helocVsSecondMortgageCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'heloc-smith-manoeuvre',
  slug: 'heloc-vs-second-mortgage-canada',
  title: 'HELOC vs Second Mortgage in Canada: Limits, Rates, and Repayment',
  excerpt:
    'A HELOC is revolving credit up to 65% of home value. A second mortgage is a lump sum up to 80% minus your mortgage, usually at a higher rate. Compare both.',
  content,
});
