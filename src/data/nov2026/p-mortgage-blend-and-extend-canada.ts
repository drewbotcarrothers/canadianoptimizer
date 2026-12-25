import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/real-estate/mortgages-renewal/';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';
const FASTER = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/pay-mortgage-faster.html';
const PENALTY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';
const RENEW = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html';

const disclaimer = `General education, not a mortgage offer or a blend quote. The blend-and-extend description and the 4.6 percent illustration come from the Financial Consumer Agency of Canada's breaking-a-mortgage page, read December 25, 2026. FCAC labels that calculation as a simplified illustration. It is not a rate on offer. Confirm the lender's own blend formula, any administrative fee, and the penalty for breaking instead.`;

const content = `<div class="container">

    <div class="hook">
        Rates can fall while a closed term still has months left. <span class="highlight">A blend-and-extend can replace the old rate with a blended rate and a new term, without the usual prepayment penalty.</span> The mortgage decisions around that offer sit in the <a href="${HUB}">mortgages and renewal hub</a>.
    </div>

    <p>A blend-and-extend in Canada is an early renewal with the same lender. FCAC says the lender blends the old rate and the new term's rate, with no prepayment penalty, though fees may apply. In FCAC's illustration, 5.5 percent with 24 months left, blended into a 5-year term at 4 percent, becomes 4.6 percent.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${BREAK}">FCAC</a> says lenders may let you extend the mortgage before the end of the term. Lenders call this a blend-and-extend or a blended mortgage.</li>
            <li>FCAC says you do not have to pay a prepayment penalty on that option. You may have to pay administrative fees.</li>
            <li>The lender must tell you how it calculates the new interest rate.</li>
            <li>FCAC's illustration uses a $200,000 balance, 22 years of amortization left, a 5.5 percent current rate, 24 months left, and a 4 percent rate on a new 5-year term. The blended result is 4.6 percent.</li>
            <li>Breaking the term and paying the penalty is a different path. Compare the blended rate with the penalty, not with the advertised rate alone.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's five-step blend illustration worked line by line, set beside the separate choice to break the term and pay a penalty, so the blended 4.6 percent rate is compared with the exit cost rather than with the posted rate alone.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a blend-and-extend?</a></li>
            <li><a href="#math">How does FCAC illustrate the blended rate?</a></li>
            <li><a href="#break">How is that different from breaking the term?</a></li>
            <li><a href="#compare">How do you compare the two paths?</a></li>
            <li><a href="#renew">When is waiting for renewal cleaner?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a blend-and-extend mortgage?</h2>
    <p>It is an option some lenders offer before the current term ends. <a href="${BREAK}">FCAC</a> says lenders may allow you to extend the length of the mortgage before the end of the term. If you choose that option, you do not have to pay a prepayment penalty. You may have to pay administrative fees.</p>
    <p>The lender blends the old interest rate and the new term's interest rate. That is why the product is called a blend-and-extend, or a blended mortgage. The new rate is not simply today's advertised rate. It is a weighted mix of the rate you already have and the rate on the new term, using the months FCAC's method counts.</p>
    <p>FCAC says the lender must tell you how it calculates the new interest rate. Ask for that formula in writing. A verbal "we'll blend it" is not the calculation. Different lenders can weight the months differently. FCAC's page is a simplified illustration, not a statement that every lender uses those five steps.</p>
    <p><a href="${FASTER}">FCAC's page on paying a mortgage faster</a> mentions the same early-renewal option and says that when the interest rate is lower, you may keep the regular payment the same and pay the mortgage off faster. A blend can lower the rate without lowering the payment, if you choose to hold the payment.</p>

    <h2 id="math">How does FCAC illustrate the blended rate?</h2>
    <p>FCAC's illustration assumes rates have gone down since the contract was signed, and that the borrower is considering a new mortgage with the current lender at a lower rate. The inputs are a $200,000 balance, 22 years of amortization left, a 5.5 percent current rate, 24 months left in the term, a 4 percent rate for a new 5-year term, and monthly payments.</p>

    <div class="table-wrapper">
        <table>
            <caption>FCAC's simplified blend-and-extend steps, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Step</th><th>FCAC's illustration</th><th>Result</th></tr>
            </thead>
            <tbody>
                <tr><td>1. Current rate times months left</td><td>5.5% times 24 months</td><td>132</td></tr>
                <tr><td>2. New term minus months left</td><td>60 months minus 24 months</td><td>36 months</td></tr>
                <tr><td>3. Today's rate times that difference</td><td>4% times 36 months</td><td>144</td></tr>
                <tr><td>4. Add step 1 and step 3</td><td>132 plus 144</td><td>276</td></tr>
                <tr class="highlight-row"><td>5. Divide by the new term</td><td>276 divided by 60</td><td>4.6%</td></tr>
            </tbody>
        </table>
    </div>
    <p>FCAC says that if you choose the blend-and-extend, the mortgage rate will be 4.6 percent for the next 60 months. The 4.6 percent figure is 276 divided by 60. It sits between the old 5.5 percent and the new 4 percent, closer to 4 percent because only 24 of the 60 months are still on the old rate.</p>

    <div class="example-box">
        <strong>Example: FCAC's blend arithmetic, labelled as FCAC's illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>Old-rate weight: 5.5 × 24</span><span>132</span></div>
            <div class="line"><span>New-rate weight: 4 × 36</span><span>144</span></div>
            <div class="line"><span>Sum</span><span>276</span></div>
            <div class="line total"><span>Blended rate: 276 ÷ 60</span><span>4.6%</span></div>
        </div>
        <p>This repeats FCAC's simplified method. It is not a quote for December 25, 2026, and it is not a promise that your lender uses the same weights. The $200,000 balance and the 22-year remaining amortization are part of FCAC's setup. The five steps FCAC prints use the rates and the months, not the balance.</p>
    </div>

    <h2 id="break">How is a blend different from breaking the mortgage?</h2>
    <p>Breaking the contract means ending the current term early. On a closed mortgage, FCAC says you normally pay a prepayment penalty, and that the fee can cost thousands of dollars. Other costs can include administration, appraisal, reinvestment, and discharge fees, and cash back may have to be repaid.</p>
    <p>A blend-and-extend, on FCAC's description, avoids that prepayment penalty. It does not avoid every cost. Administrative fees may apply. The new rate is also not the full drop from 5.5 percent to 4 percent in FCAC's illustration. You keep a blended rate for the new term.</p>
    <p>Breaking can be done to change lenders. FCAC says that if another lender offers a lower rate, you should compare the benefit with all the fees. The alternatives FCAC names include using the current lender's blend-and-extend, and keeping the current contract and negotiating at renewal. Those are three different paths.</p>
    <p>The penalty math itself is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">interest rate differential guide</a>. FCAC says the penalty is usually the higher of three months' interest and the interest rate differential. This page does not recompute a lender's penalty. It asks whether the blend avoids that penalty and what rate you accept instead.</p>

    <div class="flowchart">
        <div class="flow-node decision">Do you want a lower rate before the term ends?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Ask the current lender for a written blend, including the fee and the formula.</div>
            <div class="flow-node result">Ask for the penalty to break, then compare that cost with the rate saving.</div>
            <div class="flow-node result">Or keep the contract and shop at renewal, when the penalty is usually not the issue.</div>
        </div>
    </div>
    <p>The three results are the comparison. A blend wins only if its blended rate and fees beat both the penalty path and the wait-until-renewal path, over the months you will hold the loan.</p>

    <h2 id="compare">How should you compare a blend with paying the penalty?</h2>
    <p>Start with three written numbers: the blended rate, the administrative fee, and the penalty to break. Then estimate the interest difference over the months that remain, using the lender's figures. If the penalty is larger than the interest you would save before maturity, waiting can be cheaper than breaking. A blend can be cheaper than both if the blended rate is low enough and the fee is small.</p>
    <p>FCAC says that when rates fall, it may be tempting to break or to blend. The pros FCAC lists are a lower rate, a chance to pay the mortgage faster if the payment stays the same, and a chance to lock a lower rate for the new term. The cons are that fees and a penalty may leave you paying more eventually, and that you may no longer qualify under current conditions.</p>
    <p>Qualification matters if you switch lenders or increase the loan. A blend with the same lender is not automatically a new stress test, but this page does not state a lender's underwriting rule. Ask whether the blend requires a fresh approval. The qualifying-rate rules are the <a href="/blog/mortgage-stress-test-canada/">stress test guide</a>.</p>
    <p>A collateral charge can add discharge costs if you leave the lender entirely. That registration issue is the <a href="/blog/collateral-charge-mortgage-canada/">collateral charge guide</a>. A blend with the same lender may avoid a switch. Confirm that the existing charge stays in place.</p>

    <h2 id="renew">When is waiting for renewal the cleaner choice?</h2>
    <p>If only a short time remains, the blend may save little, and a new term starts the clock again. FCAC says a term can range from a few months to 5 years or longer. At the end of the term you renew or pay the balance. <a href="${RENEW}">FCAC</a> says a federally regulated lender must send a renewal statement at least 21 days before the term ends, and that you do not have to renew with the same lender.</p>
    <p>Waiting keeps the current rate until maturity and preserves the chance to shop every lender. A blend locks a blended rate for a new term, often 60 months in FCAC's illustration, starting now. If you expect to sell soon, also check whether the mortgage is open or closed. That choice is the <a href="/blog/open-vs-closed-mortgage-canada/">open versus closed guide</a>.</p>
    <p>A port is another way to keep a rate when you move. Porting is not a blend-and-extend. The <a href="/blog/mortgage-porting-canada/">porting guide</a> covers lender windows. A blend is an early renewal on the same property.</p>

    <div class="example-box">
        <strong>Script: questions before you accept a blend</strong>
        <p>"Please show the blend formula, the months you are counting, and the rate for the new term. What administrative fee applies? What would the penalty be if I broke the mortgage today instead? How long is the new term, and does the amortization change? Can I keep my current payment? Will the existing charge on title stay in place?"</p>
    </div>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Get the blend in writing</div><p>Rate, term, fee, and the formula. FCAC says the lender must explain the calculation.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">Get the break penalty in writing</div><p>Use the lender's calculator. Add discharge and administration fees.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Price waiting until maturity</div><p>Count the months left and the interest at the current rate.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Choose the path with the lower total cost</div><p>Include fees. A lower blended rate is not enough if the new term is longer than you need.</p></div>
    </div>

    <ul class="checklist">
        <li>Ask whether the lender offers a blend-and-extend at all.</li>
        <li>Get the formula and the blended rate in writing.</li>
        <li>Ask what administrative fee applies.</li>
        <li>Get the penalty to break on the same day.</li>
        <li>Count the months left in the current term.</li>
        <li>Ask whether the payment can stay the same.</li>
        <li>Ask whether a fresh approval is required.</li>
        <li>Compare the blend with waiting for the renewal statement.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A blended rate below your current rate can still be higher than the rate a new lender would offer after a penalty. And a blend that starts a new 5-year term can keep you in a contract you could have shopped at maturity.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> Ask the lender to show FCAC-style steps with your own months and rates. If the written result does not match the steps, ask which months were weighted differently.
    </div>

    <h2>When should you get professional help?</h2>
    <p>The lender can produce the blend and the penalty. A mortgage broker can compare a switch offer. A lawyer or notary is relevant if the blend changes the registered charge. This page does not recommend blending, breaking, or waiting for your file. It shows the comparison FCAC's pages support.</p>

    <h2>Frequently asked questions</h2>
    <h3>Do you pay a prepayment penalty on a blend-and-extend?</h3>
    <p>FCAC says that if you choose this option, you do not have to pay a prepayment penalty. You may have to pay administrative fees. Confirm both points with the lender.</p>
    <h3>Is the blended rate the same as today's advertised rate?</h3>
    <p>No. FCAC says the lender blends the old rate and the new term's rate. In FCAC's illustration, 5.5 percent and 4 percent produce 4.6 percent, not 4 percent.</p>
    <h3>Must the lender explain the blend calculation?</h3>
    <p>Yes. FCAC says the lender must tell you how it calculates the new interest rate. Ask for the steps in writing.</p>
    <h3>Can a blend lower the payment?</h3>
    <p>A lower rate can support a lower payment. FCAC also notes that keeping the payment the same can pay the mortgage off faster. Ask the lender to show both payment options.</p>
    <h3>Is a blend the same as renewing?</h3>
    <p>A blend is an early renewal before the term ends. A regular renewal happens at the end of the term. At renewal, FCAC says you can shop other lenders. A blend is with the current lender.</p>
    <h3>What if rates have not fallen?</h3>
    <p>FCAC's illustration assumes rates have gone down. If today's rate is not lower, a blend may not reduce the rate. Ask for the numbers anyway, and compare them with staying put.</p>
    <h3>Does every lender offer a blend-and-extend?</h3>
    <p>FCAC says lenders may allow this option. "May" is not "must." Ask. If the lender does not offer it, the remaining choices are to stay, break and pay the penalty, or wait for renewal.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: breaking a mortgage contract, including the blend-and-extend illustration</a>, reviewed December 25, 2026</li>
        <li><a href="${FASTER}">Financial Consumer Agency of Canada: paying off a mortgage faster, including blend-and-extend</a>, reviewed December 25, 2026</li>
        <li><a href="${PENALTY}">Financial Consumer Agency of Canada: prepayment penalties</a>, reviewed December 25, 2026</li>
        <li><a href="${RENEW}">Financial Consumer Agency of Canada: renewing a mortgage</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/open-vs-closed-mortgage-canada/">Open versus closed mortgages</a></li>
        <li><a href="/blog/collateral-charge-mortgage-canada/">Collateral charge mortgages</a></li>
        <li><a href="/blog/variable-rate-mortgage-trigger-rate-canada/">Variable-rate trigger rates</a></li>
        <li><a href="/blog/assumable-mortgage-canada/">Assumable mortgages</a></li>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">Prepayment penalties and the interest rate differential</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Renewing at the end of the term</a></li>
        <li><a href="/blog/mortgage-porting-canada/">Porting a mortgage when you move</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A blended rate changes the interest bill. It does not change whether that interest is deductible.</strong></p>
        <p>Interest on the home you live in is not deductible. The Canadian Tax Guide is the filing companion. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const mortgageBlendAndExtendCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'mortgage-blend-and-extend-canada',
  title: 'Blend-and-Extend Mortgage in Canada: How the Rate Works',
  excerpt:
    'A blend-and-extend can reset a mortgage before the term ends without the usual penalty. FCAC\'s illustration blends 5.5 percent and 4 percent into 4.6 percent.',
  content,
});
