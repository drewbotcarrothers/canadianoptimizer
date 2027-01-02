import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/budgeting-saving/banking/';
const OPEN = 'https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts/low-cost-no-cost.html';
const COMMIT = 'https://www.canada.ca/en/financial-consumer-agency/services/industry/laws-regulations/low-cost-no-cost-accounts.html';
const NEWS = 'https://www.canada.ca/en/financial-consumer-agency/news/2025/11/canadians-can-now-access-free-and-low-cost-bank-accounts-featuring-more-monthly-transactions.html';
const FINA = 'https://www.canada.ca/en/financial-consumer-agency/corporate/transparency/briefing-packages-parliamentary-committee-appearances/standing-committee-finance-april-13-2026.html';
const IDPAGE = 'https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html';
const ABBS = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2003-184/FullText.html';
const S62718 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.18.html';
const S62719 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-627.19.html';
const FCPF = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2021-181/section-10.1.html';
const COMPLAIN = 'https://www.canada.ca/en/financial-consumer-agency/services/complaints/file-complaint-financial-institution.html';
const TD = 'https://www.td.com/ca/en/personal-banking/products/bank-accounts/chequing-accounts/minimum-chequing-account';
const RBC = 'https://www.rbcroyalbank.com/bank-accounts/chequing-accounts/index.html';
const RBCPDF = 'https://www.rbcroyalbank.com/onlinebanking/servicech/pdf/PDA_Account_Disclosure_Booklet.pdf';

const disclaimer = `General education, not financial, tax or legal advice. The $4 cap, the feature list and the eligibility groups are from the Financial Consumer Agency of Canada's commitment page, effective December 1, 2025, and its consumer page, read on December 11, 2026. The list of 14 signatories is from FCAC's December 1, 2025 news release. The April 13, 2026 committee package still names those 14. TD and RBC fees are from those institutions' own pages and, for RBC, the personal deposit accounts disclosure booklet dated August 3, 2026, read on December 11, 2026. Every other signatory's account name and fee are marked "see bank's page" because this page did not reprint a fee it had not opened. The $48, $203.40 and $155.40 figures are a labelled example of paying RBC's printed monthly fees for 12 months with no rebate. They are not your statement. A low-cost account and a no-fee online account are different products. Confirm the current account name, fee and waiver with the institution before you open or switch.`;

const content = `<div class="container">

    <div class="hook">
        A package that costs nothing at an online bank is not the same product as the federal low-cost account. <span class="highlight">The commitment FCAC publishes caps a basic chequing account at $4 a month, and it waives that fee for named groups.</span> Who gets the waiver, and which institutions signed, is in our <a href="${HUB}">banking and accounts hub</a>.
    </div>

    <p>A low-cost chequing account under the commitment effective December 1, 2025 costs no more than $4 a month, with no minimum balance. The same features are free for youth aged 18 and under, students, seniors who receive the Guaranteed Income Supplement, RDSP beneficiaries and newcomers in their first year in Canada. Each signatory also offers the free account to at least one optional group.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${COMMIT}">Commitment on Low-Cost and No-Cost Accounts</a> took effect December 1, 2025. It replaced a 2014 commitment. It is a public commitment FCAC supervises, not a line in the Income Tax Act.</li>
            <li>Every customer can be offered the low-cost account at no more than $4 a month. An account that happens to cost $4 or less is not automatically a commitment account. The institution has to include the minimum features.</li>
            <li>No-cost means those same features at $0 a month for the mandatory groups, plus at least one optional group the signatory chooses: Indigenous peoples, a listed social-assistance program, or the Disability Tax Credit.</li>
            <li>FCAC's December 1, 2025 news release names 14 signatories, including the six largest banks. An April 13, 2026 briefing still says 14, so far. Other institutions can join later. This page does not invent a fifteenth name.</li>
            <li>Only TD and RBC had an account name and a monthly fee this page could read on the institution's own page today. The other 12 rows say "see bank's page."</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#cap">The $4 cap</a></li>
            <li><a href="#free">Who pays nothing</a></li>
            <li><a href="#features">What has to be included</a></li>
            <li><a href="#who">Who signed</a></li>
            <li><a href="#fees">What TD and RBC print</a></li>
            <li><a href="#year">A year of the fee gap</a></li>
            <li><a href="#extra">Fees the commitment does not erase</a></li>
            <li><a href="#open">Asking for the account</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="cap">What is a low-cost bank account in Canada?</h2>
    <p>It is a chequing account priced at no more than $4 a month, with a set of features the signatory cannot strip out, and with no minimum balance. <a href="${OPEN}">FCAC's consumer page</a> says a low-cost account is a bank account with a monthly fee of $4 or less, that the institution cannot require a minimum balance, and that low-cost accounts are available to all Canadians. The same page warns that an institution may also offer an account that costs $4 or less but does not qualify as a low-cost account. The price alone is not the test. The feature list is.</p>
    <p>The <a href="${COMMIT}">commitment text</a> uses $4.00, not a rounded slogan. It says all Canadians are eligible for a low-cost chequing account at the cost of no more than $4.00 per month. The effective date printed on that page is December 1, 2025, and the page marks that text as the current version after a previous version. Signatories were to bring it into force no later than December 1, 2025. <a href="${NEWS}">FCAC's news release that day</a> says the previous commitment was introduced in 2014, and that the modernized one offers up to 50% more debit transactions a month than that earlier version. This page uses the commitment's own count, 12 plus a further 6, rather than the "50%" line, when it describes what you can actually do with the account.</p>
    <p>This is a different question from an illustration of an online account that advertises $0. The <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing comparison</a> reads Simplii, EQ Bank and Wealthsimple on monthly fees, ATM access and who holds the deposit. Those firms are not on FCAC's signatory list below. That illustration of a $0 online account can be the better everyday account for someone who never needs a branch. It is not evidence that the person has been given the commitment account, and it does not answer who qualifies for a waiver at a bank that did sign.</p>

    <h2 id="free">Who qualifies for a no-cost account?</h2>
    <p>Five groups are mandatory, and three more are optional. The <a href="${COMMIT}">commitment</a> says signatories agree to make a no-cost account available to every mandatory group, and to at least one of the three optional groups. "No-cost" means the $4.00 monthly fee is waived. The features stay. The waiver can depend on documents when you open the account and on re-validation later. The page does not print how often that re-check happens.</p>
    <p>The mandatory groups on that page are seniors receiving the Guaranteed Income Supplement (GIS), Registered Disability Savings Plan (RDSP) beneficiaries, youth (Canadians aged 18 and under), students, and newcomers to Canada for the first year in Canada. Footnote i limits the offer to people who meet any minimum age the institution already uses for retail customers. The commitment does not, in the text read today, define "student" as full-time or part-time. If a bank's own page adds an age or an enrolment rule, that rule is the bank's, and it still has to be read against the mandatory list.</p>
    <p>Footnote ii defines newcomers for this commitment as permanent residents, including people who have received approval-in-principle from Immigration, Refugees and Citizenship Canada to stay in Canada, refugees (protected persons), and temporary residents, including student, worker, or temporary resident permit holders. The free period is the first year in Canada, not a longer landing window a bank might advertise on a different package.</p>
    <p>The optional groups are Indigenous peoples, Canadians receiving social assistance from select provincial or territorial programs, and recipients of the Disability Tax Credit. A signatory picks at least one. It does not have to pick all three. Footnote v says Disability Tax Credit recipients include Disability Tax Credit Certificate holders. Footnote iii says Indigenous peoples, for this commitment, includes a person with a valid Secure Certificate of Indian Status or Certificate of Indian Status, a letter from an Indigenous community organization confirming Indigenous status, proof of membership or registration in a Métis provincial or national representative organization, or proof of membership from an Inuit land claim organization.</p>
    <p>Footnote iv lists the social-assistance programs FCAC identified. Recipients are eligible for a no-cost account when the signatory has chosen that optional group. The footnote does not assign a program to a named bank. The programs are Alberta Supports, British Columbia Income Assistance, Manitoba Employment and Income Assistance, New Brunswick Transitional Assistance Program, Newfoundland and Labrador Income Support, the Northwest Territories Income Assistance Program, Nova Scotia Income Assistance, Nunavut Income Assistance, Ontario Works, Prince Edward Island Social Assistance, Quebec Social Assistance, Saskatchewan Income Support, and Yukon Social Assistance. The same footnote asks signatories to try to broaden that list. A program that is not on it is not published here as eligible.</p>
    <p><a href="${OPEN}">FCAC's consumer page</a> shortens the same split. It says you are eligible for no monthly fee if you are 18 or younger, a student, a senior who receives the GIS, an RDSP beneficiary, or a newcomer in the first year in Canada. It says you may also qualify if you are Indigenous, a Disability Tax Credit recipient, or a recipient of social assistance from select provincial or territorial programs. "May" matches the commitment: the extra groups depend on what that institution chose. Ask which optional group it covers. Do not assume Ontario Works is waived at every signatory because Ontario Works is on FCAC's program list.</p>

    <h2 id="features">What transactions and features have to be included?</h2>
    <p>At least 18 debit transactions a month, built as 12 plus 6 more, plus a list of services that must not carry an extra charge. The <a href="${COMMIT}">commitment</a> starts with a minimum of 12 debit transactions a month. The signatory identifies which types count. The types named are debit card purchases, bill payments, pre-authorized debits, cheques drawn on the account, cash withdrawals, electronic fund transfers such as an Interac e-Transfer, and in-branch transactions. On top of those 12, the signatory adds either 6 more transactions of types already in that list, or 6 transactions of types not already in it. The examples given for the second route are select point-of-sale transactions such as transit, debit purchases made online, and account transfers. Either route has to reach a minimum of 18 debit transactions a month.</p>
    <p>The same section, still for both the low-cost and the no-cost account, requires free digital monthly statements, cheque writing privileges, no minimum balance, no account-switching fee inside the same signatory, and no extra charge for deposits, the debit card, or pre-authorized payment forms. It also requires no extra charge for a monthly printed statement, and for cheque image return or online cheque image viewing. Joint accounts are to be allowed when the situation is warranted, and the example given is a married or common-law couple. Footnote vi limits several of those items to services the institution already offers other retail customers. If the institution does not offer cheques to anyone, the footnote is the limit on "cheque writing privileges," and the page does not invent a chequebook the bank does not sell. Other services can be offered for a reasonable fee. The commitment does not define "reasonable" as a dollar amount.</p>
    <p><a href="${OPEN}">FCAC's consumer page</a> tells you to contact the institution to confirm which debit transactions it counts toward the 18. That sentence matters because two signatories can both offer "18" and still count a different mix. An e-Transfer might be inside the 12 at one bank and inside the extra 6 at another. A transit tap might be unlimited at one bank and absent at another. The commitment requires the signatory to say which types are covered. It does not require every signatory to cover every type.</p>
    <p>Signatories also have to say, in clear language, what the account includes and what extra charges remain. They have to display low-cost and no-cost information in branches and online, train staff, and point people to FCAC's Account Comparison Tool. The commitment says an interest-bearing savings option, if the institution has one at no cost, should be pointed out and can be linked to the chequing account. That is not a promise of a particular interest rate. Rates on savings accounts are a different page. Where to park the balance you are not spending this month is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a>.</p>

    <h2 id="who">Which institutions offer the commitment account?</h2>
    <p>Fourteen, on the list FCAC published when the commitment took effect, and the same fourteen in a later briefing. <a href="${NEWS}">The December 1, 2025 news release</a> says 14 federally regulated financial institutions, including Canada's 6 largest banks, had signed and implemented the modernized commitment. The names, in the order FCAC printed them, are Alterna Bank, Bank of China (Canada), BMO, CIBC, Hana Bank Canada, ICICI Bank, Industrial Commercial Bank of China, Innovation Federal Credit Union, Laurentian Bank, National Bank, Royal Bank of Canada, Scotiabank, Tangerine Bank and TD Bank. <a href="${FINA}">FCAC's April 13, 2026 package</a> for the House of Commons finance committee still says the commitment has been signed, so far, by 14 institutions, and it prints the same 14 names under "Signatories to date." This page does not add or drop a name that those two FCAC pages do not print.</p>
    <p>Innovation Federal Credit Union is on that list as a federally regulated credit union, not as one of the banks. A provincial credit union that is not on the list is not a signatory on these pages. FCAC's news release says it expects signatories to meet the requirements and that it will monitor compliance. It also says it encourages other institutions to join. A bank that is not on the list may still sell a cheap account. That account is not, on these pages, a commitment account.</p>

    <h2 id="fees">What account name and fee does each signatory print?</h2>
    <p>Two institutions printed both a name and a dollar figure on pages opened today. The other 12 did not, on a page this article opened, so those cells say "see bank's page." That is a refusal to guess, not a finding that the account is missing. The commitment requires each signatory to offer one. The product name is the institution's choice.</p>
    <div class="table-wrap">
        <table>
            <caption>Signatories named by FCAC on December 1, 2025, still listed on April 13, 2026. Account names and fees are from the institution's own page only when this article opened that page. Otherwise the cell says see bank's page.</caption>
            <thead>
                <tr><th>Institution</th><th>Account name read today</th><th>Monthly fee read today</th><th>No-cost groups named on that page</th></tr>
            </thead>
            <tbody>
                <tr><td>Alterna Bank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Bank of China (Canada)</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>BMO</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>CIBC</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Hana Bank Canada</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>ICICI Bank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Industrial Commercial Bank of China</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Innovation Federal Credit Union</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Laurentian Bank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>National Bank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Royal Bank of Canada</td><td>RBC Day to Day Banking, described as part of the commitment</td><td>$4</td><td>See the RBC paragraphs under this table. The marketing page names a seniors rebate to $0 and Indigenous peoples at $0. The disclosure booklet adds an RDSP waiver on this account.</td></tr>
                <tr><td>Scotiabank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>Tangerine Bank</td><td>See bank's page</td><td>See bank's page</td><td>See bank's page</td></tr>
                <tr><td>TD Bank</td><td>TD Minimum Chequing Account</td><td>$3.95</td><td>GIS recipients, RDSP beneficiaries, Indigenous peoples from Canada, and newcomers for the first year in Canada, each at no monthly fee on this page</td></tr>
            </tbody>
        </table>
    </div>
    <p><a href="${TD}">TD's Minimum Chequing Account page</a> prints a monthly fee of $3.95. It includes the first 12 transactions in a month, of which up to 2 can be completed in a TD branch or through EasyLine telephone banking, plus unlimited public transit transactions. An additional transaction is $1.25. Sending an Interac e-Transfer is listed at no fee. A non-TD ATM in Canada is $2.00. The same page lists no monthly fee for GIS recipients, RDSP beneficiaries, Indigenous peoples from Canada, and newcomers to Canada for the first year. It does not, on the page read today, name students, youth aged 18 and under, the Disability Tax Credit, or a social-assistance program. The commitment still lists students and youth as mandatory. The TD product that carries those two groups was not on this page. Ask TD which account it uses for them before you assume the Minimum Chequing Account is the one.</p>
    <p><a href="${RBC}">RBC's chequing page</a> prints RBC Day to Day Banking at $4 a month and says it is offered as part of the low-cost and no-cost commitment. The included activity on that page is 12 debits of any kind, plus unlimited e-Transfers, self-serve transfers, public transit and Virtual Visa Debit transactions. The page also prints $0 after a seniors rebate and $0 for Indigenous peoples. <a href="${RBCPDF}">RBC's personal deposit accounts disclosure booklet</a>, dated August 3, 2026, prints the Day to Day monthly fee as $4.00 and an excess debit fee of $1.25. The seniors rebate on that account is $4.00, so the monthly fee after the rebate is $0.00. The booklet says the seniors rebate is for a person who is 65 or older, that you do not apply for it, and that it applies automatically. Footnote 29 ties that Day to Day seniors rebate to the commitment. The commitment's mandatory senior group is GIS recipients, not every person aged 65. RBC's own booklet uses age 65 for this rebate. Those are two different tests. Read both before you tell a 65-year-old who does not receive GIS that the commitment, rather than RBC's rebate rule, is what zeroed the fee.</p>
    <p>The same booklet says RDSP beneficiaries may have the Day to Day monthly fee waived to $0.00 after proof of beneficiary status in a branch, with the account-owner name matching the beneficiary, and that the waiver is not retroactive. Indigenous peoples may have the monthly fee fully waived on one Day to Day account after proof in a branch. One waiver per eligible account owner. Newcomers, in that booklet, are described on RBC Advantage Banking, not on Day to Day: the Advantage monthly fee may be waived for the first year in Canada, and RBC's own sentence defines a newcomer for that waiver as someone who arrived within the last 5 years. That 5-year line is RBC's wording. The commitment's free period for newcomers is the first year. RBC's chequing page, read the same day, prints a different clock. Footnote 9 waives the Advantage monthly fee for 24 months after opening when the newcomer arrived within the previous 5 years, and footnote 1 prints that 24-month opening waiver on Advantage more generally. The booklet still prints a first-year waiver and a first-twelve-months waiver. Those RBC sentences do not match each other. Students are also on Advantage, not on Day to Day: the booklet says a person 24 or under has the Advantage monthly fee waived regardless of student status, and a person 25 or older who is still a full-time student has to tell RBC if the graduation date changes. The Advantage monthly fee printed in the fee table, before that waiver, is $12.95. RBC Advantage Banking for students is described as offered as part of the commitment.</p>

    <h2 id="year">How much is a year of the monthly fee, next to a larger RBC package?</h2>
    <p>The gap below is the monthly fee only, for someone who pays the printed standard fee every month and does not qualify for a rebate. It is not a finding that the two accounts do the same work. Day to Day includes 12 debits plus the unlimited items named above. Signature No Limit is a different package. If you would blow past 12 debits and pay $1.25 each time, the fee gap shrinks, and this example does not subtract those extra debits because it does not assume a transaction count.</p>
    <div class="example-box" data-info-gain>
        <p><strong>Labelled example, not a statement:</strong> RBC's chequing page and its August 3, 2026 disclosure booklet print $16.95 a month for Signature No Limit Banking and $4 a month for Day to Day Banking. Twelve months of $16.95 is $203.40. Twelve months of $4 is $48. The difference is $12.95 a month, or $155.40 over those 12 months, if both standard fees are actually charged and no rebate applies. A no-cost waiver to $0 on Day to Day, where the booklet allows one, makes the low-cost side of this example $0 for the year instead of $48. TD's Minimum Chequing Account at $3.95 is $47.40 over 12 months if that fee is charged every month. None of these figures is a median household, and none of them includes ATM fees, extra debits or overdraft.</p>
    </div>

    <h2 id="extra">Which fees can still show up on a $4 account?</h2>
    <p>Anything the commitment does not list as free. <a href="${OPEN}">FCAC's consumer page</a> says the cost of banking is often several fees, and it names transaction fees, ATM withdrawal fees, overdraft fees, non-sufficient funds fees, and foreign currency transaction fees. The commitment's "other services are available for a reasonable fee" is the same idea. A $4 monthly fee that sits beside a $2.00 non-TD ATM charge, which is what <a href="${TD}">TD's Minimum Chequing page</a> prints for a non-TD ATM in Canada, is still a $4 account. The ATM charge is extra. The habit of finding those lines on your own statement is the <a href="/blog/fixed-cost-audit-canada/">fixed-cost audit</a>.</p>
    <p>Non-sufficient funds are capped in a regulation, and that cap is not the commitment. The <a href="${FCPF}">Financial Consumer Protection Framework Regulations</a>, section 10.1, say an institution may impose a charge of not more than $10 on a natural person who does not have enough funds in a personal deposit account to cover a payment. The charge cannot be imposed more than once within two business days on the same account, and it cannot be imposed when the account is in unauthorized overdraft by less than $10. The regulations are current to November 29, 2026 and were last amended on March 12, 2026. That $10 ceiling is a legal maximum on the NSF charge. It is not a promise that a low-cost account waives NSF. Spending money that is not in the account is still the <a href="/blog/debt-payoff-vs-investing-canada/">debt decision</a>, not a feature of the $4 package.</p>
    <p>Deposit insurance is also separate. A commitment account at a CDIC member is still a deposit in whatever coverage category that deposit already occupies. The category rules are the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>. Switching to the low-cost account at the same bank does not create a second pile of coverage. A prepaid app that is not a bank is a different structure again. KOHO's plans are reviewed on their own page, not as a signatory account, in the <a href="/blog/koho-review/">KOHO review</a>.</p>

    <h2 id="open">How do you ask for the account, and when can the bank say no?</h2>
    <p>Ask for the low-cost or no-cost account by that name, and bring the document the waiver group requires. The <a href="${COMMIT}">commitment</a> says staff are to be trained and that the account is to be listed with other accounts, with a reference to the commitment in the description. If the person at the counter offers a different package first, the commitment text is the thing to point at. Eligibility for the waiver is "subject to document validation." The commitment prints the newcomer definition and the Indigenous document list in footnotes. It does not print a single GIS letter template. The institution can ask again later to re-validate. A waiver you had last year is not, on that sentence, permanent without another check.</p>
    <p>The old Access to Basic Banking Services Regulations are not the current ID rule. <a href="${ABBS}">Justice Laws</a> marks SOR/2003-184 repealed by SOR/2021-181, section 122, with that repeal dated June 29, 2022. The consolidation is current to November 29, 2026. Do not carry an old photocopy of those regulations into a branch as if it were still the code. <a href="${IDPAGE}">FCAC's opening-a-bank-account page</a> is the consumer statement read today. It says the bank must confirm identity with original identification, not copies, in one of two ways. The first way is two documents from reliable sources, one showing name and address and one showing name and date of birth. Both have to come from the list on that page: identification issued by the Government of Canada or a province, a recent notice of tax assessment from Canada or a province or a municipality, a recent statement of benefits from Canada or a province, a recent Canadian public utility bill, a recent bank account or credit card statement, or a foreign passport. The second way is one document showing name and date of birth, plus confirmation from a bank customer in good standing or from a person of good standing in the community where the account is opened. The page says you may open an account if you are not a Canadian citizen or if you live outside Canada, with proper identification, and that you may need to go to a branch in person. It says to contact the institution for the details of that case.</p>
    <p>A refusal is allowed in named cases, and it has to be in writing. <a href="${S62718}">Bank Act section 627.18</a> says the duty to open a retail deposit account does not apply if the member bank has reasonable grounds to believe the account will be used for illegal or fraudulent purposes, if the person has a history of illegal or fraudulent activity toward financial-services providers and the most recent instance was less than seven years before the request, if the person knowingly made a material misrepresentation to open the account, if the bank has reasonable grounds to believe refusal is necessary to protect customers or employees from physical harm, harassment or other abuse, if the branch only offers accounts that must be linked to an account at another financial institution, or in prescribed circumstances. Bankruptcy, by itself, without evidence of fraud or other illegal activity in relation to the bankruptcy, is not reasonable grounds under that section. <a href="${S62719}">Section 627.19</a> says a member bank that refuses must give a written statement that it will not open the account, plus the complaint information in paragraphs 627.65(a) to (c). <a href="${IDPAGE}">FCAC's opening page</a> restates the refusal list in consumer language, including the past 7 years, false information, harm or harassment, a branch that only offers linked accounts, a refusal to let the bank verify identification, and, at a federal credit union, a refusal to become a member. It says the written notice must come with the bank's complaint process, the Ombudsman for Banking Services and Investments contact details, and FCAC's mailing address, website and phone number.</p>
    <p>If the argument is about a hold on a cheque you deposited into the new account, that is a different statute from the monthly fee. The federal maximum hold is a different statute, covered in the <a href="/blog/cheque-hold-periods-canada/">cheque hold guide</a>. The complaint path FCAC prints for a bank, which is the bank first and then the ombudsman, is <a href="${COMPLAIN}">how to file a complaint with your bank</a>. FCAC says on that page that it does not resolve the individual complaint. Moving the direct deposits and pre-authorized payments, once you do switch, is the <a href="/blog/money-automation-stack-canada/">automation stack</a>, and the account that should not hold the whole emergency fund is the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency fund guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Is every $4 account a low-cost commitment account?</h3>
    <p>No. FCAC says an institution may offer an account at $4 or less that does not qualify. The commitment account has to include the minimum features, including at least 18 debit transactions a month and no minimum balance, and the institution has to identify it as the commitment account.</p>

    <h3>Do students and youth pay $0 everywhere that signed?</h3>
    <p>The commitment lists both as mandatory no-cost groups. A signatory's marketing page may put them on a different product name from the $4 account. RBC's booklet puts the student waiver on Advantage Banking, including a waiver at age 24 and under regardless of student status. TD's Minimum Chequing page, read today, does not name students or youth. Ask which product the institution uses for that group.</p>

    <h3>Does GIS automatically mean a free account at RBC?</h3>
    <p>Not on the sentence RBC printed. The booklet's seniors rebate on Day to Day is for a person 65 or older, applied automatically, and footnote 29 ties that rebate to the commitment. The commitment's mandatory senior test is receipt of the GIS. A person can be 65 and not receive the GIS. Those are different tests. TD's Minimum Chequing page does name GIS recipients for a $0 monthly fee.</p>

    <h3>Can a newcomer keep the $0 fee after the first year?</h3>
    <p>Not under the commitment's own definition. The free period there is the first year in Canada. RBC's booklet describes a newcomer waiver on Advantage Banking for the first year, and defines that waiver's newcomer as someone who arrived within the last 5 years. The chequing page's footnote 9 instead prints 24 months after opening for that same 5-year newcomer test. Those are RBC's product terms. They do not rewrite the commitment's first-year line, and neither waiver was printed on the Day to Day account.</p>

    <h3>Will the bank waive the fee without documents?</h3>
    <p>The commitment says the waiver is subject to document validation at opening and as required to re-validate later. RBC's booklet says the RDSP and Indigenous waivers need proof in a branch and are not a refund of fees already paid before eligibility is confirmed. The seniors rebate at RBC is the exception the booklet describes as automatic at 65.</p>

    <h3>Are online banks in that $0 illustration on this list?</h3>
    <p>Simplii, EQ Bank and Wealthsimple are not among the 14 names on FCAC's December 1, 2025 release or the April 13, 2026 list. Tangerine Bank is on the list. This page did not open Tangerine's fee schedule today, so Tangerine's account name and fee are "see bank's page." EQ's personal account is a separate review.</p>

    <h3>Does the $4 account include a free overdraft?</h3>
    <p>No figure on the commitment page sets an overdraft fee at $0. FCAC lists overdraft among the charges that can sit on top of the monthly fee. The NSF regulation caps that particular charge at $10 in the cases section 10.1 describes. It does not make overdraft a feature of the low-cost account.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OPEN}">FCAC: Opening a low-cost or no-cost bank account</a>, reviewed December 11, 2026</li>
        <li><a href="${COMMIT}">FCAC: Commitment on Low-Cost and No-Cost Accounts</a>, effective December 1, 2025, reviewed December 11, 2026</li>
        <li><a href="${NEWS}">FCAC news release, December 1, 2025: free and low-cost accounts</a>, reviewed December 11, 2026</li>
        <li><a href="${FINA}">FCAC: appearance before the House finance committee, April 13, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${IDPAGE}">FCAC: Opening a bank account</a>, reviewed December 11, 2026</li>
        <li><a href="${ABBS}">Justice Laws: Access to Basic Banking Services Regulations, SOR/2003-184</a>, repealed, consolidation current to 2026-11-29, reviewed December 11, 2026</li>
        <li><a href="${S62718}">Justice Laws: Bank Act, section 627.18</a>, reviewed December 11, 2026</li>
        <li><a href="${S62719}">Justice Laws: Bank Act, section 627.19</a>, reviewed December 11, 2026</li>
        <li><a href="${FCPF}">Justice Laws: Financial Consumer Protection Framework Regulations, SOR/2021-181, section 10.1</a>, current to 2026-11-29, reviewed December 11, 2026</li>
        <li><a href="${COMPLAIN}">FCAC: How to file a complaint with your bank</a>, reviewed December 11, 2026</li>
        <li><a href="${TD}">TD Canada Trust: TD Minimum Chequing Account</a>, reviewed December 11, 2026</li>
        <li><a href="${RBC}">RBC Royal Bank: chequing accounts</a>, reviewed December 11, 2026</li>
        <li><a href="${RBCPDF}">RBC Royal Bank: Personal Deposit Accounts Disclosures and Agreements</a>, dated August 3, 2026, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/best-no-fee-chequing-account-canada/">No-fee chequing at Simplii, EQ Bank and Wealthsimple</a> — a different set of accounts from the federal commitment list.</li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a> — the insurance category does not reset because the monthly fee changed.</li>
        <li><a href="/blog/cheque-hold-periods-canada/">Cheque holds</a> — how long a deposit into the new account can be held.</li>
        <li><a href="/blog/fixed-cost-audit-canada/">Fixed-cost audit</a> — the ATM and NSF lines that sit beside a $4 fee.</li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a> — an online account that is not on the signatory list above.</li>
        <li><a href="/blog/koho-review/">KOHO review</a> — a prepaid account, not a commitment chequing account.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A cheaper account does not change the tax on the income that lands in it.</strong></p>
        <p>GIS, a student credit and the return itself are a different file from the monthly fee. The 2026 tax guide is that file.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/best-no-fee-chequing-account-canada/">Best no-fee chequing accounts in Canada</a> · <a href="/blog/cdic-coverage-explained-canada/">How CDIC coverage works</a> · <a href="/blog/cheque-hold-periods-canada/">How long a bank can hold a cheque</a> · <a href="/blog/money-automation-stack-canada/">The money automation stack</a></p>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/switching-banks-canada/">How to Switch Banks in Canada and Close Your Old Account</a></li>
        <li><a href="/blog/bank-overdraft-canada/">Bank Overdraft Protection in Canada: Costs, NSF Fees and Options</a></li>
        <li><a href="/blog/prepaid-cards-canada/">Prepaid Cards in Canada: Fees, Expiry Rules and Protections</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const lowCostBankAccountCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'banking',
  slug: 'low-cost-bank-account-canada',
  title: 'Low-Cost and No-Cost Bank Accounts in Canada: Who Qualifies',
  excerpt:
    'The federal low-cost account is capped at $4 a month, with no minimum balance. GIS, students, youth, RDSP beneficiaries and first-year newcomers can pay $0 at signatory institutions.',
  content,
});
