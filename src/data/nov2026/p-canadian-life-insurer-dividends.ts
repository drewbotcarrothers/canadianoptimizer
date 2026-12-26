import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/investing/dividend-investing/';
const MFC = 'https://www.manulife.com/ca/en/about-us/investors/dividends';
const LICAT = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements';
const LICAT_G = 'https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025';
const CRA_CORP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html';
const CRA_DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/';
const VDY = 'https://www.vanguard.ca/en/investor/products/products-group/etfs/VDY';

const disclaimer = `General education, not investment or tax advice. Manulife dividend dates and the CDN$0.48500 quarterly amount come from Manulife's dividend page read December 26, 2026. OSFI's LICAT chapter 1, read the same day, states a minimum Total Ratio of 90% and Core Ratio of 55%, and supervisory targets of 100% and 70%. CRA's corporation-tax page lists a 1.5% additional tax on banks and life insurers, with a $100 million exemption shared by group members. Example share counts are illustrations. This page does not rate Manulife, Sun Life, or any other insurer, and it does not forecast a dividend.`;

const content = `<div class="container">

    <div class="hook">
        A life insurer's dividend is a board decision sitting on top of a capital test, not a bond coupon. <span class="highlight">OSFI requires a minimum LICAT Total Ratio of 90% and a Core Ratio of 55%.</span> The rest of the income decisions sit in the <a href="${HUB}">dividend investing hub</a>.
    </div>

    <p>Canadian life-insurer common shares can pay eligible dividends, and the cash depends on earnings, capital, and the board. Manulife's dividend page lists a Q3 2026 common dividend of CDN$0.48500, declared November 4, 2026, with a record date of November 20, 2026. OSFI's 2025 LICAT guideline sets the capital ratios supervisors use.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${LICAT}">OSFI</a> says life insurers must maintain, at minimum, a LICAT Total Ratio of 90% and a Core Ratio of 55%. The supervisory targets are 100% and 70%.</li>
            <li><a href="${MFC}">Manulife</a> designates common and preferred dividends paid to Canadian residents as eligible dividends unless it states otherwise.</li>
            <li>Manulife's 2026 quarterly common dividend was CDN$0.48500 in Q1, Q2, and Q3, up from CDN$0.440 in Q1, Q2, and Q3 2025. Q4 2025 was already CDN$0.485.</li>
            <li><a href="${CRA_CORP}">CRA</a> lists an additional 1.5% tax on banks and life insurers, subject to a $100 million exemption shared by group members.</li>
            <li>This page does not recommend any insurer stock. Dividends are not guaranteed. Read the latest capital ratio in the company's own report.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: OSFI's published LICAT minimums and supervisory targets set beside Manulife's 2026 dividend calendar, with a labelled illustration of 400 shares at CDN$0.48500 and the eligible-dividend gross-up on that cash.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is a life-insurer dividend?</a></li>
            <li><a href="#licat">What does LICAT measure?</a></li>
            <li><a href="#manulife">What has Manulife published?</a></li>
            <li><a href="#example">A labelled dividend illustration</a></li>
            <li><a href="#read">What should you read in the filing?</a></li>
            <li><a href="#vs-bank">How does an insurer differ from a bank dividend?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a life-insurer dividend?</h2>
    <p>It is a distribution of corporate profit to shareholders, declared by the board. It is not the participating policyholder dividend on a whole-life policy. Those are different contracts. This page is about common and preferred shares of publicly traded life insurers.</p>
    <p>The OSC's investor site says dividends are not guaranteed. An insurer can hold, raise, or cut the common dividend. Preferred shares of an insurer are a separate claim, covered in <a href="/blog/preferred-shares-canada/">preferred shares in Canada</a>.</p>
    <p>Manulife's page says that for the enhanced dividend tax credit, all dividends paid on its common and preferred shares to Canadian residents after December 31, 2005, are designated eligible dividends unless stated otherwise. Eligible dividends can use the <a href="${CRA_DTC}">dividend tax credit</a> in a taxable account.</p>

    <h2 id="licat">What does LICAT measure?</h2>
    <p>The Life Insurance Capital Adequacy Test is OSFI's risk-based capital guideline for federally regulated life insurers. The <a href="${LICAT_G}">2025 guideline</a> applies to annual reporting periods beginning on or after January 1, 2025. Chapter 1 says the Total Ratio focuses on policyholder and creditor protection, and the Core Ratio focuses on financial strength.</p>
    <p>OSFI says insurers must maintain, at minimum, a Total Ratio of 90% and a Core Ratio of 55%. The supervisory target Total Ratio is 100% and the supervisory target Core Ratio is 70%. OSFI also says the ratios should not be used in isolation for ranking and rating insurers. A ratio above the minimum is not a buy signal.</p>

    <div class="table-wrapper">
        <table>
            <caption>OSFI LICAT minimums and supervisory targets, from the 2025 guideline chapter 1, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Ratio</th><th>Minimum</th><th>Supervisory target</th><th>What it focuses on</th></tr>
            </thead>
            <tbody>
                <tr><td>Total Ratio</td><td>90%</td><td>100%</td><td>Policyholder and creditor protection</td></tr>
                <tr class="highlight-row"><td>Core Ratio</td><td>55%</td><td>70%</td><td>Financial strength</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies OSFI's published percentages. A company's own reported ratio belongs in its quarterly report. This page does not quote a live company ratio, because those figures move each quarter.</p>

    <h2 id="manulife">What has Manulife published?</h2>
    <p><a href="${MFC}">Manulife's dividend page</a>, read December 26, 2026, shows a common dividend of CDN$0.48500 for Q1, Q2, and Q3 2026. The Q3 dates were declared November 4, 2026, record November 20, 2026, and payable December 21, 2026. The same history table shows CDN$0.440 for Q1, Q2, and Q3 2025, then CDN$0.485 for Q4 2025, with a record date of February 25, 2026, and a payable date of March 19, 2026. The page also describes a Canadian dividend reinvestment plan for registered holders.</p>
    <p>Those figures are one issuer's published history. They are not a sector average and not a forecast of the next declaration. Sun Life and Great-West Lifeco publish their own dividend pages. Read the issuer you actually hold.</p>

    <div class="table-wrapper">
        <table>
            <caption>Manulife common-share cash dividend, from the company dividend page, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Period</th><th>Cash per common share</th><th>Record date</th><th>Payable date</th></tr>
            </thead>
            <tbody>
                <tr><td>Q3 2025</td><td>CDN$0.440</td><td>November 26, 2025</td><td>December 19, 2025</td></tr>
                <tr><td>Q4 2025</td><td>CDN$0.485</td><td>February 25, 2026</td><td>March 19, 2026</td></tr>
                <tr><td>Q1 2026</td><td>CDN$0.48500</td><td>May 29, 2026</td><td>June 19, 2026</td></tr>
                <tr><td>Q2 2026</td><td>CDN$0.48500</td><td>August 21, 2026</td><td>September 21, 2026</td></tr>
                <tr class="highlight-row"><td>Q3 2026</td><td>CDN$0.48500</td><td>November 20, 2026</td><td>December 21, 2026</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table copies Manulife's published amounts and dates. The Q4 2025 increase to CDN$0.485 is visible on the history table. Confirm the current declaration before you treat CDN$0.48500 as the ongoing rate.</p>

    <h2 id="example">What does a labelled dividend illustration show?</h2>
    <p>The illustration uses Manulife's published Q3 2026 cash amount and CRA's 138% eligible-dividend gross-up. It is not a tax assessment.</p>

    <div class="example-box">
        <strong>Example: illustration of 400 Manulife shares at the Q3 2026 cash dividend</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration shares</span><span>400</span></div>
            <div class="line"><span>Cash at CDN$0.48500</span><span>$194.00</span></div>
            <div class="line"><span>Taxable amount at 138%</span><span>$267.72</span></div>
            <div class="line total"><span>Gross-up added to income</span><span>$73.72</span></div>
        </div>
        <p>400 × $0.48500 = $194.00. $194.00 × 1.38 = $267.72. The federal credit and provincial credit then reduce tax. This illustration stops at the taxable amount. It is not the tax payable. Provincial rates differ.</p>
    </div>

    <h2 id="read">What should you read in the filing?</h2>
    <p>Read the latest LICAT Total Ratio and Core Ratio in the insurer's quarterly report, the common-share dividend payout against earnings, and any comment on capital returns. OSFI says the ratios should not be used alone to rank insurers. A high ratio with a stretched payout is a different picture from a high ratio with a covered payout.</p>
    <p>Also read the investment portfolio. Life insurers hold large bond and private-asset books. Credit losses and interest-rate moves can change capital even when the last dividend was paid. The OSC site's point still applies: a strong track record does not make the next dividend certain.</p>
    <p>If the shares sit in a Canadian dividend ETF, the insurer is one holding among many. VDY's November 30, 2026 holdings list Manulife at 4.11867% of the fund. That is a weight, not a recommendation. The stock-versus-ETF choice is <a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">dividend stocks versus dividend ETFs</a>.</p>

    <h2 id="vs-bank">How does an insurer dividend differ from a bank dividend?</h2>
    <p>Both can be eligible Canadian dividends. The capital regimes differ. Banks report CET1 under OSFI's bank capital rules. Life insurers report LICAT. Comparing a bank CET1 ratio with an insurer LICAT ratio as if they were the same percentage is a category error. Bank dividend comparison is <a href="/blog/canadian-bank-stocks-dividend-canada/">Canadian bank stocks</a>.</p>
    <p>CRA's corporation-tax page notes an additional 1.5% tax on banks and life insurers, with a $100 million exemption shared by group members. That is a corporate tax fact. It is not a personal dividend rate.</p>

    <div class="flowchart">
        <div class="flow-node decision">Have you read the latest LICAT ratios and the dividend payout in the insurer's own report?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: size the position as one financial holding, and keep the eligible-dividend tax in the right account.</div>
            <div class="flow-node result">No: do not buy on yield alone. A life-insurer yield can rise because the price fell.</div>
        </div>
    </div>
    <p>The flowchart is a reading order. A yield-trap check is <a href="/blog/dividend-yield-traps-canada/">dividend yield traps</a>.</p>

    <ul class="checklist">
        <li>Separate a policyholder dividend from a shareholder dividend.</li>
        <li>Read the latest LICAT Total Ratio and Core Ratio in the company report.</li>
        <li>Compare the common dividend with earnings and with OSFI's minimums.</li>
        <li>Confirm the eligible-dividend designation on the issuer page and the T5.</li>
        <li>Size the stock so one insurer is not the whole financial sleeve.</li>
        <li>Track ACB if the shares are in a non-registered account or a DRIP.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for reading the quarterly report</strong>
        <p>"Please show the latest LICAT Total Ratio and Core Ratio, the common dividend declared this quarter, and the payout against core earnings. The request is for the figures the company published, not for a rating."</p>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong> treating a life-insurer yield as a bond yield, mixing policyholder dividends with shareholder dividends, and comparing LICAT with a bank CET1 ratio as if the two tests were identical.
    </div>

    <h2>What else moves an insurer's ability to keep paying?</h2>
    <p>LICAT is the capital floor and the supervisory target. It is not the whole dividend story. An insurer also reports earnings, the source of earnings, and any comment on capital returned to shareholders through dividends and buybacks. A dividend that rises while the Core Ratio falls toward the 55% minimum is a different fact pattern from a dividend that rises while the ratio stays above the 70% supervisory target. Read both numbers in the same quarterly report.</p>
    <p>Interest rates change the market value of the bond portfolio and the cost of some insurance liabilities. A year of strong equity markets can lift capital even if insurance results are ordinary. A year of credit losses can do the reverse. The common dividend is paid from the company's capacity after those movements, not from the last quarter's cash dividend alone.</p>
    <p>Preferred shares of a life insurer are a separate claim, often with a fixed or reset dividend. They can be eligible dividends too, if the issuer designates them. They are not deposits. Manulife's page designates both common and preferred dividends as eligible unless stated otherwise. A preferred yield that looks higher than the common yield is payment for a different risk, including reset and redemption terms in the prospectus.</p>
    <p>If the goal is diversified financial-sector income, one insurer plus one bank is still two companies. A Canadian dividend ETF can hold both, with the weights published. VDY's November 30, 2026 list included Manulife at 4.11867% and several banks at higher weights. That is a basket fact. It is not a reason to skip the insurer's own capital report if you hold the shares directly.</p>
    <p>Buybacks are a separate capital return. A company can repurchase shares and still hold or raise the dividend, or it can favour one over the other. The quarterly report is where that mix is disclosed. A rising dividend with a shrinking share count is not the same as a rising dividend funded by weaker capital. Read the capital ratio after both actions, not before.</p>
    <p>Foreign listings of the same insurer can pay the dividend in another currency. Manulife's page quotes US-dollar, Hong Kong-dollar, and Philippine-peso amounts beside the Canadian-dollar dividend, and notes that holders outside Canada may have non-resident withholding. A Canadian resident holding the TSX shares reports the Canadian-dollar eligible dividend. Do not mix the US-dollar quote into a Canadian yield calculation.</p>

    <h2>When should a professional review the holding?</h2>
    <p>Ask a licensed advisor when the position is large or when the shares sit beside a concentrated bank sleeve. Ask a tax professional when eligible dividends interact with OAS recovery tax. That interaction is <a href="/blog/dividends-oas-clawback-canada/">dividends and the OAS clawback</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is OSFI's minimum LICAT Total Ratio?</h3>
    <p>OSFI's 2025 LICAT chapter 1 says insurers must maintain, at minimum, a Total Ratio of 90% and a Core Ratio of 55%. The supervisory targets are 100% and 70%.</p>
    <h3>Are Manulife common dividends eligible dividends?</h3>
    <p>Manulife's dividend page says common and preferred dividends paid to Canadian residents after December 31, 2005, are designated eligible dividends unless stated otherwise.</p>
    <h3>What was Manulife's Q3 2026 common dividend?</h3>
    <p>CDN$0.48500 a share, declared November 4, 2026, with a record date of November 20, 2026, and a payable date of December 21, 2026, according to Manulife's dividend page.</p>
    <h3>Is a shareholder dividend the same as a policyholder dividend?</h3>
    <p>No. A shareholder dividend is paid on shares. A participating policyholder dividend is a feature of some insurance contracts. This page covers shareholder dividends only.</p>
    <h3>Can an insurer's LICAT ratio be compared with a bank's CET1 ratio?</h3>
    <p>Not as the same test. LICAT is OSFI's life-insurer capital guideline. Bank capital uses a different OSFI framework. Read each ratio in its own guideline.</p>
    <h3>Do life-insurer dividends get the dividend tax credit?</h3>
    <p>Eligible dividends from a taxable Canadian corporation can. CRA's credit does not apply to foreign dividends. Confirm the T5 boxes.</p>
    <h3>Does a high LICAT ratio make the dividend safe?</h3>
    <p>No. OSFI says the ratios should not be used in isolation to rank insurers. The board can still change the dividend. Read payout and capital together.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${MFC}">Manulife: dividend rates, dates, DRIP, and eligible-dividend designation</a>, reviewed December 26, 2026</li>
        <li><a href="${LICAT}">OSFI: LICAT 2025 chapter 1, minimum and supervisory target ratios</a>, reviewed December 26, 2026</li>
        <li><a href="${LICAT_G}">OSFI: Life Insurance Capital Adequacy Test guideline (2025)</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_CORP}">Canada Revenue Agency: corporation tax rates, including the life-insurer additional tax</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DTC}">Canada Revenue Agency: federal dividend tax credit</a>, reviewed December 26, 2026</li>
        <li><a href="${VDY}">Vanguard Canada: VDY holdings, including Manulife's weight</a>, reviewed December 26, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney (OSC): dividends are not guaranteed</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ex-dividend-date-canada/">Ex-dividend dates and T+1</a></li>
        <li><a href="/blog/canadian-reit-distributions-income-canada/">Canadian REIT distributions</a></li>
        <li><a href="/blog/split-share-corporations-canada/">Split-share corporations</a></li>
        <li><a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">Dividend stocks versus dividend ETFs</a></li>
        <li><a href="/blog/canadian-bank-stocks-dividend-canada/">Canadian bank dividends</a></li>
        <li><a href="/blog/dividend-yield-traps-canada/">Dividend yield traps</a></li>
        <li><a href="/blog/dividend-investing-canada/">Dividend investing in Canada</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The dividend is a board decision. The capital ratio is the constraint.</strong></p>
        <p>The Canadian Investing Guide is the account and portfolio companion. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const canadianLifeInsurerDividendsPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'dividend-investing',
  slug: 'canadian-life-insurer-dividends',
  title: 'Canadian Life Insurer Dividends: LICAT Capital and Payouts',
  excerpt:
    'A life-insurer dividend sits on OSFI capital rules. LICAT’s minimum Total Ratio is 90%. Manulife’s Q3 2026 common dividend was CDN$0.48500 a share.',
  content,
});
