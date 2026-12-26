import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/investing/dividend-investing/';
const CRA_DIV = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12000-taxable-amount-dividends-eligible-other-than-eligible-taxable-canadian-corporations.html';
const CRA_MF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3/tax-treatment-mutual-funds.html';
const OSC_T1 = 'https://www.osc.ca/en/news-events/news/canadian-securities-regulators-announce-move-t1-settlement-cycle';
const CDS_T1 = 'https://www.cds.ca/solutions/cds-key-initiatives/t-1?lang=en';
const MFC = 'https://www.manulife.com/ca/en/about-us/investors/dividends';
const VDY = 'https://www.vanguard.ca/en/investor/products/products-group/etfs/VDY';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/';

const disclaimer = `General education, not investment or tax advice. Settlement timing comes from the Canadian Securities Administrators notice of May 27, 2024, and from CDS, both read December 26, 2026. Manulife's Q3 2026 dividend dates and Vanguard's VDY distribution calendar were read the same day. Example share counts and dollar amounts are illustrations, not a forecast of any dividend. Confirm the issuer's current declaration, your broker's settlement rules, and the tax slip before you trade around a date.`;

const content = `<div class="container">

    <div class="hook">
        Buying the day before a dividend does not lock in the cash if settlement misses the record date. <span class="highlight">Since May 27, 2024, Canadian equity trades settle one business day after the trade.</span> The rest of the income decisions sit in the <a href="${HUB}">dividend investing hub</a>.
    </div>

    <p>An ex-dividend date is the first day a buyer of the shares is not entitled to the declared dividend. In Canada, equity and ETF trades have settled one business day after the trade since May 27, 2024. The Canada Revenue Agency taxes the dividend in the year it is received, including a dividend that is reinvested.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CDS_T1}">CDS</a> says North American securities have settled one business day after the transaction date since May 27, 2024.</li>
            <li>The buyer who wants the dividend must own the shares on the record date. Under T+1, that usually means buying on or before the last trading day before the ex-dividend date.</li>
            <li><a href="${CRA_DIV}">CRA</a> includes Canadian dividends in income when received. A reinvested dividend is still income, as the <a href="${CRA_MF}">mutual-fund tax page</a> states for reinvested distributions.</li>
            <li>Manulife's Q3 2026 common dividend was declared November 4, 2026, with a record date of November 20, 2026, and a payable date of December 21, 2026.</li>
            <li>This page does not tell you to buy a stock for its next dividend. A dividend is not guaranteed, and the share price usually adjusts around the ex-dividend date.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the T+1 settlement rule set beside a live Manulife declaration and a live VDY distribution calendar, with a labelled trade-date example that shows who is entitled to the cash when the buy settles on the record date or one day later.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#dates">What are the four dividend dates?</a></li>
            <li><a href="#t1">How does T+1 change who gets the dividend?</a></li>
            <li><a href="#example">A labelled trade-date illustration</a></li>
            <li><a href="#tax">When is the dividend taxed?</a></li>
            <li><a href="#etf">How do ETF distributions differ?</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="dates">What are the four dividend dates?</h2>
    <p>A declared dividend has a declaration date, a record date, an ex-dividend date, and a payment date. The board declares the amount. The record date is the day the shareholder register is read. The ex-dividend date is the first day a new buyer is not entitled to that dividend. The payment date is the day the cash is paid.</p>
    <p><a href="${MFC}">Manulife's dividend page</a>, read December 26, 2026, shows the Q3 2026 common-share dividend: declared November 4, 2026, record date November 20, 2026, payable December 21, 2026, at CDN$0.48500 a share. The page also designates Manulife common and preferred dividends paid to Canadian residents as eligible dividends unless the company states otherwise.</p>
    <p>The OSC's investor site, <a href="${GSAM}">GetSmarterAboutMoney</a>, says dividends are not guaranteed and that a board may delay, reduce, or eliminate them. A calendar of dates is not a promise that the next dividend will be paid.</p>

    <div class="table-wrapper">
        <table>
            <caption>Manulife common-share dividend dates for 2026, as published on the company dividend page, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Quarter</th><th>Declared</th><th>Record date</th><th>Payable date</th><th>Cash per share</th></tr>
            </thead>
            <tbody>
                <tr><td>Q1 2026</td><td>May 13, 2026</td><td>May 29, 2026</td><td>June 19, 2026</td><td>CDN$0.48500</td></tr>
                <tr><td>Q2 2026</td><td>August 5, 2026</td><td>August 21, 2026</td><td>September 21, 2026</td><td>CDN$0.48500</td></tr>
                <tr class="highlight-row"><td>Q3 2026</td><td>November 4, 2026</td><td>November 20, 2026</td><td>December 21, 2026</td><td>CDN$0.48500</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies Manulife's published dates and the Canadian-dollar amount. It is not a forecast of the next declaration. Confirm the current notice before you treat any date as live.</p>

    <h2 id="t1">How does T+1 change who gets the dividend?</h2>
    <p>T+1 means the trade settles one business day after the trade date. The <a href="${OSC_T1}">Canadian Securities Administrators</a> announced on May 27, 2024, that rule amendments supporting the shorter cycle had come into force. <a href="${CDS_T1}">CDS</a> says that as of May 27, 2024, North American securities settle one business day after the transaction date.</p>
    <p>Entitlement follows settlement onto the shareholder register, not the moment you click buy. If the record date is a Friday, a trade that settles on that Friday can still be on the register. A trade that settles the next business day is too late for that dividend. Weekends and exchange holidays push settlement forward, so a Thursday trade can settle on Friday, and a Friday trade can settle on Monday.</p>
    <p>The ex-dividend date is set so that a buyer on that day will not settle in time for the record date. Under T+1, the ex-dividend date and the record date are often the same calendar day, or one business day apart, depending on how the issuer and the exchange publish the calendar. Read the issuer's notice and your broker's corporate-action screen. Do not reuse a T+2 rule of thumb from before May 2024.</p>

    <div class="diagram">
        <div class="diagram-step">Board declares the dividend and names the record and payable dates</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Buyer trades on or before the last day that settles on the record date</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step">Trade settles T+1 and the buyer is on the register</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">Cash is paid on the payable date, often weeks later</div>
    </div>
    <p>The diagram is the sequence, not a trading signal. Settlement is a custody fact. Tax follows receipt of the dividend, which can be a later day than the record date.</p>

    <h2 id="example">What does a labelled trade-date example look like?</h2>
    <p>The example below is an illustration. It uses Manulife's published Q3 2026 record date of November 20, 2026, and the T+1 rule. It is not a reconstruction of Manulife's ex-dividend date, which this page does not independently confirm from the exchange calendar.</p>

    <div class="example-box">
        <strong>Example: illustration of T+1 entitlement around a Friday record date</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration record date</span><span>Friday, November 20, 2026</span></div>
            <div class="line"><span>Buy on Thursday, November 19, 2026</span><span>Settles Friday, November 20, 2026</span></div>
            <div class="line"><span>Buy on Friday, November 20, 2026</span><span>Settles Monday, November 23, 2026</span></div>
            <div class="line total"><span>Illustration dividend on 200 shares at $0.485</span><span>$97.00</span></div>
        </div>
        <p>In this illustration, the Thursday buyer settles on the record date and the Friday buyer does not. The $97.00 figure is 200 × $0.485, using Manulife's published Q3 2026 cash amount only as a labelled illustration. It is not a statement that a particular account received that cash.</p>
    </div>

    <h2 id="tax">When is the dividend taxed?</h2>
    <p>The dividend is taxed in the year it is received, not in the year the board declared it. <a href="${CRA_DIV}">CRA's lines 12000 and 12010 page</a> says Canadian-source dividends are profits received from shares. Eligible dividends are grossed up: if no slip is issued, CRA says multiply the actual amount received by 138%.</p>
    <p>A payable date in January puts the cash on the next year's return even if the record date was in December. Manulife's Q3 2026 dividend was payable December 21, 2026, so a holder who received it reports it on the 2026 return. A holder who bought after entitlement missed that payment entirely.</p>
    <p>Reinvestment does not defer the tax. The <a href="${CRA_MF}">CRA page on mutual-fund taxation</a> says that if distributions are reinvested, the investor must still report the amounts on the slips, because CRA considers the amounts received before reinvestment. The same receipt principle applies to a cash dividend that a broker DRIP uses to buy more shares. Tracking the new shares is the <a href="/blog/drip-dividend-reinvestment-canada/">DRIP guide</a>. The cost record is the <a href="/blog/adjusted-cost-base-canada-guide/">adjusted cost base guide</a>.</p>

    <h2 id="etf">How do ETF distributions differ from a company dividend?</h2>
    <p>An ETF distribution has its own ex-dividend, record, and payment dates, and the cash can be a mix of eligible dividends, capital gains, and return of capital. <a href="${VDY}">Vanguard's VDY page</a>, read December 26, 2026, lists a December 30, 2026 income distribution with an ex-dividend date of December 30, 2026, a record date of December 30, 2026, a payment date of January 7, 2027, and a cash amount of $0.16173 a unit. The same calendar lists a capital-gains reinvestment distribution of $1.20604 a unit on those dates.</p>
    <p>The January 7, 2027 payment date means a cash income distribution paid that day belongs on the 2027 return, even though the ex-dividend date was December 30, 2026. Confirm the slip. A reinvested capital-gains distribution is still a 2026 or 2027 tax item according to the year it is paid or allocated, not according to the day you noticed the units in the account.</p>
    <p>VDY's 2025 annual breakdown on the same page shows $2.19840 of eligible dividends, $0.76462 of capital gains, and $0.00151 of return of capital, for a total of $2.96453 a unit. That mix is why an ETF cash yield is not the same thing as a company dividend. The slip mechanics are in the <a href="/blog/return-of-capital-t3-t5-slips-canada/">return of capital guide</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>VDY distribution dates published on the Vanguard Canada page, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Type</th><th>Ex-dividend</th><th>Record</th><th>Payment</th><th>Amount per unit</th></tr>
            </thead>
            <tbody>
                <tr><td>Income</td><td>December 30, 2026</td><td>December 30, 2026</td><td>January 7, 2027</td><td>$0.16173 cash</td></tr>
                <tr><td>Capital gains reinvestment</td><td>December 30, 2026</td><td>December 30, 2026</td><td>January 7, 2027</td><td>$1.20604</td></tr>
                <tr><td>Income</td><td>November 20, 2026</td><td>November 20, 2026</td><td>November 27, 2026</td><td>$0.21020 cash</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies Vanguard's published calendar. Amounts change. The December 30, 2026 income line is the next dated cash distribution on the page as of the review date.</p>

    <h2>How should a buyer use the dates without chasing yield?</h2>
    <p>Use the dates to know who is entitled to a declared payment, not to manufacture a one-day trade. The share price typically drops by about the dividend on the ex-dividend day, before tax. Buying solely to collect the cash can leave the account with a lower price and a taxable dividend in a non-registered account.</p>
    <p>Inside a TFSA or RRSP the dividend is not taxed when received, so the tax cost of a capture trade is different, but the price adjustment still happens. Account location is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>. The broader income plan is <a href="/blog/dividend-investing-canada/">dividend investing in Canada</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Do you already own the shares for a reason other than the next dividend?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: note the record and payable dates, then ignore the calendar until the slip arrives.</div>
            <div class="flow-node result">No: do not buy only to collect a declared dividend. Read the business, the payout, and the tax account first.</div>
        </div>
    </div>
    <p>The flowchart is a decision, not a ranking of stocks. A declared dividend can still be cut before the payable date.</p>

    <h2 id="mistakes">Which mistakes show up around dividend dates?</h2>
    <p>The usual mistakes are date errors: treating the declaration date as the ownership date, using a pre-2024 T+2 habit, and treating a reinvested dividend as tax-deferred.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> treating the declaration date as the day you must own the shares, using a T+2 settlement habit from before May 27, 2024, assuming a January payment belongs on the prior year's return, and treating a reinvested dividend as tax-deferred. Each of those mix-ups is a date error, not a market view.
    </div>
    <ul class="checklist">
        <li>Read the issuer's declaration for the record date and the payable date.</li>
        <li>Ask the broker which trade date still settles on the record date under T+1.</li>
        <li>Note weekends and exchange holidays before you count one business day.</li>
        <li>Report the dividend in the year it is paid, including a reinvested amount.</li>
        <li>Keep the trade confirmation and the slip. The slip is what the return uses.</li>
        <li>Do not treat a high yield created by a falling price as a reason to buy before the ex-dividend date. That check is the <a href="/blog/dividend-yield-traps-canada/">yield-trap guide</a>.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for the broker or the issuer's transfer agent</strong>
        <p>"Please confirm entitlement to the dividend with record date [date]. If the shares are bought on [trade date], does the trade settle on or before that record date under T+1? What ex-dividend date is posted for this security? Please confirm in writing or on the corporate-action screen."</p>
    </div>

    <h2>When should a tax professional look at the dates?</h2>
    <p>Ask a tax professional when a large dividend straddles a year-end, when shares were transferred between spouses, or when a slip does not match the cash you received. Attribution rules can put a dividend on the other person's return. CRA's line 12000 page describes loans and transfers of property to a spouse or a related minor. This page does not apply those rules to a household.</p>

    <h2>Frequently asked questions</h2>
    <h3>Does a buyer get the dividend after buying on the ex-dividend date?</h3>
    <p>Usually no. The ex-dividend date is the first day a buyer is not entitled to that declared dividend. Confirm the posted ex-dividend date, because the record date and T+1 settlement decide the cutoff.</p>
    <h3>When did Canada move to T+1 settlement?</h3>
    <p>May 27, 2024. CDS says North American securities have settled one business day after the transaction date since that day, and the CSA announced the supporting rule amendments the same day.</p>
    <h3>Is a dividend taxed on the record date or the payment date?</h3>
    <p>CRA taxes Canadian dividends when they are received. The payment date is the usual receipt date. A December record date with a January payment is generally next year's income.</p>
    <h3>Does reinvesting the dividend delay the tax?</h3>
    <p>No. CRA says reinvested distributions must still be reported, because the investor is considered to have received the amount before reinvestment.</p>
    <h3>What were Manulife's Q3 2026 dividend dates?</h3>
    <p>Manulife's dividend page lists a declaration on November 4, 2026, a record date of November 20, 2026, a payable date of December 21, 2026, and CDN$0.48500 a common share.</p>
    <h3>Are ETF distribution dates the same as company dividend dates?</h3>
    <p>They use the same kinds of dates, but the cash can include eligible dividends, capital gains, and return of capital. VDY's December 30, 2026 income distribution was scheduled to pay on January 7, 2027.</p>
    <h3>Does buying before the ex-dividend date raise total return?</h3>
    <p>Not by itself. The price usually adjusts around the ex-dividend date, and a taxable dividend can leave less after tax than the cash amount. Total return is price change plus distributions.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRA_DIV}">Canada Revenue Agency: lines 12000 and 12010, taxable amount of dividends</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_MF}">Canada Revenue Agency: tax treatment of mutual funds, including reinvested distributions</a>, reviewed December 26, 2026</li>
        <li><a href="${OSC_T1}">Canadian Securities Administrators via the OSC: move to T+1 settlement, May 27, 2024</a>, reviewed December 26, 2026</li>
        <li><a href="${CDS_T1}">CDS: T+1 settlement in Canada as of May 27, 2024</a>, reviewed December 26, 2026</li>
        <li><a href="${MFC}">Manulife: dividend rates, record dates, and eligible-dividend designation</a>, reviewed December 26, 2026</li>
        <li><a href="${VDY}">Vanguard Canada: VDY fund facts, holdings, and distribution calendar</a>, reviewed December 26, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney (OSC): how stocks and dividends work</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/canadian-reit-distributions-income-canada/">Canadian REIT distributions and the tax mix</a></li>
        <li><a href="/blog/split-share-corporations-canada/">Split-share corporations and the two share classes</a></li>
        <li><a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">Canadian dividend stocks versus dividend ETFs</a></li>
        <li><a href="/blog/canadian-life-insurer-dividends/">Canadian life-insurer dividends and LICAT capital</a></li>
        <li><a href="/blog/drip-dividend-reinvestment-canada/">DRIPs and reinvested dividends</a></li>
        <li><a href="/blog/dividend-investing-canada/">Dividend investing in Canada</a></li>
        <li><a href="/blog/adjusted-cost-base-canada-guide/">Adjusted cost base</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The date decides who is paid. The account decides how the payment is taxed.</strong></p>
        <p>The Canadian Investing Guide is the account and portfolio companion. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const exDividendDateCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'dividend-investing',
  slug: 'ex-dividend-date-canada',
  title: 'Ex-Dividend Dates in Canada: Record Date, Payment, and T+1',
  excerpt:
    'Canadian shares settle T+1. The ex-dividend date decides who is paid. CRA taxes the dividend when received, including a reinvested amount. Check 2026 notices.',
  content,
});
