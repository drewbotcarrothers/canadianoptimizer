import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/budgeting-saving/banking/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/banking/cashing-cheques.html';
const ACT21 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.21.html';
const ACT22 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.22.html';
const ATF = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2012-24/FullText.html';
const FCPF = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-9.html';
const FCPF10 = 'https://laws-lois.justice.gc.ca/eng/XML/SOR-2021-181.xml';
const OPEN = 'https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html';
const ABBS = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2003-184/FullText.html';
const S62718 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.18.html';
const S62719 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.19.html';
const COMPLAIN = 'https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html';
const COMPLAINHUB = 'https://www.canada.ca/en/financial-consumer-agency/services/complaints.html';

const disclaimer = `General education, not financial or legal advice. Hold periods, the $1,500 threshold and the first $100 are from FCAC's Cashing a cheque page, Bank Act sections 627.21 and 627.22, the Access to Funds Regulations, and section 9 of the Financial Consumer Protection Framework Regulations, all read on December 11, 2026. The three deposits are a labelled example. The dates assume Saturday and Sunday are skipped and that no holiday falls on December 15, 16, 17, 18, 21, 22, 23 or 24, 2026. The Access to Funds Regulations exclude a Saturday and a holiday from "business day" and do not name Sunday. If a Sunday in a real hold is not a holiday, the regulation's count can land earlier than this table. A provincial credit union sets its own hold. Confirm the hold on your receipt.`;

const content = `<div class="container">

    <div class="hook">
        A cheque in your account is not the same thing as money you can spend. <span class="highlight">Federal rules cap how long a bank can hold an eligible Canadian cheque, and they make the first $100 available sooner than the rest.</span> The day counts, and the cases that fall outside them, are in our <a href="${HUB}">banking and accounts hub</a>.
    </div>

    <p>For an eligible cheque, FCAC states a maximum hold of 4 business days after an in-person deposit of $1,500 or less, 5 business days if you deposit another way, and 7 or 8 business days when the cheque is over $1,500. The first $100 has to be available immediately in person, or the next business day otherwise. A longer hold is allowed only in the cases the page lists.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The ceiling depends on the amount and on how you deposited. In person with an employee is the shorter hold. An ATM, a mobile deposit or any other method is one business day longer.</li>
            <li>The Bank Act's default, if no shorter period is prescribed, is those same 4, 5, 7 and 8 business days. The regulations set the threshold at $1,500. This page did not find a regulation that replaces the day counts.</li>
            <li>The first $100 is a separate rule from the rest of the hold. FCAC describes it per cheque. The Bank Act and the Access to Funds Regulations describe the first $100 of all funds deposited by cheque. One cheque on one day is $100 either way.</li>
            <li>A cheque in Canadian dollars, drawn on a Canadian branch, encoded, readable, endorsed once and deposited within 6 months is the eligible case. A new account, under 90 days, and a suspected fraud are named reasons to hold longer.</li>
            <li>The old Access to Basic Banking Services Regulations are repealed. The right to open the account the cheque goes into is now described on FCAC's opening page, with refusal grounds in Bank Act section 627.18.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#covered">Which cheques are covered</a></li>
            <li><a href="#hundred">The first $100</a></li>
            <li><a href="#days">The maximum hold</a></li>
            <li><a href="#timeline">Three example deposits</a></li>
            <li><a href="#longer">When the bank can hold longer</a></li>
            <li><a href="#foreign">Cheques drawn outside Canada</a></li>
            <li><a href="#policy">What the bank must tell you</a></li>
            <li><a href="#open">Opening the account</a></li>
            <li><a href="#complain">How to complain</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="covered">Which cheque deposits do the federal hold limits cover?</h2>
    <p>A paper cheque in Canadian dollars, drawn on a branch in Canada, that a clearing system can read. <a href="${FCAC}">FCAC's Cashing a cheque page</a> says you have these rights at a federally regulated financial institution, and that other federally regulated institutions that offer deposit accounts must offer the same rights. The page uses "bank" for that whole group. A provincial or territorial institution is outside the page. FCAC says to ask that institution for its own hold policy. A provincial credit union is the usual case.</p>
    <p>To get the first $100 and the maximum hold, FCAC says the cheque must be in Canadian dollars, drawn on an account at a financial institution's branch in Canada, paper-based (including a cheque deposited with a mobile device), encoded with magnetic ink on the number line at the bottom, readable by a processing machine and not damaged, endorsed only once, and deposited within 6 months of its date. Miss one of those and the bank may hold the cheque longer and may refuse the first $100. The page adds two more reasons that are about the account rather than the paper: the account has been open for less than 90 days, or the bank has reasonable grounds to suspect the cheque is for illegal or fraudulent reasons.</p>
    <p>The <a href="${ATF}">Access to Funds Regulations</a> say the same eligibility in legislative language, and they are current to November 29, 2026, last amended on June 29, 2022. Section 2 limits sections 3 and 4 to paper-based cheques or other instruments deposited in Canada, encoded with magnetic ink for character recognition, not damaged or mutilated so that cheque clearing systems cannot read them, drawn on an institution's branch in Canada, and issued in Canadian dollars. The definition of "institution" in those regulations had the bank paragraphs repealed by SOR/2021-181, section 117. What remains in that definition, on the page read today, is a retail association under the Cooperative Credit Associations Act and a company under the Trust and Loan Companies Act. Banks are in the Bank Act sections below, not in that leftover definition. The dollar limits match. The statute that names the bank is different.</p>
    <p>Those regulations also apply the hold to a deposit account of an eligible enterprise, not only to a personal account. An eligible enterprise, in the definitions, is a business with authorized credit of less than $1 million, fewer than 500 employees and annual revenues of less than $50 million. <a href="${ACT21}">Bank Act section 627.21</a> uses the same split: a retail deposit account or a deposit account held by an eligible enterprise. A large business above those three tests is not described on these pages as having the capped hold.</p>

    <h2 id="hundred">When do you get the first $100?</h2>
    <p>Immediately, if you hand the cheque to an employee at a branch or other point of service. The next business day, if you deposit it any other way. <a href="${ACT22}">Bank Act section 627.22</a> says the institution shall make the prescribed amount of funds available or, if there is no prescribed amount, the first $100 of all funds deposited by a cheque or other instrument into a retail deposit account. The in-person case is immediate. The other case is the business day following the day of the deposit. This page did not find a section of the framework regulations that sets a different prescribed amount for section 627.22. Section 9 of those regulations sets $1,500 for the hold threshold in section 627.21, which is a different subsection. The $100 default is what section 627.22 prints when no prescribed amount replaces it.</p>
    <p><a href="${FCAC}">FCAC</a> describes the same timing and then adds a per-cheque reading. If the cheque is more than $100, you have access to $100. If the cheque is $100 or less, you have access to the total amount. The page says the bank must give immediate access to the first $100 for each cheque you deposit in person, and access by the next business day if you deposit another way. <a href="${ATF}">Access to Funds Regulations section 4</a> is narrower in one direction: the first $100 of all funds deposited by cheque or other instrument on any one day, to a retail deposit account, immediately if deposited in person with an employee, and on the business day following the day of the deposit otherwise. "On any one day" can be read as a daily cap of $100, not $100 on every cheque. FCAC's "for each cheque" can be read as $100 times the number of cheques. This page does not pick a winner. A single cheque on a single day is $100 under both sentences. Two cheques on the same day are the case to ask the bank about, and to complain about if the amount you receive does not match the sentence you were given in writing.</p>
    <p>The regulations define a business day as not including a Saturday or a holiday. They do not name Sunday. The Bank Act sections use "business day" and this page does not reprint a second definition from the Act. The worked dates below skip both Saturday and Sunday and say so. They are an illustration of a weekday count, not a ruling that Sunday is excluded.</p>

    <h2 id="days">What is the longest a bank can hold the rest of the cheque?</h2>
    <p>Four to eight business days after the day of the deposit, for an eligible cheque, depending on the amount and the method. <a href="${FCPF}">Section 9 of the Financial Consumer Protection Framework Regulations</a> says that for Bank Act section 627.21 the prescribed amount is $1,500. The regulations are current to November 29, 2026 and were last amended on March 12, 2026. <a href="${ACT21}">Section 627.21</a> then says: if the cheque is not greater than that prescribed amount, funds must be available no later than 4 business days after the day of the deposit when you deposit in person with an employee at a branch or point of service, and no later than 5 business days when you deposit any other way, unless a prescribed period replaces those counts. If the cheque is greater than $1,500, the counts are 7 business days in person and 8 business days any other way, again unless a prescribed period replaces them. The section says "within the prescribed period or, if there is no prescribed period," those day counts. This page did not find a prescribed period that replaces them. The day counts in the Act are the ones in force on the text read today.</p>
    <p><a href="${FCAC}">FCAC's page</a> states the same grid in consumer language. For cheques of $1,500 or less, 4 business days after the deposit for the remaining funds if you deposited in person with an employee, and 5 business days if you deposited another way, such as at an ATM. For cheques over $1,500, 7 business days in person and 8 business days another way. "Remaining funds" matters. The first $100 is already dealt with by the earlier rule. The 4, 5, 7 or 8 days are the deadline for the rest, measured after the day of the deposit, not after the day you received the first $100.</p>
    <p><a href="${ATF}">Access to Funds Regulations section 3</a> prints the same $1,500 split and the same 4, 5, 7 and 8 business days, for the institutions that regulation still covers. A mobile photo deposit is not "in person with an employee." FCAC includes a mobile deposit in the paper-based category, and it uses "another way, such as at an ATM" for the longer hold. Treat a phone deposit as the 5-day or 8-day column unless the bank's own policy, which cannot be longer than the maximum for an eligible cheque, is shorter. A bank may release money sooner than the maximum. The maximum is a ceiling, not a promise that every cheque takes the full hold. If the bank lets you spend before the cheque clears, FCAC says the bank is extending credit. If the cheque later fails, you can owe the amount back, and you can be charged an NSF fee if the account cannot cover the reversal. The monthly-fee account you deposited into is a separate choice, covered in the <a href="/blog/low-cost-bank-account-canada/">low-cost and no-cost account guide</a>.</p>

    <h2 id="timeline">When would three example cheques have to be available?</h2>
    <p>The three rows are an illustration, not a receipt. Each cheque is deposited on Monday, December 14, 2026. The count skips Saturday and Sunday. It assumes no holiday on December 15, 16, 17, 18, 21, 22, 23 or 24. Christmas Day, December 25, 2026, is outside these windows, so this example does not apply a holiday rule to it. One cheque per day, so the per-cheque reading and the per-day reading of the first $100 give the same $100.</p>
    <div class="example-box" data-info-gain>
        <p><strong>Labelled example, not your hold:</strong> a $400 cheque handed to an employee on Monday, December 14 has $100 immediately that day and the other $300 by Friday, December 18, which is 4 business days later on this weekday count. The same $400 at an ATM that Monday has $100 on Tuesday, December 15 and the other $300 by Monday, December 21, which is 5 business days later. A $2,000 cheque handed to an employee that Monday is over $1,500, so the $100 is still immediate and the other $1,900 is due by Wednesday, December 23, which is 7 business days later.</p>
        <table>
            <caption>Illustration only. Weekday count that skips Saturday and Sunday. No holiday assumed on the dates in the last column. Amounts are examples.</caption>
            <thead>
                <tr><th>Example deposit</th><th>Amount</th><th>Method</th><th>First $100</th><th>Rest of the cheque</th></tr>
            </thead>
            <tbody>
                <tr><td>One</td><td>$400</td><td>In person with an employee, Monday, December 14, 2026</td><td>Immediately, December 14</td><td>$300 by Friday, December 18 (4 business days after the deposit)</td></tr>
                <tr><td>Two</td><td>$400</td><td>ATM, Monday, December 14, 2026</td><td>Tuesday, December 15</td><td>$300 by Monday, December 21 (5 business days after the deposit)</td></tr>
                <tr><td>Three</td><td>$2,000</td><td>In person with an employee, Monday, December 14, 2026</td><td>Immediately, December 14</td><td>$1,900 by Wednesday, December 23 (7 business days after the deposit)</td></tr>
            </tbody>
        </table>
    </div>
    <p>The $300 in the first two rows is $400 minus $100. The $1,900 in the third row is $2,000 minus $100. Those subtractions are this page's arithmetic on the example amounts. They are not a second published fee. A deposit of the same $2,000 at an ATM would use the 8-business-day column. That row is not in the table. Counting Tuesday, December 15 as day 1 and skipping the weekend, day 8 is Thursday, December 24. The same holiday assumption applies. If your deposit day is a Friday, or a holiday sits in the window, rebuild the count from the deposit day. Do not reuse December 18 or December 23 as if they were attached to every Monday.</p>

    <h2 id="longer">When can the hold be longer than those maximums?</h2>
    <p>When the cheque or the account is outside the eligible case, and, for some business accounts, when the institution believes credit risk has jumped. <a href="${FCAC}">FCAC</a> says the bank may hold longer, and may deny the first $100, if the cheque misses the eligibility list, if the account has been open for less than 90 days, or if the bank has reasonable grounds to suspect illegal or fraudulent reasons. <a href="${ATF}">Access to Funds Regulations section 6</a> says sections 3 and 4 do not apply to a deposit the institution has reasonable grounds to believe is for illegal or fraudulent purposes in relation to the depositor's account, an account open for less than 90 days, a cheque or other instrument endorsed more than once, or a cheque deposited at least six months after the date on the cheque. An institution that relies on that section to refuse the maximum or the first $100 must give the depositor a written notice of the refusal and a statement that the depositor may contact FCAC, including FCAC's contact information. In person, that notice is immediate. Any other deposit method, the notice is on request.</p>
    <p>Section 5 of those regulations is only about an eligible enterprise, and it only switches off the maximum hold in section 3, not the first $100 in section 4. The institution needs reasonable grounds to believe there is a material increased credit risk. The factors named are an escalating overdraft that deposits are not reducing, a negative change in a credit score or other behaviour score, an unexplained change in the cheques deposited, a high number of cheques returned unpaid that may affect the available balance, or notice of bankruptcy or of creditor action against the enterprise. A personal account does not get this credit-risk exception on the text of section 5. Do not let a teller cite "credit risk" for a household account as if section 5 were the personal rule. The personal exceptions are the ones in section 6 and on FCAC's list.</p>
    <p>A hold that is longer than the maximum, with no written reason, is the moment to ask for the notice. The account you use every day may still be the wrong account for a large cheque if it was opened recently. Ninety days from opening is a bright line on both the regulation and the FCAC page. An account opened so you can deposit one cheque is the fact pattern the 90-day exception describes. Where the month's bills should clear, once the hold is not the issue, is the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>.</p>

    <h2 id="foreign">How long can a bank hold a cheque drawn outside Canada?</h2>
    <p>The 4-to-8-day grid does not apply. The cheque has to be drawn on a branch in Canada to be eligible. <a href="${FCAC}">FCAC</a> says a cheque drawn on a financial institution outside Canada may take longer to clear, and that banks often hold foreign cheques for 30 days. "Often" and "30 days" are FCAC's description of practice, not a second statutory maximum this page found in section 627.21. If the cheque does not clear, FCAC says the bank withdraws the money from your account. The bank may return the cheque and ask the other institution for a secured replacement, such as a bank draft or cashier's cheque, and then wait for that replacement. None of that is the 4-day in-person rule. A US-dollar cheque, even if the business that wrote it has a Canadian office, fails the "Canadian dollars" and often the "drawn on a branch in Canada" tests. Ask before you deposit it into the account that also pays the rent.</p>

    <h2 id="policy">What does the bank have to tell you about holds?</h2>
    <p>The maximums, and what it does when the maximums do not apply, in writing, when you open the account. <a href="${FCAC}">FCAC</a> says the bank must give you a written cheque-hold policy at account opening, in the account agreement or a separate document. The policy has to say how long funds may be held for a cheque drawn on a financial institution in Canada, and how long funds may be held for a cheque that is not subject to the legislated maximums. <a href="${ATF}">Access to Funds Regulations section 7</a> says the same thing for a person opening a retail deposit account into which they may deposit cheques: disclose the section 3 maximums, and disclose the policy for situations section 3 does not cover. Section 8 says that information also has to be in a written notice available at branches where personal deposit accounts are offered, at points of service, and on websites where the institution offers products in Canada.</p>
    <p>A change to that policy has a waiting period. FCAC says the bank must post a notice in each branch for at least 60 days before a change takes effect, explaining the change, and, if you receive account statements, send a written notice at least 30 days before the change, to you or to the person you chose to receive it. Access to Funds Regulations section 9 matches those two periods: at least 60 days of posted notice before the effective date, and at least 30 days of written notice to the customer. If the change shortens the hold, the institution may give the notices after the change instead. A notice sent by mail is considered provided on the fifth business day after the postmark date. A shorter hold can start without that advance warning. A longer hold cannot, on this text, surprise you on the day it starts.</p>

    <h2 id="open">What ID gets the account opened in the first place?</h2>
    <p>Original documents, in one of the two combinations FCAC prints. The Access to Basic Banking Services Regulations are not the living code. <a href="${ABBS}">Justice Laws</a> marks SOR/2003-184 repealed by SOR/2021-181, section 122, dated June 29, 2022, in a consolidation current to November 29, 2026. <a href="${OPEN}">FCAC's opening page</a> says identification must be original, not a copy. Option 1 is two documents from reliable sources: one with your name and address, one with your name and date of birth. Both have to be from the list on that page: government identification from Canada or a province, a recent notice of assessment from Canada or a province or a municipality, a recent benefits statement from Canada or a province, a recent Canadian public utility bill, a recent bank account or credit card statement, or a foreign passport. Option 2 is one document with your name and date of birth, plus confirmation by a customer in good standing with the bank or by a person of good standing in the community where you open the account. You can be a non-citizen, or live outside Canada, and still open an account with proper identification. The page says you may have to visit a branch, and to ask the institution.</p>
    <p>The bank can refuse, and it has to say so in writing. <a href="${S62718}">Bank Act section 627.18</a> lists reasonable grounds the account will be used for illegal or fraudulent purposes, a history of illegal or fraudulent activity toward financial-services providers with the latest instance less than seven years before the request, a knowing material misrepresentation, reasonable grounds that refusal is needed to protect customers or employees from physical harm, harassment or other abuse, a branch that only offers accounts linked to another financial institution, and any prescribed circumstances. Bankruptcy alone, without evidence of fraud or other illegal activity in relation to the bankruptcy, is not those grounds. <a href="${S62719}">Section 627.19</a> requires a written statement that the account will not be opened, plus the complaint information in paragraphs 627.65(a) to (c). FCAC's opening page says that package includes the complaint process, the Ombudsman for Banking Services and Investments, and FCAC's mailing address, website and phone number. The account package you ask for, once you are in, may be the federal low-cost account rather than a full-fee package. That fee and the waiver groups are the <a href="/blog/low-cost-bank-account-canada/">low-cost account guide</a>. Who insures the dollar after it clears is the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>.</p>

    <h2 id="complain">How do you complain about a hold?</h2>
    <p>Start with the bank, in writing, and use the clock FCAC prints. <a href="${FCAC}">FCAC's cheque page</a> says that if the bank refuses the maximum hold periods, or will not let you withdraw the first $100, it must give you a written notice. If you do not receive one, ask. The bank must also give its complaint-handling procedure, the contact information for the Ombudsman for Banking Services and Investments, and FCAC's mailing address, website and telephone number. Discuss the hold with the bank first. If that does not resolve it, file a complaint with the bank.</p>
    <p><a href="${COMPLAIN}">FCAC's complaint page</a> says FCAC does not resolve the individual complaint. It can explain the process. The bank must provide a detailed written response within 56 calendar days from when you first made the complaint. That written response also applies if the bank closes the complaint and you are not satisfied. You may go to the Ombudsman for Banking Services and Investments on the earlier of two dates: more than 56 calendar days since you first filed with the bank, or the day the bank provided a detailed written response and closed the file. If the complaint is outside the ombudsman's terms of reference, it must tell you in writing within 30 calendar days. It must make a final written recommendation within 120 calendar days after it has the information it needs. A provincial credit union uses the provincial regulator, which FCAC's page points to separately. The ombudsman route above is the federally regulated bank route. <a href="${COMPLAINHUB}">FCAC's complaints hub</a> is the index of those steps, including how FCAC oversees the bank's complaint process without deciding your cheque.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Does the 4-day hold include the day you deposited?</h3>
    <p>No. The statute and FCAC both say business days after the day of the deposit. Monday's in-person deposit of $1,500 or less is not available in full on Monday, except for the first $100. On the weekday count in the example, four business days after Monday, December 14 is Friday, December 18.</p>

    <h3>Is a mobile deposit the same as a branch deposit?</h3>
    <p>No. FCAC counts a mobile deposit as paper-based, so it can still be eligible, and counts "another way, such as at an ATM" as the longer hold. That is 5 business days up to $1,500 and 8 business days above $1,500, for the remaining funds, not the 4-day and 7-day in-person columns.</p>

    <h3>Do you get $100 on every cheque you deposit the same day?</h3>
    <p>FCAC says the first $100 for each cheque deposited in person. Access to Funds Regulations section 4 says the first $100 of all funds deposited by cheque on any one day. Bank Act section 627.22 says the first $100 of all funds deposited by cheque if no other amount is prescribed. One cheque is $100 on all three texts. Two cheques the same day are the unresolved reading. Ask for the written policy.</p>

    <h3>Can the bank hold a cheque because my account is new?</h3>
    <p>Yes, if the account has been open for less than 90 days. Both FCAC and Access to Funds Regulations section 6 say the maximum hold and the first $100 do not have to be given in that case. The institution that uses section 6 has to give a written notice, immediately for an in-person deposit and on request for any other method, including how to contact FCAC.</p>

    <h3>What is the $1,750 figure in the same regulations?</h3>
    <p>It is not a hold period. <a href="${FCPF10}">Section 10 of the Financial Consumer Protection Framework Regulations</a> sets $1,750 as the prescribed amount for paragraph 627.25(1)(c) of the Bank Act, under the heading "Cashing." FCAC's cheque page says different rules may apply to a Government of Canada cheque. This page does not walk through paragraph 627.25(1)(c). Do not use $1,750 as the hold threshold. The hold threshold is $1,500.</p>

    <h3>Does EQ Bank's lack of cheque deposit change the federal hold?</h3>
    <p>No. The hold rules apply when a covered institution takes the cheque. An account that does not accept cheque deposits never starts the clock. Whether a given online account takes cheques is that institution's product term, not a shorter federal maximum. The <a href="/blog/eq-bank-review/">EQ Bank review</a> is where that product limit is discussed. The <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing comparison</a> is the everyday-account choice beside it.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">FCAC: Cashing a cheque</a>, reviewed December 11, 2026</li>
        <li><a href="${ACT21}">Justice Laws: Bank Act, section 627.21</a>, reviewed December 11, 2026</li>
        <li><a href="${ACT22}">Justice Laws: Bank Act, section 627.22</a>, reviewed December 11, 2026</li>
        <li><a href="${ATF}">Justice Laws: Access to Funds Regulations, SOR/2012-24</a>, current to 2026-11-29, reviewed December 11, 2026</li>
        <li><a href="${FCPF}">Justice Laws: Financial Consumer Protection Framework Regulations, SOR/2021-181, section 9</a>, current to 2026-11-29, reviewed December 11, 2026</li>
        <li><a href="${FCPF10}">Justice Laws XML: Financial Consumer Protection Framework Regulations, SOR/2021-181, section 10</a>, reviewed December 11, 2026</li>
        <li><a href="${OPEN}">FCAC: Opening a bank account</a>, reviewed December 11, 2026</li>
        <li><a href="${ABBS}">Justice Laws: Access to Basic Banking Services Regulations, SOR/2003-184</a>, repealed, consolidation current to 2026-11-29, reviewed December 11, 2026</li>
        <li><a href="${S62718}">Justice Laws: Bank Act, section 627.18</a>, reviewed December 11, 2026</li>
        <li><a href="${S62719}">Justice Laws: Bank Act, section 627.19</a>, reviewed December 11, 2026</li>
        <li><a href="${COMPLAIN}">FCAC: How to file a complaint with your bank</a>, reviewed December 11, 2026</li>
        <li><a href="${COMPLAINHUB}">FCAC: Filing a complaint about financial products and services</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/low-cost-bank-account-canada/">Low-cost and no-cost accounts</a> — the federal fee cap on the account that receives the deposit.</li>
        <li><a href="/blog/best-no-fee-chequing-account-canada/">No-fee chequing accounts</a> — which everyday accounts even accept a cheque.</li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a> — insurance applies to an eligible deposit, not to a hold.</li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a> — an account that states limits on cheques and cash deposits.</li>
        <li><a href="/blog/cash-flow-system-canada/">Cash-flow system</a> — where the month's bills clear once the hold ends.</li>
        <li><a href="/blog/fixed-cost-audit-canada/">Fixed-cost audit</a> — NSF fees if a cheque you already spent comes back.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A hold is a timing rule. The tax on the income behind the cheque is a different file.</strong></p>
        <p>Pay, a benefit or a refund that arrives by cheque is still income or a credit on the return. The 2026 tax guide is that file.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/low-cost-bank-account-canada/">Who qualifies for a low-cost bank account</a> · <a href="/blog/best-no-fee-chequing-account-canada/">Best no-fee chequing accounts in Canada</a> · <a href="/blog/cdic-coverage-explained-canada/">How CDIC coverage works</a> · <a href="/blog/money-automation-stack-canada/">The money automation stack</a></p>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/switching-banks-canada/">How to Switch Banks in Canada and Close Your Old Account</a></li>
        <li><a href="/blog/pre-authorized-debits-canada/">Pre-Authorized Debits in Canada: How to Set Up and Cancel Them</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const chequeHoldPeriodsCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'banking',
  slug: 'cheque-hold-periods-canada',
  title: 'Cheque Holds in Canada: How Long Your Bank Can Hold Your Money',
  excerpt:
    'An eligible Canadian cheque can be held 4 to 8 business days, depending on the amount and how you deposit it. The first $100 is available sooner. Here is the federal grid.',
  content,
});
