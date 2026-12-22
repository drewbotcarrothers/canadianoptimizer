import { batchFooter, batchPost } from './types';

const D = '2026-12-22';
const CIRO = 'https://www.ciro.ca/newsroom/publications/securities-trading-marketplaces-us-and-canadian-currencies-0';
const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-5-international-residency/series-5-international-residency-folio-4-foreign-currency/income-tax-folio-s5-f4-c1-income-tax-reporting-currency.html';
const T4037 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html';

const disclaimer = `General education, not financial advice, and not tax or investment advice. Tax rules, exchange-rate guidance and investing descriptions are from the Canada Revenue Agency, Bank of Canada, US Securities and Exchange Commission (Investor.gov) and CIRO pages cited in Sources, read December 22, 2026. Labelled examples use illustration amounts and illustration exchange rates. Rules and product terms can change, so check the current pages before relying on them.`;

const content = `<div class="container">
<div class="hook">
    Some securities listed in Canada can be bought and sold in US dollars without leaving a Canadian marketplace. <span class="highlight">CIRO says some Canadian marketplaces provide for the trading of certain listed securities in both Canadian and US currencies, and the US-dollar trading symbol is typically the Canadian-currency symbol followed by the suffix ".U".</span> This guide explains what that means, how the two currency versions are treated under the trading rules, and the Canadian tax points that follow. It is part of the <a href="/category/investing/us-global/">US and global investing hub</a>.</div>

<p>The Canadian Investment Regulatory Organization (CIRO) publishes guidance on the obligations of a Participant or Access Person under the Universal Market Integrity Rules (UMIR) when a security trades in both Canadian and US currency on Canadian marketplaces. The guidance is written for dealers, but it explains how the two versions of a security relate to each other, which is useful background for an investor deciding whether to trade the US-dollar version.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>CIRO says some Canadian marketplaces have provided for trading of certain listed securities in both Canadian and US currencies.</li>
        <li>The US-dollar trading symbol is typically the Canadian-currency symbol followed by the suffix ".U".</li>
        <li>CIRO says generally the same trading options and features are available for securities trading in US currency as for those trading in Canadian currency.</li>
        <li>For last sale price, best ask price and best bid price, and for acceptable arbitrage activity, trades in each currency are generally treated as if made in a distinct security.</li>
        <li>Trading activity in both currencies may be aggregated to decide whether a security is a "highly-liquid security".</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What are USD-traded securities on Canadian exchanges?</a></li>
        <li><a href="#symbol">What does the ".U" suffix mean?</a></li>
        <li><a href="#features">Are the trading options the same in both currencies?</a></li>
        <li><a href="#distinct">Are the two currency versions treated as separate securities?</a></li>
        <li><a href="#prices">How are last sale, best bid and best ask prices determined?</a></li>
        <li><a href="#arbitrage">How does arbitrage between the two currency versions work?</a></li>
        <li><a href="#liquid">What is a highly-liquid security, and why does aggregation matter?</a></li>
        <li><a href="#why">Why might a Canadian investor use the US-dollar version?</a></li>
        <li><a href="#tax">How are gains on USD-traded securities calculated for tax?</a></li>
        <li><a href="#example">Labelled example: buying and selling a ".U" security</a></li>
        <li><a href="#checklist">Checklist before trading a USD-denominated security in Canada</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="what">What are USD-traded securities on Canadian exchanges?</h2>
<p>They are listed securities that can trade in US dollars on a Canadian marketplace. CIRO's guidance says some Canadian marketplaces have provided for the trading of certain listed securities in both Canadian and US currencies. The security is the same underlying security, but orders and trades can be reported in Canadian dollars under one symbol and in US dollars under another.</p>
<p>This is different from buying a security on a US exchange, and different from an American depositary receipt, which is a US-dollar security representing shares of a non-US company. ADRs are covered in <a href="/blog/american-depositary-receipts-canada/">American depositary receipts for Canadians</a>.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 22, 2026 plain-language guide to CIRO's UMIR guidance on securities trading in both Canadian and US currencies on Canadian marketplaces, including the ".U" suffix, the distinct-security treatment for prices and arbitrage, the highly-liquid aggregation rule, and a labelled Canadian-dollar tax example using the CRA's date-by-date conversion rule.</div>

<h2 id="symbol">What does the ".U" suffix mean?</h2>
<p>It marks the US-dollar version. CIRO says the trading symbol used for a security trading in US currency is typically the symbol used for Canadian currency followed by the symbol extension or suffix ".U". CIRO's own example describes an issuer ABC that trades with orders and trades reported in Canadian currency under the symbol "ABC" and in US currency under the symbol "ABC.U".</p>
<p>Because the suffix is "typically" used, an investor should confirm the symbol and currency with the broker before placing an order, and check that the order is entered for the currency version intended.</p>

<h2 id="features">Are the trading options the same in both currencies?</h2>
<p>Generally, yes. CIRO says generally the same trading options and features are available for securities trading in US currency as are available to securities trading in Canadian currency. The guidance does not list those options and features, so the details available on a particular platform should be confirmed with the broker.</p>

<h2 id="distinct">Are the two currency versions treated as separate securities?</h2>
<p>For several purposes, yes. CIRO says that generally, trades in a security denominated in Canadian currency will be treated as if the trades were made in a distinct security from trades denominated in US currency, for the purpose of determining acceptable arbitrage activity, the last sale price, best ask price and best bid price. However, trading activities in both currencies may be aggregated to determine whether the security qualifies as a "highly-liquid security".</p>
<p>For an investor, the practical point is that the US-dollar book and the Canadian-dollar book each have their own prices and quotes.</p>

<h2 id="prices">How are last sale, best bid and best ask prices determined?</h2>
<p>Each currency version is looked at on its own. CIRO says UMIR contains a number of rules that reference the "last sale price" and/or the "best ask price" or "best bid price", and that in each case this price is determined by reference to order or trade information contained in a consolidated market display. If a security is traded in both currencies on a marketplace, the Participant or Access Person must treat the security in each currency as a distinct security for these purposes.</p>
<p>In CIRO's example, the last sale price, best ask price or best bid price of "ABC" is determined by reference only to the sales, asks and bids of "ABC" in Canadian currency, and those of "ABC.U" are determined by reference only to the sales, asks and bids of "ABC.U" in US currency.</p>

<h2 id="arbitrage">How does arbitrage between the two currency versions work?</h2>
<p>It relies on price differences after currency conversion. CIRO says legitimate arbitrage activity occurs where one seeks to profit from differences in price where the same security is traded on two or more markets and, at a particular moment, the price on the two markets is different after currency conversion is taken into account.</p>
<p>CIRO says that if a security trades on a Canadian marketplace in both Canadian and US currencies, it will consider a Participant or Access Person to be engaging in legitimate arbitrage activity where it treats the Canadian-dollar book and the US-dollar book of the marketplace as "different markets" for the purposes of arbitrage activity. This is guidance for dealers; for individual investors, the related idea of using a security that trades in both currencies to convert money is covered in <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a>.</p>

<h2 id="liquid">What is a highly-liquid security, and why does aggregation matter?</h2>
<p>A highly-liquid security is exempt from certain trading restrictions. CIRO explains that Rule 7.7 of UMIR governs trading activity in a security during certain transactions, including a distribution of securities, a securities exchange take-over bid, an issuer bid, an amalgamation, an arrangement, a capital reorganization or similar transaction. Under Rule 7.7, a "highly-liquid security" is exempt from certain restrictions and prohibitions governing trading activity during securities transactions.</p>
<p>CIRO defines a highly-liquid security as a listed or quoted security that has traded, in total, on one or more marketplaces as reported on a consolidated market display during a 60-day period ending not earlier than 10 days prior to the commencement of the restricted period, an average of at least 100 times per trading day and with an average trading value of at least $1,000,000 per trading day, or that is subject to Regulation M under the US Securities Act of 1934 and considered an "actively-traded security" under that regulation.</p>
<p>If a security is traded on marketplaces in both Canadian and US currencies, CIRO says the trading activity in both currencies may be aggregated to determine whether it meets the definition. If the security is on the list of highly-liquid securities maintained by CIRO, that status applies to the security regardless of the currency in which the trade is made. These rules govern dealers and persons with an interest in the outcome of such transactions, but they show that the two currency versions are combined for some purposes even though they are separate for pricing.</p>

<h2 id="why">Why might a Canadian investor use the US-dollar version?</h2>
<p>The main reason is to trade in US dollars while staying on a Canadian marketplace. An investor who already holds US dollars, for example from US dividends or from selling another US-dollar security, may prefer to buy a security priced in US dollars rather than convert the money to Canadian dollars first. An investor who wants US dollars later may prefer to receive sale proceeds in US dollars.</p>
<p>Whether a particular security has a US-dollar version, and what the broker charges to trade it, depends on the security and the broker, so check both before trading. Currency conversion costs and alternatives are discussed in <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a>. This is general education, not financial advice.</p>

<h2 id="tax">How are gains on USD-traded securities calculated for tax?</h2>
<p>In Canadian dollars. The CRA says that when calculating the capital gain or loss on the sale of capital property that was made in a foreign currency, you must convert the proceeds of disposition to Canadian dollars using the exchange rate in effect at the time of the sale, the adjusted cost base (ACB) to Canadian dollars using the exchange rate in effect at the time the property was acquired, and the outlays and expenses to Canadian dollars using the exchange rate in effect at the time they were incurred.</p>
<p>So a security bought and sold in US dollars on a Canadian marketplace is still reported in Canadian dollars, using the rate on each date. The date-by-date method is explained in <a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">exchange rates for foreign investments</a>. For a particular day after February 28, 2017, the CRA's Income Tax Folio S5-F4-C1 says the relevant spot rate to convert an amount from one currency to another, where one of the currencies is Canadian currency, is the rate quoted by the Bank of Canada on that day, with some exceptions.</p>
<p>Holding US dollars themselves can also produce gains or losses when the currency is disposed of, subject to the CRA's $200 rule for foreign currency, explained in <a href="/blog/foreign-currency-gains-losses-canada/">foreign currency gains and losses</a>.</p>

<h2 id="example">Labelled example: buying and selling a ".U" security</h2>
<p><em>Labelled example with illustration amounts and illustration exchange rates. It ignores commissions and other costs.</em> Suppose a Canadian buys 100 units of a ".U" security for US$20 each, or US$2,000, when the illustration exchange rate is 1.35 Canadian dollars per US dollar. Later the units are sold for US$22 each, or US$2,200, when the illustration exchange rate is 1.40.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example. Amounts and exchange rates are illustrations.</caption>
        <thead>
            <tr><th>Transaction</th><th>US dollars</th><th>Illustration rate</th><th>Canadian dollars</th></tr>
        </thead>
        <tbody>
            <tr><td>Purchase (ACB)</td><td>US$2,000</td><td>1.35</td><td>$2,700</td></tr>
            <tr><td>Sale (proceeds)</td><td>US$2,200</td><td>1.40</td><td>$3,080</td></tr>
            <tr class="highlight-row"><td>Gain in Canadian dollars</td><td></td><td></td><td>$380</td></tr>
        </tbody>
    </table>
</div>
<p>The arithmetic: US$2,000 times 1.35 is $2,700, and US$2,200 times 1.40 is $3,080. The gain in Canadian dollars is $3,080 minus $2,700, or $380. In US dollars the gain was US$200, but the CRA's method converts each amount at the rate on its own date, so the change in the exchange rate is part of the Canadian-dollar result.</p>

<h2 id="checklist">Checklist before trading a USD-denominated security in Canada</h2>
<ol>
    <li>Confirm that the security has a US-dollar version on a Canadian marketplace.</li>
    <li>Check the symbol and the ".U" suffix so the order goes to the intended currency version.</li>
    <li>Check that you have US dollars in the account, or how the broker handles the currency.</li>
    <li>Compare the quote on the US-dollar book with the Canadian-dollar book, keeping the currencies in mind.</li>
    <li>Ask the broker about fees for trading the US-dollar version.</li>
    <li>Keep records of the trade dates, amounts and exchange rates.</li>
    <li>Convert proceeds, cost and expenses to Canadian dollars at the rates on their own dates for tax reporting.</li>
</ol>

<h2 id="faq">Frequently asked questions</h2>
<h3>What does ".U" mean on a Canadian stock symbol?</h3>
<p>CIRO says the trading symbol for a security trading in US currency is typically the Canadian-currency symbol followed by the suffix ".U".</p>
<h3>Do all Canadian-listed securities trade in US dollars?</h3>
<p>No. CIRO says some Canadian marketplaces have provided for the trading of certain listed securities in both Canadian and US currencies.</p>
<h3>Are the Canadian-dollar and US-dollar versions priced separately?</h3>
<p>Yes, for pricing purposes. CIRO says each currency version is treated as a distinct security for the last sale price, best ask price and best bid price.</p>
<h3>Can trading in both currencies be combined for any purpose?</h3>
<p>Yes. CIRO says trading activities in both currencies may be aggregated to determine whether the security qualifies as a highly-liquid security.</p>
<h3>Is a gain on a USD-traded security reported in US dollars?</h3>
<p>No. The CRA says proceeds, adjusted cost base and expenses on capital property sold in a foreign currency must be converted to Canadian dollars using the exchange rates in effect at the relevant times.</p>
<h3>Is buying a ".U" security the same as buying an ADR?</h3>
<p>No. An ADR is a US-dollar security representing shares of a non-US company held by a depositary bank, while a ".U" symbol is the US-dollar version of a security listed on a Canadian marketplace.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${CIRO}">Canadian Investment Regulatory Organization: Securities Trading on Marketplaces in U.S. and Canadian Currencies (Guidance Note, November 5, 2025)</a>, reviewed December 22, 2026</li>
    <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains</a>, reviewed December 22, 2026</li>
    <li><a href="${FOLIO}">Canada Revenue Agency: Income Tax Folio S5-F4-C1, Income Tax Reporting Currency</a>, reviewed December 22, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a></li>
    <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
    <li><a href="/blog/american-depositary-receipts-canada/">American depositary receipts for Canadians</a></li>
    <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a></li>
</ul>

<div class="cta-section">
    <p><strong>Keep currency and tax in view when investing in US dollars.</strong></p>
    <p>The Canadian Investing Guide explains accounts, costs and taxes for Canadians building a portfolio.</p>
    <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a> &middot; <a href="/blog/international-investing-risks-canadians/">International investing risks</a> &middot; <a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses</a></p>

${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const usdTradedSecuritiesCanadianExchangesPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'us-global',
  slug: 'usd-traded-securities-canadian-exchanges',
  title: 'USD-Traded Securities on Canadian Exchanges: What the ".U" Symbol Means',
  excerpt:
    'How some securities listed in Canada trade in US dollars with a .U suffix, how CIRO treats the two currency versions, and how gains are converted for tax.',
  content,
});
