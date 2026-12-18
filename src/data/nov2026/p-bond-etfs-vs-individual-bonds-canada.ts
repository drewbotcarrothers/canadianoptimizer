import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/investing/fixed-income-cash/';
const YIELDS = 'https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/';
const XBB = 'https://www.blackrock.com/ca/investors/en/products/239493/ishares-canadian-universe-bond-index-etf';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';
const G5000 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/5000-g/5000-g-25e.pdf';

const disclaimer = `General education, not investment or tax advice. Benchmark yields are the Bank of Canada selected-bond-yields page, newest column December 16, 2026, retrieved December 18, 2026. XBB fees, duration, yield and asset figures are the iShares Canada product page read the same day. The $1,000 face-value multiple is Finance Canada's market-debt page. CDIC's eligible and not-eligible lists are the what's-covered page. The $10,000 holding and the duration slope are a labelled illustration, not a quote and not a forecast. Provincial tax is not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A bond fund and a single bond can both be called "fixed income." <span class="highlight">One of them has a maturity date that returns the face value. The other keeps rolling and charges a fee.</span> The choice sits in <a href="${HUB}">Bonds, GICs and cash</a>, beside the coupon-and-yield explainer.
    </div>

    <p>An individual Canada bond matures on a named date. A bond ETF does not. On December 16, 2026 the Bank of Canada published a 10-year yield of 3.58 percent. The same day iShares reported an effective duration of 6.77 years and a yield to maturity of 3.87 percent for XBB, whose management expense ratio is 0.10 percent. Neither figure is a promised return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 10-year benchmark on the Bank of Canada page is a bond maturing December 1, 2036, with a 3.50 percent coupon. Its yield on December 16, 2026 was 3.58 percent. The coupon is not the yield.</li>
            <li>XBB's product page, as of December 16, 2026, prints an effective duration of 6.77 years, a weighted average coupon of 3.49 percent, a distribution yield of 3.53 percent and a weighted average yield to maturity of 3.87 percent. The management fee is 0.09 percent and the MER is 0.10 percent.</li>
            <li>iShares says the ETF is not guaranteed and that values change frequently. CDIC lists exchange-traded funds, stocks and bonds as products that are not eligible deposits.</li>
            <li>A single Canada bond is bought in integral multiples of $1,000 of face value, through a CDS participant. You can hold it to the maturity date. The fund has no equivalent date on which the whole portfolio is repaid at par.</li>
            <li>In a taxable account, interest and fund distributions are not the same slip as an eligible dividend. The character is reported after the fund's tax year.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#objects">Two different objects</a></li>
            <li><a href="#numbers">The December 16, 2026 numbers</a></li>
            <li><a href="#maturity">Maturity versus a rolling portfolio</a></li>
            <li><a href="#fee">What the fee does</a></li>
            <li><a href="#price">Price movement</a></li>
            <li><a href="#tax">Tax in a taxable account</a></li>
            <li><a href="#choose">Which one fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="objects">What are you actually buying?</h2>
    <p>A conventional Government of Canada bond is one issuer's promise: coupons until a maturity date, then the face amount. How the price and the yield describe that promise is on <a href="/blog/how-bonds-work-canada/">how bonds work</a>. <a href="${DEBT}">Finance Canada's market-debt page</a> says Canadian-dollar marketable bonds must be bought, transferred or sold through a participant of CDS's Debt Clearing Service, only in integral multiples of $1,000 of face value. You can hold one bond. You can also hold several, which is the ladder on <a href="/blog/bond-ladder-canada/">how to build a bond ladder</a>.</p>
    <p>XBB is a fund. The <a href="${XBB}">iShares product page</a> says it seeks to provide income by replicating the FTSE Canada Universe Bond Index, net of expenses. It trades on the Toronto Stock Exchange, pays distributions monthly, and is eligible for registered plans. As of December 17, 2026 the page reported 1,958 holdings and net assets of CAD 11,089,018,178. The largest issuer weight that day was the Government of Canada, at 34.33 percent. You own units of the fund. You do not own a single maturity.</p>
    <p class="did-you-know" data-info-gain>Putting the December 16, 2026 benchmark yield beside XBB's same-day duration, coupon, distribution yield and yield to maturity shows they are not interchangeable prices for the same promise. The fund's yield to maturity is a weighted average across 1,958 holdings. The benchmark is one bond.</p>

    <h2 id="numbers">Which numbers were published on December 16, 2026?</h2>
    <p>Read the label before you compare the percent. The <a href="${YIELDS}">Bank of Canada</a> column for December 16, 2026 prints 3.13 percent at two years, 3.27 percent at five years, 3.58 percent at ten years and 4.02 percent for the long bond. The ten-year line is the issue maturing December 1, 2036, coupon 3.50 percent, effective as the benchmark on December 11, 2026. Retrieved December 18, 2026, that December 16 column is the newest on the page.</p>
    <div class="table-wrapper">
        <table>
            <caption>One Canada bond and one bond ETF, figures dated on the source pages, read December 18, 2026</caption>
            <thead>
                <tr><th>Item</th><th>Individual 10-year benchmark</th><th>XBB</th></tr>
            </thead>
            <tbody>
                <tr><td>What it is</td><td>One Government of Canada bond</td><td>A fund replicating an index, net of expenses</td></tr>
                <tr><td>Maturity</td><td>December 1, 2036</td><td>No single maturity. Key facts print 9.45 years as of December 16, 2026</td></tr>
                <tr><td>Coupon</td><td>3.50 percent</td><td>Weighted average coupon 3.49 percent as of December 16, 2026</td></tr>
                <tr><td>Yield</td><td>3.58 percent on December 16, 2026</td><td>Weighted average yield to maturity 3.87 percent as of December 16, 2026</td></tr>
                <tr><td>Cash to you</td><td>The bond's own coupons</td><td>Distribution yield 3.53 percent as of December 16, 2026, monthly</td></tr>
                <tr><td>Fee</td><td>No fund MER. A dealer commission is not on the Bank's page</td><td>Management fee 0.09 percent. MER 0.10 percent</td></tr>
                <tr><td>Price sensitivity</td><td>The worked one-point move is on the bonds page, not restated here</td><td>Effective duration 6.77 years as of December 16, 2026</td></tr>
            </tbody>
        </table>
    </div>
    <p>The fund's yield to maturity is higher than the 10-year benchmark yield on the same date. That is not a free upgrade. XBB holds many issuers, not only the federal benchmark, and the page's issuer list includes provinces as well as Canada. A higher yield to maturity is consistent with a portfolio that is not "the 10-year Government of Canada bond." It is also a gross portfolio statistic on a page that separately prints a fee. This article does not subtract the MER from 3.87 percent, because the product page does not print that subtraction.</p>

    <h2 id="maturity">What happens on the maturity date?</h2>
    <p>For the benchmark bond, December 1, 2036 is the date the face amount is paid and the bond is retired, in the sense <a href="/blog/how-bonds-work-canada/">the bond explainer</a> takes from Finance Canada's price guide. If you still hold it, the contract ends. You are not required to buy another bond. The price between now and that date can still move, and selling early means accepting the market price that day, which can be below what you paid.</p>
    <p>XBB has an inception date of November 20, 2000 and no maturity. Holdings are replaced as the index changes. When a bond inside the fund matures, the fund does not hand you that bond's face value. You can sell the units on the exchange. The page's price on December 17, 2026 was CAD 27.69, and the NAV that day was CAD 27.67. Those are unit prices, not a promise that a unit trends toward $100. The last distribution per share shown was 0.08 as of November 18, 2026. A distribution is not a coupon fixed until 2036.</p>

    <h2 id="fee">What does 0.10 percent cost on a holding?</h2>
    <p>The MER is the fund's expense ratio, not a commission you pay at the brokerage on the way in. iShares prints the management fee at 0.09 percent and the MER at 0.10 percent. A single Canada bond has no equivalent line. You may still pay a dealer to buy the bond. That commission is not on the Bank of Canada page, and this article does not invent one.</p>
    <div class="example-box">
        <strong>Illustration: the MER on $10,000</strong>
        <p>Illustration only, not a quote and not your account. A $10,000 unit holding and an MER of 0.10 percent is $10 a year, because 10,000 times 0.001 is 10. The management fee of 0.09 percent on the same holding is $9. The dollar gap between those two published rates is $1. The illustration does not subtract the $10 from the 3.87 percent yield to maturity, and it does not predict next year's distribution. An individual bond with no fund MER does not have this $10. It can still have a spread between the price you pay and the price you could sell at, which is not printed here.</p>
    </div>

    <h2 id="price">How far can the price move?</h2>
    <p>Both can move. The fund says so in one sentence: iShares ETFs are not guaranteed, their values change frequently, and past performance may not be repeated. The published measure of the fund's sensitivity is the effective duration of 6.77 years as of December 16, 2026. Duration is a slope around today's yields. It is not a forecast that yields will rise by one point, and it is not the actual price change a large move produces. The worked example of that gap, on an illustration bond rather than on XBB, is the duration section of the bond explainer.</p>
    <div class="example-box">
        <strong>Illustration: the duration slope, not a forecast</strong>
        <p>Illustration. Using only the published 6.77-year effective duration as a slope, a one-point change in yield corresponds to an estimated price change of 6.77 percent. On a unit price of CAD 27.69, 6.77 percent is about $1.87, because 27.69 times 0.0677 is 1.8746. That is the slope, not the trade. A single bond with a longer or shorter cash-flow schedule moves by a different amount. CDIC does not reverse either move: the what's-covered page lists exchange-traded funds and bonds as products that are not eligible.</p>
    </div>
    <p>A GIC at a CDIC member is the contract that can sit on the eligible list, up to the category limit the member listings describe as $100,000. That comparison, including liquidity, is <a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF</a>. A bond ETF versus a GIC ladder, which is a third pairing, is <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>.</p>

    <h2 id="tax">How is the cash taxed?</h2>
    <p>Interest from a bond you hold outside a registered account is interest. The fund's product page says that at least once a year it distributes net taxable income, and that the characterization for tax purposes, such as dividends, other income or capital gains, is reported after the fund's tax year. The amounts are reported by brokers on official tax slips. A distribution yield of 3.53 percent is not a promise that every dollar of that yield is interest, and it is not a promise that none of it is a return of capital. You read the slip.</p>
    <p>The <a href="${G5000}">2025 federal income tax guide</a> is about dividends from taxable Canadian corporations, not about bond coupons. Eligible dividends are multiplied by 138 percent to reach the taxable amount. A bond coupon is not that calculation. Mixing the dividend gross-up into a bond ETF distribution is the error. Preferred shares, which can be dividends, are a different security, on <a href="/blog/preferred-shares-canada/">preferred shares</a>.</p>

    <h2 id="choose">Which one do you buy?</h2>
    <p>Match the contract to the job. Use the individual bond when you want one issuer, one maturity and the face amount back on that date if the issuer pays, and you can buy the $1,000 multiple. Use the ETF when you want a broad portfolio of Canadian investment-grade bonds in one trade, you accept that the portfolio does not mature, and you accept the 0.10 percent MER and the unit-price movement the duration describes. Use neither as a substitute for a deposit you cannot afford to see reprice. The page says the ETF is not guaranteed.</p>
    <div class="flowchart">
        <div class="flow-node decision">Do you need a known date when this money is repaid at face value?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes, and you can hold to that date: a bond, or a ladder of bonds, with a maturity you choose. A GIC is the deposit version.</div>
            <div class="flow-node result">No, and you want one trade that holds many bonds: an ETF such as XBB, with the fee and the duration on the product page.</div>
        </div>
    </div>
    <div class="checklist">
        <ul>
            <li>Maturity date written down, or an explicit note that the fund has none.</li>
            <li>Coupon and yield copied as separate numbers, with the date of the yield.</li>
            <li>MER read on the issuer page, not remembered from a forum.</li>
            <li>Account type chosen before you assume the distribution is tax-free.</li>
            <li>CDIC not assumed for the bond or the ETF.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is XBB's 3.87 percent the interest you will receive?</h3>
    <p>No. It is the weighted average yield to maturity the product page printed as of December 16, 2026. The distribution yield that day was 3.53 percent. The cash you receive is the distribution, and the tax character comes later on the slip.</p>
    <h3>Does the fund mature in 9.45 years?</h3>
    <p>No. The key facts print 9.45 years as of December 16, 2026 beside the yield statistics. That is a portfolio average. The fund itself, launched November 20, 2000, has no maturity on which every holding is repaid to you at par.</p>
    <h3>Is a higher yield to maturity than the 10-year benchmark a better bond?</h3>
    <p>It is a different portfolio. The benchmark yield of 3.58 percent is one Government of Canada bond. XBB's 3.87 percent averages many holdings, and the page shows the Government of Canada at 34.33 percent of the fund as of December 17, 2026, not 100 percent.</p>
    <h3>Can one Canada bond be held in a TFSA?</h3>
    <p>The product page says XBB is eligible for registered plans. A single bond can also be held in a registered account at a dealer that offers it. This page does not list dealers. The tax difference is that interest and distributions inside the registered account are not taxed annually the way they are in a taxable account. Contribution room is a separate CRA rule.</p>
    <h3>Does CDIC cover XBB or a Canada bond?</h3>
    <p>The what's-covered page lists exchange-traded funds, stocks and bonds as not eligible. GICs are on the eligible list. A price decline is not a failure of the dealer, and it is not a CDIC event.</p>
    <h3>What if the bonds should end in different years?</h3>
    <p>That is a ladder, not a single ETF. The steps, using the same December 16 yield curve as the reference, are on the bond-ladder page. A GIC ladder is the deposit version and does not reprice the way these bonds do.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${YIELDS}">Bank of Canada: Selected bond yields</a>, newest column December 16, 2026, reviewed December 18, 2026</li>
        <li><a href="${XBB}">iShares Canada: Core Canadian Universe Bond Index ETF (XBB)</a>, key facts as of December 16 and December 17, 2026, reviewed December 18, 2026</li>
        <li><a href="${DEBT}">Department of Finance Canada: Government of Canada market debt instruments</a>, reviewed December 18, 2026</li>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 18, 2026</li>
        <li><a href="${G5000}">Canada Revenue Agency: Federal Income Tax and Benefit Guide, 5000-g-25e, lines 12000 and 40425</a>, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-bonds-work-canada/">How a bond's coupon, price and yield differ</a></li>
        <li><a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF: coverage, liquidity and tax</a></li>
        <li><a href="/blog/bond-ladder-canada/">How to build a bond ladder</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The maturity decides whether the price has to be your exit.</strong></p>
        <p>The Canadian Investing Guide covers which account holds this, and what belongs beside it. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/how-bonds-work-canada/">How bonds work</a> &middot; <a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF</a> &middot; <a href="/blog/bond-ladder-canada/">Bond ladder</a> &middot; <a href="/blog/preferred-shares-canada/">Preferred shares</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const bondEtfsVsIndividualBondsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'bond-etfs-vs-individual-bonds-canada',
  title: 'Bond ETFs vs Individual Bonds in Canada: Maturity, Fees, Tax',
  excerpt:
    'A Canada bond matures on a named date. XBB does not. Compare the December 16, 2026 benchmark yield with the fund’s duration, fee and yield to maturity.',
  content,
});
