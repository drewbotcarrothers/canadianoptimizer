import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/budgeting-saving/debt-payoff/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-help.html';
const OSB = 'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/compare-debt-solutions';
const OSBHELP = 'https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/your-debts-are-getting-out-control';
const EQQA = 'https://www.equifax.ca/personal/education/debt-management/articles/-/learn/credit-counselling-q-a/';
const EQ = 'https://www.equifax.ca/personal/dispute-credit-report/';
const TU = 'https://www.transunion.ca/consumer/support/faqs';
const AB = 'https://open.alberta.ca/dataset/6ae58d1b-6d85-40f7-91e7-886b60329bb8/resource/ecc5bdb2-dcf3-41bb-8d31-52b35ca33af0/download/sa-bill-collection-and-debt-repayment-2022-10.pdf';
const ON = 'https://www.ontario.ca/page/stop-collection-agency-calls';

const disclaimer = `General education, not credit, debt or legal advice. What a debt management plan is, what it usually covers, and the fact that a counsellor cannot force a creditor to stop collection are from the Financial Consumer Agency of Canada page read on December 10, 2026. The comparison with a consumer proposal, the one-to-five-year range, the two-year credit-report sentence and the statement that fees are not regulated are from the Office of the Superintendent of Bankruptcy pages read the same day. Equifax and TransUnion Canada publish different purge clocks; both are quoted from their own pages read that day, and they are not combined into one rule. Alberta fee ceilings and the five percent Orderly Payment of Debts rate are from Service Alberta's October 2022 consumer tips, still the file on open.alberta.ca on December 10, 2026. Ontario's $50, 10 percent and 15 percent lines are debt-settlement rules on ontario.ca, not a cap on not-for-profit credit counselling. The $6,000 and $4,000 balances, the 19.99 percent and 22.99 percent rates, the 3 percent minimum, the $250 payment and the zero-interest freeze are a labelled illustration, not a creditor offer and not a typical household. Confirm the current page, your contract and your province before you sign.`;

const content = `<div class="container">

    <div class="hook">
        A debt management plan only works if the creditors agree, and a credit counsellor cannot force that agreement. <span class="highlight">It is a voluntary payment deal, not a consumer proposal.</span> The clocks, the fee rules that a province has actually printed, and a labelled payment example sit in our <a href="${HUB}">debt payoff and credit repair hub</a>.
    </div>

    <p>A debt management plan is an informal proposal a credit counsellor sends to your creditors. The Financial Consumer Agency of Canada says it can turn unsecured debts into one monthly payment, and that you usually repay the full balance, sometimes with interest reduced or dropped. Creditors may refuse. The counsellor cannot force collection to stop. A consumer proposal is a different, legal process.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${FCAC}">FCAC</a> calls a debt management plan an informal proposal. The <a href="${OSB}">Office of the Superintendent of Bankruptcy</a> calls it a voluntary agreement that often includes interest relief. You usually repay the entire debt.</li>
            <li>The same OSB page says plan fees are not regulated and can vary. Alberta's consumer tips cap what a debt repayment agency may charge. Ontario caps debt-settlement companies and says those companies are not credit counsellors.</li>
            <li>Three publishers print three credit-file clocks. The OSB says the file shows a counsellor arrangement for 2 years after you finish. Equifax's purge rule and TransUnion's purge rule are not the same sentence.</li>
            <li>In the labelled illustration below, minimum payments on $10,000 at the assumed rates still leave $8,616.37 owing after 12 months. A labelled $250 payment at a labelled zero-interest freeze clears $10,000 in 40 months, before any agency fee.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a plan is</a></li>
            <li><a href="#who">Who runs it</a></li>
            <li><a href="#cost">What it can cost</a></li>
            <li><a href="#debts">Which debts</a></li>
            <li><a href="#credit">Credit reports</a></li>
            <li><a href="#compare">Plan, proposal or loan</a></li>
            <li><a href="#example">A labelled payment example</a></li>
            <li><a href="#alberta">Alberta and Quebec programs that are not a plan</a></li>
            <li><a href="#ask">What to ask</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a debt management plan in Canada?</h2>
    <p>It is an informal proposal, not a court order. The <a href="${FCAC}">FCAC</a> says a credit counsellor makes the proposal to your creditors so you can consolidate debts into one affordable monthly payment. In some cases you may not have to keep paying interest. You will usually have to repay 100% of the debts in the plan. The <a href="${OSB}">OSB comparison</a> uses the same idea in fewer words: a voluntary agreement with some or all of your creditors that often includes interest relief, with the debts paid over time. The <a href="${OSBHELP}">OSB help page</a> adds that you are under no obligation to agree.</p>
    <p>Before anyone writes to a creditor, the FCAC says you meet the counsellor, who assesses the situation, helps you make a budget and talks through the debt. If you sign up, the counsellor asks creditors whether they will reduce or eliminate the interest rate or fees, and whether they will extend the time to repay. Some creditors may not accept. The FCAC says the counsellor will usually then suggest you make arrangements with those creditors yourself. If the creditors who are in the plan accept it, you pay the agency, and the agency pays those creditors according to the plan.</p>
    <p>That acceptance is contractual, which is why the two federal pages do not say the same thing about collection calls. The FCAC says creditors can still use collection agencies, that the counsellor can ask them to stop, and that the counsellor has no legal power to make them stop. The OSB comparison says creditors who have agreed will stop collection action, including lawsuits or garnishment of wages. Read those as two layers: an agreement can include a stop, and there is no statute on the FCAC page that forces a creditor who has not agreed, or who later cancels, to stay stopped. If calls are the immediate problem, the contact rules are the <a href="/blog/debt-collection-rules-canada/">collection-agency rules</a>, which change once a debt is sold.</p>
    <p>Missed payments can end the deal. The FCAC says that if you do not pay on time the plan may be cancelled, and that while you are in it you should disclose all your debts and not take on additional credit. The OSB comparison says the same cancellation point in one line: if you do not make payments on time, the plan may be cancelled. Companies you owe may stop sending monthly statements while the agency is paying them. The FCAC tells you to ask for written status reports and receipts, and to check that the agency is paying on time so a late fee or a negative credit entry does not appear because the agency was late.</p>

    <h2 id="who">Who is allowed to set up a debt management plan?</h2>
    <p>A credit counsellor or a credit counselling agency, and the OSB says to use one that is reputable and provincially regulated. The FCAC says both not-for-profit organizations and for-profit companies offer credit counselling. Credit counsellors are not legally required to have specialized training, though many have some. No reputable agency, the FCAC says, will charge for the first meeting. The OSB says a licensed insolvency trustee must review all of your options and can refer you to a counsellor. The trustee is not the person who administers the plan. Only a trustee can administer a consumer proposal or a bankruptcy. <a href="${EQQA}">Equifax Canada's</a> credit-counselling questions say the same split: counsellors cannot offer a proposal or a bankruptcy, and they may suggest you speak to a trustee if that is the fitting step.</p>
    <p>The FCAC's caution list is about claims, not about a fee schedule. It says some companies claim they can solve a debt problem quickly for a fraction of the debt, fix a credit score quickly, or present themselves as a government program. It also says you may still owe a fee if creditors refuse to negotiate, and that accurate history cannot be erased. The OSB help page warns about unregulated debt advisors who charge hundreds or thousands of dollars for work they are not licensed to do. Neither page prints a national price for a legitimate plan. Provincial governments regulate the agencies and take complaints. The FCAC says to contact the provincial or territorial consumer affairs office.</p>
    <p>Finding a name is not the same as a licence check. The FCAC points to Credit Counselling Canada and the Canadian Association for Financial Empowerment, and, in Quebec, to associations coopératives d'économie familiale through the Coalition des associations de consommateurs du Québec. It also says to look for complaints, including late payments to creditors, at the Better Business Bureau and, in Quebec, at the Office de la protection du consommateur. Membership in an association is a standard those groups set. It is not, on the FCAC page, a substitute for the province's own registry where the province keeps one.</p>

    <h2 id="cost">What does a debt management plan cost?</h2>
    <p>The OSB comparison says fees for this service are not regulated and can vary with the professional offering it, and it tells you to ask for the fees up front. The FCAC says the fees agencies charge can vary greatly, and it lists the kinds of charges to ask about: an initial set-up fee, a monthly administration fee, an application fee, a membership fee, and an upfront fee or a fee for each creditor. It also says to ask whether fees will be reduced or dropped if you cannot pay them, and to compare the agency's fees with the interest the plan would save. If the fees are higher than the interest saved, the FCAC says you may want a different kind of help.</p>
    <p>Two provinces have printed caps, and they do not both cap the same product. <a href="${ON}">ontario.ca</a> separates credit counselling from debt settlement. It points people who need help managing debt to not-for-profit associations, and it says debt settlement service providers are different because they charge a fee to negotiate a repayment plan. A provider that charges fees must be registered as a collection agency. The page says a debt settlement agency is not allowed to ask for more than $50 upfront before you sign a services agreement or make your first debt payment, to charge more than 10% of your debt for a one-time settlement payment, or to charge more than 15% of your debt for each debt payment in a series. It also says they cannot claim the program is approved by the Government of Ontario, or say they can make collection agencies stop calling. Those lines are debt-settlement rules. The page does not print them as a cap on a not-for-profit credit counsellor.</p>
    <p><a href="${AB}">Service Alberta's consumer tips</a>, dated October 2022, describe a debt repayment agency as a business that charges a fee to act for you in negotiating or arranging what you owe. The agreement is voluntary. A creditor does not have to accept, and a creditor who accepts can cancel if you do not keep the terms, and can then resume collection. For a repayment agreement with a schedule of payments, the tips say the one-time administration fee cannot be more than the average monthly payment set out in the agreement, and the agency can also charge 15% of the gross amount of the payments received from you for distribution to your creditors. A one-time settlement that you accept can carry a single fee of no more than 10% of the debt owed, and only after that settlement is negotiated. The agency must give you a signed copy of the contract before it provides services, or it cannot charge fees. The tips do not say that every not-for-profit counsellor in Alberta is a debt repayment agency. They do say Alberta requires debt repayment agencies and their agents to be licensed. The labelled fee arithmetic further down applies those two caps to assumed payments. It is not a quote from an agency.</p>
    <p>Other provinces are not given a fee cap on this page. A figure a provincial regulator has not printed is not estimated here. If you are outside Alberta and Ontario, ask the agency for the fee list the FCAC describes, and ask the provincial consumer office whether a cap exists. The OSB's "not regulated" line is the federal description. It does not repeal Alberta's debt-repayment cap or Ontario's debt-settlement cap.</p>

    <h2 id="debts">Which debts can go into a debt management plan?</h2>
    <p>Usually unsecured consumer debts, and usually not the mortgage or the car. The FCAC says plans usually cover credit cards, personal lines of credit and unsecured personal loans, and usually do not cover secured debts such as mortgages and car loans, because the creditor may take the asset if you do not pay. You keep paying anything left out of the plan. <a href="${EQQA}">Equifax Canada</a> adds a list the FCAC page does not: debt management plans usually do not cover debts owed to the Canada Revenue Agency or the Quebec revenue agency, or student loans, and the counsellor should explain which debts are in and which are out. A federal student loan has its own repayment tools, including the Repayment Assistance Plan, in the <a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment guide</a>. Do not assume a counsellor's plan replaces that program.</p>
    <p>Cards inside the plan are closed. The OSB comparison says you can keep only credit cards that are not included, and that any card in the plan must be closed and cancelled. It also says you are often able to use credit during a plan, that counsellors usually recommend you do not take on new debt, and that the counsellor may ask you to sign a statement that you will not get or use credit. A consolidation loan is a different product: the <a href="${OSBHELP}">OSB help page</a> describes combining debts and transferring them to a single creditor, in most cases your bank, and says it can be easier if the new rate and terms are better than the debts it replaces. Whether a balance transfer or that kind of loan costs less, on labelled numbers, is the <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">balance transfer versus consolidation loan</a> comparison. This page does not reprint those rates.</p>

    <h2 id="credit">How does a debt management plan show on a credit report?</h2>
    <p>The pages read on December 10, 2026 do not agree on one national clock, so this section quotes each publisher separately. The <a href="${OSB}">OSB comparison</a> says that for 2 years after you complete the plan, your credit report will indicate that you have made payment arrangements with a credit counsellor. The same page says a score can be rebuilt by paying creditors on time, using less than 30% of available credit, and keeping those habits. It does not print a point drop.</p>
    <p><a href="${EQ}">Equifax Canada's</a> page on how long information stays says that if you engage in a debt management program with a credit counselling agency, it will automatically purge from the file 2 years from the date the program is paid in full or 6 years from the start date, whichever occurs first. <a href="${TU}">TransUnion Canada's</a> FAQ uses a different start for the longer clock. Debts reported as included in an orderly payment of debt or a credit counselling program are removed 2 years from the date the program was satisfied, or 6 years after the date you defaulted on the account, whichever comes first. Equifax's 6-year count runs from the program's start. TransUnion's 6-year count, on that FAQ, runs from the default. Neither sentence is a reason to ignore the other.</p>
    <p><a href="${EQQA}">Equifax Canada's</a> counselling questions say that choosing a debt management plan, a consumer proposal or a bankruptcy will affect credit scores for some length of time, ranging from 2 years after you complete the plan to 6 or 7 years for a first bankruptcy, depending on the province. That answer does not repeat Equifax's "2 years from paid in full or 6 years from the start, whichever is first" purge rule. Both Equifax pages were open on the same day. The FCAC, on a different point, says that simply talking to a counsellor will not affect your credit score. Talking and enrolling are not the same step on these pages.</p>
    <p>A consumer proposal is reported by the OSB to Equifax and TransUnion, and the comparison page gives bureau-specific removal times for a proposal. Those times are not the debt-management clocks above. The legal comparison of a proposal with bankruptcy, including what the OSB says about the lowest score and about keeping assets, is the <a href="/blog/consumer-proposal-vs-bankruptcy-canada/">consumer proposal versus bankruptcy</a> guide. How scores are built in ordinary use, apart from a plan, is the <a href="/blog/credit-score-canada-guide/">credit score guide</a>.</p>

    <h2 id="compare">How does a debt management plan differ from a proposal or a consolidation loan?</h2>
    <p>A plan pays the debts that creditors accept, usually in full, through a counsellor. A consumer proposal is a legal offer, through a trustee, that can pay only a percentage and, once performed, releases the debts in it. A consolidation loan replaces several debts with one loan at whatever rate and term the lender actually offers. The table uses the OSB comparison and the OSB help page for those three descriptions. It does not add a rate the pages do not print.</p>
    <div class="table-wrapper">
        <table>
            <caption>Debt management plan, consumer proposal and consolidation loan, from OSB and FCAC pages read on December 10, 2026</caption>
            <thead>
                <tr><th></th><th>Debt management plan</th><th>Consumer proposal</th><th>Consolidation loan</th></tr>
            </thead>
            <tbody>
                <tr><td>What it is</td><td>A voluntary agreement, often with interest relief</td><td>A legal process to deal with debts</td><td>Debts combined with one creditor, usually a bank, if the new terms are better</td></tr>
                <tr><td>Who arranges it</td><td>A provincially regulated credit counsellor. A trustee can refer you.</td><td>Only a licensed insolvency trustee</td><td>The lender. The OSB says to shop the rate.</td></tr>
                <tr><td>How much you repay</td><td>The entire debt, sometimes without interest</td><td>Typically a percentage, based on what creditors accept</td><td>The new loan, on that loan's terms. No national rate is printed on the OSB page.</td></tr>
                <tr><td>Collection</td><td>Creditors who agreed stop collection, including lawsuits and garnishment, on the OSB page. The FCAC says the counsellor has no legal power to force a stop.</td><td>Creditors are legally required to stop collection, including lawsuits and garnishment</td><td>Not described as a legal stay. It is a new loan.</td></tr>
                <tr><td>If you miss payments</td><td>The plan may be cancelled</td><td>The OSB states deemed annulment rules. They are in the proposal guide, not repeated here.</td><td>The loan contract governs. It is not on the OSB comparison page.</td></tr>
                <tr><td>How long</td><td>1 to 5 years</td><td>Up to a maximum of 5 years</td><td>Not stated as one national term on the pages read</td></tr>
                <tr><td>Fees</td><td>The OSB says they are not regulated and vary. Alberta and Ontario print separate caps, described above.</td><td>Regulated by the Bankruptcy and Insolvency Act. Fees come out of what you pay the trustee.</td><td>Whatever the lender charges. Not quoted here.</td></tr>
                <tr><td>Release</td><td>A contractual release of the debts in the plan, once the terms are satisfied</td><td>A legal release of the debts in the proposal, once the terms are satisfied</td><td>The old debts are paid off only if the new loan actually pays them.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The length row is the OSB's range, not a promise that your creditors will accept a five-year schedule. The fee row is why a national "debt management plans cost this much" sentence is not on this page. Whether paying the high-interest balance yourself beats investing the same dollar is a different question, answered in <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>. A mortgage refinance used to pay other debts has its own limit, in the <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinance-to-consolidate</a> guide.</p>

    <h2 id="example">What do minimum payments cost next to a labelled plan payment?</h2>
    <p>The household below is a labelled illustration. The balances, the two interest rates, the 3% minimum and the $250 payment were chosen so the arithmetic is exact. They are not medians, not a card issuer's posted rate, and not terms a creditor must accept. The <a href="${FCAC}">FCAC</a> says interest may be reduced or eliminated in some cases. The zero-interest line below is that case, assumed for the illustration, not a term already granted.</p>
    <p class="did-you-know" data-info-gain>Labelled illustration, not a creditor offer: $6,000 at an assumed 19.99% and $4,000 at an assumed 22.99%, with an assumed minimum of 3% of the starting balance each month, still owe $8,616.37 after 12 months and have cost $1,981.87 in interest. A labelled debt management plan that freezes interest at 0% and takes $250 a month clears the same $10,000 in 40 months with $0 of interest, before any agency fee. On Service Alberta's fee description, if $10,000 is the gross amount received for distribution and the average monthly payment in the agreement is $250, the administration fee cannot exceed $250 and 15% of the $10,000 is $1,500, so the fee ceiling on that illustration is $1,750.</p>
    <div class="example-box">
        <div class="example-title">Illustration: two cards, minimum payments, rates assumed</div>
        <p>Each month, interest is one-twelfth of the assumed annual rate, rounded to the cent, times the balance at the start of the month. The assumed minimum is the greater of 3% of that starting balance, also rounded to the cent, and $10. The payment is the minimum, unless the balance plus that month's interest is smaller, in which case the payment clears it. The 3% is not a legal minimum. The 19.99% and 22.99% rates are not copied from a card agreement.</p>
        <p>On the $6,000 balance at 19.99%, the first month's interest is $99.95 and the minimum is $180, so the balance becomes $5,919.95. After 12 months the balance is $5,106.85 and the interest charged over those months is $1,115.19. Paying only that minimum, the balance reaches zero in month 265, and the interest charged over the whole run is $7,232.34.</p>
        <p>On the $4,000 balance at 22.99%, the first month's interest is $76.63 and the minimum is $120, so the balance becomes $3,956.63. After 12 months the balance is $3,509.52 and the interest charged is $866.68. The balance reaches zero in month 282, and the interest charged over the whole run is $6,682.09.</p>
        <p>Together, the first month's minimums are $300. After 12 months the two balances add to $8,616.37 and the interest charged adds to $1,981.87. If each card is left on its own minimum until it is gone, the interest charged on the two cards adds to $13,914.43, and the second card is still running in month 282. Real cards often charge interest daily and set the minimum from a statement balance that already includes interest. This illustration does neither. A statement will not match these cents.</p>
    </div>
    <div class="example-box">
        <div class="example-title">Illustration: the same $10,000 on a labelled plan, then an Alberta fee ceiling</div>
        <p>Assume both creditors accept a freeze at 0% interest and a single payment of $250 a month, and that the whole $10,000 is in the plan. At $250 a month, $10,000 takes 40 months, which is inside the OSB's 1-to-5-year range and is not guaranteed by it. Interest charged on the plan, under the freeze assumption, is $0. After 12 payments of $250, $3,000 has been paid and $7,000 remains. Nothing in this paragraph is a fee. The agency's fee would be extra, and the OSB says that fee is not set nationally.</p>
        <p>Apply only the <a href="${AB}">Service Alberta</a> description, and only to these assumed amounts. The administration fee cannot be more than the average monthly payment in the agreement. If that average is $250, the administration fee cannot exceed $250. The agency can also charge 15% of the gross amount of the payments received for distribution to creditors. If that gross amount is $10,000, 15% is $1,500, which is $37.50 on each $250 received for distribution across 40 payments. The two pieces add to $1,750. That is a ceiling on this illustration, not the fee an agency will quote. A one-time settlement uses the tips' other cap, 10% of the debt owed, and this illustration is not a settlement. Outside Alberta, this paragraph does not apply.</p>
    </div>
    <p>The comparison that matters before you sign is the one the FCAC already states: put the agency's actual fee next to the interest the creditors actually agree to drop. In this illustration the minimum-payment path charges $13,914.43 of interest, and the labelled freeze charges none, so a fee has a wide gap to fill before it costs more than the interest. A creditor who refuses the freeze, or who keeps a rate, shrinks that gap. The dollars you would have invested instead are the <a href="/blog/debt-payoff-vs-investing-canada/">payoff-versus-investing</a> question, and only after the interest rate is real rather than assumed. The cash that has to be there on the payment date is the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>.</p>

    <h2 id="alberta">What about Alberta's Orderly Payment of Debts, and Quebec's voluntary deposit?</h2>
    <p>They are provincial court programs, not a counsellor's informal plan. The <a href="${OSBHELP}">OSB help page</a> says an Alberta resident can seek a consolidation order, also called an orderly payment of debts. The court combines the debts and sets the periodic payment, and payments go to creditors through the court. <a href="${AB}">Service Alberta</a> says Money Mentors is the only organization in Alberta legislated to provide that program. Under it, Money Mentors applies for the consolidation order, payments are distributed pro rata to unsecured creditors, the order protects you from some legal actions, and the interest rate is reduced to 5%. Most secured credit, such as a mortgage or a car loan, cannot go on the program. If you default, the tips say the court can permit registered creditors to proceed on their own. A debt repayment agency's voluntary plan, described above, does not by itself produce that order or that 5% rate.</p>
    <p>For Quebec, the OSB help page says a resident can register at the courthouse for the Voluntary Deposit Service, deposit money with the court monthly, and have the court distribute it. The payment size is based on income and the number of dependants. The page does not print a dollar amount, a percentage or an interest rate for that service. This page does not fill that gap. The FCAC's note that Quebec budget counselling is often done by associations coopératives d'économie familiale is about counselling, not about the court deposit.</p>

    <h2 id="ask">What should you ask before you sign?</h2>
    <p>Get the list in writing, then compare it with a trustee's assessment. The FCAC's questions are: whether the first consultation is free, what services are provided, whether you get a written proposal, what support you get on money management, and whether you get monthly statements. Before you enrol, it says to pin down which debts are covered, what the fees are, and whether a lower rate still saves money after the fee. The OSB comparison adds a longer list for any option you are considering: how much of the debt will be repaid, which debts, how long the payments run, the monthly amount, what happens if you cannot pay or need to reduce the payment, whether creditors or a collector can keep contacting you, what happens to assets and to the credit report, and the fees. The FCAC says a trustee's initial assessment is typically free. The OSB comparison says licensed insolvency trustees may provide a free initial consultation. A counsellor who is not a trustee cannot file the proposal that assessment might recommend.</p>
    <p>Read the agreement before you sign, keep a copy, and ask for receipts. The FCAC says that if a payment method is unclear you should ask, and that you should review status reports so a creditor is not reporting a late payment the agency was supposed to make. If the agency is an Alberta debt repayment agency, the consumer tips say the contract has to be dated and signed, itemize the fees, list the creditors, and state the total owed, the payment, the schedule and the number of payments for each creditor. If you cancel that kind of agreement, the tips say the agency may not make a claim for breach of contract. Ontario's debt-settlement rules, which are not the credit-counselling rules, require a copy of the agreement and, if you ask, a written report within 15 days. Fifteen days is that Ontario deadline. It is not a national counselling rule.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is a debt management plan the same as a consumer proposal?</h3>
    <p>No. A plan is a voluntary agreement through a credit counsellor, and you are generally expected to repay the debts in it. A consumer proposal is a legal process that only a licensed insolvency trustee can administer, and it can repay a percentage rather than the full balance. The OSB comparison is the federal side-by-side. The proposal-versus-bankruptcy guide is the legal filing, not this page.</p>
    <h3>Will a first meeting with a credit counsellor change my credit score?</h3>
    <p>The FCAC says simply talking to a counsellor will not affect your credit score. Equifax Canada says choosing a debt management plan will affect scores for a period of time. The meeting and the enrolment are different steps on those pages.</p>
    <h3>Do you repay the full balance on a debt management plan?</h3>
    <p>Usually, yes. The FCAC says you will usually have to repay 100% of the debts. The OSB says you are obligated to pay back the entire debt, sometimes without interest. A proposal is the option the OSB describes as typically a percentage.</p>
    <h3>Can a creditor refuse the plan?</h3>
    <p>Yes. The FCAC says some creditors may not accept, and that you would then deal with them directly. Service Alberta says the same about a debt repayment proposal: a creditor does not have to accept, and one who accepts can withdraw if you break the terms.</p>
    <h3>Is there a national cap on credit-counselling fees?</h3>
    <p>Not on the OSB page. That page says the fees are not regulated and vary. Alberta's consumer tips cap debt repayment agency fees. Ontario's page caps debt-settlement fees, including a $50 upfront limit, and it treats debt settlement as distinct from credit counselling.</p>
    <h3>How long does a debt management plan stay on a credit report?</h3>
    <p>It depends which publisher you read. The OSB says the report indicates a counsellor arrangement for 2 years after you complete the plan. Equifax says the program purges 2 years after it is paid in full or 6 years from the start, whichever is first. TransUnion says included debts come off 2 years after the program is satisfied or 6 years after you defaulted, whichever is first.</p>
    <h3>Does a debt management plan include a mortgage or a student loan?</h3>
    <p>Usually no. The FCAC says plans usually do not cover secured debts such as mortgages and car loans. Equifax Canada says they usually do not cover student loans or debts owed to the Canada Revenue Agency or the Quebec revenue agency. Ask the counsellor to list the accounts in writing.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Getting help from a credit counsellor</a>, reviewed December 10, 2026</li>
        <li><a href="${OSB}">Office of the Superintendent of Bankruptcy: Compare debt solutions</a>, reviewed December 10, 2026</li>
        <li><a href="${OSBHELP}">Office of the Superintendent of Bankruptcy: Your debts are getting out of control</a>, reviewed December 10, 2026</li>
        <li><a href="${EQQA}">Equifax Canada: Credit counselling questions and answers</a>, reviewed December 10, 2026</li>
        <li><a href="${EQ}">Equifax Canada: How long information stays on your credit file, including a debt management program</a>, reviewed December 10, 2026</li>
        <li><a href="${TU}">TransUnion Canada: Consumer FAQ, including credit counselling and orderly payment of debts</a>, reviewed December 10, 2026</li>
        <li><a href="${AB}">Service Alberta: Bill collections and debt repayment, consumer tips (October 2022)</a>, reviewed December 10, 2026</li>
        <li><a href="${ON}">Government of Ontario: Stop collection agency calls, including debt settlement and credit counselling</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/consumer-proposal-vs-bankruptcy-canada/">Consumer proposal versus bankruptcy</a> — the legal filings a counsellor cannot administer.</li>
        <li><a href="/blog/debt-collection-rules-canada/">Debt collection rules in Canada</a> — what a collector may do while you are deciding.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — a labelled cost comparison this page does not repeat.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — when the interest rate, not a plan, is the hurdle.</li>
        <li><a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment</a> — the federal loan a plan usually leaves out.</li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work in Canada</a> — Equifax and TransUnion outside a repayment program.</li>
        <li><a href="/blog/cash-flow-system-canada/">Cash-flow system</a> — where the monthly payment has to sit.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A payment plan does not file the return.</strong></p>
        <p>Interest, a student-loan credit and a registered contribution still land on the T1. The 2026 tax guide is that file, not a debt-counselling manual.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/credit-card-grace-period-canada/">Credit card grace period: how the 21-day rule works</a> &middot; <a href="/blog/credit-card-minimum-payment-canada/">Credit card minimum payments: rules and real payoff time</a> &middot; <a href="/blog/personal-line-of-credit-canada/">Personal line of credit: interest, minimums and prime</a> &middot; <a href="/blog/car-loan-vs-lease-canada/">Car loan versus lease: the total, not the payment</a></p>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/debt-settlement-companies-canada/">Debt Settlement Companies in Canada: Fees, Risks and Alternatives</a></li>
        <li><a href="/blog/debt-snowball-vs-avalanche-canada/">Debt Snowball vs Avalanche in Canada: Which Pays Off Faster?</a></li>
        <li><a href="/blog/negotiating-with-creditors-canada/">How to Negotiate with Creditors in Canada if You Can't Pay</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const debtManagementPlanCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'debt-payoff',
  slug: 'debt-management-plan-canada',
  title: 'Debt Management Plans in Canada: How Credit Counselling Works',
  excerpt:
    'A debt management plan is a voluntary deal through a credit counsellor. Creditors can refuse it. Here is what FCAC and the OSB say it costs, what it covers, and how Equifax and TransUnion time the credit file.',
  content,
});
