import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const HUB = '/category/budgeting-saving/debt-payoff/';
const LOC = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-lines-of-credit.html';
const BOX = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-line-credit.html';
const CARD = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/credit-card-work.html';
const CARDBOX = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/bulletins/information-box-examples/credit-agreement-credit-card.html';
const BOC = 'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/';
const FAD = 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/';

const disclaimer = `General education, not credit advice and not a quote from a lender. Product rules are from the Financial Consumer Agency of Canada pages linked under Sources, read on December 12, 2026. The Bank of Canada figures are from the policy-rate page and the December 9, 2026 press release, read the same day. The Bank of Canada does not publish a chartered-bank prime rate; the 7.25% prime in the FCAC sample box is printed there as of July 23, 2024 and is not today's prime. The $8,000 balance, the 8% rate, the 20% rate, the 365-day year and the 30-day statement are a labelled illustration, not a prediction of your interest. Read the information box on your own agreement before you draw.`;

const content = `<div class="container">

    <div class="hook">
        A line of credit can sit open for years with a minimum that does not touch the principal. <span class="highlight">Interest starts the day you draw, and the rate can move.</span> The comparison with a card, a loan and a secured line is in our <a href="${HUB}">debt payoff and credit repair hub</a>.
    </div>

    <p>A personal line of credit lets you borrow up to a limit and charges interest only on what you draw. The Financial Consumer Agency of Canada says interest usually starts the day you withdraw, the rate is usually variable, and the minimum is usually that interest, so the principal can stay. The Bank of Canada's overnight-rate target is 2.75% after the December 9, 2026 decision. That target is not a lender's prime.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${LOC}">FCAC lines-of-credit page</a> says you pay interest only on what you borrow, from the day you withdraw until you repay it, and that the rate is usually variable.</li>
            <li>The same page says the monthly minimum is usually equal to the interest. Paying only that interest never clears the debt.</li>
            <li>A secured line uses an asset, such as a car or a home. An unsecured personal line does not. The FCAC says a secured line may carry a lower rate, and that the lender may take the asset if you do not pay.</li>
            <li>The <a href="${FAD}">Bank of Canada press release of December 9, 2026</a> set the overnight-rate target at 2.75%, the Bank Rate at 3% and the deposit rate at 2.70%. It does not set the prime your agreement names.</li>
            <li>The dollar example further down is an illustration. It is not a rate a bank posted.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the product is</a></li>
            <li><a href="#secured">Secured or unsecured</a></li>
            <li><a href="#interest">Daily interest and the minimum</a></li>
            <li><a href="#prime">Policy rate and prime</a></li>
            <li><a href="#compare">Card, loan or line</a></li>
            <li><a href="#agreement">What the agreement must show</a></li>
            <li><a href="#wrong">When it is the wrong tool</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a personal line of credit, and how is it different from a loan?</h2>
    <p>It is a revolving limit, not a one-time cheque. The <a href="${LOC}">FCAC</a> says a line of credit lets you borrow up to a pre-set limit, that you do not have to use the money for a stated purpose, and that you may repay at any time. You pay interest only on the money you borrow. A personal loan, by contrast, is drawn once and repaid on a schedule that includes principal. This page does not restate instalment math. A <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">balance transfer versus a consolidation loan</a> is that other comparison, for a balance you already carry.</p>
    <p>Some lines charge fees. The FCAC gives registration and administration fees as examples and tells you to ask the institution. It does not print a national fee. A single Canadian administration fee was not on that page, so this page will not invent one. If the agreement has a fee, it belongs in the information box described below, not in a guess.</p>
    <p>The limit and the rate are set from your file. The FCAC says the institution confirms your identity and looks at income, debt with other institutions, and your credit report and score. It says institutions usually require a minimum household income, and it does not print that dollar amount. Your score can change the rate: the page says a higher score usually means a lower rate, and it does not print a point scale. How a score is built is the <a href="/blog/credit-score-canada-guide/">credit score guide</a>, which is a different question from the interest on a draw.</p>

    <h2 id="secured">What is the difference between a secured line and an unsecured personal line?</h2>
    <p>The collateral. The <a href="${LOC}">FCAC</a> says a secured line uses an asset, for example a car or a home. If you do not pay, the lender may take that asset. The advantage the page names is a rate that may be lower than an unsecured line. It does not print the gap in percentage points. An unsecured line has no asset securing it. The page names two kinds: a personal line of credit and a student line of credit.</p>
    <p>A personal line, on that page, is for unexpected expenses or for consolidating higher-interest loans, and its rate is usually lower than the rate on credit cards and personal loans. "Usually" is the FCAC's word. It is not a promise that the line you are offered beats the card you already hold. A student line is for post-secondary education costs. The page does not print a student rate or a borrowing cap, so those amounts are not filled in here.</p>
    <p>A home equity line of credit is the secured line that uses the house. The FCAC says it usually has a higher limit and a lower rate than other loans and lines of credit. Whether interest on a draw is deductible is a tracing question, and it is not answered by the product page. That test is <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies and the CRA's use test</a>. Rolling other debts into a mortgage charge, including a line of credit, is <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinancing to consolidate debt</a>. This page stays with the unsecured personal line and the rules that apply before anyone pledges a house.</p>
    <div class="table-wrapper">
        <table>
            <caption>Secured and unsecured lines, from the FCAC lines-of-credit page. The page does not print a rate gap.</caption>
            <thead>
                <tr><th>Kind</th><th>What secures it</th><th>What the FCAC says about the rate</th><th>What you can lose</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Unsecured personal line</td>
                    <td>No asset</td>
                    <td>Usually lower than credit cards and personal loans</td>
                    <td>No pledged asset. The debt is still owed.</td>
                </tr>
                <tr>
                    <td>Student line</td>
                    <td>No asset, on the description read today</td>
                    <td>Not printed as a number</td>
                    <td>The page limits the purpose to post-secondary costs</td>
                </tr>
                <tr>
                    <td>Secured line, including a HELOC</td>
                    <td>An asset. A HELOC uses the house</td>
                    <td>May be lower than an unsecured line. A HELOC is usually cheaper and larger than other loans and lines</td>
                    <td>The lender may take the asset if you do not pay</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>Banks have a separate duty on the way in. The FCAC says banks must offer products that are appropriate for your circumstances and financial needs, and must tell you if they have assessed that a product is not appropriate. Describe the job the money has to do. A line opened because the limit looked large is the failure mode the minimum-payment section is about.</p>

    <h2 id="interest">How is interest calculated, and what does the minimum payment actually cover?</h2>
    <p>Interest runs on the amount you have taken, from the withdrawal until you repay it. The <a href="${LOC}">FCAC consumer page</a> says that in one sentence. Its <a href="${BOX}">sample information box</a> for a line of credit goes one step further: interest is calculated on the daily balance, and there is no interest-free grace period. You are charged from the day you withdraw until you pay the money back in full. The sample is an FCAC disclosure example for federally regulated institutions. It is not your contract, and the prime it prints is dated July 23, 2024, which is handled in the next section.</p>
    <p>The monthly minimum, on the consumer page, is usually equal to the interest. Paying only that amount means you never pay off the debt. The sample box shows a different shape: the greater of 2% of the outstanding balance or $50. Both can be true of different contracts. "Usually interest-only" is the FCAC's description of the market pattern. "2% or $50" is one filled-in box. Your statement's minimum is the one that binds. A card minimum is a different rule, covered in <a href="/blog/credit-card-minimum-payment-canada/">credit card minimum payments</a>.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration, not a posted rate. A balance of $8,000 held for 30 days at an illustration annual rate of 8% costs $52.60 of interest when the charge is $8,000 times 8% divided by 365 times 30 days, rounded to the cent. The same balance at an illustration 20% costs $131.51, which is $78.91 more. The 365-day year and the flat 30-day balance are assumptions of this illustration. The FCAC sample says interest is calculated on the daily balance. It does not print 365 as the divisor.</p>
    <div class="example-box">
        <strong>Illustration: 30 days of interest on $8,000</strong>
        <p>The rates below are illustration rates. They are not the Bank of Canada target, not the July 23, 2024 prime in the FCAC sample, and not an offer.</p>
        <div class="example-calculation">
            <div class="line"><span>Illustration balance, unchanged for 30 days</span><span>$8,000</span></div>
            <div class="line"><span>Illustration annual rate on the line</span><span>8%</span></div>
            <div class="line"><span>Day count assumed in this illustration</span><span>365</span></div>
            <div class="line"><span>Illustration interest = $8,000 × 8% ÷ 365 × 30 days, rounded to the cent</span><span>$52.60</span></div>
            <div class="line"><span>Illustration same balance at 20%</span><span>$131.51</span></div>
            <div class="line total"><span>Illustration extra interest at 20% versus 8% over those 30 days</span><span>$78.91</span></div>
        </div>
        <p>If the minimum equals the interest, as the FCAC says is usual, the $8,000 is still there on day 31. Another 30 days at the same illustration 8% is another $52.60. A year of that pattern, 12 times $52.60, is $631.20 of interest and an unchanged principal. Twelve flat 30-day blocks are 360 days, not 365, so this year-count is also an illustration, not a statement cycle.</p>
    </div>
    <p>Read the minimum on the statement before you treat $52.60 as the amount you must send. If your contract uses the sample box's greater of 2% or $50, then 2% of this illustration $8,000 is $160, which is more than the $52.60 of interest and would reduce principal. The $160 figure is 2% of the illustration balance. It is not a minimum the FCAC requires on every line. The sample box is one way a disclosure can be filled in.</p>

    <h2 id="prime">What rate is a variable line priced from, and what did the Bank of Canada publish?</h2>
    <p>The Bank of Canada publishes a policy rate. It does not publish the prime named in a line-of-credit agreement. On the <a href="${BOC}">policy-rate page</a>, the target for the overnight rate on December 9, 2026 is 2.75%, a change of 0.25 from the October 28, 2026 target of 2.50%. The page says that, as of 2021, a change takes effect the day after the announcement. The <a href="${FAD}">December 9, 2026 press release</a> says the Bank increased the target by 25 basis points to 2.75%, with the Bank Rate at 3% and the deposit rate at 2.70%.</p>
    <p>A variable line is written off the lender's own prime, not off that target. The <a href="${BOX}">FCAC sample box</a> shows the pattern. The annual rate in the box is 10.75%. The box says the rate is the institution's prime plus 3.50%, and that as of July 23, 2024 that prime was 7.25%. It defines prime as the variable annual rate the institution publishes from time to time as a point of reference. The rate varies automatically when that prime varies. Adding 7.25% and 3.50% gives the 10.75% printed on the same box. None of those three figures is the December 9, 2026 target. Using 7.25% as a current prime would be wrong, because the box dates it July 23, 2024 and the policy rate has since been set at 2.75%.</p>
    <div class="table-wrapper">
        <table>
            <caption>Two different rates. Do not add the policy rate to the sample prime.</caption>
            <thead>
                <tr><th>Figure</th><th>Value</th><th>Where it is printed</th><th>What it is not</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Overnight-rate target</td>
                    <td>2.75% on December 9, 2026</td>
                    <td><a href="${BOC}">Bank of Canada policy-rate page</a> and the <a href="${FAD}">press release</a></td>
                    <td>Not a personal-line rate</td>
                </tr>
                <tr>
                    <td>Bank Rate and deposit rate</td>
                    <td>3% and 2.70%</td>
                    <td><a href="${FAD}">Press release, December 9, 2026</a></td>
                    <td>Not prime</td>
                </tr>
                <tr>
                    <td>Sample prime and spread</td>
                    <td>7.25% as of July 23, 2024, plus 3.50%, shown as 10.75%</td>
                    <td><a href="${BOX}">FCAC sample information box</a></td>
                    <td>Not a live quote and not the policy rate</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>When you are offered "prime plus" a spread, ask which prime, the spread, and the resulting annual rate on the day you sign. The rights page says a variable-rate disclosure has to describe the method. The sample box is what that description can look like. A spread the lender has not written down is not a rate you can compare with a card.</p>

    <h2 id="compare">When does a line of credit cost less than a credit card or a loan?</h2>
    <p>It costs less when you will carry the balance and the line's rate stays below the card's, and it costs more when you would have paid the card in full inside the grace period. The <a href="${CARD}">FCAC page on how credit cards work</a> says federally regulated institutions must provide a minimum 21-day grace period. The grace period does not apply to cash advances, cash-like transactions or balance transfers. Interest on a cash advance starts the day you take it. The page's own example of rates is 19% on regular purchases and 22% on cash advances. Those are the FCAC's examples, not a card you can apply for from this page.</p>
    <p>The <a href="${CARDBOX}">FCAC sample credit-card box</a> is a second, separate example. It prints a $5,000 limit, a promotional purchase rate of 4.99% for the first three monthly statements, then 19.99% on purchases, 20% on cash advances and 20% on balance transfers. It says the rate rises to 28.99% on the next statement if you pay late, go over the limit, have a payment returned, or fail to meet the agreement. The grace period in that box is at least 21 days if you pay in full, with no interest-free period on cash advances and balance transfers. Interest, if charged, is calculated on the daily average balance and charged on the last day of the billing cycle. The minimum is the greater of 2% or $10. The foreign-currency conversion in the box is 2.50%. The annual fee is $50. Other fees in the box are a $5 cash advance, $20 over the limit, a balance-transfer fee of 1%, and $2 for an extra statement copy. The box does not print a calendar date. It is not a ranking of cards.</p>
    <p>Put the two clocks side by side. A purchase you will clear by the due date can cost no interest on the card, because of the 21-day rule. The line's sample box has no grace period, so the same purchase moved to the line starts interest on the day of the draw. A balance you will not clear is the other case. The FCAC says a personal line's rate is usually lower than a credit card's, and its cash-advance section tells you to consider a personal loan or a line of credit before you take an advance. The 30-day illustration above is the size of that gap at 8% versus 20%, which brackets the sample card's 19.99% purchase rate without copying it. How the 21 days are counted on a real statement is <a href="/blog/credit-card-grace-period-canada/">the credit card grace period</a>.</p>
    <p>A loan beats a line when you need the principal to fall on a date. The line's usual minimum does not do that. A loan's payment does, and the term is finite. The loan can still cost more if its rate is higher or its term is long. This page does not price loans. If the line is being used to carry several debts, a counselling plan that often includes personal lines of credit is <a href="/blog/debt-management-plan-canada/">a debt management plan</a>. Whether to invest instead of paying the line is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>. A car, which is a different contract, is <a href="/blog/car-loan-vs-lease-canada/">car loan versus lease</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which product fits the job. Rates in the right-hand column are the ones named above, not a shopped offer.</caption>
            <thead>
                <tr><th>Job</th><th>Lean toward</th><th>Why, from the pages read today</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>A purchase you will pay in full by the due date</td>
                    <td>The credit card</td>
                    <td>Federally regulated cards must give at least 21 interest-free days on purchases paid in full. The line's sample box has no grace period.</td>
                </tr>
                <tr>
                    <td>A balance you will carry</td>
                    <td>Often the line, if its rate is actually lower</td>
                    <td>The FCAC says a personal line is usually cheaper than a card. Confirm the annual rate on the agreement. The illustration gap at 8% versus 20% is $78.91 over 30 days on $8,000.</td>
                </tr>
                <tr>
                    <td>Cash you need today</td>
                    <td>A line or a loan, ahead of a cash advance</td>
                    <td>The FCAC says a cash advance has no grace period and is usually priced above purchases. Its example is 22% against 19%.</td>
                </tr>
                <tr>
                    <td>A debt you want gone on a schedule</td>
                    <td>An instalment loan, or a line payment you set above the minimum</td>
                    <td>The usual line minimum is the interest. Principal does not have to move.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <h2 id="agreement">What must the agreement and the monthly statement show?</h2>
    <p>Express consent, then a disclosure you can read. The <a href="${RIGHTS}">FCAC rights page</a> says a federally regulated institution can provide a line of credit only with your express consent. Verbal consent has to be confirmed in writing without delay. A bank also needs express consent before it increases the limit. The information has to be clear, simple and not misleading.</p>
    <p>Before or with the agreement, the institution must disclose the initial credit limit if it is known, the annual interest rate or the method for a variable rate, the date interest starts and any grace period, how the minimum is calculated, the foreign-currency conversion, annual non-interest fees, and other fees and when they apply. A bank has to put that set in one prominently displayed information box. The sample box is the FCAC's filled-in version of that list. If the limit is not known at the first disclosure, the rights page says it must appear on the first statement or in a separate statement that arrives with it. The agreement also has to describe any asset given as security, any optional product you accepted and how to cancel it, and a phone number that is local, toll-free, or accepts collect calls.</p>
    <p>After that, you get a statement at least once a month. It has to show the period, the opening and closing unpaid balances, each amount charged or credited with the date it was posted, totals for payments, advances, interest and other charges, the annual rate that applied on each day and the interest charged at those rates, the limit and the credit still available, the minimum and its due date, and what to do about a billing error. You might not get that statement if there were no advances or payments and either the balance is zero or the institution has cancelled the agreement after default and demanded payment. You might get it only every 3 months if there were no advances or payments, the unpaid balance is under $10, and no fee or interest is being charged. A quiet month is not the same as a zero balance. If interest is accruing, the exception does not apply.</p>
    <p>The sample box also prints fees that are easy to miss until they post. On that line-of-credit example they are a $5 cash advance, $40 for a returned or refused payment, $20 for going over the limit, and $5 for an extra statement copy, with no annual fee. The foreign-currency conversion in the same box is 2.50%. The initial limit in the box is $20,000. Treat every one of those as the sample's numbers. Your box can differ, which is why the rights page makes the institution print yours.</p>

    <h2 id="wrong">When is a line of credit the wrong way to borrow?</h2>
    <p>When the minimum is all you can pay, and when the asset on a secured line is the house or the car you cannot replace. The consumer page lists the rise in rates as a reason repayment can become difficult. A variable rate moves with the lender's prime. The December 9, 2026 increase in the overnight-rate target does not, by itself, tell you that your prime moved that week. It tells you the policy rate the banks watch has changed, and that your agreement's method is the place to see whether your rate follows.</p>
    <p>A line used as a permanent emergency fund is a second failure. The limit can be cut, consent is required to raise it, and interest runs as soon as you draw. Cash set aside for that job is a different product. If the balance is already larger than the minimum can retire, the choices are a larger payment, a loan that amortizes, a balance-transfer card with a clock you have read, or, when the contract terms are not realistic, the counselling and insolvency routes linked from the hub. This page does not rank those routes.</p>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>Do not treat the FCAC sample's 10.75%, or its 7.25% prime as of July 23, 2024, as the rate you will be charged in December 2026. Do not treat 2.75% as prime either. The first pair is a sample disclosure. The second is the overnight-rate target. Your annual rate is the one in your information box on the day you sign, plus any later move in the prime that box names.</p>
    </div>
    <ul class="checklist">
        <li>Read the information box before you sign. Note the limit, the rate method, the day interest starts, and the minimum.</li>
        <li>Ask whether any asset is security, and what the institution can do with it if you stop paying.</li>
        <li>If you will pay a purchase off by the card's due date, leave it on the card so the 21-day grace can apply.</li>
        <li>If you will carry the balance, write down the line's annual rate and the card's annual rate from the two agreements, then compare those, not a headline.</li>
        <li>Set a payment that includes principal if the contractual minimum is interest only. The illustration shows why interest-only leaves $8,000 in place.</li>
        <li>Keep the statement. It has to show the rate that applied each day and the interest charged.</li>
    </ul>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Does a personal line of credit charge interest if you do not use it?</h3>
    <p>No. The FCAC says you pay interest only on the money you borrow, from the day you withdraw until you repay it. A fee can still exist. The consumer page names registration and administration fees as things to ask about, and it does not print a national amount. An unused line with no fee, on that description, has no interest charge.</p>

    <h3>Is the interest tax-deductible?</h3>
    <p>Not because it is a line of credit. The FCAC product page does not discuss deductibility. Interest on money used for a personal expense is not the same question as interest on money traced to an income-earning use. The HELOC guide linked above is the tracing discussion. This page does not give a deduction.</p>

    <h3>Will the Bank of Canada's 2.75% target change my line the next day?</h3>
    <p>Not by itself. The December 9, 2026 release sets the overnight-rate target, the Bank Rate and the deposit rate. Your line moves when the prime named in your agreement moves, by the method the agreement describes. The policy-rate page says a Bank of Canada change takes effect the day after the announcement. That sentence is about the Bank's own target. It is not a sentence about every lender's prime.</p>

    <h3>Is a line of credit cheaper than a credit card?</h3>
    <p>Usually, if you carry a balance, and not if you pay the card in full. The FCAC says a personal line's rate is usually lower than a credit card's or a personal loan's. A card purchase paid in full can cost no interest for at least 21 days. The line's sample box starts interest on the day of the withdrawal. Compare the two annual rates on the agreements in front of you.</p>

    <h3>What is the minimum payment on a line of credit in Canada?</h3>
    <p>It is whatever the agreement says, and the FCAC says it is usually the monthly interest. The sample information box instead uses the greater of 2% of the balance or $50. Paying only the interest leaves the principal where it is. A minimum that is a percentage of the balance can reduce principal if that percentage is larger than the interest.</p>

    <h3>Can the bank raise my limit without asking?</h3>
    <p>Not if it is a bank, on the rights page read today. Banks must obtain express consent before increasing the limit. Giving verbal consent to open the line still requires written confirmation without delay. A limit increase you did not ask for is a reason to read that confirmation, not a windfall to spend.</p>

    <h3>Does a line of credit help or hurt a credit score?</h3>
    <p>The FCAC says the score can affect the rate you are offered, and that a higher score usually means a lower rate. It does not print a point change for opening a line, using one, or carrying a balance. Those effects are bureau questions. The credit score guide is the place for Equifax and TransUnion, not this interest calculation.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LOC}">Financial Consumer Agency of Canada: Lines of credit</a>, reviewed December 12, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: Lines of credit, know your rights</a>, reviewed December 12, 2026</li>
        <li><a href="${BOX}">Financial Consumer Agency of Canada: sample information box for a line of credit agreement</a>, reviewed December 12, 2026</li>
        <li><a href="${CARD}">Financial Consumer Agency of Canada: How credit cards work</a>, reviewed December 12, 2026</li>
        <li><a href="${CARDBOX}">Financial Consumer Agency of Canada: sample information box for a credit card agreement</a>, reviewed December 12, 2026</li>
        <li><a href="${BOC}">Bank of Canada: Policy interest rate</a>, reviewed December 12, 2026</li>
        <li><a href="${FAD}">Bank of Canada: Bank of Canada raises the policy rate by 25 basis points to 2¾%, December 9, 2026</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/credit-card-grace-period-canada/">Credit card grace period</a> — the 21-day rule a line of credit sample does not have.</li>
        <li><a href="/blog/credit-card-minimum-payment-canada/">Credit card minimum payments</a> — a different minimum, and how long it takes to clear a card.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — two ways to reprice a balance you already owe.</li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies</a> — the secured line, and when interest can be deductible.</li>
        <li><a href="/blog/refinance-mortgage-debt-consolidation-canada/">Refinancing a mortgage to consolidate debt</a> — a line of credit inside a mortgage charge.</li>
        <li><a href="/blog/debt-management-plan-canada/">Debt management plans</a> — counselling when the minimum is not a plan.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — the rate hurdle, once you know the interest.</li>
        <li><a href="/blog/car-loan-vs-lease-canada/">Car loan versus lease</a> — a vehicle contract, not a revolving line.</li>
    </ul>

    <div class="cta-section">
        <p><strong>Interest on a line is a cash cost. Whether any of it belongs on a return is a different file.</strong></p>
        <p>The 2026 tax guide is the filing companion for interest that is, and is not, deductible. It is not a credit application.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/payday-loans-canada/">Payday Loans in Canada: Maximum Fees, Risks and Alternatives</a></li>
        <li><a href="/blog/bank-overdraft-canada/">Bank Overdraft Protection in Canada: Costs, NSF Fees and Options</a></li>
        <li><a href="/blog/debt-snowball-vs-avalanche-canada/">Debt Snowball vs Avalanche in Canada: Which Pays Off Faster?</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const personalLineOfCreditCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'debt-payoff',
  slug: 'personal-line-of-credit-canada',
  title: 'Personal Line of Credit in Canada: How It Works and What It Costs',
  excerpt:
    'A personal line of credit charges interest on what you draw, usually from day one, and the minimum is often interest only. The Bank of Canada target is 2.75% as of December 9, 2026. That is not prime.',
  content,
});
