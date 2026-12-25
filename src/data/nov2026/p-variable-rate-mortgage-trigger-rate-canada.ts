import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/real-estate/mortgages-renewal/';
const RISE = 'https://www.canada.ca/en/financial-consumer-agency/services/interest-rates-rise.html';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const APPLY = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/applying-for-mortgage.html';
const RELIEF = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/relief-options.html';
const BRIEF = 'https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-may-31-2024/variable-rate-mortgages-fixed-payments.html';
const BOC = 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/';
const HARD = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/financial-difficulties.html';

const disclaimer = `General education, not a mortgage offer, a rate forecast, or lending advice. Trigger-rate, trigger-point, and negative-amortization descriptions come from Financial Consumer Agency of Canada pages read December 25, 2026. The Bank of Canada overnight-rate target of 2.75 percent is from the Bank's December 9, 2026 announcement. FCAC's $300,000 payment table is FCAC's illustration, not a quote. Confirm the trigger rate in your own agreement with the lender.`;

const content = `<div class="container">

    <div class="hook">
        A fixed payment on a variable rate can hide a rising interest bill. <span class="highlight">The trigger rate is the point where that payment only covers interest, and the trigger point is a later line where the balance itself has grown too far.</span> The wider mortgage map is the <a href="${HUB}">mortgages and renewal hub</a>.
    </div>

    <p>A variable-rate mortgage in Canada can have a fixed payment or an adjustable payment. On a fixed-payment variable mortgage, the Financial Consumer Agency of Canada says the trigger rate is the interest rate at which the payment only covers interest. If unpaid interest is added to the balance, the mortgage is in negative amortization. The Bank of Canada raised its overnight-rate target to 2.75 percent on December 9, 2026.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CHOOSE}">FCAC</a> says a variable rate may rise or fall during the term, and that a lender may keep the payment the same. That product is a fixed payment with a variable rate.</li>
            <li>With an adjustable payment, FCAC says the payment changes if the rate changes. That design avoids the fixed-payment trigger, and it moves the cash-flow risk onto the household.</li>
            <li><a href="${RISE}">FCAC</a> says that at the trigger rate none of the payment goes to principal, and the bank will generally add unpaid interest to the balance.</li>
            <li>FCAC's May 31, 2024 committee note says the trigger point is different: the balance has grown beyond the lender's acceptable equity ratio. A mortgage can pass the trigger rate before it reaches the trigger point.</li>
            <li>On December 9, 2026, the <a href="${BOC}">Bank of Canada</a> raised the overnight-rate target by 25 basis points to 2.75 percent. That policy rate is not your contract rate.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's trigger-rate definition set beside FCAC's separate trigger-point definition, with the Bank of Canada's December 9, 2026 policy rate kept apart from any contract rate, and FCAC's own $300,000 payment table used only as FCAC's illustration.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#two">Fixed payment or adjustable payment?</a></li>
            <li><a href="#trigger">What is the trigger rate?</a></li>
            <li><a href="#point">What is the trigger point?</a></li>
            <li><a href="#negative">What is negative amortization?</a></li>
            <li><a href="#options">What can the lender require?</a></li>
            <li><a href="#example">FCAC's payment illustration</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="two">What is the difference between a fixed payment and an adjustable payment?</h2>
    <p>Both can sit on a variable interest rate. <a href="${CHOOSE}">FCAC</a> says that with a variable rate you may keep payments the same for the term. Lenders call that a fixed payment with a variable interest rate. FCAC also says you may opt for an adjustable payment, and that with adjustable payments the payment changes if the rate changes.</p>
    <p>The fixed payment feels stable. The risk is inside the payment. When rates rise, more of each payment goes to interest and less goes to principal. The amortization stretches. If the rate rises far enough, the payment stops covering the interest. That is the trigger-rate problem. It does not appear on an adjustable-payment mortgage in the same way, because the payment itself rises.</p>
    <p>FCAC says a variable-rate mortgage with fixed payments may be riskier than you expect. If you have one, FCAC says to contact the financial institution as soon as possible to discuss options. Waiting until renewal is late if the balance has already started to grow.</p>
    <p>The choice between a fixed rate and a variable rate is a different decision, covered in the <a href="/blog/fixed-vs-variable-mortgage-canada/">fixed versus variable framework</a>. This page assumes the rate is variable and asks how the payment is built. Whether the contract can be prepaid without a penalty is the <a href="/blog/open-vs-closed-mortgage-canada/">open versus closed guide</a>. How the loan is registered, if you later switch lenders, is the <a href="/blog/collateral-charge-mortgage-canada/">collateral charge guide</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Two variable-rate payment designs, as FCAC describes them, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Design</th><th>What stays put</th><th>What moves when the rate rises</th></tr>
            </thead>
            <tbody>
                <tr><td>Fixed payment, variable rate</td><td>The payment amount, until a trigger or a lender change</td><td>The split between interest and principal, and possibly the amortization</td></tr>
                <tr class="highlight-row"><td>Adjustable payment, variable rate</td><td>The amortization path, if the payment is reset</td><td>The payment amount</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is the design choice. It is not a forecast of the next Bank of Canada decision. The next scheduled announcement after December 9, 2026, is January 27, 2027.</p>

    <h2 id="trigger">What is a trigger rate on a variable-rate mortgage?</h2>
    <p>The trigger rate is the interest rate at which the mortgage or loan payment only covers interest costs. <a href="${RISE}">FCAC</a> says that when you reach the trigger rate, none of the payment goes toward paying down the principal. The payment does not cover the full interest for that period.</p>
    <p>FCAC says the best way to find the trigger rate is to review the agreement, or to contact the financial institution, which can calculate the exact rate and explain the options. There is no single national trigger rate. It depends on the balance, the payment, and the remaining amortization.</p>
    <p>Federally regulated lenders must disclose the trigger rate on a variable-rate mortgage with fixed payments. <a href="${APPLY}">FCAC's mortgage-rights page</a> says the agreement or disclosure document must include the annual interest rate at which the payment would not cover the interest due for the period, and the fact that if the rate increases during the term, the time it takes to pay the mortgage will be longer.</p>
    <p>Read that disclosed trigger rate when you sign, and ask the lender to recalculate it after a large prepayment or a payment increase. A trigger rate from the signing date can go stale if the balance or the payment changes.</p>

    <h2 id="point">How is the trigger point different from the trigger rate?</h2>
    <p>They are not the same line. In a May 31, 2024 note prepared for the House of Commons Standing Committee on Finance, <a href="${BRIEF}">FCAC</a> said the trigger rate is the interest rate at which a mortgage only covers interest costs. The same note said the trigger point is different: hitting the trigger point means the mortgage balance has grown beyond the lender's acceptable ratio for the equity you need to hold versus the purchase value of the home.</p>
    <p>The note also said variable-rate mortgages can exceed the trigger rate until they reach the trigger point. When the trigger point is reached, you will be required to adjust payments, make a prepayment, or pay off the balance. So a household can be past the trigger rate and still inside the lender's equity limit, for a time. The trigger point is the later constraint.</p>
    <p>FCAC's consumer pages focus on the trigger rate and on negative amortization. The trigger-point wording is in that committee note. Ask your lender, in writing, what equity ratio it uses as the trigger point, because the note does not print one national percentage.</p>

    <div class="table-wrapper">
        <table>
            <caption>Trigger rate and trigger point, from FCAC, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Term</th><th>What it measures</th><th>What FCAC says can happen</th></tr>
            </thead>
            <tbody>
                <tr><td>Trigger rate</td><td>The interest rate at which the payment only covers interest</td><td>Unpaid interest is generally added to the balance</td></tr>
                <tr class="highlight-row"><td>Trigger point</td><td>The balance has grown beyond the lender's acceptable equity ratio versus the purchase value</td><td>Adjust payments, make a prepayment, or pay off the balance</td></tr>
            </tbody>
        </table>
    </div>
    <p>Keep the two words apart when you call the lender. "Have I reached the trigger rate?" and "Have I reached the trigger point?" are different questions.</p>

    <h2 id="negative">What is negative amortization?</h2>
    <p>Negative amortization means the balance is rising instead of falling. FCAC says that when the payment does not cover the interest, the bank will generally add the unpaid interest to the balance. Unpaid interest builds up, and the total owed continues to increase. FCAC says that if you do not take action, you will owe more than you expected when you agreed to the mortgage.</p>
    <p><a href="${RELIEF}">FCAC's relief page</a> adds that in negative amortization, financial institutions normally charge interest on the unpaid interest. The balance can keep rising even if you make every scheduled payment. Making the payment on time does not, by itself, mean the principal is falling.</p>
    <p><a href="${HARD}">FCAC's financial-difficulties page</a> says that over time you could even owe more than the value of the home. That is the severe end of the path, not the first month past the trigger rate. The practical point is earlier: watch the balance, not only the payment.</p>
    <p>A rising balance also matters at renewal. FCAC says you may have to contribute more capital to avoid problems renewing. A lender that sees a larger balance and a thinner equity cushion is looking at a different loan from the one that was approved.</p>

    <h2 id="options">What can the lender require if you reach the trigger rate?</h2>
    <p>FCAC says that if you reach the trigger rate, the financial institution may require you to increase payments, make additional payments to cover the excess interest, or change to a fixed-rate mortgage or loan.</p>
    <p>If you are not at the maximum amortization allowed, FCAC says the institution may offer to extend the amortization so the payment does not have to rise. Extending the amortization means paying for longer and paying more interest over the life of the loan. A lower payment today can be a larger interest bill later.</p>
    <p>Converting to a fixed rate is a separate contract change. FCAC's relief page says you may be able to convert from variable to fixed. Ask what rate applies on the conversion date, whether a fee applies, and whether the remaining term changes. The <a href="/blog/mortgage-blend-and-extend-canada/">blend-and-extend guide</a> is about a different early change, usually on a fixed term. Do not treat a conversion and a blend as the same offer.</p>
    <p>If the payment itself has become unaffordable, FCAC expects federally regulated institutions to discuss relief when exceptional circumstances apply. Relief is not automatic, and it is not a substitute for asking the lender to state the trigger rate and the current balance.</p>

    <h2 id="example">What does FCAC's own payment illustration show?</h2>
    <p>FCAC publishes a payment table for a $300,000 mortgage with a 25-year amortization. The table is about an adjustable payment that rises when the rate rises. It is not a trigger-rate calculation. It shows how much the payment moves when the rate moves, which is the cash-flow side of a variable mortgage.</p>

    <div class="example-box">
        <strong>Example: FCAC's $300,000 payment illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>FCAC mortgage amount</span><span>$300,000</span></div>
            <div class="line"><span>FCAC amortization</span><span>25 years</span></div>
            <div class="line"><span>Payment at 5 percent</span><span>$1,745</span></div>
            <div class="line"><span>Payment at 6.5 percent</span><span>$2,009</span></div>
            <div class="line total"><span>FCAC's stated monthly increase</span><span>$264</span></div>
        </div>
        <p>FCAC's illustration, not a rate on offer on December 25, 2026. FCAC says that if the rate goes from 5 percent to 6.5 percent, the payment goes from $1,745 to $2,009, an increase of $264 a month. On a fixed-payment variable mortgage, that same rate increase would not raise the payment at once. More of the unchanged payment would go to interest instead.</p>
    </div>

    <div class="chart-container">
        <h3>FCAC monthly payments on a $300,000 mortgage over 25 years</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label">5.0%</div><div class="bar-wrapper"><div class="bar" style="width: 83%;"><span>$1,745</span></div></div></div>
            <div class="bar-item"><div class="bar-label">6.5%</div><div class="bar-wrapper"><div class="bar" style="width: 96%;"><span>$2,009</span></div></div></div>
            <div class="bar-item"><div class="bar-label">7.0%</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$2,101</span></div></div></div>
        </div>
        <p>These three payments are from FCAC's table, reviewed December 25, 2026. The 7.0 percent row is $2,101. The bars compare FCAC's illustration payments. They are not a quote.</p>
    </div>

    <div class="example-box">
        <strong>Script: questions for the lender</strong>
        <p>"Is my payment fixed or adjustable? What trigger rate is written in my agreement, and what is the trigger rate today after any prepayments? What is my current balance, and is any unpaid interest being added to it? What equity ratio do you use as the trigger point? If I reach either line, which options will you require, and what will the payment become?"</p>
    </div>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Confirm the payment design</div><p>Fixed payment or adjustable payment. The trigger-rate problem belongs to the fixed-payment design.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">Find the disclosed trigger rate</div><p>It should be in the agreement. Ask the lender to recalculate it on today's balance and payment.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Watch the balance, not only the payment</div><p>A flat payment with a rising balance is the warning sign FCAC describes.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Ask about the trigger point separately</div><p>The lender's equity ratio is not printed as one national figure. Get it in writing.</p></div>
    </div>

    <ul class="checklist">
        <li>Write down whether the payment is fixed or adjustable.</li>
        <li>Find the trigger rate in the disclosure.</li>
        <li>Ask the lender to recalculate the trigger rate after any lump-sum prepayment.</li>
        <li>Compare the current rate with that trigger rate.</li>
        <li>Check whether the balance fell since the last statement.</li>
        <li>Ask what the lender will require at the trigger rate and at the trigger point.</li>
        <li>If you convert to fixed, get the new rate, term, and fee in writing.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A payment that has not changed is not proof that the mortgage is on track. On a fixed-payment variable mortgage, the payment can stay flat while principal repayment slows, stops, or reverses.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask for the trigger rate and the current balance on the same day you ask for a payout statement. The two numbers together show how close the payment is to covering only interest.
    </div>

    <h2>Where does the Bank of Canada rate fit?</h2>
    <p>The Bank of Canada sets the overnight-rate target. On December 9, 2026, it raised that target to 2.75 percent, with the Bank Rate at 3 percent and the deposit rate at 2.70 percent. Variable mortgage rates are set by lenders, often in relation to a prime rate. This page does not treat 2.75 percent as your mortgage rate.</p>
    <p>A policy-rate increase can raise a variable contract rate. Whether that increase reaches your trigger rate depends on the contract rate, the payment, and the balance. Those are lender figures. The policy rate is the backdrop, not the trigger.</p>

    <h2>When should you get professional help?</h2>
    <p>The lender can calculate the trigger rate. A mortgage broker can compare a conversion offer with staying variable. If the balance is rising and the payment is already hard to meet, contact the lender early and consider a credit counsellor, as FCAC suggests when payments become difficult. This page is not advice to convert, prepay, or sell.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is a trigger rate?</h3>
    <p>FCAC says the trigger rate is the interest rate at which the mortgage payment only covers interest costs. At that rate, none of the payment goes to principal.</p>
    <h3>What is a trigger point?</h3>
    <p>FCAC's May 31, 2024 committee note says hitting the trigger point means the mortgage balance has grown beyond the lender's acceptable equity ratio versus the purchase value of the home. It is not the same as the trigger rate.</p>
    <h3>Does every variable mortgage have a trigger rate?</h3>
    <p>The trigger-rate problem FCAC describes is about a variable rate with fixed payments. An adjustable payment changes when the rate changes. Confirm which design you have.</p>
    <h3>What is negative amortization?</h3>
    <p>FCAC says that when the payment does not cover the interest, unpaid interest is generally added to the balance. The amount owed then rises. Interest is normally charged on that unpaid interest.</p>
    <h3>Must the lender disclose the trigger rate?</h3>
    <p>For a variable-rate mortgage with fixed payments at a federally regulated lender, FCAC says the agreement or disclosure must include the trigger rate and a statement that a higher rate can lengthen the time to pay off the mortgage.</p>
    <h3>Can the lender extend the amortization instead of raising the payment?</h3>
    <p>FCAC says that if you are not at the maximum amortization allowed, the institution may offer to extend it. That can avoid a payment increase and still raise the total interest paid.</p>
    <h3>Is the Bank of Canada rate my trigger rate?</h3>
    <p>No. The Bank of Canada's overnight-rate target was 2.75 percent on December 9, 2026. Your trigger rate is a contract calculation based on your payment and balance. Ask the lender for that figure.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RISE}">Financial Consumer Agency of Canada: managing money when interest rates rise, including trigger rates</a>, reviewed December 25, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a mortgage, including fixed and adjustable variable payments</a>, reviewed December 25, 2026</li>
        <li><a href="${APPLY}">Financial Consumer Agency of Canada: mortgage disclosure, including the trigger rate</a>, reviewed December 25, 2026</li>
        <li><a href="${RELIEF}">Financial Consumer Agency of Canada: mortgage relief options and negative amortization</a>, reviewed December 25, 2026</li>
        <li><a href="${HARD}">Financial Consumer Agency of Canada: paying a mortgage during financial difficulties</a>, reviewed December 25, 2026</li>
        <li><a href="${BRIEF}">Financial Consumer Agency of Canada: May 31, 2024 note on trigger rates and trigger points</a>, reviewed December 25, 2026</li>
        <li><a href="${BOC}">Bank of Canada: December 9, 2026 policy-rate announcement</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/open-vs-closed-mortgage-canada/">Open versus closed mortgages</a></li>
        <li><a href="/blog/collateral-charge-mortgage-canada/">Collateral charge mortgages</a></li>
        <li><a href="/blog/mortgage-blend-and-extend-canada/">Blend-and-extend mortgages</a></li>
        <li><a href="/blog/assumable-mortgage-canada/">Assumable mortgages</a></li>
        <li><a href="/blog/fixed-vs-variable-mortgage-canada/">Fixed versus variable mortgages</a></li>
        <li><a href="/blog/mortgage-stress-test-canada/">The mortgage stress test</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A trigger rate is a contract calculation. It does not make the interest deductible.</strong></p>
        <p>Interest on the home you live in is not deductible. The Canadian Tax Guide covers the filing side. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const variableRateMortgageTriggerRateCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'variable-rate-mortgage-trigger-rate-canada',
  title: 'Variable-Rate Mortgage Trigger Rate in Canada',
  excerpt:
    'On a fixed-payment variable mortgage, the trigger rate is where the payment only covers interest. The trigger point is a later equity limit.',
  content,
});
