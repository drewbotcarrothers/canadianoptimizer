import { batchFooter, batchPost } from './types';

const D = '2026-12-22';
const BOC = 'https://www.bankofcanada.ca/rates/exchange/';
const BOCBG = 'https://www.bankofcanada.ca/rates/exchange/background-information-on-foreign-exchange-rates/';
const CALC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/calculating-reporting-your-capital-gains-losses.html';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html';
const T4037 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html';

const disclaimer = `General education, not financial advice, and not tax or investment advice. Tax rules, exchange-rate guidance and investing descriptions are from the Canada Revenue Agency, Bank of Canada, US Securities and Exchange Commission (Investor.gov) and CIRO pages cited in Sources, read December 22, 2026. Labelled examples use illustration amounts and illustration exchange rates. Rules and product terms can change, so check the current pages before relying on them.`;

const content = `<div class="container">
<div class="hook">
    A US stock can rise in US dollars and still show a different gain once it is measured in Canadian dollars. <span class="highlight">When capital property is bought and sold in a foreign currency, the CRA says to convert the proceeds at the exchange rate in effect at the time of the sale, the adjusted cost base at the rate in effect when the property was acquired, and expenses at the rate in effect when they were incurred.</span> This guide explains those dates, which rates the CRA accepts, and how the Bank of Canada publishes its rates. It is part of the <a href="/category/investing/us-global/">US and global investing hub</a>.</div>

<p>The CRA says that when calculating the capital gain or loss on the sale of capital property made in a foreign currency, you must convert the proceeds of disposition to Canadian dollars using the exchange rate at the time of the sale, the adjusted cost base using the exchange rate at the time the property was acquired, and the outlays and expenses using the exchange rate at the time they were incurred.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Each part of the gain calculation is converted at the exchange rate on its own date: sale, acquisition, and expenses.</li>
        <li>The CRA's folio says the relevant spot rate for a day after February 28, 2017 is the rate quoted by the Bank of Canada on that day.</li>
        <li>If no rate is quoted for that day, the closest preceding day with a quoted rate is used.</li>
        <li>Another source, such as Bloomberg, Thomson Reuters or OANDA, may be accepted if it meets all of the CRA's conditions.</li>
        <li>The Bank of Canada publishes daily average rates by 16:30 ET on business days, expressed as Canadian dollars per unit of foreign currency.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#why">Why do exchange rates matter for foreign investments?</a></li>
        <li><a href="#dates">Which date's exchange rate applies to each amount?</a></li>
        <li><a href="#spot">What is the relevant spot rate?</a></li>
        <li><a href="#missing">What if no rate is quoted on the day?</a></li>
        <li><a href="#cross">What if neither currency is Canadian?</a></li>
        <li><a href="#sources">Which other rate sources does the CRA accept?</a></li>
        <li><a href="#average">When can an average rate be used?</a></li>
        <li><a href="#boc">How does the Bank of Canada calculate its rates?</a></li>
        <li><a href="#income">How are foreign dividends and interest converted?</a></li>
        <li><a href="#example">Labelled example: a US stock bought and sold</a></li>
        <li><a href="#records">What records should be kept?</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="why">Why do exchange rates matter for foreign investments?</h2>
<p>Exchange rates matter because Canadian tax is calculated in Canadian dollars. The gain or loss for Canadian tax purposes has to be expressed in Canadian dollars, and the exchange rate on each relevant date determines how many Canadian dollars each US-dollar amount represents.</p>
<p>If the Canadian dollar weakens against the US dollar between purchase and sale, the same US-dollar proceeds convert into more Canadian dollars. If it strengthens, they convert into fewer. The CRA's approach captures this by using the rate on the date of each amount.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 22, 2026 walkthrough of the CRA's date-by-date conversion rule for capital property bought in a foreign currency, paired with the CRA folio's definition of the relevant spot rate and the Bank of Canada's explanation of how its daily rates are built, with a labelled calculation.</div>

<h2 id="dates">Which date's exchange rate applies to each amount?</h2>
<p>Each amount uses the rate on its own date. The CRA's page on calculating capital gains says that when calculating the capital gain or loss on the sale of capital property made in a foreign currency, you must convert:</p>
<ul>
    <li>the proceeds of disposition to Canadian dollars using the exchange rate in effect at the time of the sale;</li>
    <li>the adjusted cost base (ACB) of the property to Canadian dollars using the exchange rate in effect at the time the property was acquired; and</li>
    <li>the outlays and expenses to Canadian dollars using the exchange rate in effect at the time they were incurred.</li>
</ul>
<p>The capital gain or loss is then the proceeds minus the total of the ACB and any outlays and expenses incurred to sell the property, all in Canadian dollars. Using one rate for everything, such as the rate on the sale date for the cost as well, would not follow this rule.</p>

<h2 id="spot">What is the relevant spot rate?</h2>
<p>The relevant spot rate is the rate the tax rules point to for a particular day. The CRA's Income Tax Folio S5-F4-C1 says that, in general, amounts relevant to determining Canadian tax results are converted using the relevant spot rate for the day on which the amount arises. For a particular day after February 28, 2017, where one of the currencies is Canadian currency, the relevant spot rate is the rate quoted by the Bank of Canada on that day.</p>
<p>For days before March 1, 2017, the folio says the Bank of Canada noon rate should be used. The Bank of Canada notes that it no longer publishes daily noon rates, and now publishes daily average rates.</p>

<h2 id="missing">What if no rate is quoted on the day?</h2>
<p>Use the closest preceding day with a quoted rate. The folio says that if the Bank of Canada ordinarily quotes a rate but no rate is quoted for that particular day, then the closest preceding day for which such a rate is quoted should be used. This can apply to weekends and holidays, when the Bank does not publish a daily rate.</p>

<h2 id="cross">What if neither currency is Canadian?</h2>
<p>The rate is derived from the Bank of Canada's Canadian-dollar rates. The folio says that in cases where neither of the currencies involved in the conversion is Canadian currency, the relevant spot rate is derived by reference to the Bank of Canada rates to exchange Canadian currency for each of those currencies. For example, converting between two foreign currencies would use each currency's rate against the Canadian dollar.</p>

<h2 id="sources">Which other rate sources does the CRA accept?</h2>
<p>The CRA may accept another source if it meets every condition. The folio says the CRA will generally accept, as the relevant spot rate for a particular day, a rate quoted by a source other than the Bank of Canada if it is:</p>
<ul>
    <li>widely available;</li>
    <li>verifiable;</li>
    <li>published by an independent provider on an ongoing basis;</li>
    <li>recognized by the market;</li>
    <li>used in accordance with well-accepted business principles;</li>
    <li>used for the preparation of the taxpayer's financial statements; and</li>
    <li>used consistently from year to year by the taxpayer.</li>
</ul>
<p>The folio says each condition must be met, and names Bloomberg L.P., Thomson Reuters Corporation and OANDA Corporation as examples. Consistency matters: switching sources from year to year could conflict with the last condition.</p>

<h2 id="average">When can an average rate be used?</h2>
<p>An average rate is allowed only in some cases. The folio says that, for practical reasons, the CRA may accept an average of exchange rates over a period of time to convert certain income items, but if exchange rates fluctuate significantly, the average for a period will not generally be accepted. The CRA's capital gains page also says to report net gains or losses in Canadian dollars, using the exchange rate in effect on the day of the transaction or, if there were transactions at various times throughout the year, the exchange rate or annual average exchange rate.</p>
<p>For the cost and proceeds of a specific purchase and sale, the date-by-date rule is the starting point. An average is more relevant to income items received throughout a year.</p>

<h2 id="boc">How does the Bank of Canada calculate its rates?</h2>
<p>The Bank of Canada publishes daily average rates. Its background page says that by 16:30 ET on days when its Ottawa head office is open, it publishes daily average exchange rates for Canada's top trading partners and top global trading currencies, expressed as the number of Canadian dollars required to buy one unit of the foreign currency.</p>
<p>The Bank explains its method: indicative mid-market quotes for each currency pair are collected every minute between 8:00 and 16:00 ET, giving 480 observations over eight hours. The observations are sorted, the highest 2.5 per cent (12 observations) and the lowest 2.5 per cent are deleted, and the average of the remaining quotes is calculated. On Christmas Eve and New Year's Eve, or the business day before if either falls on a weekend, quotes are collected between 8:00 and 12:00 ET, giving 240 data points.</p>
<p>The Bank says its rates are indicative only and do not necessarily reflect the rates at which actual transactions were conducted. It also publishes monthly and annual averages, and provides a lookup tool for historical daily rates.</p>

<h2 id="income">How are foreign dividends and interest converted?</h2>
<p>Foreign income is also reported in Canadian dollars. The conversion of foreign dividends and foreign tax paid is covered in <a href="/blog/foreign-tax-credit-canada/">the foreign tax credit</a>, and withholding on US dividends by account type is covered in <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a>. This guide focuses on the capital gain or loss when foreign capital property is sold.</p>
<p>Separately, gains or losses on capital transactions of foreign currency itself, meaning money, follow the CRA's $200 rule, explained in <a href="/blog/foreign-currency-gains-losses-canada/">foreign currency gains and losses</a>.</p>

<h2 id="example">Labelled example: a US stock bought and sold</h2>
<p><em>Labelled example with illustration amounts and illustration exchange rates, not real transactions.</em> Suppose an investor buys US shares for US$10,000 and later sells them for US$11,000, with no expenses. Suppose the illustration exchange rate is 1.30 Canadian dollars per US dollar on the purchase date and 1.36 on the sale date.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example. Amounts and exchange rates are illustrations.</caption>
        <thead>
            <tr><th>Amount</th><th>US dollars</th><th>Illustration rate</th><th>Canadian dollars</th></tr>
        </thead>
        <tbody>
            <tr><td>Adjusted cost base, at the acquisition date rate</td><td>US$10,000</td><td>1.30</td><td>$13,000</td></tr>
            <tr><td>Proceeds, at the sale date rate</td><td>US$11,000</td><td>1.36</td><td>$14,960</td></tr>
            <tr class="highlight-row"><td>Capital gain in Canadian dollars</td><td></td><td></td><td>$1,960</td></tr>
        </tbody>
    </table>
</div>
<p>The arithmetic: US$10,000 times 1.30 is $13,000, and US$11,000 times 1.36 is $14,960. The Canadian-dollar gain is $14,960 minus $13,000, which is $1,960. In US dollars, the gain is US$1,000. The Canadian-dollar gain is larger because the exchange rate rose between purchase and sale. If each amount had been converted at the sale-date rate, the cost would have been $13,600 and the gain $1,360, which would not follow the CRA's rule of using the acquisition-date rate for the cost.</p>

<h2 id="records">What records should be kept?</h2>
<p>Keep the trade confirmations for each purchase and sale, records of expenses, and the exchange rate used for each date and its source, so each amount can be converted at the rate on its own date.</p>
<ol>
    <li>The trade confirmation for each purchase, showing the date and the foreign-currency cost.</li>
    <li>The trade confirmation for each sale, showing the date and the foreign-currency proceeds.</li>
    <li>Records of commissions and other expenses, with their dates.</li>
    <li>The exchange rate used for each date, and its source.</li>
    <li>Records of reinvested distributions, which can affect the adjusted cost base.</li>
    <li>A note of the method used, kept consistent from year to year.</li>
</ol>
<p>Keeping these records together makes it easier to show which rate was used for each date if the calculation is reviewed later.</p>
<p>Brokerages may show amounts in the currency of the account. Keeping the original foreign-currency amounts and the dates allows the Canadian-dollar amounts to be calculated using the correct rates.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Can the cost of a US stock be converted at the exchange rate on the sale date?</h3>
<p>No. The CRA says the adjusted cost base is converted using the exchange rate in effect at the time the property was acquired.</p>
<h3>Which rate does the CRA point to?</h3>
<p>For a day after February 28, 2017, the folio says the relevant spot rate is the rate quoted by the Bank of Canada on that day, unless an acceptable alternative source is used.</p>
<h3>What if the transaction happened on a weekend?</h3>
<p>If no rate is quoted for that day, the folio says the closest preceding day for which a rate is quoted should be used.</p>
<h3>How are Bank of Canada rates expressed?</h3>
<p>As the number of Canadian dollars required to buy one unit of the foreign currency.</p>
<h3>Does the exchange rate on the day of purchase affect the gain?</h3>
<p>Yes. The cost is converted at the acquisition-date rate, so a different rate on that date changes the Canadian-dollar cost and the gain.</p>
<h3>Is currency conversion for buying US stocks covered elsewhere?</h3>
<p>Yes. Ways to convert currency, including Norbert's Gambit, are covered in <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit step by step</a>.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${CALC}">Canada Revenue Agency: Calculating and reporting your capital gains and losses</a>, reviewed December 22, 2026</li>
    <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains</a>, reviewed December 22, 2026</li>
    <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S5-F4-C1, Income Tax Reporting Currency</a>, reviewed December 22, 2026</li>
    <li><a href="${BOCBG}">Bank of Canada: Background information on foreign exchange rates</a>, reviewed December 22, 2026</li>
    <li><a href="${BOC}">Bank of Canada: Exchange rates</a>, reviewed December 22, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses</a></li>
    <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a></li>
    <li><a href="/blog/foreign-tax-credit-canada/">Foreign tax credit</a></li>
    <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
</ul>

<div class="cta-section">
    <p><strong>Keep the tax side of foreign investing organized.</strong></p>
    <p>The Canadian Investing Guide explains accounts, costs and taxes for Canadians building a portfolio.</p>
    <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses</a> &middot; <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a> &middot; <a href="/blog/american-depositary-receipts-canada/">American depositary receipts</a></p>

${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const exchangeRatesForForeignInvestmentsTaxCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'us-global',
  slug: 'exchange-rates-for-foreign-investments-tax-canada',
  title: 'Exchange Rates for Foreign Investments: Canadian Tax Conversion',
  excerpt:
    'Which exchange rates the CRA requires for proceeds, adjusted cost base and expenses on foreign-currency investments, and where Bank of Canada rates fit.',
  content,
});
