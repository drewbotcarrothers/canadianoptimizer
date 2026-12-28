import { batchFooter, batchPost } from './types';

const D = '2026-12-28';
const HUB = '/category/real-estate/heloc-smith-manoeuvre/';
const FCAC_HELOC = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html';
const FCAC_EQUITY = 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/borrow-home-equity.html';
const FCAC_LOC = 'https://www.canada.ca/en/financial-consumer-agency/services/loans/loans-lines-credit.html';
const FCAC_RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/rights-lines-of-credit.html';

const disclaimer = 'General education, not mortgage, tax or legal advice. Fee categories, setup steps and disclosure rights come from the Financial Consumer Agency of Canada pages read December 28, 2026. Fee amounts are not published by FCAC and vary by lender, province and property, so this page does not quote dollar fees. Dollar amounts in the examples are illustrations of how to add up a fee list, not typical or quoted fees. Ask your lender, lawyer or notary for a written fee list before you apply or cancel.';

const content = `<div class="container">

    <div class="hook">
        A HELOC can cost money before you borrow a dollar and again when you close it, through appraisal, legal, title, administration and discharge fees. <span class="highlight">How those costs fit into a home equity plan is covered in the <a href="${HUB}">HELOC and Smith Manoeuvre hub</a>.</span>
    </div>

    <p>HELOC fees in Canada can include home appraisal fees, legal fees to register your home, title search fees, administration fees and monthly fees, according to the Financial Consumer Agency of Canada. If you cancel or transfer the HELOC, you may also pay cancellation, legal, administrative and discharge fees. FCAC does not publish standard amounts, so the practical step is to get each fee in writing and add them up before you compare offers.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${FCAC_HELOC}">FCAC</a> lists home appraisal fees, legal fees to register your home, title search fees, administration fees and monthly fees as possible HELOC costs.</li>
            <li>FCAC says you may also need to pay cancellation fees and discharge fees if you cancel your HELOC.</li>
            <li>Before cancelling or transferring a HELOC, FCAC says you must pay it off and close it, and you'll likely need to pay legal, administrative and discharge fees.</li>
            <li><a href="${FCAC_RIGHTS}">FCAC's line of credit rights page</a> says federally regulated lenders must disclose any non-interest fees charged on an annual basis and any other fees they may charge.</li>
            <li>Optional credit insurance is a separate cost, and FCAC says you don't need to purchase it for your lender to approve your HELOC.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: a fee checklist built from FCAC's HELOC and home equity pages, sorted into setup, ongoing and exit fees, plus a labelled worksheet that shows how to add a written fee list and compare it with the interest cost of the amount you plan to borrow.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#setup">What fees can you pay to set up a HELOC?</a></li>
            <li><a href="#ongoing">Are there ongoing HELOC fees?</a></li>
            <li><a href="#exit">What does it cost to cancel or transfer a HELOC?</a></li>
            <li><a href="#worksheet">Worksheet: adding up a fee list</a></li>
            <li><a href="#disclosure">What must the lender disclose about fees?</a></li>
            <li><a href="#insurance">Is optional credit insurance a fee?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="setup">What fees can you pay to set up a HELOC?</h2>
    <p>Setup fees can include appraisal, legal, title search and administration fees. <a href="${FCAC_HELOC}">FCAC's HELOC page</a> lists home appraisal fees, legal fees to register your home, title search fees to make sure there are no liens on your home, administration fees and monthly fees as examples of fees you may need to pay.</p>
    <p>These fees follow from the approval steps. FCAC says that before a lender approves your HELOC, you may need to provide proof of home ownership, provide your mortgage details, get a home appraisal, and use the services of a lawyer, or notary in Quebec, to register your home as collateral.</p>
    <p><a href="${FCAC_EQUITY}">FCAC's home equity page</a> lists appraisal fees, title search fees, title insurance fees and legal fees as administrative fees you may need to pay when borrowing on home equity. Title insurance appears on that list but not on the HELOC page's list, so ask whether your lender requires it.</p>

    <div class="table-wrapper">
        <table>
            <caption>HELOC fee categories named by FCAC, grouped by when they arise, reviewed December 28, 2026</caption>
            <thead>
                <tr><th>Stage</th><th>Fee</th><th>Why it arises</th></tr>
            </thead>
            <tbody>
                <tr><td>Setup</td><td>Home appraisal fee</td><td>The lender may use an appraisal to determine market value</td></tr>
                <tr><td>Setup</td><td>Legal fees to register your home</td><td>A lawyer or notary registers the home as collateral</td></tr>
                <tr><td>Setup</td><td>Title search fees</td><td>To make sure there are no liens on the home</td></tr>
                <tr><td>Setup</td><td>Title insurance fees</td><td>Listed by FCAC among home equity administrative fees</td></tr>
                <tr><td>Setup or ongoing</td><td>Administration fees</td><td>Lender charges for the account</td></tr>
                <tr><td>Ongoing</td><td>Monthly fees</td><td>Lender charges for the account</td></tr>
                <tr class="highlight-row"><td>Exit</td><td>Cancellation, discharge, legal and administrative fees</td><td>Closing or transferring the HELOC</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="ongoing">Are there ongoing HELOC fees?</h2>
    <p>There can be. FCAC lists administration fees and monthly fees among the fees you may need to pay for a HELOC. <a href="${FCAC_LOC}">FCAC's lines of credit page</a> says that to use some lines of credit, you may need to pay fees, such as a registration or an administration fee, and that depending on the product and financial institution, you may not need to pay set-up fees or annual administration fees.</p>
    <p>Ongoing fees matter most when the balance is small or unused. A monthly fee on a line you rarely use is a cost with no borrowing benefit. Ask whether any fee applies when the balance is zero.</p>
    <p>Interest is the main ongoing cost. FCAC says you only pay interest on the amount you borrow, and the lender charges interest as soon as you take money out. The rate mechanics are in the <a href="/blog/heloc-interest-rate-canada/">HELOC interest rate guide</a>.</p>

    <h2 id="exit">What does it cost to cancel or transfer a HELOC?</h2>
    <p>You may pay cancellation, discharge, legal and administrative fees. <a href="${FCAC_HELOC}">FCAC</a> says you may need to pay cancellation fees and discharge fees if you cancel your HELOC, and that before cancelling or transferring your HELOC, you must pay it off and close it, which will likely require legal, administrative and discharge fees.</p>
    <p>If you're transferring your HELOC, FCAC suggests asking your new lender if they cover any of the costs. FCAC also points readers to information on their province or territory's discharge process.</p>
    <p>Exit costs can matter when you switch lenders at renewal or sell the home. FCAC notes that if you sell your home, you must pay back your HELOC. The registration type can affect how easy it is to move, which is covered in <a href="/blog/collateral-charge-mortgage-canada/">collateral charge mortgages</a> and <a href="/blog/readvanceable-mortgage-canada/">readvanceable mortgages</a>.</p>

    <h2 id="worksheet">How do you add up HELOC fees before you apply?</h2>
    <p>Ask each lender for a written list of every fee, put each fee on its own line, and total the setup, ongoing and exit fees separately. The worksheet below is an illustration with made-up amounts. It shows the method, not typical fees.</p>

    <div class="example-box">
        <strong>Example: illustration worksheet with made-up fee amounts</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration appraisal fee</span><span>$300</span></div>
            <div class="line"><span>Illustration legal and registration fees</span><span>$800</span></div>
            <div class="line"><span>Illustration title search and title insurance</span><span>$250</span></div>
            <div class="line"><span>Illustration administration fee</span><span>$150</span></div>
            <div class="line total"><span>Illustration setup total</span><span>$1,500</span></div>
            <div class="line"><span>Illustration discharge and legal fees at exit</span><span>$400</span></div>
            <div class="line total"><span>Illustration setup plus exit</span><span>$1,900</span></div>
        </div>
        <p>Every amount here is made up for the illustration. Replace each line with the figure your lender, lawyer or notary gives you in writing. If a lender covers some costs, subtract those lines.</p>
    </div>

    <div class="table-wrapper">
        <table>
            <caption>Illustration only: the $1,900 illustration fee total compared with one year of interest on different borrowed amounts at an illustration rate of 5.45%</caption>
            <thead>
                <tr><th>Illustration amount borrowed for one year</th><th>Interest at 5.45%</th><th>Illustration fees as a share of the amount borrowed</th></tr>
            </thead>
            <tbody>
                <tr><td>$10,000</td><td>$545</td><td>19.0%</td></tr>
                <tr><td>$25,000</td><td>$1,362.50</td><td>7.6%</td></tr>
                <tr class="highlight-row"><td>$50,000</td><td>$2,725</td><td>3.8%</td></tr>
            </tbody>
        </table>
    </div>
    <p>In this illustration, the same $1,900 of fees is 19.0% of a $10,000 borrowing but 3.8% of a $50,000 borrowing. That is why fees weigh more on small or short-term borrowing. On the $10,000 line, the illustration fees are more than three times the $545 of one year's interest. Use your own written fees and your own planned amount.</p>

    <h2 id="disclosure">What must the lender disclose about fees?</h2>
    <p>A federally regulated lender must disclose fees in the credit agreement or disclosure statement. <a href="${FCAC_RIGHTS}">FCAC's line of credit rights page</a> says the information box must include any non-interest fees charged on an annual basis and any other fees they may charge and the dates they apply.</p>
    <p>The same page says the monthly statement must show the total interest and non-interest charges. Review statements for fees you did not expect, and ask the lender to explain any charge you don't recognize.</p>
    <p>FCAC also says banks must obtain your express consent before increasing the limit on your line of credit. If a limit increase comes with new fees, ask for them in writing before you consent.</p>

    <h2 id="insurance">Is optional credit insurance a fee?</h2>
    <p>It is an optional cost, not a required fee. <a href="${FCAC_HELOC}">FCAC</a> says your lender might offer optional credit insurance when you consent to get a HELOC, including life, illness and disability insurance, and that you don't need to purchase the insurance for your lender to approve your HELOC.</p>
    <p>FCAC adds that the coverage has important limits, and advises reading the policy carefully and asking questions before purchasing. <a href="${FCAC_LOC}">FCAC's lines of credit page</a> says the lender cannot insist that you buy insurance, and that the price may vary based on your age and the amount of your line of credit.</p>

    <ul class="checklist">
        <li>Ask for every setup fee in writing before the appraisal is ordered.</li>
        <li>Ask whether the lender pays any appraisal or legal costs.</li>
        <li>Ask whether monthly or annual fees apply when the balance is zero.</li>
        <li>Ask for the discharge and cancellation fees before you sign, not when you leave.</li>
        <li>If transferring, ask the new lender whether it covers discharge costs.</li>
        <li>Decide separately whether optional credit insurance is worth its price.</li>
    </ul>

    <h2>When should you get professional help?</h2>
    <p>Ask a lawyer or notary to explain registration and discharge costs in your province, and ask your lender for a written fee list. If you are comparing a HELOC with a refinance, include the fees on both sides. See <a href="/blog/refinance-mortgage-debt-consolidation-canada/">refinancing to consolidate debt</a> for refinance costs.</p>


    <h2 id="ask">What should you ask the lender for in writing?</h2>
    <p>Ask for every fee that applies to setup, ongoing use, and closing. <a href="${FCAC_HELOC}">FCAC</a> lists examples of HELOC fees that can include home appraisal fees, legal fees to register the home, title search fees, administration fees and monthly fees. It also lists cancellation fees and discharge fees if you cancel.</p>
    <p>Ask whether any fee is charged only if the application is approved, and whether any fee is refundable if you do not proceed. Ask who pays the lawyer or notary, and whether title insurance is part of the legal cost.</p>
    <p>FCAC says to ask your lender what fees apply. A verbal summary is easy to forget. A written list lets you compare two lenders on the same categories.</p>

    <h2 id="compare-fees">How do fees change the comparison between offers?</h2>
    <p>Add setup fees, expected ongoing fees over the time you expect to keep the HELOC, and the cost of closing it later. A lower interest margin can cost more overall if the fees are higher and the balance is modest or the HELOC is kept for a short time.</p>
    <p>Use your own written quotes. This page does not publish typical fee amounts, because FCAC names the fee categories but does not publish dollar amounts, and fees vary by lender, province and property.</p>
    <p>If you may switch lenders later, include discharge and transfer costs in the comparison now. <a href="${FCAC_HELOC}">FCAC</a> says that before cancelling or transferring a HELOC, you must pay it off and close it, and you will likely need to pay legal, administrative and discharge fees.</p>

    <h2 id="avoid">How can you avoid surprise HELOC fees?</h2>
    <p>Read the credit agreement and the fee disclosure before you sign. Check for a monthly fee, a fee for not using the line, and fees for statements, transfers or missed payments if the agreement lists them.</p>
    <p>FCAC says a financial institution may send electronic alerts when available credit falls below a certain amount, and that these alerts may help avoid fees. If your agreement charges a fee when the limit is exceeded, an alert can be useful, but the agreement is what sets the fee.</p>
    <p>Optional credit insurance is separate from setup fees. FCAC says you don't need to purchase the insurance for the lender to approve the HELOC, and that the coverage has important limits. Decide on insurance separately from the fee comparison.</p>
    <p>Keep copies of the fee list, the agreement and any later notices. If a fee appears that was not disclosed, ask the lender to explain it in writing and point to the agreement.</p>

    <h2>Frequently asked questions</h2>
    <h3>Are there fees to open a HELOC in Canada?</h3>
    <p>There can be. FCAC lists home appraisal fees, legal fees to register your home, title search fees and administration fees as examples.</p>
    <h3>Do I have to pay to close a HELOC?</h3>
    <p>You may. FCAC says you may need to pay cancellation fees and discharge fees if you cancel your HELOC, and that closing it will likely require legal, administrative and discharge fees.</p>
    <h3>Are there monthly HELOC fees?</h3>
    <p>Some lenders charge them. FCAC lists monthly fees among possible HELOC fees, and says that depending on the product and institution, you may not need to pay set-up or annual administration fees.</p>
    <h3>Does the lender have to tell me about fees?</h3>
    <p>Federally regulated lenders must disclose any non-interest fees charged on an annual basis and any other fees they may charge and the dates they apply, according to FCAC.</p>
    <h3>Do I need to buy credit insurance to get a HELOC?</h3>
    <p>No. FCAC says you don't need to purchase optional credit insurance for your lender to approve your HELOC.</p>
    <h3>Will a new lender cover transfer costs?</h3>
    <p>Possibly. FCAC suggests asking your new lender if they cover any of the costs when transferring your HELOC.</p>
    <h3>Do fees matter more for small HELOC balances?</h3>
    <p>Yes, in relative terms. Fixed fees are a larger share of a small amount borrowed, as the illustration worksheet shows.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC_HELOC}">Financial Consumer Agency of Canada: Home equity lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_EQUITY}">Financial Consumer Agency of Canada: Borrowing against home equity</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_LOC}">Financial Consumer Agency of Canada: Lines of credit</a>, reviewed December 28, 2026</li>
        <li><a href="${FCAC_RIGHTS}">Financial Consumer Agency of Canada: Lines of credit, know your rights</a>, reviewed December 28, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/heloc-borrowing-limit-canada/">HELOC borrowing limits: the 65% cap and equity rules</a></li>
        <li><a href="/blog/heloc-interest-rate-canada/">HELOC interest rates: prime, margin and payments</a></li>
        <li><a href="/blog/heloc-vs-second-mortgage-canada/">HELOC vs second mortgage</a></li>
        <li><a href="/blog/interest-only-heloc-payments-canada/">Interest-only HELOC payments</a></li>
        <li><a href="/blog/collateral-charge-mortgage-canada/">Collateral charge mortgages</a></li>
        <li><a href="/blog/readvanceable-mortgage-canada/">Readvanceable mortgages</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Fees decide the cost of opening and closing the line. The use of the money decides whether the interest is deductible.</strong></p>
        <p>The Canadian Tax Guide covers interest deductibility and the records behind it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${batchFooter(D, 'Real Estate', disclaimer)}

</div>`;

export const helocFeesCanadaPost = batchPost({
  date: D,
  category: 'Real Estate',
  categorySlug: 'real-estate',
  subcategory: 'heloc-smith-manoeuvre',
  slug: 'heloc-fees-canada',
  title: 'HELOC Fees in Canada: Appraisal, Legal, Monthly, and Discharge Costs',
  excerpt:
    'HELOC fees can include appraisal, legal, title search, administration, monthly and discharge fees. Use a written fee list and worksheet to compare offers.',
  content,
});
