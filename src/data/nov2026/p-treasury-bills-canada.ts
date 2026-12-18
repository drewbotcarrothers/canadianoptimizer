import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/investing/fixed-income-cash/';
const AUC = 'https://www.bankofcanada.ca/markets/government-securities-auctions/';
const RESULTS = 'https://www.bankofcanada.ca/valet/observations/group/AUC_TBILL_RESULTS/json';
const YIELDS = 'https://www.bankofcanada.ca/valet/observations/V80691303,V80691304,V80691305,V80691342,V80691344,V80691345,V80691346/json?recent=8';
const TERMS = 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/standard-terms-securities020925.pdf';
const OVERVIEW = 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/overview-terms-participation-auctions-government-securities-distributors-customers.pdf';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const FORMULA = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html';
const L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const disclaimer = `General education, not investment or tax advice. Auction prices, yields, terms, and amounts are the Bank of Canada's treasury-bill results for the December 1, 2026 auction, and the selected yield series are the Bank's observations dated in the text, all read December 6, 2026. Bidding rules are the Standard Terms for Auctions of Government of Canada Securities effective September 2, 2025, and the one-page overview of the same date. The price-to-yield formula, including the $990.13 example, is Finance Canada's securities technical guide, page dated in the Sources. The 2025 matured-bill instruction is the CRA line 12100 page modified January 20, 2026. The 14 percent rate is the 2026 federal bracket on taxable income up to $58,523. The $10,000 face amount, the purchase cost of $9,925.092, and the after-tax figure apply that published auction price to an illustration holding. Provincial tax is not calculated. A dealer's commission is not published on these pages.`;

const content = `<div class="container">

    <div class="hook">
        A treasury bill does not pay a coupon. <span class="highlight">You buy it below face value, and the Government of Canada pays the face value at maturity.</span> This page, in <a href="${HUB}">Bonds, GICs and cash</a>, is how the bill is auctioned, how the discount becomes a yield, and how a retail account actually gets one.
    </div>

    <p>A Government of Canada treasury bill is a short-term debt sold at a discount to face value. At the December 1, 2026 auction the Bank of Canada reported three regular bills, of 98, 182, and 364 days. Retail buyers usually purchase an existing bill through a dealer in multiples of $1,000 of face value. A bid at the auction itself is at least $100,000 and is submitted through a government securities distributor.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Regular treasury bills have a maturity of one month or more. Cash-management bills are a separate, shorter instrument.</li>
            <li>Only government securities distributors bid directly, through the Bank of Canada Auction System. Customers bid through a distributor, and only with a bidder identification number.</li>
            <li>On December 1, 2026 the 98-day bill's average price was 99.25092 per 100 of face value and its average yield was 2.811 percent. The 182-day average yield was 2.989 percent. The 364-day average yield was 3.215 percent.</li>
            <li>Finance Canada's formula uses a 365-day year. Applied to that 98-day price, it reproduces the 2.811 percent average yield.</li>
            <li>For a bill that matured in 2025, the CRA says to report the discount as interest. A sale before maturity can also produce a capital gain or loss. The page's examples are still written for 2025.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a treasury bill is</a></li>
            <li><a href="#terms">Which terms are issued</a></li>
            <li><a href="#auction">Who can bid</a></li>
            <li><a href="#retail">How retail buyers get one</a></li>
            <li><a href="#yield">How the discount becomes a yield</a></li>
            <li><a href="#tax">How the discount is taxed</a></li>
            <li><a href="#compare">T-bill, savings account, or GIC</a></li>
            <li><a href="#series">Two published yield series</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a Government of Canada treasury bill?</h2>
    <p>It is a promise by the Government of Canada to pay a fixed face amount on a stated day, sold for less than that amount. <a href="${FORMULA}">Finance Canada's price-and-yield guide</a> says treasury bills are priced at a discount, and that the return is the difference between the purchase price and the par value. There is no coupon cheque along the way. The gain, if you hold to maturity, is that gap.</p>
    <p><a href="${DEBT}">Finance Canada's description of market debt</a> says that, effective November 1995, new treasury bills are issued in global certificate form in the name of CDS &amp; Co., a nominee of the Canadian Depository for Securities Limited. They must be purchased, transferred, or sold, directly or indirectly, through a participant of CDS's Debt Clearing Service, and only in integral multiples of $1,000 of face value. A bill is not a bank deposit in your name. The <a href="${TERMS}">Standard Terms</a> say treasury bills are redeemable at maturity in lawful money of Canada paid to CDS &amp; Co., and that amounts payable are a charge on the Consolidated Revenue Fund.</p>
    <p>That is a different object from a guaranteed investment certificate or a savings account, which are deposits at a financial institution. How those deposits compare with each other is <a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a>. How a bond fund differs from a GIC ladder is <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>. A real return bond, which indexes principal to the consumer price index and is no longer being issued, is <a href="/blog/real-return-bonds-canada/">real return bonds</a>.</p>

    <h2 id="terms">Which terms does the government actually issue?</h2>
    <p>The <a href="${TERMS}">Standard Terms</a> split treasury bills into three defined categories. A regular treasury bill is issued with a maturity of one month or more. A fungible cash-management bill is issued with a maturity of less than three months and shares a maturity date with a regular bill already outstanding. A non-fungible cash-management bill is issued with a maturity of less than three months and does not share that date. <a href="${DEBT}">Finance Canada</a> adds that cash-management bills can be as short as one day, and that their auctions can fall on any business day, typically for next-day delivery and sometimes for same-day delivery.</p>
    <p>The regular bills are what the scheduled auction sells in more than one term at once. The <a href="${RESULTS}">Bank of Canada's results feed</a> for the auction on December 1, 2026 shows three tranches, all issued on December 2, 2026. One had a term of 98 days and matures on March 10, 2027. One had a term of 182 days and matures on June 2, 2027. One had a term of 364 days and matures on December 1, 2027. Those day counts are the terms. The feed does not label them "three-month," "six-month," and "one-year" on the result row. A separate yield series, described below, does use those month labels. The legal category is still a maturity of one month or more. The day count is whatever that week's call for tenders set.</p>

    <h2 id="auction">Who can bid at the auction, and how is the price set?</h2>
    <p>Government securities distributors bid directly. Everyone else bids through them. The <a href="${AUC}">Bank of Canada's auctions page</a>, read December 6, 2026, says the Bank sells the securities at auction to financial market distributors and dealers. The <a href="${TERMS}">Standard Terms</a>, effective September 2, 2025, say each tender is submitted to the Bank, acting for the Minister of Finance, through the Bank of Canada Auction System. Paragraph 3 says customers of distributors may participate by bidding through distributors. A government securities distributor, in the terms' own definition, is an entity the Bank has told it may participate directly.</p>
    <p>The same page lists the primary dealers for treasury bills: Bank of Montreal, Canadian Imperial Bank of Commerce, Desjardins Securities Inc., Laurentian Bank Securities Inc., National Bank Financial Inc., RBC Dominion Securities Inc., Scotia Capital Inc., and The Toronto-Dominion Bank. Primary dealers are a subset of distributors. The <a href="${OVERVIEW}">overview of participation terms</a>, also effective September 2, 2025, says a primary dealer must keep its core Canadian fixed-income operations in Canada and be an investment-dealer member of the Canadian Investment Regulatory Organization. A distributor that is not a primary dealer does not have those two requirements. The overview still says that distributor must show it is regulated to a standard equivalent to the Canadian Investment Regulatory Organization. The overview says that status can be revoked if auction performance and secondary market-making fall to a level that does not represent the activity expected of a primary dealer.</p>
    <p>Competitive bids are filled from the lowest yield upward until the tranche is allotted. The <a href="${TERMS}">Standard Terms</a> say non-competitive bids are accepted in full first, and competitive bids are then accepted in rising order of yield. For treasury bills, non-competitive bids are allotted at the average yield of the accepted competitive bids. Bids are in multiples of $1,000, and each individual bid is for a minimum of $100,000. Each bid states the yield to three decimal places. A distributor may submit one non-competitive bid and up to seven competitive bids for its own account. A customer may submit either one non-competitive bid or up to seven competitive bids, not both, at the same auction. The purchase price for an accepted treasury-bill bid is carried to five decimal places on the basis of price per hundred.</p>
    <p>The size limits are in Table 1 of the terms, and the <a href="${OVERVIEW}">overview</a> repeats them. A primary dealer, and a customer, may bid competitively for 25 percent of the auctioned amount, less an excess net long position. A distributor that is not a primary dealer may bid competitively for 10 percent. A non-competitive bid is capped at 0.5 percent of the auctioned amount, and it does not state a yield. Customers must bid through a distributor, and the overview says a bidder identification number is required to bid at an auction. The government pays no fee or commission on the auction itself. That sentence is about the government's side of the tender. It does not set what a dealer charges a client later.</p>
    <p>The Bank of Canada, other than as the Minister's fiscal agent, may participate in each auction without the bidder limits. On the December 1, 2026 <a href="${RESULTS}">98-day result</a>, the amount offered was $13,400 million and the Bank's purchase was $268 million. That purchase is 2 percent of the amount offered. Customers were allotted 44.69 percent of that tranche and distributors 53.31 percent. The result prints a morning bidding deadline. Settlement, under the terms, runs through CDSX: the distributor's accepted bids settle as a book-entry delivery against payment, and a customer's securities settle through the distributor that submitted the bid.</p>

    <h2 id="retail">How does a retail investor actually buy a treasury bill?</h2>
    <p>Usually in the secondary market, through a dealer that can hold the bill at CDS, and in multiples of $1,000 of face value. The auction minimum of $100,000 is a bid at the tender, not the smallest piece of an existing bill. <a href="${DEBT}">Finance Canada</a> requires purchases, transfers, and sales to go through a CDS participant, in those $1,000 multiples. A person who wants to bid at the auction has to do it as a customer of a government securities distributor, with a bidder identification number, and still meet the $100,000 minimum. That path exists in the terms. It is not how a small cash balance buys a bill.</p>
    <p>A treasury-bill fund or a money-market fund is a third route, and it is a different security. You own units. The fund may hold Government of Canada bills. The unit price is the fund's price, not the face value of any one bill, and selling the unit is a sale of the fund. This page does not name a fund, quote a management fee, or treat a fund yield as the auction yield. A comparison of cash, savings, and treasury-bill funds already on the site is <a href="/blog/cash-vs-psa-vs-cbil-hisa-etf/">cash versus savings versus T-bill ETFs</a>, and the deposit-versus-fund decision is <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETFs</a>. Whether a dealer failure is a different problem from the government failing to pay the bill is a coverage question, not a yield question.</p>
    <p>The price you are offered in a brokerage account is a dealer price. It can differ from the auction average. The auction average is the result of competitive bids that day, not a quote you can demand the next morning. If you sell before maturity, you sell at the price a buyer will pay that day. That price moves as yields move. Holding to the maturity date is the case in which the face value is what the government pays.</p>

    <h2 id="yield">How do you turn a discount price into an annualized yield?</h2>
    <p><a href="${FORMULA}">Finance Canada</a> states the convention. Treasury bills are quoted in yield terms. The yield equals the difference between face value and price, multiplied by 365, divided by the product of the price and the number of days left to maturity. The guide's own example is a price of $990.13 per $1,000 of face amount for a 91-day bill, which the guide says produces an annualized rate of 4.00 percent. The same page says the price can be recovered by rearranging that equation. The year in the formula has 365 days. The guide does not publish a leap-year version of that year count.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the December 1, 2026 auction average price of 99.25092 per 100, on a 98-day bill, runs through that formula to 2.811 percent, which is the average yield the <a href="${RESULTS}">results feed</a> prints. An illustration face amount of $10,000 bought at that price costs $9,925.092. The $74.908 discount is the interest if it is held to maturity. Applying only the 2026 federal rate of 14 percent, that 2.811 percent yield keeps 2.417 percent. Provincial tax is extra.</p>
    <div class="example-calculation">
        <p>Illustration, using the published auction average, not a dealer's offer. Face value $10,000. Price 99.25092 per 100, so the cost is $9,925.092 and the discount to face value is $74.908. Term 98 days. The formula is Finance Canada's: (face − price) ÷ price × 365 ÷ days. On a price per 100, that is (100 − 99.25092) ÷ 99.25092 × 365 ÷ 98 = 2.811 percent, matching the auction's average yield of 2.811 percent when rounded to three decimal places. The 14 percent rate is the 2026 federal rate on taxable income up to $58,523, from the <a href="${RATES}">CRA current-year page</a>. Federal tax on the yield is 2.811 × 0.14. The yield kept after that federal slice is 2.811 × 0.86 = 2.417 percent. This block assumes the whole discount falls inside that one federal bracket. It does not subtract provincial or territorial tax.</p>
    </div>
    <p>The same formula fits the other two tranches of that auction. The <a href="${RESULTS}">182-day result</a> shows an average price of 98.53148 and an average yield of 2.989 percent. The 364-day result shows an average price of 96.89341 and an average yield of 3.215 percent. The amounts offered were $4,800 million for each of those two tranches, against $13,400 million for the 98-day bill. A longer bill at that auction cleared at a higher yield. That is a fact about December 1, 2026. It is not a rule that a longer bill must always yield more.</p>

    <h2 id="tax">How is the discount taxed?</h2>
    <p>On the CRA's instructions for a bill that matured in 2025, the discount is interest. The <a href="${L121}">line 12100 page</a>, modified January 20, 2026, says: if a treasury bill matured in 2025, report as interest the difference between the price you paid and the proceeds of disposition shown on your T5008 slip or account statement. If you disposed of a treasury bill before maturity in 2025, you may also have to report a capital gain or loss. The line 12100 page points that second piece to Guide T4037. This page does not restate that guide. The longer treatment of interest, including a compound GIC that accrues before it pays cash, is <a href="/blog/interest-income-tax-canada/">how interest income is taxed</a>.</p>
    <p>Those sentences are written for the 2025 tax year. The page, read December 6, 2026, has not been replaced with a 2026 version of the treasury-bill paragraph. This page does not invent the 2026 wording. The page's instruction is to report that difference as interest. It does not put the discount on a dividend line, and the capital-gain sentence on the same page is the separate one for a sale before maturity. The rate that applies in a taxable account is your marginal rate. The <a href="${RATES}">CRA's 2026 federal table</a> taxes the portion of taxable income from $0 to $58,523 at 14 percent, and the next portion, up to $117,045, at 20.5 percent. Your province adds its own tax. The page does not print a 2027 federal table.</p>
    <p>Where the bill sits changes whether line 12100 sees it. In a non-registered account, the 2025 instruction above is the one the CRA has printed. A registered account has its own rules, and this page does not recast them. The account-order question, once the tax character is interest, is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>. A ladder of deposits, if the job is a known date rather than a bill you can sell, is <a href="/blog/gic-ladder-canada/">building a GIC ladder</a>.</p>

    <h2 id="compare">How do the rules differ from a savings account or a GIC?</h2>
    <p>The issuer, the way the return is set, and what happens if you want the money early are different contracts. This table does not compare rates. A savings rate or a GIC rate posted by one bank is that bank's price, and it is not in the auction results. Deposit insurance limits are not restated here. They are in <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>Rules, not rates. Treasury-bill facts are from Finance Canada and the Standard Terms effective September 2, 2025. Deposit products are described only at that level of contract. No bank's posted rate is used. Reviewed December 6, 2026.</caption>
            <thead>
                <tr><th>Rule</th><th>Government of Canada treasury bill</th><th>Savings account</th><th>GIC</th></tr>
            </thead>
            <tbody>
                <tr><td>Who owes the money</td><td>The Government of Canada. Payable out of the Consolidated Revenue Fund.</td><td>The bank, credit union, or other deposit-taker on the account agreement.</td><td>The issuer of the certificate, on the term you bought.</td></tr>
                <tr><td>How the return is set</td><td>A discount to face value. No coupon.</td><td>Interest credited on the terms of the account.</td><td>Interest on a term deposit. A compound contract can accrue before it pays cash.</td></tr>
                <tr><td>Smallest piece</td><td>Multiples of $1,000 of face value in the market. An auction bid is at least $100,000.</td><td>Set by the institution. Not printed on the auction pages.</td><td>Set by the issuer. Not printed on the auction pages.</td></tr>
                <tr><td>If you need the cash early</td><td>You sell the bill at the market price. The face value is paid at maturity.</td><td>Access follows the account. Some accounts are immediate. Some require notice.</td><td>A non-redeemable certificate stays to maturity. A cashable one follows its own terms.</td></tr>
                <tr><td>Does the value on the statement move?</td><td>Yes, if it is marked to the market before maturity.</td><td>The deposit balance is the deposit, plus interest credited.</td><td>A non-redeemable GIC held to maturity does not reprice the way a bond does.</td></tr>
                <tr><td>Tax character in a taxable account</td><td>The discount is interest when the bill matures, on the CRA's 2025 instruction. An early sale can also be a capital gain or loss.</td><td>Interest when it is paid or credited.</td><td>Interest. A compound GIC is reported as each investment year ends. See the interest guide.</td></tr>
            </tbody>
        </table>
    </div>
    <p>A bill can be the cash you might sell. A GIC matches a date you can name, and you give up the sale. A savings account matches cash you might spend on the account's own access rule. Using all three is coherent when each one has a different job. Using three of them for the same emergency balance is three versions of cash.</p>

    <h2 id="series">Which published yield should you read, and which date is on it?</h2>
    <p>Read the series name and the date, because the Bank publishes more than one treasury-bill yield. The <a href="${YIELDS}">selected treasury-bill group</a> includes an "auction - average yields" trio and a separate "Treasury bills" trio. For the auction on December 1, 2026, the auction-average series prints 2.81 percent for three months, 2.99 percent for six months, and 3.22 percent for one year. Those are the result-feed averages of 2.811, 2.989, and 3.215 percent, rounded to two decimals. They are the same auction, shown with less precision.</p>
    <p>The other series in that group is weekly, and the latest observation read on December 6, 2026 is dated November 25, 2026. It prints 2.59 percent for one month, 2.69 percent for three months, 2.99 percent for six months, and 3.06 percent for one year. Those are not the December 1 auction averages. A one-month figure does not appear on the regular auction result, because that auction's shortest regular bill was 98 days. Mixing the November 25 selected yields with the December 1 auction yields will make a comparison that the Bank did not publish.</p>
    <p>Neither series is the yield a dealer will show you on a specific bill in a specific account on December 6, 2026. The dealer price was not published in these feeds. If a screen in your account shows a different number, the screen is a quote. The figures on this page are the auction and the Bank's selected series, each with its own date.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can an individual bid at the treasury-bill auction?</h3>
    <p>Only as a customer of a government securities distributor, with a bidder identification number, and only for a bid of at least $100,000. Distributors bid directly through the Bank of Canada Auction System. The usual retail purchase is a bill already issued, in multiples of $1,000 of face value, through a dealer.</p>
    <h3>Is the December 1, 2026 average yield the rate a brokerage will pay?</h3>
    <p>No. It is the average yield of the accepted competitive bids at that auction. A later purchase is at the dealer's price. The selected yields dated November 25, 2026 are a second Bank of Canada series, not that auction.</p>
    <h3>Does a treasury bill pay interest along the way?</h3>
    <p>No coupon is paid. Finance Canada describes the return as the difference between the price and the par value. The CRA's line 12100 page tells you to report that difference as interest when a bill matured in 2025.</p>
    <h3>What if the bill is sold before it matures?</h3>
    <p>The line 12100 page says you may also have a capital gain or a capital loss, and it points to Guide T4037. The sale price is a market price. It can be above or below what you paid. This page does not compute that gain.</p>
    <h3>Are cash-management bills the same as the 98-day bill?</h3>
    <p>No. The Standard Terms define cash-management bills as treasury bills issued with a maturity of less than three months. The 98-day bill at the December 1, 2026 auction is a regular bill, which the terms define as a maturity of one month or more.</p>
    <h3>Is the yield formula different in a leap year?</h3>
    <p>Finance Canada's guide uses a 365-day year for the treasury-bill yield. It does not publish a separate leap-year count. The December 1, 2026 auction prices reproduce the published average yields with that 365-day year count.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RESULTS}">Bank of Canada Valet: Treasury bill auction results (AUC_TBILL_RESULTS)</a>, December 1, November 17, and October 20, 2026 auctions, reviewed December 6, 2026</li>
        <li><a href="${YIELDS}">Bank of Canada Valet: selected treasury bill yields, auction averages and weekly series</a>, reviewed December 6, 2026</li>
        <li><a href="${AUC}">Bank of Canada: Government securities auctions, including primary dealers for treasury bills</a>, reviewed December 6, 2026</li>
        <li><a href="${TERMS}">Bank of Canada: Standard Terms for Auctions of Government of Canada Securities</a>, effective September 2, 2025, reviewed December 6, 2026</li>
        <li><a href="${OVERVIEW}">Bank of Canada: Overview of terms of participation in auctions</a>, effective September 2, 2025, reviewed December 6, 2026</li>
        <li><a href="${DEBT}">Department of Finance Canada: Description of Government of Canada market debt instruments</a>, page date July 16, 2026, reviewed December 6, 2026</li>
        <li><a href="${FORMULA}">Department of Finance Canada: Determining bond and treasury bill prices and yields</a>, reviewed December 6, 2026</li>
        <li><a href="${L121}">Canada Revenue Agency: Line 12100, Interest and other investment income</a>, modified January 20, 2026, reviewed December 6, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Federal and provincial tax rates for 2026</a>, modified June 25, 2026, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/real-return-bonds-canada/">Real return bonds: indexation, tax, and the end of issuance</a></li>
        <li><a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a></li>
        <li><a href="/blog/gic-ladder-canada/">How to build a GIC ladder</a></li>
        <li><a href="/blog/how-bonds-work-canada/">How a bond's coupon, price and yield differ</a></li>
        <li><a href="/blog/bond-ladder-canada/">How to build a bond ladder</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETFs</a></li>
        <li><a href="/blog/cash-vs-psa-vs-cbil-hisa-etf/">Cash, savings, and T-bill ETFs</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">CDIC coverage, explained</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A bill is one way to hold the cash sleeve. The account around it decides the tax.</strong></p>
        <p>The Canadian Investing Guide covers the order of accounts and what belongs in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/strip-bonds-canada/">Strip bonds in Canada</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed in Canada</a> &middot; <a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a> &middot; <a href="/blog/gic-vs-hisa-canada/">GIC versus HISA</a> &middot; <a href="/blog/gic-ladder-canada/">How to build a GIC ladder</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const treasuryBillsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'treasury-bills-canada',
  title: 'Treasury Bills in Canada: How T-Bills Work and How to Buy Them',
  excerpt:
    'Government of Canada treasury bills are discount securities sold at auction. See who can bid, how a retail account buys one, and how the December 1, 2026 prices become yields.',
  content,
});
