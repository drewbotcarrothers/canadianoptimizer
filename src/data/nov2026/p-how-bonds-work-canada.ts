import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/investing/fixed-income-cash/';
const YIELDS = 'https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/';
const VALET = 'https://www.bankofcanada.ca/valet/observations/BD.CDN.2YR.DQ.YLD,BD.CDN.3YR.DQ.YLD,BD.CDN.5YR.DQ.YLD,BD.CDN.7YR.DQ.YLD,BD.CDN.10YR.DQ.YLD,BD.CDN.LONG.DQ.YLD,BD.CDN.RRB.DQ.YLD/json?start_date=2026-12-01';
const PRICES = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html';
const CIPF = 'https://www.cipf.ca/cipf-coverage/about-cipf-coverage';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';

const disclaimer = `General education, not investment or tax advice. Benchmark yields and the named Government of Canada issues are the Bank of Canada selected-bond-yields page and the matching Valet observations. The newest column on the page retrieved December 18, 2026 is December 16, 2026, and the Valet series from December 1, 2026 through December 16, 2026 ends on that same date. The 8 percent coupon, the December 1, 2005 maturity in the guide's example, the cash flows of 4 and 104, and the 1.03 discount factor are Finance Canada's price-and-yield guide, page date March 11, 2026. The price 103.717 per 100 is this page's arithmetic on those cash flows, not a price the guide prints as a digit. The 10-year illustration at 3, 4, and 5 percent, the prices 100, 92.2054, and 108.5843, and the modified duration 8.1757 are an illustration bond, not a benchmark quote. The $50 threshold and the July 1, 2024 compound-investment example are the CRA line 12100 page, modified January 20, 2026. CIPF limits and the CDIC $100,000 category limit are those agencies' own pages. Provincial tax is not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A bond's coupon is the cash it promises. The yield is the rate that makes those promises worth the price you pay today. <span class="highlight">When the yield rises, the price falls, and the size of the fall depends on how long the cash is deferred.</span> This page, in <a href="${HUB}">Bonds, GICs and cash</a>, is the coupon, the price, the yield, and a worked move of one point, using the Bank of Canada's own benchmark yields for the level of the market.
    </div>

    <p>A conventional bond pays coupons until a maturity date, then repays its face value, and its price moves opposite to the yield. On <a href="${YIELDS}">December 16, 2026 the Bank of Canada</a> published a 10-year Government of Canada benchmark yield of 3.58 percent and a 2-year yield of 3.13 percent. Coupon interest in a taxable account is reported as interest, including interest earned before it is paid.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A Government of Canada bond pays half its coupon rate every six months. <a href="${PRICES}">Finance Canada's guide</a> uses an 8 percent coupon as the teaching case: 4 percent of principal on each coupon date.</li>
            <li>The quoted price excludes accrued interest. The buyer pays that accrued piece on top, on an actual-over-365 day count for Canada bonds, which is the count <a href="${PRICES}">Finance Canada</a> describes.</li>
            <li>On <a href="${YIELDS}">December 16, 2026 the Bank of Canada</a> printed benchmark yields of 3.13 percent at two years, 3.21 percent at three years, 3.27 percent at five years, 3.38 percent at seven years, 3.58 percent at ten years, and 4.02 percent for the long bond. The long real-return yield was 1.93 percent.</li>
            <li>An illustration 10-year bond with a 4 percent coupon, priced at par when the yield is 4 percent, is worth 92.2054 per 100 if the yield is 5 percent, and 108.5843 per 100 if the yield is 3 percent. The one-point rise cuts the price by 7.7946. A duration estimate of that same rise is a cut of 8.1757, which overstates the actual drop.</li>
            <li>CDIC's page lists stocks and bonds as products that are not eligible deposits. CIPF does not guarantee the market value of a bond held at a dealer.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#coupon">Coupon and maturity</a></li>
            <li><a href="#price">Price and yield</a></li>
            <li><a href="#benchmarks">Benchmark yields on December 16, 2026</a></li>
            <li><a href="#duration">Duration and a one-point move</a></li>
            <li><a href="#credit">Credit risk and what is insured</a></li>
            <li><a href="#tax">How the interest is taxed</a></li>
            <li><a href="#strip">Where a strip is different</a></li>
            <li><a href="#read">How to read a quote</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="coupon">What does a bond pay, and when?</h2>
    <p>Two dates and one rate describe the cash. <a href="${PRICES}">Finance Canada's price-and-yield guide</a> says the maturity date is when the principal, or face amount, is paid and the bond is retired, and the coupon rate is the second parameter. A Government of Canada bond issued in the domestic market pays one-half of its coupon rate times its principal every six months, up to and including the maturity date. The guide's teaching bond has an 8 percent coupon and matures on December 1, 2005, so it pays 4 percent of principal on each June 1 and each December 1 between the purchase and that maturity. That bond is an example inside the guide. It is not a bond you can buy now. The date in the sentence is the guide's date.</p>
    <p><a href="${DEBT}">Finance Canada's market-debt page</a> says Canadian-dollar marketable bonds are non-callable and pay a fixed rate of interest semi-annually, and that, effective October 1995, they are issued in global certificate form in the name of CDS &amp; Co. They must be bought, transferred, or sold through a participant of CDS's Debt Clearing Service, only in integral multiples of $1,000 of face value. Non-callable means the government does not have a scheduled right, on that page's description, to pay the bond off early and hand you the cash before maturity. You can still sell it to someone else. The $1,000 multiple is the piece size of the certificate, not a minimum portfolio.</p>
    <p>A treasury bill has no coupon at all. You buy it below face value and the face value arrives at maturity. That instrument, the auction, and the day-count yield are <a href="/blog/treasury-bills-canada/">treasury bills</a>. A real return bond pays a real coupon and adjusts principal with the consumer price index. Issuance of those has stopped. That is <a href="/blog/real-return-bonds-canada/">real return bonds</a>. A strip is a coupon or a residual cut off a conventional bond and sold on its own, with no payment until its own date. That product, including the tax on the discount, is <a href="/blog/strip-bonds-canada/">strip bonds</a>.</p>

    <h2 id="price">How do price and yield describe the same bond?</h2>
    <p>The price is the present value of the remaining cash flows. The yield is the single rate that, used as the discount, makes that present value equal the price. <a href="${PRICES}">Finance Canada</a> says the yield is divided by 200 to put it on a semi-annual basis, and each cash flow is divided by one plus that semi-annual yield, raised to the number of the period. The cash flow in an ordinary period is the coupon divided by two. At maturity it is that coupon piece plus 100, per 100 of face value. The guide's image text for the teaching bond says each cash flow, 4, then 4, then 4, then 104 at maturity, is divided by 1.03 to the power of the period. Four periods is two years of semi-annual coupons. The 6 percent yield divided by 200 is 0.03, so the discount factor is 1.03. That is the guide's own example of a 2-year, 8 percent coupon set equal to a 6 percent yield.</p>
    <p>Adding those four discounted cash flows, 4 divided by 1.03, plus 4 divided by 1.03 squared, plus 4 divided by 1.03 cubed, plus 104 divided by 1.03 to the fourth, produces 103.717 per 100 of face value. <a href="${PRICES}">Finance Canada</a> says the example shows the price. The digit 103.717 is this page's sum of the cash flows the guide prints. It is not a second official price sitting in a table on that page. If your screen shows a different price, you are looking at a different coupon, a different yield, or a different number of periods left.</p>
    <p>The quoted price is not the cash you wire. <a href="${PRICES}">Finance Canada</a> says bond prices are quoted as a percentage of par and exclude accrued interest. A quote of the form it gives, a nominal fixed-coupon bond quoted as a price per 100, is the clean price. Between coupon dates the buyer compensates the seller for coupon interest earned from the last coupon date to settlement. The guide says accrued interest on Government of Canada bonds uses the actual number of days from the last coupon to settlement, divided by the actual number of days in the coupon period, times half the coupon, and that the market convention is an actual-over-365 day count. The quoted yield is then solved from the clean price, not from the dirty price that includes that accrued piece. A dealer confirmation that adds accrued interest on top of the quoted price is following that split. It is not a second yield.</p>

    <h2 id="benchmarks">What yields did the Bank of Canada publish, and for which bonds?</h2>
    <p>Read the series name and the date on the column. The <a href="${YIELDS}">selected benchmark bond yields</a> are mid-market closing yields of selected Government of Canada issues that mature approximately in the indicated terms. The Bank says the issue used is not necessarily the one whose remaining maturity is the closest to that term, and that the 2-year, 5-year, 10-year, or 30-year issue is generally changed when a new building benchmark is adopted by the market, typically after its last auction. Retrieved on December 18, 2026, the newest column on that page is December 16, 2026. The <a href="${VALET}">Valet observations</a> of the same series, from December 1, 2026 through December 16, 2026, end on December 16, 2026.</p>
    <p>The December 16, 2026 column prints 3.13 percent for the 2-year, 3.21 percent for the 3-year, 3.27 percent for the 5-year, 3.38 percent for the 7-year, 3.58 percent for the 10-year, and 4.02 percent for the long-term benchmark. The long-term real return bond yield in that column is 1.93 percent. Those are yields, not prices, and not coupons. The coupon is a term of the bond. The yield is the market's discount rate that day.</p>
    <div class="table-wrapper">
        <table>
            <caption>Government of Canada benchmark bonds and the December 16, 2026 mid-market closing yield, from the Bank of Canada selected-yields page. The date in parentheses is the effective date of that benchmark choice. Coupon and maturity are the bond. The yield is not the coupon.</caption>
            <thead>
                <tr><th>Term label</th><th>Bond the page names</th><th>Coupon</th><th>Effective</th><th>Yield on December 16, 2026</th></tr>
            </thead>
            <tbody>
                <tr><td>2-year</td><td>November 1, 2028</td><td>3.00 percent</td><td>October 23, 2026</td><td>3.13 percent</td></tr>
                <tr><td>3-year</td><td>September 1, 2029</td><td>3.50 percent</td><td>October 23, 2026</td><td>3.21 percent</td></tr>
                <tr><td>5-year</td><td>September 1, 2031</td><td>3.00 percent</td><td>September 10, 2026</td><td>3.27 percent</td></tr>
                <tr><td>7-year</td><td>December 1, 2033</td><td>3.25 percent</td><td>December 11, 2026</td><td>3.38 percent</td></tr>
                <tr><td>10-year</td><td>December 1, 2036</td><td>3.50 percent</td><td>December 11, 2026</td><td>3.58 percent</td></tr>
                <tr><td>Long-term</td><td>December 1, 2057</td><td>3.50 percent</td><td>March 6, 2026</td><td>4.02 percent</td></tr>
                <tr><td>Real return, long-term</td><td>December 1, 2050</td><td>0.50 percent</td><td>June 1, 2020</td><td>1.93 percent</td></tr>
            </tbody>
        </table>
    </div>
    <p>The 10-year bond on that list, maturing December 1, 2036 with a 3.50 percent coupon, was yielding 3.58 percent, a little above its coupon. The 2-year bond, maturing November 1, 2028 with a 3.00 percent coupon, was yielding 3.13 percent, also above its coupon. A yield above the coupon is a reason the clean price sits below par, for a bond that still has a full set of coupons left. This page does not print those clean prices. The Bank's page prints yields. Pricing the 2036 bond would also require the exact number of days into the current coupon period and the accrued-interest split above. Those day counts are not on the yield page. They are not estimated here.</p>
    <p>The long real-return yield of 1.93 percent is not a nominal yield and is not comparable, without the inflation piece, to the 4.02 percent long nominal yield beside it. The real return bond's coupon on the page is 0.50 percent. How the inflation compensation works, and why new real return bonds are not being issued, is the real return bond guide. Mixing the 1.87 percent into a nominal ladder double-counts nothing and explains nothing. It is a different contract.</p>

    <h2 id="duration">What is duration, and how far does the price move if the yield changes by one point?</h2>
    <p>Duration is the weighted average time until you receive the cash, with the weights equal to each cash flow's share of the price. A coupon bond's duration is shorter than its maturity, because some of the cash arrives as coupons. A strip, which pays once, has a duration equal to its term. Modified duration turns that average time into a slope: the approximate percentage change in price for a one-point change in yield. The slope is an approximation. The actual price, recomputed from the cash flows at the new yield, is the number that settles a trade. The illustration below recomputes the price. It does not stop at the slope.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration 10-year bond with a 4 percent coupon paid semi-annually is worth 100 per 100 when the yield is 4 percent, 92.2054 when the yield is 5 percent, and 108.5843 when the yield is 3 percent. A one-point rise cuts 7.7946 off the price. Modified duration at the 4 percent yield is 8.1757 years, and that slope estimates a cut of 8.1757, which is larger than the actual cut.</p>
    <div class="example-calculation">
        <p>Illustration only, not the December 16, 2026 benchmark and not a dealer quote. Face value 100. Coupon 4 percent a year, paid as 2 every six months, for 10 years, which is 20 payments. When the yield is also 4 percent, compounded semi-annually, the price is 100, because every coupon is discounted at the same rate the coupon pays. At a 5 percent yield the same coupons and the same face value are worth 92.2054. At a 3 percent yield they are worth 108.5843. The rise of one point, from 4 percent to 5 percent, changes the price by 92.2054 minus 100, which is a drop of 7.7946. The fall of one point, from 4 percent to 3 percent, changes the price by 108.5843 minus 100, which is a rise of 8.5843. The two moves are not equal. The price rises more when the yield falls than it falls when the yield rises, for the same one-point step.</p>
        <p>Macaulay duration of this illustration bond, at the 4 percent yield, is 8.3392 years. Modified duration divides that by one plus the semi-annual yield, and equals 8.1757 years. Multiplying 8.1757 by one point estimates a price change of 8.1757 per 100 of face value. The actual drop on the rise in yield is 7.7946. The estimate overstates the damage. That gap is why a duration figure on a fund fact sheet is a slope around today's yield, not a promise about a large move. The arithmetic is ordinary present value. It uses no Bank of Canada yield. The 3.58 percent 10-year benchmark is a market fact in the previous section. It is not an input to this table.</p>
    </div>
    <div class="table-wrapper">
        <table>
            <caption>Illustration bond only. Ten years, 4 percent coupon paid semi-annually, face value 100. Prices are per 100 of face value. The one-point moves are recomputed from the cash flows, not scaled off a fund's duration.</caption>
            <thead>
                <tr><th>Yield</th><th>Price</th><th>Change from the 4 percent price</th></tr>
            </thead>
            <tbody>
                <tr><td>3 percent</td><td>108.5843</td><td>8.5843 higher</td></tr>
                <tr><td>4 percent</td><td>100</td><td>Starting price</td></tr>
                <tr><td>5 percent</td><td>92.2054</td><td>7.7946 lower</td></tr>
            </tbody>
        </table>
    </div>
    <p>A shorter bond moves less. The Finance Canada teaching bond is only two years long, and its price at a yield below its coupon sits near par rather than tens of points away. A long strip, which has no coupons to pull the average forward, moves more still. The regulator's worked prices for that gap are in the strip-bond guide, at yields the statement chooses rather than at the benchmarks above. A fund that holds many bonds publishes one duration for the whole portfolio. That fund is not the worked bond in the table above. How a bond fund's duration compares with a GIC that does not reprice is <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>.</p>

    <h2 id="credit">Who can fail to pay, and what does insurance actually cover?</h2>
    <p>Credit risk is the chance the issuer does not pay a coupon or the face value. A Government of Canada bond is a promise of the federal government. A province, a city, or a company is a different promise, and the yield is usually higher to compensate. This page does not print a credit spread, because no spread for a named corporate bond was taken from an issuer page for this article. The benchmark table above is federal paper only. A higher yield on another issuer is not free income. It is the market's price for that difference in the promise, and for any difference in liquidity and tax.</p>
    <p>A price drop because yields rose is not a default, and insurance does not reverse it. The <a href="${CDIC}">CDIC what's-covered page</a> says each of its deposit categories is insured separately up to $100,000, including principal and interest. It lists stocks and bonds, mutual funds, exchange-traded funds, and cryptocurrencies as products that are not eligible. A Government of Canada bond held in a brokerage account is on the wrong side of that list. A GIC at a CDIC member can be on the right side, up to the category limit, which is a different contract. The deposit side of that choice is <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a>.</p>
    <p>The <a href="${CIPF}">CIPF coverage page</a> covers property a member firm was holding for you if the firm becomes insolvent. It says CIPF does not guarantee the value of the property. For an individual, the limits are generally $1 million for all general accounts combined, such as cash, margin, TFSAs, and FHSAs, plus $1 million for registered retirement accounts combined, such as RRSPs, RRIFs, and LIFs, plus $1 million for RESPs combined where the client is the subscriber. Missing bonds can be a CIPF claim. Bonds that fell in price because the 10-year yield moved from one session to the next are not. The side-by-side of those two bodies is <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>.</p>

    <h2 id="tax">How is the coupon taxed?</h2>
    <p>As interest, in the year it is earned, not only in the year a cheque arrives. The <a href="${L121}">CRA line 12100 page</a> says interest and other investment income are part of total income. You may not receive a T5 if the total investment income is less than $50, and you must still report the income. For term deposits, guaranteed investment certificates, and similar investments, the page says you usually do not receive the interest until maturity or until you cash the investment, and you report the interest earned during each complete investment year. Its example is an investment made on July 1, 2024: interest earned up to the end of June 2025 goes on the 2025 return, and interest from July 2025 to June 2026 goes on the 2026 return. For most investments made in 1990 or later, the page says you report the interest each year as it is earned. A coupon that is paid in cash is the simple case of that rule. A bond bought at a discount or a premium has a second piece, the difference between price and par, which this page does not recompute. A strip, where the entire return is that discount, is the strip-bond guide.</p>
    <p>The line 12100 page, as modified January 20, 2026, writes those investment-year sentences for the 2025 return and the 2026 return in the example just quoted. It does not print a provincial rate. Interest is fully included. It is not a dividend and it is not a capital gain. Where that difference pushes the bond inside a registered account, or leaves a dividend-paying stock outside one, is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a> and <a href="/blog/interest-income-tax-canada/">how interest income is taxed</a>.</p>
    <div class="warning-box">
        <p><strong>The mix-up:</strong> the yield on the Bank of Canada page is not the interest you type on the return. The coupon, plus or minus the accrual the tax rules require, is the interest. The yield is a market rate that day. A bond priced below par can show a yield above its coupon without having paid that yield in cash. Reporting the yield percentage as if it were a dollar of interest received is the error.</p>
    </div>

    <h2 id="strip">When is a strip a different answer from this bond?</h2>
    <p>When you do not want the coupons, and you accept a larger price move in exchange for a single known amount on a single date. The conventional bond in this page pays twice a year. A strip pays once. The duration of the strip is the full term, so the same one-point move in yield changes its price by more than it changes the coupon bond's price. The tax follows the same logic one step further: there is still an annual interest inclusion in a taxable account, and there is still no cash. If the job is the semi-annual payment, the coupon bond is the instrument this page describes. If the job is the single maturity amount, start with the strip page rather than with a duration quote on a coupon bond.</p>

    <h2 id="read">How do you read a bond quote without mixing the terms?</h2>
    <p>Separate the promise from the market and from the tax. The promise is the coupon rate, the payment months, and the maturity date, which for a Canada bond are in the issue terms. The market is the clean price and the yield to maturity, which move together and which the Bank publishes, for the benchmarks only, as yields. The settlement cash is the clean price plus accrued interest. The tax is the interest earned, which can differ from both the coupon cheque and the yield.</p>
    <ol>
        <li>Name the issuer and the maturity. A Canada benchmark and a corporate bond with the same yield label are not the same promise.</li>
        <li>Read the coupon and the yield as different numbers. On December 16, 2026 the 10-year benchmark's coupon was 3.50 percent and its yield was 3.58 percent.</li>
        <li>Ask whether the price on the screen is the clean price. If you are between coupon dates, accrued interest is extra, on the actual-over-365 count.</li>
        <li>If you may sell before maturity, look at how long the cash is deferred. The illustration 10-year bond lost 7.7946 per 100 of face value when its yield rose one point. A two-year bond would move less. A strip would move more.</li>
        <li>If the account is taxable, plan for interest each year it is earned. Do not use the Bank's yield as the dollar amount on line 12100.</li>
    </ol>
    <div class="checklist">
        <ul>
            <li>Coupon, maturity, and issuer written down separately from the yield.</li>
            <li>Clean price distinguished from accrued interest.</li>
            <li>Benchmark yield dated. The figure in this article is the <a href="${YIELDS}">December 16, 2026</a> column retrieved on December 18, 2026.</li>
            <li>Account type chosen with the interest inclusion in view.</li>
            <li>No assumption that CDIC covers the bond, or that CIPF covers a price decline.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a higher yield mean the bond pays a higher coupon?</h3>
    <p>No. The coupon is fixed in the bond's terms. The yield is the discount rate that sets today's price. On December 16, 2026 the 10-year benchmark coupon was 3.50 percent and the yield was 3.58 percent. The coupon did not change because the yield was higher.</p>
    <h3>Why is the quoted price different from the cash paid at settlement?</h3>
    <p><a href="${PRICES}">Finance Canada</a> says the quoted price excludes accrued interest. Between coupon dates you pay the seller the interest earned since the last coupon date, on top of the quoted price. The day count for a Government of Canada bond is actual days over a 365-day year.</p>
    <h3>Are the December 16, 2026 yields the rate on a GIC or a bond fund?</h3>
    <p>No. They are mid-market closing yields of the specific Government of Canada issues the Bank lists. A GIC rate is a deposit rate. A bond fund's yield is the fund's figure. Neither is printed on the benchmark page.</p>
    <h3>Is the 7.7946 price drop a forecast for the 10-year benchmark?</h3>
    <p>No. It is the change in a worked 10-year bond with a 4 percent coupon when the yield moves from 4 percent to 5 percent, shown in the table above. The benchmark yield on <a href="${YIELDS}">December 16, 2026</a> was 3.58 percent, on a bond with a 3.50 percent coupon maturing December 1, 2036. This page does not reprice that bond.</p>
    <h3>Does CDIC insure Government of Canada bonds?</h3>
    <p>The CDIC page lists stocks and bonds as products that are not eligible. Eligible deposits are insured up to $100,000 per category. CIPF may cover property missing from a failed member dealer, and it does not guarantee the bond's market value.</p>
    <h3>Does the return report the yield, or the coupon?</h3>
    <p>The line 12100 page tells you to report interest as it is earned, including interest you have not yet received in cash, and to report amounts under $50 even without a T5. The yield is not that dollar amount. A strip's discount is a further case, covered in the strip-bond guide.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${YIELDS}">Bank of Canada: Selected bond yields</a>, newest column December 16, 2026, retrieved and reviewed December 18, 2026</li>
        <li><a href="${VALET}">Bank of Canada Valet: benchmark bond yields, recent observations</a>, observations from December 1, 2026 through December 16, 2026, reviewed December 18, 2026</li>
        <li><a href="${PRICES}">Department of Finance Canada: Determining bond and treasury bill prices and yields</a>, page date March 11, 2026, reviewed December 18, 2026</li>
        <li><a href="${DEBT}">Department of Finance Canada: Government of Canada market debt instruments</a>, page date July 16, 2026, reviewed December 18, 2026</li>
        <li><a href="${L121}">Canada Revenue Agency: Line 12100, Interest and other investment income</a>, modified January 20, 2026, reviewed December 18, 2026</li>
        <li><a href="${CIPF}">Canadian Investor Protection Fund: About CIPF coverage</a>, reviewed December 18, 2026</li>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/bond-etfs-vs-individual-bonds-canada/">Bond ETFs versus individual bonds: maturity, yield, fees, and tax</a></li>
        <li><a href="/blog/bond-ladder-canada/">How to build a bond ladder</a></li>
        <li><a href="/blog/strip-bonds-canada/">Strip bonds: residuals, markup, and the annual tax accrual</a></li>
        <li><a href="/blog/treasury-bills-canada/">Treasury bills: auction, yield, and tax</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The yield tells you the price. The account tells you what the coupon costs in tax.</strong></p>
        <p>The Canadian Investing Guide covers the order of accounts and what belongs in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/strip-bonds-canada/">Strip bonds in Canada</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills in Canada</a> &middot; <a href="/blog/real-return-bonds-canada/">Real return bonds</a> &middot; <a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const howBondsWorkCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'how-bonds-work-canada',
  title: 'How Bonds Work in Canada: Yield, Price and Duration Explained',
  excerpt:
    'A bond’s coupon, price, and yield are three different numbers. See the Bank of Canada benchmarks for December 16, 2026, and how an illustration bond reprices when the yield moves one point.',
  content,
});
