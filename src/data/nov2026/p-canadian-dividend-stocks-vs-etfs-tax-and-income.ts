import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/investing/dividend-investing/';
const VDY = 'https://www.vanguard.ca/en/investor/products/products-group/etfs/VDY';
const CRA_DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const CRA_DIV = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12000-taxable-amount-dividends-eligible-other-than-eligible-taxable-canadian-corporations.html';
const CRA_MF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3/tax-treatment-mutual-funds.html';
const WS_WHT = 'https://help.wealthsimple.com/hc/en-ca/articles/360056584994-Non-resident-withholding-taxes-and-how-to-minimize-them';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/';

const disclaimer = `General education, not investment or tax advice. VDY figures come from Vanguard Canada's fund page read December 26, 2026: MER 0.22%, 59 stocks as at November 30, 2026, and the top-ten weights on that date. Wealthsimple's Help Centre page on withholding was the source used on the site for the 15% US treaty rate; confirm the current Help Centre article before you place a US holding. Example portfolio amounts are illustrations. This page does not rank stocks or funds.`;

const content = `<div class="container">

    <div class="hook">
        A handful of Canadian dividend stocks can match an ETF's yield and still concentrate the portfolio in banks. <span class="highlight">VDY held 59 stocks, with Royal Bank at 15.26% of the fund on November 30, 2026.</span> The rest of the income decisions sit in the <a href="${HUB}">dividend investing hub</a>.
    </div>

    <p>Canadian dividend stocks give control of each holding and each tax lot. A Canadian dividend ETF gives a published basket and a fee. Vanguard's VDY page, read December 26, 2026, lists a 0.22% MER, 59 stocks, and a 12-month yield of 3.21% as at November 30, 2026. Eligible Canadian dividends can use the dividend tax credit only in a taxable account.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${VDY}">VDY</a> is a Canadian high-dividend ETF with a 0.22% MER and 59 stocks as at November 30, 2026. The top holding, Royal Bank, was 15.26% of the fund.</li>
            <li>A do-it-yourself list of five or ten stocks can have a higher single-name weight than that ETF, with no MER and with more work on filings and rebalancing.</li>
            <li><a href="${CRA_DTC}">CRA</a> allows the dividend tax credit on dividends from taxable Canadian corporations. Foreign dividends do not qualify.</li>
            <li>US dividends can face withholding. A Canadian-listed ETF that holds US stocks generally suffers withholding inside the fund. Account rules are in the <a href="/blog/us-withholding-tax-by-account-canada/">US withholding guide</a>.</li>
            <li>This page does not pick stocks or name a winning ETF. Fees, holdings, and yields change. Read the current facts sheet.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: VDY's November 30, 2026 holdings and 0.22% MER set beside a labelled 10-stock illustration, so a reader can see when a DIY list is more concentrated than the ETF and what the fee costs on a $100,000 illustration.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#difference">What is the real difference?</a></li>
            <li><a href="#concentration">How concentrated is a dividend ETF?</a></li>
            <li><a href="#fee">What does the MER cost?</a></li>
            <li><a href="#tax">How does tax differ by account?</a></li>
            <li><a href="#withholding">Where does foreign withholding leak?</a></li>
            <li><a href="#choose">When do stocks fit, and when does the ETF?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="difference">What is the real difference between dividend stocks and a dividend ETF?</h2>
    <p>A stock is one company. An ETF is a basket with a published method. The OSC's investor site says dividends are not guaranteed and that a board can cut them. Owning one bank concentrates that cut. Owning an ETF spreads it, but a Canadian dividend ETF can still put a large weight in financials and energy.</p>
    <p>Stocks let you skip a company whose payout you do not trust. They also let you create a tax lot and harvest a loss. An ETF rebalances inside the fund. You do not choose which bank is sold when the index changes. The ETF comparison among VDY, XEI, ZDV, CDZ, and XDV is <a href="/blog/canadian-dividend-etfs-compared/">Canadian dividend ETFs compared</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Dividend stocks versus a Canadian dividend ETF, by job</caption>
            <thead>
                <tr><th>Choice</th><th>When it fits</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Individual Canadian dividend stocks</td><td>You will read filings, size positions, and keep ACB lots</td><td>Instant diversification; a cut hits the income harder</td></tr>
                <tr class="highlight-row"><td>Canadian dividend ETF</td><td>You want one trade, a published basket, and a known MER</td><td>Control of each name; you pay the MER every year</td></tr>
                <tr><td>Both</td><td>A core ETF plus a small stock sleeve you will actually monitor</td><td>Simplicity; overlap if the stocks are already in the ETF</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a job description. It is not a ranking. A stock list that copies the ETF's top ten is an expensive way to own the same concentration.</p>

    <h2 id="concentration">How concentrated is a Canadian dividend ETF?</h2>
    <p>VDY's page, with holdings as at November 30, 2026, lists Royal Bank at 15.25860%, Toronto-Dominion Bank at 11.06768%, Bank of Montreal at 6.51407%, Enbridge at 6.12884%, Bank of Nova Scotia at 6.04719%, Canadian Natural Resources at 5.56496%, CIBC at 5.55343%, Suncor at 4.54414%, Manulife at 4.11867%, and TC Energy at 3.88843%. Those ten weights sum to about 68.7% of the fund.</p>
    <p>A DIY portfolio of those same ten names, equally weighted, would put 10% in each. That is less single-name concentration than VDY's top holding, and more work. A DIY portfolio of five banks would be more concentrated than the ETF. Count the names and the weights before you call a stock list diversified.</p>

    <div class="chart-container">
        <h3>VDY top holdings as at November 30, 2026</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">RY</div>
                <div class="bar-wrapper"><div class="bar" style="width: 76%;"><span>15.26%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">TD</div>
                <div class="bar-wrapper"><div class="bar" style="width: 55%;"><span>11.07%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">BMO</div>
                <div class="bar-wrapper"><div class="bar" style="width: 33%;"><span>6.51%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">ENB</div>
                <div class="bar-wrapper"><div class="bar" style="width: 31%;"><span>6.13%</span></div></div>
            </div>
        </div>
        <p>Royal Bank and Toronto-Dominion together were more than a quarter of VDY on November 30, 2026. An ETF label does not remove bank concentration. The bars use the weights Vanguard published.</p>
    </div>

    <h2 id="fee">What does the MER cost on an illustration?</h2>
    <p>VDY's MER is 0.22%. On a labelled $100,000 illustration, 0.22% is $220 a year, taken inside the fund. A stock list has no MER. It can still have commissions, bid-ask spreads, and the cost of the reader's time. The fee drag math for index funds is <a href="/blog/mer-drag-index-funds-canada/">MER drag</a>.</p>

    <div class="example-box">
        <strong>Example: illustration of VDY's 0.22% MER on $100,000</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration balance</span><span>$100,000</span></div>
            <div class="line"><span>MER</span><span>0.22%</span></div>
            <div class="line total"><span>Illustration annual fee drag</span><span>$220</span></div>
        </div>
        <p>$100,000 × 0.22% = $220. The illustration ignores trading costs and taxes. It is not a forecast of VDY's return. A stock portfolio that costs more than $220 a year in commissions and spreads is not automatically cheaper.</p>
    </div>

    <h2 id="tax">How does tax differ by account?</h2>
    <p>Eligible Canadian dividends from stocks or from a Canadian equity ETF can use the dividend tax credit in a non-registered account. <a href="${CRA_DIV}">CRA</a> says that without a slip, eligible dividends are multiplied by 138% to get the taxable amount. The credit is claimed on line 40425. Inside a TFSA or RRSP the credit is unused.</p>
    <p>An ETF can also distribute capital gains and return of capital. VDY's 2025 annual breakdown on the Vanguard page shows $2.19840 of eligible dividends, $0.76462 of capital gains, and $0.00151 of return of capital, totalling $2.96453 a unit. A stock dividend is usually just the dividend. The ETF slip can be a mix. CRA's <a href="${CRA_MF}">mutual-fund page</a> says reinvested distributions are still taxable.</p>
    <p>Stocks make tax-loss selling easier, because one holding can be down while the ETF is up. The superficial-loss rule still applies. Account placement is <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset location</a>. Taxable-account dividend versus growth is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth</a>.</p>

    <h2 id="withholding">Where does foreign withholding leak?</h2>
    <p>CRA says foreign dividends do not qualify for the dividend tax credit. A US stock held directly in a TFSA generally faces 15% US withholding that cannot be recovered. The same stock in an RRSP can be exempt under the Canada-US treaty if the broker has the treaty form on file. A taxable account can usually claim a foreign tax credit. Those account rules are the <a href="/blog/us-withholding-tax-by-account-canada/">US withholding guide</a>.</p>
    <p>A Canadian-listed Canadian dividend ETF such as VDY holds Canadian stocks, so US withholding is not the main leak. A Canadian-listed global dividend ETF can suffer withholding inside the fund, which an RRSP cannot recover. Read the fund's holdings before you use the RRSP treaty as a reason to buy a Canadian-listed US fund.</p>

    <h2 id="choose">When do stocks fit, and when does the ETF fit?</h2>
    <p>A stock list fits a reader who will read filings and rebalance. A low-MER Canadian dividend ETF fits a reader who wants one trade and a published basket, with the concentration still visible in the holdings.</p>
    <div class="flowchart">
        <div class="flow-node decision">Will you read filings and rebalance a stock list at least once a year?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: a stock list can fit if no single name is a large share of the portfolio.</div>
            <div class="flow-node result">No: a low-MER Canadian dividend ETF is the simpler income sleeve, with the concentration still visible in the holdings list.</div>
        </div>
    </div>
    <p>The flowchart is a work test. If the stock list will not be maintained, the ETF's fee is the cost of a process you will follow.</p>

    <ul class="checklist">
        <li>Write the income job: cash to spend, or total return with dividends reinvested.</li>
        <li>Count names and weights. Compare them with the ETF's top ten.</li>
        <li>Price the MER against commissions and spreads on your actual trade size.</li>
        <li>Place eligible Canadian dividends with the tax credit in mind, after registered room.</li>
        <li>Keep ACB for every stock and every ETF lot in a non-registered account.</li>
        <li>Read the payout coverage before you buy a high yield. That check is the <a href="/blog/dividend-yield-traps-canada/">yield-trap guide</a>.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for a broker or a planner meeting</strong>
        <p>"The goal is Canadian dividend income. Please show the top-ten weight of the ETF, the MER, and the 2025 tax breakdown. If ten stocks are held instead, what is the largest single-name weight, and who tracks ACB?"</p>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong> calling a five-bank list diversified, ignoring that VDY's top ten were about 68.7% of the fund, and putting a US dividend stock in a TFSA because the yield looked higher. Foreign dividends do not get the Canadian dividend tax credit.
    </div>

    <h2>How many stocks does a DIY list need before it is a different product?</h2>
    <p>VDY held 59 stocks as at November 30, 2026. A reader who holds eight Canadian dividend stocks is not holding a smaller VDY. The eight names can miss whole sectors the ETF still owns, and one cut can remove a large share of the income. Write the largest position as a percentage of the sleeve. If one name is above the ETF's top holding of 15.26%, the DIY list is more concentrated than VDY on that measure, even if the yield is similar.</p>
    <p>Rebalancing is the other difference. An ETF rebalances inside the fund when the index changes. A stock list drifts when one bank rallies. Selling the winner in a non-registered account can realize a capital gain. Holding it lets the sleeve become a one-stock bet. A written rebalance rule, once a year, is part of the cost of the stock list. The ETF's MER is the cost of not doing that work.</p>
    <p>Commissions matter more on small trades. A $220 annual MER on a $100,000 illustration is $220. Ten stock purchases with a commission, plus ten sales at rebalance, can exceed that fee in a single year. A commission-free broker changes the comparison. Price the broker you actually use. The brokerage comparison is <a href="/blog/best-online-brokerages-canada/">best online brokerages in Canada</a>.</p>
    <p>Currency is usually not the issue for a Canadian dividend stock or a Canadian-listed Canadian dividend ETF. It becomes the issue when the "dividend ETF" is a global fund. Read the holdings country allocation. VDY's page shows 100.00% Canada as at November 30, 2026. A global dividend ETF is a different product and can add withholding that a Canadian bank dividend does not.</p>

    <h2>When should a professional review the choice?</h2>
    <p>Ask a licensed advisor when the sleeve is large, when US holdings and treaty forms are involved, or when a corporation will hold the stocks. This page does not compute a household's marginal rate. The provincial credit table is <a href="/blog/dividend-tax-credit-by-province-canada/">the dividend tax credit by province</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is a Canadian dividend ETF more diversified than five bank stocks?</h3>
    <p>Usually yes on name count. VDY held 59 stocks as at November 30, 2026. Five banks are five names. VDY can still be concentrated: Royal Bank was 15.26% of the fund on that date.</p>
    <h3>What is VDY's MER?</h3>
    <p>Vanguard's VDY page, read December 26, 2026, lists an MER of 0.22% and a management fee of 0.20%.</p>
    <h3>Do ETF distributions get the dividend tax credit?</h3>
    <p>The eligible-dividend portion can. Capital gains and return of capital do not. Read the annual tax breakdown and the T3.</p>
    <h3>Are stock dividends taxed differently from ETF eligible dividends?</h3>
    <p>An eligible dividend from a Canadian corporation is the same credit, whether it arrives from a stock or as the eligible-dividend portion of an ETF distribution. The ETF can add other tax characters on the same cash.</p>
    <h3>Should US dividend stocks sit in a TFSA?</h3>
    <p>A TFSA generally cannot recover the 15% US withholding. An RRSP can be exempt if the US stock is held directly and the treaty form is on file. Confirm the current broker and CRA rules.</p>
    <h3>Does a stock list avoid the MER?</h3>
    <p>Yes. It does not avoid commissions, spreads, or the risk of a single dividend cut. Price those costs on your trade size.</p>
    <h3>What was VDY's 12-month yield on the page?</h3>
    <p>The Vanguard page listed a 12-month yield of 3.21% as at November 30, 2026. Yield changes with price and distributions.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${VDY}">Vanguard Canada: VDY fund facts, MER, holdings, yield, and 2025 tax breakdown</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DTC}">Canada Revenue Agency: federal dividend tax credit</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DIV}">Canada Revenue Agency: taxable amount of dividends</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_MF}">Canada Revenue Agency: tax treatment of mutual funds</a>, reviewed December 26, 2026</li>
        <li><a href="${WS_WHT}">Wealthsimple Help Centre: non-resident withholding taxes</a>, reviewed December 26, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney (OSC): how stocks and dividends work</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ex-dividend-date-canada/">Ex-dividend dates and T+1</a></li>
        <li><a href="/blog/canadian-reit-distributions-income-canada/">Canadian REIT distributions</a></li>
        <li><a href="/blog/split-share-corporations-canada/">Split-share corporations</a></li>
        <li><a href="/blog/canadian-life-insurer-dividends/">Life-insurer dividends</a></li>
        <li><a href="/blog/canadian-dividend-etfs-compared/">Canadian dividend ETFs compared</a></li>
        <li><a href="/blog/canadian-bank-stocks-dividend-canada/">Canadian bank dividends</a></li>
        <li><a href="/blog/diy-etf-portfolio-asset-location-canada/">Asset location</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Control of each stock is useful only if the list is maintained.</strong></p>
        <p>The Canadian Investing Guide is the account and portfolio companion. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const canadianDividendStocksVsEtfsTaxAndIncomePost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'dividend-investing',
  slug: 'canadian-dividend-stocks-vs-etfs-tax-and-income',
  title: 'Canadian Dividend Stocks vs Dividend ETFs: Tax and Income',
  excerpt:
    'Dividend stocks give control and no MER. A Canadian dividend ETF gives a basket and a fee. VDY’s MER is 0.22%, and Royal Bank was 15.26% of the fund.',
  content,
});
