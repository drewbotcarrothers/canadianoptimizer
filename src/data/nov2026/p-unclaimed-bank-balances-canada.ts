import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/budgeting-saving/banking/';
const S438 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-438.html';
const S439 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-439.html';
const S558 = 'https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-558.html';
const BOC22 = 'https://laws-lois.justice.gc.ca/eng/acts/b-2/section-22.html';
const INFO = 'https://www.bankofcanada.ca/about/contact-information/atip/info-source/';
const RES = 'https://www.unclaimedproperties.bankofcanada.ca/app/resources-for-claimants';
const SEARCH = 'https://www.unclaimedproperties.bankofcanada.ca/app/claim-search';
const FI = 'https://www.unclaimedproperties.bankofcanada.ca/app/fi-bank-balances';
const INQ = 'https://www.unclaimedproperties.bankofcanada.ca/app/online-inquiry/email';
const AB = 'https://www.alberta.ca/unclaimed-property';
const QC = 'https://www.revenuquebec.ca/en/unclaimed-property/claiming-financial-assets-succession-property-and-other-property/claiming-a-financial-asset/';
const BC = 'https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/central-government-agencies/office-of-the-comptroller-general/unclaimed-property-program';
const BCACT = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/99048_01';
const BCIA = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96238_01';

const disclaimer = `General education, not legal or financial advice. Transfer timing, notices, holding periods and claim routes come from the Bank Act, the Bank of Canada Act, the Bank of Canada's Unclaimed Properties Office pages and Info Source, and the provincial pages linked below, all read on December 6, 2026. The June 1, 2016 walkthrough is an illustration with a made-up last-activity date, not a real account. The Bank of Canada Act consolidation read today is current to November 12, 2026. A numeric interest rate after transfer is not published in section 438. Confirm the live page before you rely on a search result, and get legal advice for an estate or a disputed balance.`;

const content = `<div class="container">

    <div class="hook">
        A forgotten account does not stay at the bank forever. <span class="highlight">After ten years without the activity the Bank Act names, the balance is paid to the Bank of Canada.</span> This guide, in our <a href="${HUB}">banking and accounts hub</a>, is the notice schedule, how long the Bank holds small and large balances, the search and the claim, and which provincial registries are a different pile of money.
    </div>

    <p>A bank pays an inactive Canadian deposit, or an unpaid cheque, to the Bank of Canada by December 31 once 10 years have passed, under <a href="${S438}">section 438 of the Bank Act</a>. If the amount paid was under $1,000, <a href="${BOC22}">section 22 of the Bank of Canada Act</a> ends the Bank's liability after 40 years. If it was $1,000 or more, liability ends 100 years after the Bank was paid.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The ten-year clock in <a href="${S438}">section 438</a> is a transaction, or a statement of account the creditor requested or acknowledged. The Act does not say that opening an app resets it.</li>
            <li>Notices go out in January after the first two-year, five-year and nine-year stretches. The nine-year notice must include where to claim.</li>
            <li>Under $1,000, <a href="${BOC22}">section 22 of the Bank of Canada Act</a> ends the Bank's liability 40 years after the later of the last transaction and the last statement request, then requires payment to the Receiver General. At $1,000 or more, liability ends 100 years after the Bank was paid.</li>
            <li>Search bank balances on the Bank of Canada's unclaimed-properties tool. Canada Savings Bonds are a different search. Provincial programs in Alberta, British Columbia and Quebec do not replace that federal search for a Bank Act deposit.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#when">When the balance transfers</a></li>
            <li><a href="#notice">The notices the bank must send</a></li>
            <li><a href="#hold">How long the Bank of Canada holds it</a></li>
            <li><a href="#search">How to search and claim</a></li>
            <li><a href="#estate">Estates and other claimants</a></li>
            <li><a href="#provinces">Provincial programs</a></li>
            <li><a href="#cdic">CDIC is a different event</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="when">When does a bank balance transfer to the Bank of Canada?</h2>
    <p>When 10 years have passed with none of the activity <a href="${S438}">section 438</a> lists. For a deposit made in Canada and payable in Canada, that activity is a transaction, or a statement of account requested or acknowledged by the creditor. On a fixed-term deposit the 10 years run from the day the term ended. On any other deposit they run from the later of the last transaction and the last statement request or acknowledgement. A cheque, draft or bill of exchange payable in Canada that the bank issued, certified or accepted transfers if no payment has been made for 10 years after the date of issue, certification, acceptance or maturity, whichever is later. A dividend cheque on the bank's own capital is excluded. Section 438 also limits that payment duty to deposits and instruments made, issued, certified or accepted in the ten-year period before the section came into force, or on or after that day. The consolidation does not print the in-force date.</p>
    <p>The payment is due not later than December 31 in each year. The amount is the principal plus interest, if any, calculated on the terms of the deposit or instrument. That payment discharges the bank from all liability for the deposit or instrument. If the balance is not in Canadian currency, the bank converts it to Canadian dollars before paying the Bank, at a rate set under rules prescribed in the Canada Deposit Insurance Corporation Act. Section 438 does not print that rate. A numeric exchange rate for this transfer is not published in that section.</p>
    <p>The Bank of Canada's <a href="${FI}">page for financial institutions</a> describes the same transfer in operational language: federally regulated banks and trust companies must transfer accounts, deposits and negotiable instruments that have been inactive for 10 years to the Unclaimed Properties Office at the end of each year. The Bank's <a href="${INFO}">Info Source</a>, last modified October 2026, says the same custody starts once accounts have had no activity for 10 years or more, and it names the Trust and Loan Companies Act and the Cooperative Credit Associations Act alongside section 438. An authorized foreign bank has a parallel notice rule in <a href="${S558}">section 558</a>.</p>
    <p>What the statute does not treat as activity matters as much as what it does. Section 438 names a transaction and a statement of account requested or acknowledged by the creditor. It does not name a login, a declined card, or a marketing email you did not answer. Whether a particular bank's app counts a login as a statement request is not published in the Act. If the account is still at the bank, ask the bank what it recorded, and keep the reply. If the balance has already moved, the bank's liability for that deposit has been discharged and the claim is with the Bank of Canada.</p>
    <p>A balance you still use should not be left to this timeline. The everyday-account choice, including accounts with no monthly fee, is the <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing guide</a>. A savings balance you meant to keep earning is a different decision, covered in <a href="/blog/gic-vs-hisa-canada/">GIC versus a high-interest savings account</a>.</p>

    <h2 id="notice">What notice must the bank send before the transfer?</h2>
    <p>Three written notices, in January, under <a href="${S439}">section 439</a>. The bank must send each one by mail and by electronic means, to the recorded address and the electronic address in so far as they are known to the bank. The notice says the deposit or instrument remains unpaid. It goes out during the January after the first two-year period, the January after the first five-year period, and the January after the first nine-year period. Those periods are measured the same way as the transfer: from the end of a fixed term, from inactivity on any other deposit, or from an unpaid cheque, draft or bill.</p>
    <p>The nine-year notice has an extra job. It must include the mailing address and the websites where information can be obtained on how to claim the unpaid deposit or instrument. The institutions page tells banks to use the Bank's dormancy-notice guidance and to send the notice by mail and by email when both contacts are on file. That is the same two channels section 439 requires.</p>
    <p>There is no dollar cutoff in section 439 for who gets the notice. The two-year, five-year and nine-year letters are not limited to balances of $1,000 or more. The $1,000 line, which is printed in the Bank of Canada Act rather than in the notice section, is about how long the Bank remains liable after it has the money.</p>
    <p>If the bank has no current address, the Act still only requires the notice to addresses known to the bank. Moving without updating the file is how a January letter misses you. The nine-year letter is the last one before the year-end payment to the Bank of Canada. Responding to it, in a way the bank will record as a transaction or as a statement request, is the step that keeps the deposit at the bank. Ignoring it is how December 31 arrives.</p>

    <h2 id="hold">How long does the Bank of Canada hold the balance?</h2>
    <p>It depends on the amount paid to the Bank, and the two clocks are not the same length or the same starting point. <a href="${BOC22}">Section 22 of the Bank of Canada Act</a>, in the consolidation current to November 12, 2026, is the liability rule.</p>
    <p>If the amount paid was less than $1,000, the Bank is not liable once 40 years have gone by since the later of the last transaction on the institution's books and the last time the former creditor requested or acknowledged a statement. For an instrument under $1,000, the Bank is not liable once no payment has been made for 40 years after the day the instrument was issued or accepted. Within two months after the end of the calendar year in which that 40-year period expired, an equal amount is paid to the Receiver General without interest, and it forms part of the Consolidated Revenue Fund. The Bank may then destroy the records.</p>
    <p>If the amount paid was $1,000 or more, the Bank is not liable once 100 years have gone by since the payment was made to the Bank. That 100-year count starts at the payment, not at the last transaction. The Receiver General sentence in section 22 names the 40-year period. It does not, in that sentence, set a matching payment date for the 100-year balances.</p>
    <p>The Bank's <a href="${INFO}">Info Source</a> describes a different pair of milestones. It says the Bank will transfer to the Receiver General balances of less than $1,000 after they have remained unclaimed for 30 years, and balances of more than $1,000 after they have remained unclaimed for 100 years. Read today, that page still says 30 years, and it says "more than $1,000", which leaves a balance of exactly $1,000 unnamed. Section 22 says less than $1,000 at 40 years from the later of the last transaction and the last statement, and $1,000 or more at 100 years from payment to the Bank. Use section 22 for the legal limit. The 30-year sentence is what Info Source still prints, and it is not the same test.</p>
    <p>Interest after the transfer is narrow. <a href="${S438}">Section 438</a> says the Bank of Canada is liable to pay the amount it received, together with interest if interest was payable under the terms of the deposit or instrument, for a period not exceeding ten years from the day the Bank received the payment, at a rate and in a manner the Minister determines. The section does not print that rate. A numeric post-transfer interest rate is not published there. The later payment to the Receiver General, when it applies, is without interest.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a timeline that keeps the Bank Act's January notices and December 31 transfer beside the Bank of Canada Act's 40-year and 100-year clocks, plus an illustration that starts from a made-up last activity of June 1, 2016 so the notice months and the holding dates are arithmetic rather than a slogan. Info Source's 30-year line is shown next to the Act because the two pages do not match.</p>
    <div class="table-wrapper">
        <table>
            <caption>Dormant-account timeline as printed in the Bank Act and the Bank of Canada Act</caption>
            <thead><tr><th>Point</th><th>What the statute prints</th><th>Where</th></tr></thead>
            <tbody>
                <tr><td>January after two years, five years and nine years</td><td>Notice by mail and electronic means. The nine-year notice includes where to claim.</td><td><a href="${S439}">Bank Act, section 439</a></td></tr>
                <tr><td>10 years</td><td>Bank pays the Bank of Canada not later than December 31 that year. The bank is discharged.</td><td><a href="${S438}">Bank Act, section 438</a></td></tr>
                <tr><td>Under $1,000</td><td>Bank of Canada not liable after 40 years from the later of the last transaction and the last statement request. Paid to the Receiver General, without interest, within two months after that calendar year ends.</td><td><a href="${BOC22}">Bank of Canada Act, section 22</a></td></tr>
                <tr><td>$1,000 or more</td><td>Bank of Canada not liable after 100 years from the day it was paid. The Receiver General sentence names the 40-year period, not this one.</td><td><a href="${BOC22}">Bank of Canada Act, section 22</a></td></tr>
                <tr><td>Info Source, still on the site</td><td>Transfer to the Receiver General after 30 years if less than $1,000, and after 100 years if more than $1,000. This is not the test in section 22.</td><td><a href="${INFO}">Bank of Canada Info Source</a></td></tr>
            </tbody>
        </table>
    </div>
    <div class="example-box">
        <strong>Illustration: one deposit, last activity June 1, 2016</strong>
        <p>This is a made-up date, not a real account. The anniversary dates below are calendar arithmetic from June 1, 2016. "January next following" is the January after that anniversary, which is unambiguous for a June date and would need a closer reading if the anniversary itself fell in January.</p>
        <table>
            <caption>Illustration only. Dates are counted from June 1, 2016. They are not the Bank of Canada's calculation for any real balance.</caption>
            <thead><tr><th>Step</th><th>Illustration date</th></tr></thead>
            <tbody>
                <tr><td>Last transaction or statement request (made up)</td><td>June 1, 2016</td></tr>
                <tr><td>Two-year period ends, then the January notice</td><td>June 1, 2018, notice in January 2019</td></tr>
                <tr><td>Five-year period ends, then the January notice</td><td>June 1, 2021, notice in January 2022</td></tr>
                <tr><td>Nine-year period ends. That January notice includes where to claim</td><td>June 1, 2025, notice in January 2026</td></tr>
                <tr><td>10-year period ends. Bank pays the Bank of Canada no later than year-end</td><td>June 1, 2026, payment by December 31, 2026</td></tr>
                <tr><td>Under $1,000: 40 years from the last activity</td><td>June 1, 2056</td></tr>
                <tr><td>$1,000 or more, if the Bank was paid on December 31, 2026: 100 years from that payment</td><td>December 31, 2126</td></tr>
            </tbody>
        </table>
        <p>On this illustration, a balance under $1,000 reaches the Act's 40-year mark on June 1, 2056. The payment to the Receiver General is then due within two months after December 31, 2056, the end of that calendar year. A balance of $1,000 or more, paid to the Bank on the illustration's latest transfer day, is a 100-year count from December 31, 2026, not from June 1, 2016. Interest, if the original terms provided it, cannot run more than ten years from the day the Bank received the money, and the rate is the one the Minister determines.</p>
    </div>

    <h2 id="search">How do you search and file a claim?</h2>
    <p>Use the Bank of Canada's <a href="${SEARCH}">unclaimed-balance search</a>. The form asks for a last name or a business name, and it can take a first name, a city and a province. You can search an account or instrument number instead. Properties with a balance less than $2.00 are not searchable on that page. The same page says Canada Savings Bonds, Canada Premium Bonds, the Canada RSP, the Canada RIF and Government of Canada bonds are not in this search, and neither are provincial bonds. A bond search is a different tool. A hit in this database is a bank balance, a deposit or a negotiable instrument that a federally regulated institution has already transferred.</p>
    <p>The <a href="${RES}">resources for claimants</a> page says you must be the claimant to submit the request. After you select the properties, you follow the online instructions and you say whether the original owner is living, deceased or a business. You then receive an email with a claim form and the documentation that claim needs. The page does not publish one list of documents for every claim. The form in that email is the list for yours. Complete it, sign it, and send it with the documents. The page says to submit online, or by mail if the value of the claim is over $5,000. If the office does not receive the requested documentation within 12 months from the date of that email, the claim request is closed.</p>
    <p>The same page says the average processing time for an unclaimed bank balance is 120 days, depending on the time of year, the complexity of the claim and how complete the package is. A general question, with no personal information in the message, goes through the <a href="${INQ}">online inquiry form</a>, which says the office will respond within 20 business days. The form's topics include claiming for a living owner, claiming for a deceased owner, business claims, required documentation, and Canada Savings Bonds.</p>
    <p>Nothing on the resources page publishes a fee for filing the claim yourself, and nothing on it publishes a cap on what a finder may charge. Alberta's cap, below, applies to Alberta's program, not to a sentence the Bank of Canada did not print. If someone contacts you first, go to the search yourself before you sign a percentage.</p>

    <h2 id="estate">Who can claim, including for someone who has died?</h2>
    <p>The resources page names the claimant. It is not a general "next of kin" category.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who the Bank of Canada resources page says may submit the claim</caption>
            <thead><tr><th>Situation</th><th>Who submits</th><th>What the page adds</th></tr></thead>
            <tbody>
                <tr><td>Living owner</td><td>The owner, or an authorized representative such as an attorney under a power of attorney, or the Public Guardian and Trustee</td><td>You identify the owner as living when you submit</td></tr>
                <tr><td>Estate with a will</td><td>The executor, administrator or liquidator</td><td>You identify the owner as deceased</td></tr>
                <tr><td>Estate with no will</td><td>An heir or a beneficiary</td><td>You identify the owner as deceased</td></tr>
                <tr><td>Business or corporation</td><td>A signing officer</td><td>You identify the owner as a business</td></tr>
                <tr><td>Lawyer or other third party</td><td>Only with authority from the claimant</td><td>The signed Third-Party Authorization Form goes in with the other documents</td></tr>
            </tbody>
        </table>
    </div>
    <p>An estate file still has to satisfy the email's document list. The page does not print "probate" or "death certificate" as a universal requirement, so those words should not be treated as a complete checklist. The claim form names what that file needs. The will, the certificate of appointment, or the intestacy documents are what an executor usually has to show a bank; here they are relevant only if the form asks for them. The tax return for the year of death is a separate CRA job, covered in the <a href="/blog/final-tax-return-deceased-canada/">final-return guide</a>. Who has authority to act is the <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney guide</a>. A balance that moved to the Bank of Canada before death is claimed from the Bank of Canada, not by adding a line to the terminal return and waiting for the CRA to pay it.</p>
    <p>Keep the claim identifier. The status page asks for the Claim ID from the form or from the office's email. Closing a request at 12 months is about documents not arriving. It is not the 40-year or 100-year end of the Bank's liability. The resources page does not say that closing a request ends the Bank's liability under section 22, and it does not print a revival fee or say whether a new request can be opened after a closure.</p>

    <h2 id="provinces">Which provinces have their own unclaimed-property programs?</h2>
    <p>Three official programs were readable today. None of them is the federal bank-balance database. A deposit that section 438 sends to the Bank of Canada is searched on the Bank of Canada's tool. The provincial sites are for property their own laws cover.</p>
    <p>Alberta's <a href="${AB}">unclaimed property page</a> says the province keeps a registry of property presumed abandoned, and that holders transfer it to Tax and Revenue Administration. As of March 31, 2026, the page says there were approximately 325,631 unclaimed items, with an estimated value of $178 million. Intangible property must have an aggregate net value of $250 or more before the program applies. Tangible property must have an aggregate net value of $1,000 or more. The page's abandonment table runs from 1 to 15 years depending on the property. Demand deposits, certificates of deposit, GICs and savings deposits that do not mature are 5 years on that table. A traveller's cheque is 15 years. Wages are 1 year. Holders notify owners between 3 and 8 months before the transfer. Search on the official sites is at no charge. There is no charge to submit a claim, though the page says you may have to pay administration costs of the property, such as storage or holder fees. A claim has to be submitted within 10 years from the date TRA received the property. The steps on the page say all claims are reviewed within 120 days of receipt, and that additional time may be needed if more documentation is required. A separate notice on the same page says a claim may take up to 120 days and may take longer if more documentation is needed. Approved property is returned within 30 days if nothing is owing. A locator's fee cannot be greater than 10% of the value. The page does not say that a Bank Act deposit is remitted to Alberta instead of the Bank of Canada. Search the Bank of Canada for a chartered-bank balance, and search Alberta for property a holder has already reported there.</p>
    <p>British Columbia's <a href="${BC}">Office of the Comptroller General page</a>, updated August 28, 2025, says the office is responsible for the Unclaimed Property Act and points the search to the BC Unclaimed Property Society. Its examples are unpaid wages, forgotten deposits in credit unions, court trust funds and other sources. <a href="${BCACT}">Section 1 of the Unclaimed Property Act</a> defines property to include money received as a deposit other than by a savings institution, and only if there is a right to a cash refund of the deposit. It also includes a money order or similar instrument other than one issued by a bank or by a company to which the federal Trust and Loan Companies Act applies. The <a href="${BCIA}">Interpretation Act</a>, which applies to B.C. enactments, defines a savings institution to include a bank and a credit union, so a deposit received by either is outside that paragraph. That definition sits beside the government page's credit-union example. If the balance was at a B.C. credit union, use the search the government page names, and also ask the credit union whether it still holds the account. This page does not print a dormancy period for a credit-union deposit. Section 9 and section 10 leave the date property becomes unclaimed to a regulation, and that regulation is not quoted here.</p>
    <p>Quebec's claim path is Revenu Québec. The <a href="${QC}">claiming page</a> says an owner uses My Account for individuals only when the register has already identified the asset as theirs, or files form BD-81.1-V. A parent or tutor of a minor, or another representative of the owner, uses that same form. A business uses form BD-81.2-V. An heir or a liquidator uses form BD-81.3-V, and form BD-81.7-V when several heirs must designate a liquidator. For an heir, that page's document table names proof of death, a birth certificate, a certificate or act of death, will-search certificates from the Chambre des notaires and the Barreau du Québec, the will, and a judgment of homologation. The same table also names probate minutes for a holograph will, a marriage contract, and the deceased's social insurance number where a search needs it. If the asset is worth less than $500, the same page says you must claim it within 10 years of the date it was remitted to the Minister of Finance. If it is worth $500 or more, the page says there is no time limit. The page also says you must pay fees for provisional administration and remittance. It does not print the fee schedule in that section, so the dollar amount of those fees is not published there. A Bank Act deposit is still the federal search. The Quebec forms are for assets remitted to Revenu Québec.</p>
    <p>Other provinces are not covered here. A government page for a general unclaimed-bank-balance program in Ontario was not the source used for this guide, and this page will not invent one. If you lived in another province, start with the Bank of Canada search for a bank, then the province's own finance ministry if you are looking for something a provincial holder would have remitted.</p>

    <h2 id="cdic">Is an unclaimed balance the same as CDIC coverage?</h2>
    <p>No. Deposit insurance pays when a CDIC member fails, up to the category limit, while the deposit is still a deposit at that member. <a href="${S438}">Section 438</a> is the opposite end of the story: the institution is still there, the owner went quiet, and payment to the Bank of Canada discharges the bank. Our <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a> is the failure case, including how categories stack. It does not bring back a balance that was transferred under section 438, and the unclaimed-balance search does not pay you because a bank failed. If you are arguing with the bank about a fee, a hold, or a transfer you say was too early, that is a complaint, not a CDIC claim. The steps and the deadlines are the <a href="/blog/bank-complaint-process-canada/">bank complaint guide</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a small balance transfer sooner than a large one?</h3>
    <p>No. <a href="${S438}">Section 438</a> uses 10 years for the deposit or the instrument, with no dollar cutoff for the transfer itself. The $1,000 line is about how long the Bank of Canada remains liable afterwards. <a href="${BOC22}">Section 22</a> says 40 years from the last activity if the amount paid was under $1,000, and 100 years from payment to the Bank if it was $1,000 or more.</p>
    <h3>Will the bank pay interest for the whole time the Bank of Canada holds the money?</h3>
    <p>Only if the original terms made interest payable, and only for a period not exceeding ten years from the day the Bank of Canada received the payment, at the rate the Minister determines. <a href="${S438}">Section 438</a> does not print that rate. <a href="${BOC22}">Section 22</a> says the later payment to the Receiver General, for the under-$1,000 case, is without interest.</p>
    <h3>Can you claim Canada Savings Bonds in the same search?</h3>
    <p>No. The <a href="${SEARCH}">unclaimed-balance search</a> says those bonds, Canada Premium Bonds, the Canada RSP, the Canada RIF and other Government of Canada bonds are not in that tool. Use the bond instructions that page links, not the bank-balance form.</p>
    <h3>What if my old account was at a credit union?</h3>
    <p>A provincial credit union is not the Bank Act transfer described here. British Columbia's government page lists forgotten credit-union deposits among the examples for its program, and it sends you to the BC Unclaimed Property Society. Alberta's abandonment table includes savings deposits and GICs at 5 years, which is the provincial program, not section 438. Ask the credit union first, then the provincial registry the government page actually names.</p>
    <h3>The bank says it already sent the balance to Ottawa. What do you file?</h3>
    <p>Search the <a href="${SEARCH}">Bank of Canada tool</a> and submit a claim as the claimant type on the <a href="${RES}">resources page</a>. The bank's payment discharged the bank. Complaining to the bank can still be right if you think the transfer ignored a transaction or a statement request you made inside the 10 years in <a href="${S438}">section 438</a>, and that route is the <a href="/blog/bank-complaint-process-canada/">complaint guide</a>. It does not replace the claim for the balance now held by the Bank.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${S438}">Bank Act, section 438, unclaimed balances</a>, reviewed December 6, 2026. Act current to November 12, 2026.</li>
        <li><a href="${S439}">Bank Act, section 439, notice of unpaid amount</a>, reviewed December 6, 2026</li>
        <li><a href="${S558}">Bank Act, section 558, notice by an authorized foreign bank</a>, reviewed December 6, 2026</li>
        <li><a href="${BOC22}">Bank of Canada Act, section 22, time limit on unpaid debts</a>, reviewed December 6, 2026. Act current to November 12, 2026.</li>
        <li><a href="${INFO}">Bank of Canada, Info Source, unclaimed properties</a>, reviewed December 6, 2026. Page last modified October 2026.</li>
        <li><a href="${FI}">Bank of Canada Unclaimed Properties Office, unclaimed bank balances for financial institutions</a>, reviewed December 6, 2026</li>
        <li><a href="${SEARCH}">Bank of Canada, search unclaimed bank balances</a>, reviewed December 6, 2026</li>
        <li><a href="${RES}">Bank of Canada, resources for claimants</a>, reviewed December 6, 2026</li>
        <li><a href="${INQ}">Bank of Canada, online inquiry form</a>, reviewed December 6, 2026</li>
        <li><a href="${AB}">Alberta.ca, unclaimed property</a>, reviewed December 6, 2026</li>
        <li><a href="${BC}">British Columbia, Office of the Comptroller General, Unclaimed Property Program</a>, reviewed December 6, 2026</li>
        <li><a href="${BCACT}">British Columbia, Unclaimed Property Act, SBC 1999, c. 48</a>, reviewed December 6, 2026. Direct requests for this URL returned HTTP 502; the Act text, including section 1, was still retrieved from this URL the same day.</li>
        <li><a href="${BCIA}">British Columbia, Interpretation Act, section 29, savings institution</a>, reviewed December 6, 2026. The consolidation retrieved today is current to January 2, 2026. Direct requests for the current-consolidation URL returned HTTP 502.</li>
        <li><a href="${QC}">Revenu Québec, claiming a financial asset</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage, explained</a></li>
        <li><a href="/blog/best-no-fee-chequing-account-canada/">No-fee chequing accounts</a></li>
        <li><a href="/blog/bank-complaint-process-canada/">How to complain about a bank</a></li>
        <li><a href="/blog/final-tax-return-deceased-canada/">The final tax return after a death</a></li>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a></li>
        <li><a href="/blog/gic-vs-hisa-canada/">GIC versus a high-interest savings account</a></li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A balance you claim back is still a tax question if it was registered, or if interest was paid.</strong></p>
        <p>The 2026 tax guide is the return side of found money, not a search service.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/switching-banks-canada/">How to Switch Banks in Canada and Close Your Old Account</a></li>
        <li><a href="/blog/joint-bank-accounts-canada/">Joint Bank Accounts in Canada: Rules, Risks and Shared Costs</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const unclaimedBankBalancesCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'banking',
  slug: 'unclaimed-bank-balances-canada',
  title: 'Unclaimed Bank Balances in Canada: How to Find and Claim Your Money',
  excerpt:
    'After 10 years of inactivity a bank pays the balance to the Bank of Canada. Here is the notice schedule, the 40-year and 100-year holding rules, the claim, and the provincial registries that are a different search.',
  content,
});
