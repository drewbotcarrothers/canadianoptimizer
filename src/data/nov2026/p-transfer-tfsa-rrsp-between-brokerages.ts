import { batchFooter, batchPost } from './types';

const D = '2026-12-13';

const TFSA_TRANSFER = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/transfer.html';
const TFSA_DEF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/definitions-tfsa.html';
const TFSA_EX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/tax-payable-on-tfsas/examples-tax-payable-on-excess-tfsa-amount.html';
const TFSA_WHAT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html';
const RC240 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc240.html';
const T2033 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2033.html';
const RRSP_MOVE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring/property-unmatured-rrsp.html';
const RRSP_TRANS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/transferring.html';
const RRSP_WD = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals.html';
const RRSP_TAX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html';
const CIPF = 'https://www.cipf.ca/cipf-coverage/about-cipf-coverage';
const CIPF_FAQ = 'https://www.cipf.ca/faq';

const disclaimer = `General education, not tax, investment or financial advice. Rules are from the Canada Revenue Agency and Canadian Investor Protection Fund pages listed under Sources, read on December 13, 2026. Nia, the $18,000 balances, the $180 monthly figure, the $1,620 total and the $5,400 withholding figure are illustrations, not your assessment and not a quote of a brokerage fee. A direct transfer's timing and any transfer fee were not printed as a single national number on the CRA pages reviewed for this article. Confirm the current CRA pages, the receiving institution's own form and fee schedule, and ask a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        Cashing out a TFSA or RRSP to "move it" to a new brokerage is a withdrawal, then a new deposit. <span class="highlight">A direct transfer, started at the institution that will hold the account, is a different transaction.</span> This page, in the <a href="/category/investing/accounts-asset-location/">accounts and asset location hub</a>, separates those two paths using the CRA's own transfer pages, Form T2033 and Form RC240.
    </div>

    <p>Ask the receiving institution for a direct transfer. The <a href="${TFSA_TRANSFER}">CRA</a> says a TFSA moved that way does not affect contribution room, while withdrawing and contributing it yourself is a new contribution that can be taxed at 1% a month. An RRSP moved on Form T2033 is not a withdrawal, so you do not report it as income. A cheque from the old RRSP is income.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A qualifying TFSA transfer is a direct transfer between your TFSAs. The CRA's definition of an excess amount leaves that transfer out.</li>
            <li>Form RC240 does not move a TFSA between brokerages. It designates an exempt contribution of a survivor payment from a deceased holder's TFSA.</li>
            <li>Form T2033 records a direct transfer from an RRSP or RRIF. Cash or a cheque in your hands is reported as income. The issuer may use its own paperwork instead of the CRA form.</li>
            <li>The monthly TFSA tax uses the highest excess in each month, including a month when the excess goes in and comes out. A TFSA has no grace amount of the kind an RRSP has.</li>
            <li>CIPF limits at a member firm are separate for a TFSA and an RRSP. This article does not print a national transfer-fee dollar or a day count.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#tfsa-direct">TFSA room</a></li>
            <li><a href="#rc240">Form RC240</a></li>
            <li><a href="#t2033">Form T2033 and an RRSP</a></li>
            <li><a href="#withholding">Withholding if you cash the RRSP</a></li>
            <li><a href="#compare">Direct transfer versus cashing out</a></li>
            <li><a href="#how">How to start</a></li>
            <li><a href="#cipf">CIPF while the account sits at a dealer</a></li>
            <li><a href="#province">Province</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="tfsa-direct">Why does a direct TFSA transfer leave contribution room alone?</h2>
    <p>Because the CRA treats it as a qualifying transfer, not as a withdrawal plus a new contribution. On the page <a href="${TFSA_TRANSFER}">Requesting a TFSA transfer</a>, the instruction is to ask the receiving financial institution to do a direct transfer. The same page says that by doing a direct transfer, the funds you move will not affect your TFSA contribution room and you will avoid any tax implications.</p>
    <p>The <a href="${TFSA_DEF}">TFSA definitions</a> page describes a qualifying transfer as a direct transfer between a holder's TFSAs, or a direct transfer between a holder's TFSA and the TFSA of a current or former spouse or common-law partner when the payment is under a court order or written agreement on a relationship breakdown and the two people are living separate and apart. The same glossary defines an excess TFSA amount from contributions, and it excludes a qualifying transfer and an exempt contribution from that total.</p>
    <p>That exclusion is the whole tax point. A contribution uses room the day it is made. A withdrawal does not hand the room back until the next calendar year. The transfer page's own worked case says the room created by a do-it-yourself withdrawal "will be added back to her TFSA the next calendar year." A qualifying transfer is neither of those events, so it does not spend this year's room and it does not create next year's room either. When a withdrawal does come back, and how to read the lag in a CRA account, is the subject of <a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules</a>. Opening the account in the first place is <a href="/blog/how-to-open-tfsa/">how to open a TFSA</a>.</p>
    <p>The transfer page also names three shapes a financial institution may offer, and it says the menu can vary. An in-kind transfer moves existing investments as they are, without selling them. A cash transfer sells the investments first, then moves the money. A partial transfer moves only a portion of the TFSA. Inside a TFSA, a sale is not itself a personal tax event: the <a href="${TFSA_WHAT}">What is a TFSA</a> page says contributions and income from interest, dividends or capital gains are generally tax-free, even when you withdraw. The cost of a cash transfer inside the account is time out of the market and whatever the investments do while they are cash, not a capital-gain line on your return. Moving property in from a non-registered account is a different event, a contribution at fair market value, covered in <a href="/blog/in-kind-contributions-tfsa-rrsp-canada/">in-kind contributions to a TFSA or RRSP</a>.</p>
    <p>The same transfer page says some financial institutions may charge a fee for processing a transfer. It does not print a dollar amount. This article does not fill that blank with a brokerage's fee. The figure belongs on the institution's own current fee schedule, dated the day you read it.</p>

    <h2 id="rc240">What is Form RC240, if it is not the form that moves a TFSA?</h2>
    <p>It is the form a survivor uses to designate an exempt contribution, not the form that shifts your own TFSA from one dealer to another. The CRA's <a href="${RC240}">RC240 page</a> calls it "Designation of an Exempt Contribution - Tax-Free Savings Account (TFSA)" and says it is for a recipient of a survivor payment who wants to contribute all or a portion of that payment to their own TFSA and designate the contribution as exempt. The definitions page says an exempt contribution is a contribution made during the rollover period and designated as exempt by the survivor on that prescribed form, in connection with a payment received from the deceased holder's TFSA.</p>
    <p>The RC240 page says to use the current version if the survivor payment was received on or after January 1, 2026, and to use the December 2025 version if the payment was received before that date. An exempt contribution, like a qualifying transfer, is left out of the excess-amount arithmetic. That is why the form matters, and why it is easy to mix up with a brokerage move. Signing RC240 does not instruct Dealer A to deliver units to Dealer B. Asking the receiving institution for a direct transfer does.</p>
    <p>A relationship-breakdown transfer has its own conditions on the transfer page. Both people must be living separate and apart, and the amount must move under a decree, order or judgment, or under a written separation agreement. Done directly through the receiving institution, it does not affect either person's room. Because it is not a withdrawal, it is not added back as room the next calendar year, and it does not remove an excess that already sits in the transferor's account. If one person withdraws and the other contributes to their own TFSA, that deposit is an ordinary contribution and can be an excess if the receiver lacks room.</p>

    <h2 id="t2033">What does Form T2033 change for an RRSP or RRIF?</h2>
    <p>It records a direct transfer so the payment is not income and is not a new deduction. The CRA's <a href="${T2033}">T2033 page</a> describes the form as the one an individual, a transferor and a transferee use to record the direct transfer of certain property from an RRSP or RRIF to another RRSP or RRIF, or to buy an eligible annuity. The page on <a href="${RRSP_MOVE}">property from an unmatured RRSP</a> says that if you transferred the amount directly, you do not claim a deduction and you do not report the income. You and the issuer should fill out Form T2033. It also says you do not have to use that form: the institution may use other documentation, and it has to give you confirmation of the transfer.</p>
    <p>If the money arrives as cash or by cheque, that page says you cannot defer the tax. You report the amount on line 12900 of the return for the year you receive it. The <a href="${RRSP_WD}">Making withdrawals</a> page draws the same line in fewer words: a direct transfer from one RRSP to another is a transfer of funds, not a withdrawal. Income earned in the RRSP is usually exempt from tax while the funds remain in the plan. You generally pay tax when you cash in, withdraw, or receive payments.</p>
    <p>The <a href="${RRSP_TRANS}">Transferring</a> overview says you have to transfer certain payments directly if you want them on a tax-deferred basis, and that you must ask the payer to transfer the funds directly. It also says that, generally, amounts you transfer directly to your RRSP do not affect your RRSP deduction limit, though you may need to include an amount in income and claim an offsetting deduction in some other transfer types. How the deduction limit itself is built is <a href="/blog/rrsp-deduction-limit-explained/">the RRSP deduction limit explained</a>. A withdrawal does not get a matching sentence on these pages that "room comes back next January," which is the TFSA rule. The RRSP pages treat the cashed amount as income.</p>
    <p>Age is a hard gate on the destination. The <a href="${RRSP_MOVE}">unmatured-RRSP page</a> says amounts cannot be transferred to an RRSP if you were over 71 years old at the end of the tax year. The <a href="${RRSP_TRANS}">transferring overview</a> says that if you transfer the amount to your RRSP, you must be 71 or younger at the end of the year in which you transfer the funds. A relationship-breakdown payment has a different destination rule on the unmatured page: it may go directly to another RRSP if you were 71 or younger at the end of the year, or to a RRIF if you were older than 71, using Form T2220 rather than the ordinary T2033 path, and only if you were living separate and apart. This article does not restate locked-in pension rules. Those follow the pension law that governs the plan, which is a different question from the tax on a cash-out.</p>

    <h2 id="withholding">What is withheld if you take the RRSP as cash instead?</h2>
    <p>The payer withholds tax at the rates on the CRA's <a href="${RRSP_TAX}">tax rates on withdrawals</a> page, and that withholding is not the final tax. For a resident of Canada the page prints 10% (5% in Quebec) on amounts up to $5,000, 20% (10% in Quebec) on amounts exceeding $5,000 up to and including $15,000, and 30% (15% in Quebec) on amounts over $15,000. For funds held in Quebec, the same page says there will also be provincial tax withheld, and it tells you to ask the financial institution or Revenu Québec for that provincial amount. This article does not print a Quebec provincial percentage the CRA page does not print.</p>
    <p>The note on that page says the tax withheld may not be enough for your bracket. You may owe more when the withdrawal is included on the return. For a non-resident, the page says withholding is 25% unless a treaty reduces it. None of those rates apply to a direct transfer, because the withdrawals page says a direct transfer is not a withdrawal.</p>

    <h2 id="compare">What does a same-year cash-out cost next to a direct transfer?</h2>
    <p>On a TFSA, the cash-out is taxed only if the new deposit exceeds room you already had. The <a href="${TFSA_EX}">examples of tax on an excess TFSA amount</a> calculate the tax as 1% of the highest excess TFSA amount in each month the excess remains. The page says the 1% applies for a month even if the excess was contributed and withdrawn later in that same month. It also says the tax resembles the 1% per month tax on excess RRSP contributions, except a TFSA has no $2,000 grace amount: the TFSA tax applies from the first $1 of excess. How to unwind an excess that is already in the account is <a href="/blog/tfsa-overcontribution-penalty/">the TFSA over-contribution penalty</a>.</p>
    <p>From April through December is nine months, and nine times the <a href="${TFSA_EX}">1% rate</a> is 9% of an excess that stays in place for that whole stretch. The dollars below apply that rate to a made-up balance. They are not the CRA's sample and they are not your room.</p>

    <p class="did-you-know" data-info-gain><strong>Worked illustration, not a CRA assessment:</strong> Nia has no unused TFSA room and moves $18,000 in April. A direct transfer creates no excess. Cashing the TFSA out and contributing $18,000 the same month creates an $18,000 excess. Left in place from April through December, the tax is $180 a month, $1,620 in all. Taking the excess out in April still leaves the April month taxable, $180, because the CRA taxes the highest excess in the month.</p>

    <div class="example-box">
        <strong>Illustration: Nia, two ways to move $18,000 in April</strong>
        <p>Nia and both balances are made up. She has no unused TFSA room before the move. The 1% rate and the same-month rule are from the CRA examples page. The products are this page's arithmetic.</p>
        <div class="example-calculation">
            <div class="line"><span>Direct TFSA transfer, receiving institution</span><span>No excess</span></div>
            <div class="line"><span>Illustration excess if she contributes the $18,000 herself</span><span>$18,000</span></div>
            <div class="line"><span>One month at 1% of that excess</span><span>$180</span></div>
            <div class="line"><span>April through December, nine months, if the excess stays</span><span>$1,620</span></div>
            <div class="line"><span>Excess removed later in April</span><span>$180 for April</span></div>
            <div class="line"><span>Same $18,000 taken as an RRSP cheque, over $15,000</span><span>30% withheld, $5,400</span></div>
            <div class="line total"><span>Direct RRSP transfer on the issuer's papers</span><span>Not reported as income</span></div>
        </div>
        <p>The $5,400 is 30% of the illustration $18,000, using the resident rate for an amount over $15,000. Withholding is not the whole tax. The $18,000 would still be included in income. A direct transfer is not that withdrawal.</p>
    </div>

    <div class="table-wrapper">
        <table>
            <caption>What each move does to tax and room, from the CRA pages linked in this section</caption>
            <thead>
                <tr><th>What happens</th><th>TFSA</th><th>RRSP</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Receiving institution moves the property directly</td><td>Qualifying transfer. Room unchanged. No excess from the move.</td><td>Not a withdrawal. Do not report income. Generally does not affect the deduction limit. Not available into an RRSP past the age limit on the unmatured-RRSP page.</td></tr>
                <tr><td>You take cash or a cheque and deposit it yourself</td><td>Withdrawal, then a new contribution. Room from the withdrawal returns the next calendar year. A same-year deposit can be an excess taxed for each month it remains.</td><td>Income for the year, reported on line 12900, with withholding at the rates above.</td></tr>
                <tr><td>In kind versus cash, inside the registered account</td><td>In kind keeps the investments. Cash sells them first. Neither is a personal capital gain while the property stays in the TFSA.</td><td>Same mechanical choice. A sale inside the plan is not the withdrawal. Cashing the plan out to you is.</td></tr>
                <tr><td>Survivor or relationship breakdown</td><td>RC240 designates an exempt contribution of a survivor payment. A breakdown transfer must be direct and meet the living-apart and written-agreement tests.</td><td>A breakdown payment uses Form T2220, not the ordinary cash-out, and the age rule above decides RRSP versus RRIF.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="how">How do you start the transfer without turning it into a withdrawal?</h2>
    <p>Open the same kind of account at the new institution and have that institution request the property from the old one. The TFSA transfer page and the RRSP transferring page both put the request on the receiving side. You do not ask the old institution to mail you a cheque "so you can deposit it over there." That sentence is the cash-out path.</p>
    <ol class="steps">
        <li><strong>Match the account type.</strong> A TFSA goes to a TFSA. An RRSP goes to an RRSP, and only if you will not be over <a href="${RRSP_MOVE}">71</a> at the end of the year. A spousal plan, a locked-in plan and an ordinary RRSP are not interchangeable labels. If you are unsure which contract you hold, the statement's plan name is the starting point, not the product brand.</li>
        <li><strong>Choose in kind, cash or a portion.</strong> Use in kind when the new firm can hold the same investments and you want to stay invested. Use cash when the holding cannot move, knowing that inside the registered account the sale is not your personal capital gain. Name a portion only when you mean to leave the rest behind.</li>
        <li><strong>Sign the receiving institution's transfer request.</strong> Give the old firm's name, the account number and the delivery method. For an RRSP or RRIF, expect Form T2033 or the institution's own record of the same direct transfer, plus written confirmation. For a TFSA, expect the institution's transfer authorization. Do not file RC240 for this job.</li>
        <li><strong>Leave the old account alone while the request is open.</strong> A withdrawal you make yourself, including one you immediately walk across the street, is the contribution the CRA warns about.</li>
        <li><strong>Read the arrival statement against the old one.</strong> Units, cash and account type should match what you asked to move. Anything missing is a question for the receiving institution, with both statements in hand.</li>
    </ol>

    <div class="example-box">
        <strong>Script to use with the receiving institution</strong>
        <p>Please transfer the named TFSA, or the named RRSP, directly into the new account of the same type. Deliver the holdings in kind, except any position the new account cannot hold, which should be sold inside the old account and the cash transferred. Do not issue a cheque or an electronic payment to the holder. Confirm in writing that the move is a direct transfer and, for an RRSP or RRIF, that it is recorded as a direct transfer rather than a withdrawal.</p>
    </div>

    <p>Leaving an advisor, deferred sales charges and proprietary mutual funds are a different job, with their own fee questions. That walkthrough is <a href="/blog/transfer-investment-account-leave-advisor-canada/">how to leave an advisor</a>. This page stays on the tax line between a direct transfer and a cash-out. If the move is happening because you are becoming a non-resident, the room and tax rules change again; see <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">TFSA and RRSP rules when you leave Canada</a>.</p>

    <div class="warning-box">
        <strong>The mix-ups that create the tax:</strong>
        <ul>
            <li>Withdrawing the TFSA to "speed the transfer up," then contributing at the new firm in the same year without unused room.</li>
            <li>Treating Form RC240 as the brokerage transfer form.</li>
            <li>Depositing an RRSP cheque into the new RRSP and assuming the withholding was the whole story. The amount is still income, and a new contribution needs its own room.</li>
            <li>Sending an RRSP into an RRSP when you will be over <a href="${RRSP_MOVE}">71</a> at the end of the year.</li>
            <li>Assuming a separation transfer restores room. A direct one does not, because the CRA does not treat it as a withdrawal.</li>
        </ul>
    </div>

    <h2 id="cipf">What does CIPF cover on the TFSA and the RRSP at a member firm?</h2>
    <p>CIPF covers missing property after a member firm becomes insolvent, up to the limits on its coverage pages, and it does not guarantee the value of the investments. The <a href="${CIPF}">About CIPF coverage</a> page says an eligible client is generally someone with an account at a member firm, disclosed in the firm's records, used for holding or trading securities or commodity and futures contracts, where the firm has failed, because of insolvency, to return property it was holding. The page's examples of eligible property include cash, securities, futures contracts and segregated insurance funds, and they exclude crypto assets. Claims must be filed within 180 days of the insolvency date. The Coverage Policy governs if a website summary and the policy differ.</p>
    <p>For an individual, that page sets the limits as $1 million for all general accounts combined, and it lists cash accounts, margin accounts, TFSAs and FHSAs as examples of that general bucket, plus $1 million for all registered retirement accounts combined, with RRSPs, RRIFs and LIFs as examples, plus $1 million for RESPs combined where the client is the subscriber. The <a href="${CIPF_FAQ}">CIPF FAQ</a> repeats those three limits and says a TFSA is eligible and is counted as a general account, so it shares the $1 million general limit with the other general accounts at that firm. Two RRSPs at the same firm are combined into the one retirement limit, even if the trustees differ. A TFSA and an RRSP at the same firm are therefore not one shared $1 million. They sit in different buckets.</p>
    <p>The FAQ also says ETF securities and mutual fund securities are eligible when a member firm holds them for the client, and that CIPF does not protect the market value of those units. Crypto assets held by a member firm are not covered. Cash in a crypto trading account at a member, and ETF or fund units that invest in crypto and are held at a member, are in the "covered" list on that answer. A longer comparison of CIPF with bank deposit insurance is <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>. This page does not describe a special rule for property that is in transit between two firms. Coverage is about property a member was holding on the insolvency date.</p>
    <p>On timing, the CRA transfer pages reviewed for this article do not print a number of days. CIRO publishes an investor page on transferring accounts between firms. When this article was prepared, that URL returned a bot-check screen rather than the article, so this guide does not repeat a day count or a fee range from it. Ask the receiving institution what it currently expects, and read any fee on that institution's own schedule.</p>

    <h2 id="province">Does the province change the tax on the transfer?</h2>
    <p>The TFSA qualifying-transfer test and the RRSP direct-transfer test are federal, on the CRA pages above, and they do not switch by province. Quebec changes the withholding schedule if you cash an RRSP: the parentheses on the CRA rates page are lower, and provincial tax is withheld on top, at an amount that page does not print. CIPF adds a Quebec limit of its own. The FAQ says CIPF protection is not available to customers whose account at a mutual fund dealer is located in Quebec, unless that firm is also registered as an investment dealer. The FAQ says to contact the Autorité des marchés financiers in that mutual-fund-dealer case. An investment-dealer account is a different registration. This article does not restate Quebec's pension lock-in rules.</p>

    <h2>What should be true before you sign?</h2>
    <p>The request should be a direct transfer of the same account type, with in kind or cash chosen on purpose, and with any same-year deposit of your own still inside unused TFSA room.</p>
    <ul class="checklist">
        <li>The new account is the same type as the old one, and an RRSP destination still fits the age-71 rule.</li>
        <li>The receiving institution is requesting a direct transfer, not a payment to you.</li>
        <li>In kind, cash or a named portion is written on the request.</li>
        <li>You are not filing Form RC240 for a move between your own living TFSAs.</li>
        <li>Any same-year TFSA deposit of your own is within unused room. The direct transfer is not that deposit.</li>
        <li>You have both statements to compare when the property arrives.</li>
        <li>You have read the receiving firm's fee in its own words, because no national dollar is used here.</li>
    </ul>
    <p>A tax lawyer or a CPA is the right next call when the account is in an estate, a separation agreement is the reason for the move, the CRA has already assessed an excess, or you are over <a href="${RRSP_MOVE}">71</a> and the destination plan is unclear. That is a suggestion to get advice on your file. It is not a statement that anyone in those roles reviewed this page.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a direct TFSA transfer use contribution room?</h3>
    <p>No. The CRA says a direct transfer done by the receiving institution does not affect TFSA contribution room. Withdrawing the money yourself and contributing it at the new firm does use room, and it can create an excess taxed at 1% of the highest excess in each month.</p>
    <h3>Is Form RC240 the TFSA transfer form?</h3>
    <p>No. RC240 designates an exempt contribution of a survivor payment from a deceased holder's TFSA. A move of your own TFSA between institutions is a qualifying transfer requested from the receiving institution. The CRA definitions page treats those as two different exclusions from the excess amount.</p>
    <h3>Will an RRSP transfer show up on the tax return?</h3>
    <p>Not if it is a direct transfer. The CRA says you do not report the income and you do not claim a deduction. If you receive cash or a cheque, you report it on line 12900 and tax is withheld at 10%, 20% or 30% for a resident, depending on the amount, with a different federal schedule and extra provincial withholding in Quebec.</p>
    <h3>Can the institution skip Form T2033?</h3>
    <p>Yes. The CRA says the institution may use other documentation to record the direct transfer, and it must confirm the details to you. The tax result depends on the direct transfer, not on the form number printed at the top.</p>
    <h3>Does selling inside the TFSA during a cash transfer create a capital gain?</h3>
    <p>No, not as a personal capital gain. The CRA says TFSA income, including capital gains, is generally tax-free. The gain becomes your problem only if you withdraw and the new deposit is an excess, or if the account is in a situation the TFSA tax rules single out, such as carrying on a business. The cash-versus-in-kind choice is about staying invested, not about reporting a gain.</p>
    <h3>Are the TFSA and the RRSP one CIPF limit?</h3>
    <p>No. CIPF's pages put the TFSA in the $1 million general-account limit, together with cash, margin and FHSA accounts, and the RRSP in a separate $1 million retirement-account limit. Both limits are for missing property at an insolvent member firm. CIPF does not insure market losses.</p>
    <h3>How many days will the transfer take, and what is the fee?</h3>
    <p>Not published as a single figure on the CRA pages named under Sources. CIRO's investor page on transfers between firms did not return article text when this guide was prepared, so this guide does not state a day count or a fee range from it. The CRA does say some institutions may charge a transfer fee. Read that fee on the institution's own schedule.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${TFSA_TRANSFER}">CRA: Requesting a TFSA transfer</a>, reviewed December 13, 2026</li>
        <li><a href="${TFSA_DEF}">CRA: Definitions for TFSA (qualifying transfer, exempt contribution, excess amount)</a>, reviewed December 13, 2026</li>
        <li><a href="${TFSA_EX}">CRA: Examples, tax payable on an excess TFSA amount</a>, reviewed December 13, 2026</li>
        <li><a href="${TFSA_WHAT}">CRA: What is a TFSA</a>, reviewed December 13, 2026</li>
        <li><a href="${RC240}">CRA: Form RC240, Designation of an Exempt Contribution</a>, reviewed December 13, 2026</li>
        <li><a href="${T2033}">CRA: Form T2033, Direct Transfer</a>, reviewed December 13, 2026</li>
        <li><a href="${RRSP_MOVE}">CRA: Property from an unmatured RRSP</a>, reviewed December 13, 2026</li>
        <li><a href="${RRSP_TRANS}">CRA: Transferring (RRSP and related plans)</a>, reviewed December 13, 2026</li>
        <li><a href="${RRSP_WD}">CRA: Making withdrawals</a>, reviewed December 13, 2026</li>
        <li><a href="${RRSP_TAX}">CRA: Tax rates on RRSP withdrawals</a>, reviewed December 13, 2026</li>
        <li><a href="${CIPF}">CIPF: About CIPF coverage</a>, reviewed December 13, 2026</li>
        <li><a href="${CIPF_FAQ}">CIPF: Frequently asked questions</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules: when room comes back</a></li>
        <li><a href="/blog/tfsa-overcontribution-penalty/">TFSA over-contribution penalty</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the RRSP deduction limit is built</a></li>
        <li><a href="/blog/transfer-investment-account-leave-advisor-canada/">Leaving an advisor: in-kind transfers and fees</a></li>
        <li><a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a></li>
        <li><a href="/blog/crypto-etfs-tfsa-canada/">Crypto ETFs in a TFSA or RRSP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The account you move is only useful if you know what belongs in it.</strong></p>
        <p>The Canadian Investing Guide covers TFSA, RRSP, FHSA and RESP accounts, what to hold in each, and a 90-day plan. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const transferTfsaRrspBetweenBrokeragesPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'accounts-asset-location',
  slug: 'transfer-tfsa-rrsp-between-brokerages',
  title: 'How to Transfer a TFSA or RRSP Between Brokerages Without Tax Trouble',
  excerpt:
    'A direct TFSA or RRSP transfer, started at the new institution, does not use contribution room. Cashing out can: TFSA excess tax is 1% a month, and an RRSP cheque is income.',
  content,
});
