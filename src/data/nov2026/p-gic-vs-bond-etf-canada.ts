import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/investing/fixed-income-cash/';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';
const XBB = 'https://www.blackrock.com/ca/investors/en/products/239493/ishares-canadian-universe-bond-index-etf';
const YIELDS = 'https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/';

const disclaimer = `General education, not investment or tax advice. CDIC's eligible and not-eligible lists, and the $100,000 category wording on its member listings, are the what's-covered page read December 18, 2026. XBB's MER, duration and the statement that the ETF is not guaranteed are the iShares product page read the same day. The Bank of Canada yield is the December 16, 2026 column. Dollar examples are illustrations. A GIC rate offered by a bank today is not quoted, because no issuer rate page was used. Provincial tax is not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A GIC and a bond ETF can sit in the same brokerage screen and still be different contracts. <span class="highlight">One is a deposit CDIC can insure. The other is a fund whose price moves.</span> The split is in <a href="${HUB}">Bonds, GICs and cash</a>, next to the bond-versus-GIC comparison already on this site.
    </div>

    <p>A GIC is an eligible deposit on the CDIC what's-covered page. A bond ETF is on the list of products that are not eligible. XBB prints a management expense ratio of 0.10 percent and an effective duration of 6.77 years as of December 16, 2026, and iShares says the ETF is not guaranteed. A GIC held to its term does not have that duration.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>CDIC lists guaranteed investment certificates as eligible deposits and lists exchange-traded funds, stocks and bonds as not eligible. Member listings describe protection up to $100,000 per category.</li>
            <li>XBB's unit price on December 17, 2026 was CAD 27.69. The fund can be sold on the exchange. A non-cashable GIC generally cannot be sold the same way. This page does not restate one bank's cashable terms.</li>
            <li>The published duration of 6.77 years is a slope for the fund's price. It is not a feature of a GIC you hold to maturity.</li>
            <li>On a labelled $10,000 holding, the 0.10 percent MER is $10 a year. A GIC has no fund MER. It can have a lower rate because you gave up liquidity.</li>
            <li>Interest on a GIC in a taxable account and distributions from the fund are both investment income. The slip, not the product name, tells you the character.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#cover">What CDIC actually covers</a></li>
            <li><a href="#liquidity">When you can get the money</a></li>
            <li><a href="#price">Who has price risk</a></li>
            <li><a href="#fee">The fee and a labelled holding</a></li>
            <li><a href="#tax">After tax, without a fake rate</a></li>
            <li><a href="#choose">Which contract fits</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="cover">Does CDIC cover a GIC and a bond ETF the same way?</h2>
    <p>No. The <a href="${CDIC}">what's-covered page</a> lists guaranteed investment certificates and other term deposits as eligible deposits, in Canadian or foreign currency. The products that are not eligible include mutual funds, stocks and bonds, exchange-traded funds, and cryptocurrencies. A GIC at a member institution is on the first list. Units of a bond ETF are on the second, even if the ETF holds Government of Canada bonds. The insurance follows the deposit, not the word "safe" in a headline.</p>
    <p>The same page describes coverage, member by member, as eligible deposits protected up to $100,000 per category. A trade name is not a second member. Deposits under a trade name are combined with deposits at the member for that $100,000, per category, per depositor. Two GICs at the same member in the same category share one limit. A GIC at a separate CDIC member has its own limit. This page does not list which of your accounts share a category. The deposit-insurance explainer on this site is <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a>.</p>
    <p class="did-you-know" data-info-gain>The decision this page adds is the coverage line, not a rate table: a GIC can be an eligible deposit up to $100,000 per category, and XBB cannot, because the CDIC page names exchange-traded funds as not eligible. The fund's December 16, 2026 duration then tells you what you accepted instead.</p>

    <h2 id="liquidity">When can you have the money back?</h2>
    <p>A bond ETF is a security you can sell on the exchange whenever the market is open. XBB's price on December 17, 2026 was CAD 27.69 and the NAV was CAD 27.67. Selling means taking that day's price, which can be below what you paid. There is no term that forces the fund to redeem your units at a fixed dollar on a date you chose when you bought.</p>
    <p>A GIC is a term deposit. The CDIC page does not print the cashable and non-cashable rules of any one bank, and this article does not borrow a rate from a comparison site. The practical split is the one the contracts imply: a non-cashable GIC is meant to be held to the end of its term, and getting out early is a question for that issuer's terms, which may mean no early redemption at all. A cashable GIC is a different term. If you have not opened that issuer's page, do not assume the GIC you own is cashable. A ladder of GICs, which staggers those terms, is <a href="/blog/gic-ladder-canada/">how to build a GIC ladder</a>. A ladder of bonds, which can be sold, is <a href="/blog/bond-ladder-canada/">how to build a bond ladder</a>.</p>

    <h2 id="price">Who carries the price movement?</h2>
    <p>The fund does. iShares says iShares ETFs are not guaranteed, their values change frequently, and past performance may not be repeated. The measure it prints is an effective duration of 6.77 years as of December 16, 2026. The weighted average yield to maturity that day was 3.87 percent, and the distribution yield was 3.53 percent. The <a href="${YIELDS}">Bank of Canada</a> 10-year benchmark yield on December 16, 2026 was 3.58 percent. Those three percents are not three quotes for a GIC.</p>
    <p>A GIC held to maturity pays the rate you locked and returns the deposit according to its terms. It does not have an effective duration on a fund fact page, because it is not marked to a bond market every afternoon. If the issuer fails, the CDIC limit above is the insurance question. If yields in the bond market rise, the GIC's agreed rate does not get marked down on a statement the way a bond ETF's unit price can. You also do not get to sell it at a gain if yields fall, unless the terms let you out. That is the trade.</p>
    <div class="example-box">
        <strong>Illustration: the fund's slope on a unit</strong>
        <p>Illustration, not a prediction that yields rise. XBB's published effective duration is 6.77 years. Treated only as a slope, a one-point change in yield is an estimated price change of 6.77 percent. On the December 17, 2026 price of CAD 27.69, that slope is about $1.87 a unit, because 27.69 times 0.0677 equals 1.8746. A GIC has no unit price for that multiplication. The illustration is the reason a GIC and the ETF answer different questions. It is not BlackRock's forecast, and the bond explainer shows why a duration slope overstates the actual price change on a large move.</p>
    </div>

    <h2 id="fee">What does the fund cost that the GIC does not?</h2>
    <p>XBB's management fee is 0.09 percent and its MER is 0.10 percent. A GIC does not publish an MER. The issuer's profit is inside the rate it offers, which is why this page refuses to compare a remembered GIC rate with the fund's yield to maturity. A posted rate checked on a different day would make the comparison false. The fee comparison that does not need a posted rate is the MER itself.</p>
    <div class="example-box">
        <strong>Illustration: $10,000 and the published MER</strong>
        <p>Illustration. On a $10,000 holding, 0.10 percent is $10 a year and 0.09 percent is $9 a year. The difference between the two published XBB rates is $1. A GIC of $10,000 has no line called MER. If that GIC is an eligible deposit at one member, in one category, it is inside the $100,000 the CDIC listings describe. The same $10,000 placed in the ETF is outside that insurance. The illustration does not say which earns more this year. It says which risks you kept.</p>
    </div>

    <h2 id="tax">What does "after tax" mean if no rate is quoted?</h2>
    <p>It means you do not compare a pre-tax GIC rate with a pre-tax fund yield and stop. In a taxable account, GIC interest is interest. The fund distributes what the portfolio earned, minus expenses, and the product page says the tax character, including interest, dividends, capital gains or return of capital, is reported after the fund's tax year on the broker's slip. A registered account, TFSA or RRSP, changes whether that income is taxed while you hold it. It does not change the CDIC list. An ETF inside a TFSA is still an ETF.</p>
    <p>Because no GIC rate was taken from an issuer page on December 18, 2026, this article does not print an after-tax dollar winner. The arithmetic that would pick a winner needs two rates from the same day and your marginal rate. Your marginal rate is on your return, not in this table. What the pages do support is the direction: insurance and a locked term on one side, a fee, a market price and a sellable unit on the other. How interest is reported when it is the character on the slip is <a href="/blog/interest-income-tax-canada/">how interest income is taxed</a>.</p>
    <div class="warning-box">
        <p><strong>The mix-up:</strong> calling the ETF's distribution yield a CDIC-insured rate, or calling a GIC's locked rate a loss because a bond yield moved. The distribution yield of 3.53 percent is not insured. A GIC that yields less than that distribution is not automatically the worse contract if you needed the insurance and the maturity. Compare the job, then the rate from the issuer's own page on the day you buy.</p>
    </div>

    <h2 id="same-day">What would a same-day comparison still need?</h2>
    <p>A fair rate comparison needs three things this page deliberately leaves blank. The first is a GIC rate copied from the issuer's own page on the day you buy, for the exact term and the exact cashable or non-cashable feature. The second is the fund statistic you are comparing it with, dated the same day: the distribution yield of 3.53 percent, the yield to maturity of 3.87 percent, or the coupon of 3.49 percent, each as of December 16, 2026, and each meaning something different. The third is your marginal tax rate if the account is taxable, because interest and a fund distribution are not taxed as a dividend with the gross-up on the preferred-share page.</p>
    <p>Until those three are filled in, the only comparison the official pages support is structural. The GIC can be an eligible deposit up to $100,000 per category at a member. The ETF cannot. The ETF can be sold at CAD 27.69, the December 17, 2026 price, which might be a gain or a loss. The GIC's early exit is whatever that issuer's terms say, and those terms were not opened. The MER of 0.10 percent is $10 a year on the labelled $10,000. None of that crowns a winner. It stops a false one.</p>

    <h2 id="choose">Which one should you use?</h2>
    <p>Use the GIC when the money has a date, you can leave it until that date, and you want it to be an eligible deposit within the $100,000 category limit. Use the bond ETF when you want a bond portfolio you can sell, you accept the 6.77-year duration and the 0.10 percent MER, and you do not need CDIC to stand behind the units. Use a mix when some of the money is a dated bill and some is the bond sleeve of a portfolio you rebalance. The individual-bond version of that sleeve, with a real maturity, is <a href="/blog/bond-etfs-vs-individual-bonds-canada/">bond ETFs versus individual bonds</a>.</p>
    <div class="checklist">
        <ul>
            <li>Asked whether the holding must be an eligible deposit.</li>
            <li>Checked the member and the category before assuming a second $100,000.</li>
            <li>Read whether the GIC is cashable before you compare it with a fund you can sell.</li>
            <li>Copied the fund's MER and duration from the issuer page, with the date.</li>
            <li>Left the after-tax winner unstated until you have a same-day GIC rate and your own marginal rate.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is a bond ETF safer because it holds Canada bonds?</h3>
    <p>The bonds inside the fund are government and corporate promises. The unit you own is still an exchange-traded fund, which CDIC lists as not eligible. Safety of the issuer and insurance of the deposit are different sentences.</p>
    <h3>Does the $100,000 limit apply per GIC?</h3>
    <p>The page's member listings say up to $100,000 per category, and deposits under a trade name are combined with the member. Two GICs in the same category at the same member share the limit. A separate member is a separate limit. Categories themselves are the rest of that page, not a second $100,000 for every product name.</p>
    <h3>Can a GIC be sold if rates rise?</h3>
    <p>Only if that GIC's terms allow it. This page did not open a bank's cashable-GIC schedule, so it does not describe a penalty. The ETF can be sold at the market price, which may be lower after yields rise. That is the liquidity you pay for with price risk and a fee.</p>
    <h3>Why not compare today's best GIC rate with 3.87 percent?</h3>
    <p>Because 3.87 percent is XBB's weighted average yield to maturity as of December 16, 2026, not a rate a bank posted for a one-year deposit, and no issuer GIC page was used. A comparison that mixes those two numbers from different days is not a yield comparison.</p>
    <h3>Does the MER apply inside a TFSA?</h3>
    <p>Yes. The MER is the fund's expense. The account type does not remove it. The TFSA changes the tax on distributions and on a gain when you sell. It does not turn the units into a CDIC deposit.</p>
    <h3>Where does a HISA fit?</h3>
    <p>A high-interest savings account is another deposit, compared with GICs on <a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a>. It is not the bond ETF. If the money might be spent this month, start there rather than with a 6.77-year duration.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 18, 2026</li>
        <li><a href="${XBB}">iShares Canada: Core Canadian Universe Bond Index ETF (XBB)</a>, reviewed December 18, 2026</li>
        <li><a href="${YIELDS}">Bank of Canada: Selected bond yields</a>, newest column December 16, 2026, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/bond-etfs-vs-individual-bonds-canada/">Bond ETFs versus a single maturity</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">How CDIC coverage is counted</a></li>
        <li><a href="/blog/gic-ladder-canada/">A GIC ladder, when the dates matter more than a market price</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs, the portfolio version of this choice</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Insurance and a sell button are not the same feature.</strong></p>
        <p>The Canadian Investing Guide covers where a cash holding sits in the portfolio, and which account it belongs in. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/bond-etfs-vs-individual-bonds-canada/">Bond ETFs versus individual bonds</a> &middot; <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a> &middot; <a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a> &middot; <a href="/blog/gic-ladder-canada/">GIC ladder</a> &middot; <a href="/blog/how-bonds-work-canada/">How bonds work</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const gicVsBondEtfCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'gic-vs-bond-etf-canada',
  title: 'GIC vs Bond ETF in Canada: CDIC Coverage and Liquidity',
  excerpt:
    'A GIC can be a CDIC-eligible deposit up to $100,000 per category. A bond ETF is not. XBB’s duration was 6.77 years on December 16, 2026, and the units are not guaranteed.',
  content,
});
