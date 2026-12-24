import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/investing/hands-off/';
const OSC_NEWS = 'https://www.osc.ca/en/news-events/news/canadian-financial-regulators-enhance-cost-reporting-requirements-investment-funds-and-individual';
const OSC_NOTICE = 'https://www.osc.ca/en/securities-law/instruments-rules-policies/3/31-103/csa-and-ccir-notice-publication-ccir-individual-variable-insurance-contract-ongoing-disclosure';
const CIRO = 'https://www.ciro.ca/office-investor/investing-basics/total-cost-reporting-what-investors-need-know-2027';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/mutual-funds-segregated-funds/mutual-fund-fees/';

const disclaimer = `General education, not investment or tax advice. Total Cost Reporting dates and contents are from the OSC news release of April 20, 2023, the CSA and CCIR notice of publication, and CIRO's investor page on Total Cost Reporting for 2027, all read December 24, 2026. Dollar results in the labelled examples are illustrations, including the 20-year fee-drag figures, and are not a forecast of your return. Confirm the current report from your dealer or insurer, and the current Fund Facts, before you switch products.`;

const content = `<div class="container">

    <div class="hook">
        For years the annual statement showed the dealer's fee and left the fund's own cost in a percentage somewhere else. <span class="highlight">CRM3, also called Total Cost Reporting, puts fund expenses on the same annual report, in dollars, starting with the 2026 year.</span> The fee map sits in the <a href="${HUB}">hands-off investing hub</a>.
    </div>

    <p>CRM3 Total Cost Reporting in Canada requires dealers and insurers to show fund costs in dollars and as a percentage. The CSA and CCIR notice says the enhancements take effect January 1, 2026, and the first enhanced reports cover the year ending December 31, 2026. CIRO says investors will see the new information beginning January 1, 2027. No new fees are being added.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>CSA and CCIR: Total Cost Reporting enhancements take effect January 1, 2026. First enhanced reports cover the year ending December 31, 2026.</li>
            <li>CIRO: beginning January 1, 2027, annual fee and charge reports add embedded fund expenses, in dollars and as a percentage for each fund.</li>
            <li>The report can include the Fund Expense Ratio, which CIRO describes as MER plus TER, plus advisor compensation, sales charges, and account fees.</li>
            <li>The CSA notice says the new securities-sector items include aggregate fund expenses in dollars, direct fund charges such as short-term trading fees, and the fund expense ratio for each class or series.</li>
            <li>Labour-sponsored funds and prospectus-exempt funds are excluded from those new investment-fund items. Newly established funds can be omitted with a notice.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the January 1, 2026 start and the 2026 reporting year, a line-by-line audit of the enhanced report, and labelled 20-year fee-drag math that uses only the report's own dollar total.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#what">What is CRM3 Total Cost Reporting?</a></li>
            <li><a href="#crm2">What does CRM3 add beyond CRM2?</a></li>
            <li><a href="#read">How do you read the enhanced report?</a></li>
            <li><a href="#audit">How do you audit the statement?</a></li>
            <li><a href="#examples">Worked 20-year fee-drag examples</a></li>
            <li><a href="#seg">What about segregated funds?</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="what">What is CRM3 Total Cost Reporting?</h2>
    <p>It is the next Client Relationship Model disclosure, after CRM2. <a href="${OSC_NEWS}">The OSC's April 20, 2023 release</a> says the CSA and CCIR published changes to enhance total cost reporting for investment funds and individual segregated fund contracts. The enhancements require annual reporting of the ongoing costs of owning mutual funds, ETFs, scholarship plans and segregated funds, as a percentage for each fund and as an aggregate dollar amount for all such products owned during the year.</p>
    <p>The same release says the enhancements take effect on January 1, 2026, provided ministerial approvals are obtained, and that clients will receive the first enhanced annual reports for the year ending December 31, 2026. <a href="${CIRO}">CIRO's investor page</a> says that beginning January 1, 2027, Canadian investors will see new information on their annual fee and charge reports. The two dates describe the same cycle: rules in force during 2026, reports delivered in 2027.</p>
    <p>CIRO is explicit that no new fees are being introduced. Investors are seeing expenses that already applied and were not previously reported in one consolidated place. A larger number on the 2027 statement is a disclosure change, not a new charge, unless the underlying funds or advice fees actually changed.</p>
    <p>The earlier total-cost-reporting guide on this site covers the same rules at a first-read level. This page is the audit: which lines to add, which products are excluded, and how to turn the dollar total into a 20-year drag illustration.</p>

    <h2 id="crm2">What does CRM3 add beyond CRM2?</h2>
    <p>CRM2 already required an annual report on charges and other compensation: what you paid the firm, and some payments the firm received from third parties. CRM3 adds the fund's own costs. CIRO says the annual statement will show the total dollar amount of costs paid over the year and the percentage cost for each investment fund. Total costs may include the Fund Expense Ratio, advisor compensation, sales charges, account or administrative fees, and recordkeeping fees.</p>
    <p>The <a href="${OSC_NOTICE}">CSA and CCIR notice</a> lists the new securities-sector items for the annual report on charges and other compensation: the aggregate amount of fund expenses, in dollars; the aggregate amount of direct investment fund charges, such as short-term trading or redemption fees, in dollars; and the fund expense ratio as a percentage for each class or series. Combined totals with the firm's own charges are part of the same package. Investment fund managers must supply the data dealers need.</p>
    <p>CIRO defines the Fund Expense Ratio as the sum of the Management Expense Ratio and the Trading Expense Ratio. That is the percentage to compare with Fund Facts. The dollar amount is the percentage applied to what you actually held, day by day, during the year. A 2% FER on a balance that rose and fell is not simply 2% of the year-end balance. The report's dollar figure is the one to use.</p>

    <div class="table-wrapper">
        <table>
            <caption>CRM2 versus CRM3, from CSA, CCIR and CIRO pages read December 24, 2026</caption>
            <thead>
                <tr><th>Item</th><th>CRM2 annual report</th><th>CRM3 / Total Cost Reporting</th></tr>
            </thead>
            <tbody>
                <tr><td>Dealer and advice charges</td><td>Shown</td><td>Still shown</td></tr>
                <tr class="highlight-row"><td>Embedded fund expenses</td><td>Not shown as a dollar total</td><td>Shown in dollars, plus FER by fund</td></tr>
                <tr><td>Direct fund charges</td><td>Not the focus of the old report</td><td>Short-term trading and redemption fees in dollars</td></tr>
                <tr><td>Products covered</td><td>Account charges</td><td>Mutual funds, ETFs, scholarship plans, segregated funds</td></tr>
                <tr><td>First year covered</td><td>Earlier CRM2 years</td><td>Year ending December 31, 2026</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a disclosure comparison. It is not a ranking of products. A low dealer fee with a high FER can still be an expensive account.</p>

    <h2 id="read">How do you read the enhanced annual report?</h2>
    <p>Start with the dollar totals, then the percentages. Find the firm's charges. Find the aggregate fund expenses. Find direct fund charges. Find the combined total. Then look at each fund's FER. A fund with a high FER and a large balance will dominate the dollar total. A small holding with a high FER is still worth noticing, but it will not drive the household number.</p>
    <p>CIRO lists advisor compensation and sales charges among the costs that may appear. After the 2022 bans, new deferred sales charges should not appear on new purchases. A trailing commission can still sit inside a Series A MER. The enhanced report is how that embedded cost becomes a dollar figure. The mutual-fund fee guide explains Series A, F and D. This page only tells you where those costs should now show up.</p>
    <p>If a line is missing, ask the dealer. Newly established funds can be omitted if the report includes the prescribed notice. Labour-sponsored funds and prospectus-exempt funds are outside the new investment-fund items. A reasonable approximation is allowed in some cases. An approximation is still a number you can question.</p>

    <h2 id="audit">How do you audit the statement?</h2>
    <p>Match the report to documents you already have. Pull Fund Facts or ETF Facts for each holding and compare the MER and TER with the FER on the report. Add the MERs yourself on a rough average balance if you want a reasonableness check. The report's dollar figure will not match a year-end shortcut exactly, because holdings changed during the year. A large unexplained gap is a question for the dealer.</p>
    <p>Then compare the all-in dollar cost with a lower-cost implementation of the same job: a robo-advisor, a Series F fund plus a separate advice fee, or a single asset-allocation ETF. Use the report's dollar total, not a marketing percentage. On a large account, a one-point gap is a large dollar gap. The examples below show that arithmetic on illustration balances.</p>
    <p>Keep the 2026 report when it arrives in 2027. It is the first year the fund dollars appear. Compare it with the 2027 report the following year. A jump can be a contribution, a market rise, a fund switch, or a fee change. Ask which.</p>

    <div class="step-section">
        <div class="step"><div class="step-number">1</div><div class="step-title">Find the combined dollar total</div><p>Dealer charges plus fund expenses plus direct fund charges.</p></div>
        <div class="step"><div class="step-number">2</div><div class="step-title">List each fund's FER</div><p>Compare it with Fund Facts. Note any fund above the rest of the account.</p></div>
        <div class="step"><div class="step-number">3</div><div class="step-title">Check exclusions and notices</div><p>New funds, labour-sponsored funds, and prospectus-exempt funds may be treated differently.</p></div>
        <div class="step"><div class="step-number">4</div><div class="step-title">Price an alternative</div><p>Use the same balance and a lower published FER or all-in fee.</p></div>
        <div class="step"><div class="step-number">5</div><div class="step-title">Decide whether to switch</div><p>Switching can have tax costs in a non-registered account. Read the switching guide before you sell.</p></div>
    </div>

    <h2 id="examples">What does labelled 20-year fee-drag math look like?</h2>
    <p>It compounds an illustration balance at an illustration return, then subtracts an illustration fee. The returns and fees below are illustrations, not a forecast and not a published average Canadian MER.</p>

    <div class="example-box">
        <strong>Example: illustration $250,000 account, 20 years, 5% return before fees</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration starting balance</span><span>$250,000</span></div>
            <div class="line"><span>Illustration all-in cost from the report</span><span>2.00% a year</span></div>
            <div class="line"><span>Illustration lower-cost alternative</span><span>0.50% a year</span></div>
            <div class="line"><span>Illustration first-year dollar gap</span><span>$3,750</span></div>
            <div class="line total"><span>Illustration 20-year gap, fees only, no compounding of the gap</span><span>$75,000</span></div>
        </div>
        <p>The $250,000, 2.00% and 0.50% figures are illustrations. Two percent of $250,000 is $5,000. Half a percent is $1,250. The first-year gap is $3,750. Twenty times that gap is $75,000 if the balance stayed flat. Compounding makes a real gap larger, because fees also remove money that would have grown. This shortcut understates the drag. It is a floor, not a forecast.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration year-one cost on the enhanced report</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration dealer and advice charges</span><span>$1,200</span></div>
            <div class="line"><span>Illustration aggregate fund expenses</span><span>$3,800</span></div>
            <div class="line"><span>Illustration direct fund charges</span><span>$45</span></div>
            <div class="line total"><span>Illustration combined annual cost</span><span>$5,045</span></div>
        </div>
        <p>Every dollar is an illustration of how the lines add. CRM2 might have shown mainly the $1,200. CRM3 is designed to show the fund expenses as well. CIRO says those fund expenses were already being paid.</p>
    </div>

    <div class="chart-container">
        <h3>Illustration: first-year dollar cost at three all-in rates on $250,000</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">0.5%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 25%;"><span>$1,250</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">1.0%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 50%;"><span>$2,500</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">2.0%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$5,000</span></div></div>
            </div>
        </div>
        <p>The $250,000 balance and the three rates are illustrations. The bars show that doubling the all-in rate doubles the first-year dollar cost. Use the dollar total on your own report, not these illustration rates.</p>
    </div>

    <h2 id="seg">What about segregated funds?</h2>
    <p>They are inside the project. The OSC release says the enhancements cover investment funds and individual segregated fund contracts, and that insurance regulators expected the insurance industry to move on a timetable consistent with the investment sector. CIRO's page is written for investment-firm reports. A segregated-fund policyholder should ask the insurer for the equivalent annual cost disclosure for the 2026 year.</p>
    <p>Segregated funds can have insurance guarantees and higher costs. The enhanced report is how those costs become comparable with a mutual fund or an ETF. Compare guarantees and costs together. A guarantee you will not use is still a cost you pay. The segregated-funds guide covers the product. This page only flags that CRM3 is not securities-only.</p>

    <h2 id="decide">What should you do when the 2026 report arrives?</h2>
    <p>Read the combined dollar total first, then decide whether a lower-cost implementation is worth a switch. A higher number than last year is often disclosure, not a new fee, unless the holdings or advice fees actually changed.</p>
    <div class="table-wrapper">
        <table>
            <caption>Use the enhanced report as a decision document</caption>
            <thead>
                <tr><th>What the report shows</th><th>Next step</th><th>What you give up if you ignore it</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>All-in dollar cost much higher than a lower-cost alternative</td><td>Price a switch, including tax in a non-registered account</td><td>Years of avoidable drag</td></tr>
                <tr><td>One fund's FER far above the others</td><td>Ask why that fund is held</td><td>A concentrated fee leak</td></tr>
                <tr><td>Direct fund charges from short-term trading</td><td>Ask whether the trading was necessary</td><td>Avoidable redemption or trading fees</td></tr>
                <tr><td>Segregated-fund costs with unused guarantees</td><td>Ask what the guarantee costs</td><td>Paying for insurance features you do not need</td></tr>
                <tr><td>Report missing fund dollars</td><td>Ask the dealer or insurer for the TCR lines</td><td>A CRM2-only picture in a CRM3 year</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is treating a higher 2027 statement as a new fee. CIRO says no new fees are being added. Another mix-up is comparing only the dealer fee and ignoring the FER. A third is using year-end balance times MER as if it were the report's dollar figure. A fourth is switching a non-registered account without checking the capital gain. A fifth is ignoring segregated-fund disclosure because the statement comes from an insurer rather than a dealer.</p>
    </div>
    <p>A registered advisor can explain the report. A tax professional can price a taxable switch. This page is education. The existing total-cost-reporting guide is the shorter companion. This page is the audit and the 20-year illustration.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Watch for the enhanced report covering calendar 2026, delivered in 2027.</li>
        <li>Find dealer charges, fund expenses, direct fund charges, and the combined total.</li>
        <li>List each fund's FER and compare it with Fund Facts.</li>
        <li>Ask about any omitted new fund or approximated figure.</li>
        <li>Price a lower-cost alternative on the same balance.</li>
        <li>Check tax before selling in a non-registered account.</li>
        <li>Ask the insurer for segregated-fund cost disclosure.</li>
        <li>Keep the report with the prior year's statement.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask when the report arrives</strong>
        <p>"Does this report include Total Cost Reporting for 2026? What is the combined dollar cost? Which fund has the highest FER? Were any funds omitted or approximated? What would the same balance cost in the lower-cost option you can offer? If I switch, what tax would a non-registered sale trigger?" Fill the blanks with written answers.</p>
    </div>

    <p>The report is a measurement tool. The next decision is whether the current shelf, fee model and registration category still fit. <a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisors versus bank advisors</a>, <a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">mutual-fund fees</a> and <a href="/blog/fee-only-financial-planner-canada/">fee-only planners</a> are the usual alternatives. A move itself is covered in <a href="/blog/switching-financial-advisors-canada/">switching financial advisors</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is CRM3 in Canada?</h3>
    <p>CRM3 is the industry name for Total Cost Reporting enhancements. The CSA and CCIR rules take effect January 1, 2026. The first enhanced reports cover the year ending December 31, 2026.</p>
    <h3>When will I receive the first enhanced fee report?</h3>
    <p>CIRO says beginning January 1, 2027, investors will see the new information on annual fee and charge reports. The CSA says the first reports cover the year ending December 31, 2026.</p>
    <h3>Does Total Cost Reporting add new fees?</h3>
    <p>No. CIRO says no new fees are being introduced. The report shows costs that already applied.</p>
    <h3>What is a Fund Expense Ratio?</h3>
    <p>CIRO says the FER is the sum of the MER and the TER. The report shows it as a percentage for each fund, and fund expenses in dollars for the account.</p>
    <h3>Are ETFs included?</h3>
    <p>Yes. The OSC release lists mutual funds, exchange-traded funds, scholarship plans and segregated funds.</p>
    <h3>Are labour-sponsored funds included?</h3>
    <p>The CSA notice says labour-sponsored investment funds and prospectus-exempt funds are excluded from the new investment-fund cost items.</p>
    <h3>How do I calculate 20-year fee drag?</h3>
    <p>Start with the report's dollar total, compare it with a lower-cost alternative, and remember that a flat 20-year sum understates compounding. The examples on this page are illustrations, not forecasts.</p>
    <h3>Do segregated funds have to report costs too?</h3>
    <p>Yes. The CSA and CCIR project covers individual segregated fund contracts. Ask the insurer for the 2026 cost disclosure.</p>

    <p>Once the dollar cost is visible, product choice and account-transfer mechanics are the next two jobs. Do not sell first and read the tax rules later.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSC_NEWS}">OSC: Canadian financial regulators enhance cost reporting requirements</a>, April 20, 2023, reviewed December 24, 2026</li>
        <li><a href="${OSC_NOTICE}">CSA and CCIR notice of publication on Total Cost Reporting enhancements</a>, reviewed December 24, 2026</li>
        <li><a href="${CIRO}">CIRO: Total Cost Reporting, what investors need to know for 2027</a>, reviewed December 24, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney: Mutual fund fees</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/total-cost-reporting-canada/">Total cost reporting in Canada</a> — the first-read companion to this audit.</li>
        <li><a href="/blog/mutual-fund-mer-and-trailing-commissions-canada/">Mutual fund MER and trailing commissions</a> — what sits inside the FER.</li>
        <li><a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisor versus bank advisor</a> — a lower-cost implementation to price against the report.</li>
        <li><a href="/blog/switching-financial-advisors-canada/">Switching financial advisors</a> — how to move without a tax surprise.</li>
        <li><a href="/blog/fee-only-financial-planner-canada/">Fee-only financial planners</a> — paying for a plan instead of an embedded fee.</li>
        <li><a href="/blog/mer-drag-index-funds-canada/">MER drag on index funds</a> — the compounding math behind the fee.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The 2026 report is the first time many households will see fund costs in dollars.</strong></p>
        <p>The Canadian Investing Guide covers fees, account types and the questions to ask before you switch. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const crm3TotalCostReportingCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'hands-off',
  slug: 'crm3-total-cost-reporting-canada',
  title: 'CRM3 Total Cost Reporting in Canada: Reading the Fee Report',
  excerpt:
    'CRM3 took effect January 1, 2026. The first enhanced reports cover 2026 and arrive in 2027, showing fund costs in dollars. CIRO says no new fees are added.',
  content,
});
