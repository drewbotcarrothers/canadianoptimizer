import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/investing/fixed-income-cash/';
const YIELDS = 'https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';

const disclaimer = `General education, not investment or tax advice. The yield curve is the Bank of Canada selected-bond-yields page, newest column December 16, 2026, retrieved December 18, 2026. The $1,000 face-value multiple and the semi-annual coupon description are Finance Canada's market-debt page. CDIC's not-eligible list includes bonds. The five-rung illustration uses equal face amounts and is not a portfolio recommendation. Provincial tax is not calculated. A dealer quote was not used.`;

const content = `<div class="container">

    <div class="hook">
        A bond ladder is a set of maturity dates, not a fund that never ends. <span class="highlight">Each rung is a bond that pays its face value on a year you chose, if the issuer pays.</span> The build sits in <a href="${HUB}">Bonds, GICs and cash</a>, beside the single-bond explainer.
    </div>

    <p>A bond ladder is several bonds with different maturity years, bought in multiples of $1,000 of face value. On December 16, 2026 the Bank of Canada published 3.13 percent at two years, 3.27 percent at five years, 3.58 percent at ten years and 4.02 percent for the long bond. Those are benchmark yields, not a coupon you can demand. A GIC ladder is the deposit version of the same calendar.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A rung is one bond, with its own coupon and its own maturity. Finance Canada says marketable Canada bonds pay a fixed rate semi-annually and trade in integral multiples of $1,000 of face value.</li>
            <li>The December 16, 2026 curve slopes upward: 3.13 percent at two years, 3.27 percent at five, 3.58 percent at ten, 4.02 percent at the long bond. Longer is not automatically the rung you need. The date you need the money is.</li>
            <li>Holding to maturity means you receive the face amount then, if the issuer pays. Selling a rung early means taking the market price, which can be below par.</li>
            <li>Bonds are not CDIC-eligible deposits. A GIC ladder can be, up to the category limit. The two ladders are not substitutes on insurance.</li>
            <li>In a taxable account, coupon interest is taxed as interest as it is earned. The yield is not the number you type as the dollar of interest.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a rung is</a></li>
            <li><a href="#curve">The yield curve you are looking at</a></li>
            <li><a href="#steps">How to build it</a></li>
            <li><a href="#example">A five-rung illustration</a></li>
            <li><a href="#sell">Selling before maturity</a></li>
            <li><a href="#tax">Tax and the account</a></li>
            <li><a href="#gic">When a GIC ladder is the other answer</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a rung?</h2>
    <p>One bond, bought to mature in a year you already have a use for. <a href="${DEBT}">Finance Canada's market-debt page</a> says Canadian-dollar marketable bonds are non-callable, pay a fixed rate of interest semi-annually, and, since October 1995, are issued in global certificate form. They are bought, transferred or sold through a CDS participant, only in integral multiples of $1,000 of face value. Non-callable, on that description, means the government does not have a scheduled right to pay the bond off early. You can still sell it to someone else.</p>
    <p>A ladder is several of those bonds with staggered maturities. When the nearest one matures, you spend the face amount or you buy a new far rung. The structure is the calendar. It is not a ticker. How a single bond's coupon differs from its yield is on <a href="/blog/how-bonds-work-canada/">how bonds work</a>. A fund that holds many maturities at once and never itself matures is the other object, compared on <a href="/blog/bond-etfs-vs-individual-bonds-canada/">bond ETFs versus individual bonds</a>.</p>
    <p class="did-you-know" data-info-gain>The illustration later in this page splits $50,000 of face value into five equal rungs and prices none of them off the December 16, 2026 curve. The curve tells you the market's yield by term that day. It is not a menu of coupons you can demand.</p>

    <h2 id="curve">What did the yield curve look like on December 16, 2026?</h2>
    <p>The <a href="${YIELDS}">selected benchmark yields</a> are mid-market closing yields of chosen Government of Canada issues, not necessarily the bond whose remaining maturity is closest to the label. Retrieved December 18, 2026, the newest column is December 16, 2026. It prints 3.13 percent for the two-year, 3.21 percent for the three-year, 3.27 percent for the five-year, 3.38 percent for the seven-year, 3.58 percent for the ten-year and 4.02 percent for the long bond. The long real-return yield that day was 1.93 percent, which is not a nominal rung and is not used below.</p>
    <div class="chart-container">
        <h3>Government of Canada benchmark yields, December 16, 2026</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">2y</div>
                <div class="bar-wrapper"><div class="bar" style="width: 78%;"><span>3.13%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">5y</div>
                <div class="bar-wrapper"><div class="bar" style="width: 81%;"><span>3.27%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">10y</div>
                <div class="bar-wrapper"><div class="bar" style="width: 89%;"><span>3.58%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">Long</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>4.02%</span></div></div>
            </div>
        </div>
        <p>The long bond's 4.02 percent is the highest of these four nominal benchmarks. The two-year's 3.13 percent is the lowest. The gap from two years to the long bond is 0.89 percentage points, because 4.02 minus 3.13 is 0.89. That gap is the curve on one day. It is not a prediction that the long bond will earn 0.89 points more every year, and it is not the coupon of a bond you have not bought.</p>
    </div>
    <p>The ten-year benchmark the page names is the bond maturing December 1, 2036, with a 3.50 percent coupon. Its yield, 3.58 percent, sits a little above that coupon. The coupon is what the bond pays. The yield is the market's discount rate that day. If you buy a different bond, or the same bond on another day, both numbers can differ. A ladder built from this curve uses the dates. It does not lock these yields unless you actually buy at them.</p>

    <h2 id="steps">How do you build the ladder?</h2>
    <p>Start from the spending dates, not from the highest yield on the chart. A higher long-bond yield is compensation for a longer wait and a larger price move if you sell early. It is the wrong rung for money you need in two years.</p>
    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div class="step-title">Name the years you need cash</div>
            <p>Write the years the face amount has to be back: a tuition year, a mortgage renewal, a known expense. Those years are the maturities. A ladder with no spending date is just a portfolio of bonds.</p>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div class="step-title">Pick one bond per year, in $1,000 multiples</div>
            <p>Each rung's face value is an integral multiple of $1,000. Five rungs of $10,000 are fifty of those units in total. You are not required to make them equal. Equal rungs are the illustration below, not a rule.</p>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div class="step-title">Read coupon and yield separately, and the issuer</div>
            <p>A Canada benchmark and a corporate bond with the same maturity label are different promises. This page uses the Canada curve because that is what the Bank publishes. It does not print a corporate spread.</p>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div class="step-title">Decide what the matured rung does</div>
            <p>Spend it, or buy a new bond at the far end so the ladder keeps its length. Reinvesting is a new purchase at that day's yield, not a renewal of the old coupon.</p>
        </div>
        <div class="step">
            <div class="step-number">5</div>
            <div class="step-title">Match the account to the tax</div>
            <p>In a taxable account, plan for interest each year it is earned. Inside a TFSA or RRSP the annual interest inclusion is not the same bill. The room rules are the CRA's, not this ladder's.</p>
        </div>
    </div>

    <h2 id="example">What does a five-rung ladder look like on paper?</h2>
    <p>Illustration only. The face amounts are chosen so the arithmetic is visible. They are not a recommendation, and they are not priced off the December 16 yields. No clean price is calculated, because a clean price needs the coupon, the yield and the exact day count, which a generic rung does not have.</p>
    <div class="example-box">
        <strong>Illustration: $50,000 of face value, five equal rungs</strong>
        <div class="example-calculation">
            <div class="line"><span>Rungs</span><span>5</span></div>
            <div class="line"><span>Face value of each rung</span><span>$10,000</span></div>
            <div class="line total"><span>Total face value</span><span>$50,000</span></div>
        </div>
        <p>Illustration. Five times $10,000 is $50,000. Each $10,000 is ten of the $1,000 minimum pieces. If the rungs mature in five successive years, one-fifth of the face value, $10,000, comes due each year. That $10,000 is face value, not the coupons and not a yield. The coupons arrive semi-annually on top, at whatever coupon you actually bought. This page does not assume the December 16 benchmark yields are those coupons. If you reinvest the matured $10,000 into a new five-year rung, you buy that rung at the yield available that day. The old 3.27 percent five-year benchmark is a fact about December 16, 2026. It is not the renewal rate.</p>
    </div>

    <h2 id="sell">What if you sell a rung early?</h2>
    <p>You take the market price, plus or minus accrued interest, rather than the face amount on the maturity date. A rise in yields cuts the price. The size of the cut depends on how long the remaining cash is deferred. The ten-year illustration on the bond explainer, which is not this curve, shows a one-point rise cutting more off a long coupon bond than a short one. A two-year rung has less of that exposure than a long rung. That is a reason to match the rung to the year you need the money, instead of buying the highest yield on the chart and hoping you will not have to sell.</p>
    <p>The issuer still has to pay. A Government of Canada bond is a federal promise. A province or a company is a different promise, usually at a higher yield, and that higher yield is not free income. This page does not quote a provincial or corporate yield. CDIC does not back the promise either way: the <a href="${CDIC}">what's-covered page</a> lists stocks and bonds as products that are not eligible deposits. A failed dealer is a different problem from a fallen price, and it is the subject of <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>.</p>

    <h2 id="tax">How are the coupons taxed?</h2>
    <p>As interest, in a taxable account, in the year the interest is earned. The yield on the Bank's page is not that dollar amount. A bond priced below par has a second piece, the discount, which this page does not recompute. A strip, which pays no coupon at all and still has an annual inclusion, is <a href="/blog/strip-bonds-canada/">strip bonds</a>. Preferred shares, which can pay dividends instead of interest, are <a href="/blog/preferred-shares-canada/">preferred shares</a> and are not a rung of this ladder.</p>
    <p>Inside a registered account the coupon is not taxed as you go, and the contribution room is used when you put the money in. A ladder does not create extra TFSA room. It only schedules the maturities. If the account is taxable and the rungs are large, the semi-annual coupons are cash you can spend or reinvest, and they are also income. Do not budget the coupon as tax-free because the face amount comes back at par.</p>

    <h2 id="gic">When is a GIC ladder the better calendar?</h2>
    <p>When you want the maturity schedule and you also want an eligible deposit. A GIC ladder staggers term deposits. It does not mark each rung to the bond curve every day. The method is <a href="/blog/gic-ladder-canada/">how to build a GIC ladder</a>. The insurance difference is <a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF</a>. Choose the bond ladder when you specifically want Government of Canada bonds, you can buy the $1,000 multiples, and you accept that a sale before maturity is a market price. Choose the GIC ladder when the insurance and the locked rate matter more than the ability to sell.</p>
    <div class="checklist">
        <ul>
            <li>Spending year written beside each rung.</li>
            <li>Issuer, coupon and maturity copied separately from the yield.</li>
            <li>Face value in $1,000 multiples.</li>
            <li>A rule for what happens when a rung matures.</li>
            <li>CDIC not assumed. Account type chosen with the interest inclusion in view.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the long bond's 4.02 percent the right top rung?</h3>
    <p>Only if you want a bond that long. On December 16, 2026 it was the highest of the nominal benchmarks on the page. It is also the rung with the longest wait. Money you need in two years belongs nearer the 3.13 percent two-year point, or on a bond that actually matures then, not on the long bond.</p>
    <h3>Do the rungs have to be equal?</h3>
    <p>No. The $10,000 rungs are an illustration so five of them add to $50,000. A larger bill in one year is a larger face value that year. Each piece is still a multiple of $1,000.</p>
    <h3>Can one ETF replace the ladder?</h3>
    <p>An ETF is a different contract. It does not hand you a face amount on a date you picked. The comparison is the bond-ETF page. A ladder is the version where you, not the index, choose the maturities.</p>
    <h3>What is the 0.89 point gap?</h3>
    <p>It is 4.02 minus 3.13, the difference on December 16, 2026 between the long benchmark yield and the two-year benchmark yield. It is not a bonus that gets added to a two-year bond, and it is not a forecast.</p>
    <h3>Are the coupons paid once a year?</h3>
    <p>Finance Canada's market-debt page says Canadian-dollar marketable bonds pay a fixed rate semi-annually. Two payments a year, not one. A ladder's cash flow is those coupons plus the face amount in the maturity year.</p>
    <h3>Does the ladder avoid interest tax?</h3>
    <p>Not in a taxable account. The coupons are interest. A registered account changes the tax while you hold. It does not change the issuer's promise or make the bond a CDIC deposit.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${YIELDS}">Bank of Canada: Selected bond yields</a>, newest column December 16, 2026, reviewed December 18, 2026</li>
        <li><a href="${DEBT}">Department of Finance Canada: Government of Canada market debt instruments</a>, reviewed December 18, 2026</li>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-bonds-work-canada/">Coupon, price, yield and a one-point move</a></li>
        <li><a href="/blog/gic-ladder-canada/">The same calendar idea, built with GICs</a></li>
        <li><a href="/blog/bond-etfs-vs-individual-bonds-canada/">When a fund replaces the rungs</a></li>
        <li><a href="/blog/strip-bonds-canada/">Strips, if you do not want the coupons</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The rung is a date. The yield is only the price of waiting until then.</strong></p>
        <p>The Canadian Investing Guide covers how a bond sleeve fits the rest of the portfolio. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/how-bonds-work-canada/">How bonds work</a> &middot; <a href="/blog/gic-ladder-canada/">GIC ladder</a> &middot; <a href="/blog/bond-etfs-vs-individual-bonds-canada/">Bond ETFs versus individual bonds</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills</a> &middot; <a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const bondLadderCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'bond-ladder-canada',
  title: 'How to Build a Bond Ladder in Canada: Rungs and the Yield Curve',
  excerpt:
    'A bond ladder is one maturity per year you need the cash. On December 16, 2026 the Canada curve ran from 3.13 percent at two years to 4.02 percent at the long bond.',
  content,
});
