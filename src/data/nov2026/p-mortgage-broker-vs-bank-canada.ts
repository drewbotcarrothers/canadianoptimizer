import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/real-estate/mortgages-renewal/';
const CHOOSE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html';
const PRE = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html';
const ON = 'https://www.ontario.ca/laws/regulation/080188';
const MSA = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/22027';
const OLD = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96313_01';
const BCFSA = 'https://www.bcfsa.ca/public-resources/mortgage-brokers';
const MBRCC = 'https://www.mbrcc.ca/WorkingwithaMortgageBroker';
const FSRA = 'https://www.fsrao.ca/consumers/mortgage-brokering';

const disclaimer = `General education, not a mortgage offer, a brokerage recommendation, or legal, tax, or lending advice. Who pays a broker, what a bank channel can offer, and what to compare on a quote come from the Financial Consumer Agency of Canada, read December 14, 2026. Ontario's written disclosure duties come from O. Reg. 188/08 under the Mortgage Brokerages, Lenders and Administrators Act, 2006, on an e-Laws consolidation current to November 27, 2026. British Columbia's licence rule comes from the Mortgage Services Act as the King's Printer prints it, current to November 24, 2026, and from the repeal note on the former Mortgage Brokers Act. The BCFSA consumer page and the Mortgage Broker Regulators' Council of Canada page it links were read the same day. FSRA's consumer page on mortgage brokering was read the same day. Quebec's AMF rules were not opened. No rate gap between a broker and a bank is stated, because none of these pages print one. Confirm the commitment, the disclosure, and the licence with the regulator in your province.`;

const content = `<div class="container">

    <div class="hook">
        A rate on a screen is not a mortgage. <span class="highlight">Who is paid, and by whom, changes what you are shown.</span> This page, in the <a href="${HUB}">mortgages and renewal hub</a>, sets out how a brokerage is paid, what Ontario and British Columbia require in writing, and the questions that make a bank quote comparable to a broker quote.
    </div>

    <p>A mortgage broker arranges a lender. A bank lends its own money. The Financial Consumer Agency of Canada says brokers generally do not charge you a fee and usually take a commission from the lender. Ontario's brokerage regulation requires that remuneration in writing. A bank quote is one lender's products.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${PRE}">Financial Consumer Agency of Canada</a> says brokers do not lend to you. They find a lender. They generally do not charge a fee. They usually receive a commission from the lender. They do not all work with the same lenders.</li>
            <li>Ontario's <a href="${ON}">standards-of-practice regulation</a> makes the brokerage disclose, in writing, whose side it is on, whether someone else is paying it, and, on request, whether one lender was more than 50 per cent of last year's mortgages and renewals.</li>
            <li>British Columbia's <a href="${MSA}">Mortgage Services Act</a>, current to November 24, 2026, requires a licence to provide mortgage services for remuneration, unless an exemption applies. The old Mortgage Brokers Act is marked repealed effective October 13, 2026.</li>
            <li>Compare the contract, not a headline rate: term, fixed or variable, penalty method, prepayment privilege, portability, and whether the charge is standard or collateral. No page read for this article prints a typical broker-versus-bank rate gap.</li>
            <li>The rate hold, and what a pre-approval does not lock, is the <a href="/blog/mortgage-pre-approval-canada/">pre-approval guide</a>. Moving the loan to the next house is the <a href="/blog/mortgage-porting-canada/">porting guide</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who the broker is</a></li>
            <li><a href="#ontario">Ontario's written disclosures</a></li>
            <li><a href="#bc">British Columbia's licence</a></li>
            <li><a href="#bank">What the bank channel is</a></li>
            <li><a href="#compare">How to compare the quotes</a></li>
            <li><a href="#ask">The question checklist</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">What is a mortgage broker, and who pays the broker?</h2>
    <p>A broker arranges a lender. The broker does not lend you the money. The <a href="${PRE}">Financial Consumer Agency of Canada</a> draws that line on its pre-approval page: mortgage lenders lend directly, and the list of lenders includes banks, caisses populaires, credit unions, mortgage companies, insurance companies, trust companies and loan companies. Brokers find a lender for the transaction. Some lenders sell only direct to borrowers. Some mortgage products are available only through brokers. Because a broker can reach many lenders, the menu can be wider than one bank's. It is not every lender in the country. FCAC says brokers do not all have access to the same lenders, so the mortgages on offer change from one brokerage to the next. The practical question is which lenders that brokerage actually uses.</p>
    <p>On pay, FCAC's sentence is short. Brokers generally do not charge fees for their services. They usually receive a commission from the lender when they arrange the transaction. That is a description of the usual pattern, not a tariff. FCAC does not print a commission percent, a flat dollar, or a cap. This page does not invent one. If a brokerage charges you a fee, or takes something other than money, that fact belongs in the written disclosure discussed below, not in a national average.</p>
    <p>Provinces and territories regulate brokers. FCAC tells you to confirm the licence with the regulator, and to use that same office for a complaint. The names on the licence are not identical across the country. The <a href="${MBRCC}">Mortgage Broker Regulators' Council of Canada</a>, which the BC Financial Services Authority links from its consumer page, says the licensed person may be called a mortgage broker, a submortgage broker, an associate mortgage broker, or a mortgage agent, depending on the licence and the province. The council uses "mortgage broker" as a broad label for all of those. It also says the regulatory requirements differ from province to province, and that the council's own note is not a substitute for the regulator's page. This article opens Ontario's regulation and British Columbia's statute. It does not restate Quebec, Alberta, or the other provinces.</p>

    <h2 id="ontario">What must an Ontario brokerage put in writing?</h2>
    <p>Whose side it is on, and whether someone else is paying it. Those duties are in Ontario's standards-of-practice regulation under the Mortgage Brokerages, Lenders and Administrators Act, 2006. The e-Laws consolidation read for this page runs from November 20, 2026 to the currency date of November 27, 2026. The duties below are the regulation's words. <a href="${FSRA}">FSRA's consumer page</a>, read the same day, says anyone carrying on regulated mortgage brokering in Ontario must be licensed with FSRA unless the Act exempts them. It also says a brokerage may charge an up-front fee or retainer for a loan above $400,000. That fee should not be paid in cash, and it must be paid to the brokerage, not to the agent or broker. The page does not print the amount of the fee.</p>
    <p>Section 18 requires a written disclosure to a prospective borrower or lender about the nature of the relationship. The brokerage must say whether and when it is acting for the lender but not the borrower, for the borrower but not the lender, or for both without giving preference to either. That duty does not apply when the brokerage is itself the mortgage lender. A shop that is also the lender is a different conversation from a shop that is shopping lenders.</p>
    <p>Section 19 requires a written disclosure to a borrower of the number of lenders on whose behalf the brokerage acted as a representative in the previous fiscal year, and whether the brokerage itself was a lender. Two or more lenders on one mortgage count as one lender for that count. On request, the brokerage must also say two sharper things, both measured against the total number of mortgages and mortgage renewals it completed in that year. First, whether the brokerage itself was the lender for more than 50 per cent of them. Second, the name of any lender with whom it arranged mortgages that were more than 50 per cent of that total. A brokerage that sends most of its files to one lender is still a brokerage. The regulation makes that concentration askable. It does not ban it.</p>
    <p>Section 21 is the fee rule. For a mortgage or a renewal the brokerage presents, it must give the borrower, in writing: whether the brokerage has received, may receive, or will receive a fee or other remuneration, directly or indirectly, from someone else in connection with negotiating or arranging that mortgage; if so, who that someone is, how the amount is calculated, and, if the benefit is not money, what the benefit is; whether a broker or agent authorized to deal or trade for the brokerage has received, may receive, or will receive an incentive from someone else on that file; and, if so, the nature of the incentive and who pays it. The borrower signs a written acknowledgement that this disclosure was made. Section 23 adds a referral rule. If the brokerage refers a borrower, lender, or investor to someone else for a fee or other remuneration, it must say, in writing, before or when it makes the referral, what the relationship is and whether it is paid for the referral.</p>
    <p>Section 24 requires the brokerage to take reasonable steps so that a mortgage it presents is suitable for that borrower, lender, or investor, having regard to their needs and circumstances. The duty does not apply when the customer is another brokerage or a financial institution, or in a narrow syndicated-mortgage case the regulation spells out. The regulation prints a note that, on January 1, 2027, subsection 24 (2) is replaced. That replacement is marked as not yet in force on the consolidation read for this page. Until that date, the text in force is the one summarized here. Section 25 requires a written disclosure of the material risks of each mortgage presented, and a written acknowledgement that the disclosure was made. Section 26 requires a written disclosure of the relationship between the brokerage and each lender, including whether the brokerage is itself a lender on that mortgage.</p>
    <p>Section 8 is the licence-number rule. On request, the brokerage gives its licence number and the name and licence number of any broker or agent authorized to deal or trade for it. It does not have to hand over the names of all, or substantially all, of its brokers. Section 9 covers a written complaint: the brokerage must answer in writing with a proposed resolution, and must tell the person that an unsatisfied complaint believed to involve a breach of the Act or a regulation may be referred to the Chief Executive Officer. The regulation uses that title. It does not, on the pages of the consolidation itself, print a street address for the regulator.</p>

    <h2 id="bc">What does British Columbia require before someone is paid to arrange a mortgage?</h2>
    <p>A licence, unless an exemption applies. The <a href="${MSA}">Mortgage Services Act</a>, chapter 27 of the 2022 statutes, is the King's Printer text current to November 24, 2026. It was assented to on November 3, 2022. Section 3 says a person must not carry on the business of providing mortgage services unless licensed as a mortgage brokerage, or exempt. An individual must not provide those services for direct or indirect remuneration, as an employee or otherwise, unless licensed as a principal broker or a mortgage broker and acting for a mortgage brokerage, or exempt. The Act defines remuneration to include a commission, a fee, a gain, or a reward, whether received or still to be received, directly or indirectly. It does not set the amount.</p>
    <p>Section 5 is the pay consequence. No action may be brought for remuneration for mortgage services unless, when the services were provided, the person was licensed to provide them or was not required to be licensed. Section 6 says a mortgage is not void or unenforceable solely because someone failed to be licensed. Section 7 says the same about a missing or defective disclosure statement or information statement: the mortgage itself is not void for that reason alone. Section 8 is narrower. Where the rules require an information statement in certain mortgage transactions, the intended mortgagee or purchaser is not obligated to advance funds until that statement is provided. Section 31 says a licensee must act fairly, honestly, and in good faith when providing mortgage services.</p>
    <p>Section 4 lists exemptions, including insurance companies, savings institutions, and a director, officer, or employee of those persons for mortgage services provided on behalf of that person. The Act, as read here, does not define "savings institution" in the definition section. This page does not translate that phrase into "every bank." A bank employee offering that bank's own mortgage is the direct channel described below. Whether that employee is inside the exemption is a question for the statute and the superintendent, not a sentence this article will invent.</p>
    <p>The consumer page on the <a href="${BCFSA}">BC Financial Services Authority</a> site still tells people to use registered mortgage brokers, and says consumers who use unregistered brokers are not protected by the Mortgage Brokers Act. The King's Printer copy of that Act, <a href="${OLD}">chapter 313</a>, current to the same November 24, 2026, states that it was repealed by the Mortgage Services Act, effective October 13, 2026. Both pages were read on December 14, 2026. They do not say the same thing about which statute is the live one. The repeal note is on the statute. The consumer page had not been rewritten to match it. Check the register, and read the statute the registrar is enforcing, before you treat the older Act name as the protection you have.</p>

    <h2 id="bank">What can a bank's own channel do, and what can it not do?</h2>
    <p>It can lend you that bank's money, on that bank's products. It cannot, by itself, show you another lender's menu. The <a href="${CHOOSE}">Financial Consumer Agency of Canada</a> says many types of lenders, including banks, credit unions, and other financial institutions, offer mortgages, and that brokers offer mortgages by connecting borrowers with lenders. On the pre-approval page, FCAC adds that some lenders offer their products only directly, and some products exist only through brokers. A conversation at one bank is a real offer. It is an offer from one balance sheet. Talking to several lenders is how FCAC says you compare products that are not on the same shelf.</p>
    <p>Federally regulated banks have a conduct duty the brokerage sections above do not replace. FCAC says those banks must offer and sell products and services that are appropriate for you. They must consider your circumstances and financial needs. They must tell you if they have assessed that a product or service is not appropriate. You still have to describe your situation. A bank that never hears that you may sell in two years cannot be blamed, on this page, for selling a closed term with a harsh penalty. The duty is to consider what you put in front of them, and to say so if the product does not fit. It is not a promise that the bank's rate is the lowest rate in the market. FCAC also says the rate you are offered can depend on the term, the type of interest, the posted rate, your credit history, whether you are self-employed, whether you qualify for a discount, the type of lender, and the specific lender. "Type of lender" is on that list. A number for how much the type moves the rate is not.</p>
    <p>Switching after you have signed can cost a prepayment penalty. FCAC says that on the pre-approval page, and the cost of leaving is the <a href="/blog/mortgage-prepayment-penalty-ird-canada/">penalty guide</a>. The moment to compare a bank and a brokerage is before the contract, while the penalty has not started. A pre-approval can hold a rate for a lender-specific length. This page does not restate that length. The <a href="/blog/mortgage-pre-approval-canada/">pre-approval guide</a> does, from FCAC's own range.</p>

    <h2 id="compare">How should a broker quote be compared with a bank quote?</h2>
    <p>On the contract terms that change the cost if you leave, pay extra, or need a different rate, not on the coupon alone. The <a href="${CHOOSE}">Financial Consumer Agency of Canada</a> says the term is the length of the contract, and that terms may run from a few months to five years or longer. The term changes the rate, the penalty if you break early, and how soon you renew. Fixed, variable, and hybrid are different products. FCAC says a hybrid, with part fixed and part variable, may be harder to transfer to another lender because the portions can have different terms. Open mortgages usually cost more in rate and let you pay the loan off. Closed mortgages usually cost less and limit extra payments. The limit is the prepayment privilege, it varies by lender, and not every closed mortgage has one.</p>
    <p>Portability is a feature, not a courtesy. FCAC says a portable mortgage lets you transfer the balance, the interest rate, and the terms if you sell to buy another home. You look at it when the current features are favourable or when you want to avoid a penalty for breaking early. If the new home costs less than the mortgage, you may still pay a prepayment penalty. If you need to borrow more, you ask the lender what happens to the rate. The lender-by-lender version of that question is the <a href="/blog/mortgage-porting-canada/">porting guide</a>. An assumable mortgage is a different feature: someone else takes over your loan and the property, on the same terms, if the lender approves. FCAC says assumption is typically available on most fixed-rate mortgages and not on variable-rate mortgages or home equity lines of credit. In some provinces the seller can remain liable. That is not porting.</p>
    <p>The charge on title is the other silent term. A standard charge secures the mortgage. A collateral charge can secure more than one loan with that lender, and the lender may register it for more than the amount you are borrowing, so later borrowing does not need a new registration. FCAC says that higher registration lets you borrow more later with the same lender without paying to discharge the mortgage and register a new one. What it costs to move a collateral charge to a different lender is not printed on that page. The renewal rules for a straight switch sit in the <a href="/blog/mortgage-renewal-strategy-canada/">renewal guide</a>. Fixed versus variable, including why the penalty often differs, is the <a href="/blog/fixed-vs-variable-mortgage-canada/">fixed versus variable page</a>. Neither of those pages tells you whether the person across the table is paid by you or by the lender. This one does.</p>
    <p>Cash back is an optional feature FCAC flags because it can raise the interest rate, and the lender may demand some or all of it back if you break the term. A higher coupon with cash in hand is not automatically worse than a lower coupon without it. It is a different contract. Price the repayment of the cash back inside the penalty, not as free money. Optional life, illness, or disability coverage on the mortgage is also separate from default insurance. FCAC says you do not have to buy it for the lender to approve the loan. The <a href="/blog/canadian-mortgage-guide/">Canadian mortgage guide</a> is the map of the contract. This page stops at who is offering it.</p>

    <h2 id="ask">What should you ask a brokerage, and what should you ask a bank?</h2>
    <p>Ask the questions the regulator already requires the brokerage to be able to answer, and ask the bank the matching questions about its own contract. The table is this page's checklist. It is not a score, and it does not rank a channel. Every cell is a duty or a comparison point from a page linked in the row.</p>

    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> a question checklist that puts Ontario's written fee and lender-concentration disclosures beside British Columbia's licence rule and FCAC's list of what to compare on a quote: term, penalty method, prepayment privilege, portability, and whether the charge is standard or collateral.</p>

    <div class="table-wrapper">
        <table>
            <caption>Questions drawn from FCAC, Ontario's standards-of-practice regulation, and British Columbia's Mortgage Services Act. The table does not contain a rate, a commission percent, or a fee. Dated to the pages read for this article on December 14, 2026.</caption>
            <thead>
                <tr><th>Ask this</th><th>From a brokerage</th><th>From a bank's own channel</th></tr>
            </thead>
            <tbody>
                <tr><td>Who are you acting for?</td><td>Ontario section 18: a written statement of whether the brokerage represents the lender, the borrower, or both, and when. The duty drops if the brokerage is itself the lender.</td><td>The quote is that bank's own product unless the bank says another lender is involved.</td></tr>
                <tr><td>Who pays you on this file?</td><td>FCAC: generally no fee to you, and usually a commission from the lender. Ontario section 21: that fact in writing, including who pays, how the amount is calculated, and any incentive to the individual broker or agent. You acknowledge it in writing.</td><td>You pay the bank interest and any fees in the commitment. The pages read here do not print a commission paid to the employee who takes the application.</td></tr>
                <tr><td>How concentrated is the lender list?</td><td><a href="${ON}">Ontario's standards regulation</a>, section 19: the number of lenders the brokerage represented last fiscal year, and whether it was itself a lender. On request, whether it or any one lender was more than 50 per cent of the mortgages and renewals it completed.</td><td>The list has one name, unless you walk into another bank. FCAC says some products exist only at the branch and some exist only through brokers.</td></tr>
                <tr><td>Are you licensed for this work?</td><td>Ontario section 8: on request, the brokerage's licence number and the name and number of the broker or agent on the file. British Columbia section 3: a licence is required to provide mortgage services for remuneration, unless an exemption applies. Section 5: an unlicensed person who was required to be licensed cannot sue for the remuneration.</td><td>Confirm you are dealing with the bank, not with a brokerage that happens to sit in a bank building. This article does not print a federal licence number for a bank mortgage officer.</td></tr>
                <tr><td>What happens if you sell or break the term?</td><td>Ask for portability, the prepayment privilege, and the penalty method in the commitment, not in the rate email. FCAC says privileges vary and a closed mortgage can carry a penalty. The porting page has the lender windows that are actually printed.</td><td>The same three items, on that bank's contract. A lower rate with a posted-rate penalty can cost more if you leave. The penalty guide shows the mechanism. It does not quote today's discount.</td></tr>
                <tr><td>What is registered on title?</td><td>Ask whether the charge is standard or collateral, and for how much. FCAC says a collateral charge can be registered above the amount borrowed and can secure more than the mortgage.</td><td>The same question. FCAC says a higher collateral registration lets you borrow more later with that lender without a new registration.</td></tr>
            </tbody>
        </table>
    </div>

    <div class="warning-box">
        <strong>Three mix-ups that make the comparison meaningless:</strong>
        <p>Treating a broker's rate as a discount off the bank's rate, when no official page prints that gap. Treating "licensed" in one province as a licence in another, when the council of regulators says the requirements differ. Treating the BC consumer page's reference to the Mortgage Brokers Act as the current statute, when the King's Printer marks that Act repealed effective October 13, 2026.</p>
    </div>

    <p>Take the written disclosure home before you sign. In Ontario the acknowledgement is part of the fee section, so a verbal "the lender pays us" is not the disclosure the regulation describes. In British Columbia, a missing disclosure statement does not, by itself, void the mortgage. That is section 7. It is a reason to slow down, not a reason to skip the paper. If the file is a private or syndicated mortgage, the regulation has extra duties this page does not walk through. Those files are not a bank's posted five-year term. Get a lawyer on the mortgage before you waive conditions. That is a recommendation to you. It is not a claim that a lawyer reviewed this article.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>Does the borrower pay the mortgage broker?</h3>
    <p>Generally, no. The Financial Consumer Agency of Canada says brokers generally do not charge fees and usually receive a commission from the lender. Ontario still requires a written disclosure if a fee or other remuneration is or may be paid by someone else, including how it is calculated. A brokerage can be outside that "generally." Read the disclosure. No percent is printed on the pages used here.</p>

    <h3>Does a broker see every lender's rates?</h3>
    <p>No. FCAC says brokers do not all have access to the same lenders, and that some lenders sell only directly while some products exist only through brokers. Ask which lenders the brokerage used in the last year. In Ontario you can also ask whether any one lender was more than 50 per cent of the mortgages and renewals the brokerage completed.</p>

    <h3>Is a bank employee a mortgage broker?</h3>
    <p>Not on FCAC's description of the direct channel. The bank lends its own money. A brokerage arranges a lender. British Columbia exempts savings institutions and their employees for services provided on behalf of that institution, and the Act as read here does not define "savings institution." Do not treat that exemption as a finding that every bank officer is, or is not, a licensee. Ask who the lender is.</p>

    <h3>Which statute regulates brokers in British Columbia now?</h3>
    <p>The Mortgage Services Act, current to November 24, 2026, is the statute that contains the licence requirement. The former Mortgage Brokers Act is marked repealed effective October 13, 2026. The BCFSA consumer page still names the repealed Act. Use the register, and read the statute, before you rely on the older name.</p>

    <h3>Does a lower rate from a broker always win?</h3>
    <p>Not as a rule anyone official has printed. FCAC tells you to shop, and it lists the term, the penalty, the prepayment privilege, portability, and the type of charge as part of the choice. A cheaper coupon with a collateral charge and a posted-rate penalty is a different product from a slightly higher coupon you can leave. No page read for this article states a typical gap in percentage points.</p>

    <h3>Can you get a pre-approval from both?</h3>
    <p>FCAC says you can go to lenders and to brokers, and that talking to several lenders is how you compare. Each one may look at your credit. The pages read here do not print a limit on how many checks you may have. Keep the expiry, the rate, and the lender list side by side. Do not sign until you have chosen, because breaking the contract later can mean a penalty.</p>

    <h3>Where do Quebec and Alberta fit?</h3>
    <p>This page does not say. The regulators' council says the requirements differ by province, and the pages opened for the disclosure rules were Ontario's regulation and British Columbia's statute, plus the federal consumer pages. Confirm the licence with the regulator where the property and the brokerage are. Do not copy Ontario's 50 per cent test into another province.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PRE}">Financial Consumer Agency of Canada: getting preapproved, including brokers, commissions, and lender types</a>, reviewed December 14, 2026</li>
        <li><a href="${CHOOSE}">Financial Consumer Agency of Canada: choosing a mortgage, including portability, penalties, privileges, and charges</a>, reviewed December 14, 2026</li>
        <li><a href="${ON}">Ontario O. Reg. 188/08, Mortgage Brokerages: Standards of Practice, under the Mortgage Brokerages, Lenders and Administrators Act, 2006</a>, reviewed December 14, 2026</li>
        <li><a href="${MSA}">British Columbia Mortgage Services Act, SBC 2022, chapter 27</a>, reviewed December 14, 2026</li>
        <li><a href="${OLD}">British Columbia Mortgage Brokers Act, RSBC 1996, chapter 313, repeal note</a>, reviewed December 14, 2026</li>
        <li><a href="${BCFSA}">BC Financial Services Authority: mortgage brokers for the public</a>, reviewed December 14, 2026</li>
        <li><a href="${MBRCC}">Mortgage Broker Regulators' Council of Canada: working with a mortgage broker</a>, reviewed December 14, 2026</li>
        <li><a href="${FSRA}">Financial Services Regulatory Authority of Ontario: mortgage brokering for consumers</a>, reviewed December 14, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/mortgage-pre-approval-canada/">Mortgage pre-approval: what the letter locks</a></li>
        <li><a href="/blog/mortgage-porting-canada/">Porting a mortgage when you move</a></li>
        <li><a href="/blog/fixed-vs-variable-mortgage-canada/">Fixed versus variable</a></li>
        <li><a href="/blog/mortgage-prepayment-penalty-ird-canada/">Prepayment penalties and the interest-rate differential</a></li>
        <li><a href="/blog/mortgage-renewal-strategy-canada/">Renewing or switching at the end of the term</a></li>
        <li><a href="/blog/canadian-mortgage-guide/">The Canadian mortgage guide</a></li>
        <li><a href="/blog/cmhc-mortgage-insurance-canada/">CMHC mortgage insurance</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The channel changes the menu. It does not change whether the interest is deductible.</strong></p>
        <p>Interest on the home you live in is not a carrying charge. Interest on money borrowed to invest can be. The Canadian Tax Guide is the filing side of that distinction.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const mortgageBrokerVsBankCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'mortgages-renewal',
  slug: 'mortgage-broker-vs-bank-canada',
  title: 'Mortgage Broker vs Bank in Canada: Who Pays Whom, Rates and What to Ask',
  excerpt:
    'A Canadian mortgage broker usually takes a commission from the lender, not a fee from you. Ontario requires that in writing. A bank quote is one lender’s products.',
  content,
});
