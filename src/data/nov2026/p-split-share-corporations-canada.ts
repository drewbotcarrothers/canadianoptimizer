import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/investing/dividend-investing/';
const QV = 'https://www.quadravest.com/dfn-fund-features';
const AIF = 'https://www.quadravest.com/_files/ugd/78f11d_5e72c671dc3d4c60919dd3bb9528d823.pdf';
const CRA_DIV = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12000-taxable-amount-dividends-eligible-other-than-eligible-taxable-canadian-corporations.html';
const CRA_DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const CRA_WS = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf';
const CRA_CORP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/';

const disclaimer = `General education, not investment or tax advice. Dividend 15 Split Corp. figures come from Quadravest's fund-features page and the February 23, 2026 annual information form, both read December 26, 2026. Preferred and Class A objectives, the $10.00 and $15.00 issue prices, and the December 1, 2029 termination date are the issuer's published terms, not a promise that those amounts will be paid. The 138% eligible-dividend gross-up and the 15.0198% federal credit come from CRA's 2025 Federal Worksheet, read the same day. Example share counts are illustrations. Confirm the current NAV, distribution, and prospectus before you buy either class.`;

const content = `<div class="container">

    <div class="hook">
        A split-share preferred can advertise a fixed monthly dividend while the Class A share carries the leftover risk. <span class="highlight">Dividend 15 Split Corp. targets $0.05833 a month on the preferred and $0.10 on the Class A share.</span> The rest of the income decisions sit in the <a href="${HUB}">dividend investing hub</a>.
    </div>

    <p>A split-share corporation holds a stock portfolio and issues two listed classes: a preferred share with a fixed cumulative dividend, and a Class A share that receives the residual. Quadravest's Dividend 15 Split Corp. page says the preferred dividend is $0.05833 a month, to yield 7.00% on the original issue price, with a termination date of December 1, 2029.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${QV}">Quadravest</a> describes Dividend 15 Split Corp. as an investment corporation that holds mainly 15 Canadian dividend payers and issues Preferred shares and Class A shares.</li>
            <li>The preferred objective is a fixed cumulative monthly dividend of $0.05833 and repayment of the $10.00 original issue price at termination. The Class A objective is a monthly dividend initially targeted at $0.10.</li>
            <li>The company designates dividends on both classes as eligible dividends unless it indicates otherwise. Eligible dividends can use the <a href="${CRA_DTC}">dividend tax credit</a> in a taxable account.</li>
            <li>The December 15, 2026 NAV on the fund-features page was $17.89, with a distribution of $0.00 that day. NAV is not a promised redemption value for either class.</li>
            <li>This page does not recommend DFN or any other split-share. Preferred dividends can be suspended if coverage tests fail. Read the prospectus.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: Quadravest's published DFN preferred and Class A objectives set beside CRA's eligible-dividend rules, with a labelled illustration that splits a $17.89 unit NAV between a $10.00 preferred claim and the residual Class A claim.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#structure">How does a split-share corporation work?</a></li>
            <li><a href="#dfn">What does Dividend 15 Split Corp. publish?</a></li>
            <li><a href="#example">A labelled NAV illustration</a></li>
            <li><a href="#tax">How are the dividends taxed?</a></li>
            <li><a href="#risk">What can go wrong for each class?</a></li>
            <li><a href="#choose">When does each class fit?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="structure">How does a split-share corporation work?</h2>
    <p>The corporation raises capital by issuing preferred shares and Class A shares, then buys a portfolio. Preferred holders have a priority claim on dividends and on the original issue price at termination. Class A holders get the leftover income and the leftover value after the preferred claim. That leftover is leverage: Class A gains more when the portfolio rises and loses more when it falls.</p>
    <p>The OSC's investor site notes that preferred shares generally pay dividends before common shares, and that common shareholders are paid last if a company is wound up. A split-share Class A share is the residual claim in this structure. It is not the same as a plain common share of one bank.</p>
    <p>Split-share corporations are mutual fund corporations. CRA's corporate-rate page is about operating companies, not about this product. The investor tax result depends on the dividends the split-share corporation designates and on any capital gain when the shares are sold. The <a href="${CRA_DIV}">CRA dividend page</a> is the reporting rule for taxable Canadian dividends.</p>

    <h2 id="dfn">What does Dividend 15 Split Corp. publish?</h2>
    <p><a href="${QV}">Quadravest's DFN fund-features page</a>, read December 26, 2026, lists core holdings that include Bank of Montreal, Bank of Nova Scotia, BCE, CIBC, Enbridge, Manulife, National Bank, Royal Bank, Sun Life, TELUS, Thomson Reuters, Toronto-Dominion Bank, TransAlta, and TC Energy. The page says holdings are expected to range between 4% and 8% in weight, and that 15% of net asset value may be invested outside the core holdings.</p>
    <p>The preferred objective is a fixed cumulative monthly cash dividend of $0.05833, described as a 7.00% yield on the original issue price, plus repayment of that issue price on or about December 1, 2029, subject to further five-year extensions. The Class A objective is a monthly dividend initially targeted at $0.10, described as an 8.0% yield on the original issue price, plus at least the Class A original issue price at termination. The February 23, 2026 annual information form states the preferred issue price as $10.00 and the Class A issue price as $15.00.</p>
    <p>The same fund-features page shows a December 15, 2026 NAV of $17.89, a distribution of $0.00 on that line, and a DBRS preferred rating of Pfd-3 as of March 27, 2026. A rating is not a guarantee. The page also says dividends on both classes are designated eligible dividends unless the company indicates otherwise.</p>

    <div class="table-wrapper">
        <table>
            <caption>Dividend 15 Split Corp. published terms, from Quadravest pages read December 26, 2026</caption>
            <thead>
                <tr><th>Item</th><th>Preferred (DFN.PR.A)</th><th>Class A (DFN)</th></tr>
            </thead>
            <tbody>
                <tr><td>Original issue price</td><td>$10.00</td><td>$15.00</td></tr>
                <tr><td>Published dividend objective</td><td>$0.05833 a month, cumulative</td><td>$0.10 a month, initially targeted</td></tr>
                <tr><td>Yield on original issue price</td><td>7.00%</td><td>8.0%</td></tr>
                <tr class="highlight-row"><td>Termination date</td><td>December 1, 2029, extendable</td><td>December 1, 2029, extendable</td></tr>
                <tr><td>Claim at termination</td><td>Original issue price, in priority</td><td>At least original issue price, then residual</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies the issuer's objectives. Market prices differ from issue prices. A preferred bought above $10.00 does not yield 7.00% on the purchase price.</p>

    <h2 id="example">What does a labelled NAV illustration show?</h2>
    <p>The illustration uses the December 15, 2026 unit NAV of $17.89 and the $10.00 preferred issue price. It is not a quote of either share's market price.</p>

    <div class="example-box">
        <strong>Example: illustration of a preferred claim against a $17.89 unit NAV</strong>
        <div class="example-calculation">
            <div class="line"><span>Published unit NAV, December 15, 2026</span><span>$17.89</span></div>
            <div class="line"><span>Preferred original issue price</span><span>$10.00</span></div>
            <div class="line total"><span>Illustration residual for the Class A share</span><span>$7.89</span></div>
        </div>
        <p>$17.89 minus $10.00 is $7.89. That residual is an illustration of the structure, not the Class A NAV the company would publish for a trade. Market prices, accrued dividends, and the exact unit definition in the prospectus can differ. If the unit NAV fell to $10.00, the illustration residual would be zero and the preferred claim would use the whole unit.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration of one year of the published preferred dividend</strong>
        <div class="example-calculation">
            <div class="line"><span>Monthly preferred dividend objective</span><span>$0.05833</span></div>
            <div class="line"><span>Twelve months</span><span>$0.69996</span></div>
            <div class="line total"><span>Yield on the $10.00 issue price</span><span>7.00%</span></div>
        </div>
        <p>$0.05833 × 12 = $0.69996, which is 7.00% of $10.00, matching the issuer's stated yield on the original issue price. A buyer who pays more than $10.00 earns a lower yield on cost. The dividend is an objective, not a guaranteed payment.</p>
    </div>

    <h2 id="tax">How are the dividends taxed?</h2>
    <p>If the corporation designates the dividends as eligible, a Canadian resident reports the taxable amount and can claim the dividend tax credit in a taxable account. For 2025, <a href="${CRA_WS}">CRA's Federal Worksheet</a> grosses an eligible dividend up by multiplying the cash by 138%, and the federal credit is 15.0198% of the taxable amount when no slip is issued. The longer provincial table is <a href="/blog/dividend-tax-credit-by-province-canada/">the dividend tax credit by province</a>.</p>
    <p>Inside a TFSA the credit is unused and the dividend is tax-free. Inside an RRSP the credit is unused and a later withdrawal is ordinary income. A split-share preferred is still equity. It is not a GIC and it is not CDIC-insured. Preferred-share mechanics outside the split-share structure are in <a href="/blog/preferred-shares-canada/">preferred shares in Canada</a>.</p>
    <p>A sale of either class is a capital gain or loss in a non-registered account. Track adjusted cost base, including reinvested dividends if a DRIP applies. That worksheet is the <a href="/blog/adjusted-cost-base-canada-guide/">ACB guide</a>.</p>

    <h2 id="risk">What can go wrong for each class?</h2>
    <p>The preferred dividend is cumulative in the published objective, but payment still depends on the corporation's tests and on board declarations. If portfolio income or asset coverage falls, the Class A dividend is usually cut first. The preferred can still be at risk if coverage falls further. The Class A share can go to a very low price because it is the residual claim.</p>
    <p>Extension risk matters. The termination date can be extended for further five-year periods. A preferred holder who expected $10.00 in 2029 may wait longer. Interest-rate moves change the market price of a fixed preferred dividend even when the cash payment continues.</p>
    <p>Concentration is built in. The portfolio is a short list of Canadian financials, pipelines, telcos, and a few other payers. A bank or pipeline shock hits the whole structure. Sector reading is in <a href="/blog/canadian-bank-stocks-dividend-canada/">Canadian bank dividends</a> and <a href="/blog/utilities-pipelines-telcos-dividends-canada/">utilities, pipelines, and telcos</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Do you want a fixed preferred claim, or the leveraged residual?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Fixed claim: read coverage, rating, retraction terms, and the price versus the $10.00 issue price.</div>
            <div class="flow-node result">Residual: size Class A as equity leverage, not as a bond substitute, and expect the dividend to be the first cut.</div>
        </div>
    </div>
    <p>The flowchart is a reading order. It is not a recommendation to buy either class.</p>

    <h2 id="choose">When does each class fit?</h2>
    <p>The preferred share fits a reader who wants a priority cash claim and can hold price volatility. The Class A share fits a reader who accepts leveraged residual risk. A plain dividend ETF fits a reader who does not want two classes.</p>
    <div class="table-wrapper">
        <table>
            <caption>Split-share classes compared by job, using the issuer's published structure</caption>
            <thead>
                <tr><th>Choice</th><th>When it can fit</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Preferred share</td><td>You want a priority cash claim and can hold price volatility</td><td>Upside above the fixed dividend; retraction and extension terms</td></tr>
                <tr><td>Class A share</td><td>You accept leverage to the portfolio and a variable dividend</td><td>Priority; the dividend can be cut or stopped</td></tr>
                <tr><td>Plain dividend ETF</td><td>You want one holding without a split capital structure</td><td>The preferred's priority claim</td></tr>
            </tbody>
        </table>
    </div>
    <p>A plain Canadian dividend ETF is the comparison for someone who does not want two classes. VDY, for example, is a single ETF. The stocks-versus-ETF decision is <a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">dividend stocks versus dividend ETFs</a>.</p>

    <h2>Which mistakes show up with split shares?</h2>
    <p>The usual mistakes are treating the preferred as a GIC, quoting the issue-price yield after buying at a premium, and treating the Class A target dividend as a fixed contract.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> treating the preferred as a GIC, using the 7.00% issue-price yield after buying at a premium, ignoring the termination extension, and treating the Class A yield as a stable income rate. The Class A dividend is a target, not a contract like the preferred's cumulative objective.
    </div>
    <ul class="checklist">
        <li>Read the prospectus coverage tests before you buy either class.</li>
        <li>Compare the market price with the original issue price before you quote the yield.</li>
        <li>Confirm whether the current dividend is still being declared.</li>
        <li>Note the termination date and any extension.</li>
        <li>Treat Class A as leveraged equity.</li>
        <li>Keep the T5 and track ACB in a non-registered account.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for the broker</strong>
        <p>"Please confirm the current declared dividend on the preferred and on the Class A share, the latest asset coverage, and whether a retraction or termination notice is outstanding. Please send the prospectus link, not a yield quote alone."</p>
    </div>

    <h2>How do retractions and the termination date change the hold?</h2>
    <p>A split-share prospectus usually lets a holder retract shares on stated dates, often monthly or annually, at a formula price. This page does not quote DFN's current retraction formula, because the fund-features page reviewed today does not print that formula. Read the prospectus before you treat a market sale and a retraction as the same exit. A retraction can have a notice deadline and a fee.</p>
    <p>The termination date is the other clock. Quadravest's page says December 1, 2029, subject to further five-year extensions. An extension can be good news for a preferred holder who wants the dividend to continue, and unwelcome news for a holder who planned on the $10.00 repayment in 2029. Ask whether an extension has already been announced before you buy a preferred share for a dated cash need.</p>
    <p>Market price and retraction value can diverge. A preferred share trading above $10.00 can still be retracted at a formula tied to the issue price or to NAV, depending on the prospectus. Paying a premium for a 7.00% issue-price yield is a different trade from holding to termination. Write the purchase price, the current dividend, and the next retraction date on the same line.</p>
    <p>Class A shares can also be retracted, often together with preferred shares in a paired retraction. An unpaired sale on the exchange is simpler and depends on the bid. Thin trading can make the spread wider than the monthly dividend. Check the quoted spread on the day you sell, not the yield on the marketing page.</p>

    <h2>When should a professional review the holding?</h2>
    <p>Ask a licensed advisor or a tax professional when the position is large, when a retraction is planned, or when the shares sit in a corporation. This page does not compute corporate tax on investment income. The personal dividend credit is a personal-return item.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is a split-share corporation?</h3>
    <p>It is an investment corporation that holds a stock portfolio and issues preferred shares and Class A shares. The preferred has a priority dividend and capital claim. The Class A share gets the residual.</p>
    <h3>What dividend does DFN.PR.A target?</h3>
    <p>Quadravest's fund-features page says the preferred objective is $0.05833 a month, a 7.00% yield on the original issue price, with termination on or about December 1, 2029.</p>
    <h3>Are split-share dividends eligible dividends?</h3>
    <p>Dividend 15 Split Corp. says it designates dividends on both classes as eligible dividends unless it indicates otherwise. Confirm the current designation and the T5.</p>
    <h3>Is the preferred share a deposit?</h3>
    <p>No. It is an equity share of a mutual fund corporation. It is not a GIC and it is not CDIC-insured.</p>
    <h3>What was the December 15, 2026 NAV on the DFN page?</h3>
    <p>Quadravest's fund-features page showed a December 15, 2026 NAV of $17.89, with a distribution of $0.00 on that line. NAV changes daily.</p>
    <h3>Can the termination date be extended?</h3>
    <p>Yes. The issuer's page says the December 1, 2029 termination date is subject to further five-year extensions.</p>
    <h3>Which class is cut first if income falls?</h3>
    <p>The Class A dividend is the residual and is usually reduced first. The preferred can still be at risk if coverage falls further. Read the prospectus tests.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${QV}">Quadravest: Dividend 15 Split Corp. fund features, holdings, NAV, and dividend objectives</a>, reviewed December 26, 2026</li>
        <li><a href="${AIF}">Dividend 15 Split Corp. annual information form, February 23, 2026</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DIV}">Canada Revenue Agency: lines 12000 and 12010, taxable dividends</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DTC}">Canada Revenue Agency: federal dividend tax credit</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_WS}">Canada Revenue Agency: 2025 Federal Worksheet, lines 12000 and 40425</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_CORP}">Canada Revenue Agency: corporation tax rates</a>, reviewed December 26, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney (OSC): common and preferred shares</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ex-dividend-date-canada/">Ex-dividend dates and T+1</a></li>
        <li><a href="/blog/canadian-reit-distributions-income-canada/">Canadian REIT distributions</a></li>
        <li><a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">Dividend stocks versus dividend ETFs</a></li>
        <li><a href="/blog/canadian-life-insurer-dividends/">Life-insurer dividends</a></li>
        <li><a href="/blog/preferred-shares-canada/">Preferred shares in Canada</a></li>
        <li><a href="/blog/canadian-dividend-etfs-compared/">Canadian dividend ETFs compared</a></li>
        <li><a href="/blog/dividend-tax-credit-by-province-canada/">Dividend tax credit by province</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Two share classes split one portfolio. They do not split the market risk away.</strong></p>
        <p>The Canadian Investing Guide is the account and portfolio companion. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const splitShareCorporationsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'dividend-investing',
  slug: 'split-share-corporations-canada',
  title: 'Split-Share Corporations in Canada: Preferred vs Class A',
  excerpt:
    'A split-share preferred has a priority dividend; the Class A share takes the residual risk. DFN’s preferred objective is $0.05833 a month on a $10 issue price.',
  content,
});
