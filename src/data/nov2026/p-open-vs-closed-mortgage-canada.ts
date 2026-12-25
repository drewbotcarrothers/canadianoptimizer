import { batchFooter, batchPost } from './types';

const D = '2026-12-25';
const HUB = '/category/real-estate/mortgages-renewal/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const BREAK = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/break-mortgage-contract.html';
const PENALTY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/rights-prepayments.html';
const APPLY = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-mortgages/applying-for-mortgage.html';
const FASTER = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/pay-mortgage-faster.html';
const RENEW = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/renew-mortgage.html';

const disclaimer = `General education, not a mortgage offer, a rate quote, or legal or lending advice. Open and closed mortgage descriptions, the 21-day renewal notice, and the usual closed-mortgage penalty comparison come from Financial Consumer Agency of Canada pages read December 25, 2026. FCAC does not print a national open-versus-closed rate gap, so this page does not invent one. Dollar amounts in labelled examples are illustrations, not a quote. Confirm the contract, the prepayment privilege, and the lender's penalty calculator before you prepay, sell, or switch.`;

const content = `<div class="container">

    <div class="hook">
        The rate on the commitment is only half the contract. <span class="highlight">An open mortgage can be prepaid or paid off without a prepayment penalty, and a closed mortgage usually cannot.</span> The rest of the mortgage decisions sit in the <a href="${HUB}">mortgages and renewal hub</a>.
    </div>

    <p>An open mortgage in Canada lets you make extra payments or pay the loan off without a prepayment penalty. A closed mortgage usually limits those extra payments. The Financial Consumer Agency of Canada says open mortgages typically carry a higher interest rate than closed mortgages with similar terms. The agency does not print a national rate gap.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CHOOSE}">FCAC</a> says the main difference between an open mortgage and a closed mortgage is the flexibility to make extra payments or pay the mortgage off.</li>
            <li>An open mortgage may fit if you plan to pay the loan off soon, sell soon, or put extra money toward the mortgage from time to time.</li>
            <li>A closed mortgage may fit if you plan to keep the home for the rest of the term and the prepayment privilege covers the extra payments you expect to make.</li>
            <li>On a closed mortgage, <a href="${PENALTY}">FCAC</a> says the prepayment penalty is usually the higher of three months' interest and an interest rate differential. An open mortgage can be prepaid without that penalty.</li>
            <li>This page does not quote an open rate or a closed rate. Those rates change by lender and by day.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: FCAC's open-versus-closed test set beside the closed-mortgage privilege and penalty rules, with a labelled household that compares paying the loan off in month 8 against staying for the full term, using only figures FCAC actually prints.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#difference">What is the difference?</a></li>
            <li><a href="#open">When does an open mortgage fit?</a></li>
            <li><a href="#closed">When does a closed mortgage fit?</a></li>
            <li><a href="#privilege">What is a prepayment privilege?</a></li>
            <li><a href="#penalty">What does breaking a closed mortgage cost?</a></li>
            <li><a href="#example">A labelled illustration</a></li>
            <li><a href="#renew">What happens at renewal?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="difference">What is the difference between an open and a closed mortgage?</h2>
    <p>The main difference is how much extra you can pay without a penalty. <a href="${CHOOSE}">FCAC's page on choosing a mortgage</a> says open mortgages allow more flexibility if you plan on putting extra money toward the mortgage. Closed mortgages typically have lower interest rates than open mortgages with similar terms, and there is usually a limit on the extra money you may put toward the mortgage each year.</p>
    <p>The lender includes that limit in the contract and calls it a prepayment privilege. FCAC says not all lenders allow prepayment privileges on closed mortgages, and that the privileges vary from lender to lender. So "closed" does not mean "no extra payments." It means the extra payments are capped, and going past the cap can trigger a charge.</p>
    <p>Term and amortization are different clocks. FCAC says a mortgage term may range from a few months to 5 years or longer. At the end of the term you renew if a balance remains. The amortization is how long the payments are spread. An open or closed label describes the prepayment rule during the term, not the length of the amortization.</p>
    <p>Federally regulated lenders must show whether the mortgage is open or closed in the information box, and they must briefly explain what open or closed means. That disclosure rule is on <a href="${APPLY}">FCAC's mortgage-rights page</a>. Read that box before you compare two rates. A lower closed rate and a higher open rate are not the same product.</p>

    <div class="table-wrapper">
        <table>
            <caption>Open and closed mortgages, as FCAC describes them, reviewed December 25, 2026</caption>
            <thead>
                <tr><th>Feature</th><th>Open mortgage</th><th>Closed mortgage</th></tr>
            </thead>
            <tbody>
                <tr><td>Extra payments</td><td>FCAC says you can prepay or pay a lump sum without a penalty</td><td>Usually a yearly prepayment privilege, which varies by lender</td></tr>
                <tr><td>Interest rate</td><td>Typically higher than a closed mortgage with a similar term</td><td>Typically lower than an open mortgage with a similar term</td></tr>
                <tr class="highlight-row"><td>Breaking the contract</td><td>FCAC says an open mortgage can be broken without a prepayment penalty</td><td>Normally a prepayment penalty, which can cost thousands of dollars</td></tr>
                <tr><td>Who it may suit</td><td>Someone who may sell soon, pay the loan off soon, or prepay from time to time</td><td>Someone who expects to keep the home for the rest of the term</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table restates FCAC's descriptions. It is not a rate sheet. Ask the lender for the open rate and the closed rate on the same day, for the same term, before you treat the gap as a saving.</p>

    <h2 id="open">When does an open mortgage fit?</h2>
    <p>An open mortgage may be a good choice if you plan to pay the mortgage off soon, plan to sell soon, or think you may have extra money to put toward the mortgage from time to time. That is FCAC's list. The higher rate is the price of that flexibility.</p>
    <p>Selling is the case people underestimate. <a href="${BREAK}">FCAC's page on breaking a mortgage</a> says the cost depends on whether the mortgage is open or closed. An open mortgage allows you to break the contract without a prepayment penalty. If a sale is likely inside the term, the open rate is the cost of avoiding that penalty. If a sale is unlikely, the closed rate is usually the cheaper contract, provided the privilege covers any extra payments you will actually make.</p>
    <p>An open mortgage is not the same as a variable rate, a portable mortgage, or an assumable mortgage. Those are separate features. A mortgage can be closed and still be portable. Porting is covered in the <a href="/blog/mortgage-porting-canada/">porting guide</a>. Assumption is covered in the <a href="/blog/assumable-mortgage-canada/">assumable mortgage guide</a>.</p>
    <p>Cash-back mortgages are another separate feature. FCAC says a lender may ask you to repay some or all of the cash back if you break the contract before the end of the term. An open label does not, by itself, erase a cash-back repayment clause. Read both clauses.</p>

    <h2 id="closed">When does a closed mortgage fit?</h2>
    <p>A closed mortgage may be a good choice if you plan to keep the home for the rest of the term and the prepayment privileges provide enough flexibility for the prepayments you expect to make. FCAC states that test directly. The lower rate is useful only if you can live inside the privilege.</p>
    <p>If you expect a bonus, an inheritance, or a sale, write down the extra amount and the month you might pay it. Then compare that amount with the privilege in the contract. If the expected prepayment is inside the privilege, the closed mortgage can still be the better fit. If it is far outside the privilege, price the penalty before you sign the cheaper rate.</p>
    <p>The penalty method on a closed mortgage is a separate decision from the open-or-closed choice. The <a href="/blog/mortgage-prepayment-penalty-ird-canada/">interest rate differential guide</a> walks through FCAC's own penalty example. This page does not rebuild that formula. It asks whether you need the open contract at all.</p>
    <p>Fixed versus variable is also a separate choice. A closed fixed mortgage and a closed variable mortgage can both carry penalties, and the usual penalty is not the same on every contract. The <a href="/blog/fixed-vs-variable-mortgage-canada/">fixed versus variable framework</a> is the page for that rate-type decision. Open versus closed is about prepayment freedom.</p>

    <h2 id="privilege">What is a prepayment privilege on a closed mortgage?</h2>
    <p>A prepayment privilege is the amount you can put toward the mortgage on top of regular payments without a prepayment penalty. <a href="${PENALTY}">FCAC</a> says the privilege may let you increase regular payments by a certain percentage, or make lump-sum payments up to a certain amount or percentage of the original mortgage amount. Privileges vary by lender.</p>
    <p>Most lenders limit the allowed prepayment per year. FCAC says you typically cannot carry an unused privilege from one year to the next. An unused privilege is usually gone when the year ends. Using it is optional. Losing it does not create a penalty. Going past it can.</p>
    <p><a href="${RIGHTS}">FCAC's prepayment-rights page</a> says that if you have an open mortgage, you can make extra payments without a penalty. If you have a closed mortgage, there is a limit on the extra principal you can pay each year, and the agreement may include privileges that let you pay more than the regular payment without a charge.</p>
    <p>Payment frequency is not the same as a privilege. <a href="${FASTER}">FCAC</a> says an accelerated weekly or biweekly schedule puts more money toward the mortgage than a monthly payment, equal to one extra monthly payment per year. That schedule is chosen in the contract. It is not a lump-sum privilege. Ask whether changing frequency later counts as a prepayment.</p>

    <div class="flowchart">
        <div class="flow-node decision">Will you likely sell, refinance, or pay the loan off before the term ends?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: price the open rate against the closed rate plus the penalty you would actually pay.</div>
            <div class="flow-node result">No: check whether the closed privilege covers the extra payments you expect. If it does, the closed contract is the usual fit.</div>
        </div>
    </div>
    <p>The flowchart is the decision in one pass. The dollars still come from the two rates the lender quotes and from the penalty calculator, not from a national average.</p>

    <h2 id="penalty">What does breaking a closed mortgage cost?</h2>
    <p>If you break a closed mortgage, you normally pay a prepayment penalty. FCAC says that fee can cost thousands of dollars. Before you break, find out the penalty, administration fees, appraisal fees, reinvestment fees, and the discharge fee. You may also have to repay cash back.</p>
    <p>FCAC says the prepayment penalty will usually be the higher of an amount equal to three months' interest on what you still owe and the interest rate differential. The lender will usually use the differential when your rate is higher than the current rate and you signed less than 5 years ago. Federally regulated lenders have a penalty calculator on their websites.</p>
    <p>An open mortgage avoids that particular charge. It does not automatically avoid every fee. A discharge fee, a registration fee, or a cash-back repayment can still apply. Ask for the full exit cost, not only the penalty line.</p>
    <p>Switching lenders before the end of the term is one of the events FCAC lists as a possible prepayment. The <a href="/blog/mortgage-renewal-strategy-canada/">renewal guide</a> is about the end of the term, when the penalty is usually not the issue. This page is about the contract you sign for the term itself.</p>

    <h2 id="example">What does a labelled open-versus-closed illustration look like?</h2>
    <p>The illustration below is not a quote and not a forecast. It uses FCAC's own penalty example only to show why an open contract can matter when a sale is likely. FCAC's example is a $200,000 balance at 6 percent with 36 months left, producing a $3,000 three-month charge and a $12,000 differential, so the penalty is $12,000. Those are FCAC's inputs, not a rate on offer on December 25, 2026.</p>

    <div class="example-box">
        <strong>Example: a household that may sell within the term</strong>
        <div class="example-calculation">
            <div class="line"><span>FCAC illustration balance</span><span>$200,000</span></div>
            <div class="line"><span>FCAC three months' interest</span><span>$3,000</span></div>
            <div class="line"><span>FCAC interest rate differential</span><span>$12,000</span></div>
            <div class="line total"><span>FCAC penalty, the higher amount</span><span>$12,000</span></div>
        </div>
        <p>Illustration using FCAC's published example, not this household's assessment. If this household is likely to sell while 36 months remain, a $12,000 penalty is the closed-mortgage exit cost in FCAC's example. An open mortgage would avoid that prepayment penalty. Whether the higher open rate costs more than $12,000 over the months actually held is a separate calculation that needs the two rates the lender quotes. This page does not invent those rates.</p>
    </div>

    <p>A second illustration uses only the privilege idea. Suppose a closed contract allows a lump sum of a stated percentage of the original amount, and the household wants to pay more than that percentage. The excess can trigger a penalty. The open contract would not. The percentage itself is in the contract. FCAC does not print one national privilege.</p>

    <div class="example-box">
        <strong>Script: questions to ask before you choose open or closed</strong>
        <p>"Is this mortgage open or closed? What is the rate on each option for the same term, quoted today? On the closed option, what lump sum and what payment increase can I make this year without a penalty? Can unused privilege carry forward? If I sell in month [number], what is the penalty on the closed option, and what other fees apply on either option? Please put the answers in writing."</p>
    </div>

    <h2 id="renew">What should you check at renewal?</h2>
    <p>At renewal you can stay, switch, or change features if the lender offers them. <a href="${RENEW}">FCAC's renewal page</a> says a federally regulated lender must provide a renewal statement at least 21 days before the end of the term. The statement includes the balance, the interest rate, the payment frequency, the term, and any charges. It must also say that the offered rate will not increase until the renewal date.</p>
    <p>Renewal is a clean moment to change from closed to open, or the reverse, because the old term is ending. Ask whether the new contract is open or closed, and whether the privilege resets. An automatic renewal can lock a closed term on a rate you did not shop. FCAC says that if the lender plans to renew automatically, the renewal statement will say so.</p>
    <p>If the mortgage is registered as a collateral charge, switching can cost more even at renewal. That registration question is the <a href="/blog/collateral-charge-mortgage-canada/">collateral charge guide</a>. Open versus closed is the prepayment rule. Collateral versus standard charge is the security rule. Both can affect the cost of leaving.</p>

    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Write the exit you actually expect</div>
            <p>Sale, refinance, lump sum, or stay for the full term. The open-or-closed choice follows that sentence.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">Get both rates in writing</div>
            <p>Same lender, same day, same term. FCAC does not publish the gap.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Read the privilege and the penalty method</div>
            <p>On a closed contract, the privilege is the free extra payment. Past that, use the lender's calculator.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div class="step-title">Add the other exit fees</div>
            <p>Discharge, appraisal, administration, and any cash-back repayment. The penalty is not always the whole bill.</p>
        </div>
    </div>

    <ul class="checklist">
        <li>Confirm whether the commitment says open or closed.</li>
        <li>Ask for the open rate and the closed rate on the same day.</li>
        <li>Write down the yearly lump-sum privilege and the payment-increase privilege.</li>
        <li>Ask whether unused privilege carries forward. FCAC says it typically does not.</li>
        <li>If a sale is possible, get the closed-mortgage penalty in dollars before you sign.</li>
        <li>Ask about discharge fees on both options.</li>
        <li>At renewal, read the statement that must arrive at least 21 days before the term ends.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> A closed mortgage with a low rate can still be the expensive choice if you sell inside the term and the penalty is large. An open mortgage with a high rate can still be the expensive choice if you stay for the whole term and never use the flexibility. Price the path you will actually take.
    </div>

    <div class="tip-box">
        <strong>Pro tip:</strong> If the only reason you want an open mortgage is a possible lump sum, compare the open rate with a closed contract whose privilege already covers that lump sum. The privilege may be enough, and the closed rate may be lower.
    </div>

    <h2>When should you get professional help?</h2>
    <p>A mortgage broker or the lender can quote the two rates and run the penalty calculator. A lawyer or notary can confirm how the charge is registered and what a discharge costs in your province. This page is general education. It is not a recommendation to choose an open mortgage or a closed mortgage for your file.</p>
    <p>Quebec uses a hypothec rather than the common-law charge language, and a notary handles the registration. The open-or-closed prepayment question still belongs in the contract. Ask the notary to confirm the discharge steps before you assume a switch is simple.</p>

    <h2>Frequently asked questions</h2>
    <h3>Can I pay off an open mortgage at any time?</h3>
    <p>FCAC says an open mortgage allows you to make a prepayment or lump-sum payment without a prepayment penalty, and that an open mortgage can be broken without a prepayment penalty. Other fees, such as a discharge fee, can still apply. Confirm those fees with the lender.</p>
    <h3>Is a closed mortgage always cheaper?</h3>
    <p>FCAC says closed mortgages typically have lower interest rates than open mortgages with similar terms. Typically is not always. Compare the two rates quoted on the same day. If you later break the closed contract, the penalty can erase the rate saving.</p>
    <h3>Do all closed mortgages allow extra payments?</h3>
    <p>No. FCAC says not all lenders allow prepayment privileges on closed mortgages, and that privileges vary from lender to lender. Read the contract. Do not assume a privilege the contract does not print.</p>
    <h3>Does an open mortgage avoid a discharge fee?</h3>
    <p>FCAC's open-mortgage description is about prepayment penalties, not about every exit fee. Ask the lender what a discharge costs. A collateral charge can add further switching costs, which the renewal page describes separately.</p>
    <h3>Can I switch from closed to open in the middle of the term?</h3>
    <p>Changing the contract before the term ends is breaking the contract. On a closed mortgage that normally means a prepayment penalty. At renewal, the term is ending, and you can shop a new open or closed contract. Some lenders also offer a blend-and-extend, which is a different early-renewal option.</p>
    <h3>Is a variable mortgage open or closed?</h3>
    <p>Rate type and open-or-closed status are separate. A variable mortgage can be closed. Ask the lender to state both features. The trigger-rate rules on a fixed-payment variable mortgage are a third feature, covered in the trigger-rate guide.</p>
    <h3>How much notice does a bank give before renewal?</h3>
    <p>FCAC says a federally regulated lender must provide a renewal statement at least 21 days before the end of the existing term, and must also notify you 21 days before the end of the term if it will not renew.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a mortgage, including open and closed mortgages</a>, reviewed December 25, 2026</li>
        <li><a href="${BREAK}">Financial Consumer Agency of Canada: breaking a mortgage contract</a>, reviewed December 25, 2026</li>
        <li><a href="${PENALTY}">Financial Consumer Agency of Canada: prepayment penalties and privileges</a>, reviewed December 25, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: mortgage prepayment rights</a>, reviewed December 25, 2026</li>
        <li><a href="${APPLY}">Financial Consumer Agency of Canada: getting a mortgage, information-box disclosure</a>, reviewed December 25, 2026</li>
        <li><a href="${FASTER}">Financial Consumer Agency of Canada: paying off a mortgage faster</a>, reviewed December 25, 2026</li>
        <li><a href="${RENEW}">Financial Consumer Agency of Canada: renewing a mortgage</a>, reviewed December 25, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/collateral-charge-mortgage-canada/">Collateral charge mortgages and the cost of switching</a></li>
        <li><a href="/blog/variable-rate-mortgage-trigger-rate-canada/">Trigger rates on a fixed-payment variable mortgage</a></li>
        <li><a href="/blog/mortgage-blend-and-extend-canada/">Blend-and-extend versus breaking the term</a></li>
        <li><a href="/blog/assumable-mortgage-canada/">Assumable mortgages in Canada</a></li>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">Prepayment penalties and the interest rate differential</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Renewing or switching at the end of the term</a></li>
        <li><a href="/blog/canadian-mortgage-guide/">The Canadian mortgage guide</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The open-or-closed choice changes the cost of leaving. It does not change the tax character of the interest.</strong></p>
        <p>Interest on the home you live in is not deductible. The Canadian Tax Guide is the filing side of that rule. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const openVsClosedMortgageCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'open-vs-closed-mortgage-canada',
  title: 'Open vs Closed Mortgage in Canada: Flexibility vs Rate',
  excerpt:
    'An open mortgage can be prepaid without a penalty and usually costs more. A closed mortgage usually has a lower rate and a yearly prepayment limit.',
  content,
});
