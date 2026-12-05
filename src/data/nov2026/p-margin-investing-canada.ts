import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/investing/brokerages-platforms/';
const BORROW = 'https://www.ciro.ca/office-investor/understanding-risk/risk-borrowing-invest';
const RULES = 'https://www.ciro.ca/rules-and-enforcement/dealer-member-rules';
const PDF = 'https://www.ciro.ca/sites/default/files/2026-08/IDPC-Rules-081126-EN.pdf';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-6-interest/income-tax-folio-s3-f6-c1-interest-deductibility.html';
const CIPF = 'https://www.cipf.ca/cipf-coverage/about-cipf-coverage';

const disclaimer = `General education, not investment, tax or legal advice. Margin-account duties, the good-standing test and the equity margin rates are from the Investment Dealer and Partially Consolidated Rules PDF, cover date August 11, 2026, linked from CIRO's Dealer Member Rules page and read December 5, 2026. The borrowing-risk page is CIRO's Office of the Investor page of the same day. Line 22100 is the Canada Revenue Agency page dated 2026-01-20 on the page itself. Folio S3-F6-C1 is the CRA chapter dated 2024-08-08 on the page itself. CIPF limits are from CIPF's About CIPF Coverage page, read December 5, 2026. The share count of 100, the prices of $20 and $12, the market values of $2,000 and $1,200, the loan values of $1,000 and $600, and the shortfall of $400 are a labelled example that applies the 50% client rate. The $10,000 principal, the 8% rate, the $800 of interest, the 30% marginal rate and the $560 after-tax cost are a second labelled example. Neither rate is a brokerage quote. A dealer may require more margin than the rule's minimum. Confirm the current rule PDF, the line 22100 page and your account agreement.`;

const content = `<div class="container">

    <div class="hook">
        A margin account lets a dealer lend you part of the purchase price of a security. <span class="highlight">The loan stays in the account, and the dealer can sell your securities if the equity is no longer enough</span>. The minimums are CIRO's, and whether the interest is deductible is the CRA's. Both belong in the <a href="${HUB}">brokerages and platforms hub</a>.
    </div>

    <p>A margin account is borrowing to invest, which <a href="${BORROW}">CIRO</a> also calls leveraging. For a listed equity eligible for margin, priced at $2.00 or more and not on the reduced-margin list, the client minimum in the August 11, 2026 rules is 50% of market value. Interest paid to try to earn interest or dividends can go on line 22100. Interest on money borrowed to contribute to a TFSA, an RRSP or an FHSA cannot.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Section 3246 says that, in deciding whether to allow margin trading, the dealer must make sure the client knows the risks and benefits. <a href="${PDF}">Section 3247</a> says that before the account opens, the dealer must deliver a margin agreement and get it signed. The agreement has to describe the duty to maintain adequate margin, the duty to pay interest on debit balances, and the dealer's right to sell assets in the account.</li>
            <li>Loan value of a long position is generally 100% minus the applicable margin rate, times the positive market value, on section 5113. Where that loan value is a net positive, the account is in good standing only if the debit is no larger than that amount. If you do not deposit the shortfall, section 5111 says the dealer still has to cover it in its own capital calculation. Those sections do not print a universal number of days to meet the call.</li>
            <li>Client long positions of $2.00 or more that qualify for the reduced-margin list are margined at 30%. Other client long positions of $2.00 or more, for Canada and United States equities eligible for margin, are margined at 50%. Dealer inventory on the reduced-margin list is 25%, which is not the client rate.</li>
            <li><a href="${LINE}">Line 22100</a> is where you claim most interest paid on money borrowed to try to earn investment income such as interest and dividends. The same page says you cannot claim the interest if the only earnings the investment can produce are capital gains, and you cannot claim interest on money borrowed to contribute to an RRSP, a TFSA, an FHSA or the other registered plans it lists.</li>
            <li><a href="${CIPF}">CIPF</a> groups margin accounts with cash accounts, TFSAs and FHSAs in one $1 million general-account limit. It covers missing property if the member firm fails. It does not cover a drop in the value of the securities.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a margin account is</a></li>
            <li><a href="#call">When the account is short</a></li>
            <li><a href="#rates">The equity margin rates</a></li>
            <li><a href="#example">A labelled shortfall</a></li>
            <li><a href="#deduct">When the interest is deductible</a></li>
            <li><a href="#after-tax">A labelled after-tax cost</a></li>
            <li><a href="#cipf">What CIPF covers</a></li>
            <li><a href="#risks">The risks CIRO names</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">How does a margin account work in Canada?</h2>
    <p>It is an account in which the dealer lends against your securities so you can hold a larger position than your cash alone would buy. CIRO's <a href="${BORROW}">risk-of-borrowing page</a> describes borrowing to invest, also called leveraging or margin investing, as using borrowed funds to buy investments in the hope that the return exceeds the cost of borrowing. The page tells you to understand the interest rate, how interest is calculated, and the other risks and conditions. It does not print a sample rate. A rate on a brokerage site is that firm's rate on the day you read it. This article does not quote one.</p>
    <p>The legal minimums live in the <a href="${PDF}">Investment Dealer and Partially Consolidated Rules</a>, the PDF linked from the <a href="${RULES}">Dealer Member Rules page</a>. The copy read for this article is dated August 11, 2026 on its cover. Section 5110, inside Rule 5100, says the purposes of margin requirements are to ensure the maximum leverage extended to clients is appropriate, and to set the base line market and credit risk a dealer must meet when it lends in a client account or trades for its own account. Section 5111 says the dealer must obtain from each client, and maintain, the minimum margin the rules prescribe, and must do the same for its own inventory. If the client has not provided the margin, the dealer must put up the shortfall itself and count that amount as client-account margin in its risk-adjusted capital. In Rules 5200 through 5900, unless a section says otherwise, the rates are a percentage of the market value of the position.</p>
    <p>Opening the account is not a click on a larger buying-power number. Section 3246 says that in deciding whether to let a client trade on margin, the dealer must make sure the client is aware of the risks and benefits. Section 3247 says that before the account opens, the dealer must deliver a margin account agreement and obtain a signed copy. The agreement must describe, at a minimum, the client's obligation to pay the indebtedness and to maintain adequate margin, the obligation to pay interest on debit balances, the dealer's right to raise money on and pledge the assets, how far the dealer may use free credit balances, the dealer's right to sell assets and to buy in short sales, what notice is required if the client must have notice and what the client must do to remedy a deficiency, and how far securities in the account may be used for someone else's short sale. Those are contract terms the rule requires the agreement to contain. The interest rate itself is not in the rule.</p>
    <p>A cash account at the same firm is a different container. The comparison of firms, transfers and CIPF membership is <a href="/blog/best-online-brokerages-canada/">choosing an online brokerage</a> and <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF compared with CDIC</a>. Borrowing against the house instead of against the securities is a different loan, covered in <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC strategies</a> and, where the mortgage itself is readvanced, in <a href="/blog/smith-maneuver-canada-steps-risks/">the Smith Manoeuvre</a>. This page is the securities loan inside a dealer account.</p>

    <h2 id="call">When is a margin account no longer in good standing?</h2>
    <p>When the cash debit is larger than the account's loan value, on <a href="${PDF}">section 5113</a>. The loan value of a long position is generally 100% minus the applicable margin rate, times the positive market value. The loan value of a short position is generally 100% plus the margin rate, times the negative market value. Positive and negative loan values are added up. If the total is a net positive loan value, the client may have a debit no larger than that amount and still be in good standing. If the total is a net negative loan value, the cash balance must be a credit at least as large as that negative amount. If the client does not bring the account into good standing by depositing the required margin, section 5111 applies: the dealer provides the shortfall for its own capital test.</p>
    <p>That deposit is what people call a margin call. The equity rules use "good standing" and "depositing the required amount of margin." Section 3247, in the agreement, uses the idea of a deficiency the client must remedy if the agreement requires prior notice, and it requires the agreement to set out the dealer's right to sell. Section 3818 requires the dealer to keep a record of margin calls, whether the call was in writing, by telephone or another means. None of those sections prints a single number of days that every firm must give you. A deadline in your agreement is the firm's term. This article does not invent one, and it does not treat "not published" as zero days or as three days.</p>
    <p>Section 5114 says that if you are in debt to the dealer, the securities the dealer holds for you, up to an amount that reasonably covers the margin debt, are collateral for that debt. The borrowing page's plain-language version of the same risk is that you still have to repay the loan plus interest whether the investments made money or not, that you may have to sell other assets to do it, and that if the home was the security you may lose the home. A margin shortfall inside a brokerage account and a loan secured by a house are different contracts. The page lists both kinds of borrowing. Do not assume a securities margin call is limited to the shares in the account if the agreement you signed says otherwise. Read the clause the rule requires, the one about selling assets and remedying a deficiency.</p>

    <h2 id="rates">What margin does CIRO require on stocks?</h2>
    <p>For equity securities that use the basic margin approach, <a href="${PDF}">section 5310</a> sets the minimum dealer-inventory rate and the minimum client-account rate. Section 5311 says Canada and United States listed equities eligible for margin, and Canada and United States unlisted equities eligible for margin, use those basic rates. The client column below is the one that applies to your account. The dealer column is what the firm posts on its own inventory, and it is lower only on the reduced-margin list.</p>
    <table>
        <caption>Client long positions under section 5310, for securities eligible for the basic margin approach. August 11, 2026 PDF.</caption>
        <thead>
            <tr>
                <th>Market value per share</th>
                <th>Minimum client margin</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>$2.00 or more, and on CIRO's List of Securities Eligible for Reduced Margin</td>
                <td>30% of market value. Dealer inventory on that same list is 25%, not 30%</td>
            </tr>
            <tr>
                <td>Any other position of $2.00 or more</td>
                <td>50%</td>
            </tr>
            <tr>
                <td>$1.75 to $1.99</td>
                <td>60%</td>
            </tr>
            <tr>
                <td>$1.50 to $1.74</td>
                <td>80%</td>
            </tr>
            <tr>
                <td>Below $1.50</td>
                <td>100%</td>
            </tr>
        </tbody>
    </table>
    <p>Short positions in section 5310 use the same 30%, 50%, 60% and 80% bands down through $1.50. From $0.25 to $1.49 the short minimum is 100%. Below $0.25 the short minimum is $0.25 per share, which can be more than the share price. This article's worked example is a long position, not a short.</p>
    <p>A few rates sit outside that table. Foreign listed equities eligible for margin are 50% for both inventory and client accounts, under section 5312. Government-guaranteed equity securities are 25%, under section 5313. Equities that are not eligible for margin under the sections the rule lists are 100% on long positions at every price, under section 5315. The reduced-margin list is a separate CIRO schedule. This article does not restate which names are on it. If your stock is not on that list, do not apply the 30% client rate.</p>
    <p>Index participation units and qualifying baskets of index securities use section 5360, not the common-share table. The margin is the greater of a floating rate, which CIRO calculates from a regulatory margin interval, and a floor. Subsection 5360(2) sets the floor for an unhedged position at 10.00% for a broad-based index, as subsection 5130(10) defines that term, and 15.00% for a sector index. The same subsection sets tracking-error floors of 2.00% and 3.00% for certain offset strategies. The floating rate can be higher than the floor. The floating list is its own schedule, and this article does not copy it. An all-in-one equity ETF is not automatically a position at the broad-index floor because you hope it is broad. The unit has to be an index participation unit, and the rate used is the greater of the floating rate and the floor.</p>
    <p>These are minimums the dealer must obtain. Your agreement can require more. Nothing in the sections read for this article publishes a house surplus, such as an extra percentage on top of 50%, that every firm adds. If the screen shows a higher requirement than the table, the screen is the firm's add-on and the table is still the regulatory floor.</p>

    <h2 id="example">What does a labelled margin shortfall look like?</h2>
    <p class="did-you-know" data-info-gain>Example: 100 shares at $20 are worth $2,000. At the 50% client rate for a listed equity of $2.00 or more that is not on the reduced-margin list, loan value is $1,000. If the debit stays $1,000 and the price falls to $12, loan value falls to $600 and the shortfall is $400.</p>
    <p>The 50% rate is the rule, from section 5310, for that category of long position. The share count and the two prices are made up so the arithmetic has an input. The account is assumed to hold only this long position and a debit equal to the opening loan value, which is the fullest loan section 5113 allows while the account is still in good standing. No commission, no interest accrual and no other position is included. A real account with those extras will not match the cells.</p>
    <table>
        <caption>Example only. One long position. Client margin rate 50%, from the table above. Prices are not quotes.</caption>
        <thead>
            <tr>
                <th>Example step</th>
                <th>Amount</th>
            </tr>
        </thead>
        <tbody>
            <tr class="example-box"><td>Example: 100 shares at $20</td><td>Market value $2,000</td></tr>
            <tr class="example-box"><td>Example: loan value at 50%</td><td>$1,000, which is 100% minus 50%, times $2,000</td></tr>
            <tr class="example-box"><td>Example: debit taken at the open</td><td>$1,000, equal to that loan value</td></tr>
            <tr class="example-box"><td>Example: price falls to $12</td><td>Market value $1,200</td></tr>
            <tr class="example-box"><td>Example: new loan value at 50%</td><td>$600</td></tr>
            <tr class="example-box"><td>Example: debit unchanged</td><td>$1,000, which is larger than $600</td></tr>
            <tr class="example-box"><td>Example: deposit to restore good standing</td><td>$400</td></tr>
        </tbody>
    </table>
    <p>Example: the last row is the difference between the unchanged debit and the new loan value. Depositing it brings the debit down to the loan value. Selling shares would change both the market value and, after the sale, the debit. The rule does not pick which remedy you use. It says the account is not in good standing until the required margin is there, and that if you do not deposit it the dealer must cover the shortfall in its capital calculation. The agreement, not the good-standing section, is where the firm writes how quickly it will sell. A price drop of this shape on a half-loan is the reason the borrowing page says losses are larger than if you had invested only your own money.</p>

    <h2 id="deduct">When is margin interest deductible?</h2>
    <p>Most interest you paid on money you borrowed and used to try to earn investment income, such as interest and dividends, is claimed on <a href="${LINE}">line 22100</a>. The same page says that if the only earnings the investment can produce are capital gains, you cannot claim the interest. A stock that pays no dividend, and that the facts show can produce only a gain on sale, fails that sentence. A stock that pays a dividend is in the group the page describes as interest or dividends. The page does not print a minimum dividend yield. It says "such as interest and dividends," and it refuses the claim when capital gains are the only earnings the investment can produce.</p>
    <p>The same page lists interest you cannot deduct on line 22100. The list includes interest on money borrowed to contribute to an RRSP, a deferred profit-sharing plan, a pooled registered pension plan, a registered pension plan, a retirement compensation arrangement, a net income stabilization account, a specified pension plan, an RESP, an RDSP, a TFSA or an FHSA. Borrowing to put the money into those accounts is the refused use. The page does not say the refusal depends on your tax bracket. It is a refusal of the deduction, not a smaller deduction.</p>
    <p>A margin debit in a taxable account, used to buy securities that can pay interest or dividends, is the use the first sentence describes. A margin debit used to fund a TFSA contribution is the use the second sentence refuses. The container matters because the use of the borrowed money matters. <a href="${FOLIO}">Folio S3-F6-C1</a> is the longer version of that test. The folio says interest is deductible when it is on borrowed money used for the purpose of earning income from a business or property, and that whether the purpose test is met is a question of fact. It quotes the Supreme Court of Canada in Ludco for that test: whether, considering all the circumstances, the taxpayer had a reasonable expectation of income when the investment was made. The same case, as the folio quotes it, treats income as income generally, an amount that would come into income for tax purposes, not just net income.</p>
    <p>The folio's tracing discussion quotes Bronfman Trust for the requirement to trace the borrowed funds to a specific eligible use, with the onus on the taxpayer. It quotes Singleton for the point that the issue is the direct use of the borrowed funds, and that a sequence of transactions is not collapsed into one simultaneous transaction. Current use is the use that counts. If you later sell the investment and spend the proceeds on a personal bill, that direct-use discussion is the reason the deduction can stop even though the debit is still sitting in the margin account. This article does not restate the folio's exceptions for corporate share redemptions and employee loans. Those are not a retail margin account.</p>
    <p>Two further limits sit in the folio and are easy to miss on the line 22100 summary. The amount has to be paid in the year or payable in respect of the year, depending on the method you regularly follow, under a legal obligation to pay interest. And the deductible amount is the lesser of the actual interest and a reasonable amount. The folio says a rate set in an arm's-length market of lenders and borrowers is generally reasonable, citing Shell. A brokerage margin rate you actually pay is the actual amount. Whether it is reasonable is the folio's test, not a percentage this article is inventing.</p>
    <p>The line 22100 page also says you claim the total carrying charges and interest on that line, and that if you have both Canadian and foreign investment income you complete the chart for line 22100 in the Federal Worksheet. Keep the statements. The page says the CRA may ask for them. Brokerage commissions on buying and selling are not line 22100. The page says to use those costs in the capital gain or loss instead, and it points to Guide T4037. How capital gains and losses work on a disposition is <a href="/blog/capital-loss-carryforward-canada/">capital losses carried back and forward</a>. Interest income once you earn it, as opposed to the interest you pay to borrow, is a different line. The account you hold the shares in still decides whether the dividend is taxed to you at all. A TFSA hides the dividend and, on the line 22100 page, also refuses the interest deduction on money borrowed to contribute. That pairing is why a margin loan and a TFSA contribution do not belong in the same sentence as a tax saving.</p>

    <h2 id="after-tax">What does a labelled after-tax interest cost look like?</h2>
    <p>Example: $10,000 borrowed for a year at an example rate of 8% costs $800 of interest. At an example marginal rate of 30%, the after-tax cost is $560 if the $800 is deductible, and it stays $800 if it is not. The 8% and the 30% are labels for the arithmetic. They are not a brokerage rate and not a combined federal and provincial bracket.</p>
    <p>Example: the deductible path is the interest multiplied by one minus the example marginal rate, which is the smaller dollar figure in the sentence above. That cost exists only if line 22100 actually allows the claim, which depends on the use tests above, and only at that example marginal rate. A higher bracket would make the after-tax cost smaller. A lower bracket would make it larger. This article does not look up a province's brackets for the example, so it does not pretend the labelled marginal rate is Ontario's or British Columbia's rate for any income.</p>
    <p>The refused path is the full interest with no deduction. That is the line 22100 result the page describes for money borrowed to contribute to a TFSA, an RRSP or an FHSA. The investments inside those accounts can still grow. The interest on the loan is not the thing the page lets you deduct. The gap between the two example costs is the whole tax difference in this illustration. It is not a reason, by itself, to borrow. The borrowing page's point is that you repay the loan plus interest even when the investment loses money. A deduction reduces the interest. It does not repay principal, and it does not fill a margin shortfall.</p>

    <h2 id="cipf">Does CIPF cover a margin account?</h2>
    <p>It covers missing property if a CIPF member firm becomes insolvent and fails to return property it held for you, within the limits on the <a href="${CIPF}">About CIPF Coverage page</a>. For an individual, the limits are generally $1 million for all general accounts combined, and the page's own examples of general accounts are cash accounts, margin accounts, TFSAs and FHSAs, plus $1 million for all registered retirement accounts combined, such as RRSPs, RRIFs and LIFs, plus $1 million for all RESPs combined where you are the subscriber. A margin account sits in the general bucket with the cash account and the TFSA. It does not get a fourth $1 million because it is a margin account. A debit in the margin account is a debt you owe. The page's protection is about property that is missing, not about cancelling that debt.</p>
    <p>The page says CIPF does not cover a drop in the value of your investments for any reason, unsuitable investments, misrepresentations, poor advice, or the insolvency of the company that issued the security. The worked shortfall of a falling share price, further up this page, is a market move. CIPF's own example makes the same cut: if shares were bought at $50 and are worth $30 on the insolvency date, CIPF's objective is to return the shares, and if the shares are missing the compensation uses the insolvency-date value, $30 in that example, not the $50 you paid. A margin call caused by a price drop is not an insolvency claim.</p>
    <p>Claims must be filed within 180 days of the insolvency date, on that page. Customers who do not qualify include anyone who materially contributed to the insolvency, directors and general partners, and some shareholders and limited partners with 5% or more. Crypto assets held by the firm are not covered. The page says the Coverage Policy governs if the website summary and the policy ever differ. The longer comparison of CIPF with bank deposit insurance is <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>. This page adds only the margin-account placement: it is a general account, and a price drop is outside the coverage.</p>

    <h2 id="risks">Which risks does CIRO tell you to weigh first?</h2>
    <p>The <a href="${BORROW}">borrowing page</a> says you should consider borrowing to invest only if you are comfortable with risk, comfortable taking on debt to buy investments that may go up or down, investing for the long term, and you have a stable income. It says you should not borrow to invest if you have a low tolerance for risk, you are investing for a short period, you intend to rely on the investment income to pay living expenses, or you intend to rely on that income to repay the loan. If the income stops or falls, you may not be able to pay the loan back.</p>
    <p>The same page says leveraged investments are more sensitive to market moves and that losses can build quickly. If the investments fall and you borrowed, the loss is larger than if you had used only your own money. You still repay the loan plus interest if the investments make nothing. You may have to sell other assets, or use money you had set aside for something else. If the home secured the loan, you may lose the home. Even a rising investment may fail to cover the cost of borrowing. The page's last line is that there is no sure thing, and that you should tell the advisor if you are investing with borrowed funds, including a bank loan, a line of credit or another third-party loan. A margin debit is one of those borrowed funds. Hiding it from the suitability conversation is the opposite of the question the page tells the advisor to ask, which includes loans outside the account.</p>
    <p>None of that is a forecast of a return you need to beat. The page does not print a hurdle rate. The after-tax example further up is an interest cost, not a required return on the shares. A bond or a GIC bought with cash, rather than with a margin debit, is a different risk again, compared in <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs and GICs</a>. Paying interest to own a cash-like holding is the case where the line 22100 page may allow the deduction, because the earnings are interest, and where the spread between the example borrowing rate and the interest you earn can still be negative. Deductible does not mean profitable.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is every stock margined at 50%?</h3>
    <p>No. For a client long position, 50% is the section 5310 rate for a basic-margin equity of $2.00 or more that is not on the reduced-margin list. The reduced-margin list is 30% for the client. Prices from $1.75 to $1.99 are 60%, prices from $1.50 to $1.74 are 80%, and prices below $1.50 are 100%. Foreign listed equities eligible for margin are 50% under section 5312. Equities that are not eligible are 100% long.</p>
    <h3>Does the dealer have to give you three days on a margin call?</h3>
    <p>The sections read for this article do not print a universal number of days. Section 5113 describes good standing and the deposit. Section 3247 says the agreement must set out any notice the client requires and the obligation to remedy a deficiency. The deadline, if there is one, is in that agreement.</p>
    <h3>Can you deduct margin interest inside a TFSA?</h3>
    <p>The line 22100 page says you cannot deduct interest on money borrowed to contribute to a TFSA, an RRSP, an FHSA or the other plans it lists. A taxable margin account used to try to earn interest or dividends is the use that page says you can claim. Capital-gains-only investments are refused on that page even in a taxable account.</p>
    <h3>Does a margin debit get its own CIPF limit?</h3>
    <p>No. CIPF puts margin accounts in the general-account group with cash accounts, TFSAs and FHSAs, generally $1 million combined. Registered retirement accounts are a separate $1 million. CIPF does not cover a fall in market value.</p>
    <h3>Is the interest rate in the CIRO rule?</h3>
    <p>No. Section 3247 requires the agreement to say you pay interest on debit balances. It does not set the rate. The borrowing page tells you to understand the rate and how it is calculated. The rate is the firm's. Folio S3-F6-C1 limits the deduction to a reasonable amount, and it does not print a ceiling percentage for a margin debit.</p>
    <h3>Do index ETFs use the 50% stock rate?</h3>
    <p>Not when they are index participation units under section 5360. Those use the greater of a floating rate and a floor. The unhedged floor is 10.00% for a broad-based index and 15.00% for a sector index. The floating rate is a separate CIRO schedule, and it can be higher than the floor. This article does not copy that schedule.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${PDF}">CIRO: Investment Dealer and Partially Consolidated Rules (PDF)</a>, reviewed December 5, 2026. Cover date August 11, 2026. Sections cited: 3246, 3247, 3818, 5110, 5111, 5113, 5114, 5130, 5310, 5311, 5312, 5313, 5315 and 5360.</li>
        <li><a href="${RULES}">CIRO: Dealer Member Rules</a>, reviewed December 5, 2026. The page links the PDF above.</li>
        <li><a href="${BORROW}">CIRO, Office of the Investor: Risk of borrowing to invest</a>, reviewed December 5, 2026.</li>
        <li><a href="${LINE}">Canada Revenue Agency: Line 22100, carrying charges and interest expenses</a>, reviewed December 5, 2026. Page date line 2026-01-20.</li>
        <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S3-F6-C1, Interest Deductibility</a>, reviewed December 5, 2026. Page date line 2024-08-08.</li>
        <li><a href="${CIPF}">Canadian Investor Protection Fund: About CIPF coverage</a>, reviewed December 5, 2026.</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC: which failure each one covers</a></li>
        <li><a href="/blog/best-online-brokerages-canada/">How to compare Canadian online brokerages</a></li>
        <li><a href="/blog/heloc-strategies-cra-clean-canada/">When HELOC interest is deductible</a></li>
        <li><a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs and GICs</a></li>
        <li><a href="/blog/capital-loss-carryforward-canada/">Capital losses carried back and forward</a></li>
        <li><a href="/blog/tfsa-contribution-optimization/">When to contribute to a TFSA</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A margin debit is a loan with a tax test attached.</strong></p>
        <p>The 2026 tax guide is the filing companion for carrying charges, capital gains and registered accounts. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a> &middot; <a href="/blog/heloc-strategies-cra-clean-canada/">HELOC interest and the direct-use test</a> &middot; <a href="/blog/best-online-brokerages-canada/">Comparing online brokerages</a> &middot; <a href="/blog/smith-maneuver-canada-steps-risks/">The Smith Manoeuvre</a> &middot; <a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs and GICs</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const marginInvestingCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'brokerages-platforms',
  slug: 'margin-investing-canada',
  title: 'Margin Accounts in Canada: How They Work and When Interest Is Deductible',
  excerpt:
    'CIRO’s August 11, 2026 rules set client margin on listed stocks, including 50% above $2 when the stock is not on the reduced-margin list. Line 22100 decides whether the interest is deductible.',
  content,
});
