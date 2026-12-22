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
    Holding US dollars, or any foreign currency, can create a taxable gain or a loss even if you never buy a stock. <span class="highlight">The CRA treats foreign exchange gains or losses from capital transactions of foreign currencies as capital gains or losses, but you only report the amount of your net gain or loss for the year that is more than $200.</span> This guide explains the $200 rule, how to convert to Canadian dollars, and how this differs from currency movements on foreign investments. It is part of the <a href="/category/investing/us-global/">US and global investing hub</a>.</div>

<p>Foreign exchange gains or losses from capital transactions of foreign currencies, meaning money, are considered capital gains or losses, according to the CRA's guide T4037. You must only report the amount of your net gain or loss for the year that is more than $200, and if the net amount is $200 or less, there is no capital gain or loss and you do not have to report it.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>The $200 rule applies to capital transactions of foreign currencies, that is money, not to the currency effect built into selling a foreign stock.</li>
        <li>Only the part of the net gain or net loss for the year that is more than $200 is reported.</li>
        <li>If the net amount is $200 or less, there is no capital gain or loss to report.</li>
        <li>The CRA says the foreign currency amount should generally be converted using the Bank of Canada exchange rate in effect on the day of the transaction.</li>
        <li>The CRA will generally accept a rate from another source, such as Bloomberg, Thomson Reuters or OANDA, if it meets listed conditions.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What is a foreign currency gain or loss?</a></li>
        <li><a href="#rule">How does the $200 rule work?</a></li>
        <li><a href="#net">What does "net" gain or loss for the year mean?</a></li>
        <li><a href="#convert">Which exchange rate should be used?</a></li>
        <li><a href="#other-source">Can a rate from another source be used?</a></li>
        <li><a href="#average">Can an average exchange rate be used?</a></li>
        <li><a href="#stocks">Is this the same as currency movement on foreign stocks?</a></li>
        <li><a href="#boc">What does the Bank of Canada publish?</a></li>
        <li><a href="#example">Labelled example: applying the $200 rule</a></li>
        <li><a href="#records">What records help?</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="what">What is a foreign currency gain or loss?</h2>
<p>A foreign currency gain or loss arises when the Canadian-dollar value of foreign currency changes between the time you acquire it and the time you dispose of it. The CRA's guide groups foreign currencies with other properties such as bad debts and options, and says foreign exchange gains or losses from capital transactions of foreign currencies, that is money, are considered to be capital gains or losses.</p>
<p>For a Canadian investor, this can come up when holding US dollars in a brokerage account, converting money between currencies, or holding foreign currency cash. Whether a particular transaction is on capital account depends on the facts, and this guide deals with the capital treatment the CRA describes.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 22, 2026 explanation of the CRA's $200 rule for foreign currency gains and losses, kept separate from the different conversion rules that apply when a foreign stock or other capital property is bought and sold, with labelled examples of the $200 threshold.</div>

<h2 id="rule">How does the $200 rule work?</h2>
<p>The rule removes small net amounts from reporting. The CRA says you must only report the amount of your net gain or loss for the year that is more than $200. If the net amount is $200 or less, there is no capital gain or loss and you do not have to report it on your income tax and benefit return.</p>
<p>So the $200 is subtracted from the net amount, rather than being an amount that is always taxable. If the net gain for the year is more than $200, only the excess is reported. If the net loss is more than $200, only the excess loss is reported. If the net amount is $200 or less, nothing is reported.</p>

<h2 id="net">What does "net" gain or loss for the year mean?</h2>
<p>The rule looks at the net amount for the year, not at each transaction separately. The CRA refers to "your net gain or loss for the year", so gains and losses from foreign currency capital transactions during the year are combined before the $200 is applied.</p>
<p>That means a gain on one currency transaction can be offset by a loss on another in the same year. Keeping a record of each transaction, with dates and amounts, makes it possible to work out the net figure at year end.</p>

<h2 id="convert">Which exchange rate should be used?</h2>
<p>The CRA points to the Bank of Canada rate. Guide T4037 says that, in general, the foreign currency amount should be converted using the Bank of Canada exchange rate in effect on the day of the transaction.</p>
<p>The CRA's Income Tax Folio S5-F4-C1 explains the "relevant spot rate". For a particular day after February 28, 2017, the relevant spot rate used to convert an amount from one currency to another, where one of the currencies is Canadian currency, is the rate quoted by the Bank of Canada on that day. If the Bank of Canada ordinarily quotes such a rate but no rate is quoted for that day, the closest preceding day for which a rate is quoted should be used. If the day is before March 1, 2017, the Bank of Canada noon rate should be used.</p>

<h2 id="other-source">Can a rate from another source be used?</h2>
<p>Yes, if the source meets the CRA's conditions. The CRA says it will generally accept a rate for that day from another source if the rate is:</p>
<ul>
    <li>widely available;</li>
    <li>verifiable;</li>
    <li>published by an independent provider on an ongoing basis;</li>
    <li>recognized by the market;</li>
    <li>used in accordance with well-accepted business principles;</li>
    <li>used to prepare financial statements, if any; and</li>
    <li>used regularly from year to year.</li>
</ul>
<p>The folio says each of the conditions must be met, and gives Bloomberg L.P., Thomson Reuters Corporation and OANDA Corporation as examples of other sources the CRA would generally accept. Using the same acceptable source consistently from year to year is part of the test.</p>

<h2 id="average">Can an average exchange rate be used?</h2>
<p>Sometimes. Guide T4037 says that in certain circumstances described in Income Tax Folio S5-F4-C1, an average rate may be used to convert foreign currency amounts. The folio says that, for practical reasons, the CRA may accept the use of an average of exchange rates over a period of time to convert certain income items, but if exchange rates fluctuate significantly, the use of the average exchange rate for a period will not generally be accepted.</p>
<p>For currency transactions on capital account, the starting point remains the rate on the day of the transaction. An average is an exception that depends on the circumstances.</p>

<h2 id="stocks">Is this the same as currency movement on foreign stocks?</h2>
<p>No. The $200 rule is about capital transactions of foreign currencies, meaning money. When you sell capital property bought in a foreign currency, such as a US stock, the CRA's rules convert each part of the calculation at its own date. The CRA says you must convert the proceeds of disposition to Canadian dollars using the exchange rate in effect at the time of the sale, the adjusted cost base using the exchange rate in effect at the time the property was acquired, and the outlays and expenses using the exchange rate in effect at the time they were incurred.</p>
<p>So a currency movement can change the Canadian-dollar gain on a foreign stock, but that is part of the gain on the stock, not a separate foreign currency gain under the $200 rule. That conversion is explained in <a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">exchange rates for foreign investments on a Canadian tax return</a>.</p>

<h2 id="boc">What does the Bank of Canada publish?</h2>
<p>The Bank of Canada publishes exchange rates for a list of currencies. Its background page says that by 16:30 ET on days when its Ottawa head office is open, it publishes a set of daily average exchange rates for Canada's top trading partners and top global trading currencies. All rates are published as the number of Canadian dollars required to buy one unit of the foreign currency.</p>
<p>The Bank says it does not publish daily noon rates, closing rates, or high and low rates, but does publish daily, monthly and annual averages. It also says its rates are indicative only, derived from aggregated price quotes, and do not necessarily reflect the rates at which actual transactions were conducted. The list includes the US dollar, euro, UK pound sterling, Japanese yen and others.</p>
<p>For a transaction on a weekend or holiday, the folio's rule points to the closest preceding day for which a rate is quoted, when the Bank ordinarily quotes a rate for that currency.</p>

<h2 id="example">Labelled example: applying the $200 rule</h2>
<p><em>Labelled example with illustration amounts, not a real return.</em> Suppose a taxpayer has foreign currency capital transactions during the year and works out the net result in Canadian dollars in three different cases.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example of the $200 rule. Net amounts are illustrations.</caption>
        <thead>
            <tr><th>Case</th><th>Net result for the year</th><th>Reported amount</th></tr>
        </thead>
        <tbody>
            <tr><td>Small net gain</td><td>$150 net gain</td><td>Nothing: the net amount is $200 or less</td></tr>
            <tr class="highlight-row"><td>Larger net gain</td><td>$500 net gain</td><td>$300, the amount more than $200</td></tr>
            <tr><td>Larger net loss</td><td>$450 net loss</td><td>$250, the amount more than $200</td></tr>
        </tbody>
    </table>
</div>
<p>The arithmetic: $500 minus $200 is $300, and $450 minus $200 is $250. In the first case, $150 is not more than $200, so there is no capital gain to report. A reported gain is a capital gain, and only the taxable portion is included in income under the capital gains rules.</p>

<h2 id="records">What records help?</h2>
<p>Records that show each transaction date, the foreign-currency amount, the Canadian-dollar cost and the exchange rate used help work out the net gain or loss for the year before the $200 rule is applied.</p>
<ol>
    <li>The date of each foreign currency transaction.</li>
    <li>The amount of foreign currency acquired or disposed of.</li>
    <li>The Canadian-dollar cost of acquiring the currency.</li>
    <li>The exchange rate used, and its source, for each date.</li>
    <li>Brokerage statements showing US-dollar or other foreign currency cash balances and conversions.</li>
    <li>A year-end summary that nets gains and losses before applying the $200 rule.</li>
</ol>
<p>Brokerage records often show conversions between Canadian and US dollars, which can help identify currency transactions. If currency was converted to buy a foreign investment, keep the records that show the cost of the investment as well, because that cost is used when the investment is sold.</p>

<h2 id="accounts">Does the account type matter?</h2>
<p>The $200 rule described by the CRA concerns capital gains and losses reported on the return. This guide focuses on the rule as the CRA states it for capital gains and losses. It does not cover how foreign currency held inside registered accounts is treated, so check the CRA's guidance for the account involved before assuming the same rule applies. For how US withholding tax differs by account, see <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a>.</p>
<p>If foreign property is held, reporting requirements such as Form T1135 may also apply above a cost threshold. See <a href="/blog/foreign-property-t1135-canada/">foreign property and Form T1135</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Is a foreign currency gain of $200 reported?</h3>
<p>No. The CRA says that if the net amount is $200 or less, there is no capital gain or loss and it does not have to be reported.</p>
<h3>How much of a $500 net gain is reported?</h3>
<p>Only the amount more than $200, which is $300, based on the CRA's wording that you report the amount of the net gain that is more than $200.</p>
<h3>Does the $200 rule apply to each transaction?</h3>
<p>The CRA refers to the net gain or loss for the year, so transactions are combined for the year.</p>
<h3>Which exchange rate does the CRA point to?</h3>
<p>In general, the Bank of Canada exchange rate in effect on the day of the transaction, although another source may be accepted if it meets the CRA's conditions.</p>
<h3>Does the $200 rule apply to gains on US stocks?</h3>
<p>The $200 rule is for capital transactions of foreign currencies, meaning money. A gain on a foreign stock is calculated by converting proceeds, cost and expenses at the exchange rates on their own dates.</p>
<h3>What if the Bank of Canada has no rate for the day?</h3>
<p>The folio says that if the Bank ordinarily quotes a rate but none is quoted for that day, the closest preceding day for which a rate is quoted should be used.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains</a>, reviewed December 22, 2026</li>
    <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S5-F4-C1, Income Tax Reporting Currency</a>, reviewed December 22, 2026</li>
    <li><a href="${CALC}">Canada Revenue Agency: Calculating and reporting your capital gains and losses</a>, reviewed December 22, 2026</li>
    <li><a href="${BOCBG}">Bank of Canada: Background information on foreign exchange rates</a>, reviewed December 22, 2026</li>
    <li><a href="${BOC}">Bank of Canada: Exchange rates</a>, reviewed December 22, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
    <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a></li>
    <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a></li>
    <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
</ul>

<div class="cta-section">
    <p><strong>Currency is one of the costs of investing outside Canada.</strong></p>
    <p>The Canadian Investing Guide explains how accounts, costs and taxes fit together for Canadian investors.</p>
    <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a> &middot; <a href="/blog/american-depositary-receipts-canada/">American depositary receipts</a> &middot; <a href="/blog/usd-traded-securities-canadian-exchanges/">USD-traded securities on Canadian exchanges</a></p>

${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const foreignCurrencyGainsLossesCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'us-global',
  slug: 'foreign-currency-gains-losses-canada',
  title: 'Foreign Currency Gains and Losses in Canada: The CRA\'s $200 Rule Explained',
  excerpt:
    'How the CRA treats foreign exchange gains and losses on capital transactions of foreign currency, the $200 reporting rule, and how it differs from gains on foreign investments.',
  content,
});
