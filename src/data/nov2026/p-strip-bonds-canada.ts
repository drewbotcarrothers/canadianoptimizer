import { batchFooter, batchPost } from './types';

const D = '2026-12-16';
const HUB = '/category/investing/fixed-income-cash/';
const CIRO = 'https://www.ciro.ca/sites/default/files/2024-05/Strip-bonds-and-strip-bond-packages-information-statement-en.pdf';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html';
const CIPF = 'https://www.cipf.ca/cipf-coverage/about-cipf-coverage';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';

const disclaimer = `General education, not investment or tax advice. Strip-bond definitions, commission ranges, the 5.5 percent and 6 percent price illustrations, and the description of annual notional interest are the Canadian Investment Regulatory Organization strip-bond information statement, read December 16, 2026. The $1,000 face-value multiple and the semi-annual coupon on a fixed-coupon Canada bond are Finance Canada's market-debt page, page date July 16, 2026. The $50 slip threshold, the 2025 reporting year, and the July 1, 2024 compound-investment example are the CRA line 12100 page, modified January 20, 2026. The $900 price, the three-year term, the 3.574417 percent rate, and the $32.17, $33.32, and $34.51 accruals are an illustration on this page, not a dealer quote and not a figure printed by CIRO or the CRA. CIPF limits are the CIPF coverage page. The $100,000 category limit, and the listing of stocks and bonds as products that are not eligible, are the CDIC what's-covered page. On December 16, 2026 the Justice Laws HTML for the Income Tax Act and the Income Tax Regulations returned a security check rather than the statute, so this page does not quote section text it could not open. Provincial tax is not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A strip bond pays nothing until it matures, and a taxable account can still owe tax on it every year. <span class="highlight">The discount is interest you may have to report before any cash arrives.</span> This page, in <a href="${HUB}">Bonds, GICs and cash</a>, is what a residual is, what a dealer markup does to the yield, and how that annual accrual compares with the cash you actually receive.
    </div>

    <p>A strip bond is a piece of a conventional bond, sold at a discount, that pays no coupon before maturity. The <a href="${CIRO}">CIRO strip-bond information statement</a> says dealer commissions on these trades generally run from $0.25 to $1.50 per $100 of maturity amount. In a taxable account, that statement records the Canada Revenue Agency's position that notional interest is included each year even though no cash is paid until maturity.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A strip is created by separating a bond into coupon pieces and a residual, the principal piece. Both are sold at a discount and pay face value at their own payment date.</li>
            <li>The <a href="${CIRO}">statement's own worked case</a> uses a before-commission yield of 5.5 percent, compounded semi-annually. A one-year strip costs $94.72 per $100 before a $0.25 commission and $94.97 after it. A 25-year strip at a $1.50 commission costs $27.26 per $100 after the commission, against $25.76 before it.</li>
            <li>The <a href="${CIRO}">same statement's volatility table</a>, at a worked yield of 6 percent, shows a five-year strip falling 4.73 percent when the yield rises to 7 percent, against 4.16 percent for a coupon bond of the same term. A 20-year strip falls 17.61 percent on that same move.</li>
            <li>Cash before maturity is none. The tax inclusion is not none. The statement says the accrual uses the rate that compounds the all-in purchase price, markup included, up to face value.</li>
            <li>The statement lists Government of Canada and provincial strips as qualified investments for an RRSP, a RRIF, an RESP, a DPSP, an RDSP, and a TFSA. It does not name the FHSA. A current strip yield is not published on the pages read for this article.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a strip is</a></li>
            <li><a href="#pieces">Coupon strip and residual</a></li>
            <li><a href="#price">Price and yield</a></li>
            <li><a href="#volatility">Why the price moves more</a></li>
            <li><a href="#markup">Dealer markup</a></li>
            <li><a href="#tax">Tax when no cash is paid</a></li>
            <li><a href="#worked">A worked accrual</a></li>
            <li><a href="#registered">Registered plans</a></li>
            <li><a href="#buy">How a purchase works</a></li>
            <li><a href="#compare">Strip, bill, or coupon bond</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a strip bond?</h2>
    <p>It is a fixed-income product sold below face value that pays that face value on one date and nothing before then. The <a href="${CIRO}">CIRO statement</a> says the holder is entitled to the full face value at maturity, that strips do not pay interest along the way, and that the yield at purchase is compounded semi-annually and paid at maturity. The return, if you hold to that date, is the gap between what you paid and the face value. The yield is fixed when you buy. It is not reset when market yields move later.</p>
    <p>The same statement says a strip is created when a conventional debt instrument, the underlying bond, is separated into its interest component and its principal component for resale. Components that share the same issuer, the same payment date, and the same currency, and that have no other distinguishing feature, may be pooled. A strip bond package is two or more of those components sold together. The statement's scope is strips based on bonds of the Government of Canada, a Canadian province, or certain foreign governments or political subdivisions. It says corporate-bond strips, including the CARs and PARs programmes, are outside that scope and are described in shelf documents rather than in this statement.</p>
    <p>The underlying Canada bond, before anyone strips it, is a different object. <a href="${DEBT}">Finance Canada's market-debt page</a> says that, effective October 1995, Government of Canada marketable bonds are issued in global certificate form in the name of CDS &amp; Co., and that they must be purchased, transferred, or sold through a participant of CDS's Debt Clearing Service, only in integral multiples of $1,000 of face value. All Canadian-dollar marketable bonds on that page are non-callable and pay a fixed rate of interest semi-annually. That page describes the coupon bond. It does not define a strip, a residual, or a coupon strip. The strip is what a dealer creates out of that bond in the secondary market. How a coupon bond's price and yield fit together, before any stripping, is <a href="/blog/how-bonds-work-canada/">how bonds work</a>.</p>

    <h2 id="pieces">How does a coupon strip differ from the residual?</h2>
    <p>They are the two component types, and each one is its own security with its own payment date. The <a href="${CIRO}">statement</a> calls the interest-paying portion the coupon and the principal portion the residual. A coupon strip pays a single coupon amount on the date that coupon was due. A residual pays the principal on the bond's maturity date. Neither pays a series of cheques. Each is bought at a discount to the amount it pays on its own date.</p>
    <p>A package stitches components back together. The statement distinguishes a bond-like package, with regular fixed payments and a lump sum at maturity, from an annuity-like package, with regular fixed payments and no lump sum at maturity. For tax, the statement says a package is a series of separate strip bonds, and the purchaser normally calculates notional interest on each component and then adds those amounts. It also says that where a package is issued at or near par and is kept intact, the Canada Revenue Agency will accept reporting consistent with an ordinary bond, on a T5 where the accrual is matched by cash flow, including no obligation to report premium or discount amortization if that intact package is later traded. "At or near par" is the statement's phrase. It does not print a price band for "near."</p>
    <p>A treasury bill is also bought at a discount and has no coupon, but it is a short Government of Canada instrument sold at auction, not a piece cut from a longer bond. That auction, the day count, and the bill's own tax line are <a href="/blog/treasury-bills-canada/">treasury bills</a>. A real return bond adjusts principal with the consumer price index and is no longer being issued. That is <a href="/blog/real-return-bonds-canada/">real return bonds</a>. A strip of a nominal Canada bond does neither of those things.</p>

    <h2 id="price">How is the price tied to the yield?</h2>
    <p>The <a href="${CIRO}">statement's footnote</a> gives the price as maturity value divided by (1 + y/2) raised to 2n, where y is the yield and n is the number of years to maturity. It says the yield numbers in its commission table are semi-annual. The footnote's own case is a yield of 5.5 percent and 25 years: 100 divided by (1 + 0.0275) to the power of 50 equals $25.76 per $100 of maturity value. A longer strip, at the same yield, has a lower price, because more periods of compounding sit between the purchase and the single payment.</p>
    <p>That 5.5 percent is the yield the statement assumes for its commission table, not a yield the Bank of Canada or Finance Canada published for a strip on a named day. A current market yield for a specific Canada residual is not published on the CIRO statement, on the Finance market-debt page, or on the Bank of Canada bond-yield page read for this article. A dealer quote is a dealer quote. The formula tells you how to turn a yield you were offered into a price per 100 of maturity value, once you know whether that yield is the before-commission yield or the after-commission yield. The footnote says y is the applicable yield, before or after commission.</p>
    <p>Holding to the payment date is the case in which the face amount is what you receive. Selling earlier is a sale at the price a buyer will pay that day. The statement says that price moves inversely with yields, and that the move is typically more extreme than for a conventional bond of the same issuer, term, and credit rating, because no interest is paid before maturity. There is no coupon cheque to offset a price drop.</p>

    <h2 id="volatility">Why does the price move more than a coupon bond?</h2>
    <p>Because the entire return is in one payment at the end, so a change in the discount rate hits the whole amount, not a string of coupons that arrive sooner. The <a href="${CIRO}">statement's volatility table</a> is a worked case at a 6 percent yield, not a forecast. It says an increase from 6 percent to 7 percent causes the price of a five-year strip with a maturity value of $100 to fall by 4.73 percent, from $74.41 to $70.89. A $100 five-year traditional bond falls by 4.16 percent on the same move, from $100.00 to $95.84. The strip's percentage drop is larger.</p>
    <p>The same table's 20-year rows show the gap widening with term. The 20-year strip goes from $30.66 at 6 percent to $25.26 at 7 percent, a fall of 17.61 percent. The 20-year traditional bond goes from $100.00 to $89.32, a fall of 10.68 percent. The statement also prints the prices if the yield falls from 6 percent to 5 percent: the five-year strip rises from $74.41 to $78.12, which is 4.99 percent, and the 20-year strip rises from $30.66 to $37.24, which is 21.49 percent. Those are the statement's arithmetic at those worked yields. They are not the price of any bond the Bank of Canada listed as a benchmark on a date in 2026.</p>
    <div class="table-wrapper">
        <table>
            <caption>Worked prices inside the <a href="${CIRO}">CIRO strip-bond information statement</a>, not a market quote. Prices are per $100 of maturity value. A traditional bond in this table is priced at par at the 6 percent yield.</caption>
            <thead>
                <tr><th>Instrument in the statement</th><th>Price at 6 percent</th><th>Price at 7 percent</th><th>Change when the yield rises</th></tr>
            </thead>
            <tbody>
                <tr><td>Five-year traditional bond</td><td>$100.00</td><td>$95.84</td><td>4.16 percent lower</td></tr>
                <tr><td>Five-year strip</td><td>$74.41</td><td>$70.89</td><td>4.73 percent lower</td></tr>
                <tr><td>20-year traditional bond</td><td>$100.00</td><td>$89.32</td><td>10.68 percent lower</td></tr>
                <tr><td>20-year strip</td><td>$30.66</td><td>$25.26</td><td>17.61 percent lower</td></tr>
            </tbody>
        </table>
    </div>
    <p>Two consequences follow from that shape, and both are in the statement rather than in a market call. First, a longer strip moves more than a shorter strip of the same issuer and yield. Second, if yields rise above the yield you locked in at purchase, the market value can fall below the price you paid, even though the face amount at maturity has not changed. The face amount is paid at maturity if the issuer pays. The statement value on a day in between is a market price.</p>

    <h2 id="markup">What does the dealer have to tell you about the markup?</h2>
    <p>Ask for the commission, because it changes the yield you keep. The <a href="${CIRO}">statement</a> says a buyer or seller should inquire about commissions, mark-ups, or mark-downs, since they reduce the effective yield on a purchase and the net proceeds on a sale. It says investment dealers must make reasonable efforts to ensure the aggregate price, inclusive of any mark-up or mark-down, is fair and reasonable taking into consideration all reasonable factors. It does not print a single permitted markup. It says commissions quoted by dealers generally range between $0.25 and $1.50 per $100 of maturity amount, typically toward the higher end for small trades.</p>
    <p>The <a href="${CIRO}">statement's commission table</a> assumes a before-commission yield of 5.5 percent, and it says every yield in that table is semi-annual. On a one-year strip, a commission of 25 cents per $100 of maturity amount leaves an after-commission yield of 5.229 percent. The before-commission cost is $94.72 per $100. The after-commission cost is $94.97 per $100. On a 25-year strip, a commission of $1.50 per $100 leaves an after-commission yield of 5.267 percent, a before-commission cost of $25.76, and an after-commission cost of $27.26. The same dollar commission is a much larger share of a long strip's price than of a short strip's price, because the long strip's price is so far below face value. The statement tells the reader to compare the after-markup yield with the yield on a conventional bond of similar issuer, term, and credit, calculated the same way.</p>
    <p>The statement also says strips may be purchased in $1 multiples above the minimum investment amount, unlike conventional bonds that trade in $1,000 increments. It does not print the minimum dollar amount itself. That minimum is not published in the statement. A screen that shows a different commission from the $0.25 to $1.50 range is a quote from that dealer. The range is what the statement says dealers generally quote, not a cap.</p>

    <h2 id="tax">How is a strip taxed when it pays no cash?</h2>
    <p>The <a href="${CIRO}">statement</a> says the Canada Revenue Agency takes the position that strip bonds are a prescribed debt obligation, so a purchaser includes a notional amount of interest each year even though no interest is paid or received in the year. It says the amount is determined by the interest rate which, applied to the total purchase price including any dealer mark-up or commission, and compounded at least annually, produces a cumulative accrual from purchase to maturity equal to the discount from face value. Cash received before maturity can be zero. The inclusion is not zero. The statement says this is why strips may be more attractive inside non-taxable accounts such as self-directed registered plans, pension funds, and charities.</p>
    <p>For individuals and certain trusts, the statement says the accrual each year is generally only up to the anniversary of the issuance of the underlying bond. The statement's case is a strip bought on February 1, with an underlying-bond anniversary of June 30, needs only five months of accrual in the year of purchase. In each later year, notional interest runs from July 1 to June 30 of the next year, if the strip is still held on that June 30. If the anniversary cannot be determined, the statement says individual investors may wish to accrue to the end of the year instead. A corporation, a partnership, a unit trust, or a trust of which a corporation or a partnership is a beneficiary accrues to the end of the taxation year, not merely to an earlier anniversary.</p>
    <p>The closest instruction on the CRA page that an individual actually files against is about reporting interest as it is earned, not about a strip by name. The <a href="${L121}">line 12100 page</a>, modified January 20, 2026, says you may not receive a T5 if total investment income is less than $50, and that you must still report the income. For term deposits, guaranteed investment certificates, and similar investments, it says interest usually accumulates over a period longer than one year and, in most cases, you do not receive it until maturity or until you cash the investment. You report the interest earned during each complete investment year. Its own example is a long-term investment made on July 1, 2024: report interest earned to the end of June 2025 on the 2025 return, and interest from July 2025 to June 2026 on the 2026 return. It adds that for most investments made in 1990 or later, you report the interest each year as it is earned. That page does not use the words strip bond or residual. It does not print the compound-to-face-value formula. The strip formula in the previous paragraph is the CIRO statement's account of the Agency's position. The line 12100 page is the reporting line, and the year it is written for, in the treasury-bill and refund sentences as well as this one, is 2025. A sale before maturity can also be a capital gain or loss: the statement says you include notional interest accrued to the disposition date that was not already included, then treat any excess of proceeds over purchase price plus that accrued interest as a capital gain, and any shortfall as a capital loss. The longer treatment of interest on deposits is <a href="/blog/interest-income-tax-canada/">how interest income is taxed</a>.</p>
    <div class="warning-box">
        <p><strong>The mix-up:</strong> a strip is not a discount that waits for maturity the way some people treat a treasury bill they simply hold. The line 12100 page does tell you to report a matured bill's discount as interest in the year it matures. The CIRO statement's strip rule is an accrual in years before maturity, on the anniversary pattern above. Waiting for the T5 is also the wrong plan when the amount is under $50. The page says you report it anyway.</p>
    </div>

    <h2 id="worked">What does one illustration year of accrual look like against the cash?</h2>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration strip bought at $900 per $1,000 of face value, held three years, accrues notional interest of $32.17, then $33.32, then $34.51. Cash paid before maturity is none. The rate that compounds $900 up to $1,000 in three annual steps is 3.574417 percent. The three accruals add to the $100 discount. This is not a dealer quote.</p>
    <div class="example-calculation">
        <p>Illustration only. Face value $1,000. Purchase price $900, already including any dealer markup, so the discount to face value is $100. Term is three years, measured in annual steps because the CIRO statement says the notional interest is compounded at least annually. The rate r solves 900 times (1 + r) to the power of three equals 1,000. That rate is 3.574417 percent when rounded to six decimal places of a percent. Cash paid to the holder in year one is none. Accrued interest in year one is $32.17, and the accrued value is $932.17. Cash in year two is none. Accrued interest in year two is $33.32, and the accrued value is $965.49. Cash in year three, at maturity, is the $1,000 face value. Accrued interest in year three is $34.51. The three rounded accruals are $32.17 + $33.32 + $34.51 = $100.00, which is the whole discount. Provincial tax is not applied. A real purchase uses the anniversary dates in the previous section, not a clean January-to-December year, and it uses the price you actually paid.</p>
    </div>
    <p>The shape is the point. The cash arrives once. The income is spread, and the dollar of accrual grows each year because it is calculated on a rising accrued value, the same way compound interest grows. Someone who budgets for a tax bill only in the maturity year has ignored the earlier years. Someone who compares the strip with a GIC by the coupon cheque will see a strip that looks like it pays nothing and a GIC that looks like it pays cash, which is the wrong comparison in a taxable account. Where that interest character sits among dividends and capital gains is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>.</p>

    <h2 id="registered">When does a registered plan change the result?</h2>
    <p>When the strip is a qualified investment inside a plan that does not tax the accrual annually to the annuitant or holder. The <a href="${CIRO}">statement</a> says strip bonds and strip bond packages issued or guaranteed by the Government of Canada, or issued by a province or territory, are qualified investments and are therefore eligible for trusts governed by registered retirement savings plans, registered retirement income funds, registered education savings plans, deferred profit sharing plans, registered disability savings plans, and tax-free savings accounts. It says corporate strips may also be qualified investments depending on the circumstances. The list on that page does not include the first home savings account. This page does not add the FHSA, because the statement does not name it.</p>
    <p>Inside those named plans, the annual notional interest is not a line 12100 amount of the individual, which is why the statement says strips may be more attractive there. The plan still has its own contribution, withdrawal, and investment rules. This page does not restate them. A strip held in a taxable account keeps the accrual. A strip held in a TFSA or an RRSP, if it is a qualified investment of the kind the statement describes, moves the tax question from "how much interest this year" to "what are the rules of that plan." The account-order decision, once you know the income is interest, is the tax-efficient investing guide linked above.</p>

    <h2 id="buy">How do you buy a strip, and what is not protected?</h2>
    <p>Through a dealer, in book-based form, and with the information statement in hand before the first trade. The <a href="${CIRO}">statement</a> opens by saying provincial securities regulations require that it be provided before you can trade in strip bonds or strip bond packages based on Canada, provincial, or certain foreign-government bonds. Strips trade over the counter, not on an exchange. There is no requirement that a dealer maintain a secondary market in strips it sold. The statement's practical line is that purchasers should generally be prepared to hold to maturity, because a sale may be impossible or may be possible only at a significant loss.</p>
    <p>Custody is part of the product. The statement says that, because of forgery and similar risks with physical strips and bearer instruments, most dealers will only trade or accept transfer of book-based strips. CDS Clearing and Depository Services Inc. provides strip-bond services, including book-based custody. A holder who takes a physical certificate is warned that a lost bearer security may not be replaceable, and that the secondary market for physical strips may be thinner. Investors in book-entry strips held at CDS are not entitled to a physical certificate.</p>
    <p>A failed dealer and a failed issuer are different events, and neither one is a move in the bond's price. The <a href="${CDIC}">CDIC what's-covered page</a> says each listed deposit category is insured separately up to $100,000, including principal and interest, and it lists stocks and bonds among products that are not eligible, alongside mutual funds, exchange-traded funds, and cryptocurrencies. It does not print a separate line for strip bonds. A bond is already on the not-eligible list. The <a href="${CIPF}">CIPF coverage page</a> says CIPF does not guarantee the value of the property in the account. For an individual, its limits are generally $1 million for all general accounts combined, including cash accounts, margin accounts, TFSAs, and FHSAs, plus $1 million for all registered retirement accounts combined, including RRSPs, RRIFs, and LIFs, plus $1 million for all RESPs combined where the client is the subscriber. That is missing property if the member firm is insolvent. It is not a promise that the strip's market price will hold. The longer comparison of those two regimes is <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>.</p>
    <ol>
        <li>Read the information statement before the first strip trade. The dealer is required to provide it for the government strips it covers.</li>
        <li>Ask for the yield after the mark-up, and for the dollar commission per $100 of maturity amount. Compare that after-markup yield with a conventional bond, not with the before-commission yield.</li>
        <li>Confirm whether the holding will be book-based at CDS. The statement says most dealers will not take a physical strip.</li>
        <li>If the account is taxable, ask which anniversary date the accrual will use, and do not wait for a T5 if the amount can fall under $50.</li>
        <li>If you may need the money before the payment date, treat the missing secondary-market obligation as a reason to look at a coupon bond or a deposit instead.</li>
    </ol>

    <h2 id="compare">How do the rules differ from a treasury bill or a coupon bond?</h2>
    <p>The issuer can be the same government. The cash-flow calendar and the tax calendar are not. This table does not compare today's yields. A current strip yield was not on the pages read for this article. A bond fund, which is a different security again, is the comparison in <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>Rules, not live yields. Strip facts are the CIRO statement. The coupon-bond trading multiple is also Finance Canada's market-debt page. The bill's tax line is the CRA line 12100 page for a bill that matured in 2025.</caption>
            <thead>
                <tr><th>Rule</th><th>Strip bond or residual</th><th>Coupon Government of Canada bond</th><th>Treasury bill</th></tr>
            </thead>
            <tbody>
                <tr><td>What you receive before the end</td><td>No coupon. One payment of face value on the component's date.</td><td>Semi-annual interest, then face value at maturity.</td><td>No coupon. Face value at maturity.</td></tr>
                <tr><td>How it is created</td><td>A dealer separates coupons from the residual of an underlying bond.</td><td>Issued by the government. Finance Canada describes the global certificate and the $1,000 multiple.</td><td>Auctioned as a bill. Not a piece of a longer bond.</td></tr>
                <tr><td>Smallest piece the statement or the debt page names</td><td>$1 multiples above a minimum the statement does not print.</td><td>Integral multiples of $1,000 of face value.</td><td>The bill page on this site covers the auction minimum and the $1,000 market multiple.</td></tr>
                <tr><td>Tax in a taxable account, on the pages read here</td><td>Notional interest each year, on the CIRO account of the CRA position, including years with no cash.</td><td>Interest as it is earned. A coupon is cash. A discount or premium is a separate question this page does not recompute.</td><td>For a bill that matured in 2025, the discount is interest. An earlier sale can also be a capital gain or loss.</td></tr>
                <tr><td>If you need the cash early</td><td>A sale, if a buyer exists. Dealers need not make a market.</td><td>A sale at the market price. The bond can be sold in the secondary market.</td><td>A sale at the market price before maturity.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Use a strip when the job is a known dollar amount on a known date and you can leave it there, especially inside a registered plan the statement names. Use a coupon bond when you want the semi-annual cash or a smaller price move. Use a bill when the date is inside a year and you want the auction instrument rather than a sliced bond. Using a strip as an emergency reserve fights the statement's own warning about liquidity.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a strip bond pay interest?</h3>
    <p>Not as a coupon. The CIRO statement says strips do not pay interest throughout the term. The yield is the discount, compounded semi-annually and paid at maturity. In a taxable account the same statement says a notional amount of that discount is included in income each year anyway.</p>
    <h3>Is the 5.5 percent yield in the commission table a rate a buyer can get today?</h3>
    <p>No. It is the before-commission yield the statement assumes so it can show how a commission changes the yield. A current strip yield is not published on the statement or on the Finance and Bank of Canada pages read for this article. The yield you are offered is the dealer's quote, after the markup.</p>
    <h3>Are strip bonds guaranteed by CDIC?</h3>
    <p>The CDIC what's-covered page lists stocks and bonds as products that are not eligible. It insures eligible deposits up to $100,000 per category. It does not list strip bonds as a covered deposit. CIPF can cover missing property if a member dealer fails, up to the limits on its coverage page, and it says it does not guarantee the value of that property.</p>
    <h3>Can a strip go in a TFSA or an RRSP?</h3>
    <p>The CIRO statement says strips issued or guaranteed by the Government of Canada, or issued by a province or territory, are qualified investments for an RRSP, a RRIF, an RESP, a DPSP, an RDSP, and a TFSA. The statement does not name the FHSA. Corporate strips are described as depending on the circumstances.</p>
    <h3>What if the strip is sold before maturity?</h3>
    <p>The statement says you include notional interest accrued to the sale date that was not already included. Proceeds above the purchase price plus that accrued interest are a capital gain. Proceeds below that total are a capital loss. The sale price is a market price, and a dealer does not have to bid.</p>
    <h3>Why would a tax slip show interest when no payment was received?</h3>
    <p>That is the accrual the statement describes. The line 12100 page also says interest on a compound investment is reported for each complete investment year even when it is not paid until maturity, and that amounts under $50 can be missing from a T5 and still be reportable. The anniversary on a strip follows the underlying bond, which may not be the calendar year-end.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CIRO}">Canadian Investment Regulatory Organization: Strip bonds and strip bond packages information statement</a>, PDF dated May 2024 on the CIRO site path, reviewed December 16, 2026</li>
        <li><a href="${DEBT}">Department of Finance Canada: Government of Canada market debt instruments</a>, page date July 16, 2026, reviewed December 16, 2026</li>
        <li><a href="${L121}">Canada Revenue Agency: Line 12100, Interest and other investment income</a>, modified January 20, 2026, reviewed December 16, 2026</li>
        <li><a href="${CIPF}">Canadian Investor Protection Fund: About CIPF coverage</a>, reviewed December 16, 2026</li>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 16, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-bonds-work-canada/">How bonds work: coupon, price, yield, and duration</a></li>
        <li><a href="/blog/treasury-bills-canada/">Treasury bills: auction, yield, and tax</a></li>
        <li><a href="/blog/real-return-bonds-canada/">Real return bonds: indexation and the end of issuance</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage, explained</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A strip fixes a date. The account around it decides whether the accrual is taxed.</strong></p>
        <p>The Canadian Investing Guide covers the order of accounts and what belongs in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/how-bonds-work-canada/">How bonds work in Canada</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills in Canada</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed</a> &middot; <a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a> &middot; <a href="/blog/real-return-bonds-canada/">Real return bonds</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const stripBondsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'strip-bonds-canada',
  title: "Strip Bonds in Canada: How They Work and How They're Taxed",
  excerpt:
    'A strip bond pays no coupon. See how CIRO describes the residual, the dealer markup, and why a taxable account can include interest in years when no cash arrives.',
  content,
});
