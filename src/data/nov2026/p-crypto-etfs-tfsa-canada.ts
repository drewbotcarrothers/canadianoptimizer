import { batchFooter, batchPost } from './types';

const D = '2026-12-13';

const FOLIO = 'https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/series-3-property-investments-savings-plan-folio-10-registered-plans-individuals/income-tax-folio-s3-f10-c1-qualified-investments-rrsps-resps-rrifs-rdsps-tfsas.html';
const EXCHANGES = 'https://www.canada.ca/en/department-finance/services/designated-stock-exchanges.html';
const CRYPTO = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/income-crypto-transactions.html';
const CRYPTO_OB = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/crypto-assets-tax-obligations.html';
const TFSA_WHAT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/what.html';
const TFSA_ISSUER = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/tax-free-savings-account-tfsa-issuers/taxes.html';
const RRSP_WD = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals.html';
const OSC_336 = 'https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-336/csa-staff-notice-81-336-guidance-crypto-asset-investment-funds-are-reporting-issuers';
const OSC_NEWS = 'https://www.osc.ca/en/news-events/news/canadian-securities-regulators-outline-expectations-investment-funds-holding-crypto-assets';
const OSC_81102 = 'https://www.osc.ca/en/securities-law/instruments-rules-policies/8/81-102-81-102cp/csa-notice-amendments-national-instrument-81-102-investment-funds-pertaining-crypto';
const CIPF = 'https://www.cipf.ca/cipf-coverage/about-cipf-coverage';
const CIPF_FAQ = 'https://www.cipf.ca/faq';
const SK_FCAA = 'https://fcaa.gov.sk.ca/regulated-businesses-persons/businesses/securities-industry-participants/securities-laws/regulatory-instruments/part-8-mutual-funds/81-mutual-fund-distributions/81-102-investment-funds-national-instrument';

const disclaimer = `General education, not tax, investment or financial advice. Qualified-investment rules are from the CRA folio named under Sources, securities-regulator text is from the OSC copies of the CSA notices, and coverage text is from CIPF, all read on December 13, 2026. The table is a reading of those rules, not a list of fund names, fees or a recommendation to buy. No illustration dollar amount is your gain, your tax or a price. The CRA does not keep a master list of which products qualify. Confirm the current pages, the fund's own documents and your institution, and ask a tax professional about your own file.`;

const content = `<div class="container">

    <div class="hook">
        A bitcoin ETF and a bitcoin wallet are not the same property. <span class="highlight">The fund units can be a qualified investment. The coins, held directly, are not.</span> This page, in the <a href="/category/investing/accounts-asset-location/">accounts and asset location hub</a>, sorts what the CRA folio allows inside a TFSA or RRSP from what the securities regulators and CIPF say about the funds and the coins.
    </div>

    <p>Hold the fund, not the coins, if the units are a qualified investment. The <a href="${FOLIO}">CRA folio</a> treats units of an exchange-traded fund listed on a designated stock exchange, and units of a mutual fund trust, as qualified investments. It says cryptocurrencies such as bitcoins are not. A non-qualified holding can be taxed at 50% of its value.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Listing on a designated stock exchange is what makes most ETF units a qualified investment. The Department of Finance publishes the list. Over-the-counter markets are not on it.</li>
            <li>The folio says cryptocurrencies such as bitcoins are not money issued by a government and are not qualified investments. Putting the coins themselves in a TFSA or RRSP is the path to the <a href="${FOLIO}">50% tax</a>.</li>
            <li>Public crypto asset funds are regulated as investment funds. A <a href="${OSC_336}">July 6, 2023</a> CSA notice and later amendments, in force <a href="${OSC_81102}">July 16, 2025</a> if approvals were obtained, set what those funds may hold.</li>
            <li>CIPF can cover ETF units held at a member firm. It does not cover crypto assets the firm holds for you. It also does not cover a drop in price.</li>
            <li>Inside a TFSA, ordinary investment income is generally tax-free. A TFSA that carries on a business is taxable. Outside the account, a crypto disposition is business income or a capital gain, and half of a capital gain is taxable.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#qualified">Qualified investments</a></li>
            <li><a href="#coins">Coins versus fund units</a></li>
            <li><a href="#table">What can go in</a></li>
            <li><a href="#tax50">Non-qualified tax</a></li>
            <li><a href="#csa">What CSA and OSC require of the funds</a></li>
            <li><a href="#cipf">CIPF versus a crypto platform</a></li>
            <li><a href="#taxwhere">Tax inside and outside the account</a></li>
            <li><a href="#risks">Risks the regulators print</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="qualified">When can a crypto ETF be held in a TFSA or RRSP?</h2>
    <p>When the units are a qualified investment for that plan, which for a listed fund usually means the units are a security listed on a designated stock exchange. Income Tax Folio <a href="${FOLIO}">S3-F10-C1, Qualified Investments</a>, says RRSPs, RESPs, RRIFs, RDSPs, FHSAs and TFSAs that are set up as trusts have to limit their investments to qualified investments. The folio's list of common types includes money, GICs and other deposits, most securities listed on a designated stock exchange (shares, warrants, options, and units of exchange-traded funds and real estate investment trusts), mutual funds and segregated funds, and certain debt. It also says a unit of a mutual fund trust is a qualified investment.</p>
    <p>On listed securities, the folio says that except for certain derivatives, any security listed on a designated stock exchange is a qualified investment. The list of examples includes units of exchange-traded funds. Futures contracts and other derivatives where the holder's loss can exceed the holder's cost are not qualified investments. A broker's promise to close a futures contract out does not fix that, the folio says.</p>
    <p>A designated stock exchange is one the Minister of Finance has designated under the Income Tax Act. The folio points to the <a href="${EXCHANGES}">Department of Finance list</a>. That list includes the Toronto Stock Exchange, the TSX Venture Exchange, the Canadian National Stock Exchange operating as the Canadian Securities Exchange, Cboe Canada (formerly the NEO Exchange), the New York Stock Exchange and Nasdaq. The Finance page says designation is not an endorsement of any individual security. The folio says the CRA does not keep a master list of specific investments that qualify, and it does not rule on a named product except in an advance ruling or an audit. The trustee of the plan is responsible for watching what the plan holds. A firm may also refuse a qualified investment under its own policy. The legislation does not stop that.</p>
    <p>Two listing details in the folio matter for anything that looks like a fund but trades in a thin market. Over-the-counter quotation systems, including the OTC Bulletin Board and OTC Link, are not designated stock exchanges, so a security that trades only there is generally not a qualified investment unless it is also cross-listed on a designated exchange or meets another test. A security that is only approved for listing, or conditionally approved, is not yet listed. The listing has to be full and unconditional. This page does not name tickers or management fees. Those belong on the fund's current documents, and a fee that is not reprinted here is not a number this article is willing to invent.</p>

    <h2 id="coins">Why are the coins themselves not a TFSA or RRSP holding?</h2>
    <p>Because the folio says they are not qualified investments. In the section on money and deposits, it says money is a qualified investment whether it is Canadian or foreign currency, if its fair market value does not exceed its face value as legal tender. Rare coins held as collectibles are not. Then it says, in terms: cryptocurrencies, such as bitcoins, are not considered to be money issued by a government of a country and are not qualified investments.</p>
    <p>That sentence is about the crypto-asset, not about a fund that owns crypto-assets. You can hold units of a trust or shares of a corporation. You cannot treat a bitcoin in a wallet as if it were a dollar bill or a GIC. A deposit with a bank, trust company or credit union can be a qualified investment. A balance on a crypto platform is not that deposit. Moving a listed fund from one TFSA to another TFSA is a transfer question, covered in <a href="/blog/transfer-tfsa-rrsp-between-brokerages/">how to transfer a TFSA or RRSP between brokerages</a>. Contributing a non-registered holding in kind is allowed only when the property is qualified, which is <a href="/blog/in-kind-contributions-tfsa-rrsp-canada/">in-kind contributions</a>.</p>

    <h2 id="table">What can go in the account, and what cannot?</h2>
    <p>Use the folio's categories, not a fund's marketing name. The table is this page's reading of those categories for a crypto decision. It is not a CRA product list, and it is not a buy or sell instruction.</p>

    <p class="did-you-know" data-info-gain><strong>Reading of the CRA folio, not a product list:</strong> ETF units listed on a designated exchange, and units of a mutual fund trust, are qualified investments. Cryptocurrencies such as bitcoins, held directly, are not. An OTC-only quote is generally not enough. A futures contract that can lose more than it cost is not a qualified investment. The firm can still refuse a holding its own policy bans.</p>

    <div class="table-wrapper">
        <table>
            <caption>What the qualified-investment folio allows in a TFSA or RRSP</caption>
            <thead>
                <tr><th>What you would hold</th><th>Qualified investment?</th><th>Why, from the folio</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Units of an exchange-traded fund listed on a designated stock exchange</td><td>Yes, as a listed security</td><td>The folio names units of exchange-traded funds among securities listed on a designated exchange</td></tr>
                <tr><td>A unit of a mutual fund trust</td><td>Yes</td><td>A unit of a mutual fund trust is a qualified investment on its own test, separate from a stock-exchange listing</td></tr>
                <tr><td>Cash, a GIC or another deposit that meets the folio's deposit rules</td><td>Yes</td><td>Money and qualifying deposits are qualified investments</td></tr>
                <tr><td>Bitcoin, ether or another cryptocurrency in a wallet or on a platform, held directly</td><td>No</td><td>Cryptocurrencies such as bitcoins are not government-issued money and are not qualified investments</td></tr>
                <tr><td>A security quoted only on an OTC market</td><td>Generally no</td><td>Those quotation systems are not designated stock exchanges</td></tr>
                <tr><td>A futures contract where the loss can exceed the cost</td><td>No</td><td>The folio excludes that kind of derivative even if a broker would try to close it out</td></tr>
            </tbody>
        </table>
    </div>
    <p>If a line in that table is "yes," the institution can still say no. The folio is explicit that firms set internal policies. If a line is "no," buying it inside the registered plan is how the 50% tax starts.</p>

    <h2 id="tax50">What tax applies if a non-qualified investment gets into the plan?</h2>
    <p>The holder can owe 50% of the property's fair market value, and the plan can be taxed on income from that property. The <a href="${FOLIO}">folio</a> says that if a registered plan acquires a non-qualified investment, or an existing investment becomes non-qualified, the controlling individual is subject to a tax under section 207.04 equal to 50% of the fair market value at that time. For a TFSA, the return is Form RC243. For an RRSP or RRIF it is Form RC339, and an FHSA uses Form RC728. The form and any balance are due by June 30 of the following year.</p>
    <p>The same <a href="${FOLIO}">folio</a> says the 50% tax can be refunded if the investment is disposed of before the end of the calendar year after the year the tax arose, or by a later date the Minister allows. There is no refund if it is reasonable to consider that the person knew, or ought to have known, that the investment was or would become non-qualified. The plan is also taxable on income from the non-qualified investment. The folio adds that a 100% advantage tax can apply to specified non-qualified investment income, which it describes as later-generation income earned on income already taxed in the plan. If something is both non-qualified and a prohibited investment, the folio says it is deemed to be a prohibited investment only, and it points to a separate chapter for that regime. This page does not restate the prohibited-investment tests.</p>
    <p>The CRA's <a href="${TFSA_ISSUER}">TFSA issuer tax page</a> says that if a TFSA holds a non-qualified investment or carries on a business, the TFSA trust is taxable on income earned on, and capital gains from, that investment or business, and that income is reported on Form T3RET. The issuer files that trust return. The practical step, if coins were registered into the plan by mistake, is to get them out on purpose and to ask a tax professional whether the refund conditions can be met. Guessing that "the screen said TFSA" is not one of the folio's tests.</p>

    <h2 id="csa">How do Canadian securities regulators treat crypto funds?</h2>
    <p>They treat public funds that hold crypto assets as investment funds under the national instrument on investment funds, with extra expectations on custody, liquidity and what the fund may buy. <a href="${OSC_336}">CSA Staff Notice 81-336</a>, dated July 6, 2023, and published on the OSC site, is guidance. It says it does not create new legal requirements. It says the first prospectus receipt for a Canadian public crypto asset fund was issued on April 1, 2020, after an OSC panel decision, for a non-redeemable fund investing in bitcoin, and that ETFs investing directly in bitcoin and ether followed. In the paragraph that gives the fund count as of April 30, 2023, the notice says those funds currently invest only in bitcoin and/or ether. That sentence describes the market in the notice, not the rule after the 2025 amendments.</p>
    <p>The notice says the existing funds that are structured as ETFs or conventional mutual funds are classified as alternative mutual funds under that instrument, that they appoint custodians and sub-custodians, and that portfolio assets, including crypto assets, must be held by custodians that meet the instrument's qualification criteria. It discusses segregation of the fund's crypto, wallets visible on the blockchain or an omnibus wallet whose books still show the fund's ownership, and the custodian staying in possession when staking is involved. On staking, staff say that depending on how it is done, staking may involve the issuance of a security or derivative, that a lock-up can turn a liquid crypto asset into an illiquid one, and that staking can look like lending, which investment funds are restricted from doing. They expect a fund not to act as its own validator.</p>
    <p>The later rule change is the <a href="${OSC_81102}">April 17, 2025 CSA notice</a> of amendments on crypto assets. It says the amendments come into force on July 16, 2025, provided the necessary ministerial approvals are obtained. It also says that in Saskatchewan, if the instrument is filed with the Registrar of Regulations after July 16, 2025, it comes into force in that province on the filing day.</p>
    <p>The <a href="${SK_FCAA}">Financial and Consumer Affairs Authority of Saskatchewan</a> lists these crypto-asset amendments as effective July 16, 2025 in Saskatchewan.</p>
    <p>The amendments, as the notice describes them, permit only alternative mutual funds and non-redeemable investment funds to buy, sell, hold or use crypto assets directly. Other mutual funds may invest in crypto assets only by investing in an underlying fund of that kind, within the fund-of-fund limits, or by a specified derivative whose underlying interest is a crypto asset. A change described in the notice lets mutual funds that are not alternative mutual funds hold those specified derivatives up to 10% of net asset value at the time of purchase, if the derivative is listed on an exchange a Canadian securities regulator recognizes. Investment funds may invest only in fungible crypto assets that are listed for trading on, or are the underlying interest of a specified derivative that trades on, an exchange recognized by a securities regulatory authority in Canada. The notice records that commenters said very few crypto assets would meet that test at the time, and that staff kept the restriction. Non-fungible tokens were not added to the permitted list.</p>

    <h2 id="cipf">Does CIPF cover a crypto ETF the way it covers coins on a platform?</h2>
    <p>It covers the ETF units when a member firm holds them for you. It does not cover the crypto assets. The <a href="${CIPF_FAQ}">CIPF FAQ</a> answers "Does CIPF coverage apply to crypto assets?" with no. It then says coverage is available for cash held in a crypto trading account with a CIPF member, and for ETFs, mutual funds and other investment fund units that invest in crypto assets and are held with a CIPF member. A separate answer says ETF securities are protected when the member holds them, and that CIPF does not protect the value of the ETF. The same split applies to mutual fund securities. If you bought the fund units directly from the fund and a member firm is not holding them, the FAQ says CIPF does not apply.</p>
    <p>The <a href="${CIPF}">About CIPF coverage</a> page sets an individual's limits, generally, at $1 million for all general accounts combined (cash, margin, TFSAs and FHSAs are the examples), plus $1 million for registered retirement accounts combined (RRSPs, RRIFs and LIFs), plus $1 million for RESPs combined where you are the subscriber. A crypto ETF inside a TFSA uses the general-account limit. The same ETF inside an RRSP uses the retirement-account limit. Claims are due within 180 days of the insolvency date. Crypto assets are named as property that is not eligible. CIPF does not promise that the units will be worth what you paid.</p>
    <p>A crypto trading platform that is not a CIPF member is outside that protection entirely. The FAQ's member list is investment dealers and mutual fund dealers that are CIRO members. The FAQ also says CIPF is not available on a mutual fund dealer account located in Quebec unless the firm is also registered as an investment dealer, and it points those customers to the Autorité des marchés financiers. How CIPF differs from CDIC on bank deposits is <a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a>.</p>

    <h2 id="taxwhere">How is the tax different inside the account and outside it?</h2>
    <p>Outside, a disposition of a crypto-asset is reported as business income or as a capital gain. Inside a TFSA, ordinary investment income is generally not taxed to you. Inside an RRSP, income is usually not taxed until you withdraw.</p>
    <p>The CRA's <a href="${CRYPTO}">page on reporting income from crypto-asset transactions</a> says you report business income or capital gains from dispositions. A disposition includes trading the crypto-asset for government currency or for another crypto-asset, using it to buy goods or services, or giving it away. A transfer between wallets you own is not a taxable disposition. If the gain is on capital account, the page says you include half of the capital gain in income. That half is the taxable capital gain. You may deduct half of a capital loss, and only against taxable capital gains. The page's worked figures for a 2025 disposition use that half. This article does not reprint those sample dollars. Business income is the full profit, not half, when the activity is a business.</p>
    <p>The same page says you are generally carrying on a business if you dispose of crypto-assets in a way capable of producing gains, with that object in view, and you act like a trader or dealer in securities. It lists factors: frequent buying and selling, short holding periods, knowledge of the markets, substantial time spent studying them, financing purchases with debt, and advertising that you will buy. It also says an isolated deal can be business income when it is an adventure or concern in the nature of trade, and that the call is case by case. It warns that crypto-assets are not necessarily securities just because those factors come from a bulletin about securities. The <a href="${CRYPTO_OB}">obligations page</a> adds that you report the earnings on the return and may have to collect and remit GST/HST. The filing difference between capital and business, including records, is <a href="/blog/crypto-tax-canada/">crypto tax in Canada</a>. The capital-gain mechanics for other property are <a href="/blog/capital-gains-tax-canada/">capital gains tax</a>.</p>
    <p>A TFSA does not turn a crypto disposition into a free event by itself. The <a href="${TFSA_WHAT}">What is a TFSA</a> page says interest, dividends and capital gains inside the account are generally tax-free, even on withdrawal, and that contributions are not deductible. The folio says an RRSP, RRIF, RDSP, FHSA or TFSA is generally taxable on its business income, and that whether a business exists depends on the facts. The same folio later says an RRSP or RRIF is not taxable on business income from buying and selling qualified investments. That exclusion does not apply to a TFSA. For a TFSA, the folio says the holder is jointly and severally liable with the TFSA trust for the tax on income from carrying on a business. The issuer page, quoted above, puts the trust's tax on Form T3RET when the account carries on a business or holds a non-qualified investment. Frequent trading of qualified investments can still be a business in a TFSA. The factors and the court cases are in <a href="/blog/tfsa-day-trading-business-income-canada/">day trading in a TFSA</a>. This page does not relitigate them. An RRSP's ordinary rule is on the <a href="${RRSP_WD}">Making withdrawals</a> page: income in the plan is usually exempt while the funds stay there, and you generally pay tax when you withdraw. Selling a qualified ETF inside the RRSP is not that withdrawal. Cashing the RRSP out to spend the proceeds is.</p>
    <p>Which account should hold a volatile fund is a separate decision from whether the fund is legal to hold. A drop in market value is not a withdrawal. The TFSA page adds the preceding year's withdrawals back as room, not a decline in the account. That is a reason some people keep a speculative position outside the TFSA even when the units would qualify. Opening and funding the account is <a href="/blog/how-to-open-tfsa/">how to open a TFSA</a>.</p>

    <h2 id="risks">What risks do the regulators actually print?</h2>
    <p>They print that crypto, including through a public fund, is higher risk and can be unsuitable. The <a href="${OSC_NEWS}">OSC news release</a> of July 6, 2023, on the CSA notice, says the CSA reminds Canadians that investing in crypto assets, even through public investment funds, is higher risk and may not be suitable for most retail investors. It says investing in crypto assets is generally a speculative activity, and that value and liquidity are highly volatile. It also says regulatory oversight of public funds cannot eliminate all of those risks.</p>
    <p>The staff notice adds that crypto markets can see large flows when sentiment turns, that crypto businesses have failed when they could not meet redemptions, and that a market can become so one-sided that a holding cannot be sold promptly at a fair price. None of that is a forecast for a named fund. It is the reason the suitability work sits with the dealer: the notice flags know-your-product, know-your-client and suitability for these funds. A registration check on the firm is still the investor's job before the account is funded.</p>

    <div class="warning-box">
        <strong>Mix-ups that do not match the folio:</strong>
        <ul>
            <li>Moving coins from a trading app into a TFSA because the app has a "registered" label. The coins are still not a qualified investment.</li>
            <li>Assuming every product with "crypto" in the name is listed on a designated exchange. An OTC-only quote fails the folio's listing test.</li>
            <li>Treating CIPF as price insurance, or as coverage for coins a non-member platform holds.</li>
            <li>Assuming a TFSA erases tax on a trading business. The trust can be taxable, and the holder can be liable with it.</li>
            <li>Using a 2023 "bitcoin and ether only" sentence as if the July 16, 2025 amendments had not been published. The later notice is the one that states the fungible-asset and recognized-exchange test.</li>
        </ul>
    </div>

    <h2>What should you confirm before the units are purchased?</h2>
    <p>Confirm the listing, the account type and the firm's policy in writing, and keep the folio's "no master list" sentence in view. A purchase inside the plan is the moment the 50% tax can start if the property is not qualified.</p>
    <ul class="checklist">
        <li>The units are fully listed on an exchange that appears on the Finance Canada designated list, or they are units of a mutual fund trust. A conditional listing does not count.</li>
        <li>The institution has said, in its own words, that it will hold that security in the TFSA or RRSP. The folio allows firms to be stricter than the Act.</li>
        <li>You are not transferring coins in kind into the plan.</li>
        <li>The account is at a CIRO member if you are relying on CIPF for the units. Coins at a non-member platform are a different risk.</li>
        <li>You have read the fund's prospectus for custody, what crypto it holds, and whether it stakes. This page does not name funds or quote a fee.</li>
        <li>Trading frequency is something you could explain as investing, not as a business, if the CRA asked. The day-trading guide is the longer version of that test.</li>
    </ul>
    <p>Ask a CPA or a tax lawyer if coins are already inside a registered plan, if staking rewards are landing in the plan, or if trading has been constant enough that business income is a real question. That is a referral for your file. It is not a claim that a designated professional reviewed this article.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a crypto ETF go in a TFSA?</h3>
    <p>Yes, if the units are a qualified investment, which the CRA folio treats as the usual result for an exchange-traded fund listed on a designated stock exchange, and for a unit of a mutual fund trust. The institution can still refuse the security. The coins the fund owns are not what you hold. You hold the units.</p>
    <h3>Can bitcoin itself go in an RRSP or TFSA?</h3>
    <p>No. The <a href="${FOLIO}">folio</a> says cryptocurrencies such as bitcoins are not money issued by a government of a country and are not qualified investments. The tax on acquiring a non-qualified investment is 50% of its fair market value, due with the special return by June 30 of the next year.</p>
    <h3>Does CIPF cover a crypto ETF?</h3>
    <p>Yes, when a CIPF member holds the ETF units for you, up to the account limits on the <a href="${CIPF}">CIPF coverage page</a>: $1 million for general accounts combined, which is where a TFSA sits, and a separate $1 million for retirement accounts, which is where an RRSP sits. CIPF does not cover crypto assets, and it does not cover the market value of the units.</p>
    <h3>Is a gain inside the TFSA tax-free if the holding is qualified?</h3>
    <p>Generally yes, for ordinary investment income and capital gains, on the CRA's TFSA page. It is not tax-free if the TFSA carries on a business or holds a non-qualified investment. The trust is then taxable, and the income is reported on a T3RET.</p>
    <h3>How is the same crypto taxed in a regular account?</h3>
    <p>The CRA says a disposition is business income or a capital gain. On capital account, half the gain is included in income. Business income is included in full. Swapping one crypto-asset for another is a disposition. Moving coins between your own wallets is not.</p>
    <h3>Are only bitcoin and ether allowed in a Canadian crypto fund?</h3>
    <p>That is what the <a href="${OSC_336}">July 6, 2023</a> staff notice said about the funds that existed then. The <a href="${OSC_81102}">April 17, 2025</a> amendments, in force July 16, 2025 if the approvals were obtained, limit direct crypto holdings to alternative mutual funds and non-redeemable funds, and limit the crypto itself to fungible assets listed on, or underlying a derivative that trades on, an exchange a Canadian securities regulator recognizes. This page does not certify which assets meet that test today.</p>
    <h3>Does the CRA publish a list of crypto ETFs that qualify?</h3>
    <p>No. The folio says the CRA does not maintain a master list of qualified investments and does not decide on a specific product except in a ruling or an audit. The Finance Canada designated-exchange list is the public list that matters for the listing test, and it is a list of exchanges, not of funds.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FOLIO}">CRA: Income Tax Folio S3-F10-C1, Qualified Investments – RRSPs, RESPs, RRIFs, RDSPs, FHSAs and TFSAs</a>, reviewed December 13, 2026</li>
        <li><a href="${EXCHANGES}">Department of Finance Canada: Designated stock exchanges</a>, reviewed December 13, 2026</li>
        <li><a href="${CRYPTO}">CRA: Reporting income from crypto-asset transactions</a>, reviewed December 13, 2026</li>
        <li><a href="${CRYPTO_OB}">CRA: Understanding crypto-assets and your tax obligations</a>, reviewed December 13, 2026</li>
        <li><a href="${TFSA_WHAT}">CRA: What is a TFSA</a>, reviewed December 13, 2026</li>
        <li><a href="${TFSA_ISSUER}">CRA: Taxes payable by a TFSA (issuer page, non-qualified investments and business income)</a>, reviewed December 13, 2026</li>
        <li><a href="${RRSP_WD}">CRA: Making RRSP withdrawals</a>, reviewed December 13, 2026</li>
        <li><a href="${OSC_336}">OSC: CSA Staff Notice 81-336, Guidance on Crypto Asset Investment Funds That Are Reporting Issuers (July 6, 2023)</a>, reviewed December 13, 2026</li>
        <li><a href="${OSC_NEWS}">OSC: Canadian securities regulators outline expectations for investment funds holding crypto assets (July 6, 2023)</a>, reviewed December 13, 2026</li>
        <li><a href="${OSC_81102}">OSC: CSA notice of amendments to National Instrument 81-102 pertaining to crypto assets (April 17, 2025)</a>, reviewed December 13, 2026</li>
        <li><a href="${SK_FCAA}">Financial and Consumer Affairs Authority of Saskatchewan: National Instrument 81-102 (crypto-asset amendments, effective in Saskatchewan July 16, 2025)</a>, reviewed December 13, 2026</li>
        <li><a href="${CIPF}">CIPF: About CIPF coverage</a>, reviewed December 13, 2026</li>
        <li><a href="${CIPF_FAQ}">CIPF: Frequently asked questions</a>, reviewed December 13, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/crypto-tax-canada/">Crypto tax: capital gain or business income</a></li>
        <li><a href="/blog/tfsa-day-trading-business-income-canada/">When trading in a TFSA is a business</a></li>
        <li><a href="/blog/cipf-vs-cdic-online-broker-canada/">CIPF and CDIC</a></li>
        <li><a href="/blog/transfer-tfsa-rrsp-between-brokerages/">Transfer a TFSA or RRSP without a cash-out</a></li>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/how-to-open-tfsa/">How to open a TFSA</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Where a volatile fund sits is an account decision, not a ticker decision.</strong></p>
        <p>The Canadian Investing Guide covers TFSA, RRSP and taxable accounts, and what belongs in each. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const cryptoEtfsTfsaCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'accounts-asset-location',
  slug: 'crypto-etfs-tfsa-canada',
  title: "Crypto ETFs in a TFSA or RRSP: What's Allowed and What to Watch",
  excerpt:
    'A crypto ETF can be a qualified investment in a TFSA or RRSP if the units are listed on a designated exchange or are a mutual fund trust. Bitcoin held directly is not. The non-qualified tax is 50%.',
  content,
});
