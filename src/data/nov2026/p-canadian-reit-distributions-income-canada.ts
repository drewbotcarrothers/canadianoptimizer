import { batchFooter, batchPost } from './types';

const D = '2026-12-26';
const HUB = '/category/investing/dividend-investing/';
const CRA_T3 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t3-statement-trust-income-allocations-designations-slip-information-individuals.html';
const CRA_MF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3/tax-treatment-mutual-funds.html';
const CRA_DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const RIOCAN = 'https://www.riocan.com/English/investors/units-and-distributions/tax-information/default.aspx';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/stocks/how-stocks-and-dividends-work/';

const disclaimer = `General education, not investment or tax advice. T3 box descriptions come from the Canada Revenue Agency pages read December 26, 2026. RioCan's 2025 distribution mix and the $1.1540 annual distribution come from RioCan's tax-information page, read the same day. Example unit counts and dollar amounts are illustrations. Confirm the current T3, the REIT's tax breakdown, and the account type before you treat a cash yield as after-tax income.`;

const content = `<div class="container">

    <div class="hook">
        A REIT distribution can look like a dividend and still miss the dividend tax credit. <span class="highlight">RioCan's 2025 cash was 58.49% other income, 3.34% capital gains, and 38.17% return of capital.</span> The rest of the income decisions sit in the <a href="${HUB}">dividend investing hub</a>.
    </div>

    <p>Canadian REIT distributions are usually trust income, not eligible dividends. For 2025, RioCan reported a $1.1540 annual distribution per unit: 58.49% other income, 3.34% capital gains, and 38.17% return of capital. CRA reports trust income on a T3, and return of capital reduces adjusted cost base.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li><a href="${CRA_DTC}">CRA</a> says foreign dividends do not qualify for the dividend tax credit, and the credit applies to dividends from taxable Canadian corporations reported on lines 12000 and 12010.</li>
            <li>A REIT that is a mutual fund trust generally issues a T3. Other income goes to line 13000. Capital gains go to Schedule 3. Return of capital is box 42 and is not reported as income.</li>
            <li><a href="${RIOCAN}">RioCan</a> reported a 2025 distribution of $1.1540 a unit, with 38.17% return of capital. That mix is one REIT in one year, not a sector average.</li>
            <li>Return of capital is cash now and a lower cost base later. When the cost base hits zero, further return of capital is a capital gain.</li>
            <li>This page does not rank REITs or quote a live yield as a buy signal. Distributions can be cut.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: RioCan's published 2025 tax mix set beside CRA's T3 box rules, with a labelled 1,000-unit illustration that splits $1,154 of cash into other income, capital gains, and return of capital, and shows the cost-base reduction.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#not-dividend">Why is a REIT distribution not an eligible dividend?</a></li>
            <li><a href="#t3">How does the T3 report the cash?</a></li>
            <li><a href="#riocan">What did RioCan publish for 2025?</a></li>
            <li><a href="#example">A labelled 1,000-unit illustration</a></li>
            <li><a href="#account">Which account should hold a REIT?</a></li>
            <li><a href="#coverage">How do you test whether the distribution is covered?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="not-dividend">Why is a REIT distribution not an eligible dividend?</h2>
    <p>An eligible dividend is a dividend from a taxable Canadian corporation that the corporation designates as eligible. A REIT is typically a trust. Trust income keeps its character when it is paid out: rental income stays other income, a realized gain stays a capital gain, and a cash amount that is not income is return of capital.</p>
    <p><a href="${CRA_DTC}">CRA's dividend-tax-credit page</a> says the federal credit is available for dividends from taxable Canadian corporations reported on line 12000 or line 12010. Other income from a trust is not that dividend. Putting a REIT beside a bank share on a yield screen hides that tax difference.</p>
    <p>Some real-estate companies are corporations and can pay eligible dividends. The legal form is on the issuer's site and on the slip. A T5 with eligible-dividend boxes is a different instrument from a T3 with other-income and box 42 amounts. Read the slip, not the marketing word "distribution."</p>

    <h2 id="t3">How does the T3 report the cash?</h2>
    <p>CRA's <a href="${CRA_T3}">T3 slip page</a> says other income in box 26, minus any amount in box 31, goes on line 13000. Capital gains in box 21, minus box 30, go on line 17600 of Schedule 3. Box 42 is the amount resulting in a cost-base adjustment. CRA says to follow the footnote and adjust the cost base at the end of the tax year.</p>
    <p>The <a href="${CRA_MF}">mutual-fund tax page</a> says a return of capital reduces adjusted cost base, and that if the cost base is reduced below zero the negative amount is a capital gain. The same page says reinvested distributions are still reported, because CRA considers the amounts received before reinvestment.</p>

    <div class="table-wrapper">
        <table>
            <caption>How common REIT trust amounts are reported, from CRA T3 instructions, reviewed December 26, 2026</caption>
            <thead>
                <tr><th>Cash character</th><th>Typical T3 box</th><th>Where it goes</th><th>Dividend tax credit?</th></tr>
            </thead>
            <tbody>
                <tr><td>Other income</td><td>Box 26</td><td>Line 13000</td><td>No</td></tr>
                <tr><td>Capital gains</td><td>Box 21</td><td>Schedule 3, line 17600</td><td>No</td></tr>
                <tr class="highlight-row"><td>Return of capital</td><td>Box 42</td><td>Not income; reduces ACB</td><td>No</td></tr>
                <tr><td>Eligible dividends, if any</td><td>Boxes 50 and 51</td><td>Line 12000 and line 40425</td><td>Yes, if designated</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table restates CRA's box instructions. A particular REIT can have a different mix, including foreign income. Read that year's T3 footnotes.</p>

    <h2 id="riocan">What did RioCan publish for 2025?</h2>
    <p>RioCan's <a href="${RIOCAN}">tax-information page</a>, read December 26, 2026, reports a 2025 distribution of $1.1540 a unit: 58.49% other income, 3.34% capital gains, and 38.17% return of capital. The same table shows 2024 at $1.1075 a unit, with 60.90% other income, 18.71% capital gains, and 20.39% return of capital. The mix moved. A prior year's percentage is not this year's slip.</p>
    <p>RioCan also says 2025 T3 slips were expected to be mailed by March 31, 2026. That mailing date is the issuer's statement on the page, not a CRA deadline. Use the slip that arrives, not the website percentage, when you file.</p>

    <div class="chart-container">
        <h3>RioCan 2025 distribution mix, from the issuer's tax page</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">OI</div>
                <div class="bar-wrapper"><div class="bar" style="width: 58%;"><span>58.49%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">CG</div>
                <div class="bar-wrapper"><div class="bar" style="width: 3%;"><span>3.34%</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">ROC</div>
                <div class="bar-wrapper"><div class="bar" style="width: 38%;"><span>38.17%</span></div></div>
            </div>
        </div>
        <p>Other income was the largest slice of RioCan's 2025 cash, and return of capital was more than a third. Capital gains were a small slice that year. The bars are the issuer's published percentages, not a forecast for 2026.</p>
    </div>

    <h2 id="example">What does a labelled 1,000-unit illustration show?</h2>
    <p>The illustration uses RioCan's published 2025 figures. It is not a tax assessment and not a forecast of 2026 cash.</p>

    <div class="example-box">
        <strong>Example: illustration using RioCan's 2025 distribution of $1.1540 a unit</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration units</span><span>1,000</span></div>
            <div class="line"><span>Cash at $1.1540 a unit</span><span>$1,154.00</span></div>
            <div class="line"><span>Other income at 58.49%</span><span>$674.97</span></div>
            <div class="line"><span>Capital gains at 3.34%</span><span>$38.54</span></div>
            <div class="line"><span>Return of capital at 38.17%</span><span>$440.48</span></div>
            <div class="line total"><span>ACB reduction from return of capital</span><span>$440.48</span></div>
        </div>
        <p>The dollar splits are 1,000 × $1.1540 × each published percentage, rounded to the cent. Other income is fully taxable. Only half of a capital gain is included under the ordinary inclusion rule used on Schedule 3. Return of capital is not income in the year; it lowers cost base. Provincial tax is not calculated here.</p>
    </div>

    <h2 id="account">Which account should hold a REIT?</h2>
    <p>A TFSA or RRSP hides the annual tax on other income and on return of capital. A non-registered account taxes other income each year at ordinary rates, with no dividend tax credit. That is the opposite of the usual eligible-dividend placement, where a taxable account can use the credit.</p>
    <p>If registered room is still useful, a high other-income payer is a candidate for the TFSA or RRSP, and eligible Canadian dividends are a candidate for the taxable account once registered room is used. The map is <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset location</a>. The eligible-dividend comparison is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth in a taxable account</a>.</p>
    <p>Inside a registered account there is no personal adjusted cost base for Schedule 3. Return of capital still reduces what is left in the holding. You do not get a tax bill for that erosion inside the TFSA. You get a smaller account if the cash is spent.</p>

    <div class="table-wrapper">
        <table>
            <caption>Account placement for a REIT distribution versus an eligible dividend, using CRA slip rules</caption>
            <thead>
                <tr><th>Holding</th><th>TFSA</th><th>RRSP</th><th>Non-registered</th></tr>
            </thead>
            <tbody>
                <tr><td>Eligible Canadian dividend</td><td>Tax-free; credit unused</td><td>Tax-deferred; credit unused; withdrawal taxed later</td><td>Gross-up and dividend tax credit</td></tr>
                <tr class="highlight-row"><td>REIT other income</td><td>Tax-free</td><td>Tax-deferred</td><td>Fully taxable; no dividend tax credit</td></tr>
                <tr><td>REIT return of capital</td><td>No current tax; cash can be spent</td><td>No current tax</td><td>Not income; ACB falls</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a placement map, not a recommendation to hold any REIT. Room, time horizon, and the rest of the portfolio still decide.</p>

    <h2 id="coverage">How do you test whether the distribution is covered?</h2>
    <p>Read the REIT's own funds-from-operations or adjusted-funds-from-operations payout, not the cash yield alone. A distribution that exceeds cash flow can be funded by asset sales, debt, or return of capital. RioCan's 38.17% return-of-capital share in 2025 is a published fact about that year. It is not, by itself, proof that the distribution was uncovered, because return of capital can also reflect tax depreciation. The filing is the place to see the cash-flow payout.</p>
    <p>The OSC's investor site says dividends are not guaranteed. The same caution applies to REIT distributions. A high yield after a price drop is a reason to read the filing, which is the point of the <a href="/blog/dividend-yield-traps-canada/">yield-trap guide</a>. Direct ownership of a rental is a different job, covered in <a href="/blog/reit-vs-direct-rental-ownership-canada/">REITs versus direct rental ownership</a>.</p>

    <div class="flowchart">
        <div class="flow-node decision">Does the slip show eligible dividends, or other income and return of capital?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Eligible dividends: the dividend tax credit can apply in a taxable account.</div>
            <div class="flow-node result">Other income and return of capital: no dividend tax credit; track ACB; consider registered room first.</div>
        </div>
    </div>
    <p>The flowchart starts with the slip, not with the yield. Two holdings with the same cash yield can have different after-tax results.</p>

    <h2>Which mistakes show up with REIT cash?</h2>
    <p>The usual mistakes are calling every REIT payment a dividend, applying the eligible-dividend gross-up to other income, and filing from last year's tax mix instead of this year's T3.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> calling every REIT payment a dividend, applying the 38% eligible-dividend gross-up to other income, spending return of capital without lowering ACB, and using last year's tax mix on this year's return. The T3 is the record.
    </div>
    <ul class="checklist">
        <li>Confirm whether the issuer is a trust or a corporation.</li>
        <li>Read the T3 boxes, including box 42, before you file.</li>
        <li>Lower ACB by the return of capital in a non-registered account.</li>
        <li>Compare the cash distribution with the REIT's own cash-flow payout in the filing.</li>
        <li>Place high other-income holdings with registered room in mind.</li>
        <li>Keep the annual tax breakdown the REIT publishes, then replace it with the slip.</li>
    </ul>

    <div class="example-box">
        <strong>Example: script for the issuer or the broker</strong>
        <p>"Please confirm whether this holding is a mutual fund trust that issues a T3. Where is the latest annual tax breakdown of other income, capital gains, and return of capital? Does the distribution reinvestment plan change the cash that must still be reported?"</p>
    </div>

    <h2>How do you keep a year of REIT cash on one worksheet?</h2>
    <p>Write one row per distribution date: cash received, units held, and whether the cash was spent or reinvested. When the T3 arrives, replace the website percentages with the slip amounts. Other income, capital gains, and box 42 will not always match the issuer's rounded annual table, because the slip is the filing record and the website is a summary.</p>
    <p>If units were bought during the year, do not apply the annual percentage to units you did not hold on each payment date. The T3 is issued for the units the trust recorded. A mid-year buyer reports the slip, not a full-year illustration. The 1,000-unit example on this page assumes a full year of the published 2025 cash, which a partial-year holder did not receive.</p>
    <p>Quebec residents file a separate provincial return. This page does not restate Revenu Québec's lines. Use the federal T3 amounts as the starting record, then follow the Quebec slip instructions that arrive with the federal slip. If the two slips disagree, the issuer's tax department is the first call, not a guessed split.</p>
    <p>A DRIP on a REIT still creates a tax event. CRA's mutual-fund page says reinvested distributions are treated as received. The new units add to ACB at the reinvestment price, and any return-of-capital portion still reduces ACB. Doing only one of those two adjustments leaves the cost base wrong at sale.</p>

    <h2>When should a tax professional review the T3?</h2>
    <p>Ask a tax professional when return of capital has pushed ACB near zero, when units were transferred between spouses, or when a slip includes foreign income. This page does not compute provincial tax or the OAS recovery tax. Eligible dividends and the OAS clawback are a different calculation, covered in <a href="/blog/dividends-oas-clawback-canada/">dividends and the OAS clawback</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>Do REIT distributions get the dividend tax credit?</h3>
    <p>Usually no. CRA's credit is for dividends from taxable Canadian corporations. A typical REIT trust pays other income, capital gains, and return of capital, which do not use that credit.</p>
    <h3>What was RioCan's 2025 distribution mix?</h3>
    <p>RioCan reported $1.1540 a unit: 58.49% other income, 3.34% capital gains, and 38.17% return of capital, on its tax-information page read December 26, 2026.</p>
    <h3>Is return of capital tax-free?</h3>
    <p>It is not included in income when received. It reduces adjusted cost base. If ACB falls below zero, CRA treats the negative amount as a capital gain.</p>
    <h3>Which slip does a REIT issue?</h3>
    <p>A mutual fund trust generally issues a T3. CRA's T3 page describes box 26 for other income, box 21 for capital gains, and box 42 for the cost-base adjustment.</p>
    <h3>Should a REIT sit in a TFSA?</h3>
    <p>A TFSA can shelter other income that would be fully taxable outside. That can be more valuable than sheltering an eligible dividend, which already has a credit in a taxable account. Room and the rest of the plan still decide.</p>
    <h3>Does a high REIT yield mean the distribution is safe?</h3>
    <p>No. A high yield can come from a falling price. Read cash-flow coverage in the filing. Distributions are not guaranteed.</p>
    <h3>Are reinvested REIT distributions taxable?</h3>
    <p>Yes, if they are income. CRA says reinvested distributions must still be reported. Return of capital is still a cost-base adjustment even when reinvested.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CRA_T3}">Canada Revenue Agency: T3 slip information for individuals</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_MF}">Canada Revenue Agency: tax treatment of mutual funds and return of capital</a>, reviewed December 26, 2026</li>
        <li><a href="${CRA_DTC}">Canada Revenue Agency: federal dividend tax credit, line 40425</a>, reviewed December 26, 2026</li>
        <li><a href="${RIOCAN}">RioCan REIT: tax information and historical distribution mix</a>, reviewed December 26, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney (OSC): how stocks and dividends work</a>, reviewed December 26, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/ex-dividend-date-canada/">Ex-dividend dates and T+1 settlement</a></li>
        <li><a href="/blog/split-share-corporations-canada/">Split-share corporations</a></li>
        <li><a href="/blog/canadian-dividend-stocks-vs-etfs-tax-and-income/">Dividend stocks versus dividend ETFs</a></li>
        <li><a href="/blog/canadian-life-insurer-dividends/">Life-insurer dividends</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital and T3 slips</a></li>
        <li><a href="/blog/reit-vs-direct-rental-ownership-canada/">REITs versus owning a rental</a></li>
        <li><a href="/blog/adjusted-cost-base-canada-guide/">Adjusted cost base</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The cash yield is not the tax character. The T3 is.</strong></p>
        <p>The Canadian Investing Guide is the account and portfolio companion. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const canadianReitDistributionsIncomeCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'dividend-investing',
  slug: 'canadian-reit-distributions-income-canada',
  title: 'Canadian REIT Distributions: Tax Mix, T3 Boxes, and ROC',
  excerpt:
    'A Canadian REIT payout is usually other income, capital gains, and return of capital, not an eligible dividend. RioCan’s 2025 mix was 58.49%, 3.34%, and 38.17%.',
  content,
});
