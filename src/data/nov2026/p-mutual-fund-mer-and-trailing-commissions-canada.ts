import { batchFooter, batchPost } from './types';

const D = '2026-12-24';
const HUB = '/category/investing/hands-off/';
const CSA_OEO = 'https://www.osc.ca/en/news-events/news/canadian-securities-regulators-adopt-ban-trailing-commissions-order-execution-only-dealers';
const OSC_DSC = 'https://www.osc.ca/en/news-events/news/osc-implement-ban-deferred-sales-charge-option-harmonizing-rule-across-canada';
const CIRO = 'https://www.ciro.ca/office-investor/investing-basics/total-cost-reporting-what-investors-need-know-2027';
const GSAM = 'https://www.getsmarteraboutmoney.ca/learning-path/mutual-funds-segregated-funds/mutual-fund-fees/';
const L22100 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22100-carrying-charges-interest-expenses.html';

const disclaimer = `General education, not investment or tax advice. The DSC and order-execution-only trailer bans are from OSC and CSA releases read December 24, 2026. Fund Expense Ratio language is from CIRO's Total Cost Reporting page. Tax treatment of commissions and advice fees is from CRA line 22100. Dollar results in the labelled 25-year examples are illustrations, including the MER figures, which are not a Fund Facts quote for any named fund. Confirm the current Fund Facts, the series you own, and the current CRA page before you switch.`;

const content = `<div class="container">

    <div class="hook">
        The sticker on a mutual fund is the MER. The cost that matters is the MER plus trading costs, plus any advice fee sitting outside the fund. <span class="highlight">New deferred sales charges have been banned since June 1, 2022, and discount brokers can no longer take trailing commissions.</span> The fee map sits in the <a href="${HUB}">hands-off investing hub</a>.
    </div>

    <p>Canadian mutual fund fees are the MER, the trading expense ratio, and any separate advice fee. GetSmarterAboutMoney says the deferred sales charge option is banned as of June 1, 2022. The CSA banned trailing commissions for order-execution-only dealers on the same date. CIRO says the Fund Expense Ratio is the MER plus the TER. Series A, F and D are different ways of paying for advice.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>OSC: no new DSC sales from June 1, 2022. Redemption schedules on earlier DSC purchases were allowed to run their course.</li>
            <li>CSA: trailing commissions to order-execution-only dealers were banned on June 1, 2022. Discount-brokerage investors should not be paying a trailer for advice they do not receive.</li>
            <li>Series A typically embeds a trailing commission in the MER. Series F strips the trailer and leaves any advice fee outside the fund. Series D is a discount-broker series that replaced trailer-paying series after the OEO ban.</li>
            <li>CIRO: FER = MER + TER. Compare that percentage, then look at the dollar cost on the annual report.</li>
            <li>CRA: brokerage commissions are not claimed on line 22100. A separate advice fee on a non-registered account may be. A trailer inside an MER is not a line-22100 deduction.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: the June 1, 2022 DSC and OEO trailer bans, a Series A versus F versus D map, and labelled 25-year fee-drag examples that keep MER, TER and any outside advice fee on separate lines.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#mer">What are MER, TER and FER?</a></li>
            <li><a href="#dsc">What did the DSC ban change?</a></li>
            <li><a href="#oeo">What did the discount-broker trailer ban change?</a></li>
            <li><a href="#series">Series A, Series F and Series D</a></li>
            <li><a href="#etf">How do low-cost index ETFs compare?</a></li>
            <li><a href="#examples">Worked 25-year fee-drag examples</a></li>
            <li><a href="#decide">Decision framework</a></li>
            <li><a href="#mistakes">Common mistakes</a></li>
            <li><a href="#checklist">Checklist</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="mer">What are MER, TER and FER?</h2>
    <p>The MER is the fund's management fee, operating costs and taxes, expressed as a percentage of assets. The TER is the fund's trading costs. <a href="${CIRO}">CIRO</a> says the Fund Expense Ratio is the sum of the MER and the TER. Fund Facts show those percentages. The dollar cost depends on how much you held during the year. A 2% MER on a $100,000 holding is about $2,000 a year before trading costs. That multiplication is arithmetic, not a Fund Facts quote.</p>
    <p><a href="${GSAM}">GetSmarterAboutMoney</a> explains that mutual fund fees reduce returns even when they are not billed as a separate invoice. The trailer, when it exists, is paid out of the management fee. You do not see it as a withdrawal. You see it as a lower unit value. That is why CRM3's dollar disclosure matters: the cost was always there.</p>
    <p>The existing Series A versus F guide on this site uses a specific RBC Fund Facts pair. This page does not repeat that fund. It maps the fee types, the 2022 bans, and a 25-year illustration that a reader can rebuild with any Fund Facts sheet.</p>

    <h2 id="dsc">What did the DSC ban change?</h2>
    <p>It stopped new deferred-sales-charge purchases. <a href="${OSC_DSC}">The OSC's May 7, 2021 release</a> says Ontario moved to ban DSCs, harmonizing the rule across Canada. Under the ban, no new sales are permitted using the DSC option. DSC redemption schedules for sales made before the effective date were allowed to run their course in Ontario. The OSC anticipated a June 1, 2022 effective date, matching the CSA ban announced in February 2020 and the CSA ban on trailing commissions for order-execution-only dealers.</p>
    <p>A DSC let the investor buy with no upfront sales charge, while the fund company paid the dealer an upfront commission and recovered it through fees. If the investor sold early, a redemption fee applied, often on a declining schedule over several years. That lock-in is why regulators banned new DSC sales. If you still hold an old DSC series, read the remaining schedule before you redeem. Do not assume a 2026 purchase can still be DSC. It cannot, for new sales after the ban.</p>
    <p>Front-end sales charges are a different animal: a fee paid at purchase. Low-load was a shorter DSC variant. The OSC's local amendments targeted the DSC option by prohibiting the upfront commissions that made it work. If a dealer offers a "deferred" purchase today, ask for the rule that allows it. The 2022 ban is the starting point.</p>

    <h2 id="oeo">What did the discount-broker trailer ban change?</h2>
    <p>It stopped fund companies from paying trailing commissions to dealers that do not make a suitability determination. <a href="${CSA_OEO}">The CSA release of September 17, 2020</a> says the order-execution-only trailer ban took effect on June 1, 2022, the same day as the DSC ban in provinces and territories other than Ontario. Ontario's DSC ban landed on the same date. The CSA said the ban addresses investor-protection concerns when clients buy trailer-paying funds from a channel that does not assess suitability.</p>
    <p>If you hold mutual funds at a discount brokerage, ask which series you own. A trailer-paying series in an OEO account was the problem the ban targeted. Series D or another no-trailer series is the usual replacement. A trailer you still see on an old statement is a prompt to ask the dealer what series you hold and whether a switch is available. Switching inside a registered account is usually not a taxable sale. Switching in a non-registered account can be. Read the switching guide before you sell.</p>

    <h2 id="series">How do Series A, Series F and Series D differ?</h2>
    <p>They are share classes of the same fund with different fee plumbing. Series A is the traditional advised series: the MER includes a trailing commission paid to the dealer. Series F has no trailer; the investor pays any advice fee separately, often as a percentage of assets. Series D is designed for discount brokerages after the OEO trailer ban: a lower MER than Series A, without a trailer to the discount dealer.</p>
    <p>Series F is not automatically cheaper. If the separate advice fee is 1% and the Series F MER is 1% below Series A, the all-in cost can match Series A. The advantage appears when the advice fee is lower than the trailer that was embedded, or when there is no advice fee because the investor is self-directed. Series D is the self-directed mutual-fund series. An index ETF can still be cheaper than Series D. Compare Fund Facts, not series nicknames.</p>

    <div class="table-wrapper">
        <table>
            <caption>Series plumbing after the 2022 bans, December 24, 2026</caption>
            <thead>
                <tr><th>Series</th><th>Who it is for</th><th>Where the advice cost sits</th><th>What to check</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Series A</td><td>Advised accounts at a dealer that can receive trailers</td><td>Usually inside the MER as a trailing commission</td><td>The trailer rate on Fund Facts</td></tr>
                <tr><td>Series F</td><td>Fee-based or some self-directed accounts</td><td>Outside the fund, if advice is paid at all</td><td>The MER plus the advice fee</td></tr>
                <tr><td>Series D</td><td>Discount-brokerage accounts</td><td>No OEO trailer after June 1, 2022</td><td>Whether an ETF is cheaper still</td></tr>
                <tr><td>Old DSC series</td><td>Purchases before June 1, 2022</td><td>Embedded costs plus any remaining redemption schedule</td><td>The remaining DSC schedule before selling</td></tr>
            </tbody>
        </table>
    </div>
    <p>The table is a map of fee plumbing. Availability varies by fund company. Fund Facts is the document that prints the MER for the series you can actually buy.</p>

    <h2 id="etf">How do low-cost index ETFs compare?</h2>
    <p>They usually have a lower MER than an active mutual fund, and they do not pay a trailing commission. An all-in-one asset-allocation ETF bundles the mix. A DIY investor can hold one. A robo-advisor holds ETFs and adds a management fee. The comparison that matters is all-in cost: ETF MER, plus any advice or robo fee, versus mutual-fund FER, plus any separate advice fee.</p>
    <p>ETFs trade on an exchange and can have a bid-ask spread. Mutual funds are bought at the day's net asset value. For a long-term holder, the ongoing FER usually matters more than a one-time spread. For a frequent trader, spreads and commissions matter more. This page is about ongoing fund fees, not trading tactics.</p>
    <p>Do not switch from a mutual fund to an ETF inside a non-registered account without checking the capital gain. The switch can be worth it over 25 years and still be expensive in the year of sale. Registered accounts avoid that sale tax. The switching guide covers the transfer mechanics.</p>

    <h2 id="examples">What do labelled 25-year fee-drag examples look like?</h2>
    <p>They compound an illustration balance at an illustration return, then apply illustration fees. The MER figures are illustrations, not Fund Facts for a named fund.</p>

    <div class="example-box">
        <strong>Example: illustration $100,000, 25 years, 5% return before fees</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration starting balance</span><span>$100,000</span></div>
            <div class="line"><span>Illustration Series A FER</span><span>2.00%</span></div>
            <div class="line"><span>Illustration Series F FER</span><span>1.00%</span></div>
            <div class="line"><span>Illustration index ETF MER</span><span>0.20%</span></div>
            <div class="line"><span>Illustration first-year Series A cost</span><span>$2,000</span></div>
            <div class="line"><span>Illustration first-year Series F cost</span><span>$1,000</span></div>
            <div class="line total"><span>Illustration first-year ETF cost</span><span>$200</span></div>
        </div>
        <p>Every percentage is an illustration. First-year cost is the fee times the starting balance. Over 25 years the gap compounds, because each year's fee removes money that would have grown. A flat 25-year sum of the first-year gap understates the drag. Rebuild this table with the Fund Facts of the series you actually own.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration Series F plus a separate advice fee</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration Series F FER</span><span>1.00%</span></div>
            <div class="line"><span>Illustration separate advice fee</span><span>1.00%</span></div>
            <div class="line"><span>Illustration all-in Series F cost</span><span>2.00%</span></div>
            <div class="line total"><span>Illustration all-in Series A cost, same 2.00%</span><span>2.00%</span></div>
        </div>
        <p>On this illustration, Series F plus a 1% advice fee matches a 2% Series A FER. Series F wins only if the advice fee is lower than the trailer that Series A embeds, or if no advice fee is charged. Ask for both numbers.</p>
    </div>

    <div class="example-box">
        <strong>Example: illustration 25-year first-year-gap floor</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration annual gap, 2.00% versus 0.20% on $100,000</span><span>$1,800</span></div>
            <div class="line"><span>Years</span><span>25</span></div>
            <div class="line total"><span>Illustration 25-year floor, no compounding of the gap</span><span>$45,000</span></div>
        </div>
        <p>The illustration $1,800 gap is 1.80% of the illustration $100,000 balance. Twenty-five times that illustration gap is $45,000 if the balance never grew and the gap never compounded. Real drag is larger. Use this floor only as a prompt to open Fund Facts.</p>
    </div>

    <div class="chart-container">
        <h3>Illustration: first-year fee on $100,000 at three illustration rates</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">ETF</div>
                <div class="bar-wrapper"><div class="bar" style="width: 10%;"><span>$200</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">F</div>
                <div class="bar-wrapper"><div class="bar" style="width: 50%;"><span>$1,000</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">A</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$2,000</span></div></div>
            </div>
        </div>
        <p>The bars use the illustration rates above: 0.20%, 1.00% and 2.00% on $100,000. They are not a ranking of named funds. Replace them with Fund Facts figures before you switch.</p>
    </div>

    <h2 id="decide">Which fee structure fits?</h2>
    <p>The fit depends on who is paid for advice and where that pay sits. A self-directed account should not be in a trailer-paying series. An advised account should be compared on all-in cost, not on the series nickname.</p>
    <div class="table-wrapper">
        <table>
            <caption>Choose the series or product from how advice is paid</caption>
            <thead>
                <tr><th>Situation</th><th>Likely fit</th><th>What to compare</th></tr>
            </thead>
            <tbody>
                <tr><td>Self-directed discount brokerage</td><td>Series D or a low-cost ETF</td><td>FER versus ETF MER</td></tr>
                <tr class="highlight-row"><td>Fee-based advice account</td><td>Series F plus the advice fee</td><td>All-in cost versus Series A</td></tr>
                <tr><td>Advice paid only by trailer</td><td>Series A, if that is what the dealer offers</td><td>The trailer and the FER</td></tr>
                <tr><td>Old DSC holding</td><td>Read the remaining redemption schedule</td><td>The cost of leaving early</td></tr>
                <tr><td>Non-registered switch</td><td>Price the capital gain before selling</td><td>Tax now versus fee drag later</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="mistakes">Common mistakes</h2>
    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>The expensive mix-up is comparing Series F's MER with Series A's MER and ignoring the separate advice fee. Another mix-up is holding a trailer-paying series at a discount brokerage after the 2022 OEO ban. A third is redeeming an old DSC holding without reading the remaining schedule. A fourth is treating the MER as the whole cost and ignoring the TER. A fifth is selling a non-registered fund to save fees and triggering a capital gain that wipes out several years of savings.</p>
    </div>
    <p><a href="${L22100}">CRA line 22100</a> says brokerage commissions are not deducted there; they adjust the capital gain or loss. A separate investment-counsel fee may be deductible on a non-registered account. A trailer inside the MER is not a fee you paid by invoice, and it is not a line-22100 claim. Ask the tax preparer before you assume a deduction.</p>

    <h2 id="checklist">Checklist</h2>
    <ul class="checklist">
        <li>Find the series letter on the statement: A, F, D, or an old DSC series.</li>
        <li>Open Fund Facts and write down MER, TER and any trailer.</li>
        <li>Add any separate advice fee to get the all-in cost.</li>
        <li>If the account is a discount brokerage, confirm you are not in a trailer-paying series.</li>
        <li>If you hold an old DSC series, read the remaining redemption schedule.</li>
        <li>Compare with a low-cost ETF on the same job.</li>
        <li>Check tax before selling in a non-registered account.</li>
        <li>Use the 2026 total-cost report, when it arrives, to see the dollar cost.</li>
    </ul>

    <div class="example-box">
        <strong>Script: what to ask the dealer</strong>
        <p>"Which series do I own? What are the MER, TER and trailing commission on Fund Facts? Is a Series F or Series D version available? If I switch, is the sale taxable in this account? What is the all-in cost including any advice fee? Will the 2026 annual report show these fund costs in dollars?" Fill the blanks with written answers.</p>
    </div>

    <p>Fee structure is one decision. Who manages the account, and how to leave without a tax hit, are the next two. The <a href="/blog/robo-advisor-vs-bank-advisor-canada/">robo-versus-bank guide</a> and the <a href="/blog/switching-financial-advisors-canada/">switching guide</a> take those jobs. The dollar check is <a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a>.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>What is a mutual fund MER in Canada?</h3>
    <p>It is the fund's management expense ratio: management fee, operating costs and taxes, as a percentage of assets. Trading costs sit in the TER. CIRO says FER equals MER plus TER.</p>
    <h3>Are deferred sales charges still allowed?</h3>
    <p>Not for new sales after June 1, 2022. The OSC anticipated that effective date, and GetSmarterAboutMoney says the deferred sales charge option is banned as of June 1, 2022. Old schedules could run their course.</p>
    <h3>Can a discount broker still receive trailing commissions?</h3>
    <p>No. The CSA banned trailing commissions to order-execution-only dealers effective June 1, 2022.</p>
    <h3>Is Series F always cheaper than Series A?</h3>
    <p>No. Series F is cheaper only if the MER saving is larger than any separate advice fee. Add both numbers.</p>
    <h3>What is Series D?</h3>
    <p>A mutual-fund series used at discount brokerages, with a lower MER than a trailer-paying series and no OEO trailer after the 2022 ban. An index ETF can still be cheaper.</p>
    <h3>Do ETF fees show up on the new annual report?</h3>
    <p>Yes. Total Cost Reporting covers ETFs as well as mutual funds. The 2026 report, delivered in 2027, should show those costs in dollars.</p>
    <h3>Can I deduct a trailing commission on my tax return?</h3>
    <p>No. The trailer is inside the fund. CRA line 22100 is for certain fees you pay, not for costs embedded in an MER. Brokerage commissions adjust the capital gain or loss instead.</p>
    <h3>Should I switch from a mutual fund to an ETF?</h3>
    <p>Only after comparing all-in costs and tax. A non-registered sale can trigger a capital gain. A registered switch usually does not.</p>

    <p>Fund Facts is the document. The annual report is the dollar check. Use both before you change series or products.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OSC_DSC}">OSC: Ban on the deferred sales charge option</a>, May 7, 2021, reviewed December 24, 2026</li>
        <li><a href="${CSA_OEO}">CSA via OSC: Ban on trailing commissions for order-execution-only dealers</a>, September 17, 2020, reviewed December 24, 2026</li>
        <li><a href="${CIRO}">CIRO: Total Cost Reporting, what investors need to know for 2027</a>, reviewed December 24, 2026</li>
        <li><a href="${GSAM}">GetSmarterAboutMoney: Mutual fund fees</a>, reviewed December 24, 2026</li>
        <li><a href="${L22100}">CRA: Line 22100, carrying charges and other expenses</a>, reviewed December 24, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/mutual-fund-fees-series-a-vs-f-canada/">Mutual fund fees: Series A vs F</a> — a Fund Facts comparison this page does not repeat.</li>
        <li><a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a> — the 2026 dollar report.</li>
        <li><a href="/blog/mer-drag-index-funds-canada/">MER drag on index funds</a> — compounding after the fee is known.</li>
        <li><a href="/blog/switching-financial-advisors-canada/">Switching financial advisors</a> — moving without a tax surprise.</li>
        <li><a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisor versus bank advisor</a> — all-in cost of two advice channels.</li>
        <li><a href="/blog/fee-only-financial-planner-canada/">Fee-only financial planners</a> — paying for advice outside the fund.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The series letter decides who gets paid, and how.</strong></p>
        <p>The Canadian Investing Guide covers fund fees, ETFs and the cost of advice. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">Get the Investing Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const mutualFundMerAndTrailingCommissionsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'hands-off',
  slug: 'mutual-fund-mer-and-trailing-commissions-canada',
  title: 'Canadian Mutual Fund Fees: MER, Trailers, and the DSC Ban',
  excerpt:
    'New DSC sales ended June 1, 2022, and discount brokers can no longer take trailers. Compare Series A, F and D by MER, TER and any advice fee outside the fund.',
  content,
});
