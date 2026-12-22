import { batchFooter, batchPost } from './types';

const D = '2026-12-22';
const ADR = 'https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/investor-bulletin-american-depositary-receipts';
const INTL = 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing';
const T4037 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html';

const disclaimer = `General education, not financial advice, and not tax or investment advice. ADR descriptions are from the US Securities and Exchange Commission (Investor.gov) pages cited in Sources, and the Canadian-dollar capital-gain conversion rule is from the Canada Revenue Agency page cited in Sources, read December 22, 2026. Labelled examples use illustration amounts. Rules and product terms can change, so check the current pages before relying on them.`;

const content = `<div class="container">
<div class="hook">
    Many non-US companies reach investors through a US-dollar security rather than their home-market shares. <span class="highlight">An American depositary receipt (ADR) is a security that represents shares of a non-US company held by a US depositary bank, trades in US dollars, and can carry custody fees that are often deducted from dividends.</span> This guide explains how ADRs work, the levels and fees, and what Canadian investors should check, based on the US Securities and Exchange Commission's investor bulletin. It is part of the <a href="/category/investing/us-global/">US and global investing hub</a>.</div>

<p>An ADR is a security that represents shares of non-US companies held by a US depositary bank outside the United States, according to the SEC's investor bulletin on ADRs. ADRs trade in US dollars and clear through US settlement systems, which lets holders avoid transacting in a foreign currency. Depositary banks may charge custody fees, and other fees can apply, so the costs deserve a look before buying.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>An ADR represents American depositary shares, which in turn represent an interest in shares of a non-US company deposited with a US bank.</li>
        <li>An ADR may represent the underlying shares one-for-one, or a fraction of a share or multiple shares.</li>
        <li>ADRs may be sponsored or unsponsored, and are generally grouped into three levels depending on how far the company has accessed US markets.</li>
        <li>Depositary banks may charge custody fees, sometimes called depositary services fees, often subtracted from dividends.</li>
        <li>The SEC bulletin gives an example in which 1,000 ADRs could be assessed a fee ranging from $20 to $50.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What is an ADR?</a></li>
        <li><a href="#ratio">What does the ADR ratio mean?</a></li>
        <li><a href="#created">How are ADRs created and cancelled?</a></li>
        <li><a href="#sponsored">What is the difference between sponsored and unsponsored ADRs?</a></li>
        <li><a href="#levels">What are the three ADR levels?</a></li>
        <li><a href="#fees">What fees are charged to ADR investors?</a></li>
        <li><a href="#disclosure">What information is available about the company?</a></li>
        <li><a href="#canada">What should a Canadian investor consider?</a></li>
        <li><a href="#example">Labelled example: an ADR custody fee</a></li>
        <li><a href="#checklist">Checklist before buying an ADR</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="what">What is an ADR?</h2>
<p>An ADR is a negotiable certificate that evidences an ownership interest in American depositary shares (ADSs), which in turn represent an interest in the shares of a non-US company deposited with a US bank. The SEC says it is similar to a stock certificate representing shares of stock, and that market participants often use the terms ADR and ADS interchangeably.</p>
<p>ADRs allow investors to invest in non-US companies and give non-US companies easier access to US capital markets. The SEC notes the first ADR was created in 1927 by a US bank to allow US investors to invest in shares of a British department store, and that today there are more than 2,000 ADRs representing shares of companies located in more than 70 countries. The non-US company may be called a "foreign private issuer".</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 22, 2026 explanation of ADRs for Canadian investors, drawn from the SEC's investor bulletin, covering ratios, sponsored and unsponsored programs, the three levels, custody fees and disclosure, plus the Canadian tax points that apply to any foreign holding.</div>

<h2 id="ratio">What does the ADR ratio mean?</h2>
<p>The ratio tells you how many underlying shares one ADR represents. The SEC says an ADR may represent the underlying shares on a one-for-one basis, or may represent a fraction of a share or multiple shares. For one company, an ADR may represent several shares of the underlying security, while for another it may represent a fraction. The SEC says the ratio allows ADRs to be priced at an amount more typical of US market share prices.</p>
<p>The SEC's international investing page adds that the price of an ADR generally corresponds to the price of the foreign stock in its home market, adjusted for the ratio of ADRs to foreign company shares. So comparing an ADR price with the home-market share price requires adjusting for the ratio and for currency.</p>

<h2 id="created">How are ADRs created and cancelled?</h2>
<p>ADRs are created by a depositary bank. The SEC says ADRs are created when the non-US company, or an investor who already holds the underlying non-US securities, delivers them to the bank or its custodian in the company's home country. The bank issues ADRs to the investor, who can resell them on a US exchange or the over-the-counter market.</p>
<p>The process can also run in reverse. ADR holders may surrender ADRs in exchange for receiving the shares of the non-US company. The SEC says these transactions are generally performed by brokers and other investors active in foreign securities markets.</p>

<h2 id="sponsored">What is the difference between sponsored and unsponsored ADRs?</h2>
<p>The difference is whether the non-US company takes part. The SEC says sponsored ADRs are those in which the non-US company enters into an agreement directly with the US depositary bank to arrange recordkeeping, forwarding of shareholder communications, payment of dividends and other services. An unsponsored ADR is set up without the cooperation of the non-US company and may be initiated by a broker-dealer wishing to establish a US trading market.</p>
<p>The SEC adds that an ADR may not be established unless the non-US company is either subject to the reporting requirements under the Securities Exchange Act of 1934 or exempt under the Act.</p>

<h2 id="levels">What are the three ADR levels?</h2>
<p>Market participants generally categorize ADRs into three levels, depending on how far the foreign company has accessed US markets.</p>
<div class="table-wrapper">
    <table>
        <caption>ADR levels, from the SEC investor bulletin read December 22, 2026.</caption>
        <thead>
            <tr><th>Level</th><th>Purpose</th><th>Where it trades</th><th>SEC filings</th></tr>
        </thead>
        <tbody>
            <tr><td>Level 1</td><td>Establish a trading presence; may not be used to raise capital</td><td>Over-the-counter market only; the only type that may be unsponsored</td><td>Form F-6 only; no issuer information on EDGAR, though information should be available on the issuer's website</td></tr>
            <tr><td>Level 2</td><td>Establish a trading presence on a national securities exchange; may not be used to raise capital</td><td>National securities exchange</td><td>Form F-6, plus registration and annual reports on Form 20-F</td></tr>
            <tr class="highlight-row"><td>Level 3</td><td>Establish a trading presence and raise capital</td><td>US markets</td><td>Form F-1, F-3 or F-4 to offer the ADRs, plus annual reports on Form 20-F</td></tr>
        </tbody>
    </table>
</div>
<p>The SEC explains that ADRs are always registered with the SEC on a Form F-6, but that the disclosure under Form F-6 relates only to the contractual terms of deposit and contains no information about the non-US company. That is why the level matters for how much company information is filed with the SEC.</p>

<h2 id="fees">What fees are charged to ADR investors?</h2>
<p>Depositary banks may charge custody fees. The SEC says a depositary bank may be authorized under the deposit agreement to charge a fee, called a custody fee, for the work it performs, and that these fees are sometimes called depositary services fees. They compensate the bank for inventorying the non-US shares and performing registration, compliance, dividend payment, communication and recordkeeping services.</p>
<p>A common way to collect the fee is to subtract it from the gross dividends paid to ADR holders. The SEC says the Depository Trust Company (DTC) will typically announce both the gross dividend rate and the net dividend rate after the fee. Some ADRs do not pay periodic dividends, so the fee cannot be collected that way; in that case, DTC charges the fee to its users, such as banks and broker-dealers, who pass it on to their customers.</p>
<p>Depositary banks may also charge other fees, such as fees relating to the distribution of dividends, foreign currency exchange, voting of shares and other matters. The SEC suggests asking the broker-dealer what fees are charged, and says fees are typically assessed per ADR. For example, 1,000 ADRs could be assessed a fee ranging from $20 to $50. Fees can be viewed in the Form F-6 registration statement, typically in a section titled "Description of American Depositary Shares" or similar.</p>

<h2 id="disclosure">What information is available about the company?</h2>
<p>Disclosure can differ from that of US companies. The SEC says non-US companies are subject to financial and other disclosure requirements that differ from those required of US public companies, and that, except for the annual report on Form 20-F, non-US companies are generally only required to disclose what is required in their home country. Disclosure may not be as extensive or comparable to that of US public companies.</p>
<p>The SEC suggests learning as much as possible about a company before investing, including researching the political, economic and social conditions in the company's home country. For Level 1 ADRs, issuer information may not be on EDGAR, so the issuer's website may be the source.</p>

<h2 id="canada">What should a Canadian investor consider?</h2>
<p>ADRs trade in US dollars, so a Canadian buying them generally needs US dollars, which brings currency conversion into the cost. Conversion methods are covered in <a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit step by step</a>. Dividends paid on foreign shares may have foreign tax withheld, and the account type can affect what is lost, as explained in <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a>. Foreign tax paid may be relevant to <a href="/blog/foreign-tax-credit-canada/">the foreign tax credit</a>.</p>
<p>When capital property bought in a foreign currency is sold, Guide T4037 says the proceeds must be converted to Canadian dollars using the exchange rate in effect at the time of the sale, and the adjusted cost base using the exchange rate in effect at the time the property was acquired. That date-by-date conversion is explained in <a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">exchange rates for foreign investments</a>. Foreign holdings can also bring reporting requirements, covered in <a href="/blog/foreign-property-t1135-canada/">foreign property and Form T1135</a>, and US estate tax issues, covered in <a href="/blog/us-estate-tax-canadians/">US estate tax for Canadians</a>.</p>
<p>Some foreign companies also list shares directly in the US rather than through ADRs, and Canadian investors can also buy international exposure through funds and ETFs. Those routes are compared in <a href="/blog/international-investing-risks-canadians/">international investing risks for Canadians</a>.</p>

<h2 id="example">Labelled example: an ADR custody fee</h2>
<p><em>Labelled example using the SEC's illustration range.</em> Suppose an investor holds 1,000 ADRs of a company that pays a dividend. The SEC's example says 1,000 ADRs could be assessed a fee ranging from $20 to $50. If the depositary collects the fee from the dividend, the investor receives the dividend net of the fee.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example based on the SEC's illustration of a fee range for 1,000 ADRs.</caption>
        <thead>
            <tr><th>Item</th><th>Illustration</th></tr>
        </thead>
        <tbody>
            <tr><td>ADRs held</td><td>1,000</td></tr>
            <tr><td>Possible custody fee, SEC example range</td><td>$20 to $50</td></tr>
            <tr class="highlight-row"><td>How it is often collected</td><td>Subtracted from the gross dividend</td></tr>
            <tr><td>If the ADR pays no periodic dividend</td><td>Charged through DTC users and passed on to customers</td></tr>
        </tbody>
    </table>
</div>
<p>The example shows why the fee matters even when it looks small: it reduces the income received, and it can apply even when no dividend is paid. The actual fee depends on the deposit agreement, so check the Form F-6 or ask the broker.</p>

<h2 id="checklist">Checklist before buying an ADR</h2>
<ol>
    <li>Find out the ADR ratio and how it relates to the home-market shares.</li>
    <li>Check whether the ADR is sponsored or unsponsored.</li>
    <li>Identify the level, and where company information is filed or published.</li>
    <li>Look up custody fees in the Form F-6, and ask the broker about any other fees.</li>
    <li>Consider currency conversion costs, since ADRs trade in US dollars.</li>
    <li>Consider foreign withholding tax on dividends and the account used.</li>
    <li>Research the company's home country conditions.</li>
    <li>Keep records of costs and dates for Canadian-dollar gain calculations.</li>
</ol>

<h2 id="faq">Frequently asked questions</h2>
<h3>Is an ADR the same as owning the foreign shares directly?</h3>
<p>An ADR represents an interest in shares deposited with a US bank. Holders have the right to obtain the foreign stock it represents, but the SEC notes investors usually find it more convenient to own the ADR.</p>
<h3>Do ADRs trade in the foreign company's currency?</h3>
<p>No. The SEC says ADRs trade in US dollars and clear through US settlement systems.</p>
<h3>Can one ADR represent more than one share?</h3>
<p>Yes. An ADR may represent multiple shares, one share, or a fraction of a share.</p>
<h3>Are custody fees always taken from dividends?</h3>
<p>Often, but not always. If the ADR does not pay periodic dividends, the SEC says DTC charges the fee to its users, who pass it on to customers.</p>
<h3>Does a Form F-6 tell you about the company?</h3>
<p>No. The SEC says a Form F-6 contains no information about the non-US company.</p>
<h3>Where can fees be checked?</h3>
<p>The SEC says fees can be viewed in the Form F-6 registration statement available through EDGAR, and suggests asking the broker-dealer what fees are charged.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${ADR}">US Securities and Exchange Commission, Investor.gov: Investor Bulletin, American Depositary Receipts</a>, reviewed December 22, 2026</li>
    <li><a href="${INTL}">US Securities and Exchange Commission, Investor.gov: International Investing</a>, reviewed December 22, 2026</li>
    <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains</a>, reviewed December 22, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/international-investing-risks-canadians/">International investing risks for Canadians</a></li>
    <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
    <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account type</a></li>
    <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's Gambit</a></li>
</ul>

<div class="cta-section">
    <p><strong>Understand the costs of investing outside Canada.</strong></p>
    <p>The Canadian Investing Guide explains accounts, costs and taxes for Canadians building a portfolio.</p>
    <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/international-investing-risks-canadians/">International investing risks</a> &middot; <a href="/blog/usd-traded-securities-canadian-exchanges/">USD-traded securities on Canadian exchanges</a> &middot; <a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses</a></p>

${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const americanDepositaryReceiptsCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'us-global',
  slug: 'american-depositary-receipts-canada',
  title: 'American Depositary Receipts for Canadians: Fees and Tax',
  excerpt:
    'What an ADR is, ADR ratios, sponsored and unsponsored ADRs, the three levels, custody fees, and the Canadian currency and tax points to check.',
  content,
});
