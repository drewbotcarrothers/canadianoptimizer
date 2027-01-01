import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/credit-cards/balance-transfer-low-interest/';
const FCPF = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/page-4.html';
const PAY = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const QC = 'https://www.legisquebec.gouv.qc.ca/en/document/cs/P-40.1';
const BA = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.35.html';
const CALC = 'http://itools-ioutils.fcac-acfc.gc.ca/CCPC-CPCC/CCPC-CPCC-eng.aspx';

const disclaimer = `General education, not credit, debt or legal advice. The statement payoff estimate, including the rounding and the 360-to-366-day year, is from the Financial Consumer Protection Framework Regulations, read on December 11, 2026. The "usually $10" and "typically 3%" descriptions, the Quebec 5% sentence dated August 1, 2025, and the $2,000 illustration at 18% are from the Financial Consumer Agency of Canada page named below, read that day. Quebec's 5% floor, the exclusion of special-term instalments, and the payment-allocation order are from the Consumer Protection Act sections named below, read that day. The allocation rule for an amount above the minimum, including the 50-cent rounding, is from Bank Act section 627.35, read that day. No cardholder agreement was read for a live issuer formula, so this page does not quote one. The $5,000 balance, the 20% example annual rate, the 3% and $10 illustration formula, the fixed $150 and $250 payments, and every month count and dollar result in the tables are this page's own arithmetic, using monthly interest rounded to the cent. A real statement uses the issuer's formula and often a daily rate. Canadian Optimizer has no affiliate relationship with any card issuer.`;

const content = `<div class="container">

    <div class="hook">
        The minimum payment is the amount that keeps the account from going late. <span class="highlight">It is not a payoff plan, and federal law does not pick one percentage for every bank card.</span> What the statement must reveal, and what Quebec adds, is part of our <a href="${HUB}">balance transfer and low-interest cards hub</a>.
    </div>

    <p>Bank-card rules require the statement to estimate how long the balance lasts if you pay only the minimum, and the agreement to describe the formula. They do not set one national percentage. <a href="${QC}">Quebec's Consumer Protection Act</a> says that minimum may not be less than 5% of the outstanding balance at the end of the period. On a labelled $5,000 balance at an example 20% rate, a shrinking 3% payment takes 251 months.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The federal statement must estimate the time to pay the balance if only the minimum is paid, with the balance rounded up to the nearest hundred dollars. A card that must be paid in full every month is exempt from that estimate.</li>
            <li>The Financial Consumer Agency of Canada describes two common formulas: a flat amount, usually $10 plus interest and fees, or the higher of a dollar amount, typically $10 or a percentage of the balance, typically 3%. Your agreement picks which one.</li>
            <li>Quebec's consolidated Act sets a floor of 5% of the outstanding balance, excluding instalment debts that have their own terms. The phase-in schedule is not printed on that consolidation.</li>
            <li>In the labelled illustration, the shrinking 3% path costs $5,990.56 of interest over 251 months. Keeping the first payment fixed at $150 finishes in 50 months and costs $2,359.09.</li>
            <li>Paying the minimum does not preserve an interest-free grace period on purchases. That is a different test, covered on the grace-period page.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#statement">What the statement must estimate</a></li>
            <li><a href="#formula">What the agreement is allowed to use</a></li>
            <li><a href="#quebec">Quebec's 5% floor</a></li>
            <li><a href="#table">A labelled $5,000 payoff</a></li>
            <li><a href="#apply">Where the payment goes</a></li>
            <li><a href="#escape">How to get off the minimum</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="statement">What must a Canadian credit-card statement say about the minimum payment?</h2>
    <p>For a federally regulated card, the statement must show the minimum payment and its due date, and an estimate of how many months and years it would take to pay the balance if you paid only that minimum. The estimate is not required when the agreement forces you to pay the balance in full.</p>
    <p><a href="${FCPF}">Section 66 of the Financial Consumer Protection Framework Regulations</a> is the list. It pulls in the minimum payment and its due date from the line-of-credit statement rules, and then adds its own estimate. The estimate is the length of time, in months and years, to pay in full the outstanding balance on that statement, assuming four things. The minimum printed on that statement, and the minimum on each later statement, is paid on its due date. The annual interest rate that applies on the statement date to purchases, or the rate that is expected to apply to purchases after a promotional or introductory rate ends, is applied until the balance is gone. The outstanding balance is rounded up to the nearest hundred dollars for the estimate. A year is treated as not less than 360 days and not more than 366 days.</p>
    <p>That is a regulated guess, not a promise. Rounding the balance up to the next hundred dollars makes the estimate slightly worse than the exact balance. Using the purchase rate that will apply after a promotion, rather than the promotional rate, stops the box from pretending a temporary rate lasts forever. The regulation does not tell the issuer to assume you will pay extra, and it does not tell the issuer to assume new purchases. If you keep spending, the real payoff is longer than the box.</p>
    <p>Section 66 says the estimate does not have to appear if you are required to pay the outstanding balance in full when you receive the statement. That is the charge-card case. The initial disclosure for that card still has to say the balance is due in full, state the grace period, and state the rate on any balance that is not paid when due. A revolving card does not get that exemption.</p>
    <p>The statement is due at least once a month, with the same quiet-account exceptions the <a href="${RIGHTS}">FCAC rights page</a> describes: no monthly statement if there were no advances or payments and either nothing is owing or the account was suspended or cancelled for default and the balance was demanded, and a statement as little as once in three months if nothing moved, the unpaid balance is less than $10 and no interest or fee is accruing. A balance large enough to have a minimum payment is not in that quiet category.</p>
    <p>The <a href="${PAY}">FCAC payoff page</a> states the consumer version: if your issuer is a federally regulated financial institution, the statement must include the time required to pay off the balance by paying only the minimum. FCAC also links its own <a href="${CALC}">credit card payment calculator</a>. The tables below are not that calculator. They use a monthly method this page states, so a reader can re-do the cents. The number on your statement follows section 66, including the round-up to the next hundred dollars, so it will not match these tables even at the same rate.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled amortization of a $5,000 balance at an example 20% annual rate. A minimum of the greater of 3% or $10 takes 251 months and $5,990.56 of interest. The same opening $150 held fixed takes 50 months and $2,359.09. Quebec's 5% floor, applied the same way, takes 120 months and $2,445.36. A fixed $250 takes 25 months and $1,133.05.</p>

    <h2 id="formula">What formula can the issuer use?</h2>
    <p>The federal regulations do not prescribe the percentage. They require the information box to state the minimum for each period and a short description of the method. FCAC describes two patterns it calls usual or typical. The agreement in your hands is the one that counts, and this page did not read a bank cardholder agreement for a live formula.</p>
    <p>Section 59 and section 60 of the same regulations say the information box, on the application and in the agreement, must give the amount of the minimum payment required in each payment period and a brief description of the method used to determine it. That is a disclosure rule. It does not name the percentage the minimum must use. Outside Quebec, a bank can write a formula the box then has to describe.</p>
    <p>FCAC's payoff page says your minimum payment will be either a flat dollar amount, usually $10 plus any interest and fees, or the higher of a dollar amount, typically $10 or a percentage of your outstanding balance, typically 3%. It then says the credit agreement tells you which method the issuer uses. Those words, "usually" and "typically," are FCAC's description of the market, not a statutory rate. Treat them as a map of what the box often says. If your box says something else, the box wins.</p>
    <p>Because no issuer agreement was opened for this article, there is no RBC formula, no TD formula, and no Scotiabank formula on this page. A number taken from memory of a card booklet would be an invented rate. The illustration further down uses 3% or $10 only because that is the percentage pattern FCAC calls typical, applied to a labelled balance. It is not a claim that your card uses it.</p>
    <p>FCAC also publishes its own small illustration, separate from ours. On a $2,000 balance at 18%, paying $60 a month, its table shows 3 years and 11 months and $793 of interest. Paying $160 a month, which the table describes as the minimum plus $100. That scenario shows 1 year and 2 months and $231 of interest. Those figures are FCAC's, on FCAC's assumptions. They are not recomputed here, and they are not the $5,000 case below. The direction is the same: a payment that stays larger than a shrinking minimum cuts both the time and the interest by more than the extra dollars suggest.</p>

    <h2 id="quebec">What minimum does Quebec require?</h2>
    <p>The consolidated Consumer Protection Act says a credit-card minimum for a period may not be less than 5% of the outstanding balance at the end of the period. Instalment debts that have their own special terms are left out of that balance. The phase-in that led to 5% is not printed on the consolidation read today.</p>
    <p><a href="${QC}">Section 126.1</a> is the floor. The page notes a transitional provision, 2017, chapter 24, section 82, but it does not set out the earlier percentages or the August dates of the phase-in. This article does not reconstruct that schedule from memory. What the consolidated section states is the 5% floor and the instalment exclusion.</p>
    <p>FCAC's payoff page states a date the Act page does not: since August 1, 2025, the credit card minimum payment for Quebec residents is 5%. That sentence is FCAC's. It matches the 5% now printed in section 126.1. It is not a second, different floor.</p>
    <p>The exclusion matters if the card carries a purchase plan with its own instalments. Section 126.1 says that debt is not included in the balance for the 5% test. Section 127.2 then sets the order of a payment when one of the debts has special instalment terms: the minimum required for the period, subject to section 126.1, then the instalment that plan requires, then the rest of the payment in the high-rate-first order the section otherwise uses. A plain revolving balance with no instalment plan does not use that middle step. The $5,000 illustration below has no instalment plan, so the 5% is applied to the whole example balance.</p>
    <p>Section 126 also tells a Quebec merchant to put, on the statement, the estimated number of months and, where applicable, years to pay the outstanding balance if only the minimum is made, plus the due date and the minimum itself. A Quebec statement and a federal statement can both show a payoff estimate. They are not the same drafting exercise, and this page does not claim the rounding rules in the federal regulation are repeated word for word in section 126.</p>

    <h2 id="table">How long does a $5,000 balance last on the minimum?</h2>
    <p>At a labelled example rate of 20%, with no new purchases, a minimum of the greater of 3% of the balance or $10 takes 251 months and $5,990.56 of interest. Holding the opening payment of $150 fixed instead takes 50 months and $2,359.09. Quebec's 5% floor, applied the same way, takes 120 months and $2,445.36. A fixed $250 takes 25 months and $1,133.05.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration: $5,000 starting balance, example annual rate of 20%, monthly interest, no new purchases</caption>
            <thead><tr><th>Payment rule</th><th>First payment</th><th>Months to clear</th><th>Interest</th><th>Total paid</th></tr></thead>
            <tbody>
                <tr><td>Greater of 3% of the balance or $10</td><td>$150.00</td><td>251</td><td>$5,990.56</td><td>$10,990.56</td></tr>
                <tr><td>Fixed $150 every month</td><td>$150.00</td><td>50</td><td>$2,359.09</td><td>$7,359.09</td></tr>
                <tr><td>5% of the balance, or $10 if that is more</td><td>$250.00</td><td>120</td><td>$2,445.36</td><td>$7,445.36</td></tr>
                <tr><td>Fixed $250 every month</td><td>$250.00</td><td>25</td><td>$1,133.05</td><td>$6,133.05</td></tr>
            </tbody>
        </table>
    </div>
    <p>The method, so the cents can be checked, is monthly and rounded half-up to the cent. Interest for the month is the balance at the start of the month times 20% divided by 12. The percentage payment is that same starting balance times 3% or 5%, compared with $10. The larger of those two is the payment, unless the balance plus the new interest is smaller. The fixed paths pay $150 or $250 again, capped at the balance plus interest. The new balance is the old balance, plus interest, minus the payment. There is no daily rate and no new spending. Real cards often charge interest daily, and section 66's estimate rounds the balance up to the next hundred dollars and uses a year of 360 to 366 days. Do not expect the box on a statement to print $5,990.56.</p>
    <p>Month one is the same arithmetic on every percentage path. Interest is $83.33. Three percent of $5,000 is $150 which is above $10 so the 3% path pays $150 and the balance falls to $4,933.33. Five percent of $5,000 is $250 so that path pays $250 and falls to $4,833.33. The trap is what happens next. The percentage is recalculated on the new, smaller balance, so the payment shrinks every month even while interest is still large.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration checkpoints: greater of 3% or $10 on the same $5,000 and same example 20%</caption>
            <thead><tr><th>Month</th><th>Payment</th><th>Interest that month</th><th>Balance after the payment</th><th>Interest so far</th></tr></thead>
            <tbody>
                <tr><td>1</td><td>$150.00</td><td>$83.33</td><td>$4,933.33</td><td>$83.33</td></tr>
                <tr><td>12</td><td>$129.41</td><td>$71.89</td><td>$4,256.12</td><td>$929.82</td></tr>
                <tr><td>60</td><td>$67.94</td><td>$37.75</td><td>$2,234.59</td><td>$3,456.76</td></tr>
                <tr><td>251</td><td>$7.99</td><td>$0.13</td><td>$0.00</td><td>$5,990.56</td></tr>
            </tbody>
        </table>
    </div>
    <p>After five years the 3% path still owes $2,234.59. The payment has fallen from $150 to $67.94 because the percentage rides the balance down. The $10 floor in this illustration does not bind until month 203, when the balance is $332.17 and 3% of it is $9.97, so the payment becomes $10. The last payment, in month 251, is $7.99, because that is all that is left including that month's $0.13 of interest. A formula with no dollar floor would shrink even further. FCAC's "typically $10" is why the illustration has a floor at all.</p>
    <p>The fixed $150 path uses the same first payment and then refuses to let it shrink. That single difference is worth $3,631.47 of interest in this illustration: $5,990.56 minus $2,359.09. The time falls from 251 months to 50 months. The 5% path, which is the Quebec floor applied to the example with no instalment plan, still takes 120 months because the payment shrinks from $250. Locking $250 in place finishes in 25 months. The interest gap there is $1,312.31: $2,445.36 minus $1,133.05.</p>
    <p>None of those four rules is an offer. The 3% line is the FCAC "typically 3%" pattern drawn on an example, with an example rate of 20% that is not a card's posted rate. The 5% line is the statutory floor from section 126.1 used as a payment rule on the same example, not a prediction of a particular Quebec statement. A card outside Quebec is not required by the federal regulation to use 5%, and a card inside Quebec cannot use less than 5% on the balance section 126.1 describes.</p>

    <h2 id="apply">Where does a payment above the minimum go?</h2>
    <p>On a bank card, the amount you pay above the minimum has to be applied either to the highest interest rate first or in proportion to the balances. The minimum itself is not given that same statutory order. Quebec requires the high-rate-first order, including for the minimum, with a special step when an instalment plan is on the account.</p>
    <p><a href="${BA}">Section 627.35 of the Bank Act</a> applies when different rates attach to different amounts in the cycle. Any payment greater than the required minimum is allocated either highest rate first, then down the rates, or in the same proportion each amount bears to the outstanding balance. If the proportional method produces a fraction of a dollar, the bank may round that piece up to the next dollar when the fraction is 50 cents or more, and down when it is less, and adjust the other pieces. The section does not tell the bank which portion of the account the minimum itself must hit.</p>
    <p>FCAC describes the practice it sees: the minimum typically applies to the part of the balance with the lowest rate, and anything above the minimum goes either to the highest rate or proportionally across the balance. It also says a federally regulated institution can decide how the minimum is applied. That matches the gap in section 627.35: the statute binds the excess, and the issuer's choice binds the minimum. If a cash advance sits at a higher rate than purchases, a minimum that lands on the purchase balance leaves the expensive slice untouched. Paying more than the minimum is what section 627.35 forces onto a stated method.</p>
    <p>Quebec's section 127.2 is stricter. The merchant must allocate any payment first to the debt with the highest credit rate, then downward. When a special-term instalment is also on the account, the order becomes the period's minimum (itself allocated high-rate first, and subject to the 5% floor), then the instalment the plan requires, then the remainder high-rate first. Section 127.2 requires that order and does not set out the proportional method in section 627.35.</p>

    <h2 id="escape">How do you get off the minimum without a new product?</h2>
    <p>Pay a fixed dollar amount that does not shrink, at least as large as this month's minimum, and stop adding purchases if the goal is the timeline in the table. A balance transfer or a consolidation loan is a different contract, with its own clock, and it is not required for the arithmetic above to work.</p>
    <p>The illustration's fixed $150 is the same cheque as the first 3% payment, repeated. The account still has to receive at least the minimum the agreement demands. As the required minimum falls, a constant $150 stays above it, which is why the balance actually moves. If the agreement's minimum is "interest plus fees plus a slice of principal," a flat $150 might or might not clear that minimum in month one. FCAC's other pattern, a flat amount usually $10 plus interest and fees, would on this example demand more than $10 in any month where interest is $83.33. Run the box's own sentence before you automate a number from this page.</p>
    <p>Two products sit beside this choice and answer different questions. A <a href="/blog/best-balance-transfer-credit-cards-canada/">balance-transfer card</a> moves the debt onto a promotional rate for a stated number of months and charges a fee. A <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">consolidation loan</a> replaces the card with an instalment. Neither page is a minimum-payment amortization, and this page does not re-rank those offers. Use them when the rate on the card, not the shape of the minimum, is the problem you are trying to change. If the rate is already the hurdle against investing, that comparison is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>. If the minimums on several debts are the symptom of a balance you cannot clear on the contract terms, a <a href="/blog/debt-management-plan-canada/">debt management plan</a> is the counselling route, not a larger minimum.</p>
    <p>The grace period is the other trap door. Paying the minimum on time can keep the account current and still let interest run from the purchase date, because the interest-free test on a bank card is payment of the outstanding balance, not payment of the minimum. That rule, the 21 days, and the cash-advance exception are the <a href="/blog/credit-card-grace-period-canada/">grace-period guide</a>. A carried balance also changes what a new application looks like, which is the <a href="/blog/credit-card-utilization-applications-credit-score-canada/">utilization guide</a>, and the file itself is the <a href="/blog/credit-score-canada-guide/">credit-score guide</a>. The cash that has to be in the account on the due date is a <a href="/blog/cash-flow-system-canada/">cash-flow</a> problem, not a rewards problem.</p>

    <h2 id="faq">FAQ</h2>

    <h3>Is the minimum payment set by the federal government?</h3>
    <p>The percentage is not. Federal rules require the agreement to describe the method and the statement to estimate the payoff time if you pay only the minimum. FCAC says the patterns it sees are a flat amount, usually $10 plus interest and fees, or the higher of a dollar amount, typically $10 and a percentage of the balance, typically 3%. Quebec's Act is the statute that sets a floor, and the floor printed today is 5%.</p>

    <h3>Why does my statement's payoff time differ from this table?</h3>
    <p>Because section 66 tells the issuer to round the balance up to the nearest hundred dollars, to use the purchase rate that will apply after any promotion, and to treat a year as somewhere from 360 to 366 days. This table uses the exact example balance, monthly interest at 20% divided by 12, and no promotion. It is a teaching amortization, not a reconstruction of the box.</p>

    <h3>Does Quebec's 5% include instalment plans on the card?</h3>
    <p>Not the ones with special terms. Section 126.1 leaves that debt out of the balance on which the 5% is calculated. Section 127.2 still requires the plan's own instalment to be paid, after the period's minimum and before the rest of a larger payment. A revolving balance with no such plan is entirely inside the 5% test.</p>

    <h3>If only the minimum is paid, does that avoid interest?</h3>
    <p>No. The minimum keeps the payment from being late. Interest on purchases is waived only when the outstanding balance is paid in full by the due date, which is the grace-period rule, not the minimum-payment rule. FCAC says that missing the full balance means interest from the purchase date. The statement is required to show both the minimum and the amount that secures the grace period.</p>

    <h3>What is the fastest way off a shrinking minimum?</h3>
    <p>In this illustration, the fastest of the four labelled paths is the fixed $250 which clears the example balance in 25 months. Any fixed amount above the required minimum will beat the shrinking percentage that starts at the same dollar, because the percentage payment falls as the balance falls and the fixed payment does not. The right fixed amount is one you can send every month. A number you miss is not a plan.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCPF}">Financial Consumer Protection Framework Regulations, SOR/2021-181, section 66 (statement, minimum-payment payoff estimate) and sections 59 and 60 (information box)</a>, reviewed December 11, 2026</li>
        <li><a href="${PAY}">Financial Consumer Agency of Canada: Paying off your credit card</a>, page modified October 15, 2025, reviewed December 11, 2026</li>
        <li><a href="${CALC}">Financial Consumer Agency of Canada: Credit Card Payment Calculator</a>, linked from the payoff page, reviewed December 11, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: Getting a credit card, know your rights</a>, page modified October 15, 2025, reviewed December 11, 2026</li>
        <li><a href="${QC}">Quebec Consumer Protection Act, chapter P-40.1, sections 126, 126.1 and 127.2</a>, reviewed December 11, 2026</li>
        <li><a href="${BA}">Bank Act, section 627.35 (allocation of payments above the minimum)</a>, reviewed December 11, 2026</li>
        <li><a href="https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.34.html">Bank Act, section 627.34 (21-day minimum and the paid-in-full rule for purchases)</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/credit-card-grace-period-canada/">Credit card grace period in Canada</a> — why the minimum payment and the interest-free test are different amounts.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — when changing the rate beats reshaping the payment.</li>
        <li><a href="/blog/best-balance-transfer-credit-cards-canada/">Balance transfer cards</a> — the clocks and fees issuers have printed.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — the hurdle once you know the interest.</li>
        <li><a href="/blog/debt-management-plan-canada/">Debt management plans</a> — a counselling payment instead of the contractual minimum.</li>
        <li><a href="/blog/credit-card-utilization-applications-credit-score-canada/">Utilization and applications</a> — what a carried balance does to the next application.</li>
        <li><a href="/blog/cash-flow-system-canada/">A cash-flow system</a> — parking the fixed payment before the due date.</li>
    </ul>

    <p><strong>Related:</strong> <a href="/blog/personal-line-of-credit-canada/">Personal line of credit: interest, minimums and prime</a> &middot; <a href="/blog/credit-card-grace-period-canada/">Credit card grace period: how the 21-day rule works</a> &middot; <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a></p>

    <h2>More credit card guides</h2>
    <ul data-batch-links="2027-01-01">
        <li><a href="/blog/missed-credit-card-payment-canada/">Missed Credit Card Payment in Canada: What Happens and What to Do</a></li>
        <li><a href="/blog/credit-card-cash-advances-canada/">Credit Card Cash Advances in Canada: Fees, Interest and Alternatives</a></li>
        <li><a href="/blog/credit-card-balance-insurance-canada/">Credit Card Balance Insurance in Canada: Is It Worth It?</a></li>
    </ul>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardMinimumPaymentCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'balance-transfer-low-interest',
  slug: 'credit-card-minimum-payment-canada',
  title: 'Credit Card Minimum Payments in Canada: Rules and Real Payoff Time',
  excerpt:
    'Federal law makes the statement estimate how long the minimum takes. It does not set the percentage. Quebec\'s floor is 5%. A labelled $5,000 balance shows the years.',
  content,
});
