import { batchFooter, batchPost } from './types';

const D = '2026-12-06';
const HUB = '/category/investing/fixed-income-cash/';
const DEBT = 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/market-debt-instruments.html';
const FES = 'https://www.budget.canada.ca/fes-eea/2022/report-rapport/anx2-en.html';
const TERMS = 'https://www.bankofcanada.ca/wp-content/uploads/2025/05/standard-terms-securities020925.pdf';
const RRB_AUC = 'https://www.bankofcanada.ca/valet/observations/group/AUC_BOND_RR_RESULTS/json';
const RATIO = 'https://www.bankofcanada.ca/valet/observations/INDEX_RATIO_2050,REF_CPI_DATE/json?start_date=2025-12-31&end_date=2027-01-02';
const YIELDS = 'https://www.bankofcanada.ca/valet/observations/BD.CDN.RRB.DQ.YLD,BD.CDN.10YR.DQ.YLD/json?recent=6';
const CPI = 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401';
const DAILY_SEP = 'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm';
const DAILY_OCT = 'https://www150.statcan.gc.ca/n1/daily-quotidien/261116/dq261116a-eng.htm';
const ITA16 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-16.html';
const ITA248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';
const REG = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-7001.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/registered-retirement-savings-plan-rrsp.html';

const disclaimer = `General education, not investment or tax advice. The indexation formula is Finance Canada's market-debt description, page date July 16, 2026. CPI index levels 170.0 for September 2026 and 170.4 for October 2026 are Statistics Canada table 18-10-0004, Canada, all-items, not seasonally adjusted, vector v41690973, read from the agency's data service on December 6, 2026. Reference CPI and index ratios are the Bank of Canada's series for the 2050 real-return series on the dates named. The cessation sentence is Annex 2 of the 2022 Fall Economic Statement, issued November 3, 2022. The last auction with an allotment yield in the Bank's real-return results is September 1, 2022. Tax rules are subsection 16(6) and subsection 248(1) of the Income Tax Act, current to November 12, 2026, and section 7001 of the Income Tax Regulations, current to November 12, 2026. The $10,000 principal, the $392.40 year-to-year change, and the $54.94 federal tax are illustrations. They are not a completed calculation of the prescribed interest for a particular bond or a particular purchase date. Provincial tax is not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A real return bond pays a real coupon, and the principal grows with the consumer price index. <span class="highlight">Canada stopped issuing new ones on November 3, 2022.</span> This page, in <a href="${HUB}">Bonds, GICs and cash</a>, is the indexation arithmetic, the tax on the adjustment you have not received in cash, and what the stoppage did and did not do.
    </div>

    <p>A Government of Canada real return bond adjusts what it pays for the consumer price index. The Fall Economic Statement annex issued November 3, 2022 stopped new issuance. Bonds already outstanding kept their terms. In a taxable account, a prescribed part of the purchasing-power change is interest in the year it is deemed received.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The coupon is a real rate applied to principal plus inflation compensation. The cash inflation compensation on the principal is paid at maturity, along with the principal.</li>
            <li>On December 6, 2026 the Bank of Canada's reference CPI was 170.06452 and its index ratio for the 2050 series was 1.30852. An illustration original principal of $10,000 is an indexed principal of $13,085.20 that day.</li>
            <li>September 2026 all-items CPI was 170.0 and October 2026 was 170.4. Those are the reference indexes for December 1, 2026 and January 1, 2027.</li>
            <li>The last real-return auction in the Bank's results with an allotment yield is September 1, 2022: a 30-year bond maturing December 1, 2054, coupon 0.250 percent, allotment yield 1.272 percent.</li>
            <li>The Standard Terms effective September 2, 2025 still describe how a real-return auction would be priced. Describing the mechanism is not the same thing as a new auction on the calendar.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#how">How indexation works</a></li>
            <li><a href="#example">A worked CPI example</a></li>
            <li><a href="#stop">Why issuance stopped</a></li>
            <li><a href="#after">Existing bonds and funds</a></li>
            <li><a href="#tax">How the adjustment is taxed</a></li>
            <li><a href="#accounts">Taxable account, TFSA, RRSP</a></li>
            <li><a href="#yields">Real yield and nominal yield</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="how">How does a Government of Canada real return bond index its principal?</h2>
    <p><a href="${DEBT}">Finance Canada's market-debt guide</a> says real return bonds pay semi-annual interest based on a real interest rate, and that, unlike a standard fixed-coupon bond, the payments are adjusted for the consumer price index. For this purpose the CPI is the all-items index for Canada, not seasonally adjusted, published monthly by Statistics Canada. The guide writes the semi-annual coupon as the real coupon rate divided by two, multiplied by principal plus inflation compensation. Inflation compensation equals principal times the reference CPI divided by the reference CPI at the base date, minus the principal.</p>
    <p>To convert a dollar amount with the same All-items CPI, use the <a href="/calculators/inflation-calculator/">Canada inflation calculator</a>. The same page defines the reference CPI. For the first day of any calendar month, it is the CPI for the third preceding calendar month. For any other day, it is a straight-line interpolation between the reference CPI on the first of that month and the reference CPI on the first of the next month. The base for a series is the reference CPI on the original issue date of that series. At maturity, the holder receives a coupon and a final payment of principal plus the inflation compensation accrued from issue. The bonds trade through a CDS participant, in integral multiples of $1,000 of face value, the same settlement pattern as other domestic marketable debt.</p>
    <p>The <a href="${RATIO}">Bank of Canada publishes an index ratio</a> for each outstanding series, including one labelled for 2050, and a reference CPI beside it. The index ratio is the number you multiply by original principal to get indexed principal. This page uses that published ratio. It does not reconstruct the base CPI from the issue date of a particular bond. A nominal treasury bill, which has no CPI link and is still being auctioned, is <a href="/blog/treasury-bills-canada/">treasury bills</a>. A bond fund that holds many nominal bonds, and a GIC that does not reprice, are compared in <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>.</p>

    <h2 id="example">What does the CPI path do to an illustration principal?</h2>
    <p>Statistics Canada's consumer price index, monthly, not seasonally adjusted, product 18100004, Canada, all-items, is vector v41690973. Read on December 6, 2026, the <a href="${CPI}">table</a> shows 170.0 for September 2026, released October 19, 2026, and 170.4 for October 2026, released November 16, 2026. The <a href="${DAILY_SEP}">Daily</a> for October 19, 2026 is the September CPI release, and the <a href="${DAILY_OCT}">Daily</a> for November 16, 2026 is the October CPI release. Those Daily stories report the percentage change. The index levels used here are the table's levels.</p>
    <p>Finance Canada's three-month lag lines those levels up with the Bank's reference CPI. September is the third month before December, so the reference CPI on December 1, 2026 should be the September index. The <a href="${RATIO}">Bank prints 170.00000</a> on December 1, 2026. October is the third month before January, so the reference CPI on January 1, 2027 should be the October index. The Bank prints 170.40000 on January 1, 2027. Both match the table levels, carried to the decimals the Bank stores.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> December has 31 days, so December 6 sits five days along that span. Reference CPI = 170.0 + (5 ÷ 31) × (170.4 − 170.0) = 170.064516, and the Bank prints 170.06452 that day. The 2050 series index ratio that day is 1.30852. An illustration original principal of $10,000 has an indexed principal of $13,085.20 and inflation compensation of $3,085.20. From December 31, 2025 to December 31, 2026 the same series moves from 1.27177 to 1.31101, which is $392.40 of indexed-principal growth on that illustration. Federal tax at 14 percent on $392.40 is $54.94, and that dollar is an illustration of the bracket, not the prescribed-interest formula.</p>
    <div class="example-calculation">
        <p>Illustration only. Original principal $10,000, meaning the face amount before indexation, not a holding and not a price. Index ratio 1.30852 on December 6, 2026, from the Bank's 2050 series: indexed principal $13,085.20, inflation compensation $3,085.20. The reference CPI of 170.06452 that day is the interpolation above, rounded to five decimals as the Bank prints it. Separately, the index ratio on December 31, 2025 is 1.27177, so the illustration principal is $12,717.70. On December 31, 2026 it is 1.31101, so the illustration principal is $13,110.10. The difference is $392.40. The <a href="${RATES}">2026 federal rate</a> of 14 percent on taxable income up to $58,523, applied to that $392.40, is $54.94. Provincial tax is not subtracted. Regulation 7001 measures indexed payments over an inflation adjustment period. This block does not identify a coupon date or a purchase date, so $392.40 is not an amount to enter on a return.</p>
    </div>

    <h2 id="stop">When did the government stop issuing real return bonds, and what did it say?</h2>
    <p>On November 3, 2022. <a href="${FES}">Annex 2 of the 2022 Fall Economic Statement</a>, issued that day, is an update to the 2022-23 debt-management strategy. Under the heading Real Return Bond Program it says: "The government has decided to cease issuance of Real Return Bonds (RRBs) effective immediately." The next sentence gives the reason the annex itself prints: the decision reflects low demand for the product and will allow the government to promote liquidity by consolidating funding in the core funding sectors. The annex is archived. The sentence has not been replaced, on that page, with a later decision to resume.</p>
    <p>The <a href="${RRB_AUC}">Bank's real-return auction results</a> show the last row with an allotment yield on September 1, 2022. That auction was a 30-year bond, maturity December 1, 2054, issue date September 6, 2022, coupon rate 0.250 percent, allotment price 73.043, allotment yield 1.272 percent, and an amount of $300 million. Earlier 2022 rows in the same feed reopen that same maturity. This page does not treat a row without a yield as an auction that happened. It treats the September 1, 2022 row as the last completed real-return tender the feed records.</p>
    <p>The <a href="${TERMS}">Standard Terms</a> effective September 2, 2025 still name real return bonds as a security the terms cover, and they still say how an accepted real-return bid is priced: at the price equivalent of the highest real yield of accepted competitive bids, plus accrued inflation compensation and accrued coupon interest where those apply. The price is carried to three decimal places per hundred. A terms document that still describes the auction is not a call for tenders. The 2022 annex is the issuance decision. No real-return auction with an allotment yield appears in the results after September 1, 2022, as read on December 6, 2026.</p>

    <h2 id="after">What does the stoppage mean for bonds and funds that already exist?</h2>
    <p>The annex stops new issuance. It does not say the government will redeem outstanding bonds before maturity, and <a href="${DEBT}">Finance Canada's guide</a>, with a page date of July 16, 2026, still explains how a real return bond pays its coupon and its maturity amount. A bond you already hold keeps the terms of that bond. You can still buy one from someone who owns it, through a CDS participant, in multiples of $1,000 of face value. The price of that purchase is a market price. It is not the allotment price from September 1, 2022.</p>
    <p>A fund that holds real return bonds is a fund. Stopping the auction does not liquidate the fund, and it does not freeze the fund's unit price. The fund owns bonds that remain outstanding, and the unit price moves with the market for those bonds. The fund cannot expect a new Government of Canada maturity to be auctioned into the index on the old schedule. This page does not name a fund, quote a fee, or quote a fund's yield. A nominal bond allocation, which is a different set of bonds, is the comparison in <a href="/blog/bond-etfs-vs-gics-canada/">bond ETFs versus GICs</a>. A GIC ladder, which locks deposit rates instead of CPI, is <a href="/blog/gic-ladder-canada/">how to build a GIC ladder</a>.</p>

    <h2 id="tax">How is the inflation adjustment taxed?</h2>
    <p>As interest deemed received, in the amount the regulations prescribe, for an indexed debt obligation. <a href="${ITA248}">Subsection 248(1) of the Income Tax Act</a>, current to November 12, 2026, defines an indexed debt obligation as a debt obligation whose terms provide for an adjustment to an amount payable, for a period while it was outstanding, determined by reference to a change in the purchasing power of money. <a href="${DEBT}">Finance Canada</a> describes a real return bond as a bond whose payments adjust for the CPI. CPI is the statistic that section uses as the purchasing-power measure. This page is reading those two texts together. It is not quoting a CRA folio that names the bond.</p>
    <p><a href="${ITA16}">Subsection 16(6)</a> says that where you hold an interest in an indexed debt obligation at any time in the year, an amount determined in a prescribed manner is deemed to be received and receivable by you in the year as interest on the obligation. <a href="${REG}">Section 7001 of the Income Tax Regulations</a>, also current to November 12, 2026, prescribes that amount. The holder includes the increase, because of a change in the purchasing power of money, in the amount payable on an indexed payment over an inflation adjustment period that ends in the year, with the decreases and the amounts already included taken off. The regulation's "regular adjustment period" is, where indexed payments are required at regular intervals of no more than 12 months, the span from one indexed payment to the next. Finance Canada says the coupon is semi-annual and indexed. That is an interval under 12 months, so the period in the regulation is tied to those payment dates, and to when you bought and sold. It is not a calendar year by default.</p>
    <p>The cash result and the tax result are on different clocks. Finance Canada says the inflation compensation on the principal is paid at maturity, inside the final payment. Subsection 16(6) deems interest received in the year the adjustment period ends. You can owe tax on an increase in the indexed amount before the maturity cheque arrives. That is the effect people call phantom income. The statute's word is interest deemed received. The $392.40 figure higher up is the change in an illustration principal between two published index-ratio dates. It shows the size of the indexation. It is not the prescribed amount for a named coupon schedule.</p>

    <h2 id="accounts">Does that deemed interest show up in a TFSA or an RRSP?</h2>
    <p>Not in the ordinary case, and the reason is the account, not a special rule for this bond. The CRA's <a href="${TFSA}">What is a TFSA</a> page says any income you earn through interest, dividends, or capital gains is generally tax-free, even when you withdraw it. Contributions are not deductible. If the deemed amount is interest, that page's ordinary rule covers interest earned in the TFSA. This page does not find a sentence that pulls indexed debt obligations back onto the return while they stay inside the account.</p>
    <p>An RRSP defers tax. The CRA's <a href="${RRSP}">RRSP page</a> says any income you earn in the RRSP is usually exempt from tax as long as the funds remain in the plan, and that you generally pay tax when you receive payments from the plan. While the bond stays in the plan, the annual deemed interest is not a line on the return under that sentence. The withdrawal is the taxable event. Which account should hold interest-like income in the first place is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>, and the reporting of ordinary interest outside those accounts is <a href="/blog/interest-income-tax-canada/">how interest income is taxed</a>.</p>
    <p>The illustration federal tax of $54.94 is what 14 percent does to $392.40. It is the tax on the illustration principal-change, in the first 2026 federal bracket, with no provincial tax. Inside a TFSA, under the page just cited, that interest is generally not taxed. Inside an RRSP, it is generally not taxed until money comes out of the plan. In a taxable account, subsection 16(6) is the inclusion, and the dollar will not equal $54.94 unless the prescribed amount happens to be $392.40 and the holder is in that bracket only. The <a href="${RATES}">current-year page</a> prints the 2026 brackets. It does not print a 2027 federal table.</p>

    <h2 id="yields">How does a real yield differ from a nominal yield on the same day?</h2>
    <p>A real yield is the yield on the inflation-linked bond. A nominal yield is the yield on a bond whose coupons and principal are fixed in dollars. On December 3, 2026 the <a href="${YIELDS}">Bank of Canada series</a> labelled "Real Return Bonds yield, long-term," with the series unit set to percent, was 2.03. The benchmark 10-year bond yield the same day was 3.84 percent. Subtracting those two published yields gives 1.81 percentage points. That gap is this page's arithmetic. The Bank did not label it, in the series read for this guide, as a breakeven inflation rate, and it is not a forecast of the CPI.</p>
    <p>The series description field also contains a sentence about holdings reported in millions of dollars. The observation is 2.03, the label says yield, and the unit field says percent. This page uses the label and the unit. It does not treat 2.03 as a dollar amount. The September 1, 2022 allotment yield of 1.272 percent is a different object again: a primary-auction real yield on one bond, not the daily long-term series. Reading 2.03 percent on December 3, 2026 as "the" real yield of every outstanding bond would flatten bonds that do not share a maturity.</p>
    <p>A nominal bond ETF can fall when nominal yields rise. A real return bond can fall when real yields rise, even if the CPI compensation is positive. Indexation protects the principal's purchasing power if you hold to maturity and the CPI formula pays what the terms say. It does not protect the price you would get if you sell tomorrow. That price risk is the same kind of point the bond-ETF comparison makes for nominal funds. The instrument here is the CPI-linked one, and new supply from the Government of Canada is the supply the 2022 annex ended.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Are new Government of Canada real return bonds still auctioned?</h3>
    <p>The Fall Economic Statement annex issued November 3, 2022 says issuance ceased effective immediately. The Bank's results show no later real-return auction with an allotment yield. The Standard Terms effective September 2, 2025 still describe the pricing rule if an auction were held.</p>
    <h3>Did outstanding bonds get cancelled?</h3>
    <p>The annex does not say that. Finance Canada's guide, page date July 16, 2026, still describes the coupon and the maturity payment. A purchase today is a purchase from an existing holder, at a market price, in multiples of $1,000 of face value.</p>
    <h3>Is the inflation compensation tax-free until maturity?</h3>
    <p>Not in a taxable account. Subsection 16(6) deems a prescribed amount to be interest received in the year. The cash compensation on the principal is paid at maturity. A TFSA and an RRSP follow the account rules on the CRA pages cited above, not a delay until maturity.</p>
    <h3>Is $392.40 the amount to report?</h3>
    <p>No. It is the change in indexed principal on an illustration $10,000 between the published index ratios on December 31, 2025 and December 31, 2026. Regulation 7001 uses indexed payments over an inflation adjustment period. Coupon dates and the purchase date are not in that illustration.</p>
    <h3>Is 2.03 percent minus something a forecast of inflation?</h3>
    <p>No. On December 3, 2026 the long-term real-return yield series was 2.03 percent and the 10-year benchmark was 3.84 percent. The 1.81 percentage-point gap is subtraction. The Bank's series label for this read is a yield, not a CPI forecast.</p>
    <h3>Does a real return bond fund count as a new government bond?</h3>
    <p>No. The fund is a separate security. It can hold bonds that remain outstanding. Its price is a market price. This page does not name a fund or quote a fee.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${DEBT}">Department of Finance Canada: Description of Government of Canada market debt instruments</a>, page date July 16, 2026, reviewed December 6, 2026</li>
        <li><a href="${FES}">Department of Finance Canada: Fall Economic Statement 2022, Annex 2</a>, issued November 3, 2022, reviewed December 6, 2026</li>
        <li><a href="${TERMS}">Bank of Canada: Standard Terms for Auctions of Government of Canada Securities</a>, effective September 2, 2025, reviewed December 6, 2026</li>
        <li><a href="${RRB_AUC}">Bank of Canada Valet: real return bond auction results</a>, reviewed December 6, 2026</li>
        <li><a href="${RATIO}">Bank of Canada Valet: real return bond index ratio, 2050 series, and reference CPI</a>, reviewed December 6, 2026</li>
        <li><a href="${YIELDS}">Bank of Canada Valet: long-term real return bond yield and 10-year benchmark yield</a>, reviewed December 6, 2026</li>
        <li><a href="${CPI}">Statistics Canada: Consumer Price Index, monthly, not seasonally adjusted, product 18100004</a>, Canada all-items, September and October 2026, reviewed December 6, 2026</li>
        <li><a href="${DAILY_SEP}">Statistics Canada: The Daily, Consumer Price Index, September 2026</a>, released October 19, 2026, reviewed December 6, 2026</li>
        <li><a href="${DAILY_OCT}">Statistics Canada: The Daily, Consumer Price Index, October 2026</a>, released November 16, 2026, reviewed December 6, 2026</li>
        <li><a href="${ITA16}">Justice Laws: Income Tax Act, section 16</a>, current to November 12, 2026, reviewed December 6, 2026</li>
        <li><a href="${ITA248}">Justice Laws: Income Tax Act, section 248</a>, current to November 12, 2026, reviewed December 6, 2026</li>
        <li><a href="${REG}">Justice Laws: Income Tax Regulations, section 7001</a>, current to November 12, 2026, reviewed December 6, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Federal and provincial tax rates for 2026</a>, modified June 25, 2026, reviewed December 6, 2026</li>
        <li><a href="${TFSA}">Canada Revenue Agency: What is a TFSA</a>, reviewed December 6, 2026</li>
        <li><a href="${RRSP}">Canada Revenue Agency: Registered Retirement Savings Plan (RRSP)</a>, reviewed December 6, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/treasury-bills-canada/">Treasury bills: auction, yield, and tax</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/gic-ladder-canada/">How to build a GIC ladder</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">How the RRSP deduction limit is worked out</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Indexation is one bond. The account decides whether the adjustment is taxed each year.</strong></p>
        <p>The Canadian Investing Guide covers the order of accounts and what belongs in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/strip-bonds-canada/">Strip bonds in Canada</a> &middot; <a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs versus GICs</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed</a> &middot; <a href="/blog/tax-efficient-investing/">Tax-efficient investing</a> &middot; <a href="/blog/treasury-bills-canada/">Treasury bills</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const realReturnBondsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'real-return-bonds-canada',
  title: 'Real Return Bonds in Canada: How They Work and Why Issuance Stopped',
  excerpt:
    'Government of Canada real return bonds index principal to the CPI. Issuance stopped on November 3, 2022. See the indexation maths, the tax on the adjustment, and the latest real yield.',
  content,
});
