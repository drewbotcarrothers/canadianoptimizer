import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/credit-cards/balance-transfer-low-interest/';
const BA = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.34.html';
const BADEF = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.01.html';
const CBP = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2009-257/page-1.html';
const FCPF = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/page-4.html';
const REPEAL = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2001-101/page-1.html';
const PAY = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/pay-off-credit-card.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-cards/right-to-information.html';
const QC = 'https://www.legisquebec.gouv.qc.ca/en/document/cs/P-40.1';

const disclaimer = `General education, not credit, debt or legal advice. The 21-day rule, the paid-in-full test for purchases, the business-day rule and the list of who is an institution are from the Bank Act sections named below, read on December 11, 2026. The parallel rule for trust and loan companies, retail associations and insurance companies is from the Credit Business Practices regulations named below, read the same day. Statement and information-box contents are from the Financial Consumer Protection Framework Regulations and from the Financial Consumer Agency of Canada pages named below, also read that day. The Cost of Borrowing (Banks) Regulations are repealed; the repeal line is from the Justice Laws page read that day. Quebec's 21-day grace period and the cash-advance exception are from the Consumer Protection Act sections named below, read that day. The February and March 2026 dates, the $800 purchase, the $300 partial payment, the 20% annual rate and the $16.66 and $516.66 results are a labelled illustration, not a card's rate or a statement. The illustration divides that example rate by 365 and does not compound. A real agreement can use a different day count, a different rate for cash advances, and a different order for posting interest. Read the agreement and the statement. Canadian Optimizer has no affiliate relationship with any card issuer.`;

const content = `<div class="container">

    <div class="hook">
        The interest-free stretch on a Canadian credit card is not 21 days from the tap. <span class="highlight">It is a due-date rule, and it covers purchases only when the whole balance on that statement is paid.</span> How that rule sits next to a carried balance is part of our <a href="${HUB}">balance transfer and low-interest cards hub</a>.
    </div>

    <p>A bank or an authorized foreign bank cannot set the minimum-payment due date sooner than 21 days after the billing cycle ends, and cannot charge interest on that cycle's purchases if the outstanding balance is paid in full by the due date. That is <a href="${BA}">section 627.34 of the Bank Act</a>. Paying only part of the balance removes the protection. The section does not extend it to cash advances.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 21 days run from the last day of the billing cycle, not from the purchase. The due date can be later. It cannot be earlier.</li>
            <li>The no-interest rule for a bank is limited to purchases of goods or services in that cycle, and only if the outstanding balance is paid in full on or before the due date.</li>
            <li>The Financial Consumer Agency of Canada says that if you do not pay the balance by the due date, you pay interest from the date you made the purchase.</li>
            <li>Quebec's Consumer Protection Act also requires at least 21 days after the period ends, and it says that grace period does not apply to an advance of money.</li>
            <li>The old Cost of Borrowing (Banks) Regulations are repealed. The rule that replaced them for banks is the Bank Act section above.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#rule">The 21-day rule</a></li>
            <li><a href="#who">Who it covers</a></li>
            <li><a href="#full">Paying the statement in full</a></li>
            <li><a href="#example">A labelled day-by-day illustration</a></li>
            <li><a href="#advances">Cash advances and balance transfers</a></li>
            <li><a href="#statement">What the statement must show</a></li>
            <li><a href="#quebec">Quebec's version</a></li>
            <li><a href="#due">Weekends, timing and a repealed regulation</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="rule">How long is the grace period on a credit card in Canada?</h2>
    <p>For a bank or an authorized foreign bank, the minimum payment on a billing cycle cannot be due less than 21 days after the last day of that cycle. If the outstanding balance is paid in full by the due date, the bank cannot charge interest on purchases of goods or services made during that cycle.</p>
    <p><a href="${BA}">Section 627.34</a> is the operative text. Subsection (1) says the institution sends a statement for each billing cycle on a credit card issued in Canada to a natural person, other than for business purposes, and sends it without delay after the last day of the cycle. Subsection (2) says the institution shall not require the minimum payment for that cycle less than 21 days after the last day of the cycle. Subsection (4) says the institution shall not impose interest on purchases of goods or services made during that cycle if the person pays the outstanding balance in full on or before the due date.</p>
    <p>Two clocks are easy to mix up. The 21 days in subsection (2) measure the gap between the cycle end and the earliest lawful due date. They do not measure how long a purchase has already been sitting on the account. A purchase on the first day of a long cycle has been outstanding for the whole cycle plus those 21 days before cash has to leave your account, and the interest ban still holds if the balance is paid in full. A purchase on the last day of the cycle gets the same ban, on the same test, even though it has been outstanding for a much shorter time.</p>
    <p>The consolidated Act page says the Act is current to November 29, 2026. This article uses the section text on that consolidation. It does not treat a later amendment date printed in the page header as a change to this section.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a labelled illustration of one $800 purchase on February 10, 2026, a statement on February 27, and a due date of March 20, which is 21 days later. Paying that statement in full leaves no interest on the purchase under the Bank Act rule. Paying $300 instead, at a labelled example rate of 20% with a daily rate of 20% divided by 365 for 38 days and no compounding, costs $16.66 and leaves $516.66.</p>

    <h2 id="who">Which card issuers have to follow the 21-day rule?</h2>
    <p>Banks and authorized foreign banks follow section 627.34. Trust companies, retail associations and insurance companies follow a matching rule in a different regulation. A provincially regulated credit union, or a store card from a merchant that is not one of those institutions, is not given a number by either of those federal texts.</p>
    <p><a href="${BADEF}">Section 627.01</a> defines "institution" for this Part of the Bank Act as a bank or an authorized foreign bank. The credit card in section 627.34 is one issued in Canada to a natural person other than for business purposes. A card issued to a corporation for business spending is outside that sentence. So is a card that was not issued in Canada.</p>
    <p>The <a href="${CBP}">Credit Business Practices regulations</a> (SOR/2009-257) still contain a "Minimum Grace Period for New Purchases." Section 3 says a statement goes out after the last day of the billing cycle, that the minimum payment cannot be required earlier than 21 days after that day, and that the institution may not charge interest on purchases of goods or services during that cycle if the borrower pays the outstanding balance in full on or before the due date. The definition of "institution" does not name a bank. Paragraphs (a) and (b) of that definition are marked repealed by SOR/2021-181, and the making clause still prints the original title, which included banks and authorized foreign banks. What remains is a retail association under the Cooperative Credit Associations Act, a company or foreign company under the Insurance Companies Act, and a company under the Trust and Loan Companies Act. The regulation also applies to affiliates they control and to their agents and representatives.</p>
    <p>Read the name on the agreement before you assume either text applies. Section 627.01 defines institution as a bank or an authorized foreign bank. A credit union incorporated only under a provincial statute is not named in that definition and is not in the remaining list in SOR/2009-257. The pages read today do not print a grace-period number for that provincial credit union. The agreement does. The same is true of a retail store card issued by a merchant that is not one of the institutions above. Quebec's statute, below, can still apply to a merchant who deals with a Quebec consumer even when the federal banking rule does not.</p>

    <h2 id="full">When does paying the statement in full stop the interest?</h2>
    <p>On a bank card, interest on that cycle's purchases is barred only when the outstanding balance is paid in full on or before the due date. The minimum payment is not that test. A payment that leaves any of the outstanding balance unpaid fails subsection (4).</p>
    <p>The <a href="${PAY}">FCAC page on paying off a credit card</a> states the consequence in ordinary language: if you do not pay your balance by the due date, you pay interest from the date you made the purchase. The page also says issuers process payments on business days, Monday to Friday, and that a payment due on a weekend or a holiday can be made the next business day and still count as on time. That matches subsection (3) of the Bank Act section: if the due date is not a business day, a payment on the next business day is on time. Section 627.01 says a business day does not include a Saturday or a holiday.</p>
    <p>The protection is cycle by cycle. Paying this statement in full bars interest on purchases made during this cycle. A purchase that posts after the cycle ends belongs to the next statement. Its own protection depends on paying that later statement's outstanding balance in full by that later due date. Clearing this month's statement does not, by itself, pre-pay the interest test for spending that has not been billed yet.</p>
    <p>Some agreements require the balance to be paid in full every month. Those are charge cards, not revolving cards. The <a href="${FCPF}">Financial Consumer Protection Framework Regulations</a> treat them separately. Section 64 says that if the person must pay the outstanding balance in full on receiving a statement, the initial disclosure has to mention that requirement, state the grace period by which the balance must be paid, and state the annual interest rate charged on any outstanding balance not paid when due. Section 66 says the minimum-payment payoff estimate is not required on a statement when the balance must be paid in full. The 21-day floor in the Bank Act is about when a minimum payment may be demanded. A charge agreement can still set a due date, and the regulation requires the grace period for that pay-in-full balance to be disclosed.</p>
    <p>How the interest is calculated, once the protection is lost, is not a single national formula. Section 60 of the same regulations says the information box in the agreement must include a brief description of the manner in which interest is calculated and the date on which that calculation is made. Two issuers can both obey section 627.34 and still use different daily methods after you miss the full payment. The illustration further down uses one labelled method so the arithmetic can be checked. It is not that description from any agreement, because no cardholder agreement was used for the rate.</p>

    <h2 id="example">What does a partial payment cost on one purchase?</h2>
    <p>On this labelled illustration, an $800 purchase that is still on the statement when you pay only $300 by the due date costs $16.66 of interest and leaves $516.66 owing. Paying the statement in full by the same due date leaves no interest on that purchase under the Bank Act rule.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration, not a statement: one purchase, one cycle, example rate of 20%</caption>
            <thead><tr><th>Date</th><th>What the illustration does</th></tr></thead>
            <tbody>
                <tr><td>February 10, 2026</td><td>Example purchase of $800. The day is a Tuesday. It falls inside the cycle that ends on February 27.</td></tr>
                <tr><td>February 27, 2026</td><td>Example statement date. The cycle ends on a Friday. The earliest due date section 627.34 allows is 21 days after this day.</td></tr>
                <tr><td>March 20, 2026</td><td>Example due date, a Friday, 21 days after February 27. The purchase has then been outstanding for 38 days, not counting March 20 itself.</td></tr>
                <tr><td>Paid in full on March 20</td><td>Section 627.34(4) bars interest on the purchase. The illustration charges nothing.</td></tr>
                <tr><td>Pay $300 on March 20</td><td>The full-payment test fails. Interest is $800 times 20% divided by 365, times 38 days, rounded to the cent at the end: $16.66. Then $300 is applied. Left owing: $516.66.</td></tr>
            </tbody>
        </table>
    </div>
    <p>The day count is a date subtraction: March 20 minus February 10 is 38 days. The year 2026 is not a leap year, so the illustration divides by 365. Interest is not compounded inside those 38 days, and each day is not rounded on its own. Rounding each day to the nearest cent and then adding would not equal $16.66, so that is not the method. The $300 is applied after the $16.66 is added, which is why the remainder is $516.66 rather than $500. An agreement that accrues interest on the unpaid portion only, or that uses an average daily balance, will print a different figure. The point of the table is the split: the same purchase is interest-free if the statement is paid in full, and it is not if $500 of it is left behind.</p>
    <p>A purchase made on March 5, after the February 27 statement, is not in this table. It is not part of the outstanding balance that March 20 has to clear. It will show on the next statement. Whether interest is barred on it depends on paying that next statement in full by its own due date, which cannot be earlier than 21 days after that next cycle ends.</p>
    <p>The 20% figure is an example annual rate chosen so the arithmetic is visible. It is not the purchase rate, the cash-advance rate, or the penalty rate on any card reviewed for this page. No issuer page was used for it. The <a href="/blog/credit-card-minimum-payment-canada/">minimum-payment guide</a> uses the same example rate on a different question: how long a $5,000 balance lasts if you pay only a percentage each month.</p>

    <h2 id="advances">Why do cash advances and balance transfers usually start interest immediately?</h2>
    <p>Because the federal ban on interest is written for purchases, and Quebec's statute says the grace period does not apply to an advance of money. A balance transfer is not given its own sentence in either text read today. The agreement's information box has to say whether a grace period applies and in what circumstances.</p>
    <p>Section 627.34(4) names "purchases of goods or services." It does not name a cash advance, a convenience cheque, or a balance transfer. The section therefore does not forbid interest on those transactions the way it forbids interest on purchases that are paid off with the statement. It also does not, by itself, set the rate or the start date. That is why two cards can both be lawful and still treat a cash withdrawal differently from a grocery purchase.</p>
    <p>Quebec is more direct. <a href="${QC}">Section 127.1 of the Consumer Protection Act</a> says the merchant must give at least 21 days after the end of the period to pay outstanding amounts without credit charges, and then says that paragraph does not apply to an advance of money. The merchant may claim credit charges from the date of the advance until the date of payment. If the same illustration's $800 were an advance of money on February 10, and the contract followed that sentence, credit charges could run for those same 38 days even if the statement were paid in full on March 20. At the example 20% rate and the same uncompounded method, that is again $16.66. The dollar is the illustration. The permission to charge from the advance date is the statute.</p>
    <p>The Act uses "advance of money." The sections read today do not use the words "balance transfer." Whether a transfer is an advance of money is not defined on those lines. Section 125 requires the open-credit contract to state the grace period for paying outstanding amounts without credit charges, except as regards money advances. That clause is the place the contract is supposed to say what is covered. Do not treat a promotional transfer rate as a grace period. A rate that starts the day the balance moves is interest from day one, even when the rate is low. How a transfer's own clock works, including interest from the day the balance is moved, is the subject of the <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">balance transfer versus consolidation loan</a> comparison, which uses a different set of figures.</p>
    <p>The FCAC payoff page says cash advances often have a higher interest rate than purchases, so different rates can apply to the same balance depending on how the card was used. It does not print a national cash-advance rate. This page does not invent one. The information box has to show the rate that actually applies.</p>

    <h2 id="statement">What must the statement and the agreement disclose?</h2>
    <p>The statement has to show the amount you must pay by a stated due date in order to have the grace period, and the agreement's information box has to state the length of that period in days and when it applies, or state that none applies.</p>
    <p>Section 66 of the <a href="${FCPF}">Financial Consumer Protection Framework Regulations</a> lists what a credit-card statement must contain for a federally regulated institution. Among those items is the amount the person must pay, on or before a specified due date, in order to have the benefit of a grace period. The statement also has to include the minimum payment and its due date, because section 66 pulls in those lines from the line-of-credit statement rules, and an itemized list of transactions with the amounts and the dates they were posted. The <a href="${RIGHTS}">FCAC page on your right to information</a> says the same things in plainer language: the statement includes the minimum payment and its due date, and the amount you must pay by a due date to get the interest-free grace period. The issuer must send the statement at least once a month, after the last day of the billing cycle.</p>
    <p>There are gaps where a statement is not required. FCAC says you may not get a monthly statement if there have been no advances or payments and either there is no unpaid balance or the agreement has been suspended or cancelled for default and payment of the unpaid balance has been demanded. It also says you might get a statement only every three months if there have been no advances or payments, the unpaid balance is less than $10 and no fee or interest is being charged or accumulated. Section 66 uses that same threshold: an outstanding balance of less than $10 with no interest or fee being charged or accrued, and no advances or payments during the three-month period.</p>
    <p>The information box is earlier in the relationship. Section 59 and section 60 say that, on the application and again in the agreement, the box must give the length of the interest-free grace period in days, if any, and the circumstances in which it applies, or an indication that no interest-free grace period applies. The box also has to describe the minimum payment and the method for determining it, the annual interest rate, and how interest is calculated. FCAC says banks must put that information in a single prominently displayed box, at the beginning of the application or of a document that comes with it, and again with the agreement. A change to the agreement generally needs at least 30 days' notice in writing before it takes effect. An extension of the grace period is one of the changes FCAC says do not need that advance notice. It is disclosed on the next statement. A shorter grace period would not be that exception.</p>
    <p>If the box says the grace period applies only when the new balance is paid in full, that is the issuer restating the condition already in section 627.34(4). If the box says no grace period applies to cash advances, that is the disclosure section 59 and section 60 require, and it matches what Quebec requires a contract to say about money advances. Keep the agreement. The statement's "pay this amount by this date for the grace period" line is the figure that matters this month. It can differ from the minimum payment printed beside it. Paying the smaller number keeps the account from going late. It does not keep the purchases interest-free.</p>

    <h2 id="quebec">What does Quebec require on top of the federal rule?</h2>
    <p>Quebec requires a grace period of at least 21 days after the end of the period, and it says that grace period does not apply to an advance of money. Credit charges on an advance may run from the date of the advance until it is paid.</p>
    <p><a href="${QC}">Section 127.1</a> is the grace-period section. Section 119.1 requires a credit-card application to state the grace period for paying outstanding amounts without credit charges, except as regards money advances. Section 125 requires the same disclosure in the open-credit contract, along with the minimum payment or the method for calculating it. Section 126 requires the statement, sent without delay at the end of each period, to state the grace period on the same terms, the due date, and the minimum payment. Section 127 says that until the consumer receives the statement, the merchant shall not exact credit charges on the unpaid balance except on advances of money. A statement can go to a technological address the consumer has expressly authorized.</p>
    <p>Those Quebec sections and the Bank Act section are not the same paragraph. The Bank Act bars interest on purchases if the outstanding balance is paid in full. Section 127.1 tells the merchant to give at least 21 days to pay outstanding amounts without credit charges, and then carves out advances of money. A Quebec consumer dealing with a bank can be under both, because the bank is still a bank and the merchant rules can still apply to the contract. Where the two texts use different words, the contract and both statutes have to be read. This page does not collapse them into one sentence.</p>
    <p>Quebec also sets a floor on the minimum payment itself. That floor, and the payoff time if you pay only that floor, is the <a href="/blog/credit-card-minimum-payment-canada/">minimum-payment page</a>, not this one. The grace period and the minimum payment answer different questions. You can meet the minimum on time and still lose the grace period, because the grace period's test on a bank card is the outstanding balance, not the minimum.</p>

    <h2 id="due">What if the due date falls on a weekend, and where did the old regulation go?</h2>
    <p>If the due date is not a business day, a payment on the next business day counts as on time. The Cost of Borrowing (Banks) Regulations, which used to hold the federal cost-of-borrowing disclosure rules, are repealed. They are not the current 21-day rule.</p>
    <p>Section 627.34(3) is the business-day rule for banks. SOR/2009-257 has the same idea for the institutions it still covers: if the due date falls on a Saturday or a holiday, a payment on the next business day is on time. FCAC states the practical version: you can pay on the following business day and it counts as paying on time. The processing lag is a separate problem. FCAC says the payment method you choose, online, by telephone, at an ATM, in person at a branch, by pre-authorized debit, or by mail with a cheque, can change how quickly the issuer processes the payment and which date counts as paid. A cheque mailed on the due date is not the same as a payment the issuer has already received. Ask the issuer how long each method takes. The statute does not print those processing times.</p>
    <p>The <a href="${REPEAL}">Cost of Borrowing (Banks) Regulations</a> page on Justice Laws states that the regulations were repealed on June 29, 2022, by SOR/2021-181. The replacement framework is the Bank Act part cited above and the Financial Consumer Protection Framework Regulations. Anyone still quoting the old cost-of-borrowing regulation as the live grace-period rule is quoting a repealed text. The 21-day number survived. The home of the number moved.</p>
    <p>What to do with the statement in front of you is short. Find the cycle end, the due date, and the amount that must be paid for the grace period. Count the days between the cycle end and the due date. If that gap is under 21 days on a bank card, the statement is not what section 627.34(2) describes. Pay the grace-period amount, not merely the minimum, if the goal is no interest on that cycle's purchases. If you cannot pay it in full, the interest from the purchase date is the cost FCAC describes, and the way out of a shrinking minimum is the <a href="/blog/credit-card-minimum-payment-canada/">minimum-payment payoff</a>, a <a href="/blog/best-balance-transfer-credit-cards-canada/">balance-transfer offer</a> only if the clock is one you can finish, or a <a href="/blog/debt-payoff-vs-investing-canada/">payoff-versus-investing</a> decision if the rate is the hurdle. A late or missed minimum is a different problem again: FCAC says you risk a higher rate, damage to your credit score, the loss of a promotional rate, and cancellation. How a carried balance shows up when you apply for new credit is the <a href="/blog/credit-card-utilization-applications-credit-score-canada/">utilization and applications guide</a>.</p>

    <h2 id="faq">FAQ</h2>

    <h3>Does the 21 days start on the purchase date?</h3>
    <p>No. On a bank card the 21 days run from the last day of the billing cycle to the earliest day the minimum payment can be due. A purchase earlier in the cycle has already been outstanding during the cycle. The interest ban, if you pay in full, still covers that purchase. It is not a fresh 21 days measured from the tap.</p>

    <h3>If the minimum is paid on time, does the grace period survive?</h3>
    <p>Not on a bank card. Section 627.34(4) requires the outstanding balance to be paid in full. The minimum is the amount that keeps the payment from being late. FCAC's description of interest from the purchase date applies when the balance is not paid by the due date. The statement is required to show both numbers: the minimum and its due date, and the amount that must be paid by a due date to have the grace period. They are not the same line.</p>

    <h3>What if a full payment posts the day after the due date?</h3>
    <p>The test is whether the outstanding balance is paid on or before the due date, with the business-day shift if the due date itself is not a business day. FCAC says the payment method changes how quickly the issuer processes it and which date counts as paid. A payment that the issuer treats as late fails the full-payment test even if you started it on the due date. Confirm the cut-off with the issuer before you rely on a same-day transfer.</p>

    <h3>Do store cards and provincial credit unions get the same 21 days?</h3>
    <p>Not from the two federal texts that set the 21 days. Those texts cover banks, authorized foreign banks, and the trust companies, retail associations and insurance companies still listed in SOR/2009-257. A store card or a provincially incorporated credit union is outside those lists. Quebec's section 127.1 can still impose at least 21 days on a merchant dealing with a Quebec consumer, and it excludes advances of money. Anywhere else, the number is whatever the agreement states, and the pages read today do not print a substitute.</p>

    <h3>Can the issuer give more than 21 days?</h3>
    <p>Yes. Both the Bank Act and Quebec's section 127.1 set a minimum gap, not a maximum. The due date can be later than 21 days after the cycle ends. It cannot be earlier. FCAC lists an extension of the grace period among the changes that do not need 30 days of advance notice. A reduction would not fall into that list. The information box has to state the length in days and the circumstances, so the longer period, if you have one, should be printed there rather than assumed.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${BA}">Bank Act, section 627.34 (credit card statement, 21-day minimum, paid-in-full rule for purchases)</a>, consolidated text current to November 29, 2026, reviewed December 11, 2026</li>
        <li><a href="${BADEF}">Bank Act, section 627.01 (definition of institution, business day)</a>, reviewed December 11, 2026</li>
        <li><a href="${CBP}">Credit Business Practices (Trust and Loan Companies, Retail Associations, Canadian Insurance Companies and Foreign Insurance Companies) Regulations, SOR/2009-257, section 3</a>, reviewed December 11, 2026</li>
        <li><a href="${FCPF}">Financial Consumer Protection Framework Regulations, SOR/2021-181, credit cards (information box and statement, including sections 59, 60, 64 and 66)</a>, reviewed December 11, 2026</li>
        <li><a href="${REPEAL}">Cost of Borrowing (Banks) Regulations, SOR/2001-101 (repealed)</a>, reviewed December 11, 2026</li>
        <li><a href="${PAY}">Financial Consumer Agency of Canada: Paying off your credit card</a>, page modified October 15, 2025, reviewed December 11, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: Getting a credit card, know your rights</a>, page modified October 15, 2025, reviewed December 11, 2026</li>
        <li><a href="${QC}">Quebec Consumer Protection Act, chapter P-40.1, including sections 119.1, 125, 126, 127 and 127.1</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/credit-card-minimum-payment-canada/">Credit card minimum payments in Canada</a> — the payoff time if the grace period is already gone.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — a different dataset, for a balance you are already carrying.</li>
        <li><a href="/blog/best-balance-transfer-credit-cards-canada/">Balance transfer cards</a> — promo clocks and fees the issuers printed.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — when the interest rate is the hurdle.</li>
        <li><a href="/blog/debt-management-plan-canada/">Debt management plans</a> — when a counselling plan replaces the card payment.</li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work in Canada</a> — what a carried balance can do to the file.</li>
        <li><a href="/blog/cash-flow-system-canada/">A cash-flow system</a> — getting the full statement payment out on the due date.</li>
    </ul>

    <h2>More credit card guides</h2>
    <ul data-batch-links="2027-01-01">
        <li><a href="/blog/credit-card-cash-advances-canada/">Credit Card Cash Advances in Canada: Fees, Interest and Alternatives</a></li>
        <li><a href="/blog/missed-credit-card-payment-canada/">Missed Credit Card Payment in Canada: What Happens and What to Do</a></li>
        <li><a href="/blog/buy-now-pay-later-canada/">Buy Now, Pay Later in Canada: Costs, Rules and Credit Risks</a></li>
    </ul>

    ${batchFooter(D, 'Credit Cards', disclaimer)}

</div>`;

export const creditCardGracePeriodCanadaPost = batchPost({
  date: D,
  category: 'Credit Cards',
  categorySlug: 'credit-cards',
  subcategory: 'balance-transfer-low-interest',
  slug: 'credit-card-grace-period-canada',
  title: 'Credit Card Grace Period in Canada: How the 21-Day Rule Works',
  excerpt:
    'Banks must give at least 21 days after the billing cycle ends. Purchases stay interest-free only if the whole balance is paid by the due date. Cash advances are outside that rule.',
  content,
});
