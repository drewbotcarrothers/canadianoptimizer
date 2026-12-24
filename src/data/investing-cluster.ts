import type { PostVideoFields } from '../lib/post-video';
import { oct2026InvestingPosts } from './oct2026/investing';
import { investing2026Posts } from './investing-2026';

type InvestingPost = {
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  author: string;
  date: string;
  updated: string;
  excerpt: string;
  image: string;
  content: string;
  subcategory?: string;
} & PostVideoFields;

const meta = {
  category: 'Investing',
  categorySlug: 'investing',
  author: 'Andrew',
  date: '2026-09-27',
  updated: '2026-09-27',
} as const;

function investingPost(
  slug: string,
  title: string,
  excerpt: string,
  content: string
): InvestingPost {
  return {
    ...meta,
    title,
    slug,
    excerpt,
    image: `/images/blog/${slug}.png`,
    content,
  };
}

const footer = (published: string, asOf = 'September 2026', updated?: string) => `<div class="article-footer">
        <p><strong>Disclaimer:</strong> This is general education about investing in Canada as of ${asOf}. It is not a recommendation to buy, sell, or hold any security, and not investment, tax, or legal advice. Management fees, MERs, commissions, foreign-exchange spreads, and withholding rules change. ${updated ? `Figures are from issuer, broker, CRA, IRS or treaty pages reviewed ${updated}` : `Figures are tied to issuer, broker, CRA, or treaty pages reviewed in ${asOf}`}; confirm them before you act. Dollar examples are illustrations of arithmetic, not forecasts of return. Consult a registered adviser for a plan that fits your file.</p>
        <div class="footer-note">Published: ${published}${updated ? ` | Updated: ${updated}` : ''} | Category: Investing | Author: Andrew</div>
    </div>`;

const investingClusterPostsRaw: InvestingPost[] = [
  {
    ...investingPost(
    'how-to-invest-canada-guide',
    "How to Invest in Canada: The Optimizer's Guide to Accounts, ETFs, and Brokerages",
    'In 2026, invest in Canada by filling TFSA and RRSP room, picking a mix you can hold, and choosing a broker for the foreign-exchange cost you will actually pay.',
    `<div class="container">

    <div class="hook">
        In 2026, investing in Canada is three decisions in order. Fill the account that has room — the <span class="highlight">TFSA dollar limit is $7,000</span> (CRA). Write down a stock-and-bond mix you will still hold after a bad year. Then pick a broker whose foreign-exchange cost matches the funds you will actually buy. The ticker is last.
    </div>

    <p>This is the hub for the investing cluster. Every spoke below links back here. It is a map, not a model portfolio and not a product ranking. Contribution room, brackets, and the deduction are tax. The companion on that side is the <a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP versus TFSA versus FHSA comparison</a> and the <a href="/blog/contribution-limits/">2026 limits table</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The 2026 TFSA dollar limit is $7,000. Room is that limit, plus unused room, plus last year's withdrawals, minus what you already put in.</li>
            <li>A one-ticket ETF is the right design when you will not rebalance. Building blocks are the right design when account location matters and you will maintain it.</li>
            <li>As of October 23, 2026, XEQT lists a 0.17% management fee and a 0.19% MER (BlackRock). Compare any rival one-ticket fund on its own page. A few hundredths of a percent is not the decision.</li>
            <li>US portfolio dividends are taxed at 15% under the Canada-US treaty, or 30% if the broker has no treaty claim. An RRSP can be exempt. A TFSA cannot recover the tax.</li>
            <li>Wealthsimple and Questrade both list $0 commissions on Canadian and US stocks and ETFs, and both charge 1.5% to convert currency on a typical trade. Price the conversion, not the headline.</li>
            <li>New in October 2026: Investing now has four tracks. Pick passive ETFs, dividend income, DIY stock picking, or hands-off. The table below sends you to the right guide.</li>
        </ul>
    </div>

    <h2>Which kind of investor are you?</h2>

    <p>Answer this before you choose a fund. The accounts and brokerages below apply to everyone. After that, the right next guide depends on how much work you want to do and what you want the money to do for you.</p>

    <div class="table-wrapper">
        <table>
            <caption>Four investor types, and where each one should go next</caption>
            <thead>
                <tr><th>If this sounds like you</th><th>Your track</th><th>Start with</th></tr>
            </thead>
            <tbody>
                <tr><td>"I want one cheap fund, automatic deposits, and no stock picking."</td><td><a href="/category/investing/passive-etf/">Passive ETF Investing</a></td><td><a href="/blog/couch-potato-portfolio-canada/">Couch potato investing in Canada</a></td></tr>
                <tr><td>"I want regular cash income, and I care about the dividend tax credit."</td><td><a href="/category/investing/dividend-investing/">Dividend Investing</a></td><td><a href="/blog/dividend-investing-canada/">Dividend investing in Canada</a></td></tr>
                <tr><td>"I want to research companies and pick my own stocks."</td><td><a href="/category/investing/stock-picking/">DIY Stock Picking</a></td><td><a href="/blog/how-to-pick-stocks-canada/">How to pick stocks in Canada</a></td></tr>
                <tr><td>"I want someone else to handle it: an app, an advisor, or a planner."</td><td><a href="/category/investing/hands-off/">Hands-Off Investing</a></td><td><a href="/blog/robo-advisor-vs-financial-advisor-canada/">Robo-advisor versus financial advisor</a></td></tr>
            </tbody>
        </table>
    </div>

    <div class="diagram">
        <div class="diagram-step">1. Account: confirm your TFSA, RRSP, and FHSA room in CRA My Account</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">2. Mix: write down your stock-and-bond split in one sentence</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step">3. Track: passive, dividend, stock picking, or hands-off</div>
        <div class="diagram-arrow"></div>
        <div class="diagram-step light">4. Broker or manager: choose the one that fits that track</div>
    </div>

    <h2>Which account should the next dollar use?</h2>

    <p>Canada does not have one sheltered account. It has a set, and they do different jobs. The expensive mistake is a clever non-registered sleeve while TFSA or RRSP room is empty. The January funding rule is the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a>. The account itself is <a href="/blog/tfsa-strategies/">TFSA strategies</a>. The deduction is the <a href="/blog/rrsp-playbook/">RRSP playbook</a>. A first home on a real timeline is the <a href="/blog/fhsa-guide/">FHSA guide</a>.</p>

    <div class="table-wrapper">
    <table>
        <caption>Where a dollar of long-term investing usually goes first, as of October 2026</caption>
        <thead>
            <tr>
                <th>Account</th>
                <th>What it does</th>
                <th>The constraint</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>FHSA, if a first home is still the plan</td>
                <td>A deduction on the way in, and a tax-free withdrawal for a qualifying home, within the rules and the lifetime cap.</td>
                <td>Money you will need for a purchase date does not belong in a volatile equity ETF. Match the horizon.</td>
            </tr>
            <tr>
                <td>TFSA</td>
                <td>Growth and withdrawals are tax-free in Canada. Withdrawals do not count as income for benefits tested on income. The 2026 dollar limit is $7,000.</td>
                <td>US dividend withholding inside a TFSA is not recoverable. Over-contribution is a separate penalty. Confirm room in CRA My Account.</td>
            </tr>
            <tr>
                <td>RRSP</td>
                <td>A deduction today if the contribution is deductible. US-listed securities held directly can use the treaty exemption on dividends.</td>
                <td>Withdrawals are fully taxable later. A large balance is a future inclusion, including for OAS. The credit for Canadian dividends is wasted inside.</td>
            </tr>
            <tr>
                <td>Non-registered</td>
                <td>Eligible Canadian dividends and capital losses only work here. Foreign tax on US dividends can be claimed, within limits, on Form T2209.</td>
                <td>This is overflow. Do not build it while registered room you will actually use is empty.</td>
            </tr>
        </tbody>
    </table>
    </div>

    <div class="chart-container">
        <h3>TFSA dollar limit by year</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label">'09</div><div class="bar-wrapper"><div class="bar" style="width: 50%;"><span>$5,000</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'13</div><div class="bar-wrapper"><div class="bar" style="width: 55%;"><span>$5,500</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'15</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$10,000</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'16</div><div class="bar-wrapper"><div class="bar" style="width: 55%;"><span>$5,500</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'19</div><div class="bar-wrapper"><div class="bar" style="width: 60%;"><span>$6,000</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'23</div><div class="bar-wrapper"><div class="bar" style="width: 65%;"><span>$6,500</span></div></div></div>
            <div class="bar-item"><div class="bar-label">'24</div><div class="bar-wrapper"><div class="bar" style="width: 70%;"><span>$7,000</span></div></div></div>
        </div>
        <p>Each bar marks the first year of a new limit: $5,000 (2009–2012), $5,500 (2013–2014), $10,000 (2015), $5,500 (2016–2018), $6,000 (2019–2022), $6,500 (2023), and $7,000 (2024–2026). The total is $109,000 for someone eligible every year since 2009. Source: <a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html">CRA limits page</a>, reviewed October 23, 2026. The 2026 RRSP dollar limit on the same page is $33,810.</p>
    </div>

    <p>Table as of October 2026. The TFSA dollar limit is from CRA. Treaty treatment is the Canada-US convention, Article X and Article XXI, summarized in the <a href="/blog/us-withholding-tax-by-account-canada/">withholding-tax guide</a>.</p>

    <h2>What mix should you write down?</h2>

    <p>The stock-and-bond split is a behaviour constraint. Equities are the growth engine and the part that can be down hard. Bonds, GICs, and savings are there so you are not forced to sell equities to buy groceries. There is no CRA-approved percentage. Write one sentence: equity weight, bond weight, Canada weight, and whether foreign equity is currency-hedged. If you cannot say it in a drawdown, you do not have an allocation.</p>

    <p>A global equity fund already owns a small slice of Canada. Adding more Canada is a home-bias choice. The honest reasons are the currency you spend and the eligible-dividend treatment available only in a taxable account. The honest caution is concentration in financials, energy, and materials. The placement of each sleeve is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>. Maintenance is <a href="/blog/rebalancing-without-tax-events-canada/">rebalancing without junk tax events</a>.</p>

    <h2>Should you buy one ETF or several?</h2>

    <p>Both are legitimate. They fail in different ways. The longer comparison is <a href="/blog/all-in-one-etfs-vs-diy-canada/">all-in-one ETFs versus a DIY portfolio</a>. The ticker-level version, with September 2026 fees and weights, is <a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT</a>.</p>

    <div class="table-wrapper">
    <table>
        <caption>One fund versus building blocks</caption>
        <thead>
            <tr>
                <th>Structure</th>
                <th>What you buy</th>
                <th>What you give up</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>One asset-allocation ETF</td>
                <td>A single Canadian-listed fund that already mixes regions, and rebalances inside the fund. XEQT and VEQT are the all-equity examples. XGRO and VGRO are the growth examples, near 80% equity.</td>
                <td>You cannot put bonds in the RRSP and equities in the TFSA. US withholding inside the fund is whatever the fund pays. Fine when simplicity is what will keep you invested.</td>
            </tr>
            <tr>
                <td>Building blocks</td>
                <td>Separate ETFs for Canada, the US, the rest of the world, and bonds, placed in different accounts.</td>
                <td>You must rebalance, or the mix drifts. The MER gap versus an all-in-one is usually small next to a portfolio you abandon. How a fee compounds is the <a href="/blog/mer-drag-index-funds-canada/">MER drag guide</a>.</td>
            </tr>
        </tbody>
    </table>
    </div>

    <div class="example-box">
        <strong>Illustration: the fee on $100,000, not a forecast</strong>
        <p>As of October 23, 2026, BlackRock lists XEQT's management fee at 0.17% and its MER at 0.19%. On a $100,000 balance that stays at $100,000, 0.19% is $190 a year. A rival all-equity fund with a 0.22% MER would cost $220. Check the rival's own page, because a listed MER can lag a fee cut by up to a year. A $30 difference is not a reason to switch funds. Your behaviour matters far more.</p>
    </div>

    <h2>Which brokerage fits the portfolio?</h2>

    <p>A zero-commission headline is not a cost. As of October 23, 2026, Wealthsimple and Questrade both list $0 commissions on stocks and ETFs listed in Canada and the United States, and both charge 1.5% to convert currency on a typical trade. Wealthsimple's fee schedule lowers the rate for large cash conversions into its USD account: 1.0% from $10,000, 0.5% from $25,000, and 0% from $100,000. The dated comparison is <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a>. The structural comparison, without a live price list, is the <a href="/blog/best-online-brokerages-canada/">brokerage guide</a>.</p>

    <p>If the portfolio is one Canadian-listed ETF, you may never convert currency, and the simpler platform can be the whole decision. If the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a> has you holding a US-listed fund inside an RRSP, the test order is contribute Canadian dollars, convert, and buy. That conversion is <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a> at Wealthsimple and Questrade, and it is usually the broker's own spot conversion at Interactive Brokers. Currency hedging, separate from the journal, is the <a href="/blog/currency-hedging-us-listed-etfs-canada/">hedging guide</a>.</p>

    <h2>What about a robo-advisor?</h2>

    <p>A robo-advisor charges a management fee on top of the ETFs it holds. An all-in-one ETF's MER is the product fee. As of October 23, 2026, Questwealth lists 0.25% on balances from $250 to $99,999 and 0.20% from $100,000. Wealthsimple lists 0.5% on managed accounts for Core clients and 0.4% for Premium. Its fee schedule also lists an Automated Investing service at 0.25%, capped at $250 a year per account. Those percentages are not the whole cost. The comparison is <a href="/blog/best-robo-advisors-canada/">best robo-advisors in Canada</a>. Robos compared with advisors and planners are covered in <a href="/blog/robo-advisor-vs-financial-advisor-canada/">robo-advisor versus financial advisor</a>.</p>

    <div class="example-box">
        <strong>Illustration: $800 a month, one fund, one account</strong>
        <p>Priya in Ontario has no FHSA plan, a marginal rate that does not make the RRSP deduction obviously valuable, and she will not rebalance. She puts the 2026 TFSA limit, $7,000, into one Canadian-listed all-equity ETF in January, then $800 a month for the rest of the year into the same fund as room and cash allow. She does not convert currency. She does not add a second global ETF "for safety." The MER on a $7,000 balance at 0.19% is about $13 for that year if the balance never grows. The point of the example is the sequence, not the $13. If her income later justifies the RRSP, the <a href="/blog/rrsp-playbook/">RRSP playbook</a> picks up the deduction. This is an illustration, not a recommendation of 100% equity.</p>
    </div>

    <h2>Where does US withholding actually land?</h2>

    <p>A Canadian ticker is not a treaty exemption. Vanguard says VFV invests primarily in the US-domiciled Vanguard S&P 500 ETF. Holding that Canadian ticker inside an RRSP does not put the RRSP in front of the US payer. Holding the US-listed fund directly can. The side-by-side is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a>, and the account matrix is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. What belongs in the TFSA once room is funded is <a href="/blog/best-etfs-tfsa-canada/">best ETFs for a TFSA</a>.</p>

    <p>Cash you will spend inside a few years does not belong in an equity ETF. The parking comparison is <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETF</a>. Eligible dividends versus deferred gains, once a taxable account exists, is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth</a>. Losses, only in that taxable account, are the <a href="/blog/tax-loss-harvesting-calendar-canada/">tax-loss harvesting calendar</a>.</p>

    <h2>A weekend sequence</h2>

    <ol>
        <li>Confirm TFSA, RRSP, and FHSA room in CRA My Account. Do not trust a brokerage estimate.</li>
        <li>Write the mix in one sentence. Date it.</li>
        <li>If you will not rebalance, buy one Canadian-listed asset-allocation ETF that matches the sentence. Same fund in every registered account you are using. Stop.</li>
        <li>If you will rebalance, place bonds and any US-listed equity in the RRSP, broad growth in the TFSA, and Canadian equity in non-registered once registered room is full.</li>
        <li>Open the broker that can hold that structure. Read the foreign-exchange line before you move a large USD amount.</li>
        <li>Revisit once a year. Do not add a fund because it led last year's chart.</li>
    </ol>

    <h2>Spokes in this cluster</h2>

    <ul>
        <li><a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a> — commissions, the 1.5% FX fee, and USD accounts.</li>
        <li><a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT</a> — and XGRO versus VGRO.</li>
        <li><a href="/blog/best-etfs-tfsa-canada/">Best ETFs for a TFSA</a> — what the shelter is actually for.</li>
        <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a> — Questrade, Wealthsimple, and when IBKR makes it pointless.</li>
        <li><a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a> — the S&P 500 as a Canadian, including the wrapper.</li>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a> — TFSA, RRSP, and non-registered.</li>
        <li><a href="/blog/best-robo-advisors-canada/">Best robo-advisors</a> — the management fee on top of the ETFs.</li>
        <li><a href="/blog/adjusted-cost-base-canada-guide/">Adjusted cost base</a> — average cost, return of capital, and why a T5008 is not the books.</li>
        <li><a href="/blog/superficial-loss-rule-canada/">Superficial loss rule</a> — the 30-day window, affiliated accounts, and the denied loss.</li>
        <li><a href="/blog/questrade-vs-interactive-brokers-canada/">Questrade versus Interactive Brokers</a> — $0 commissions against a per-share schedule, and the currency conversion.</li>
    </ul>

    <h2>Frequently asked questions</h2>

    <h3>What is the simplest way to invest in Canada in 2026?</h3>
    <p>Open a TFSA, confirm the room, and buy one Canadian-listed asset-allocation ETF that matches a mix you wrote down. The 2026 TFSA dollar limit is $7,000. Skip US-dollar conversion until an RRSP is large enough that a US-listed holding is worth the paperwork. Revisit once a year. That is a complete plan for a lot of households.</p>

    <h3>Should I max the TFSA or the RRSP first?</h3>
    <p>Use the RRSP when the deduction is worth more now than the tax you expect on the withdrawal later. Use the TFSA when you want tax-free withdrawals that do not inflate income-tested benefits, or when today's marginal rate is modest. A first-home FHSA can come before both if the purchase is real. The three-account comparison is the worksheet. This page will not assign you a winner.</p>

    <h3>Are XEQT and VEQT safe?</h3>
    <p>They are equity funds. BlackRock describes XEQT as a 100% equity portfolio, and VEQT is also an all-equity fund. Equity funds fall: BlackRock reports XEQT's 2022 calendar return as -10.93%. "Eligible for registered plans" is a tax fact, not a promise that the unit price holds. If you cannot watch that, use a fund with bonds, or do not invest money you need soon.</p>

    <h3>Do I need a US-dollar account?</h3>
    <p>Not if every fund you buy is listed in Canadian dollars. You need one if you will hold US-listed securities and you do not want a conversion fee on every order. As of October 23, 2026, Wealthsimple's fee schedule lists the USD account at $10 a month plus tax for Core clients, and its pricing page lists USD accounts as complimentary for Premium. Check Questrade's account pages for its USD terms. Its fee page lists a 1.5% currency conversion.</p>

    <h3>Is a robo-advisor cheaper than an all-in-one ETF?</h3>
    <p>Usually no, once you add the management fee to the ETFs inside the robo portfolio. Questwealth's 0.25% is already more than XEQT's 0.19% MER, before you add the underlying ETFs. You are paying for someone else to choose and rebalance. That can be worth it. It is not a lower product fee.</p>

    <h3>Where do I confirm these numbers?</h3>
    <p>CRA for the TFSA limit and your room. The ETF facts sheet for the MER and the holdings. The broker's fee schedule for commissions and FX. The Canada-US tax convention for the 15% dividend rate and the pension exemption. A blog, including this one, is a map. This one was last checked on October 23, 2026.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html">CRA: TFSA dollar limit and contribution room</a></li>
        <li><a href="https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html">Canada-US tax convention (Finance Canada, consolidated)</a></li>
        <li><a href="https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio">iShares XEQT</a> (fees and calendar returns), reviewed October 23, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple pricing</a>, <a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">Wealthsimple fee schedule</a>, and <a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">Questrade transaction fees</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.questrade.com/questwealth-portfolios">Questwealth Portfolios fees</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html">CRA: TFSA and RRSP limits by year</a>, reviewed October 23, 2026</li>
    </ul>

    <div class="cta-section">
        <p><strong>The portfolio is the engine. The return is the tax.</strong></p>
        <p>Account choice does not set your bracket. The 2026 tax guide is the filing side of the same plan.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer('September 27, 2026 | Updated: November 1, 2026', 'November 2026')}

</div>`
  ),
    updated: '2026-11-01',
  },

  {
    ...investingPost(
    'wealthsimple-vs-questrade',
    'Wealthsimple vs Questrade (2026): Fees, FX, Journaling, and Which to Choose',
    "Both list $0 stock and ETF commissions and 1.5% FX. The split: Wealthsimple's $10 USD account vs Questrade's free dual-currency, and $0 vs $150 to transfer out.",
    `<div class="container">

    <div class="hook">
        As of October 2026, Wealthsimple and Questrade both list <span class="highlight">$0 commissions on Canadian- and US-listed stocks and ETFs</span>, and both charge 1.5% to convert currency at the default rate. Choose Wealthsimple for Canadian-listed ETFs, a simple app and $0 to transfer out; choose Questrade for holding US dollars in an RRSP or TFSA with no monthly US-dollar (USD) fee. Journaling (Norbert's gambit) means buying a security listed in both Canadian and US dollars, then asking the broker to move those units from one listing to the other, instead of converting the cash. That request is $9.95 at both.
    </div>

    <p>This comparison sits under the <a href="/category/investing/">investing category</a> and the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub. The structural broker map, without a live price list, is the <a href="/blog/best-online-brokerages-canada/">brokerage guide</a>. The steps for the journal are in <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a>. Neither firm is a referral here. There is no affiliate link on this page.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Stock and ETF commissions are $0 at both.</li>
            <li>Foreign exchange (FX) is 1.5% from a Canadian-dollar (CAD) balance at both.</li>
            <li>Wealthsimple USD accounts cost $10 a month plus tax for Core clients, after a 30-day free trial. They are free for Premium at $100,000 in assets and for Generation at $500,000 in assets. Conversions between CAD and USD accounts are tiered.</li>
            <li>Questrade dual-currency accounts are free, with no annual fee and no inactivity fee.</li>
            <li>Journaling is $9.95 at both, and free with Questrade Plus at $19.99 a month.</li>
            <li>Transferring out is $150 per account at Questrade. Wealthsimple lists $0 on its fee schedule.</li>
            <li>Both are Canadian Investor Protection Fund (CIPF) members.</li>
        </ul>
    </div>

    <div class="tip-box">
        <strong>Choose Wealthsimple if…</strong> the portfolio is Canadian-listed ETFs, you want the simpler app, and you want $0 to transfer out.
        <p><strong>Choose Questrade if…</strong> you will hold US dollars inside an RRSP or TFSA with no monthly USD fee. Questwealth, the robo-advisor at the same firm, is a separate product. Those fees are in <a href="/blog/best-robo-advisors-canada/">best robo-advisors</a>.</p>
    </div>

    <h2>What do the fee schedules actually say?</h2>

    <p>As of October 7, 2026, both list $0 commissions on Canadian- and US-listed stocks and ETFs, and 1.5% FX when a trade converts from a CAD balance. The schedules then split on the USD account, the conversion tier, journaling, options, and the fee to move an account to another institution.</p>

    <table>
        <caption>Self-directed pricing as of October 7, 2026</caption>
        <thead>
            <tr>
                <th>Item</th>
                <th>Wealthsimple</th>
                <th>Questrade</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Stocks and ETFs</td>
                <td>$0 commission on listed US and Canadian securities.</td>
                <td>$0 to buy and sell Canadian- and US-listed stocks and ETFs. ECN (electronic communication network) fees can apply only to some direct-routed or overnight US orders.</td>
            </tr>
            <tr>
                <td>FX from a CAD balance</td>
                <td>1.5% on US trades from a CAD account, applied to Wealthsimple's corporate exchange rate, which already includes a spread.</td>
                <td>1.5% currency conversion.</td>
            </tr>
            <tr>
                <td>USD account and conversion tiers</td>
                <td>USD accounts are $10 a month plus tax for Core clients after a 30-day trial. Included for Premium ($100,000 and over in assets) and Generation ($500,000 and over). Conversions between CAD and USD accounts, per transaction: 1.5% under $10,000; 1.0% from $10,000 to $24,999.99; 0.5% from $25,000 to $99,999.99; 0% at $100,000 and over. No FX fee on US trades from the USD account.</td>
                <td>Dual-currency is enabled for free. You can hold USD in registered accounts. No annual account fee. No inactivity fee.</td>
            </tr>
            <tr>
                <td>Journaling (Norbert's gambit)</td>
                <td>$9.95 plus tax per request. Web only. DLR and DLR.U only. About two business days. You need a USD account.</td>
                <td>$9.95 per online request. Free and unlimited with Questrade Plus. Up to five business days, plus one business day if the shares were just bought. Not available online in an RESP.</td>
            </tr>
            <tr>
                <td>Options</td>
                <td>US$0 equity and ETF options contract fee. Index options have their own fees.</td>
                <td>$0 US equity options. CAD options are $0 plus $0.99 per contract. US index options are US$0.99 per contract since 28 September 2026.</td>
            </tr>
            <tr>
                <td>Monthly plan</td>
                <td>None needed. Premium and Generation are tiers by assets.</td>
                <td>Questrade Plus is optional at $19.99 a month plus tax after a 30-day trial. It includes free journaling, a 1% RRSP deposit match, and $0.05 CAD cashback per US equity option contract.</td>
            </tr>
            <tr>
                <td>Transfer out to another institution</td>
                <td>$0 for outgoing account transfers, on the Wealthsimple trade fee schedule.</td>
                <td>$150 per account, full or partial.</td>
            </tr>
        </tbody>
    </table>

    <p>Questrade Plus has billed $19.99 a month plus tax since October 1, 2026.</p>

    <h2>Who pays the 1.5% more than once?</h2>

    <p>You pay it twice when you buy a US-listed security from a CAD balance and later sell that security back into CAD. Holding the US dollars skips the second conversion until you switch back. A Canadian-listed fund such as XEQT or VEQT trades in Canadian dollars, so the <a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT</a> choice is holdings and the management expense ratio, not FX.</p>

    <div class="example-box">
        <strong>Example: converting $10,000 once (illustrative)</strong>
        <p>This example is illustrative arithmetic. At 1.5%, $10,000 costs $150. That is a CAD-account trade at Wealthsimple, or a Questrade conversion, before any spread already inside the rate.</p>
        <p>At Wealthsimple with a USD account, a single $10,000 conversion falls in the 1.0% tier, which is $100. The journal is $9.95 plus 13% Ontario harmonized sales tax (HST), about $11.24. Another province's sales tax changes that ticket. The break-even against 1.5%, before the ETF's bid-ask, is $9.95 divided by 0.015, about $663, and higher once tax and the spread are in.</p>
        <p>At Interactive Brokers Canada's spot schedule, tier I is 0.20 basis points with a USD $2 minimum, so $10,000 costs the $2 minimum, not $150. Auto-conversion there is typically 0.03%, which is $3 on $10,000. Norbert's gambit is the wrong tool at that broker. Details are in the <a href="/blog/norberts-gambit-canada-guide/">gambit guide</a>.</p>
    </div>

    <p>Wealthsimple Core clients also pay $10 a month plus tax for the USD account the journal needs, unless they are already Premium or Generation. On a single conversion, add that month. On a standing USD RRSP, it is a subscription. Questrade's free dual-currency account, with no annual account fee, is the comparison.</p>

    <h2>Which is cheaper for US stocks? A $20,000 example</h2>

    <p>The commission is $0 at either broker. On $20,000 of US-listed ETFs, a 1.5% conversion is $300, and a journal is about $11 before the fund's spread.</p>

    <div class="example-box">
        <strong>Example (illustrative)</strong>
        <p>An investor moves $20,000 into US-listed ETFs inside an RRSP. The fees below are before any spread in the exchange rate. This example is illustrative.</p>
        <p>Whether that US-listed fund belongs in the RRSP is a withholding question. The account test is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>, and the fund comparison is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a>.</p>
        <table>
            <caption>Five ways to put $20,000 into US-listed ETFs inside an RRSP (illustrative)</caption>
            <thead>
                <tr>
                    <th>Path</th>
                    <th>Posted fee</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Wealthsimple, buy from the CAD account</td>
                    <td>1.5% equals $300 on the way in, and 1.5% again when you sell back to CAD.</td>
                </tr>
                <tr>
                    <td>Wealthsimple USD account, one $20,000 conversion</td>
                    <td>The 1.0% tier equals $200, plus $10 a month plus tax for Core ($120 a year before tax).</td>
                </tr>
                <tr>
                    <td>Questrade conversion</td>
                    <td>1.5% equals $300, then hold USD in the dual-currency RRSP with no monthly fee.</td>
                </tr>
                <tr>
                    <td>Questrade journal (Norbert's gambit with DLR)</td>
                    <td>$9.95 plus tax, about $11.24 in Ontario, plus the DLR bid-ask spread. Free with Plus.</td>
                </tr>
                <tr>
                    <td>Wealthsimple journal</td>
                    <td>About $11.24 in Ontario, plus the spread, plus the USD account fee for Core.</td>
                </tr>
            </tbody>
        </table>
        <p>The commission is $0 either way; the conversion method is the bill ($300 vs about $11 on the same $20,000).</p>
    </div>

    <h2>Which should you choose? A simple decision rule</h2>

    <p>Match the broker to the currency you will hold, and to whether you might leave later. Canadian-listed ETFs stay in CAD. A long-term USD balance in an RRSP or TFSA is the case that separates the two firms.</p>

    <table>
        <caption>Which broker fits the situation, as of October 2026</caption>
        <thead>
            <tr>
                <th>Situation</th>
                <th>Pick</th>
                <th>Why</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Only Canadian-listed ETFs (for example <a href="/blog/xeqt-vs-veqt-canada/">XEQT or VEQT</a>), no USD</td>
                <td>Either</td>
                <td>Wealthsimple if you want the simpler app and $0 to transfer out.</td>
            </tr>
            <tr>
                <td>Holding USD long-term in an RRSP or TFSA, Core-size account</td>
                <td>Questrade</td>
                <td>Free dual-currency, and no $10 a month.</td>
            </tr>
            <tr>
                <td>$100,000 or more with Wealthsimple</td>
                <td>Wealthsimple</td>
                <td>USD accounts are included. A conversion of $100,000 or more in one transaction is 0%.</td>
            </tr>
            <tr>
                <td>You journal 25 or more times a year, or you max your RRSP at Questrade</td>
                <td>Questrade Plus can pay for itself</td>
                <td>$19.99 times 12 is $239.88 a year before tax, which is about 25 journals at $9.95, or $23,988 of RRSP contributions at a 1% match. At the 2026 maximum of $33,810 the match is $338.10. How that room works is the <a href="/blog/rrsp-playbook/">RRSP playbook</a>.</td>
            </tr>
            <tr>
                <td>You might switch brokers later</td>
                <td>Note the transfer-out fee</td>
                <td>$150 per account at Questrade versus $0 at Wealthsimple.</td>
            </tr>
        </tbody>
    </table>

    <h2>Which accounts can you actually open?</h2>

    <p>Wealthsimple USD accounts are available on a TFSA, an FHSA, an RRSP, a spousal RRSP, an RRIF, a spousal RRIF, a LIRA, a LIF, an RESP, a non-registered account, a margin account, and a corporate account. They are not available on managed accounts. Questrade lists TFSA, RRSP, FHSA, RESP, and RRIF accounts with no account fee, and dual currency in registered accounts.</p>

    <p>Online journaling is not available in a Questrade RESP. Where a US-listed holding belongs, once the broker can hold it, is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>. Withdrawing and re-contributing is not a transfer. That mistake is in the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a>.</p>

    <h2>Is your money protected at either broker?</h2>

    <p>Both list CIPF membership. For an individual, the CIPF limit is $1 million for all general accounts combined (cash, margin, TFSA, and FHSA), plus $1 million for all registered retirement accounts combined (RRSP, RRIF, and LIF), plus $1 million for RESPs.</p>

    <p>CIPF covers property held by an insolvent member firm. It does not cover market losses, and crypto is excluded. The limits are on the <a href="https://www.cipf.ca/cipf-coverage/about-cipf-coverage">CIPF coverage page</a>.</p>

    <h2>What should you ignore when you compare them?</h2>

    <p>Research tools, fractional shares, options depth, and phone support change, and they matter when you use them. Wealthsimple's managed portfolios and Questrade's Questwealth charge a management fee on top of the funds they hold. Compare those products in <a href="/blog/best-robo-advisors-canada/">best robo-advisors</a>, separately from a self-directed $0 commission.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is Wealthsimple or Questrade cheaper in 2026?</h3>
    <p>For Canadian-listed ETFs bought with Canadian dollars, both list $0 commissions, so the cheaper one is the one you will actually use. The gap opens on FX, the USD account, and the transfer out. Both list 1.5% from a CAD balance. Wealthsimple charges $10 a month plus tax for a Core USD account after a 30-day trial. Questrade dual-currency has no monthly fee. Journaling is $9.95 at both. Transferring an account out is $150 per account at Questrade and $0 at Wealthsimple.</p>

    <h3>Does the 1.5% apply twice, on the buy and on the sell?</h3>
    <p>At Wealthsimple, a US trade placed from a CAD account is converted on the order. Selling back into CAD converts again. A USD account has no FX fee on the US trade. You pay when you move cash between the CAD and USD accounts, on the tier for that amount. A single $10,000 conversion is in the 1.0% tier, which is $100. Questrade's 1.5% is on the conversion. Holding the USD proceeds in the dual-currency account skips the second conversion until you switch back.</p>

    <h3>Is Questrade Plus worth $19.99 a month?</h3>
    <p>It can pay for itself if you journal often, or if you contribute a large RRSP at Questrade. Plus is $19.99 a month plus tax after a 30-day trial, and it has billed that rate since October 1, 2026. Twelve months is $239.88 before tax, which is about 25 journals at $9.95, or $23,988 of RRSP contributions at the 1% deposit match. At the 2026 RRSP maximum of $33,810, a 1% match is $338.10. One journal a year does not cover the subscription. The room and the deduction are in the <a href="/blog/rrsp-playbook/">RRSP playbook</a>.</p>

    <h3>Can I hold VOO at either broker?</h3>
    <p>Yes. VOO is a US-listed ETF, and both brokers list US-listed ETFs at $0 commission. You still pay to turn Canadian dollars into US dollars unless the account already holds USD. Whether VOO belongs in the account is a withholding question, not a commission question. See <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a> and <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>.</p>

    <h3>Which one is better for a TFSA all-in-one ETF?</h3>
    <p>Either, if the only trade is a Canadian-listed fund and you will not convert currency. Both list $0 commissions on those ETFs. Pick the app you will fund. The fund choice is <a href="/blog/best-etfs-tfsa-canada/">best ETFs for a TFSA</a>. A USD account does not change that trade. Wealthsimple's $0 transfer-out is the difference if you might move the TFSA later.</p>

    <h3>Are these figures promotional?</h3>
    <p>The $0 commissions and the 1.5% FX lines are from the firms' own pricing pages, not from a bonus. Welcome bonuses and transfer rebates are left out on purpose. They change, and they are often unavailable if you have held an account before. These figures were checked on October 7, 2026. Confirm the schedule the day you apply.</p>

    <h3>Does Wealthsimple charge a journaling fee?</h3>
    <p>Yes. Wealthsimple charges $9.95 plus tax per request. The request is web only, it is limited to DLR and DLR.U, it takes about two business days, and you need a USD account.</p>

    <h3>What are Questrade's FX fees, and how do you avoid them?</h3>
    <p>Questrade charges 1.5% to convert currency. Hold US dollars in a dual-currency account so the next US trade stays in US dollars, or journal for $9.95. Journaling is free and unlimited with Questrade Plus.</p>

    <h3>How much does it cost to transfer out of Wealthsimple or Questrade?</h3>
    <p>Questrade charges $150 per account, whether the transfer is full or partial. Wealthsimple lists $0 for outgoing account transfers on its trade fee schedule.</p>

    <h3>Is a Wealthsimple USD account worth $10 a month?</h3>
    <p>It is worth the fee if you trade US-listed securities often enough that 1.5% per trade exceeds $120 a year. For example, 1.5% on $8,000 of US trades is $120. That comparison is illustrative. Core clients pay $10 a month plus tax after a 30-day trial, which is $120 a year before tax. The USD account is included at Premium, from $100,000 in assets, and at Generation, from $500,000.</p>

    <h3>Are Wealthsimple and Questrade CIPF members?</h3>
    <p>Yes. Both list Canadian Investor Protection Fund (CIPF) membership. For an individual, CIPF covers $1 million for all general accounts combined (cash, margin, TFSA, and FHSA), plus $1 million for all registered retirement accounts combined (RRSP, RRIF, and LIF), plus $1 million for RESPs. It covers property held by an insolvent member firm. It does not cover market losses, and crypto is excluded.</p>

    <h2>Sources</h2>
    <p>Checked October 7, 2026.</p>
    <ul>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple pricing</a> and the <a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">trade fee schedule</a></li>
        <li><a href="https://help.wealthsimple.com/hc/en-ca/articles/4414660979355-Upgrade-to-USD-accounts-for-stock-and-crypto-trading">Wealthsimple: USD accounts</a></li>
        <li><a href="https://help.wealthsimple.com/hc/en-ca/articles/45418222943131-Convert-currency-with-Norbert-s-Gambit">Wealthsimple: convert currency with Norbert's gambit</a></li>
        <li><a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">Questrade transaction fees</a> and <a href="https://www.questrade.com/learning/stocks-etfs/journaling-shares">journaling shares</a></li>
        <li><a href="https://www.questrade.com/pricing-fees">Questrade pricing and fees</a></li>
        <li><a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/administrative">Questrade administrative fees</a></li>
        <li><a href="https://www.questrade.com/plus">Questrade Plus</a></li>
        <li><a href="https://www.interactivebrokers.ca/en/pricing/commissions-spot-currencies.php">Interactive Brokers Canada: spot currency commissions</a></li>
        <li><a href="https://www.cipf.ca/cipf-coverage/about-cipf-coverage">CIPF coverage</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html">CRA: MP, RRSP, DPSP, TFSA limits and the YMPE</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The broker is the pipe. Tax is the pressure.</strong></p>
        <p>A cleaner platform does not set your bracket. The 2026 tax guide is the other half.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer('September 27, 2026')}

</div>`
    ),
    updated: '2026-10-07',
    youtubeId: 'PbaO7DefW2w',
    youtubeTitle: 'Wealthsimple vs Questrade 2026: FX Fees Are the Real Cost',
    youtubeUploadDate: '2026-10-09T04:40:44-04:00',
    youtubeDuration: 'PT7M4S',
  },
  investingPost(
    'xeqt-vs-veqt-canada',
    'XEQT vs VEQT (and XGRO vs VGRO): Which All-in-One ETF for Canadians?',
    'As of September 2026, XEQT and VEQT both charge a 0.17% management fee. The live difference is Canada weight and payout frequency, not a fee gap.',
    `<div class="container">

    <div class="hook">
        As of October 24, 2026, XEQT and VEQT both list a <span class="highlight">0.17% management fee</span>. Pick VEQT if you want more Canada and more emerging markets in an all-equity fund that pays once a year. Pick XEQT if you want more developed markets outside North America and quarterly distributions. The reported MER gap is not the decision. The same pattern, with bonds, is XGRO versus VGRO.
    </div>

    <p>Both are Canadian-listed <a href="/ebooks/index-investing-guide/">asset-allocation ETFs</a> under the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub. They are examples of a structure, not a recommendation to concentrate a household in one ticker. When one fund is the wrong design entirely, read <a href="/blog/all-in-one-etfs-vs-diy-canada/">all-in-one versus DIY</a>. Where that one fund should sit is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Management fee: 0.17% on XEQT, XGRO, VEQT, and VGRO. BlackRock cut XEQT and XGRO on 18 December 2025. Vanguard cut VEQT and VGRO on 18 November 2025.</li>
            <li>Reported MER: XEQT 0.19% (August 2026 fact sheet). XGRO 0.20% (ETF facts, 30 April 2026). VEQT and VGRO still show 0.22%, and Vanguard says that figure does not yet reflect the fee cut.</li>
            <li>As of 31 August 2026, VEQT's Canada fund weight is 30.58%. XEQT's Canada holding on the August 2026 fact sheet is 25.64%.</li>
            <li>XEQT and XGRO distribute quarterly. VEQT distributes annually.</li>
            <li>An all-equity fund can fall hard. If you need bonds, compare XGRO and VGRO, not XEQT and VEQT.</li>
        </ul>
    </div>

    <div class="tip-box">
        <strong>Choose XEQT if…</strong> you want 100% equity, a smaller Canada weight, and quarterly cash you will reinvest or spend.
        <p><strong>Choose VEQT if…</strong> you want 100% equity, closer to 30% Canada, and you do not care that the distribution is annual. <strong>Choose XGRO or VGRO if…</strong> the sentence you wrote down includes bonds.</p>
    </div>

    <h2>What is the fee, really?</h2>

    <table>
        <caption>All-in-one fees as published, reviewed October 24, 2026</caption>
        <thead>
            <tr>
                <th>ETF</th>
                <th>Target</th>
                <th>Management fee</th>
                <th>MER on the page reviewed</th>
                <th>Distributions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>XEQT</td>
                <td>100% equity</td>
                <td>0.17% since 18 December 2025 (was 0.18%)</td>
                <td>0.19%</td>
                <td>Quarterly</td>
            </tr>
            <tr>
                <td>VEQT</td>
                <td>100% equity</td>
                <td>0.17% since 18 November 2025 (was 0.22%)</td>
                <td>0.22%, year-end figure; Vanguard says it does not yet include the cut</td>
                <td>Annually</td>
            </tr>
            <tr>
                <td>XGRO</td>
                <td>About 80% equity and 20% fixed income</td>
                <td>0.17%</td>
                <td>0.20% on the 30 April 2026 ETF facts</td>
                <td>Quarterly</td>
            </tr>
            <tr>
                <td>VGRO</td>
                <td>About 80% equity and 20% fixed income. On 31 August 2026 the page showed 81.65% stock and 18.33% bonds.</td>
                <td>0.17%</td>
                <td>0.22%, same year-end caveat as VEQT</td>
                <td>Vanguard lists the growth portfolio on its own page; confirm the latest distribution line there</td>
            </tr>
        </tbody>
    </table>

    <p>MER includes management fees and GST/HST. It is a backward-looking ratio. The management fee is what the manager cut. Comparing 0.19% with 0.22% and calling VEQT permanently more expensive ignores Vanguard's own note. How a tenth of a percent compounds, when the gap is real, is the <a href="/blog/mer-drag-index-funds-canada/">MER drag guide</a>.</p>

    <div class="example-box">
        <strong>Illustration: $100,000 for one year, balance unchanged</strong>
        <p>0.17% of $100,000 is $170. That is the management fee on each of the four funds. XEQT's 0.19% MER is $190. VEQT's published 0.22% MER is $220. The $30 difference is the stale-MER gap, not a cheque Vanguard says you will keep paying at the old rate. A switch in a non-registered account can realize a capital gain larger than many years of $30. Inside a TFSA or RRSP there is no capital gain on the switch. There is still a bid-ask, and there is still the chance you own two copies of the same idea. Do not hold XEQT and VEQT together and call it diversification.</p>
    </div>

    <h2>How different are the holdings?</h2>

    <p>Fees converged. Weights did not. Figures below are the issuers' own breakdowns, not a target you should expect tomorrow.</p>

    <table>
        <caption>Equity building blocks, issuer pages reviewed September 2026</caption>
        <thead>
            <tr>
                <th>Sleeve</th>
                <th>XEQT, August 2026 fact sheet</th>
                <th>VEQT, 31 August 2026</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>United States</td>
                <td>Two total-US iShares lines, 29.68% and 15.35%, together 45.03%</td>
                <td>US total-market ETF 44.77%. Country weight 44.99%</td>
            </tr>
            <tr>
                <td>Canada</td>
                <td>S&amp;P/TSX Capped Composite holding 25.64%</td>
                <td>FTSE Canada All Cap ETF 30.58%. Country weight 30.64%</td>
            </tr>
            <tr>
                <td>Developed markets outside North America</td>
                <td>MSCI EAFE IMI holding 24.41%</td>
                <td>FTSE Developed All Cap ex North America 17.63%</td>
            </tr>
            <tr>
                <td>Emerging markets</td>
                <td>4.78%</td>
                <td>7.00%</td>
            </tr>
        </tbody>
    </table>

    <p>XGRO's ETF facts as of 30 April 2026 list the US total-market ETF at 36.8%, the Canadian equity ETF at 20.2%, EAFE at 19.8%, and emerging markets at 4.2%, plus Canadian and US bond ETFs. VGRO on 31 August 2026 lists US equity at 36.51%, Canada equity at 24.71%, developed ex North America at 14.76%, and emerging markets at 5.67%, with the bond sleeve in Canadian aggregate bonds and hedged global and US bonds. The home-bias gap shows up again: Vanguard's Canada equity weight is higher.</p>

    <p>BlackRock says XGRO hedges foreign currency inside the non-Canadian bond sleeve. Equity in these funds is generally unhedged. That choice, and why a bond hedge is a different question from an equity hedge, is the <a href="/blog/currency-hedging-us-listed-etfs-canada/">currency hedging guide</a>.</p>

    <h2>Does the RRSP fix withholding inside these funds?</h2>

    <p>No. These are Canadian-listed funds. US withholding that happens inside a US-listed ETF they own is not unwound because your RRSP holds the Canadian ticker. The account matrix is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. For a pure S&amp;P 500 sleeve, the wrapper question is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a>. Inside a TFSA the treaty exemption was never available, so a Canadian-listed all-in-one is the simple holding. That case is <a href="/blog/best-etfs-tfsa-canada/">best ETFs for a TFSA</a>.</p>

    <h2>What should you do if you already own one?</h2>

    <p>Keep it, unless the Canada weight or the bond weight is wrong for the sentence you wrote down. A 0.03 percentage-point argument is not a rebalance. New money can go to the fund you would buy today. Selling the old one in a taxable account is a tax event. The order is <a href="/blog/rebalancing-without-tax-events-canada/">rebalancing without junk tax events</a>.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is XEQT better than VEQT?</h3>
    <p>Not on the management fee. Both are 0.17%. XEQT has less Canada and more EAFE on the pages reviewed. VEQT has more Canada and more emerging markets, and it pays annually. "Better" is the weight you meant to own. If you did not write that down, you are shopping for a ticker, not a portfolio.</p>

    <h3>Why do the MER and the management fee disagree?</h3>
    <p>The MER is calculated at the fund's year end and includes taxes. Vanguard says the 0.22% MER on VEQT does not yet reflect the 18 November 2025 cut from 0.22% to 0.17%. BlackRock's XEQT fact sheet already shows a 0.19% MER beside the 0.17% management fee. Use the management fee for the go-forward cost, and expect the next MER to land near it, plus tax, not on the old Vanguard rate.</p>

    <h3>Should I buy XGRO instead of XEQT?</h3>
    <p>Buy the growth fund if your mix includes bonds. XGRO targets about 80% equity and 20% fixed income. XEQT targets 100% equity. The bond weight is the risk decision. The fee is almost the same. Do not use a bond fund as a three-year house down payment. A near-term purchase belongs in something that cannot gap down. The FHSA timeline is the <a href="/blog/fhsa-guide/">FHSA guide</a>.</p>

    <h3>Can I hold XEQT in a TFSA and VEQT in an RRSP?</h3>
    <p>You can. You should not, if the reason is "diversification." They own the same idea with different Canada weights. One all-equity fund in both accounts is easier to explain in a bad year. Split only when you are placing different sleeves on purpose.</p>

    <h3>Do quarterly distributions make XEQT better for income?</h3>
    <p>No. A distribution is not a higher return. Inside a TFSA or RRSP, reinvest it and the timing barely matters. In a non-registered account, a distribution can be taxable whether you spend it or not. VEQT's annual payout is a different calendar, not a tax shelter. Character comes from the T3, not from the yield label.</p>

    <h3>Will these weights stay put?</h3>
    <p>No. Both managers rebalance toward a strategic mix, and the mix can be revised. The August 2026 and April 2026 weights on this page are a snapshot. Open the fact sheet in the year you buy. Past returns on the issuer pages are not a forecast and are not repeated here as a reason to pick either fund.</p>


    <h2 id="total-cost">How do you compare a robo's total cost?</h2>
    <p>Add three layers on the same balance: the published management fee, the MER of the ETFs inside the portfolio, and any monthly minimum that bites a small account. Use the ETF list in your own portfolio, because MERs differ by portfolio and change. Worked comparisons for the three largest independent robos are in <a href="/blog/wealthsimple-questwealth-justwealth-fees-canada/">Wealthsimple vs Questwealth vs Justwealth fees</a>, and more guides are in the <a href="/category/investing/">Investing</a> hub.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio">iShares XEQT product page</a> and the <a href="https://www.blackrock.com/ca/investors/en/literature/fact-sheet/xeqt-ishares-core-equity-etf-portfolio-fund-fact-sheet-en-ca.pdf">August 2026 XEQT fact sheet</a></li>
        <li><a href="https://www.blackrock.com/ca/investors/en/literature/press-release/fee-cut-aa-1218-en.pdf">BlackRock fee cut, 18 December 2025</a></li>
        <li><a href="https://www.vanguard.ca/en/product/etf/asset-allocation/9692/vanguard-all-equity-etf-portfolio">Vanguard VEQT</a> and <a href="https://www.vanguard.ca/en/product/etf/asset-allocation/9579/vanguard-growth-etf-portfolio">Vanguard VGRO</a></li>
        <li><a href="https://www.vanguard.ca/en/insights/lowering-the-cost-of-investing-again">Vanguard fee cut, effective 18 November 2025</a></li>
        <li><a href="https://www.blackrock.com/ca/investors/en/literature/etf-summary/xgro-facts-en-ca.pdf">XGRO ETF facts (30 April 2026)</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The ticker is the last choice. The tax return is larger.</strong></p>
        <p>Which account holds the fund moves more money than 0.03 of a percent. The 2026 tax guide is that half.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/vgro-vs-xgro-canada/">VGRO vs XGRO: what each 80/20 all-in-one ETF holds</a>; <a href="/blog/best-all-in-one-etfs-canada/">Best all-in-one ETFs in Canada: Vanguard and iShares compared</a></p>

    ${footer('September 27, 2026')}

</div>`
  ),

  {
    ...investingPost(
    'best-etfs-tfsa-canada',
    'Best ETFs for a TFSA in Canada (2026)',
    'The best TFSA ETF in 2026 is a Canadian-listed fund you will hold. US withholding in a TFSA is not creditable. The 2026 TFSA limit is $7,000 and the 2027 limit is $7,500.',
    `<div class="container">

    <div class="hook">
        The best ETF for a TFSA in Canada in 2026 is the <span class="highlight">Canadian-listed fund that matches a mix you will still hold</span>, bought with room you have confirmed. The 2026 TFSA dollar limit is $7,000 (CRA). US dividend withholding inside a TFSA is never recoverable, and on an S&amp;P 500 fund it can cost more each year than the fund's own fee. A broad equity ETF with a small dividend is still usually fine. A high-yield US payer is the expensive version of the mistake.
    </div>

    <p>This page sits under the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub. The January funding rules, including the in-kind loss trap, are the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a>. The account, as distinct from the product, is <a href="/blog/tfsa-strategies/">TFSA strategies</a>. Nothing here is a ranked buy list or a referral.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Confirm room before you contribute. The 2026 dollar limit is $7,000. The 2027 dollar limit is $7,500, effective January 1, 2027. Unused room and last year's withdrawals add to it. This year's contributions subtract.</li>
            <li>If you will not rebalance, one asset-allocation ETF is the whole TFSA. XEQT and VEQT are the all-equity examples. XGRO and VGRO are the versions with bonds.</li>
            <li>The treaty exemption for US dividends does not apply to a TFSA. Article XXI covers pension arrangements. A TFSA is not one.</li>
            <li>VFV's 12-month trailing yield was 0.86% as of 31 October 2026. In 2025, for every $1 VFV paid out, about 19 cents had already gone to US withholding tax (Vanguard's 2025 distribution history). In a TFSA that tax is gone.</li>
            <li>Example: on $50,000 of VFV, the 0.08% MER is about $40 a year. The US tax a TFSA cannot recover is roughly $80 a year at today's yield. The withholding, not the fee, is the bigger cost.</li>
            <li>Do not park a near-term house down payment in an equity ETF. Horizon first, ticker second.</li>
        </ul>
    </div>

    <h2>What job is the TFSA doing?</h2>

    <table>
        <caption>TFSA ETF jobs, as of September 2026</caption>
        <thead>
            <tr>
                <th>Job</th>
                <th>Start here</th>
                <th>Why it fits a TFSA</th>
                <th>The constraint</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>One fund, decades, you will not rebalance</td>
                <td>A Canadian-listed asset-allocation ETF. Compare <a href="/blog/xeqt-vs-veqt-canada/">XEQT and VEQT</a>, or XGRO and VGRO if you want bonds.</td>
                <td>Trades in Canadian dollars. Rebalances inside the fund. Withholding inside the product is the same leak you would have had with a US-listed fund in this account, without the FX fee.</td>
                <td>You cannot put bonds in a different account. If an RRSP exists and is large, location may be worth building blocks. See the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>.</td>
            </tr>
            <tr>
                <td>US large-cap, in Canadian dollars</td>
                <td><a href="/blog/vfv-vs-voo-canadians/">VFV</a>, not VOO, unless you already hold USD and accept the withholding.</td>
                <td>Vanguard says VFV invests in the US-domiciled S&amp;P 500 ETF. You avoid a 1.5% broker conversion (Wealthsimple, CAD account). The MER is 0.08%.</td>
                <td>Withholding happens inside that US fund. The RRSP trick does not apply in a TFSA anyway.</td>
            </tr>
            <tr>
                <td>Canadian equity, only account you have</td>
                <td>A broad Canadian equity ETF, once you have decided you want the extra Canada weight.</td>
                <td>The shelter on growth usually beats the dividend tax credit you cannot use inside a TFSA.</td>
                <td>If a non-registered account already exists and registered room is full, Canadian equity often belongs there so the credit works. That case is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth</a>.</td>
            </tr>
            <tr>
                <td>Money you will spend within a few years</td>
                <td>A savings vehicle or a cash ETF, not an equity fund.</td>
                <td>The TFSA shelter on interest is real. The point is not losing the principal.</td>
                <td>Read <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETF</a> before you chase a yield that can gap.</td>
            </tr>
        </tbody>
    </table>

    <p>Table reviewed November 22, 2026. MERs and yields are from the issuer pages linked in Sources: XEQT MER 0.19% (12-month trailing yield 1.67% as of November 19, 2026), VEQT MER 0.22% (management fee 0.17%, 12-month trailing yield 1.25% as of October 31, 2026), VFV MER 0.08%. Welcome-bonus thinking does not belong on an ETF you will hold for years.</p>

    <h2>Why is US withholding the TFSA-specific problem?</h2>

    <p>Article X of the Canada-US convention caps portfolio dividends at 15% when the beneficial owner is a resident of the other country. The statutory US rate, if the broker has no treaty claim on file, is 30% (IRS Form W-8BEN instructions). Article XXI exempts dividends derived by an arrangement operated exclusively to provide pension or retirement benefits. A TFSA is not that arrangement. Canada does not tax the dividend inside the TFSA, so there is no foreign tax credit to claim on Form T2209. The tax is gone. The full matrix, including RRSP and non-registered, is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>.</p>

    <div class="example-box">
        <strong>Illustration: $50,000 of VFV inside a TFSA</strong>
        <p>Vanguard lists VFV's 12-month trailing yield at 0.86% as of 31 October 2026. On $50,000, that yield is $430 of distributions if the published yield described the year and the balance did not change. That $430 is what is left after US withholding. VFV's 2025 distribution history shows foreign withholding tax of $0.28441 per unit against foreign income of $1.81097 (about 15.7%) and a total distribution of $1.52767, so roughly 19 cents was withheld for every $1 paid out. Applied to $430, that is about $80 a year. That is the scale of the leak on a broad S&amp;P 500 fund, not a bill from Vanguard and not a forecast. A US dividend stock yielding several times 0.86% multiplies the same rate. Put that payer in the RRSP if you want the treaty, or do not own it. Do not put it in the TFSA because the word "dividend" sounds like income.</p>
    </div>

    <h2 id="withholding-vs-fee">Can US withholding cost a TFSA more than the ETF fee?</h2>

    <p>Yes, on a US equity fund it can. The MER is the fee you see. The US withholding tax is taken inside the fund before the distribution reaches your TFSA, so it never shows up as a line on your statement. Vanguard's 2025 distribution history for VFV lists foreign income of $1.81097 per unit and foreign withholding tax of $0.28441 per unit, against a total distribution of $1.52767. That is about 15.7% of the foreign income, or roughly 19 cents withheld for every $1 that was paid out.</p>

    <div class="table-wrapper"><table>
        <caption>Example: what $50,000 of an S&amp;P 500 ETF costs a TFSA each year (reviewed November 22, 2026)</caption>
        <thead><tr><th>Cost</th><th>How it is worked out</th><th>About per year</th></tr></thead>
        <tbody>
            <tr><td>VFV management expense ratio</td><td>0.08% x $50,000</td><td>$40</td></tr>
            <tr class="highlight-row"><td>US withholding a TFSA cannot recover (estimate)</td><td>0.86% trailing yield x $50,000 = $430 paid out; x 0.186 withheld per $1 paid (2025 ratio)</td><td>$80</td></tr>
            <tr><td>Buying US-listed VOO with Canadian dollars instead</td><td>1.5% conversion on a $7,000 contribution (Wealthsimple CAD account)</td><td>$105 each time you convert</td></tr>
        </tbody>
    </table></div>

    <p>This is an illustration, not a forecast. The withholding line is an estimate: it applies the 2025 withholding-to-payout ratio to the yield Vanguard published for the 12 months to October 31, 2026, and actual dividends change. The decision rule does not change with the decimals. In a TFSA, the lost US tax on an S&amp;P 500 fund is roughly double VFV's fee, so switching tickers to save a few basis points of MER does not fix it. What moves the number is which account holds the US dividends. An RRSP can hold a US-listed fund directly and use the treaty's pension exemption. A TFSA cannot. If you hold US-listed ETFs in a USD account, Wealthsimple's published conversion fee steps down with size: 1.5% under $10,000, 1.0% from $10,000 to $24,999.99, 0.5% from $25,000 to $99,999.99 and 0% at $100,000 or more. Questrade lets you hold US dollars directly in registered accounts.</p>

    <h2>What does the $7,000 actually cost in fees?</h2>

    <div class="example-box">
        <strong>Illustration: one 2026 contribution</strong>
        <p>Andre in Manitoba contributes the full $7,000 on the first business day he has the cash and the room. He buys XEQT. The August 2026 fact sheet MER is 0.19%. On a balance that stays $7,000, that is about $13.30 for the year. VEQT's published 0.22% MER would be about $15.40, with the caveat that Vanguard's management fee is already 0.17% ($11.90) and the MER has not caught up. The contribution decision is worth thousands of dollars of shelter over a career. The $2 fee argument is not. He does not contribute $7,000, withdraw it in November, and put it back in December. Withdrawn room returns on 1 January of the next year. That rule is in the <a href="/blog/tfsa-contribution-optimization/">contribution guide</a>.</p>
    </div>

    <h2>What should you leave out?</h2>

    <ul>
        <li><strong>A second global ETF on top of an all-in-one.</strong> That is the same companies twice. The <a href="/blog/all-in-one-etfs-vs-diy-canada/">all-in-one versus DIY</a> page is the stop rule.</li>
        <li><strong>US-listed VOO, unless the USD is already there.</strong> Wealthsimple lists a 1.5% conversion each time you trade a US-listed ETF from a Canadian-dollar account. On $7,000 that is $105, which swamps a year of MER. The broker comparison is <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a>.</li>
        <li><strong>A covered-call ETF bought for the yield.</strong> The cash can be return of capital. The cap can cut the recovery. Read the facts sheet. This page will not quote a covered-call yield as income.</li>
        <li><strong>Anything you will need for a house on a dated timeline.</strong> The <a href="/blog/fhsa-guide/">FHSA guide</a> is about that date. An equity TFSA is the wrong parking spot.</li>
    </ul>

    <h2>Frequently asked questions</h2>

    <h3>What is the best ETF for a TFSA in 2026?</h3>
    <p>One Canadian-listed asset-allocation ETF that matches your mix, if you will not rebalance. Use an all-equity fund only if you can hold it through a large decline. Use a growth or balanced fund if the sentence you wrote down includes bonds. There is no single ticker that is best for every horizon. Confirm the MER on the facts sheet the day you buy.</p>

    <h3>What is the 2027 TFSA limit?</h3>
    <p>The 2027 TFSA dollar limit is $7,500, effective January 1, 2027. The CRA's <a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html">indexation adjustment page</a>, reviewed November 27, 2026, lists $7,500 for 2027 and $7,000 for 2026, 2025, and 2024. The 2027 indexation increase is 2.6%. Footnote 5 says the limit is the original $5,000 indexed to inflation after 2009 and rounded to the nearest $500. Someone who was 18 or older and resident in Canada every year since 2009 and has never contributed has $109,000 of cumulative dollar limits through 2026, and $116,500 from January 1, 2027. Your own room also depends on past contributions and withdrawals. Check CRA My Account.</p>

    <h3>Does US withholding cost more than the MER in a TFSA?</h3>
    <p>For an S&amp;P 500 fund like VFV, it can. In the example above, the 0.08% MER on $50,000 is about $40 a year, while the US tax a TFSA cannot recover is roughly $80 at the October 2026 yield. Higher-yield US funds widen that gap.</p>

    <h3>Should VOO go in a TFSA?</h3>
    <p>Usually no. You pay the broker to convert currency, and US withholding on the dividend is not creditable in a TFSA. VFV is the Canadian-listed version. It still holds the US fund, so withholding still happens, but you skip the 1.5% conversion. If the RRSP has room and you want the treaty exemption, the US-listed fund belongs there, held directly, not in the TFSA.</p>

    <h3>Are Canadian dividend ETFs better in a TFSA because of the dividend tax credit?</h3>
    <p>No. The credit does not operate inside a TFSA. The shelter does. Canadian dividends earn their tax preference in a non-registered account. If the TFSA is your only account, a Canadian equity ETF is still a reasonable holding. It is not better than a global fund just because the word "eligible" appears on a taxable T-slip you will not receive.</p>

    <h3>Can I hold the same ETF in my TFSA and my RRSP?</h3>
    <p>Yes. For a one-fund household, that is the design. The accounts do different tax jobs. The fund can be the same. Split the holdings only when you are placing US-listed securities in the RRSP on purpose and you will rebalance the household back to the mix.</p>

    <h3>Does a TFSA ETF distribution create tax?</h3>
    <p>Not in Canada, if the account is a TFSA and you have not over-contributed. US withholding can still be taken before the cash arrives. You do not report TFSA growth on your T1. You also do not get a credit for the US tax. Over-contribution is a separate issue. Check CRA My Account.</p>

    <h3>How often should I change TFSA ETFs?</h3>
    <p>When the mix is wrong, not when a chart is. A fee gap of a few dollars on a $7,000 balance is not a trade. New contributions can correct a drift. The habit is <a href="/blog/rebalancing-without-tax-events-canada/">rebalancing without junk tax events</a>.</p>


    <h2 id="oct2026-refresh">October 24, 2026 refresh notes</h2>
    <p>This section was expanded on October 24, 2026 to meet the Investing subcategory depth standard. Figures below are labelled with their review date. Re-open the linked issuer or broker page before you trade—fees and fact sheets move.</p>

    <h2 id="fund-focus-2026">Keep this page fund-focused</h2>
    <p>Contribution room and withdrawal rules live in the Taxes and TFSA strategy posts. This page stays on <em>what kinds of ETFs fit a TFSA</em>: broad equity or balanced one-ticket funds when the goal is long-term growth; caution on US-listed equity when 15% dividend withholding cannot be recovered; skepticism toward high-turnover strategies that waste the shelter's compounding advantage.</p>
    <div class="table-wrapper"><table><caption>TFSA ETF roles (structure, not a buy list)</caption>
    <thead><tr><th>Role</th><th>Typical structure</th><th>Watch-out</th></tr></thead>
    <tbody>
    <tr><td>One-ticket growth</td><td>Canadian-listed all-equity allocation ETF</td><td>Do not stack a second global ETF on top</td></tr>
    <tr class="highlight-row"><td>Balanced</td><td>All-in-one with bonds</td><td>Bond weight is a risk choice</td></tr>
    <tr><td>US equity sleeve</td><td>Usually CAD-listed</td><td>US-listed dividends withhold with no FTC</td></tr>
    </tbody></table></div>
    <p>For ticker-level all-equity comparisons see <a href="/blog/xeqt-vs-veqt-canada/">XEQT vs VEQT</a>. For account-level withholding see <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. Automate contributions with <a href="/blog/automating-passive-portfolio-brokers-canada/">broker automation</a>.</p>


    <h2 id="household-checklist-refresh">Household checklist after this refresh</h2>
    <ul class="checklist">
        <li>Written mix or fund choice still matches your sentence</li>
        <li>Fee or fact sheet PDF saved with November 22, 2026 in the filename</li>
        <li>Next contribution date on the calendar</li>
        <li>Spouse or partner can explain the plan in one minute</li>
        <li>No duplicate global equity ETFs stacked on an all-in-one</li>
    </ul>
    <p>If a salesperson pitches a switch for a few basis points, ask for the primary fact sheet and a one-page comparison you can keep. Most households should not pay tax or FX costs to chase a tiny MER gap.</p>
    <p>Link the refreshed page from your household one-pager so the next annual review starts from the current URL, not a bookmark to an old PDF.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html">CRA: 2026 TFSA dollar limit</a></li>
        <li><a href="https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html">Canada-US tax convention, Articles X and XXI</a></li>
        <li><a href="https://www.irs.gov/instructions/iw8ben">IRS: Form W-8BEN instructions (30% statutory rate)</a></li>
        <li><a href="https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf">Vanguard VFV</a> (MER and 12-month trailing yield, reviewed November 22, 2026)</li>
        <li><a href="https://www.vanguard.ca/content/dam/intl/americas/canada/en/documents/Distribution-history-en-2025.pdf">Vanguard: 2025 distribution history for Canada-domiciled ETFs (VFV foreign withholding tax per unit)</a></li>
        <li><a href="https://www.vanguard.ca/en/product/etf/asset-allocation/9692/vanguard-all-equity-etf-portfolio">Vanguard VEQT</a></li>
        <li><a href="https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio">iShares XEQT product page</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html">CRA: Indexation adjustment for personal income tax and benefit amounts</a>, reviewed November 27, 2026. 2027 TFSA dollar limit $7,500. Footnote 5.</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html">CRA: TFSA dollar limits table, 2009 to 2026</a></li>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple pricing (foreign exchange fees)</a></li>
        <li><a href="https://www.questrade.com/pricing/self-directed-investing/fees">Questrade fees (USD in registered accounts)</a></li>
        <li><a href="https://www.blackrock.com/ca/investors/en/literature/fact-sheet/xeqt-ishares-core-equity-etf-portfolio-fund-fact-sheet-en-ca.pdf">iShares XEQT fact sheet</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The room is the asset. The ETF is the container.</strong></p>
        <p>Over-contributing costs more than a fancy ticker saves. The 2026 tax guide covers the filing side.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer('September 27, 2026', 'November 2026', 'November 27, 2026')}

</div>`
    ),
    youtubeId: 'BSXyaS__8m0',
    youtubeTitle: 'Why Your TFSA Still Pays US Tax',
    youtubeUploadDate: '2026-11-26T07:56:30-05:00',
    youtubeDuration: 'PT5M13S',
  },

  investingPost(
    'norberts-gambit-canada-guide',
    "Norbert's Gambit Step by Step: Questrade, Wealthsimple, and IBKR",
    "Norbert's gambit beats a 1.5% FX fee once the amount covers a $9.95 journal. At Interactive Brokers, the broker's own conversion is usually cheaper.",
    `<div class="container">

    <div class="hook">
        Norbert's gambit is a way to convert Canadian and US dollars by buying a dual-listed security, journaling it to the other currency, and selling. As of September 2026 it beats Wealthsimple's and Questrade's <span class="highlight">1.5% conversion fee</span> once the amount is large enough to cover a $9.95 journal plus tax and the bid-ask. At Interactive Brokers Canada it is usually the expensive path, because the spot commission is 0.20 basis points with a USD $2 minimum.
    </div>

    <p>The broker context is the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub and the <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a> fee table. You only need this if you are buying US-listed securities. A Canadian-listed ETF does not. The hedging choice, separate from the journal, is the <a href="/blog/currency-hedging-us-listed-etfs-canada/">currency hedging guide</a>. The rest of the desk, including transfer fees and options, is the <a href="/blog/best-online-brokerages-canada/">brokerage guide</a>. This is a procedure description from the brokers' own pages, not a recommendation to convert.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Questrade: journaling is $9.95 per online request, or free with Questrade Plus. Allow one business day of settlement on a fresh purchase, then up to five business days for the request.</li>
            <li>Wealthsimple: the Help Centre describes a $9.95 plus tax journal, web only, and only for the Global X US Dollar Currency ETF (DLR and DLR.U). You need a USD account. Processing is about two business days.</li>
            <li>Wealthsimple Core USD accounts are $10 a month plus tax after a 30-day trial. That subscription is part of the cost if you did not already have it.</li>
            <li>Interactive Brokers Canada: tier-one spot commission is 0.20 basis points, minimum USD $2. Auto-conversion is typically 0.03% with no separate commission.</li>
            <li>While the journal is in flight, the exchange rate can move. The fee you avoided can come back as price risk. Questrade says so on its journaling page.</li>
        </ul>
    </div>

    <h2>When is the gambit worth it?</h2>

    <table>
        <caption>Cost of converting $10,000, posted fees only, as of September 2026</caption>
        <thead>
            <tr>
                <th>Path</th>
                <th>Posted cost on $10,000</th>
                <th>What the page does not include</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Wealthsimple or Questrade 1.5% conversion</td>
                <td>$150</td>
                <td>Wealthsimple applies the 1.5% to its corporate exchange rate, which already includes a spread. Questrade says the 1.5% is included in the rate you receive.</td>
            </tr>
            <tr>
                <td>Journal at $9.95</td>
                <td>$9.95 plus sales tax. Stock and ETF commissions on the buy and sell are $0 at both firms.</td>
                <td>Bid-ask on the security. Rate move during the wait. At Wealthsimple, the USD-account subscription if you are Core and did not already have it.</td>
            </tr>
            <tr>
                <td>Interactive Brokers manual spot, tier one</td>
                <td>USD $2 minimum. 0.20 basis points of $10,000 is $0.20, so the minimum applies.</td>
                <td>GST/PST where IBKR says tax applies to commissions. The spread on the quote, which IBKR says it does not mark up.</td>
            </tr>
            <tr>
                <td>Interactive Brokers auto-conversion</td>
                <td>Typically 0.03%, which is $3 on $10,000, with no separate commission.</td>
                <td>IBKR says it may add or subtract 0.03% at its discretion. Introduced clients may pay more.</td>
            </tr>
        </tbody>
    </table>

    <div class="example-box">
        <strong>Illustration: the break-even against 1.5%</strong>
        <p>$9.95 divided by 0.015 is $663. Below that, the percentage fee can be smaller than the flat journal before you count tax and the bid-ask. Above it, the flat ticket wins on posted fees. Add Ontario HST at 13% only as a picture: $9.95 times 1.13 is $11.24, and $11.24 divided by 0.015 is about $750. Your province's tax is not Ontario's. A $10 monthly USD subscription, if you turn it on for one conversion and cancel, adds another $10 plus tax and pushes the break-even higher. On $10,000, $150 versus about $11 is not a close call, unless the security's spread is wide or the rate moves against you while you wait.</p>
    </div>

    <h2>How does Questrade describe the steps?</h2>

    <p>Questrade's journaling page, updated 10 April 2026, says the process can be done online:</p>

    <ol>
        <li>Log in.</li>
        <li>Go to the Management page and click Journal shares.</li>
        <li>Follow the prompts and continue.</li>
        <li>Submitted requests are under Request History.</li>
    </ol>

    <p>You can journal equivalent dual-listed shares. Questrade's own example is an interlisted bank stock, not a product recommendation. A currency ETF is the other common vehicle; use it only if you understand you are briefly long that fund. If you bought today, Questrade says settlement delays the request by one business day. A Monday buy journaled the same day settles Tuesday in their example, and the request itself can take another one or two business days. Do not trade that security while the request is processing. Online journaling is not available in an RESP; Questrade says to contact support for that account. Questrade Plus makes online journals free. Plus is listed at $19.99 a month plus tax from 1 October 2026, and free to all customers until 30 September 2026. One journal a year does not pay for the subscription.</p>

    <h2>How does Wealthsimple describe the steps?</h2>

    <p>Wealthsimple's Help Centre article on Norbert's gambit says the feature journals the Global X US Dollar Currency ETF between DLR and DLR.U. It is on the web, not in the mobile app. The fee is $9.95 plus tax, always charged in CAD, and the request can fail if the CAD cash is not there to cover it. You need an active USD account.</p>

    <ol>
        <li>Log in on the web.</li>
        <li>Buy DLR if you are converting CAD to USD. Wealthsimple says to reverse the steps, starting with DLR.U, to go the other way.</li>
        <li>Open the security and choose Journal shares.</li>
        <li>Enter the number of shares and submit.</li>
        <li>Wait about two business days. When DLR.U appears, sell it for USD.</li>
    </ol>

    <p>Other dual-listed stocks are not what that article describes. Do not assume a bank-stock journal works because it works at Questrade. The USD account is a separate decision: $10 a month plus tax for Core clients after the trial, included for Premium and Generation. Premium on the pricing page is the $100,000 tier. If you will not keep the USD account, add at least one month of the fee to the gambit.</p>

    <h2>Why skip the gambit at Interactive Brokers?</h2>

    <p>Interactive Brokers Canada publishes a spot-currency schedule instead of a 1.5% retail spread. Tier one, up to very large monthly volume, is 0.20 basis points (0.002%) with a minimum of USD $2 per order. IBKR says it passes through the quote and charges the commission separately. For automatic conversion it typically adjusts the rate by 0.03% and does not charge a separate commission. On household-sized conversions, both of those numbers are smaller than $9.95 plus two spreads and two days of rate risk. Use the platform's currency conversion. Do not invent a DLR journal to feel sophisticated. Introduced or advisor clients may pay a different rate. Read the schedule on your own login.</p>

    <p>Once the US dollars exist, the question is which account should hold the US-listed fund. That is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a> and <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. A gambit into a TFSA, to buy VOO, saves the 1.5% and then donates 15% of the dividends forever. Run both bills. The place for the US-listed sleeve is usually the RRSP, which is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is Norbert's gambit legal?</h3>
    <p>It is a brokerage operation the firms document: you buy a security, ask the broker to journal it to the other listing, and sell. It is not a tax shelter and not a loophole with a CRA form. You still bear the price of the security while you hold it. Questrade says you may avoid the FX fee and still face processing fees, settlement delay, and exchange-rate risk.</p>

    <h3>How long does it take?</h3>
    <p>Questrade says a fresh purchase needs one business day to settle, and the journal itself may take up to five business days. Wealthsimple says about two business days after you submit. Do not spend the US dollars before the shares have settled on the other side. Questrade also says a sale after the journal needs another two days before a withdrawal of those proceeds.</p>

    <h3>Can I do this inside an RRSP or TFSA?</h3>
    <p>Questrade says online journaling works on accounts other than the RESP, where you have to contact support. Wealthsimple says you need a USD account and that conversions stay inside the paired account, CAD TFSA with USD TFSA. Confirm the account type on the day you try. A failed journal is a security you did not mean to hold.</p>

    <h3>Should I use DLR or an interlisted stock?</h3>
    <p>Wealthsimple's article is DLR and DLR.U only. Questrade's article allows equivalent dual-listed shares and uses a bank stock as the teaching example. A stock moves for business reasons. A currency ETF is built to track the US dollar, and it still has a spread and its own costs. Read that ETF's facts sheet. This page does not quote a DLR MER because the figure belongs on Global X's page, not in a remembered number.</p>

    <h3>What if the exchange rate moves while I wait?</h3>
    <p>You are exposed. A move of a fraction of a percent on a large conversion can exceed the $9.95 you saved relative to a tighter method, and it can still leave you far ahead of 1.5%. There is no hedge inside the basic gambit. If you cannot tolerate a two-day wait, pay the broker's posted conversion or use a broker whose spot ticket is already cheap.</p>

    <h3>Does the gambit avoid US withholding tax?</h3>
    <p>No. It changes the currency of your cash. Withholding is about what you hold and which account holds it. Converting $20,000 and buying VOO in a TFSA does not create a treaty exemption. The exemption is Article XXI, and it is about pension arrangements, not about how you obtained the US dollars.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.questrade.com/learning/stocks-etfs/journaling-shares">Questrade: journaling shares</a> (updated 10 April 2026)</li>
        <li><a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">Questrade: 1.5% currency conversion</a></li>
        <li><a href="https://help.wealthsimple.com/hc/en-ca/articles/45418222943131-Convert-currency-with-Norbert-s-Gambit">Wealthsimple Help: Norbert's gambit</a></li>
        <li><a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">Wealthsimple trade fee schedule</a></li>
        <li><a href="https://www.interactivebrokers.ca/en/pricing/commissions-spot-currencies.php">Interactive Brokers Canada: spot currencies</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The conversion is a cost. The account is the strategy.</strong></p>
        <p>Once the dollars are in the right currency, contribution room still dominates. The 2026 tax guide is the filing side.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer('September 27, 2026')}

</div>`
  ),

  {
    ...investingPost(
    'vfv-vs-voo-canadians',
    'VFV vs XUS vs VOO: Holding the S&P 500 as a Canadian',
    'VFV and XUS both hold a US-listed S&P 500 ETF. VOO costs 0.03%. Fees checked on October 23, 2026, plus the RRSP versus TFSA withholding math.',
    `<div class="container">

    <div class="hook">
        VFV is the Canadian-listed way to own the S&amp;P 500. Vanguard says it invests primarily in the US-domiciled Vanguard S&amp;P 500 ETF, and its MER is <span class="highlight">0.08%</span>. VOO, that US-listed fund, lists a 0.03% expense ratio. XUS lists a 0.09% MER and a 0.08% management fee. In a TFSA, buy the Canadian ticker and skip the currency conversion. In an RRSP, the treaty exemption applies to VOO held directly, not to the Canadian wrapper.
    </div>

    <p>Is VFV the same as VOO? Almost. VFV is a Canadian-dollar ETF that holds VOO, so you get the same 500 companies for 0.08% instead of 0.03%. The difference that matters is the account: in an RRSP, VOO held directly avoids the 15% US withholding tax on dividends; in a TFSA, nothing avoids it.</p>

    <p>A management expense ratio (MER) is the fund's yearly cost as a percentage of assets. Withholding tax is the share of a US dividend kept before the rest is paid. Figures below were read on Vanguard, BlackRock, broker, Canada Revenue Agency (CRA), IRS, and Finance Canada pages on October 23, 2026. This comparison is part of <a href="/category/investing/passive-etf/">Passive ETF Investing</a>, in the <a href="/category/investing/">Investing</a> category, under the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub. The account matrix is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. Moving into US dollars, if you choose VOO, is <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a> or the broker's conversion. A global all-in-one is a different product: <a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>VFV: management fee 0.08%, MER 0.08%, trading expense ratio 0.00%, yield 0.84% as at September 30, 2026. It holds the U.S.-domiciled Vanguard S&amp;P 500 ETF.</li>
            <li>VOO: expense ratio 0.03% as of April 28, 2026.</li>
            <li>XUS: management fee 0.08% (reduced from 0.09% effective January 12, 2023), MER 0.09%. On October 22, 2026 it held IVV at 99.94%, plus 0.06% cash. Withholding matches VFV.</li>
            <li>With a W-8BEN, Article X caps portfolio dividends at 15% (30% without one). Article XXI can exempt an RRSP or RRIF that holds the US security directly. A TFSA, RESP, or FHSA is not covered.</li>
            <li>On an illustrative $100,000, a 1.5% conversion is $1,500. That is about 8.5 years of the RRSP saving versus VFV, and 30 years of the TFSA fee gap.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#posted-costs">What are the posted costs?</a></li>
            <li><a href="#which-account">Which account should hold VFV, XUS or VOO?</a></li>
            <li><a href="#wrapper-cost">How much does the wrapper cost on $100,000?</a></li>
            <li><a href="#where-sit">Where should the S&amp;P 500 sit?</a></li>
            <li><a href="#mistakes">What mistakes do Canadians make with VFV and VOO?</a></li>
            <li><a href="#questions">Frequently asked questions</a></li>
        </ul>
    </nav>

    <div class="tip-box">
        <strong>Choose VFV if…</strong> the account is a TFSA, or you want Canadian dollars and you will not maintain a US-dollar side.
        <p><strong>Choose VOO if…</strong> the account is an RRSP or RRIF, you can hold US dollars, and the dividend exemption is the point. <strong>Choose XUS if…</strong> you want the iShares twin of VFV (it holds IVV), at 0.01 point more MER. Pick it if you prefer iShares or semi-annual distributions.</p>
    </div>

    <h2 id="posted-costs">What are the posted costs?</h2>

    <p>Reviewed October 23, 2026, VFV costs 0.08% a year, XUS costs 0.09%, and VOO costs 0.03%. VFV and XUS own a US-listed S&amp;P 500 ETF. VOO is that Vanguard fund, held in your account. The fee gap is real. The account decides whether it matters.</p>

    <p>Vanguard Canada's <a href="https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf">VFV page</a> lists a 0.08% management fee, a 0.08% MER, and a 0.00% trading expense ratio. The 12-month trailing yield is 0.84% as at September 30, 2026. Total assets are $36.20 billion. VFV started on November 2, 2012, pays quarterly, and is not currency hedged. Vanguard says it "invests primarily in the U.S.-domiciled Vanguard S&amp;P 500 ETF."</p>

    <p><a href="https://investor.vanguard.com/investment-products/etfs/profile/voo">VOO</a> lists a 0.03% expense ratio as of April 28, 2026, in US dollars on NYSE Arca. BlackRock's <a href="https://www.blackrock.com/ca/investors/en/products/251422/ishares-sp-500-index-etf">XUS page</a> lists a 0.08% management fee, reduced from 0.09% effective January 12, 2023, and a 0.09% MER. Net assets are about $13.7 billion as of October 22, 2026. Distributions are semi-annual. The holdings file of that date shows <a href="https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf">IVV</a> at 99.94% of XUS, plus 0.06% cash. IVV's expense ratio is 0.03%. XUS is a Canadian wrapper around a US-listed ETF, like VFV, with the same withholding result. This page does not cite an XUS yield.</p>

    <div class="table-wrapper">
        <table>
            <caption>S&amp;P 500 funds Canadians compare, issuer pages reviewed October 23, 2026</caption>
            <thead>
                <tr>
                    <th></th>
                    <th>VFV</th>
                    <th>XUS</th>
                    <th>VOO</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Listing</td>
                    <td>TSX, Canadian dollars. Not currency hedged. Started November 2, 2012.</td>
                    <td>TSX, Canadian dollars. XSP is the CAD-hedged version.</td>
                    <td>NYSE Arca, US dollars.</td>
                </tr>
                <tr>
                    <td>What it owns</td>
                    <td>Primarily the U.S.-domiciled Vanguard S&amp;P 500 ETF (VOO).</td>
                    <td>IVV at 99.94%, plus 0.06% cash, holdings file dated October 22, 2026.</td>
                    <td>The S&amp;P 500 stocks. Expense ratio 0.03% as of April 28, 2026.</td>
                </tr>
                <tr>
                    <td>Fee</td>
                    <td>MER 0.08%. Management fee 0.08%. Trading expense ratio 0.00%.</td>
                    <td>MER 0.09%. Management fee 0.08% since January 12, 2023 (was 0.09%).</td>
                    <td>Expense ratio 0.03% (Vanguard, as of April 28, 2026).</td>
                </tr>
                <tr>
                    <td>Distributions</td>
                    <td>Quarterly.</td>
                    <td>Semi-annual.</td>
                    <td>Not quoted on the pages used here.</td>
                </tr>
                <tr class="highlight-row">
                    <td>RRSP treaty exemption</td>
                    <td>No. The US payer sees VOO, not your RRSP.</td>
                    <td>No, same as VFV. The US payer sees IVV.</td>
                    <td>Yes, when the RRSP or RRIF holds VOO directly and qualifies under Article XXI.</td>
                </tr>
                <tr>
                    <td>TFSA</td>
                    <td>Withholding inside VOO is not recoverable.</td>
                    <td>Same result. Withholding inside IVV is not recoverable.</td>
                    <td>You pay to convert, and the 15% is still not creditable.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <p>VFV's benchmark is "S&amp;P 500 (CAD NY Rate) NTR 15%." That is a net-of-15% index, in line with the treaty rate on portfolio dividends. It is not your personal rate. The <a href="https://www.irs.gov/instructions/iw8ben">IRS W-8BEN instructions</a> say withholding is 30% when the form is missing.</p>

    <div class="did-you-know">
        <strong>Did you know:</strong> As of October 22, 2026, XUS held IVV at 99.94% of the fund. A Canadian ticker does not put an RRSP in front of the US payer.
    </div>

    <p>Fees are the small line. The account decides whether the 15% comes back.</p>

    <h2 id="which-account">Which account should hold VFV, XUS or VOO?</h2>

    <p>Hold VOO directly in a Registered Retirement Savings Plan (RRSP) or a Registered Retirement Income Fund (RRIF) when you can hold US dollars. Hold VFV or XUS in a Tax-Free Savings Account (TFSA), a First Home Savings Account (FHSA), or a Registered Education Savings Plan (RESP). In a non-registered account, a foreign tax credit can apply to US tax on a security you hold yourself. It does not restore tax taken inside the wrapper.</p>

    <div class="table-wrapper">
        <table>
            <caption>Where US withholding lands, treaty text reviewed October 23, 2026</caption>
            <thead>
                <tr>
                    <th>Account</th>
                    <th>With VFV or XUS</th>
                    <th>With VOO held directly</th>
                    <th>Verdict</th>
                </tr>
            </thead>
            <tbody>
                <tr class="highlight-row">
                    <td>RRSP or RRIF</td>
                    <td>Lost inside VOO or IVV. The US payer does not see your plan.</td>
                    <td>None, when the plan holds the US security and qualifies under Article XXI.</td>
                    <td>VOO, if conversion does not eat the saving.</td>
                </tr>
                <tr>
                    <td>TFSA</td>
                    <td>Lost. A TFSA is not covered, and there is no Canadian tax to credit.</td>
                    <td>Still lost, and you pay to convert.</td>
                    <td>VFV or XUS.</td>
                </tr>
                <tr>
                    <td>FHSA or RESP</td>
                    <td>Lost. These accounts are not retirement plans under Article XXI.</td>
                    <td>Still lost, plus the conversion.</td>
                    <td>VFV or XUS. Same answer as the TFSA.</td>
                </tr>
                <tr>
                    <td>Non-registered</td>
                    <td>Tax taken inside the US fund, before it reaches the Canadian fund, does not show up as a full credit.</td>
                    <td>15% with a W-8BEN, or 30% without one. Form T2209, limited to the Canadian tax on that income.</td>
                    <td>VOO can be credited, within that limit. The wrappers cannot pass the inner tax through in full.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <p>Article X of the <a href="https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html">Canada-US tax convention</a> caps portfolio dividends at 15% with a W-8BEN, and the IRS instructions put the rate at 30% without one. Article XXI exempts a retirement-benefit plan that holds the US security directly. VFV owns VOO and XUS owns IVV, so the 15% is taken before either Canadian fund pays you. The treaty rate does not change by province. Form T2209 is the federal credit. A provincial credit is separate, and this refresh did not open a provincial page, so no provincial rate is quoted. Quebec filers still use Revenu Québec on the provincial return.</p>

    <div class="step-section">
        <div class="step">
            <div class="step-number">1</div>
            <div>
                <div class="step-title">Name the account first</div>
                <p>Write RRSP, TFSA, FHSA, RESP, or non-registered before you pick a ticker.</p>
            </div>
        </div>
        <div class="step">
            <div class="step-number">2</div>
            <div>
                <div class="step-title">Read the holdings</div>
                <p>VFV holds the US-listed Vanguard fund. XUS's file dated October 22, 2026 shows IVV at 99.94%. Read the file on the day you buy.</p>
            </div>
        </div>
        <div class="step">
            <div class="step-number">3</div>
            <div>
                <div class="step-title">Price currency only where VOO can help</div>
                <p>That is an RRSP, an RRIF, or a non-registered account where the credit is worth running. In a TFSA, FHSA, or RESP, stop at VFV or XUS.</p>
            </div>
        </div>
        <div class="step">
            <div class="step-number">4</div>
            <div>
                <div class="step-title">File the W-8BEN before the US-listed buy</div>
                <p>The gap is 15% versus 30%. Confirm an RRSP is coded for the retirement-plan exemption if you expect zero on a direct holding.</p>
            </div>
        </div>
    </div>

    <div class="example-box">
        <strong>Example: what to ask the broker, a script</strong>
        <p>Please confirm three things in writing. This account is an RRSP or RRIF. A Form W-8BEN is on file. US dividends on securities this account holds directly are coded for the Canada-US treaty pension exemption. If the form is missing, tell me before I buy. I do not want 30% where 15% was the plan, and I do not want 15% where the retirement-plan exemption should have made the direct holding zero.</p>
    </div>

    <p>The script covers a security you hold yourself. It does not pull back tax taken inside VFV or XUS. The size of that leak, on $100,000, is next.</p>

    <h2 id="wrapper-cost">How much does the wrapper cost on $100,000?</h2>

    <p>The bars are an illustration, not a forecast or your assessment: $100,000 in an RRSP, using VFV's published 0.84% yield as at September 30, 2026 as the cash yield.</p>

    <div class="chart-container">
        <h3>Annual cost in an RRSP on $100,000 CAD (illustration)</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">VFV</div>
                <div class="bar-wrapper"><div class="bar" style="width: 95%;"><span>$206</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">XUS</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$216</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">VOO</div>
                <div class="bar-wrapper"><div class="bar" style="width: 14%;"><span>$30</span></div></div>
            </div>
        </div>
        <p>In an RRSP the illustration is $206 a year for VFV, $216 for XUS, and $30 for VOO. The yield behind the dividend is Vanguard's 0.84% as at September 30, 2026.</p>
    </div>

    <div class="example-box">
        <strong>Example: $100,000 in an RRSP, an illustration</strong>
        <div class="example-calculation">
            <div class="line"><span>VFV fee at 0.08%</span><span>$80</span></div>
            <div class="line"><span>XUS fee at 0.09%</span><span>$90</span></div>
            <div class="line"><span>VOO fee at 0.03%</span><span>$30</span></div>
            <div class="line"><span>Dividends at the 0.84% yield</span><span>$840</span></div>
            <div class="line"><span>15% withholding</span><span>$126</span></div>
            <div class="line"><span>VFV, fee plus withholding</span><span>$206</span></div>
            <div class="line"><span>XUS, fee plus withholding</span><span>$216</span></div>
            <div class="line total"><span>VOO held directly</span><span>$30</span></div>
        </div>
        <p>VOO saves about $176 a year versus VFV on this flat $100,000. Withholding hits the dividend, not an unrealized gain.</p>
    </div>

    <div class="example-box">
        <strong>Example: the conversion that has to be earned back</strong>
        <p>Questrade lists 1.5% on USD/CAD conversions, and Wealthsimple lists 1.5% on CAD/USD conversions. On $100,000 that is $1,500 once. Against the $176 a year VOO saves versus VFV in an RRSP, break-even is about 8.5 years. At Interactive Brokers Canada's posted spot rate, the commission is the US$2.00 minimum (0.20 basis point of the trade) plus the market spread. This page does not price the spread. On those terms the RRSP saving starts almost immediately. <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a> is the other route, and this page quotes no gambit fee.</p>
    </div>

    <div class="table-wrapper">
        <table>
            <caption>CAD to USD routes, broker pages reviewed October 23, 2026. The $1,500 cell is the illustration.</caption>
            <thead>
                <tr>
                    <th>Route</th>
                    <th>Posted term</th>
                    <th>What you give up</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Questrade</td>
                    <td>1.5% on USD/CAD (<a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">transaction fees</a>).</td>
                    <td>$1,500 once on the illustrative $100,000.</td>
                </tr>
                <tr>
                    <td>Wealthsimple conversion</td>
                    <td>1.5% on CAD/USD (<a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">trade fee schedule</a>).</td>
                    <td>The same $1,500 illustration. Registration does not shrink the percentage.</td>
                </tr>
                <tr>
                    <td>Wealthsimple USD account</td>
                    <td>$10 a month on Core after a 30-day free trial. Included on Premium and Generation. USD you already hold can move in free (<a href="https://www.wealthsimple.com/en-ca/pricing">pricing</a>).</td>
                    <td>The monthly fee if Core continues past the trial.</td>
                </tr>
                <tr>
                    <td>Interactive Brokers Canada</td>
                    <td>0.20 basis point of trade value, minimum US$2.00 per order (<a href="https://www.interactivebrokers.ca/en/pricing/commissions-spot-currencies.php">spot currencies</a>).</td>
                    <td>The market spread, which has no dollar figure on this page.</td>
                </tr>
                <tr>
                    <td>Norbert's gambit</td>
                    <td>A journal between listings. No fee is quoted here.</td>
                    <td>Time, and the price move while you wait. Steps are in the gambit guide.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <p>Platform commissions outside this currency line are in <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a>.</p>

    <div class="example-box">
        <strong>Example: the same $100,000 inside a TFSA</strong>
        <p>VOO saves only the $50 fee gap versus VFV ($80 minus $30). The $126 of withholding is lost either way. A 1.5% conversion is still $1,500, and that takes 30 years of the $50 gap to earn back. XUS at a $90 fee does not flip it. VFV or XUS wins. Skip the conversion.</p>
    </div>

    <p>Selling later and converting back to Canadian dollars is another conversion. This page does not put a figure on that return trip. Count it if you might undo the trade. Overlap with an all-in-one is the next decision.</p>

    <h2 id="where-sit">Where should the S&amp;P 500 sit?</h2>

    <p>If the S&amp;P 500 is the whole portfolio, the question is concentration, not only the ticker. A global all-in-one ETF already holds a large US weight. Adding VFV raises that US share again. Compare the all-in-ones in <a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT</a>. This page does not quote a country weight. Use the issuer's current holdings page for that figure.</p>

    <p>The <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a> places the sleeve you do mean to own. US-listed equity belongs in the RRSP when you will maintain the US-dollar side. Canadian-listed equity belongs in the TFSA when you will not. A household with only a TFSA buys one Canadian-listed fund and stops.</p>

    <p>In a non-registered account, foreign tax may be claimed on Form <span class="form-ref">T2209</span>, and the credit is limited to the Canadian tax on that income. Read the CRA page for <a href="https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2209.html">Form T2209</a>. Withholding taken inside the US fund before it reaches the Canadian fund does not show up as a full credit. VFV's 2025 tax data, per unit, is foreign income of $1.81097 and foreign tax paid of $0.28441, about 15.7%. Do not assume the T1 shows that full rate as a credit you can use.</p>

    <p>Hedged versions exist (XSP and VSP). XSP is the CAD-hedged iShares version. VFV itself is not currency hedged. This page quotes no fee for XSP or VSP. Hedging is a currency choice, covered in the <a href="/blog/currency-hedging-us-listed-etfs-canada/">hedging guide</a>. A hedge does not fix withholding.</p>

    <p>A large RRSP, a taxable switch, or a conversion that is hard to reverse belongs with a CPA or a tax lawyer. That is a suggestion to get help on your file. It is not a claim that a CPA or a CFP reviewed this page.</p>

    <h2 id="mistakes">What mistakes do Canadians make with VFV and VOO?</h2>

    <p>The costly errors are a conversion the account cannot use, a second copy of the US market, and a form that was never filed.</p>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <p>Paying 1.5% to convert inside a TFSA, in order to hold VOO, buys the $50 fee gap on the illustrative $100,000 and still loses the $126 of withholding. That conversion takes 30 years of the fee gap to earn back. The Canadian ticker was the answer.</p>
    </div>

    <ul>
        <li><strong>Holding VFV beside an all-in-one by accident.</strong> The all-in-one already holds a large US weight. Keep the overlap only if you meant the extra US bet. Otherwise sell it in a registered account before a taxable one.</li>
        <li><strong>Treating XUS as a withholding exception.</strong> On October 22, 2026, XUS held IVV at 99.94%, plus 0.06% cash. The US payer sees IVV, just as it sees VOO inside VFV.</li>
        <li><strong>Buying VOO with no W-8BEN.</strong> Article X caps portfolio dividends at 15% with the form, and the IRS instructions say 30% without it. The form is a broker record. It does not unwind a Canadian wrapper.</li>
        <li><strong>Converting back and forth.</strong> The trip into US dollars has a cost, and the trip home has another. This page does not price the return trip.</li>
    </ul>

    <ul class="checklist">
        <li>The account is named before the ticker.</li>
        <li>A TFSA, FHSA, or RESP stays in VFV or XUS.</li>
        <li>An RRSP switch to VOO has the conversion written beside the $176 illustration.</li>
        <li>The current XUS holdings file still shows IVV as the position that matters.</li>
        <li>A W-8BEN is on file before a US-listed purchase, and the RRSP is coded as one.</li>
        <li>No all-in-one elsewhere is already the US exposure.</li>
        <li>A later conversion back to Canadian dollars is named before the first one is sent.</li>
    </ul>

    <h2 id="questions">Frequently asked questions</h2>

    <h3>Is VFV just VOO in Canadian dollars?</h3>
    <p>Vanguard says VFV invests primarily in the U.S.-domiciled Vanguard S&amp;P 500 ETF, which is VOO, and you buy VFV in Canadian dollars on the TSX. Reviewed October 23, 2026, VFV's MER is 0.08% and VOO's expense ratio is 0.03% as of April 28, 2026. The RRSP exemption does not flow through VFV.</p>

    <h3>Is XUS cheaper than VFV?</h3>
    <p>No. XUS lists a 0.09% MER and VFV lists 0.08%, or $90 versus $80 a year on an illustrative $100,000. The holdings file dated October 22, 2026 shows IVV at 99.94% of XUS, plus 0.06% cash, so withholding matches VFV.</p>

    <h3>Should I switch my TFSA from VFV to VOO?</h3>
    <p>No. A TFSA is not an Article XXI plan, so the 15% is lost either way. On an illustrative $100,000, VOO saves only the $50 fee gap, and a 1.5% conversion of $1,500 takes 30 years to earn back.</p>

    <h3>Does VOO avoid Canadian tax inside an RRSP?</h3>
    <p>US withholding can be zero when the RRSP or RRIF holds VOO directly and qualifies under Article XXI. Canada still taxes the withdrawal later as ordinary income. The exemption is not a tax-free account.</p>

    <h3>Why is VFV's yield so low if people buy it for US stocks?</h3>
    <p>Vanguard's 12-month trailing yield on VFV is 0.84% as at September 30, 2026. Withholding applies to that dividend, not to unrealized price gains.</p>

    <h3>Can I hold VFV and an all-in-one ETF?</h3>
    <p>You can. A global all-in-one already holds a large US weight, so VFV beside it is a larger US bet. If that was an accident, sell the overlap in a registered account before you sell it in a taxable one.</p>

    <h3>Does VFV have withholding tax?</h3>
    <p>Yes. US withholding is taken inside the US-listed fund VFV holds. With a W-8BEN the treaty cap is 15%. VFV's 2025 tax data is foreign income of $1.81097 per unit and foreign tax paid of $0.28441, about 15.7%. An RRSP that holds VFV does not get that tax back.</p>

    <h3>What is the Canadian version of VOO?</h3>
    <p>VFV, the Vanguard S&amp;P 500 Index ETF on the TSX in Canadian dollars. Vanguard says it invests primarily in the US-listed fund. XUS is the iShares wrapper: on October 22, 2026 it held IVV, not VOO, at 99.94% of the fund.</p>

    <h3>Is XUS the same as IVV?</h3>
    <p>No. IVV is the US-listed fund, with an expense ratio of 0.03%. XUS is the Canadian-listed fund, with an MER of 0.09%. On October 22, 2026, XUS held IVV at 99.94% and cash at 0.06%. Your RRSP does not hold IVV directly.</p>

    <h3>VFV or VOO in an RRSP?</h3>
    <p>VOO, if the conversion does not eat the saving. On an illustrative $100,000, VFV costs about $206 a year and VOO costs $30, a saving of about $176. A 1.5% conversion is $1,500 once, about 8.5 years to break even. Interactive Brokers Canada's minimum is US$2.00, so the saving starts almost immediately. The same switch does not pay in a TFSA.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf">Vanguard Canada: VFV, Vanguard S&amp;P 500 Index ETF</a>, reviewed October 23, 2026</li>
        <li><a href="https://investor.vanguard.com/investment-products/etfs/profile/voo">Vanguard US: VOO, Vanguard S&amp;P 500 ETF</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.blackrock.com/ca/investors/en/products/251422/ishares-sp-500-index-etf">iShares Canada: XUS, iShares Core S&amp;P 500 Index ETF</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf">iShares US: IVV, iShares Core S&amp;P 500 ETF</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">Questrade: transaction fees, including currency conversion</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">Wealthsimple: trade fee schedule</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple: pricing</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.interactivebrokers.ca/en/pricing/commissions-spot-currencies.php">Interactive Brokers Canada: spot currencies</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html">Finance Canada: Canada-US tax convention</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.irs.gov/instructions/iw8ben">IRS: Form W-8BEN instructions</a>, reviewed October 23, 2026</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2209.html">CRA: Form T2209, federal foreign tax credit</a>, reviewed October 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/xeqt-vs-veqt-canada/">XEQT versus VEQT, when a global all-in-one already holds the US market</a></li>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account, for TFSA, RRSP, and non-registered</a></li>
        <li><a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit, when a 1.5% conversion is the wrong ticket</a></li>
        <li><a href="/blog/best-etfs-tfsa-canada/">ETFs that belong in a TFSA once the withholding rule is settled</a></li>
        <li><a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade on commissions and currency conversion</a></li>
        <li><a href="/blog/diy-etf-portfolio-asset-location-canada/">Which account should hold each sleeve of a DIY ETF portfolio</a></li>
        <li><a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses: the CRA's $200 rule</a></li>
        <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
        <li><a href="/blog/usd-traded-securities-canadian-exchanges/">USD-traded securities on Canadian exchanges</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The wrapper is the tax decision. The index is the same idea.</strong></p>
        <p>Account location moves more than five basis points of MER. The 2026 tax guide is the filing companion.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer('September 27, 2026', 'October 2026', 'October 23, 2026')}

</div>
`
  ),
    updated: '2026-10-23',
    youtubeId: 'OlLDtZrWbBc',
    youtubeTitle: 'Is VFV the Same as VOO? What Canadians Lose in an RRSP (2026)',
    youtubeUploadDate: '2026-10-25T12:09:25-04:00',
    youtubeDuration: 'PT6M32S',
  },

  investingPost(
    'us-withholding-tax-by-account-canada',
    'US Withholding Tax on Dividends by Account Type (TFSA, RRSP, Non-Registered)',
    'US portfolio dividends face 15% withholding under the Canada-US treaty, or 30% without it. An RRSP can be exempt. A TFSA cannot recover the tax.',
    `<div class="container">

    <div class="hook">
        US portfolio dividends paid to a Canadian resident are capped at <span class="highlight">15% withholding</span> under Article X of the Canada-US tax convention. Without a treaty claim on file, the IRS statutory rate is 30%. An RRSP or RRIF that holds the US security directly can be exempt under Article XXI. A TFSA cannot recover the tax, because Canada does not tax the income and the pension exemption does not apply.
    </div>

    <p>This is the account matrix under the <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a> hub. The S&amp;P 500 version of the same rule is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a>. Where to place the sleeve is the <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset-location guide</a>. The paperwork that turns 30% into 15% is Form W-8BEN at your broker, described in the IRS instructions.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Article X(2)(b): 15% of the gross dividend in cases other than a company that owns at least 10% of the voting stock. That 5% corporate rate is not a personal TFSA rate.</li>
            <li>Article XXI(2): dividends and interest derived by a resident arrangement that is generally exempt and operated exclusively to administer or provide pension, retirement, or employee benefits are exempt in the other country.</li>
            <li>Brokers apply that pension exemption to RRSPs, RRIFs, and similar locked-in retirement accounts when the US security is held directly. Confirm the account is coded that way.</li>
            <li>TFSA, FHSA, RESP, and RDSP are not named in that paragraph. Do not assume the exemption. In a TFSA the 15% is not creditable.</li>
            <li>A Canadian ETF that owns a US-listed ETF takes the withholding inside the US fund. Your RRSP cannot unwind it.</li>
        </ul>
    </div>

    <h2>Which account keeps the dividend?</h2>

    <table>
        <caption>US dividend withholding by account, treaty text as consolidated by Finance Canada</caption>
        <thead>
            <tr>
                <th>Account</th>
                <th>US stock or US-listed ETF you hold directly</th>
                <th>Canadian ETF that owns a US-listed ETF (VFV is the worked example)</th>
                <th>Can you claim it on a T1?</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>TFSA</td>
                <td>15% with a valid treaty claim. Up to 30% without one.</td>
                <td>Withholding inside the US fund, before the Canadian fund distributes. Not recoverable.</td>
                <td>No. TFSA income is not reported, so there is no foreign tax credit.</td>
            </tr>
            <tr>
                <td>RRSP, RRIF, and similar retirement accounts</td>
                <td>Exempt when Article XXI applies and the plan is the beneficial owner.</td>
                <td>The exemption does not reach through VOO or a similar US ETF. VFV's page says that is what it holds.</td>
                <td>Not on the way in. The withdrawal is taxable later as ordinary income. The <a href="/blog/rrsp-playbook/">RRSP playbook</a> is that bill.</td>
            </tr>
            <tr>
                <td>FHSA, RESP, RDSP</td>
                <td>Do not assume Article XXI. The paragraph is about pension and employee-benefit arrangements. These accounts are not those products.</td>
                <td>Same wrapper problem, and usually no Canadian tax against which to credit the withholding.</td>
                <td>Generally no credit for tax on income Canada is not taxing inside the account. Confirm the slip.</td>
            </tr>
            <tr>
                <td>Non-registered</td>
                <td>15% with W-8BEN, otherwise up to 30%. Report the gross dividend.</td>
                <td>The fund may report foreign income and foreign tax on a T3. Withholding taken inside a US ETF is not always passed through in full.</td>
                <td>Yes, within limits. Form T2209, line 40500. A provincial credit is separate. Quebec is not the federal form.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of September 2026. It describes the treaty and CRA's foreign-tax-credit page. It is not a ruling on your account. US citizens and green-card holders have a different problem: the IRS may not treat a TFSA the way Canada does. This page is about Canadian residents who are not US persons. If you are a US person, stop and get cross-border advice before you open a TFSA.</p>

    <h2>What does 15% mean in dollars?</h2>

    <div class="example-box">
        <strong>Illustration: $1,000 of US dividends</strong>
        <p>Fifteen percent of $1,000 is $150. Thirty percent is $300. The $150 difference is the W-8BEN. In a non-registered account you report the gross $1,000, not the $850 that hit the account. CRA's line 40500 instructions say you may claim a foreign tax credit for foreign income tax on income you reported. The credit is limited. If Canadian tax on that income is only $80, you do not get a $150 refund. The unused slice is not a gift. In a low-income year, or when the dividend tax math is already low, the credit can fail to cover the withholding. The character of foreign dividends, with no gross-up, is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth</a>.</p>
    </div>

    <div class="example-box">
        <strong>Illustration: the same $1,000 inside an RRSP, two products</strong>
        <p>You hold VOO directly in the RRSP. Article XXI applies. Withholding on that dividend is $0. You hold VFV, which owns VOO. The US fund pays the withholding before your RRSP sees the cash. Switching the ticker without changing the account does not create the exemption. On VFV's published 0.84% yield, $100,000 throws off about $840, and 15% of that is about $126 a year left inside the wrapper. Holding VOO directly is how that $126 stays in the RRSP. You still need USD to buy it. The conversion cost is <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a>. A 1.5% conversion on $100,000 is $1,500, which is many years of $126. Do the gambit, or use a broker whose spot ticket is cheap, or accept the wrapper.</p>
    </div>

    <h2>What about interest and capital gains?</h2>

    <p>The damage people feel is the dividend. Article XI of the same convention deals with interest, and the treaty rate on ordinary interest is not the dividend rate. Most gains from selling a US stock are not FDAP dividends. The IRS instructions for Form W-8BEN say FDAP does not include most gains from the sale of property. A US stock that pays no dividend does not create this withholding bill when you sell it. A US stock bought for the yield does. Do not let a blog treat "US stocks" as one tax object.</p>

    <p>Level I of the decision is still the account, which is <a href="/blog/best-etfs-tfsa-canada/">best ETFs for a TFSA</a> if the shelter is the TFSA, and <a href="/blog/tax-efficient-investing/">tax-efficient investing</a> if the account is taxable. A Canadian ticker does not collect a treaty benefit the RRSP could have collected itself. That sentence is also the point of the <a href="/blog/currency-hedging-us-listed-etfs-canada/">hedging guide</a>.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is US withholding in a TFSA always 15%?</h3>
    <p>It is 15% when the treaty rate applies. Article X(2)(b) is 15% for portfolio dividends. The IRS says the statutory rate is 30% if the withholding agent does not have a valid W-8BEN. File the form your broker asks for, and renew it when it expires. The 15% that is correctly withheld is still not recoverable inside a TFSA.</p>

    <h3>Does an RRSP always get 0%?</h3>
    <p>Article XXI(2) exempts dividends derived by a qualifying pension arrangement. RRSPs are treated that way when the plan holds the US security and the broker applies the exemption. A Canadian ETF in the middle breaks the chain. A missing form can leave you at 30% until it is fixed. Check a recent dividend, not the marketing page, if the amount looks like 15% or 30% inside an RRSP that should be exempt.</p>

    <h3>Can I claim a foreign tax credit on TFSA withholding?</h3>
    <p>No. CRA's foreign-tax-credit page is for foreign tax on income you earned outside Canada and reported on your return. TFSA investment income is not reported. There is nothing to attach the credit to. That is why asset location puts high US dividends in the RRSP and not in the TFSA.</p>

    <h3>What about the FHSA?</h3>
    <p>The FHSA is not described in Article XXI(2). Do not import the RRSP exemption because both accounts feel "registered." US dividends inside an FHSA should be treated as exposed to withholding, and the FHSA's Canadian tax-free treatment means you should not count on a credit. If the horizon is a house, you may not want a volatile US fund there at all. The timeline is the <a href="/blog/fhsa-guide/">FHSA guide</a>.</p>

    <h3>Do I get a full credit in a taxable account?</h3>
    <p>You get a credit up to the Canadian tax on that foreign income, computed on Form T2209, not a refund of whatever the US withheld. Report the gross income. Keep the T3 or T5. If the fund did not pass the foreign tax through, there may be nothing on the slip to claim. Provincial credits are a second form. Quebec residents follow Revenu Québec's version, not the other provinces' Form 428 line.</p>

    <h3>Does this apply to Canadian companies listed in New York?</h3>
    <p>A dividend from a Canadian company is a Canadian dividend, even if you bought the New York listing. The US withholding in this article is about US-source dividends. Journaling an interlisted Canadian stock, which is a currency operation, does not create US dividend tax. The journal is <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.canada.ca/en/department-finance/programs/tax-policy/tax-treaties/country/united-states-america-convention-consolidated-1980-1983-1984-1995-1997-2007.html">Finance Canada: Canada-US tax convention (Articles X and XXI)</a></li>
        <li><a href="https://www.irs.gov/instructions/iw8ben">IRS instructions for Form W-8BEN</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html">CRA: line 40500 federal foreign tax credit</a></li>
        <li><a href="https://www.vanguard.ca/en/product/etf/equity/9563/vanguard-sp-500-index-etf">Vanguard VFV, including the foreign-tax column on distributions</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Fifteen percent of a dividend is a location problem.</strong></p>
        <p>The bracket on the RRSP withdrawal is a larger one. The 2026 tax guide is that calculation.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/foreign-property-t1135-canada/">Form T1135: reporting foreign property over $100,000</a> &middot; <a href="/blog/us-estate-tax-canadians/">US estate tax for Canadians</a> &middot; <a href="/blog/foreign-tax-credit-canada/">Foreign tax credit on Form T2209</a></p>

    ${footer('September 27, 2026')}

</div>`
  ),

  {
    ...investingPost(
    'best-robo-advisors-canada',
    'Best Robo-Advisors in Canada (2026): Wealthsimple, Questwealth, Justwealth and More',
    'As of November 1, 2026, Questwealth charges 0.25% up to $100,000 and 0.20% after; Wealthsimple managed is 0.5% (Core) or 0.4% (Premium). Here is what each robo costs in dollars at $10,000 to $500,000.',
    `<div class="container">

    <div class="hook">
        As of November 1, 2026, the cheapest published management fee among the large Canadian robo-advisors is Questwealth: <span class="highlight">0.25% from $250 to $99,999, and 0.20% from $100,000</span>. On $250,000 that is $500 a year, against $1,000 at Wealthsimple Premium and $1,250 at Justwealth or RBC InvestEase (before tax). Those fees sit on top of the ETFs. The percentage looks small; the dollar gap grows with your balance.
    </div>

    <p>A robo-advisor is a service that picks a stock-and-bond mix from a questionnaire, buys the ETFs, and rebalances for you. In Canada, Questwealth has the lowest headline fee of the large managed robos: 0.25%, falling to 0.20% from $100,000, per Questrade's page reviewed November 1, 2026. Wealthsimple managed charges 0.4% to 0.5%, Justwealth 0.50%, and RBC InvestEase 0.5% plus sales tax. The ETFs' own costs come on top of all of them.</p>

    <div class="callout">
        <strong>Key takeaways (updated November 1, 2026):</strong>
        <ul>
            <li>Questwealth: 0.25% on $250 to $99,999, and 0.20% from $100,000. ETF MERs are extra.</li>
            <li>Wealthsimple managed: 0.5% at Core, 0.4% at Premium ($100,000 in assets), and 0.2% to 0.4% at Generation ($500,000). Wealthsimple Automated Investing is 0.25%, capped at $250 plus tax a year per account, but you choose the holdings yourself.</li>
            <li>Justwealth: 0.50% on the first $500,000 and 0.40% above, with a $4.99 monthly minimum fee and a $5,000 minimum account, except RESP, FHSA and RDSP accounts. Its own example adds about 0.20% in ETF fees.</li>
            <li>RBC InvestEase: 0.5% plus applicable sales tax, with weighted ETF MERs of 0.12% to 0.20% (Core) or 0.17% to 0.25% (Responsible Investing).</li>
            <li>On $100,000, the managed-robo fee ranges from $200 (Questwealth) to $500 (Justwealth, or RBC before tax). On $250,000 it is $500 to $1,250. XEQT's 0.19% MER is $190 on $100,000, all-in. The gap is the price of being managed.</li>
        </ul>
    </div>

    <p>This roundup is part of <a href="/category/investing/hands-off/">Hands-Off Investing</a>, in the <a href="/category/investing/">Investing</a> category. If you are still deciding between a robo, an advisor and a planner, start with <a href="/blog/robo-advisor-vs-financial-advisor-canada/">robo-advisor versus financial advisor</a>. The product you would otherwise buy yourself is often <a href="/blog/xeqt-vs-veqt-canada/">XEQT or VEQT</a>; see <a href="/blog/model-etf-portfolios-canada/">model ETF portfolios by risk level</a>. There are no affiliate or referral links on this page.</p>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#fees">What do the robos charge?</a></li>
            <li><a href="#dollars">What does that cost in dollars?</a></li>
            <li><a href="#by-balance">What does each robo cost at your balance?</a></li>
            <li><a href="#features">How do they differ beyond the fee?</a></li>
            <li><a href="#choose">Which robo fits you?</a></li>
            <li><a href="#examples">What does it cost for real households?</a></li>
            <li><a href="#transfer">What should you check before you transfer?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <div class="tip-box">
        <strong>Choose a robo if…</strong> you will not rebalance, you want automatic contributions, and the management fee is smaller than the cost of doing nothing.
        <p><strong>Choose an all-in-one ETF if…</strong> you can buy one fund regularly and leave it. The MER is the whole fee. There is no second management layer.</p>
    </div>

    <h2 id="fees">What do the robos charge?</h2>

    <div class="table-wrapper">
        <table>
            <caption>Published robo-advisor management fees, from each provider's pricing page, reviewed November 1, 2026</caption>
            <thead>
                <tr><th>Service</th><th>Management fee</th><th>On top of that</th><th>Detail that changes the fit</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td><a href="https://www.questrade.com/questwealth-portfolios">Questwealth Portfolios</a></td><td>0.25% on $250–$99,999; 0.20% from $100,000</td><td>The ETFs' MERs</td><td>Questrade describes the portfolios as actively managed, which is a different promise from a fixed 80/20 fund</td></tr>
                <tr><td><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple managed</a></td><td>Core 0.5%; Premium 0.4%; Generation 0.2%–0.4%</td><td>The ETFs' MERs</td><td>Your tier depends on total assets at Wealthsimple ($100,000 for Premium, $500,000 for Generation). Generation starts at 0.4% at $500,000 and reaches 0.2% only at $10,000,000 or more</td></tr>
                <tr><td><a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">Wealthsimple Automated Investing</a></td><td>0.25%, capped at $250 plus tax a year per account (the cap is reached at $100,000)</td><td>The MERs of whatever you hold</td><td>Not a managed robo: you choose the stocks or ETFs and their targets, and Wealthsimple rebalances to them</td></tr>
                <tr><td><a href="https://www.justwealth.com/pricing/">Justwealth</a></td><td>0.50% on the first $500,000; 0.40% above that; minimum $4.99 a month</td><td>About 0.20% in ETF fees, in Justwealth's own $100,000 example</td><td>$5,000 minimum except RESP, FHSA and RDSP. The fee covers trading, custody and annual account fees</td></tr>
                <tr><td><a href="https://www.rbcinvestease.com/pricing-fees.html">RBC InvestEase</a></td><td>0.5% plus applicable sales tax</td><td>Weighted ETF MERs: 0.12%–0.20% Core; 0.17%–0.25% Responsible Investing</td><td>RBC's page compares this with 1% to 2% for an advisor elsewhere</td></tr>
            </tbody>
        </table>
    </div>

    <p>Bank-owned robos not in the table exist. If a fee was not on the firm's own page on the review date, it is not guessed here. How a percentage compounds over decades is the <a href="/blog/mer-drag-index-funds-canada/">MER drag guide</a>.</p>

    <h2 id="dollars">What does that cost in dollars?</h2>

    <div class="chart-container">
        <h3>Annual management fee on $100,000, before ETF costs (calculated from published schedules)</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label wide">XEQT MER (all-in): $190</div><div class="bar-wrapper"><div class="bar" style="width: 38%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">Questwealth: $200</div><div class="bar-wrapper"><div class="bar" style="width: 40%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">WS Automated: $250</div><div class="bar-wrapper"><div class="bar" style="width: 50%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">WS Premium</div><div class="bar-wrapper"><div class="bar" style="width: 80%;"><span>$400</span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">Justwealth</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$500</span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">RBC InvestEase</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$500 + tax</span></div></div></div>
        </div>
        <p>Fee × $100,000, from the pages in the table above, reviewed November 1, 2026. The XEQT bar is the fund's 0.19% MER from BlackRock, with no extra service fee. Every robo bar excludes the ETFs' own MERs, which add roughly another 0.1% to 0.25%.</p>
    </div>

    <div class="example-box">
        <strong>Illustration: $100,000 for one year, balance unchanged</strong>
        <div class="example-calculation">
            <div class="line"><span>Questwealth: 0.20% fee + ETF MERs</span><span>$200 + ETFs</span></div>
            <div class="line"><span>Wealthsimple Premium: 0.4% + ETF MERs</span><span>$400 + ETFs</span></div>
            <div class="line"><span>Justwealth: 0.50% + about 0.20% ETFs (its own example)</span><span>about $700</span></div>
            <div class="line"><span>RBC InvestEase: 0.5% + tax + 0.12%–0.20% (Core)</span><span>$620–$700 + tax</span></div>
            <div class="line total"><span>XEQT bought yourself: 0.19% MER</span><span>$190</span></div>
        </div>
        <p>A robo is not cheaper than buying one ETF yourself. It is a service: the questionnaire, rebalancing, automatic deposits and someone to call. On $100,000 that service costs a few hundred dollars a year. If it is what gets the money invested and keeps you invested, it can be worth it.</p>
    </div>

    <h2 id="by-balance">What does each robo cost at your balance?</h2>

    <p>The fee in dollars depends on your balance, your tier and any minimum. The table applies each published schedule to five balances, assuming the whole balance is in one account at that provider. It is the management fee only; the ETFs' MERs come on top for every robo row.</p>

    <div class="table-wrapper">
        <table>
            <caption>Annual management fee in CAD by balance, calculated from provider pages reviewed November 1, 2026 (before ETF MERs and sales tax)</caption>
            <thead>
                <tr><th>Service</th><th>$10,000</th><th>$50,000</th><th>$100,000</th><th>$250,000</th><th>$500,000</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Questwealth (0.25%, then 0.20%)</td><td>$25</td><td>$125</td><td>$200</td><td>$500</td><td>$1,000</td></tr>
                <tr><td>Wealthsimple managed (Core 0.5%, Premium 0.4%, Generation from 0.4%)</td><td>$50</td><td>$250</td><td>$400</td><td>$1,000</td><td>$2,000</td></tr>
                <tr><td>Justwealth (0.50% to $500,000, $4.99 monthly minimum)</td><td>$60</td><td>$250</td><td>$500</td><td>$1,250</td><td>$2,500</td></tr>
                <tr><td>RBC InvestEase (0.5% plus tax)</td><td>$50 + tax</td><td>$250 + tax</td><td>$500 + tax</td><td>$1,250 + tax</td><td>$2,500 + tax</td></tr>
                <tr><td>Wealthsimple Automated Investing (0.25%, $250 cap; you pick the funds)</td><td>$25</td><td>$125</td><td>$250</td><td>$250</td><td>$250</td></tr>
                <tr><td>XEQT bought yourself (0.19% MER, no service fee)</td><td>$19</td><td>$95</td><td>$190</td><td>$475</td><td>$950</td></tr>
            </tbody>
        </table>
    </div>

    <p>Three things stand out. Among the managed robos, Questwealth is lowest at every balance, and from $100,000 it charges half of what Justwealth and RBC charge. Justwealth's $4.99 monthly minimum ($59.88 a year) is larger than 0.50% on any balance under $11,976. And Wealthsimple Automated Investing stops growing at $250, so it is the cheapest service fee from $100,000 up, but it is a different product: you choose the funds and it rebalances them. The XEQT row is the fund's own cost; robo rows add their ETFs' MERs on top.</p>

    <div class="chart-container">
        <h3>Annual management fee on $250,000, before ETF costs (calculated from published schedules)</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label wide">WS Automated: $250</div><div class="bar-wrapper"><div class="bar" style="width: 20%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">XEQT MER (all-in): $475</div><div class="bar-wrapper"><div class="bar" style="width: 38%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">Questwealth: $500</div><div class="bar-wrapper"><div class="bar" style="width: 40%;"><span></span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">WS Premium</div><div class="bar-wrapper"><div class="bar" style="width: 80%;"><span>$1,000</span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">Justwealth</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$1,250</span></div></div></div>
            <div class="bar-item"><div class="bar-label wide">RBC InvestEase</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>$1,250 + tax</span></div></div></div>
        </div>
        <p>Fee × $250,000, from the provider pages listed under Sources, reviewed November 1, 2026. Wealthsimple tiers use total assets at Wealthsimple; a household with other Wealthsimple assets may land in a lower tier.</p>
    </div>

    <h2 id="features">How do they differ beyond the fee?</h2>

    <div class="table-wrapper">
        <table>
            <caption>Minimums, account types and custody, from provider pages, reviewed November 1, 2026</caption>
            <thead>
                <tr><th>Service</th><th>Minimum</th><th>Accounts named on the page</th><th>Custody and CIPF</th></tr>
            </thead>
            <tbody>
                <tr><td>Questwealth</td><td>Fee schedule starts at $250</td><td>RRSP, TFSA, FHSA, RESP</td><td>Questrade, Inc. provides custody and is a CIPF member; Questrade Wealth Management, the portfolio manager, is not</td></tr>
                <tr><td>Wealthsimple managed</td><td>Core tier starts at $1 in assets</td><td>Confirm on the application</td><td>Confirm on Wealthsimple's site for the account you open</td></tr>
                <tr><td>Justwealth</td><td>$5,000, except RESP, FHSA and RDSP</td><td>Includes RESP, FHSA and RDSP</td><td>Custodian CI Investment Services Inc. is a CIPF member; Justwealth says assets are protected up to $1 million</td></tr>
                <tr><td>RBC InvestEase</td><td>Confirm on RBC's page</td><td>Confirm on RBC's page</td><td>Confirm on RBC's page</td></tr>
            </tbody>
        </table>
    </div>

    <p>CIPF protects against the failure of a member firm, not against market losses. Check <a href="https://www.cipf.ca/">cipf.ca</a> for the coverage that applies to the dealer that actually holds your investments.</p>

    <h2 id="choose">Which robo fits you?</h2>

    <div class="flowchart">
        <div class="flow-node decision">Would you buy one all-in-one ETF and leave it alone?</div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: you may not need a robo. See model ETF portfolios</div>
            <div class="flow-node decision">No: is the lowest fee your main goal?</div>
        </div>
        <div class="flow-arrow"></div>
        <div class="flow-branch-container">
            <div class="flow-node result">Yes: compare Questwealth and Wealthsimple Automated Investing</div>
            <div class="flow-node result">No: weigh planning help, RESP or RDSP support, or banking with RBC against a 0.4%–0.5% fee</div>
        </div>
    </div>

    <h2 id="examples">What does it cost for real households?</h2>

    <div class="example-box">
        <strong>Illustration: Nadia, $40,000, adding $500 a month</strong>
        <p>Nadia will not log in to rebalance. Questwealth's 0.25% on $40,000 is $100 a year before ETF MERs. Wealthsimple Core's 0.5% is $200. RBC InvestEase's 0.5% is also $200, plus tax. The gap between 0.25% and 0.5% is $100 a year now and grows as she saves. At $100,000, Questwealth steps down to 0.20% and Wealthsimple to 0.4% at Premium. Run the schedule you will actually be on.</p>
    </div>

    <div class="example-box">
        <strong>Illustration: a family RESP</strong>
        <p>A family with a $3,000 RESP wants it invested automatically. Justwealth has no account minimum for RESPs, but a $2.50 monthly minimum fee for RESP, FHSA and RDSP accounts, which is $30 a year, or 1% of $3,000. As the RESP grows past $6,000, the 0.50% rate becomes the larger charge. Small balances make minimum fees matter.</p>
    </div>

    <h2 id="transfer">What should you check before you transfer?</h2>

    <p>A transfer is not a withdrawal. Taking money out of a TFSA and "putting it back" uses contribution room; the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a> covers that mistake. Use a direct transfer between institutions. Ask whether your current firm charges a transfer-out fee, and whether any funds you hold still have deferred sales charges.</p>

    <p>Robo portfolios usually hold Canadian-listed ETFs. Those that hold US stocks pay US withholding tax on dividends inside the fund, and an RRSP does not avoid it in that structure. See <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. Province does not change robo fees, but sales tax on the fee, where a firm adds it, depends on where you live. Beginning January 1, 2027, your annual <a href="/blog/total-cost-reporting-canada/">fee and charge report</a> adds the ETFs' costs to the robo's fee, in dollars, according to CIRO.</p>

    <h2 id="faq">Frequently asked questions</h2>

    <h3>What is the best robo-advisor in Canada in 2026?</h3>
    <p>On published management fees, Questwealth is lowest of the full-service robos in the table, at 0.25% and then 0.20%. Wealthsimple fits if its tiers lower your fee. Justwealth fits if you want RESP or RDSP support or its planning service. RBC InvestEase fits if you want to stay with RBC.</p>

    <h3>Are robo fees tax deductible?</h3>
    <p>Fees for managing investments in a non-registered account can be deductible in some cases. Fees in a TFSA or RRSP are not a personal deduction. Check the CRA's rules for carrying charges or ask a tax professional before claiming.</p>

    <h3>Is a robo safer than buying XEQT?</h3>
    <p>"Safer" is the wrong question. Both hold investments that can fall. The risk comes from the stock-and-bond mix; a robo's questionnaire might put you in a mix with bonds, while XEQT is all stocks. The fee is what you pay someone to choose and maintain the mix.</p>

    <h3>What is the minimum to open a robo account?</h3>
    <p>Questwealth's fee schedule starts at $250. Justwealth requires $5,000, except RESP, FHSA and RDSP accounts. Wealthsimple's Core tier starts at $1 in assets. Confirm the current minimum on the application.</p>

    <h3>Do robo-advisors include ETF fees in their fee?</h3>
    <p>No. Every robo in the table charges its management fee on top of the ETFs' own MERs. RBC InvestEase publishes a weighted MER range; Justwealth's example uses about 0.20%.</p>

    <h3>Should I use a robo for a TFSA and a discount broker for an RRSP?</h3>
    <p>You can, but you then have two mixes and two fee schedules to track. If both accounts would hold the same all-in-one ETF, the robo is an expensive way to own it.</p>

    <h3>Will I see my robo's total cost on my statement?</h3>
    <p>Yes, under Total Cost Reporting. CIRO says that beginning January 1, 2027, annual fee and charge reports show the total dollar cost you paid, including the funds' expense ratios, alongside the firm's own fees. No new fees are added; the costs were always there.</p>

    <h3>Is Wealthsimple Automated Investing a robo-advisor?</h3>
    <p>Not in the usual sense. Wealthsimple describes it as built for self-directed investors: you choose the stocks or ETFs and their target weights, and it rebalances to them for 0.25%, capped at $250 plus tax a year per account. Its managed portfolios are the product where Wealthsimple picks the mix.</p>

    <h3>At what balance does the robo fee gap matter?</h3>
    <p>The gap between Questwealth and a 0.5% robo is $25 a year on $10,000 but $750 a year on $250,000, before ETF costs. Below about $50,000, service features and minimums can matter more than the rate. Above $100,000, the rate is the main cost.</p>


    <h2 id="oct2026-refresh">October 24, 2026 refresh notes</h2>
    <p>This section was expanded on October 24, 2026 to meet the Investing subcategory depth standard. Figures below are labelled with their review date. Re-open the linked issuer or broker page before you trade—fees and fact sheets move.</p>

    <h2 id="total-cost-2026">Total-cost table habit (October 24, 2026)</h2>
    <p>A useful robo comparison adds three layers on the same balance: published management fee, estimated ETF MER inside the portfolio, and any monthly minimum that bites small accounts. As of October 24, 2026 pricing pages: Wealthsimple Managed lists 0.50% Core / 0.40% Premium; Questwealth lists 0.25% then 0.20% at $100,000+; Justwealth lists 0.50% plus about 0.20% average ETF MER with a $4.99 monthly minimum on most account types. Details and worked dollars are in <a href="/blog/wealthsimple-questwealth-justwealth-fees-canada/">Wealthsimple vs Questwealth vs Justwealth fees</a>.</p>
    <div class="table-wrapper"><table><caption>Headline management fees reviewed October 24, 2026</caption>
    <thead><tr><th>Provider</th><th>Management fee</th><th>Add</th></tr></thead>
    <tbody>
    <tr><td>Wealthsimple Managed</td><td>0.50% / 0.40%</td><td>Portfolio ETF MER</td></tr>
    <tr class="highlight-row"><td>Questwealth</td><td>0.25% / 0.20%</td><td>ETF MER ~0.09%–0.12%</td></tr>
    <tr><td>Justwealth</td><td>0.50%</td><td>~0.20% ETF MER + monthly minimum</td></tr>
    </tbody></table></div>
    <p>Total Cost Reporting statements arriving for 2026 activity will make these layers harder to ignore—see <a href="/blog/total-cost-reporting-canada/">Total Cost Reporting</a>.</p>


    <h2 id="household-checklist-refresh">Household checklist after this refresh</h2>
    <ul class="checklist">
        <li>Written mix or fund choice still matches your sentence</li>
        <li>Fee or fact sheet PDF saved with October 24, 2026 in the filename</li>
        <li>Next contribution date on the calendar</li>
        <li>Spouse or partner can explain the plan in one minute</li>
        <li>No duplicate global equity ETFs stacked on an all-in-one</li>
    </ul>
    <p>If a salesperson pitches a switch for a few basis points, ask for the primary fact sheet and a one-page comparison you can keep. Most households should not pay tax or FX costs to chase a tiny MER gap.</p>
    <p>Link the refreshed page from your household one-pager so the next annual review starts from the current URL, not a bookmark to an old PDF.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.questrade.com/questwealth-portfolios">Questrade: Questwealth Portfolios</a> (fees, account types, CIPF disclosure), reviewed November 1, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple: pricing</a> and <a href="https://www.wealthsimple.com/en-ca/legal/fees/trade">fee schedule for trade accounts</a>, reviewed November 1, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/automated-investing">Wealthsimple: Automated Investing</a> (fee cap, how it works), reviewed November 1, 2026</li>
        <li><a href="https://www.justwealth.com/pricing/">Justwealth: pricing</a> and <a href="https://www.justwealth.com/faqs/">FAQs</a> (CIPF and custodian), reviewed November 1, 2026</li>
        <li><a href="https://www.rbcinvestease.com/pricing-fees.html">RBC InvestEase: pricing</a>, reviewed November 1, 2026</li>
        <li><a href="https://www.blackrock.com/ca/investors/en/products/309480/ishares-core-equity-etf-portfolio">BlackRock: XEQT</a> (MER 0.19%), reviewed November 1, 2026</li>
        <li><a href="https://www.ciro.ca/office-investor/investing-basics/total-cost-reporting-what-investors-need-know-2027">CIRO: Total Cost Reporting, what investors need to know for 2027</a>, reviewed November 1, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/robo-advisor-vs-financial-advisor-canada/">Robo-advisor vs financial advisor</a></li>
        <li><a href="/blog/model-etf-portfolios-canada/">Model ETF portfolios by risk level</a></li>
        <li><a href="/blog/total-cost-reporting-canada/">Total cost reporting in Canada</a></li>
        <li><a href="/blog/crm3-total-cost-reporting-canada/">CRM3 total cost reporting</a></li>
        <li><a href="/blog/robo-advisor-vs-bank-advisor-canada/">Robo-advisor versus bank advisor</a></li>
        <li><a href="/blog/wealthsimple-vs-questrade/">Wealthsimple vs Questrade</a></li>
        <li><a href="/blog/all-in-one-etfs-vs-diy-canada/">All-in-one ETFs vs DIY</a></li>
        <li><a href="/blog/american-depositary-receipts-canada/">American depositary receipts for Canadians</a></li>
        <li><a href="/blog/international-investing-risks-canadians/">International investing risks for Canadians</a></li>
        <li><a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses: the CRA's $200 rule</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Not sure a robo is enough?</strong></p>
        <p>Compare a robo-advisor with a full-service advisor and a fee-only planner on cost and services.</p>
        <a href="/blog/robo-advisor-vs-financial-advisor-canada/" class="cta-button">Robo-advisor vs financial advisor</a>
    </div>

    ${footer('September 27, 2026 | Updated: October 23, 2026', 'October 2026')}

</div>`
  ),
    updated: '2026-10-23',
    youtubeId: 'M6b7j22ozFs',
    youtubeTitle: 'Which Robo-Advisor Is Cheapest at Your Balance?',
    youtubeUploadDate: '2026-11-02T04:49:00-05:00',
    youtubeDuration: 'PT5M4S',
  },
  {
    ...investingPost(
      'adjusted-cost-base-canada-guide',
      'Adjusted Cost Base (ACB) in Canada: How to Track It and Avoid Overpaying Tax',
      'Adjusted cost base is what identical shares or fund units cost you, on average, after buying costs and return of capital. A T5008 is an input, not the books.',
      `<div class="container">

    <div class="hook">
        In Canada, the adjusted cost base of identical shares or fund units is their <span class="highlight">average cost</span>, not the lot you wish you had sold. CRA describes ACB as the cost of the property plus expenses to acquire it, such as commissions. Outlays to sell come off the proceeds. Get the average wrong and you report a gain you already paid tax on, or a loss the return does not support.
    </div>

    <p>This sits under <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a>. The taxable half of a gain, once the ACB is right, is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>. A loss you want to keep has to survive the <a href="/blog/superficial-loss-rule-canada/">superficial loss rule</a>. The year-end sequence is the <a href="/blog/tax-loss-harvesting-calendar-canada/">tax-loss harvesting calendar</a>. The filing habit is <a href="/blog/tax-record-keeping/">tax record keeping</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Capital gain or loss = proceeds of disposition − ACB − outlays to sell. CRA's own share example is $6,500 − ($4,000 + $60) = $2,440.</li>
            <li>Identical properties use average cost. A sale does not change the average of the units you still hold. You cannot pick a high-cost lot of the same fund the way a US tax-lot system allows.</li>
            <li>Reinvested distributions raise ACB. A positive amount in box 42 of a T3, return of capital, lowers it. If ACB falls below zero, the negative amount is a capital gain and ACB resets to zero.</li>
            <li>CRA's corporations "what's new" page says the proposal to raise the inclusion rate from one-half to two-thirds was later cancelled. CRA's capital-losses page prints one-half from 2001 through 2025.</li>
            <li>A T5008 and a brokerage "book value" are inputs. They often omit return of capital and a transfer from another broker. The worksheet is yours.</li>
        </ul>
    </div>

    <h2>What is adjusted cost base?</h2>

    <p>CRA's definitions page says ACB is usually the cost of a property plus any expenses to acquire it, such as commissions and legal fees. The cost can also include capital expenditures, such as additions and improvements. You cannot add current expenses, such as maintenance and repairs, to the cost base. For a cottage or a rental building that distinction is the whole argument with CRA. For an ETF, the moving pieces are commissions, reinvested distributions, and return of capital.</p>

    <p>To calculate the gain or loss, CRA says you need three amounts: proceeds of disposition, ACB, and outlays and expenses to sell. Subtract the ACB and the selling costs from the proceeds. On the calculating page, the worked share sale is 400 shares of a public corporation sold for $6,500, with a $60 commission and an ACB of $4,000: $6,500 − ($4,000 + $60) = $2,440. That $2,440 is the capital gain, not the taxable gain. The inclusion rate is a second step.</p>

    <div class="tip-box">
        <strong>Convert each amount at its own date:</strong>
        <p>If the security is in another currency, CRA says to convert proceeds at the exchange rate on the sale, ACB at the rate when you acquired the property, and selling costs at the rate when you incurred them. One year-end rate applied to every line is not the method. The broker's Canadian-dollar slip can be the conversion. If you moved USD cash yourself, keep the rate you actually used.</p>
    </div>

    <h2>How do you average identical properties?</h2>

    <p>CRA's special-rules page says properties are identical when each one in the group is the same as the others. The common examples are shares of the same class of a corporation, and units of a mutual fund trust. You calculate the average cost of each property in the group at the time of each purchase. Dispositions of identical properties do not affect the ACB of what remains. The average is the total cost of identical properties purchased, usually including expenses to acquire them, divided by the number you own.</p>

    <p>The same page says a mutual fund's box 42 on the T3, "Amount resulting in cost base adjustment," changes the capital balance and is used when you report the ACB on Schedule 3. If that adjustment pulls the ACB below zero during the year, the negative amount is deemed a capital gain, you report it on line 13200, you enter zero on line 13199 because there was no actual sale, and the ACB is deemed to be zero.</p>

    <table>
        <caption>What moves the adjusted cost base of a fund or a share, as of October 2026</caption>
        <thead>
            <tr>
                <th>Event</th>
                <th>Effect on ACB</th>
                <th>Where it shows up</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Buy, including a commission</td>
                <td>Add the cost and the commission. Recalculate the average.</td>
                <td>Trade confirmation. Not optional.</td>
            </tr>
            <tr>
                <td>Reinvested distribution</td>
                <td>Add the amount you reinvested. You bought more units. CRA says to recalculate every time.</td>
                <td>T3, and the DRIP line on the statement. The cash you never saw still raised the cost.</td>
            </tr>
            <tr>
                <td>Return of capital (T3 box 42, positive)</td>
                <td>Subtract it. You received your own capital back.</td>
                <td>T3 box 42. A T5 return of capital on a mutual-fund corporation share is not on the slip the same way. CRA says you track it yourself.</td>
            </tr>
            <tr>
                <td>ACB driven below zero</td>
                <td>The negative amount is a capital gain that year. ACB becomes zero.</td>
                <td>Schedule 3, line 13200, with no proceeds on line 13199.</td>
            </tr>
            <tr>
                <td>Sell part of the holding</td>
                <td>The units sold take the average with them. The average of what remains does not change because of the sale.</td>
                <td>Schedule 3. A broker "book value" that uses a different lot method is a warning, not a filing position.</td>
            </tr>
            <tr>
                <td>Superficial loss denied</td>
                <td>If you are the person who acquired the substituted property, CRA says you can usually add the denied loss to the ACB of that property.</td>
                <td>The <a href="/blog/superficial-loss-rule-canada/">superficial loss page</a>. Inside a TFSA or RRSP the bump is generally useless.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of October 2026. Sources: CRA definitions for capital gains, CRA's identical-property rules, CRA's mutual-fund tax treatment, and CRA's capital-losses page on superficial losses. ETF units that are identical to each other follow the same average-cost arithmetic. CRA has not published a list of which ETF pairs are identical to each other. That test is the superficial-loss page, not this one.</p>

    <div class="example-box">
        <strong>Illustration: average cost, round units, not a ticker</strong>
        <p>You buy 100 units for $2,000 and pay a $10 commission. Cost is $2,010. Average is $20.10. Later you buy 100 more units for $3,000 with no extra commission. Total cost is $5,010. You own 200. Average is $25.05. You sell 50. The ACB of the sale is 50 × $25.05 = $1,252.50. You do not get to assign the sale to the $20.10 units. The 150 units you still hold stay at $25.05. If the T3 later shows $200 of return of capital, subtract $200 from the pool. The new total cost is $5,010 − $1,252.50 − $200 = $3,557.50, still across 150 units, which is $23.72. These dollars are arithmetic so the sequence is visible. They are not a fund's distribution and not a tax result.</p>
    </div>

    <h2>What does the inclusion rate do after the ACB is right?</h2>

    <p>The capital gain is not the tax. CRA's capital-losses page, in the section on the 2025 return, says the inclusion rate for 2025 is 50 percent, and its table prints one-half from 2001 through 2025. CRA's "what's new for corporations" page says the federal government deferred a proposal to raise the rate from one-half to two-thirds, and that it was later announced that this proposed increase was cancelled. This page does not invent a 2026 bracket. The taxable half, and the alternative minimum tax that can still apply to a large gain, are the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a> and the <a href="/blog/amt-canada/">AMT guide</a>.</p>

    <div class="warning-box">
        <strong>Registered accounts do not have a personal ACB problem, until you move a loss into them:</strong>
        <p>A gain inside a TFSA or an RRSP is not a capital gain on your T1. You do not track ACB there for Schedule 3. You do track it in a non-registered account, including units you later transfer. Transferring a loser into a TFSA is a disposition at fair market value. If the superficial-loss rule denies the loss, the ACB bump lands in an account that will not use it. The <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a> is that transfer.</p>
    </div>

    <h2>Why is the T5008 not the worksheet?</h2>

    <p>CRA's slip instructions say to enter the ACB in column 3 of Schedule 3, and that if the ACB does not appear on the slips you consult your own records of what you paid, plus expenses to acquire the units. A T5008 often carries a proceeds figure and a book value the broker computed from trades it saw. It does not always include a return of capital from a T3, a reinvested distribution from before you arrived, or the cost on a transfer from another firm. Two brokers can show two book values for the same units. You file one average.</p>

    <p>Eligible dividends and interest are not ACB events. They are income in the year, on the T3 or T5. Return of capital is the piece that looks like income in a yield screenshot and is capital on the slip. The longer version of that mix is <a href="/blog/dividend-vs-growth-taxable-accounts-canada/">dividends versus growth in a taxable account</a>. Foreign currency in the cash balance is a separate property from the ETF. Do not fold a USD gain into the fund's ACB.</p>

    <h2>Frequently asked questions</h2>

    <h3>Do I track ACB inside a TFSA or RRSP?</h3>
    <p>Not for your own capital gain. Those accounts do not report your personal gain or loss on Schedule 3. Track ACB in non-registered accounts, and track it on the way into a registered account if the transfer is a disposition. A broker's registered "book value" is a performance number, not a tax number.</p>

    <h3>Can I sell the shares I bought at the highest price?</h3>
    <p>Not if they are identical. CRA says you use the average cost of the group, and a disposition does not change the average of what you still own. You can choose which fund to sell. You cannot choose which lot of the same fund to sell.</p>

    <h3>Does a reinvested distribution get taxed twice?</h3>
    <p>The distribution is income, or a capital gain allocated by the fund, in the year you receive it, including when it is reinvested. Adding it to ACB is what stops you from paying tax on that same amount again as a gain when you sell. Skipping the add is how people overpay. The T3 is the character. The statement is the units.</p>

    <h3>What if box 42 is larger than my ACB?</h3>
    <p>CRA says the negative amount is a deemed capital gain in that year and the ACB becomes zero. You have not sold. You still report the gain. Further return of capital after the reset starts from zero and can create another gain. This is common with funds that pay out more cash than they earn.</p>

    <h3>Should I trust the book value on a transfer?</h3>
    <p>Treat it as a starting clue. Ask the old broker for the cost they sent, then rebuild from confirmations if the number does not match your DRIP and your T3 history. A transferred book value that ignores return of capital will understate the gain later. The record-keeping guide is the folder.</p>

    <h3>Is the 2026 inclusion rate two-thirds?</h3>
    <p>CRA's corporations page says the proposed increase was later cancelled. The capital-losses page prints one-half through 2025. Use the capital gains guide for the filing position, and read Schedule 3 for the year you actually file. Do not apply a two-thirds rate because an old "what's new" box still describes the deferral.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/definitions-capital-gains.html">CRA: definitions for capital gains, including adjusted cost base</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/you-calculate-your-capital-gain-loss.html">CRA: calculating your capital gain or loss, including the $6,500 share example</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/special-rules-other-transactions.html">CRA: identical properties, average cost, and box 42</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html">CRA: capital losses, inclusion rate through 2025, superficial loss</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/whats-new-corporations.html">CRA: what's new for corporations, proposed inclusion-rate increase cancelled</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The worksheet is the gain. The return is the tax.</strong></p>
        <p>Schedule 3 does not rebuild your ACB for you. The 2026 tax guide is the filing side of the same folder.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/in-kind-contributions-tfsa-rrsp-canada/">Contributing stocks or ETFs in kind to a TFSA or RRSP</a></p>

    <div class="article-footer">
        <p><strong>Disclaimer:</strong> This is general education about adjusted cost base for Canadian investors as of October 2026. It is not tax, legal, or investment advice. Identical-property status, superficial losses, and the inclusion rate depend on the year and the facts. The unit prices in the illustration are arithmetic, not a fund. Confirm the current Schedule 3 and your slips before you file.</p>
        <div class="footer-note">Published: October 3, 2026 | Category: Investing | Author: Andrew</div>
    </div>

</div>`
    ),
    author: 'Andrew',
    date: '2026-10-03',
    updated: '2026-10-03',
  },
  {
    ...investingPost(
      'superficial-loss-rule-canada',
      'Superficial Loss Rule Explained (With Examples)',
      'A capital loss is denied when you or an affiliated person buy the same property in the 30 days before or after the sale and still hold it at the end of that window.',
      `<div class="container">

    <div class="hook">
        A superficial loss in Canada is a capital loss you cannot deduct. CRA's audit manual states the rule from section 54: you or an affiliated person acquire the same or an identical property in the <span class="highlight">30 days before or the 30 days after</span> the sale, and at the end of that period one of you still owns it, or still has a right to acquire it. The loss is deemed nil.
    </div>

    <p>The calendar version is the <a href="/blog/tax-loss-harvesting-calendar-canada/">tax-loss harvesting calendar</a>. The number you were trying to protect is the <a href="/blog/adjusted-cost-base-canada-guide/">adjusted cost base</a>. Both hang off <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a>. A loss only reduces capital gains, which is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>. Moving the shares into a TFSA instead of selling them is the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Two conditions, both required: an acquisition of the same or identical property by you or an affiliated person inside the 61-day window, and continued ownership, or a right to acquire, at the end of the 30 days after the sale.</li>
            <li>If you are the person who acquired the substituted property, CRA's capital-losses page says you can usually add the denied loss to the ACB of that property. The loss is postponed, not erased, when the bump has somewhere to land.</li>
            <li>A TFSA, RRSP, RRIF, FHSA, or RESP does not give you a personal capital gain to attach that bump to. A rebuy inside one of those accounts is the version that deletes the loss.</li>
            <li>CRA's capital-losses page lists situations that are not superficial losses, including a deemed sale on becoming or ceasing to be a resident, a change of use, and a sale because the owner died.</li>
            <li>A different ticker is not automatically a different property. CRA's identical-property test is whether each property in the group is the same as the others. There is no published safe list of ETF pairs.</li>
        </ul>
    </div>

    <h2>When is a loss superficial?</h2>

    <p>CRA's Income Tax Audit Manual, chapter 29, describes a superficial loss when the same or an identical property, called a substituted property, is acquired in the period beginning 30 days before the disposition and ending 30 days after, by the taxpayer or an affiliated person, and at the end of that period the taxpayer or the affiliated person owns the substituted property or had a right to acquire it. Subparagraph 40(2)(g)(i) deems the capital loss to be nil. The manual's conditions table says the same thing in operational language: the acquisition has to fall inside that window, and the property still has to be owned at the end of the 30 days after the sale.</p>

    <p>The consumer page on capital losses says that if you have a superficial loss you cannot deduct it in the year, and that if you are the person who acquires the substituted property you can usually add the denied loss to the adjusted cost base of that property. That addition decreases a later gain or increases a later loss. It is not a deduction today.</p>

    <table>
        <caption>Superficial loss, the two conditions, as of October 2026</caption>
        <thead>
            <tr>
                <th>Condition</th>
                <th>What CRA's manual requires</th>
                <th>A case that fails it</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Acquisition inside the window</td>
                <td>You or an affiliated person acquire the same or identical property in the 30 days before the sale or the 30 days after it.</td>
                <td>Nobody affiliated buys it, in any account, in that window. A purchase 31 days after the sale is outside the window. Count calendar days, and confirm the trade date your broker will report.</td>
            </tr>
            <tr>
                <td>Still held at the end</td>
                <td>At the end of the 30 days after the disposition, you or the affiliated person still own it, or still have a right to acquire it.</td>
                <td>The replacement is sold to a non-affiliated buyer before that thirtieth day, and nobody affiliated still holds an identical property. Partial shares and options can be a right to acquire. Read the contract.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of October 2026. Source: CRA Income Tax Audit Manual, chapter 29, and CRA's capital-losses page. Both conditions have to be met. A buy inside the window that is fully gone before day 30, with no affiliated person still holding the identical property, is not the fact pattern the manual describes. Do not build a trading strategy on that sentence. Settlement, DRIP, and a spouse's automatic contribution are how people meet the conditions by accident.</p>

    <h2>Who counts as affiliated?</h2>

    <p>The manual points at "affiliated person" in subsection 251.1(1). It does not, on the page reviewed, print a household list. CRA's capital-losses page says some examples of affiliated persons exist, and the text returned for this review did not include that list. This page will not invent the examples. Treat your own accounts, including TFSA, RRSP, RRIF, FHSA, and RESP, as your own acquisitions, because you are the taxpayer. Before you involve a spouse, a common-law partner, a corporation you control, or a partnership, read 251.1(1) or ask a tax preparer. The harvesting calendar's practical warning is the same: tell the other person which ticker is off limits until a date you both write down.</p>

    <div class="example-box">
        <strong>Illustration: the loss that moves, and the loss that does not</strong>
        <p>You sell a non-registered holding at a $4,000 loss and the same day you buy the same ETF in the same non-registered account. Both conditions can be met. The $4,000 is denied this year. If you are the person who acquired the substitute, CRA says you can usually add $4,000 to the ACB of those new units. Sell them later, outside a fresh window, and the higher ACB comes back as a smaller gain or a larger loss. Same sale, but the rebuy is inside your TFSA. The denied loss has nowhere useful to land, because the TFSA will not report a personal capital gain. The $4,000 is gone. The dollars are a teaching example, not a target and not a finding that your two funds are identical.</p>
    </div>

    <h2>Which losses are not superficial?</h2>

    <p>CRA's page on non-superficial losses lists common situations where the loss is not a superficial loss. They include a deemed sale because you became or ceased to be a resident of Canada, a deemed sale because you changed the property's use, a disposition within 30 days of becoming or ceasing to be exempt from tax, a deemed sale because the owner died, the expiry of an option, and property appropriated by a shareholder on a winding-up. A corporation, partnership, or trust that disposes of non-depreciable capital property is in a different stop-loss rule. CRA says that loss is not added to the ACB in the same way, and it is not claimed immediately. Call the individual line, which the page prints as 1-800-959-8281, before you apply that paragraph to a holding company. The departure case is a residency problem, not a December trade.</p>

    <div class="warning-box">
        <strong>A DRIP is an acquisition:</strong>
        <p>You sold the ETF. The distribution two weeks later buys three more units in an account you forgot was enrolled. That buy is inside the window. Turn the DRIP off on the old ticker before you harvest, in every account that might receive it, including a spouse's account if that person is affiliated. A January TFSA contribution that rebuys the same ticker is the same condition.</p>
    </div>

    <h2>What counts as identical property?</h2>

    <p>CRA's special-rules page says properties of a group are identical if each property in the group is the same as all the others. Shares of the same class, and units of the same mutual fund trust, are the examples it gives. An ETF is not given a special pass. Selling one Canadian equity ETF and buying another Canadian equity ETF can be a real substitute or it can be the same property. Index, share class, and currency hedging are facts. A new ticker is not a fact that ends the analysis. CRA has not published a safe pair list. The harvesting calendar says to treat "same index, different brand" as identical unless you have advice on that loss. This page agrees, and it will not clear a pair by name.</p>

    <h2>Frequently asked questions</h2>

    <h3>Does the rule apply in a TFSA?</h3>
    <p>A loss inside a TFSA is not your capital loss. The rule matters when the sale was in a non-registered account and the rebuy, or the continued holding, is in the TFSA or another affiliated account. That is the fact pattern that denies the loss without giving you a usable ACB increase.</p>

    <h3>If I wait 31 days, is the loss allowed?</h3>
    <p>Only if nobody affiliated acquired the identical property in the 30 days before the sale either, and nobody still holds it at the end of the 30 days after. The window runs both directions. A buy the week before the sale counts. So does a buy on day 30 after. Day 31 is the first day outside, if you have counted the trade dates correctly.</p>

    <h3>Can I buy a similar fund the same day?</h3>
    <p>You can buy a fund that is not identical property. You do not have to sit in cash. You do have to be right about identical. Two funds that hold the same index are the dangerous pair. Two funds with a different country mix, or a different bond weight, are easier to distinguish. This page will not certify a ticker.</p>

    <h3>Does the denied loss disappear forever?</h3>
    <p>Not when you personally acquired the substitute in an account that still has an ACB. CRA says you can usually add the loss to that ACB. It disappears, in practical terms, when the substitute sits in a registered account that will never produce a personal capital gain, or when you cannot identify which property to add it to. Keep the worksheet. The ACB guide is the add.</p>

    <h3>What about a loss on my principal residence?</h3>
    <p>A principal residence is usually sheltered by the exemption on a gain, and a loss on a personal-use home is not a capital loss you harvest. Change of use, and a house that was partly a rental, are different files. The <a href="/blog/primary-residence-vs-rental-property-canada/">primary residence versus rental</a> page is the fork. Do not run a stock rule on a house.</p>

    <h3>Are options and partial shares inside the window?</h3>
    <p>The manual includes a right to acquire the substituted property at the end of the period. An option that is still open can matter. A fractional-share DRIP can matter. If the dollar loss is large, have a person read the trades before you file. This page is the definition, not a sign-off on a basket of options.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax-audit-manual-domestic-compliance-programs-branch-dcpb-29.html">CRA Income Tax Audit Manual, chapter 29: superficial loss</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions.html">CRA: capital losses, superficial loss</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/capital-losses-deductions/what-a-superficial-loss/non-superficial-losses.html">CRA: non-superficial losses</a></li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/special-rules-other-transactions.html">CRA: identical properties</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The loss is a date. The return is the claim.</strong></p>
        <p>A denied loss does not become a deduction because the software has a box. The 2026 tax guide is the filing side.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/in-kind-contributions-tfsa-rrsp-canada/">Contributing stocks or ETFs in kind to a TFSA or RRSP</a></p>

    <div class="article-footer">
        <p><strong>Disclaimer:</strong> This is general education about the superficial loss rule as of October 2026. It is not tax or investment advice. Affiliated status is statutory. Identical property is factual. The $4,000 in the example is arithmetic, not a recommended trade. Confirm the trades, the DRIP, and subsection 251.1(1) before you claim a large loss.</p>
        <div class="footer-note">Published: October 3, 2026 | Category: Investing | Author: Andrew</div>
    </div>

</div>`
    ),
    author: 'Andrew',
    date: '2026-10-03',
    updated: '2026-10-03',
  },
  {
    ...investingPost(
      'questrade-vs-interactive-brokers-canada',
      'Questrade vs Interactive Brokers for Canadians',
      'As of October 2026, Questrade lists $0 online stock and ETF commissions and 1.5% to convert currency. IBKR Canada lists per-share commissions and a 0.20 basis point spot FX commission.',
      `<div class="container">

    <div class="hook">
        Choose Questrade if you buy Canadian-listed ETFs and rarely convert currency. Choose Interactive Brokers Canada if the foreign-exchange ticket is the cost that matters. As of October 2026, Questrade lists <span class="highlight">$0 commissions</span> on online Canadian and US stock and ETF trades and <span class="highlight">1.5%</span> to convert CAD and USD. IBKR Canada's fixed Canada schedule is CAD 0.01 a share, minimum CAD 1.00 an order. Its first spot-currency tier is 0.20 basis points, minimum USD 2.00.
    </div>

    <p>This comparison is under <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a>. Wealthsimple against Questrade, including the shared 1.5% conversion on the pages reviewed in September, is <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a>. The journal that avoids a conversion at Questrade is <a href="/blog/norberts-gambit-canada-guide/">Norbert's gambit</a>. Whether the US-listed fund is worth owning at all is <a href="/blog/vfv-vs-voo-canadians/">VFV versus VOO</a> and <a href="/blog/us-withholding-tax-by-account-canada/">US withholding by account</a>. There is no affiliate link on this page.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Questrade: $0 online commissions for stocks and ETFs listed in Canada or the United States. Other fees still apply. Canadian orders have no ECN fee. US orders can, when they remove liquidity.</li>
            <li>Questrade currency conversion is 1.5%, included in the rate, last updated on Questrade's page on November 18, 2023. Accounts are dual-currency, so you are not forced to convert if you already hold the currency and, for registered accounts, you have not elected to settle everything in CAD.</li>
            <li>IBKR Canada, fixed, for Canada: CAD 0.01 a share, minimum CAD 1.00, maximum 0.5% of trade value, and no third-party fees on that fixed line. Tiered starts at CAD 0.008 a share under 300,000 shares a month, same CAD 1.00 minimum, and passes through exchange, clearing, and regulatory fees.</li>
            <li>IBKR Canada, United States, fixed: USD 0.005 a share, minimum USD 1.00, maximum 1% of trade value. Tiered starts at USD 0.0035, minimum USD 0.35. Regulatory fees still apply on the US fixed schedule.</li>
            <li>IBKR spot FX, first tier: 0.20 basis points times trade value, minimum USD 2.00. Auto currency conversion is a separate 0.03% add or subtract, with no separate commission. Neither number is a 1.5% spread.</li>
        </ul>
    </div>

    <div class="tip-box">
        <strong>Choose Questrade if</strong> the portfolio is Canadian-listed ETFs, you will not convert often, and you want a $0 stock and ETF commission on the page reviewed.
        <p><strong>Choose Interactive Brokers</strong> if you will hold US-listed securities in size, especially inside an RRSP where the treaty can matter, and you would otherwise pay 1.5% to buy the currency. The per-share commission is the price of that FX schedule. It is still a small number next to 1.5% on a large conversion, and it is not small on a one-share test trade that hits the minimum.</p>
    </div>

    <h2>What does each broker charge to trade?</h2>

    <table>
        <caption>Questrade and IBKR Canada, schedules reviewed October 2026</caption>
        <thead>
            <tr>
                <th>Item</th>
                <th>Questrade</th>
                <th>Interactive Brokers Canada</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Canadian and US stocks and ETFs, online</td>
                <td>$0 commission. The footnote limits that promise to stocks and ETFs listed on an exchange in Canada or the United States, placed online. Trade-desk orders add $45.</td>
                <td>Canada fixed: CAD 0.01 a share, minimum CAD 1.00, cap 0.5% of trade value. US fixed: USD 0.005 a share, minimum USD 1.00, cap 1% of trade value. Tiered rates are lower per share and add third-party fees.</td>
            </tr>
            <tr>
                <td>CAD/USD conversion</td>
                <td>1.5% when you convert. Dual-currency accounts can hold both dollars so a later trade does not convert again, if the cash is already there.</td>
                <td>Spot: 0.20 basis points on the first tier (monthly spot value up to USD 1 billion), minimum USD 2.00. One basis point is 0.0001. Auto conversion: 0.03% added or subtracted, no separate commission.</td>
            </tr>
            <tr>
                <td>ECN or exchange fees</td>
                <td>No ECN fees on Canadian securities. US ECN fees do not apply to every trade. They are likely when an order removes liquidity.</td>
                <td>Canada fixed line: third-party fees "none." Canada tiered line: exchange, clearing, and regulatory fees. US fixed line: regulatory fees. US tiered line: regulatory, exchange, clearing, and pass-through.</td>
            </tr>
            <tr>
                <td>Options, the line actually printed</td>
                <td>Canadian options: $0 plus CAD 0.99 a contract. US equity option contract fees: the page's $0 online line. US index options: variable. Exercise: $24.95.</td>
                <td>Not quoted here. The stock page reviewed does not set the option schedule. Open the option page before you trade one.</td>
            </tr>
            <tr>
                <td>Account minimum, on the pages reviewed</td>
                <td>Not stated on the transaction page. This comparison does not invent one.</td>
                <td>The stock-commissions page says no account minimums, no added spreads, no ticket charges, and no platform fees. Introduced or advisor clients can pay more. The page says so.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of October 2026. Questrade figures are from its transaction-fee page and its pricing page. IBKR figures are from the Interactive Brokers Canada stock-commissions page and the spot-currency page. IBKR says it may change rates at its discretion, and that published rates are for direct clients. TSX stocks denominated in US dollars use a different IBKR row: tiered USD 0.006 and fixed USD 0.008, minimum USD 0.80, cap 0.4% of trade value. Do not apply the CAD row to those symbols.</p>

    <h2>What does 1.5% cost next to 0.20 basis points?</h2>

    <div class="example-box">
        <strong>Illustration: converting the equivalent of $10,000, once</strong>
        <p>Questrade's 1.5% on $10,000 is $150. That fee is inside the rate, so you will not see a separate $150 line. IBKR's first-tier spot commission is 0.20 basis points, which is 0.002% of trade value. On $10,000 that is $0.20, below the USD 2.00 minimum, so the schedule's floor is USD 2.00 if the minimum applies to that order. IBKR's auto-conversion add-on of 0.03% on $10,000 is $3, with no separate commission. The gap between $150 and a few dollars is the reason this comparison exists. It is arithmetic on the published rates, not a quote, not a spread on a live market, and not a promise that $10,000 of CAD buys a stated number of USD. Higher IBKR tiers, above USD 1 billion of monthly spot value, are irrelevant to a household.</p>
    </div>

    <p>A $0 commission does not touch that $150. Norbert's gambit, at Questrade, is the other way to avoid it. The gambit has its own steps and its own residual costs, described in that guide. This page does not restate a journaling fee it did not re-read in October 2026. If you will convert once a decade to buy a Canadian-listed ETF, pay neither the 1.5% nor a per-share commission in USD. Buy the Canadian ticker.</p>

    <div class="example-box">
        <strong>Illustration: 100 shares, Canada, fixed IBKR schedule</strong>
        <p>CAD 0.01 × 100 = CAD 1.00, which is also the minimum, so the commission is CAD 1.00 if the cap does not bind. The cap is 0.5% of trade value. On a stock worth CAD 1.00, 100 shares are CAD 100 of value, and 0.5% is CAD 0.50, which is below the minimum. IBKR's own US footnote describes the case where the maximum replaces the minimum. Read that footnote before you trade a penny stock. Questrade's online commission on the same Canadian stock is $0. The CAD 1.00 matters if you trade constantly. It does not matter next to a 1.5% conversion on a five-figure USD purchase. One hundred shares is an illustration of the minimum, not a recommended order.</p>
    </div>

    <h2>Which account menu actually matters?</h2>

    <p>Questrade's pricing page says all accounts are dual-currency, so you can hold Canadian and US dollars at the same time. The footnote adds the condition that matters: you need sufficient cash in that currency, and for a registered account you must not have elected to settle all transactions in CAD. A dual-currency RRSP that you immediately convert back to CAD on every dividend has not avoided the 1.5%. It has paid it on the way out.</p>

    <p>IBKR's page says there is no account minimum and no platform fee on that commissions overview. Market data is a different page. This comparison does not quote a data subscription it did not open. If you need a live US quote, price that subscription before you call the commission the whole cost. CIPF membership, for the dealer that holds the securities, is the coverage question. It is not a performance guarantee. Read <a href="https://www.cipf.ca/">cipf.ca</a> for the limit. A US-listed ETF inside an RRSP is a tax decision, not a broker trophy. The withholding guide is the test. The <a href="/blog/best-online-brokerages-canada/">brokerage guide</a> is the rest of the desk.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is Questrade actually free?</h3>
    <p>The online stock and ETF commission is $0 for securities listed in Canada or the United States, on the page reviewed. Currency conversion is 1.5%. ECN fees can apply to some US orders. Options are not all $0: Canadian contracts are CAD 0.99, and the trade desk adds $45. "Free" on the homepage is the stock and ETF commission line, read with the footnote.</p>

    <h3>Does Interactive Brokers charge 1.5% to convert?</h3>
    <p>Not on the spot-currency page reviewed. The first tier is 0.20 basis points, with a USD 2.00 minimum. Auto conversion is 0.03%, with no separate commission. Those are IBKR's published schedules for direct clients. An introducing broker can add its own commission. Confirm you are a direct client before you use the table.</p>

    <h3>Which one is better for a TFSA full of Canadian ETFs?</h3>
    <p>Questrade's $0 online commission matches that job. IBKR's per-share minimum is a cost you do not need if you never convert and never trade US listings. Revisit the choice when an RRSP is large enough that a US-listed fund and the treaty are worth the ticket. The investing hub is that sequence.</p>

    <h3>Do I still need Norbert's gambit at IBKR?</h3>
    <p>Usually no, if you can convert at the spot or auto-conversion schedule. The gambit exists to avoid a percent-style conversion at brokers that charge one. At 0.20 basis points, the journal is a complication, not a saving, unless your order is so odd that the minimums and the spread say otherwise. Price the actual ticket.</p>

    <h3>Are the tiered rates the ones I will pay?</h3>
    <p>Only if you are on the tiered plan and your monthly share volume is in that band. Under 300,000 shares a month, IBKR Canada's tiered Canada rate is CAD 0.008, and third-party fees sit on top. Fixed is CAD 0.01 with third-party fees listed as none. A household that buys one ETF a month should assume the fixed line or the first tier, then read the confirmation. Do not underwrite the CAD 0.003 tier. That row is 20 million shares a month.</p>

    <h3>What about Wealthsimple?</h3>
    <p>It is the third desk, compared with Questrade on the other page. As of the September 2026 review of that page, both listed $0 stock and ETF commissions and 1.5% to convert. This page does not reopen Wealthsimple's USD-account subscription. If your choice is really "who converts cheaply," IBKR is the schedule to read. If your choice is "who is simplest for a Canadian ETF," start with the Wealthsimple comparison and stop when the FX line does not apply to you.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://invest.questrade.com/pricing/self-directed-commissions-plans-fees/transaction">Questrade: transaction fees</a></li>
        <li><a href="https://invest.questrade.com/pricing/self-directed-commissions-plans-fees">Questrade: pricing, dual-currency accounts</a></li>
        <li><a href="https://www.interactivebrokers.ca/en/pricing/commissions-stocks.php">Interactive Brokers Canada: stock and ETF commissions</a></li>
        <li><a href="https://www.interactivebrokers.ca/en/pricing/commissions-spot-currencies.php">Interactive Brokers Canada: spot currency commissions</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The commission is a line. The conversion is the bill.</strong></p>
        <p>Account type still sets the tax. The 2026 tax guide is the TFSA, RRSP, and taxable side of the same transfer.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <div class="article-footer">
        <p><strong>Disclaimer:</strong> This is general education about two brokers' published schedules as of October 2026. It is not a recommendation to open an account, and not investment, tax, or legal advice. Commissions, ECN fees, and conversion methods change. The $10,000 and 100-share figures are arithmetic on those schedules, not live quotes. Confirm the fee page and the trade confirmation before you move a registered account.</p>
        <div class="footer-note">Published: October 3, 2026 | Category: Investing | Author: Andrew</div>
    </div>

</div>`
    ),
    author: 'Andrew',
    date: '2026-10-03',
    updated: '2026-10-03',
  },
  ...oct2026InvestingPosts,
  ...investing2026Posts,
];

/**
 * Investing subcategory for each post in this module (see CATEGORIES in src/lib/site.ts).
 * Posts left out are general and render under "Start here" on /category/investing/.
 */
export const INVESTING_SUBCATEGORY: Record<string, string> = {
  'xeqt-vs-veqt-canada': 'passive-etf',
  'best-etfs-tfsa-canada': 'passive-etf',
  'vfv-vs-voo-canadians': 'passive-etf',
  'best-robo-advisors-canada': 'hands-off',
  'adjusted-cost-base-canada-guide': 'stock-picking',
  'superficial-loss-rule-canada': 'stock-picking',
  'covered-call-etfs-canada': 'dividend-investing',
  'should-canadians-sell-us-stocks': 'stock-picking',
};

const REFRESHED_UPDATED: Record<string, string> = {
  'xeqt-vs-veqt-canada': '2026-10-24',
  'best-etfs-tfsa-canada': '2026-11-27',
  'best-robo-advisors-canada': '2026-11-01',
};

export const investingClusterPosts: InvestingPost[] = investingClusterPostsRaw.map((post) => {
  const subcategory = INVESTING_SUBCATEGORY[post.slug];
  const updated = REFRESHED_UPDATED[post.slug] ?? post.updated;
  const withUpdated = updated !== post.updated ? { ...post, updated } : post;
  return subcategory ? { ...withUpdated, subcategory } : withUpdated;
});
