import type { PostVideoFields } from '../lib/post-video';
type BudgetPost = {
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
} & PostVideoFields;

const meta = {
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  author: 'Andrew',
  date: '2026-09-27',
  updated: '2026-09-27',
} as const;

function budgetPost(
  slug: string,
  title: string,
  excerpt: string,
  content: string
): BudgetPost {
  return {
    ...meta,
    title,
    slug,
    excerpt,
    image: `/images/blog/${slug}.png`,
    content,
  };
}

const published = 'September 27, 2026';

const footer = `<div class="article-footer">
        <p><strong>Disclaimer:</strong> This is general education about Canadian deposits, cash ETFs, GICs, everyday accounts, budgeting tools, and insolvency options as of September 2026. It is not a rate quote, a product ranking, or deposit-insurance, investment, tax, credit, or legal advice. Rates, MERs, yields, fees, and app prices change. Figures are tied to issuer, fund, Bank of Canada, CDIC, or Office of the Superintendent of Bankruptcy pages reviewed in September 2026. Arithmetic on those figures is an illustration, not a maturity quote. Confirm the live page, your contribution room, and your coverage before you move money. Insolvency decisions belong with a Licensed Insolvency Trustee.</p>
        <div class="footer-note">Published: ${published} | Category: Budgeting &amp; Saving | Author: Andrew</div>
    </div>`;

export const budgetingClusterPosts: BudgetPost[] = [
  budgetPost(
    'canadian-cash-management-guide',
    'Canadian Cash Management Guide: HISAs, GICs, Cash ETFs, and T-Bills',
    'In September 2026 the Bank of Canada target is 2.25%. Park cash in a deposit, a GIC, or a cash ETF only after you know the date you need it.',
    `<div class="container">

    <div class="hook">
        Short-term money in Canada is a date, a legal form, and a tax location. In September 2026 the Bank of Canada’s target for the overnight rate is <span class="highlight">2.25%</span>, unchanged at the 2 September announcement. A high-interest savings account, a GIC, and a cash ETF are three different contracts sitting near that rate. The headline yield is the last input.
    </div>

    <p>This is the hub for the budgeting cluster. Ongoing deposit rates versus offers that expire are <a href="/blog/best-high-interest-savings-accounts-canada/">best high-interest savings accounts</a>. CASH, PSA, and CBIL are <a href="/blog/cash-vs-psa-vs-cbil-hisa-etf/">three cash ETFs compared</a>. Locking slices of a known date is <a href="/blog/gic-ladder-canada/">how to build a GIC ladder</a>. Coverage above one pile of $100,000 is <a href="/blog/cdic-coverage-explained-canada/">CDIC, explained</a>. The account that pays the bills is <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing</a>. The tool that assigns the dollars is <a href="/blog/best-budgeting-apps-canada/">budgeting apps</a>. When the bills have already won, the legal fork is <a href="/blog/consumer-proposal-vs-bankruptcy-canada/">a consumer proposal versus bankruptcy</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The Bank of Canada target was 2.25% on 2 September 2026. Deposit rates and ETF yields move around that target. They are not the target.</li>
            <li>A HISA or GIC at a CDIC member can be an eligible deposit. A cash ETF is a security. CDIC’s page lists ETFs as not eligible.</li>
            <li>EQ Bank’s rates page, effective 16 September 2026, shows 1.00% on the Personal Account, or 2.75% with qualifying pay deposits. Notice savings is 2.35% (10-day) or 2.75% (30-day).</li>
            <li>Global X listed CASH’s annualized distribution yield at 2.02% as at 24 September 2026, and CBIL’s at 2.15% as at 2 September 2026. Purpose showed a 2.18% net yield on PSA on 25 September 2026.</li>
            <li>Interest outside a TFSA, RRSP, or FHSA is fully taxable. Compare the after-tax figure, then the date you can actually spend the dollar.</li>
        </ul>
    </div>

    <h2>Where should a dollar you might spend actually sit?</h2>

    <p>Write the spending date before you write the product. Money for a bill this week is not the same contract as money for a roof in four years. The older decision framework, without a live rate table, is <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETF</a>. This page is the map those vehicles hang on. How large the cash pile should be is the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency-fund guide</a>, not a yield contest.</p>

    <table>
        <caption>Short-term vehicles, as of September 2026. Rates are not in this table. They are in the spokes, with the date of the page that stated them.</caption>
        <thead>
            <tr>
                <th>Vehicle</th>
                <th>What you hold</th>
                <th>When you can spend it</th>
                <th>What it is not</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Everyday savings or a combined chequing account</td>
                <td>A deposit, if the institution is a CDIC member and the product is an eligible deposit</td>
                <td>Usually the same day or the next, inside transfer limits. EQ’s own page says an EFT to a linked bank takes two to three business days.</td>
                <td>A rate that survives after a direct-deposit hurdle or a teaser ends. Read <a href="/blog/best-high-interest-savings-accounts-canada/">ongoing versus promo</a>.</td>
            </tr>
            <tr>
                <td>Notice savings</td>
                <td>A deposit you have agreed not to touch until the notice period runs</td>
                <td>EQ lists 10 days at 2.35% and 30 days at 2.75%, effective 16 September 2026</td>
                <td>An emergency fund. The notice is the product.</td>
            </tr>
            <tr>
                <td>GIC</td>
                <td>A term deposit. EQ says its GICs are non-redeemable once the cancellation window closes.</td>
                <td>The maturity date. A ladder, not a single five-year lock, is <a href="/blog/gic-ladder-canada/">the ladder</a>.</td>
                <td>Five separate CDIC limits. Rungs at one member in one name share a category.</td>
            </tr>
            <tr>
                <td>HISA ETF or T-bill ETF</td>
                <td>Units. CASH holds bank deposits. CBIL holds Government of Canada treasury bills. PSA’s page describes both bank deposits and T-bills.</td>
                <td>After you sell and your broker releases the cash. Purpose describes PSA liquidity as T+1.</td>
                <td>A CDIC deposit. Global X states that CASH and CBIL are not covered by CDIC. Purpose states the same for its fund securities.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of September 2026. It is a sequence, not a quote. The Bank of Canada’s next fixed announcement date on the schedule reviewed is 28 October 2026.</p>

    <h2>What is the rate environment, not the ad?</h2>

    <p>The target for the overnight rate was cut by 0.25 percentage points on 29 October 2025, from 2.50% to 2.25%, and the Bank’s table shows 2.25% at every announcement since, including 2 September 2026. Deposit specials and fund distributions are priced off that short end. They are not promised to match it. A page that still shows a 2024 yield is describing a different policy rate.</p>

    <div class="example-box">
        <strong>Illustration, not a forecast: why the second page matters</strong>
        <p>EQ’s Personal Account base rate on the 16 September 2026 rates page is 1.00%. The 2.75% line is 1.00% plus a 1.75% bonus, and the product page pays that bonus only while qualifying direct deposits of pay total at least $2,000 a month. Someone who screenshots 2.75% and then never sets up the deposit earns the base. That gap, 1.75 percentage points, is the whole “ongoing versus promo” argument. The full table is the HISA post.</p>
    </div>

    <h2>Which account should hold the cash?</h2>

    <p>Interest is fully included in income outside a registered account. There is no dividend tax credit on a savings distribution. The character of that income is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>. Your marginal rate is the <a href="/blog/federal-tax-brackets/">federal brackets</a> plus the <a href="/blog/provincial-tax-rates/">provincial rates</a>, not a number this page will invent.</p>

    <ul>
        <li><strong>TFSA.</strong> Interest inside the account is not taxed. The cost is room you might rather fill with a long-term holding. Withdrawn room generally returns the next 1 January, not the day you take the money out. The account is the <a href="/blog/tfsa-strategies/">TFSA guide</a>. January funding is the <a href="/blog/tfsa-contribution-optimization/">contribution guide</a>. The year’s dollar limit is the <a href="/blog/contribution-limits/">limits table</a>.</li>
        <li><strong>RRSP.</strong> A poor home for money you may need. A withdrawal is included in income and the room does not come back. Do not hide an emergency fund here for the deduction. The account order is <a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP versus TFSA versus FHSA</a>.</li>
        <li><strong>FHSA.</strong> The right pocket for a down payment that has a date, and the wrong pocket for an equity bet if that date is close. Cash or a GIC inside it is a horizon decision. The sequence is <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA sequencing</a> and the <a href="/blog/fhsa-guide/">FHSA guide</a>.</li>
        <li><strong>Non-registered.</strong> The default for a balance that does not fit in unused registered room and that you might spend without wanting a registered withdrawal. Track the interest. A T5 or a T3 is not optional because the amount felt small.</li>
    </ul>

    <div class="warning-box">
        <strong>A cash ETF inside a TFSA is still a security:</strong>
        <p>The shelter removes tax on the distribution. It does not turn the units into a deposit, and it does not make the units CDIC-insured. Room used on cash is room not used on the equity sleeve in <a href="/blog/diy-etf-portfolio-asset-location-canada/">the asset-location map</a>. If you will fill the TFSA with long-term holdings anyway, the emergency slice can sit in a taxable deposit and the TFSA can stay invested.</p>
    </div>

    <h2>How do you insure more than one pile?</h2>

    <p>CDIC’s depositor page states that each insurance category is protected separately up to $100,000, including principal and interest, and that a person with deposits in more than one category can have more than $100,000 of coverage in total. The categories named on that page are deposits in one name, joint deposits, RRSP, RRIF, TFSA, RDSP, RESP, FHSA, and trusts. Mutual funds, stocks, bonds, ETFs, and crypto are listed as not eligible. EQ Bank’s own FAQ says deposits under the EQ Bank and Equitable Bank names are aggregated: they are one member, not two. The stacking rules, including the Wealthsimple trust structure, are the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>.</p>

    <h2>How does the cash pile connect to the rest of the household?</h2>

    <p>A rate does not fix a leak. The transfer that fills the pile is the <a href="/blog/cash-flow-system-canada/">cash-flow system</a> and the <a href="/blog/money-automation-stack-canada/">automation stack</a>. The share of income that transfer should be is <a href="/blog/saving-rate-targets-canada/">saving-rate targets</a>. Two people running two systems is <a href="/blog/couples-money-system-canada/">the couples system</a>. Subscriptions and telecom bills that never touch the savings rate are the <a href="/blog/fixed-cost-audit-canada/">fixed-cost audit</a>. Spending that belongs on a card, not in the HISA, is <a href="/blog/best-credit-cards-canada/">the credit-card hub</a>.</p>

    <p>Debt changes the order. A balance charging a high purchase rate is usually a worse place to leave money than a 2-something percent deposit. The fair comparison, including the cases where investing still wins, is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>. If the unsecured debts are already past what a budget can clear, stop rate-shopping and read the insolvency comparison. A Licensed Insolvency Trustee, not a blog, files either process.</p>

    <div class="tip-box">
        <strong>Put a review date on the winner:</strong>
        <p>Once a quarter, open the deposit page and the ETF page on the same day. Write the rate you will earn after the hurdle, after the MER, and after tax. The <a href="/blog/how-to-invest-canada-guide/">investing guide</a> is where cash stops and a portfolio starts. Cash is a parking spot. It is not an asset allocation.</p>
    </div>

    <h2>Frequently asked questions</h2>

    <h3>Is a HISA or a cash ETF better in 2026?</h3>
    <p>Whichever you can spend on the day you named, after tax and after the fee. A deposit at a CDIC member is the first layer if you might need it inside a few days and the product is an eligible deposit. A cash ETF can suit a larger balance you can wait to sell, once you have subtracted the MER and accepted that CDIC does not cover the units. Compare today’s pages, not a screenshot. The vehicle post and the three-ticker post do that split.</p>

    <h3>Does the Bank of Canada rate equal my savings rate?</h3>
    <p>No. The target was 2.25% as of the 2 September 2026 announcement. Banks and fund managers set their own rates around that policy rate, and they change them on their own calendars. EQ’s 1.00% base and 2.75% bonus, effective 16 September 2026, are both real and neither is 2.25%. Read the issuer page the day you move the money.</p>

    <h3>Should emergency savings go in a TFSA?</h3>
    <p>Only if you will not fill that room with a long-term holding anyway. The shelter on interest is real. The cost is the room, and a withdrawal does not restore the room until the next calendar year. A taxable HISA plus a TFSA full of the portfolio you meant to own is often the cleaner split. The emergency-fund guide sizes the pile. This guide only places it.</p>

    <h3>Are EQ Bank and Equitable Bank separately insured?</h3>
    <p>Not on EQ’s own description. The bank says deposits made under both names are aggregated for CDIC purposes, up to $100,000 per insured category per depositor. A Personal Account and a GIC in the same name at that member share the “one name” category. A joint deposit is a different category. Confirm the member on CDIC’s list before you treat a trade name as a second insurer.</p>

    <h3>Where do GICs fit if rates might fall?</h3>
    <p>A ladder locks a slice each year so you are not guessing the whole balance on one day. EQ’s non-registered table, reviewed 27 September 2026, is the rate card in the ladder post. The rate on the rung you buy next year is not on that card. If you might need the money early, EQ says the GIC is non-redeemable after the cancellation period. Use a deposit instead.</p>

    <h3>What if the cash is actually a debt problem?</h3>
    <p>Then the yield is the wrong worksheet. Compare the after-tax interest you earn with the interest you are paying, using the debt-payoff post. If unsecured debts are beyond a repayment you can finish, the OSB describes a consumer proposal for individuals whose debts do not exceed $250,000, not counting a mortgage on a principal residence, and a bankruptcy with a different clock. That comparison is its own article. Talk to a Licensed Insolvency Trustee before you file either one.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/">Bank of Canada: policy interest rate</a></li>
        <li><a href="https://www.eqbank.ca/rates">EQ Bank: rates and accounts</a>, effective 16 September 2026</li>
        <li><a href="https://www.cdic.ca/depositors/whats-covered/">CDIC: what’s covered</a></li>
        <li><a href="https://www.globalx.ca/product/cash">Global X: CASH</a> and <a href="https://www.globalx.ca/product/cbil">CBIL</a></li>
        <li><a href="https://www.purposeinvest.com/funds/purpose-high-interest-savings-fund">Purpose: High Interest Savings Fund (PSA)</a></li>
    </ul>

        <p><strong>Related:</strong> <a href="/blog/gic-vs-hisa-canada/">GIC vs HISA: where your cash should sit</a> &middot; <a href="/blog/eq-bank-review/">EQ Bank review: Personal Account, GICs and transfers</a> &middot; <a href="/blog/emergency-fund-calculator-canada/">Emergency fund calculator for Canadians, with EI built in</a></p>

    <div class="cta-section">
        <p><strong>The rate is a quote. The tax on the interest is a return.</strong></p>
        <p>Marginal rates decide what a taxable HISA actually pays you. The 2026 tax guide is that half of the comparison.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer}

</div>`
  ),

  {
    ...budgetPost(
    'best-high-interest-savings-accounts-canada',
    "Best High-Interest Savings Accounts in Canada (2026): Ongoing Rates vs Promos",
    "EQ Bank\u2019s Personal Account pays 1.50%, or 3.00% with $2,000 of monthly pay deposits, effective 3 November 2026. A teaser that expires is a different product from an ongoing rate with a printed hurdle.",
    `<div class="container">

    <div class="hook">
        The savings rate that matters is the one still posted after the offer ends. As of EQ Bank’s rates page, effective <span class="highlight">3 November 2026</span>, the Personal Account pays <span class="highlight">1.50%</span> as a base, or <span class="highlight">3.00%</span> with at least $2,000 of qualifying monthly direct deposits. Wealthsimple’s chequing page still lists <span class="highlight">1.25% / 1.75% / 2.25%</span> by asset tier. The Bank of Canada’s overnight target rose to <span class="highlight">2.50%</span> on 28 October 2026. This guide is how to read those pages without confusing a teaser with an ongoing rate.
    </div>

    <p>The map of deposits, GICs, and cash ETFs is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a>. How a fund yield compares once fees and tax land is <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETF</a>. The rest of this cluster sits on the <a href="/category/budgeting-saving/">Budgeting &amp; Saving hub</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Write down the rate in month six, not the rate in the ad. If the page does not say what happens when the offer ends, you do not have an ongoing quote.</li>
            <li>EQ’s 3.00% Personal Account line needs at least $2,000 a month of qualifying direct deposits. Without them the posted base is 1.50%. Both lines are effective 3 November 2026 on EQ’s rates page.</li>
            <li>EQ notice savings pays 2.50% with 10 days’ notice or 3.00% with 30 days’ notice on that same page. The wait is the product. It is a bad first-layer emergency fund.</li>
            <li>Wealthsimple’s chequing page lists 1.25% (Core), 1.75% (Premium), and 2.25% (Generation), with a 0.5 point boost for Core and Premium if at least $2,000 is direct-deposited in 30 days, capped at 2.25%. Wealthsimple says those rates have no set end date and that they follow Bank of Canada changes.</li>
            <li>Tangerine’s rates index still advertises a special-offer “5.00% boost” in the nav on 5 November 2026, but the public rates table did not return a readable base rate in a static fetch. Simplii’s rates page likewise showed no readable savings percentage. This page does not invent either number.</li>
        </ul>
    </div>

    <div class="callout">
        <p><strong>Choose an ongoing rate if…</strong> you will still qualify next quarter, because the hurdle is a direct deposit or an asset tier you already meet. <strong>Treat a line as a promo if…</strong> it has an expiry, a new-client gate, a balance cap, or FAQ wording that calls it a promotion even when the rates table prints no end date.</p>
    </div>

    <h2>What is an ongoing rate, and what is a promo?</h2>

    <p>An ongoing rate is the number the institution says it pays now, with the conditions printed beside it, and with no calendar end on the page you are reading. It can still change when the Bank of Canada moves, or when the issuer revises the sheet. “Ongoing” means “not a dated teaser,” not “guaranteed forever.”</p>

    <p>A promo is a higher number with an expiry, a cap on which dollars earn it, or a requirement that you be a new client. The honest test is mechanical. Copy the rate, the hurdle, and the end language into one note. If any of those three is missing, you do not have a complete quote.</p>

    <p>EQ’s Personal Account FAQ uses the word “promotion” for the 3.00% line and, in the same set of answers, says existing customers earn it for as long as qualifying deposits stay at or above $2,000 a month. The rates page, effective 3 November 2026, prints the 1.50% / 3.00% split with no calendar end. Both facts belong in the same note.</p>

    <h2>Which rates were actually on the issuer pages?</h2>

    <p>The table is limited to pages that returned a number on 5 November 2026. Tangerine’s rates index describes a savings account and a special-offer “5.00% boost,” but the base rate did not render as a readable percentage in a static fetch. Simplii’s savings rate page likewise returned no usable percentage. Neither bank is invented into the table.</p>

    <table>
        <caption>Deposit rates read from issuer pages on 5 November 2026. EQ’s table is effective 3 November 2026. Wealthsimple dates the comparison on its chequing page.</caption>
        <thead>
            <tr>
                <th>Account</th>
                <th>Posted rate</th>
                <th>What you must do</th>
                <th>What the page says about the end</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>EQ Bank Personal Account</td>
                <td>1.50% base, or 3.00% (1.50% plus a 1.50% bonus)</td>
                <td>Direct deposits of pay totalling at least $2,000 in the month, for the bonus</td>
                <td>Bonus continues while the deposits continue. The FAQ also calls the bonus a promotion. No end date was printed on the rates page.</td>
            </tr>
            <tr>
                <td>EQ Bank Joint Account</td>
                <td>Same 1.50% / 3.00% split</td>
                <td>Same direct-deposit test</td>
                <td>Same rates page, effective 3 November 2026</td>
            </tr>
            <tr>
                <td>EQ Bank 10-day notice savings</td>
                <td>2.50%</td>
                <td>Give 10 days’ notice to withdraw</td>
                <td>EQ says the rate can change and that it will email you</td>
            </tr>
            <tr>
                <td>EQ Bank 30-day notice savings</td>
                <td>3.00%</td>
                <td>Give 30 days’ notice to withdraw</td>
                <td>Same change language as the 10-day account</td>
            </tr>
            <tr>
                <td>EQ Bank TFSA, FHSA, and RRSP cash savings</td>
                <td>1.75% on each</td>
                <td>Registered room, and the account has to be open</td>
                <td>Posted on the same 3 November 2026 rates page. Not a bonus rate.</td>
            </tr>
            <tr>
                <td>Wealthsimple chequing, Core</td>
                <td>1.25%, or up to 2.25% with the boost</td>
                <td>Under $100,000 in assets for the 1.25% tier. A further 0.5 point if at least $2,000 is direct-deposited in 30 days, and not above 2.25%</td>
                <td>Wealthsimple says the rates have no set end date and that they follow Bank of Canada changes. They can still change.</td>
            </tr>
            <tr>
                <td>Wealthsimple chequing, Premium</td>
                <td>1.75% above $100,000 in assets, plus the same 0.5 point boost, capped at 2.25%</td>
                <td>The asset tier, and the direct deposit if you want the boost</td>
                <td>Same “no set end date” sentence</td>
            </tr>
            <tr>
                <td>Wealthsimple chequing, Generation</td>
                <td>2.25% at $500,000 or more in assets</td>
                <td>The asset tier. Generation is not eligible for a further 0.5 point, because 2.25% is already the top rate on the page</td>
                <td>Same sentence</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of 5 November 2026. EQ also lists a US-dollar account at 2.50% on that rates page. It is a currency decision, not a Canadian-dollar parking spot. The Bank of Canada’s overnight target was raised by 25 basis points to 2.50% on 28 October 2026; EQ’s Personal Account base and bonus both moved up on the 3 November sheet versus the 16 September sheet this article previously cited.</p>

    <h2>What do you keep after tax?</h2>

    <p>Outside a TFSA, RRSP, or FHSA, interest is included in your income. A posted 3.00% is not 3.00% in your pocket. Multiply by one minus your combined marginal rate. Inside a registered cash account, the posted rate is closer to what you keep, subject to the account’s own rules.</p>

    <div class="example-box">
        <strong>Illustration only: 3.00% at an assumed 40% marginal rate</strong>
        <p>Forty percent is not a Canadian average and not your rate. It is a round number so the arithmetic is easy to check. Keep 60% of the interest: 3.00% times 0.60 is <strong>1.80%</strong> after tax. The same math on EQ’s 1.50% base is <strong>0.90%</strong> after tax. On $10,000 left for a year, that is about $180 versus $90 before you count compounding nuances. The $90 gap is what the direct-deposit hurdle is buying — if you already get paid that way. If you will not move your pay, do not quote yourself 3.00%.</p>
    </div>

    <h2>Who is each account actually for?</h2>

    <ul>
        <li><strong>You already direct-deposit a paycheque of at least $2,000.</strong> EQ’s 3.00% is the ongoing line to beat on the pages reviewed, with the bonus condition written next to it. Wealthsimple Core or Premium can reach 2.25% with the same style of deposit boost.</li>
        <li><strong>You will not move your pay.</strong> Do not quote yourself 3.00%. EQ’s base is 1.50%. Wealthsimple Core at 1.25%, or 1.75% with the boost if you somehow qualify another way, is the honest comparison set.</li>
        <li><strong>The dollar has a date and you can wait.</strong> Notice savings pays for the wait. A 30-day notice account at 3.00% matches the Personal Account bonus rate on EQ’s sheet, but it is not the rent money. The first emergency layer stays instantly available.</li>
        <li><strong>The dollar is a house down payment inside an FHSA.</strong> EQ’s FHSA cash rate on the page was 1.75%, not the 3.00% personal-account bonus. Match the product to the room.</li>
    </ul>

    <div class="warning-box">
        <strong>CDIC is not automatic just because the ad says “savings”:</strong>
        <p>CDIC’s coverage pages list eligible deposits (including savings deposits and GICs at member institutions) and products that are not eligible. EQ states that its deposits may be insurable and that Equitable Bank is a CDIC member. Wealthsimple describes extending CDIC protection through partner Canadian financial institutions for chequing balances held in trust. Confirm the live CDIC member list and the product page before you treat a balance as insured.</p>
    </div>

    <h2>How often should you re-check?</h2>

    <p>The Bank of Canada’s target was raised to 2.50% at the 28 October 2026 announcement, and the next date on its 2026 schedule is 9 December. Banks do not have to wait for that calendar. Re-read the issuer rates page when you move a large balance, after each BoC date, and whenever an email says the bonus terms changed.</p>

    <h2>Frequently asked questions</h2>

    <h3>What is the highest ongoing savings rate in Canada right now?</h3>
    <p>This page will not crown one. On the pages reviewed on 5 November 2026, EQ’s 3.00% Personal Account bonus and EQ’s 3.00% 30-day notice account are the top readable Canadian-dollar lines in the table, both with conditions. Wealthsimple tops out at 2.25% on the chequing page. Other banks may pay more; if their rate did not render in a static fetch, they are not invented here.</p>

    <h3>Is EQ’s 3.00% a promo?</h3>
    <p>EQ’s FAQ calls it a promotion and also says you keep it while monthly qualifying pay deposits stay at or above $2,000. The rates page, effective 3 November 2026, prints no end date. Treat it as a conditional ongoing rate: ongoing only while the hurdle is met, and still labelled a promotion in the FAQ.</p>

    <h3>Why isn’t Tangerine or Simplii in the rate table?</h3>
    <p>Their rate pages did not render a usable base savings percentage in a static fetch on 5 November 2026. Tangerine’s site did advertise a special-offer “5.00% boost” in navigation copy the same day. A boost without a readable base is still not a complete quote, so both names stay out of the comparison table.</p>

    <h3>Should I chase a five-month teaser?</h3>
    <p>Only if you will move the money on the day it ends, and only if the after-tax gap beats the hassle. A teaser on new money that then falls to a low base is a calendar task, not a set-and-forget rate.</p>

    <h3>Is a notice account a HISA?</h3>
    <p>It is a savings deposit with a withdrawal delay. EQ pays 2.50% for 10 days’ notice and 3.00% for 30 days’ notice, on the 3 November 2026 page. The rate can look identical to a bonus HISA; the liquidity is not.</p>

    <h3>Does a higher rate change my emergency fund?</h3>
    <p>No. The size of the fund is months of spending you cannot easily cut, set in the emergency-fund guide. A better rate changes how much interest that pile earns, not how large the pile should be.</p>

    <h3>Did EQ’s rates move after the October 2026 BoC hike?</h3>
    <p>Yes, on the pages compared for this refresh. The previous version of this article cited EQ’s 16 September 2026 sheet (1.00% base / 2.75% bonus). The 3 November 2026 sheet shows 1.50% base / 3.00% bonus, with notice savings at 2.50% / 3.00% and registered cash at 1.75%. Always re-read the live page before you move money.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.eqbank.ca/rates">EQ Bank: rates and accounts</a>, effective 3 November 2026 (checked 5 November 2026)</li>
        <li><a href="https://www.eqbank.ca/personal-banking/personal-account">EQ Bank: Personal Account</a> (FAQ: promotion wording, existing-customer eligibility, $2,000 direct-deposit hurdle)</li>
        <li><a href="https://www.eqbank.ca/personal-banking/notice-savings-account">EQ Bank: Notice Savings Account</a></li>
        <li><a href="https://www.wealthsimple.com/en-ca/chequing">Wealthsimple: chequing</a> (tier rates, 0.5 point boost, “no set end date”)</li>
        <li><a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/">Bank of Canada: policy interest rate</a> (2.50% target as of 28 October 2026)</li>
        <li><a href="https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/">Bank of Canada: 28 October 2026 rate announcement</a></li>
        <li><a href="https://www.cdic.ca/depositors/whats-covered/">CDIC: what’s covered</a></li>
        <li><a href="https://www.tangerine.ca/en/rates">Tangerine: rates</a> (special-offer boost copy visible; base rate not readable in static fetch on 5 November 2026)</li>
        <li><a href="https://www.simplii.com/en/rates.html">Simplii Financial: interest rates</a> (no readable savings percentage in static fetch on 5 November 2026)</li>
    </ul>

        <p><strong>Related:</strong> <a href="/blog/eq-bank-review/">EQ Bank review: Personal Account, GICs and transfers</a> &middot; <a href="/blog/gic-vs-hisa-canada/">GIC vs HISA: where your cash should sit</a> &middot; <a href="/blog/koho-review/">KOHO review: fees, interest and credit building</a></p>

    <div class="cta-section">
        <p><strong>A posted rate is not an after-tax rate.</strong></p>
        <p>Interest lands on the T1 at your marginal rate. The 2026 tax guide is how that line is calculated.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer}

</div>`
  ),
    updated: '2026-11-05',
    youtubeId: 'vZtPYzknXyw',
    youtubeTitle: 'Is That 3% HISA Rate Still There Later?',
    youtubeUploadDate: '2026-11-06T04:35:54-05:00',
    youtubeDuration: 'PT5M5S',
  },

  budgetPost(
    'cash-vs-psa-vs-cbil-hisa-etf',
    'CASH vs PSA vs CBIL: Canadian HISA and T-Bill ETFs Compared',
    'As of late September 2026, CASH’s annualized distribution yield is 2.02% and CBIL’s is 2.15%. PSA’s page shows a 2.18% net yield. None is CDIC-insured.',
    `<div class="container">

    <div class="hook">
        CASH, PSA, and CBIL are three Toronto-listed cash funds, not three savings accounts. On the pages reviewed in late September 2026, Global X showed an annualized distribution yield of <span class="highlight">2.02%</span> for CASH (as at 24 September) and <span class="highlight">2.15%</span> for CBIL (as at 2 September). Purpose showed a net yield of <span class="highlight">2.18%</span> for PSA on 25 September, next to a separate 2.35% figure the same day. None of those yields is a CDIC deposit rate.
    </div>

    <p>Where a deposit still beats a fund is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a> and the <a href="/blog/best-high-interest-savings-accounts-canada/">HISA comparison</a>. The older structure piece, written before these yields, is <a href="/blog/hisa-vs-cash-etf-canada/">HISA versus cash ETF</a>. Brokerage costs around the trade are <a href="/blog/best-online-brokerages-canada/">online brokerages</a> and <a href="/blog/wealthsimple-vs-questrade/">Wealthsimple versus Questrade</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>CASH holds bank deposit accounts. CBIL holds Government of Canada treasury bills generally under three months. PSA’s page says it holds Schedule I bank deposits and short-term Government of Canada treasury bills. PSA is the blend.</li>
            <li>Global X lists a 0.10% management fee, plus sales tax, on both CASH and CBIL. CASH’s MER is 0.11% as at 30 June 2026. CBIL’s MER is 0.11% as at 31 December 2025.</li>
            <li>Purpose’s PSA page on 25 September 2026 showed 2.35% and a net yield of 2.18%, with a unit price of $50.09. A 0.17% figure on that page is dated 30 June 2026. Confirm which line is the fee before you subtract it twice.</li>
            <li>Global X states that CASH and CBIL are not covered by CDIC. Purpose states that its investment-fund securities are not covered by CDIC either.</li>
            <li>Distributions are interest income outside a registered account. A higher yield that you then pay tax on can lose to a deposit you were already going to hold.</li>
        </ul>
    </div>

    <div class="callout">
        <p><strong>Choose CASH if…</strong> you want bank-deposit exposure inside a fund and you accept bank credit rather than Government of Canada bills. <strong>Choose CBIL if…</strong> you want the fund’s assets to be short Government of Canada treasury bills and you accept that the yield follows T-bill rates, not a bank’s posted savings rate. <strong>Choose PSA if…</strong> you want Purpose’s mix of bank deposits and T-bills and you have checked the net-yield line, not only the larger percentage on the same page. <strong>Choose a HISA instead if…</strong> you need CDIC treatment or same-day spending money.</p>
    </div>

    <h2>What does each fund actually hold?</h2>

    <p>The ticker is not the holding. Global X says CASH invests primarily in high-interest deposit accounts with Canadian banks, and that it seeks monthly income while preserving capital and liquidity. The same manager says CBIL seeks interest income from Government of Canada treasury bills with remaining maturities generally under three months, and it describes those bills as backed by the full faith and credit of the Canadian government. That is a credit difference, not a marketing adjective. A bank deposit inside a fund is a claim on the bank, held by the fund. A treasury bill is a claim on the federal government, held by the fund. You own units either way.</p>

    <p>Purpose’s description of PSA is both. The page says the fund allocates to high-interest deposit accounts with Schedule I Canadian banks and to short-term Bank of Canada treasury bills. Comparing PSA with CASH as if both were pure bank-deposit funds, or with CBIL as if both were pure T-bill funds, skips the sentence Purpose wrote. Read the holdings on the day you buy. They change.</p>

    <h2>What were the yields and fees on the day the pages were read?</h2>

    <table>
        <caption>Figures taken from the manager pages reviewed on 27 September 2026. Each cell keeps the “as at” date the manager printed. Yields are not comparable to each other without reading the definition under the number.</caption>
        <thead>
            <tr>
                <th></th>
                <th>CASH (Global X)</th>
                <th>PSA (Purpose)</th>
                <th>CBIL (Global X)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>What the page calls the yield</td>
                <td>Annualized distribution yield 2.02% as at 24 September 2026. Gross yield 2.16% effective 8 July 2026. 12-month trailing yield 2.06% as at 31 August 2026.</td>
                <td>Net yield 2.18% on 25 September 2026. The same page also displayed 2.35% dated 25 September 2026. This article does not relabel 2.35% as “gross” because the static text did not.</td>
                <td>Annualized distribution yield 2.15% as at 2 September 2026. 12-month trailing yield 2.23% as at 31 August 2026.</td>
            </tr>
            <tr>
                <td>Management fee</td>
                <td>0.10%, plus applicable sales tax</td>
                <td>Not cleanly labelled in the static fetch. Do not guess.</td>
                <td>0.10%, plus applicable sales tax</td>
            </tr>
            <tr>
                <td>MER</td>
                <td>0.11% as at 30 June 2026. TER 0.00% the same date.</td>
                <td>A 0.17% figure is dated 30 June 2026 on the page. Confirm whether that line is the MER or the management fee.</td>
                <td>0.11% as at 31 December 2025. TER 0.00% the same date.</td>
            </tr>
            <tr>
                <td>Recent price or NAV</td>
                <td>NAV $50.07 as at 24 September 2026</td>
                <td>$50.09 on 25 September 2026</td>
                <td>Not used here. Net assets were listed at about $2.73 billion as at 2 September 2026.</td>
            </tr>
            <tr>
                <td>Latest distribution cited</td>
                <td>$0.08430 per unit, ex-dividend 31 August 2026, paid 8 September 2026</td>
                <td>Not copied. The page says interest is calculated daily and paid monthly.</td>
                <td>$0.08970 per unit in the distribution metrics as at 31 August 2026</td>
            </tr>
            <tr>
                <td>CDIC</td>
                <td>Global X: the ETF is not covered by CDIC</td>
                <td>Purpose: investment-fund securities are not covered by CDIC</td>
                <td>Global X: the ETF is not covered by CDIC</td>
            </tr>
            <tr>
                <td>Liquidity language</td>
                <td>Can be bought or sold through the trading day. Your broker still has to release the cash.</td>
                <td>Purpose says daily liquidity (T+1)</td>
                <td>Exchange-traded. Global X also warns the fund may not hold a constant NAV.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of 27 September 2026. Global X defines the annualized distribution yield as the most recent regular distribution, annualized, divided by current NAV. That is not the gross yield, and it is not a forecast. CASH’s August distribution of $0.08430 was lower than its July distribution of $0.10000 on the same distribution table. The yield you saw in July was not the yield the August payment produced.</p>

    <div class="example-box">
        <strong>Illustration: one month of CASH’s August distribution on a round unit count</strong>
        <p>The 31 August 2026 cash distribution was $0.08430 per unit. Two hundred units, a $10,014 position if the 24 September NAV of $50.07 still applied, would have been paid $16.86 for that month. Annualize that single month and you get $202.32, about 2.02% of $10,014, which is why the annualized yield and the latest distribution agree and why a fatter month would not. This is arithmetic on Global X’s figures. It is not a projection, and it ignores any premium or discount you pay to get in or out. CASH’s own price-and-NAV block showed a 0.02% premium or discount figure as at 24 September 2026. Small is not zero.</p>
    </div>

    <h2>Why can the “higher yield” still lose?</h2>

    <p>Three subtractions sit between the headline and the dollar you keep.</p>

    <ul>
        <li><strong>The MER is already inside the net figure, or it is not.</strong> Global X’s gross yield on CASH, 2.16% effective 8 July 2026, is not the annualized distribution yield of 2.02%. Do not subtract the 0.11% MER from the 2.02% a second time unless the facts sheet tells you the yield is gross. Purpose’s page shows both 2.35% and a 2.18% net yield. Use the net line, and confirm the label, so you do not haircut it twice. How a fee compounds when the gap is real is the <a href="/blog/mer-drag-index-funds-canada/">MER drag guide</a>.</li>
        <li><strong>Tax.</strong> Outside a registered account the distribution is interest. There is no dividend tax credit. A fund that leads a deposit by a fraction of a percent can lose that lead at your marginal rate. Brackets are the <a href="/blog/federal-tax-brackets/">federal</a> and <a href="/blog/provincial-tax-rates/">provincial</a> pages. Inside a TFSA the tax gap closes and the room cost remains. That trade is the <a href="/blog/tfsa-strategies/">TFSA guide</a>.</li>
        <li><strong>The day you need the money.</strong> Purpose’s T+1 line is about the fund. Your broker can hold the proceeds again before an EFT to your bank. A deposit you have already withdrawn from is the first layer in the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency-fund guide</a>. These ETFs are a second layer at best.</li>
    </ul>

    <div class="warning-box">
        <strong>Government of Canada risk is not a fixed price:</strong>
        <p>CBIL’s bills are federal obligations. Global X still says there is no assurance the fund will keep a constant NAV, and that you may not get back the full amount invested. A T-bill ETF can move a little when rates move or when many people sell. “Government” is not CDIC, and it is not a GIC. The lock-up alternative, if you can name the date, is the <a href="/blog/gic-ladder-canada/">GIC ladder</a>.</p>
    </div>

    <h2>Who should not buy any of the three?</h2>

    <p>Do not buy them with the rent, with money that has to move this week, or with the belief that a unit is a savings account. Do not buy all three and call it diversification. They are three versions of short-term cash. Pick the credit you meant to own, bank deposits or treasury bills or Purpose’s mix, and hold one. If the dollar is a long-term investment you are nervous about, none of these is the portfolio. The portfolio is <a href="/blog/how-to-invest-canada-guide/">how to invest in Canada</a>.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is CASH safer than CBIL?</h3>
    <p>They are safer against different things. CASH, on Global X’s description, holds bank deposit accounts, so the credit is bank credit inside a fund that is not itself CDIC-insured. CBIL holds short Government of Canada treasury bills. Federal bills are a different issuer than a bank. Neither fund promises a fixed NAV. Safer is the risk you wrote down, not a star rating.</p>

    <h3>Why does PSA show two percentages?</h3>
    <p>On 25 September 2026 Purpose’s page displayed 2.35% and, separately, a net yield of 2.18%. The static version of the page did not attach the word “gross” to 2.35% cleanly enough to repeat that label here. Use the net-yield line when you compare, and read the live page so you know which figure already has the fee removed. A 0.17% line dated 30 June 2026 also needs its label checked before you subtract it from the net yield.</p>

    <h3>Are the distributions eligible Canadian dividends?</h3>
    <p>No. These funds pay interest income. Eligible dividends and the dividend tax credit belong to Canadian equities, which are a different contract and can fall by more than a year of distributions. The distinction is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>. Do not park emergency money in a dividend ETF because the yield looks higher.</p>

    <h3>Can I hold them in a TFSA or FHSA?</h3>
    <p>Global X lists CASH and CBIL as eligible for all registered and non-registered accounts. Purpose lists PSA as registered-account eligible. Eligibility is not a reason. In a TFSA you give up room. In an FHSA you should match the purchase date, which is <a href="/blog/fhsa-home-purchase-sequencing-canada/">FHSA sequencing</a>. In an RRSP you may be locking spending money behind a taxable withdrawal.</p>

    <h3>Does the MER make CASH and CBIL the same fund?</h3>
    <p>The posted management fee is 0.10% plus sales tax on both, and both show a 0.11% MER, dated differently (30 June 2026 for CASH, 31 December 2025 for CBIL). The fee is not the holding. One fund’s assets are bank deposits. The other’s are treasury bills. Buy the holding. The fee is the tie-breaker only after the holding is the one you wanted.</p>

    <h3>What yield should I compare with my HISA?</h3>
    <p>The net yield you would earn after the fee, on the same day, after tax if the account is taxable, minus the hassle of selling. For CASH, do not compare a July gross yield of 2.16% with a September HISA rate. Compare the 24 September annualized distribution yield of 2.02%, or whatever the page says the day you look, with the deposit rate you will still earn after any bonus hurdle. EQ’s conditional 2.75% and its 1.00% base are both in the HISA post. A fund does not win because a teaser has not been subtracted yet.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.globalx.ca/product/cash">Global X: High Interest Savings ETF (CASH)</a></li>
        <li><a href="https://www.globalx.ca/product/cbil">Global X: 0-3 Month T-Bill ETF (CBIL)</a></li>
        <li><a href="https://www.purposeinvest.com/funds/purpose-high-interest-savings-fund">Purpose: High Interest Savings Fund (PSA)</a></li>
        <li><a href="https://www.cdic.ca/depositors/whats-covered/">CDIC: what’s covered</a>, which lists ETFs as not eligible</li>
    </ul>

    <div class="cta-section">
        <p><strong>A distribution is interest. The return is what the T1 does with it.</strong></p>
        <p>Registered versus taxable location changes which of these yields is real. The 2026 tax guide is the account side.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    ${footer}

</div>`
  ),

  {
    ...budgetPost(
    'gic-ladder-canada',
    'How to Build a GIC Ladder in Canada',
    'A GIC ladder rolls one rung each year, so only a fifth of your money meets next year’s rate. EQ Bank listed 3.70% for one year and 4.15% for five years on 3 December 2026.',
    `<div class="container">

    <div class="hook">
        A GIC ladder in Canada is five guaranteed investment certificates (GICs), bought so one matures each year. It is not a bet on where rates go. On EQ Bank’s GIC page, reviewed <span class="highlight">3 December 2026</span>, the table listed 3.70% for one year and 4.15% for five years. The Bank of Canada raised its policy rate to 2.50% on 28 October 2026, and its next decision is 9 December 2026. A ladder means only the rung that matures meets the new rate. Once the cancellation period passes, EQ says the GIC is non-redeemable.
    </div>

    <p>Cash that might be needed sooner belongs in the <a href="/blog/canadian-cash-management-guide/">cash management guide</a>, not in a locked term. The deposit rates that are not locked are <a href="/blog/best-high-interest-savings-accounts-canada/">high-interest savings accounts</a>. A fund you can sell is <a href="/blog/cash-vs-psa-vs-cbil-hisa-etf/">CASH versus PSA versus CBIL</a>. Insurance on the rungs is <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a>, and it does not multiply because you bought five certificates. Every other cash and savings guide is in the <a href="/category/budgeting-saving/">Budgeting &amp; Saving hub</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Split the amount you can lock into rungs of one through five years. Each year, the maturing rung is spent or rolled into a new five-year GIC at whatever rate is posted then.</li>
            <li>EQ’s table on 3 December 2026 (the same for non-registered and TFSA/RRSP/FHSA): 1 year 3.70%, 15 months 3.80%, 2 years 4.05%, 27 months 4.00%, 3 years 4.00%, 4 years 4.10%, 5 years 4.15%. Short terms: 3 months 2.65%, 6 months 2.90%, 9 months 3.30%.</li>
            <li>The same page listed 6 years at 4.10% and 7 and 10 years at 4.00%. A longer lock was not a higher rate, and the 2-year paid more than the 3-year. Read the row you are buying.</li>
            <li>Our worked example: $50,000 in five $10,000 rungs earns $2,000 in the first year (4.00%). Putting all $50,000 in the five-year would earn $2,075, so the ladder costs about $75 in year one in exchange for $10,000 coming free every year.</li>
            <li>EQ’s minimum is $100. The maximum is $100,000 per GIC. Non-registered accounts are limited to 20 active GICs. Joint GICs are on EQ’s “not right for you” list.</li>
            <li>CDIC counts principal and interest together, up to $100,000 per category per member. Five GICs in one name at one member share one category with your other deposits there.</li>
        </ul>
    </div>

    <h2>How does a ladder actually work?</h2>

    <p>You pick a horizon you can live with, usually five years, and you divide the money into equal rungs. Year one you buy a one-year, a two-year, a three-year, a four-year, and a five-year. A year later the one-year matures. You spend it or you buy a new five-year. The old two-year now has one year left. From then on, something matures every year and the long rate, whatever it is that day, is the rate you roll into. You are never locked out of the whole balance, and you are never forced to reprice the whole balance on a single afternoon.</p>

    <p>That is the entire mechanism. It does not raise the rate. It spreads the date. If rates fall, the rungs you already bought keep the rate on the contract. If rates rise, the maturing rung is the piece you can reprice, and the rest of the ladder waits. People who want every dollar at the new higher rate will hate a ladder in a rising year. People who locked everything for five years will hate a ladder less, because at least one fifth comes free each year.</p>

    <h2>Does a ladder still make sense when the Bank of Canada is raising rates?</h2>

    <p>Yes, because a ladder is built for not knowing. The Bank of Canada held its policy rate at 2.25% from October 2025, then raised it by a quarter point to 2.50% on 28 October 2026. Its next announcement is 9 December 2026, and the 2027 schedule starts on 27 January. Nobody can tell you today what the five-year GIC will pay next December. If rates keep rising, the rung that matures each year is the piece that gets the higher rate, and four fifths of the money keeps its contract. If rates fall, the same four fifths is protected. Putting everything into one term is the bet a ladder avoids.</p>

    <h2>What rates were on EQ Bank’s page?</h2>

    <p>One issuer is enough to show the shape. It is not a survey of the highest GIC in Canada. Oaken’s public rate page did not show its rate table when we checked on 3 December 2026. Another bank’s table can be higher or lower the same morning. Use EQ’s numbers as a worked card you can check, then open a second issuer before you fund anything.</p>

    <table>
        <caption>EQ Bank GIC rates as displayed on its GIC page, reviewed 3 December 2026. The non-registered and TFSA/RRSP/FHSA tables showed the same rates. EQ says rates can change at any time.</caption>
        <thead>
            <tr>
                <th>Term</th>
                <th>Rate on the page</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>3 months</td>
                <td>2.65%</td>
            </tr>
            <tr>
                <td>6 months</td>
                <td>2.90%</td>
            </tr>
            <tr>
                <td>9 months</td>
                <td>3.30%</td>
            </tr>
            <tr>
                <td>1 year</td>
                <td>3.70%</td>
            </tr>
            <tr>
                <td>15 months</td>
                <td>3.80%</td>
            </tr>
            <tr>
                <td>2 years</td>
                <td>4.05%</td>
            </tr>
            <tr>
                <td>27 months</td>
                <td>4.00%</td>
            </tr>
            <tr>
                <td>3 years</td>
                <td>4.00%</td>
            </tr>
            <tr>
                <td>4 years</td>
                <td>4.10%</td>
            </tr>
            <tr>
                <td>5 years</td>
                <td>4.15%</td>
            </tr>
            <tr>
                <td>6 years</td>
                <td>4.10%</td>
            </tr>
            <tr>
                <td>7 and 10 years</td>
                <td>4.00%</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of 3 December 2026. Five years at 4.15% was the top of the table, and every longer term paid less. The 2-year at 4.05% also beat the 3-year at 4.00%. Do not assume a longer term pays more. On 27 September 2026 the same page showed 4.25% for five years, so the long end has already moved once this autumn. EQ also says RRSP GICs are not available to Quebec customers, while its other GICs are.</p>

    <p>How EQ pays the interest matters for a ladder. EQ says terms under one year and the one-year pay simple interest at maturity. Terms over one year (other than 15 and 27 months) pay either annually as simple interest or at maturity, compounded annually. The 15-month and 27-month terms compound and pay only at maturity. Pick “paid annually” if you want the ladder to throw off cash each year.</p>

    <div class="example-box">
        <strong>Example: $50,000 in five rungs, simple interest for one year (rates from 3 December 2026)</strong>
        <p>Five slices of $10,000. Using the one- through five-year rates above, one year of simple interest is $370, $405, $400, $410, and $415. The sum is $2,000. Divided by $50,000, that is 4.00%. Compare two all-in choices on the same day: all $50,000 in the one-year earns $1,850, and all $50,000 in the five-year earns $2,075. The ladder gives up about $75 a year against the five-year lock. What it buys is $10,000 that comes free every year, to spend or to roll into a new five-year at whatever that rate is then. Interest on a non-registered GIC is reported on a T5. The example ignores the cancellation window and a second issuer, and it changes the day EQ changes its rates.</p>
    </div>

    <h2>What happens on maturity, and what if you need the money?</h2>

    <p>EQ says that at maturity the funds go back to the Personal Account the GIC was bought from, and that you get an email or a text. There is no paper certificate. You then buy the next rung, or you do not. If you do nothing, the money sits in the Personal Account at whatever rate that account is paying. On 3 December 2026 EQ listed a 1.50% base rate, or 3.00% if you direct-deposit at least $2,000 a month. A ladder you do not roll is just a set of GICs that end.</p>

    <p>Before maturity, EQ’s answer is that you cannot redeem once the cancellation period has passed. The page tells you to read the GIC agreement for that window. This article will not invent how many days the window is. If the dollar might be the emergency fund, it does not belong on the ladder. The first layer stays in a deposit you can move, which is the test in the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency-fund guide</a>. A ladder is a second or third layer for a date you can name: a tuition year, a roof, a property-tax bill you refuse to float on a card.</p>

    <h2>Where should the ladder live, and how is it insured?</h2>

    <p>Interest on a non-registered GIC is taxable as interest. Inside a TFSA (tax-free savings account) it is not, and it uses room. The CRA set the 2027 TFSA dollar limit at $7,500, added on 1 January 2027, so new room can hold a new rung. EQ says each TFSA, RRSP, or FHSA GIC still has a $100 minimum and a $100,000 maximum, and that you have to track contribution room yourself. The room rules are the <a href="/blog/contribution-limits/">limits table</a> and the <a href="/blog/tfsa-contribution-optimization/">TFSA contribution guide</a>. A GIC inside an FHSA matches a home date. It does not match a vague wish to “earn more than a savings account” on money you might need for something else. The home sequence is <a href="/blog/fhsa-guide/">the FHSA guide</a>.</p>

    <div class="warning-box">
        <strong>Five rungs are not five insurance limits:</strong>
        <p>CDIC insures eligible deposits, including GICs, up to $100,000 per depositor, per member, per category, principal and interest combined. EQ’s $100,000 maximum per GIC can already sit on the line, and accrued interest counts toward the cap. A $50,000 ladder plus a $60,000 Personal Account in the same name at Equitable Bank is one pile for the “one name” category, not six. EQ and Equitable Bank are one member on EQ’s own FAQ. Joint GICs are not offered, so you cannot use EQ’s joint category for this product. The ways coverage does stack are the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>.</p>
    </div>

    <h2>When is a ladder the wrong tool?</h2>

    <ul>
        <li><strong>You might need the capital.</strong> Non-redeemable means non-redeemable. A HISA or a cash ETF you can sell is the alternative, with the yield and the insurance differences in the other posts.</li>
        <li><strong>You are comparing the ladder with a debt.</strong> A five-year lock at 4.15% is not a reason to carry a credit-card balance. The fair comparison is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>.</li>
        <li><strong>You wanted the savings-account bonus and also a lock.</strong> EQ’s 3.00% Personal Account bonus rate is not the GIC rate. The five-year GIC was 4.15% on the day reviewed, and you cannot spend it. Pick the contract that matches the date.</li>
        <li><strong>The long end of the table is lower.</strong> On this page, ten years at 4.00% paid less than five years at 4.15%. Stretching the term to feel serious would have cut the rate. Read the row you are buying.</li>
    </ul>

    <h2>Frequently asked questions</h2>

    <h3>How many rungs should a Canadian GIC ladder have?</h3>
    <p>Five is the usual shape: one through five years, then roll each maturity into a new five-year. Four or three also works if your date is shorter. EQ’s page happens to offer 15-month and 27-month terms. You do not need those for a plain annual ladder. What you need is a maturity every year so you are never fully locked and never fully floating.</p>

    <h3>Are the EQ rates the best GIC rates in Canada?</h3>
    <p>This page does not know. They are the rates EQ displayed on 3 December 2026, and they are high enough to be worth writing down. A second issuer can beat any line tomorrow. Compare the same term, the same registration, the same redeemability, and the same CDIC member. Do not compare a cashable GIC at one bank with a non-redeemable five-year at another and call it a rate win.</p>

    <h3>Is GIC interest taxed?</h3>
    <p>Yes, outside a registered account. EQ says the interest is included on a T5. Inside a TFSA, RRSP, or FHSA the account rules replace that T5, and the contribution room is the cost. Compounded interest you cannot spend yet can still be taxable annually on a non-registered GIC. The T5, not the maturity date, is the filing clue. The tax character of interest is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>.</p>

    <h3>Can I build the ladder inside one CDIC member?</h3>
    <p>Yes, and you should know what that means. The rungs share the category. If the total of deposits in that category, plus interest, goes over $100,000, the excess is uninsured. Use a second member, or a second category you actually qualify for, when the pile is larger. EQ will not sell you a joint GIC, so the joint category is not available for this product at this bank.</p>

    <h3>What if rates rise after I lock?</h3>
    <p>The rungs you already bought keep their contract rate. Only the maturing slice can be reinvested at the new rate. That is the point of the ladder and the cost of it. Selling early is not a feature EQ offers after the cancellation period. If you need the option to chase a higher rate every month, you wanted a savings account, and you wanted its lower certainty.</p>

    <h3>Should I lock a five-year GIC before the 9 December 2026 Bank of Canada decision?</h3>
    <p>Nobody knows which way GIC rates move after an announcement, and a GIC is priced by the issuer, not by the Bank of Canada directly. A ladder takes the timing question away: buy the rungs you can fund now, and let next year’s maturing rung meet next year’s rate. If you are holding cash for a single date, match the term to that date instead of guessing the decision.</p>

    <h3>Does EQ pay GIC interest every year?</h3>
    <p>It depends on the term. EQ says terms over one year, other than 15 and 27 months, can pay simple interest annually or compound to maturity. The one-year and shorter terms pay at maturity. The 15- and 27-month terms compound and pay at maturity.</p>

    <h3>Does a GIC ladder replace bonds in a portfolio?</h3>
    <p>Not by itself. A GIC is a term deposit with a known end value if you hold it and the issuer pays. A <a href="/blog/bond-etfs-vs-gics-canada/">bond ETF</a> can fall when yields rise, and it can be sold. The portfolio decision, once the cash has a long horizon, is <a href="/blog/diy-etf-portfolio-asset-location-canada/">asset location</a> and <a href="/blog/how-to-invest-canada-guide/">how to invest</a>. Do not call a ladder a bond allocation because both feel safe.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.eqbank.ca/personal-banking/gics">EQ Bank: GICs</a>, reviewed 3 December 2026 (earlier review 27 September 2026)</li>
        <li><a href="https://www.eqbank.ca/personal-banking/personal-account">EQ Bank: Personal Account</a>, base and bonus rates, reviewed 3 December 2026</li>
        <li><a href="https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/">Bank of Canada: policy interest rate</a> and 2026–2027 announcement schedule, reviewed 3 December 2026</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html">CRA: TFSA dollar limits (2027: $7,500)</a>, reviewed 3 December 2026</li>
        <li><a href="https://www.cdic.ca/your-coverage/whats-covered/">CDIC: what’s covered</a>, reviewed 3 December 2026</li>
        <li><a href="https://www.cdic.ca/your-coverage/products/guaranteed-investment-certificates-gics/">CDIC: GICs</a>, reviewed 3 December 2026</li>
        <li><a href="https://www.cdic.ca/what-happens-in-a-failure/resolution-of-small-and-medium-size-banks/reimbursement-of-insured-deposits/for-depositors/">CDIC: for depositors</a>, including what happens to a GIC if a member fails</li>
    </ul>

        <p><strong>Related:</strong> <a href="/blog/gic-vs-hisa-canada/">GIC vs HISA: where your cash should sit</a> &middot; <a href="/blog/eq-bank-review/">EQ Bank review: Personal Account, GICs and transfers</a></p>

    <div class="cta-section">
        <p><strong>The contract rate is guaranteed. The tax on a non-registered GIC is not optional.</strong></p>
        <p>A T5 changes the after-tax yield. The 2026 tax guide is how interest is reported.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/treasury-bills-canada/">Treasury bills in Canada</a> &middot; <a href="/blog/real-return-bonds-canada/">Real return bonds in Canada</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed in Canada</a></p>

    ${footer}

</div>`
  ),
    updated: '2026-12-03',
    youtubeId: 'EaE5F5MFmLA',
    youtubeTitle: 'Does a GIC Ladder Cost You $75?',
    youtubeUploadDate: '2026-12-04T09:27:01-05:00',
    youtubeDuration: 'PT5M46S',
  },

  budgetPost(
    'cdic-coverage-explained-canada',
    'CDIC Coverage Explained: How to Insure More Than $100,000',
    'CDIC insures eligible deposits up to $100,000 per category, including interest. A second category or a second member is how a larger balance is covered.',
    `<div class="container">

    <div class="hook">
        CDIC does not insure “your savings” as one pot. It insures eligible deposits up to <span class="highlight">$100,000 per category, including principal and interest</span>, at each member institution. The depositor page lists nine categories. Hold deposits in more than one category, or at more than one member, and the total covered can be more than $100,000. A second account in the same name at the same member does not do it.
    </div>

    <p>Which dollars are worth insuring, and which should be a security instead, is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a>. The accounts people actually open are <a href="/blog/best-high-interest-savings-accounts-canada/">high-interest savings</a> and <a href="/blog/best-no-fee-chequing-account-canada/">no-fee chequing</a>. A GIC is an eligible deposit and still shares a category, which is why the <a href="/blog/gic-ladder-canada/">ladder</a> does not create five limits. An ETF is not an eligible deposit at all. That comparison is <a href="/blog/cash-vs-psa-vs-cbil-hisa-etf/">CASH versus PSA versus CBIL</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The $100,000 figure on CDIC’s page includes principal and interest. A deposit of $100,000 that then earns interest can push part of the balance over the cap.</li>
            <li>The nine categories named on the “what’s covered” page are: one name, joint, RRSP, RRIF, TFSA, RDSP, RESP, FHSA, and trust.</li>
            <li>Not eligible, on that same page: mutual funds, stocks, bonds, ETFs, and crypto, including stablecoins.</li>
            <li>Joint deposits are a separate category, up to $100,000 per set of joint owners, not per person. Different sets of owners are separate.</li>
            <li>EQ Bank says the EQ Bank and Equitable Bank names are aggregated. They are one member. Wealthsimple says it is not a CDIC member and that it places chequing funds in trust at member institutions, up to a combined $1 million on its description.</li>
        </ul>
    </div>

    <h2>What does CDIC actually cover?</h2>

    <p>CDIC is a federal Crown corporation. Coverage is free and automatic. You do not buy a policy. If a member fails, CDIC’s tools include helping sell the institution or, if it comes to it, paying depositors. The public page says no one has lost a dollar that was insured by CDIC. That sentence is about insured deposits. It is not a promise about every product a bank sells.</p>

    <p>Eligible deposits, on the page reviewed, include deposits in Canadian or foreign currency and guaranteed investment certificates and other term deposits. If a member fails, CDIC says GICs are cashed out immediately, including interest owing, up to the $100,000 maximum, and that early-redemption fees are not charged. Interest accrued up to the closure date is added to principal before the cap is applied.</p>

    <table>
        <caption>Insurance categories named on CDIC’s “what’s covered” page, reviewed 27 September 2026. Each is up to $100,000 including principal and interest, at each member.</caption>
        <thead>
            <tr>
                <th>Category</th>
                <th>What stacks it</th>
                <th>What does not</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Deposits in one name</td>
                <td>A separate member institution</td>
                <td>A second chequing account, savings account, or GIC in the same name at the same member. CDIC’s own example adds two chequing accounts and one savings account together.</td>
            </tr>
            <tr>
                <td>Joint deposits</td>
                <td>A different set of joint owners. You and a spouse are one set. You and a child are another.</td>
                <td>Splitting one joint account into two accounts with the same two names. Coverage is per set of owners, up to $100,000 for the set, and the records must show joint ownership and each owner’s name and address.</td>
            </tr>
            <tr>
                <td>RRSP, RRIF, TFSA, RDSP, RESP, FHSA</td>
                <td>Each registered plan type is its own category</td>
                <td>Mutual funds, stocks, bonds, and ETFs held inside the plan. CDIC says those are not insured. A savings deposit or GIC inside the plan can be. A spousal RRSP is insured based on the named owner, not the contributor who got the receipt.</td>
            </tr>
            <tr>
                <td>Trust</td>
                <td>Deposits held in trust, which CDIC treats as their own category. A broker-held trust deposit can be separate from a joint deposit even if both names feel “joint.”</td>
                <td>Assuming a fintech app is itself the member. The member is the institution that holds the deposit. Read the trust disclosure.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of September 2026. CDIC’s for-depositors page also says it decides whether a particular high-interest savings account is eligible case by case. “HISA” on an ad is not, by itself, the coverage.</p>

    <h2>How do you cover more than $100,000?</h2>

    <p>Use a category you already have a reason to use, or use a second member. Do not open an RRSP solely to double a chequing balance. A withdrawal from that RRSP is taxable and the room is gone. The account order is <a href="/blog/rrsp-vs-tfsa-vs-fhsa/">RRSP versus TFSA versus FHSA</a>. A TFSA deposit can be a real second category if you were going to use the room for cash anyway. An FHSA deposit can be a real category if you are saving for a first home. A joint account with a spouse is a real category if you actually own the money together.</p>

    <div class="example-box">
        <strong>CDIC’s own example, then one stacking illustration</strong>
        <p>CDIC’s for-depositors page describes Jane with $10,000 and $15,000 in two chequing accounts and $50,000 in savings, all in her name. Those are added together. She is paid $75,000 for the one-name category, not three cheques. A joint account of $35,000 with her husband is a separate category, so the page’s total protected amount is $110,000. That is the mechanism.</p>
        <p>Illustration, not a CDIC ruling: Sam holds $80,000 in a Personal Account and a $40,000 GIC, both in his name at one member. The one-name total is $120,000 before new interest. Only $100,000 of that category is insured. Moving the GIC to a second CDIC member, still in his name, puts that $40,000 in a separate one-name limit at the second member. Moving it into his TFSA at the first member, if he has the room and the GIC is an eligible deposit inside the TFSA, uses the TFSA category instead. Both moves change coverage. Only the second move also uses TFSA room. Confirm the member list before you treat two brands as two members.</p>
    </div>

    <h2>Which brands share one member?</h2>

    <p>Trade names are the usual mistake. EQ Bank’s FAQ says deposits under EQ Bank and Equitable Bank are aggregated for CDIC, up to $100,000 per category per depositor. A Personal Account, a GIC, and a US-dollar account in one name are one pile. A joint account is separate, on that same FAQ. EQ Bank is a trade name of Equitable Bank, and Equitable Bank is the member.</p>

    <p>Wealthsimple’s chequing page says Wealthsimple is not a bank and not a CDIC member. It says personal chequing funds are placed in trust at up to ten CDIC-member institutions, which it describes as extending protection up to a combined $1 million. That $1 million is Wealthsimple’s description of spreading trust deposits across members. It is not a sentence on CDIC’s page that one member covers $1 million. CDIC’s trust category, at each member, is still the category limit. Wealthsimple also says funds in a joint account are registered under the primary account holder’s name and calculated under that holder’s eligible deposits. Read that sentence before you assume a joint Wealthsimple account is the joint category CDIC describes for a bank account titled in two names.</p>

    <p>Simplii’s chequing page, reviewed the same day, did not itself state the legal member. Access to CIBC ATMs is not the same sentence as “this is a separate CDIC member.” Look the institution up on CDIC’s member list before you park a second $100,000 there and call it a second limit.</p>

    <div class="warning-box">
        <strong>A sole proprietorship is not a second person:</strong>
        <p>CDIC says a depositor can be an individual, a partnership, a corporation, or certain other entities, and that business deposits may be insured separately from personal ones. A sole proprietorship is not a separate legal entity. Deposits in the sole prop’s name are combined with the individual’s personal deposits. A corporation is a different depositor. Do not move household savings into a sole-prop account and believe you created a new $100,000.</p>
    </div>

    <h2>What fails, and what takes longer to get back?</h2>

    <p>Cheques for one-name and joint deposits start going out by mail in the days after a member closes, on CDIC’s description. You do not file a claim. Registered deposits are slower on purpose. CDIC says it cannot pay those by cheque directly, because the plan has to stay tax-sheltered. You choose a new institution that offers the same registered type, and the deposit is transferred into that type. An RRSP deposit cannot be moved into a TFSA to “keep the shelter” in a different category. The shelter is the same plan type.</p>

    <p>During that gap, bill payments and payroll hitting the failed member stop. CDIC’s page tells you to open an account elsewhere and redirect them. A ladder or a HISA that is your only liquid account is a coverage plan and a bad operations plan. Keep a second everyday account before you need it. That is the <a href="/blog/best-no-fee-chequing-account-canada/">chequing</a> decision, and it is also why the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency fund</a> should not all sit at one login.</p>

    <h2>Frequently asked questions</h2>

    <h3>Does CDIC cover more than $100,000 at one bank?</h3>
    <p>Yes, if the deposits are in different categories, and only up to $100,000 in each, including interest. One name, joint, and each registered type are separate. Two savings accounts in one name are not. A second member is the other way to stack the same category. Confirm both the category and the member on CDIC’s pages, not on a comparison site.</p>

    <h3>Are joint accounts $100,000 each?</h3>
    <p>No. CDIC says each joint deposit is protected up to $100,000 per set of joint owners, no matter how many people are on that set. You and your spouse share one $100,000 for accounts in those two names. A different pair, such as you and a child, is a different set and a different $100,000. The bank’s records have to say the deposit is joint and have to list each owner.</p>

    <h3>Is a HISA ETF insured by CDIC?</h3>
    <p>No. CDIC lists exchange-traded funds as not eligible. Global X says CASH and CBIL are not covered. Purpose says PSA’s securities are not covered. You own units. If the fund holds bank deposits, those deposits are the fund’s assets, not a deposit in your name. Brokerage-client protection, if the dealer fails and property is missing, is a different regime. It is not deposit insurance and it is not a promise that the units hold their price.</p>

    <h3>Does interest count toward the $100,000?</h3>
    <p>Yes. CDIC says the limit includes principal and interest, and that interest accrued to the date of failure is added before the cap. A GIC bought at the maximum, or a savings balance sitting at $100,000, can be partly uninsured once interest posts. Leave room for the interest or use another category or member.</p>

    <h3>What happens to a GIC if the bank fails?</h3>
    <p>CDIC says eligible GICs are cashed out immediately, whatever term is left, with interest owing, up to $100,000, and that early-redemption fees are not charged. You do not keep the remaining term. You get the insured amount. Non-registered deposits are paid by cheque. Registered GICs follow the slower transfer process so the plan stays registered.</p>

    <h3>Is Wealthsimple’s $1 million the same as CDIC’s limit?</h3>
    <p>It is Wealthsimple’s description of trust placements at up to ten members, not a higher limit printed by CDIC for a single member. Wealthsimple also says it is not itself a member, and that a joint chequing balance is registered under the primary holder. Read the current trust disclosure and CDIC’s trust category together. Do not add “$1 million” to a mental model that still assumes one chequing account equals one $100,000.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.cdic.ca/depositors/whats-covered/">CDIC: what’s covered</a></li>
        <li><a href="https://www.cdic.ca/what-happens-in-a-failure/resolution-of-small-and-medium-size-banks/reimbursement-of-insured-deposits/for-depositors/">CDIC: for depositors</a></li>
        <li><a href="https://www.eqbank.ca/personal-banking/personal-account">EQ Bank: Personal Account</a>, including the CDIC aggregation answer</li>
        <li><a href="https://www.wealthsimple.com/en-ca/chequing">Wealthsimple: chequing</a>, including the trust-coverage description</li>
    </ul>

        <p><strong>Related:</strong> <a href="/blog/eq-bank-review/">EQ Bank review: Personal Account, GICs and transfers</a> &middot; <a href="/blog/koho-review/">KOHO review: fees, interest and credit building</a> &middot; <a href="/blog/gic-vs-hisa-canada/">GIC vs HISA: where your cash should sit</a> &middot; <a href="/blog/unclaimed-bank-balances-canada/">Unclaimed bank balances: how to find and claim the money</a></p>

    <div class="cta-section">
        <p><strong>Coverage is a category. The tax on the interest is a different file.</strong></p>
        <p>A TFSA or RRSP changes both the insurance category and the tax. The 2026 tax guide is the tax half.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/low-cost-bank-account-canada/">Low-cost and no-cost bank accounts: who qualifies</a> &middot; <a href="/blog/cheque-hold-periods-canada/">How long a bank can hold a cheque</a></p>

    ${footer}

</div>`
  ),

  {
    ...budgetPost(
    'best-no-fee-chequing-account-canada',
    'Simplii Financial No Fee Chequing vs CIBC Account Fees',
    'Simplii Financial No Fee Chequing has a $0 monthly fee. Compare it with Tangerine, EQ Bank and CIBC chequing account fees checked December 22, 2026.',
    `<div class="container">

    <div class="hook">
        A no-fee chequing account is a <span class="highlight">$0 monthly fee you will still have in month six</span>, plus a way to pay rent and get cash. On the issuer pages read on December 22, 2026, Simplii Financial No Fee Chequing, Tangerine’s Chequing Account and EQ Bank’s Personal Account each advertise no monthly fee. CIBC’s everyday accounts do not. This comparison sits in the <a href="/category/budgeting-saving/banking/">banking hub</a>.
    </div>

    <p>Simplii Financial’s No Fee Chequing Account has no monthly fee, unlimited debit purchases, bill payments and withdrawals, and free access to more than 3,400 CIBC ATMs, on Simplii’s page read December 22, 2026. Tangerine and EQ Bank also print a $0 monthly fee. CIBC Everyday Chequing is $4.00 a month. A CIBC Smart Account is $16.95 unless a rebate applies.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Simplii Financial No Fee Chequing: $0 monthly fee, unlimited everyday debit use, free Interac e-Transfer, and free access to over 3,400 CIBC ATMs. Overdraft is $4.97 in a month you use it, plus 19% interest.</li>
            <li>Tangerine Chequing: $0 monthly fee, no minimum balance, free Interac e-Transfer, free access to 3,500+ Scotiabank ABMs. Other Canadian ABM withdrawals are $1.50. Foreign currency conversion is 2.50%.</li>
            <li>EQ Bank Personal Account: no monthly fees and no minimum balance. Base interest 1.50%, or 3.00% with qualifying direct deposits of at least $2,000 a month, on EQ’s rates page effective December 18, 2026. No cheques, no cash deposits, no bank drafts.</li>
            <li>CIBC Everyday Chequing is $4.00 a month for 18 transactions, then $1.25 each. CIBC Smart Account is $16.95 a month, or $0 with a $4,000 end-of-day balance every day that month. CIBC says Smart Account fees rise to $17.95 on January 1, 2027.</li>
            <li>Simplii and Tangerine chequing interest percentages did not render on the issuer pages read December 22, 2026. Those cells stay blank here. CIBC says its chequing accounts do not earn interest.</li>
        </ul>
    </div>

    <h2 id="compare">How do Simplii, Tangerine, EQ Bank and CIBC chequing fees compare?</h2>
    <p>On December 22, 2026, Simplii, Tangerine and EQ Bank print a $0 monthly fee for everyday banking. CIBC prints $4.00 on Everyday Chequing and $16.95 on the Smart Account. The table uses only figures those institutions printed that day.</p>

    <div class="table-wrapper">
        <table>
            <caption>No-fee and CIBC chequing fees from issuer pages read December 22, 2026. A blank interest cell means the live page did not print a readable percentage.</caption>
            <thead>
                <tr>
                    <th></th>
                    <th>Simplii Financial No Fee Chequing</th>
                    <th>Tangerine Chequing</th>
                    <th>EQ Bank Personal Account</th>
                    <th>CIBC Everyday / Smart Account</th>
                </tr>
            </thead>
            <tbody>
                <tr class="highlight-row">
                    <td>Monthly fee</td>
                    <td>$0</td>
                    <td>$0, no minimum balance</td>
                    <td>$0, no minimum balance</td>
                    <td>Everyday: $4.00. Smart Account: $16.95, or $0 with a $4,000 daily balance. Smart fee becomes $17.95 on January 1, 2027.</td>
                </tr>
                <tr>
                    <td>Everyday transactions</td>
                    <td>Unlimited debit purchases, bill payments and withdrawals. Interac e-Transfer described as free.</td>
                    <td>Unlimited debit, bill payments and pre-authorized transactions. Interac e-Transfer free.</td>
                    <td>Unlimited transactions. Free Interac e-Transfers and bill payments.</td>
                    <td>Everyday: 18 included, then $1.25. Interac e-Transfer fee waived. Smart Account: unlimited, including Interac e-Transfer.</td>
                </tr>
                <tr>
                    <td>ATM access</td>
                    <td>Free access to over 3,400 CIBC ATMs</td>
                    <td>Free at 3,500+ Scotiabank ABMs. Other Canadian ABM withdrawals $1.50. Worldwide ABMs outside the Global ATM Alliance $3.</td>
                    <td>Free at PC Financial ATMs. Other operators may charge a fee. Cash deposits are not accepted.</td>
                    <td>Everyday: non-CIBC ATM in Canada $2.00 plus any transaction fee. Smart Account Tier 1: one non-CIBC ATM withdrawal in Canada rebated each month.</td>
                </tr>
                <tr>
                    <td>Interest on the chequing balance</td>
                    <td>Simplii prints tiered rates. The percentages did not render on December 22, 2026.</td>
                    <td>Tangerine says the account pays some interest. The percentages did not render on December 22, 2026.</td>
                    <td>1.50% base, or 3.00% with at least $2,000 a month of qualifying direct deposits. Rates effective December 18, 2026.</td>
                    <td>CIBC says its chequing accounts do not earn interest.</td>
                </tr>
                <tr>
                    <td>Who holds the deposit</td>
                    <td>Simplii Financial is a trade name of CIBC. CIBC is a CDIC member. Simplii deposits share CIBC’s CDIC coverage.</td>
                    <td>Tangerine is a trade name of Tangerine Bank, a CDIC member.</td>
                    <td>EQ Bank is a trade name of Equitable Bank, a CDIC member. EQ and Equitable balances aggregate.</td>
                    <td>CIBC is a CDIC member.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p>CIBC also rebates the Smart Account monthly fee for listed groups, including youth and students, seniors over 65, newcomers and foreign workers for a stated period, with conditions on CIBC’s pages. Everyday Chequing is CIBC’s low-cost commitment account. It is a different product from Smart Account.</p>

    <p>Where the balance that is not this month’s bills should sit is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a>. The interest rate on savings is <a href="/blog/best-high-interest-savings-accounts-canada/">ongoing savings rates versus promos</a>. Who actually insures the dollar is <a href="/blog/cdic-coverage-explained-canada/">CDIC coverage</a>. The transfer that keeps the chequing account thin is the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>.</p>

    <div class="callout">
        <p><strong>Choose Simplii if…</strong> you want CIBC ATM access and a conventional debit account with no monthly fee. <strong>Choose Tangerine if…</strong> you want Scotiabank ABMs, a first cheque book of 50 cheques at no charge, and you can live with Tangerine’s printed extra-ABM and FX fees. <strong>Choose EQ if…</strong> your pay already qualifies for the 3.00% bonus and you can live without cheques, cash deposits and drafts. <strong>Keep or leave CIBC based on the fee you actually pay</strong> after any rebate, not on the branch alone.</p>
    </div>

    <h2>What did each issuer actually say?</h2>
    <p>The top table is the fee comparison. The notes below are the product limits that sit beside those fees.</p>
    <ul>
        <li><strong>Simplii.</strong> Overdraft is only on No Fee Chequing, with limits up to $5,000 if you qualify. A new-client offer on December 22, 2026 pays $350 when you set up an eligible direct deposit of $100 or more for 4 straight months. The offer ends January 31, 2027. Simplii also describes a $125 referral for the person who invites a friend.</li>
        <li><strong>Tangerine.</strong> The first cheque book with 50 cheques is free. Additional books are $50. Canadian drafts are $10. NSF is $10. One stop payment a year is free, then $12.50. A new-client payroll offer pays $250 if conditions on Tangerine’s page are met, including payroll deposits of at least $200 a month. Tangerine Bank is a CDIC member in its own right.</li>
        <li><strong>EQ Bank.</strong> You can open up to 8 accounts. EFT to a linked account is up to $30,000 per transaction and takes two to three business days. EQ says it does not charge overdraft fees. The account is not the right fit if you want cheques, bank drafts, in-branch support or cash deposits. Quebec customers can open the Personal Account; EQ notes some features such as EQ to EQ transfers are not currently available in Quebec.</li>
        <li><strong>CIBC.</strong> Smart Account Tier 2 starts at $40,000 to $99,999 in average monthly eligible balances and prints a $0 monthly fee. Tier 3 starts at $100,000. CIBC’s chequing page says that starting January 1, 2027 it is updating the Smart Account and account fees.</li>
        <li><strong>Wealthsimple chequing</strong> still advertises a $0 monthly fee. On December 22, 2026 Wealthsimple listed Core chequing interest at 0.75% and Premium and Generation at 1.25%. Wealthsimple says it is not a CDIC member and that chequing funds are held in trust at member institutions, with combined coverage it describes as up to $1 million.</li>
    </ul>

    <h2>Which missing feature actually costs you?</h2>
    <p>Monthly fees are the easy comparison. The costs that remain are the things the account will not do, or the CIBC fee you still pay.</p>
    <ul>
        <li><strong>Cash and cheques.</strong> EQ will not take a cash deposit and will not give you cheques or a draft. If your landlord, daycare or lawyer still wants one of those, keep Simplii, Tangerine or a CIBC account for that job.</li>
        <li><strong>Foreign purchases.</strong> Tangerine prints a 2.50% foreign currency conversion fee on the chequing account. Wealthsimple says it charges no foreign-transaction fee on its card, and that the card network can still apply a conversion rate. The credit-card version of the same question is <a href="/blog/best-no-foreign-transaction-fee-credit-cards-canada/">no-foreign-transaction-fee cards</a>.</li>
        <li><strong>Overdraft as a habit.</strong> Simplii’s 19% plus $4.97 in a month you dip is a debt product. EQ saying it does not charge an overdraft fee is not a reason to spend money you do not have. The comparison with investing, once you are carrying a balance, is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>.</li>
        <li><strong>A CIBC fee you can rebate.</strong> A Smart Account at $16.95 is $203.40 over 12 months if the fee is never rebated. That arithmetic is 16.95 times 12. A $4,000 daily balance, a listed rebate group, or a move to a $0 account changes the bill. Confirm the rebate on your own statement.</li>
    </ul>

    <div class="warning-box">
        <strong>Watch out:</strong> do not keep the emergency fund in the spending account. Chequing is where the month’s bills clear. The pile you hope not to spend is a separate transfer, on payday, in the <a href="/blog/money-automation-stack-canada/">automation stack</a>. Two logins at two members is also how you avoid having every dollar at the institution that just failed. Coverage details are the CDIC guide. The size of the second pile is the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency-fund guide</a>.
    </div>

    <h2>What about the account you already pay for?</h2>
    <p>Before you switch, open your own fee schedule and circle the monthly plan, the extra transaction charges, and the ATM charges you actually paid last quarter. The habit of finding those lines is the <a href="/blog/fixed-cost-audit-canada/">fixed-cost audit</a>. A $0 account that makes you keep a paid package for the branch has not saved the monthly fee.</p>
    <p>Points and cash back on spending belong on a credit card you pay in full, not on the deposit account. The card side is <a href="/blog/best-credit-cards-canada/">best credit cards</a> and the <a href="/blog/credit-card-annual-fee-vs-no-fee-canada/">annual-fee test</a>. A prepaid card does not build a credit file. Simplii’s page points at a separate cash-back credit card. Do not confuse the chequing account with that card.</p>

    <h2>Frequently asked questions</h2>

    <h3>What is Simplii Financial No Fee Chequing?</h3>
    <p>Simplii Financial No Fee Chequing is Simplii’s everyday account with no monthly fee. On December 22, 2026 Simplii said it includes unlimited debit purchases, bill payments and withdrawals, free Interac e-Transfer, and free access to over 3,400 CIBC ATMs. Simplii Financial is a trade name of CIBC.</p>

    <h3>What are CIBC chequing account fees in December 2026?</h3>
    <p>CIBC Everyday Chequing is $4.00 a month, with 18 transactions included and $1.25 for each extra transaction. The CIBC Smart Account is $16.95 a month, or $0 if you keep an end-of-day balance of $4,000 every day that month, or if a listed rebate applies. CIBC says the Smart Account monthly fee becomes $17.95 on January 1, 2027.</p>

    <h3>Is EQ Bank a chequing account?</h3>
    <p>EQ calls the Personal Account everyday banking: direct deposit, pre-authorized debits, bill payments and Interac e-Transfers, with no monthly fee. It also says the account is not right for you if you want cheques, drafts or in-branch service, and you cannot deposit cash.</p>

    <h3>Does Tangerine chequing have a monthly fee?</h3>
    <p>No. Tangerine’s page on December 22, 2026 says there is no monthly account fee and no minimum balance. Other lines can still cost money, including $1.50 for other Canadian ABM withdrawals and a 2.50% foreign currency conversion fee.</p>

    <h3>Does Wealthsimple chequing have CDIC insurance?</h3>
    <p>Wealthsimple says no, not in its own name. It says the balance is held in trust at CDIC members and describes combined protection up to $1 million. That is a different structure from a bank account in your name at a member. Read the current disclosure beside the <a href="/blog/cdic-coverage-explained-canada/">CDIC guide</a>.</p>

    <h3>Should I switch for a welcome bonus?</h3>
    <p>Only after the account is one you would keep once the bonus is paid. Simplii’s December 22, 2026 page offers $350 for a new client who direct-deposits at least $100 for 4 consecutive months, with the offer ending January 31, 2027. Tangerine’s page offers $250 for a qualifying payroll switch. If an offer has ended by the time you apply, the bonus is zero.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.simplii.com/en/bank-accounts/no-fee-chequing.html">Simplii Financial: No Fee Chequing Account</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.simplii.com/en/rates/chequing-account-rates.html">Simplii Financial: No Fee Chequing Account rates</a>, reviewed December 22, 2026. Interest percentages did not render.</li>
        <li><a href="https://www.tangerine.ca/en/personal/spend/chequing-account/">Tangerine: No-fee daily Chequing Account</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.tangerine.ca/en/faq/will-i-earn-any-interest-on-the-money-i-have-in-my-tangerine-chequing-account">Tangerine: Chequing Account interest and CDIC membership</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.eqbank.ca/personal-banking/personal-account">EQ Bank: Personal Account</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.eqbank.ca/rates">EQ Bank: rates and accounts</a>, rates effective December 18, 2026, reviewed December 22, 2026</li>
        <li><a href="https://www.cibc.com/en/personal-banking/bank-accounts/chequing-accounts.html">CIBC: Chequing accounts</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.cibc.com/en/personal-banking/bank-accounts/chequing-accounts/everyday-chequing-account.html">CIBC: Everyday Chequing Account</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.cibc.com/en/personal-banking/bank-accounts/chequing-accounts/everyday-chequing-account/fees-and-details.html">CIBC: Everyday Chequing Account fees and details</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/chequing">Wealthsimple: chequing</a>, reviewed December 22, 2026</li>
        <li><a href="https://www.wealthsimple.com/en-ca/pricing">Wealthsimple: plans and fees</a>, reviewed December 22, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/low-cost-bank-account-canada/">Low-cost and no-cost bank accounts: who qualifies</a></li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a></li>
        <li><a href="/blog/cdic-coverage-explained-canada/">How CDIC coverage works</a></li>
        <li><a href="/blog/best-high-interest-savings-accounts-canada/">Best high-interest savings accounts</a></li>
        <li><a href="/blog/cheque-hold-periods-canada/">How long a bank can hold a cheque</a></li>
    </ul>

        <p><strong>Related:</strong> <a href="/blog/koho-review/">KOHO review: fees, interest and credit building</a> &middot; <a href="/blog/eq-bank-review/">EQ Bank review: Personal Account, GICs and transfers</a> &middot; <a href="/blog/unclaimed-bank-balances-canada/">Unclaimed bank balances: how to find and claim the money</a> &middot; <a href="/blog/bank-complaint-process-canada/">How to complain about a bank</a></p>

    <div class="cta-section">
        <p><strong>A $0 fee is not a savings plan.</strong></p>
        <p>What you do with the fee you stopped paying is a tax and savings question. The 2026 tax guide is the return side, not a bank offer.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/low-cost-bank-account-canada/">Low-cost and no-cost bank accounts: who qualifies</a> &middot; <a href="/blog/cheque-hold-periods-canada/">How long a bank can hold a cheque</a></p>

    <div class="article-footer">
        <p><strong>Disclaimer:</strong> General education about Canadian chequing accounts, not a product recommendation or deposit-insurance advice. Monthly fees, ATM fees, overdraft terms, interest rates and welcome offers come from Simplii Financial, Tangerine, EQ Bank, CIBC and Wealthsimple pages read December 22, 2026. Simplii and Tangerine chequing interest percentages did not render on those pages that day and are not quoted. CIBC says Smart Account fees change on January 1, 2027. Confirm the live page before you open or close an account.</p>
        <div class="footer-note">Published: September 27, 2026 | Updated: December 22, 2026 | Category: Budgeting &amp; Saving | Author: Andrew</div>
    </div>

</div>`
  ),
    updated: '2026-12-22',
  },

  {
    ...budgetPost(
    'best-budgeting-apps-canada',
    'Best Budgeting Apps in Canada (2026)',
    'YNAB is US$109 a year and Monarch US$99.99, about $155 and $142 in CAD. Neontra is $99. Each app must close an $8 to $13 monthly leak to pay for itself.',
    `<div class="container">

    <div class="hook">
        The best budgeting app in Canada is the one whose yearly fee is smaller than the leak it helps you find. As of the pricing pages checked on <span class="highlight">25 November 2026</span>, YNAB is US$109 a year and Monarch Core is US$99.99 a year. At the Bank of Canada rate that day, that is about $155 and $142 in Canadian dollars. Neontra Premium is listed at $99 a year. So each paid app has to find roughly $8 to $13 a month you were not saving before. If it cannot, a free plan, a spreadsheet or the government’s own budget planner does the same job.
    </div>

    <p>The system any app is supposed to enforce is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a> and the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>. The payday transfer itself is the <a href="/blog/money-automation-stack-canada/">automation stack</a>. What “enough” means as a share of income is <a href="/blog/saving-rate-targets-canada/">saving-rate targets</a>. Two people sharing one plan is <a href="/blog/couples-money-system-canada/">the couples system</a>. Every other budgeting and saving guide is in the <a href="/category/budgeting-saving/">Budgeting &amp; Saving hub</a>.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>YNAB and Monarch are priced in US dollars. YNAB says exchange rates are not reflected in the price. Monarch says it charges and refunds only in USD and that your bank sets the exchange rate.</li>
            <li>At the Bank of Canada rate of 1.4219 on 25 November 2026, YNAB’s US$109 year is about $154.99 and Monarch Core’s US$99.99 year is about $142.18, before tax and any card foreign-transaction fee.</li>
            <li>Paying monthly costs more. YNAB’s US$14.99 a month is about $255.77 over twelve months. Neontra’s $12 a month is $144 a year against $99 for the annual plan.</li>
            <li>Divide the yearly fee by twelve. That is the monthly leak the app must help you close to pay for itself: about $12.92 for YNAB, $11.85 for Monarch Core and $8.25 for Neontra Premium.</li>
            <li>Bank sync is the weak link in Canada. Finance Canada says about nine million Canadians share financial data through screen scraping. The federal consumer-driven banking framework that replaces it is legislated, but its rules are still coming into force in stages.</li>
            <li>A $0 option still works if the transfer runs: Neontra’s free manual plan, a spreadsheet, or the Financial Consumer Agency of Canada’s free Budget Planner.</li>
        </ul>
    </div>

    <div class="callout">
        <p><strong>Choose YNAB if…</strong> you want a strict zero-based method, more than one person should share one subscription (up to six), and you accept a US-dollar bill. <strong>Choose Monarch if…</strong> you want a dashboard of every account and your accounts are all in Canadian dollars, because Monarch does not convert currencies. <strong>Choose Neontra if…</strong> you want a listed $99 annual price from an app powered by a Toronto-based technology firm and your institutions connect during the 14-day trial. <strong>Choose a $0 tool if…</strong> you will not open an app every week. Use the cash-flow system and a calendar reminder. The fee you skip is the point.</p>
    </div>

    <h2>What do the budgeting apps actually charge in 2026?</h2>

    <table>
        <caption>Prices from the vendor pricing pages checked on 25 November 2026. YNAB and Monarch figures are US dollars. Neontra’s figures are the dollar amounts on its pricing page.</caption>
        <thead>
            <tr>
                <th></th>
                <th>YNAB</th>
                <th>Monarch Core</th>
                <th>Neontra Premium</th>
                <th>FCAC Budget Planner or a spreadsheet</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Price</td>
                <td>US$14.99 a month, or US$109 a year. Plus tax where it applies.</td>
                <td>US$14.99 a month, or US$99.99 a year. Plus is US$199.99 a year.</td>
                <td>$12 a month or $99 a year. The free plan is $0.</td>
                <td>$0</td>
            </tr>
            <tr>
                <td>Trial</td>
                <td>34 days, no card if you start on YNAB’s own site. College students can get a 365-day trial with proof of enrolment.</td>
                <td>First week free, plus a money-back guarantee</td>
                <td>14 days of Premium, no credit card required</td>
                <td>None needed</td>
            </tr>
            <tr>
                <td>Bank sync</td>
                <td>Direct import supports select Canadian banks. File import when it does not.</td>
                <td>Plaid, MX and Finicity. Monarch says certain Canadian banks may be hard to connect or keep synced.</td>
                <td>Unlimited connections on Premium. The free plan is manual tracking only.</td>
                <td>You type it or paste it</td>
            </tr>
            <tr>
                <td>Currency of the bill</td>
                <td>US dollars. Exchange rate not built into the price.</td>
                <td>US dollars. Charged and refunded only in USD.</td>
                <td>Shown as dollars on its pricing page. Confirm the checkout currency before you subscribe.</td>
                <td>Nothing billed</td>
            </tr>
            <tr>
                <td>Sharing</td>
                <td>One subscription for up to six people</td>
                <td>Not described in the pricing FAQ</td>
                <td>Not described on the pricing page</td>
                <td>Share the file</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of 25 November 2026. YNAB’s pricing page also publishes the company’s own averages for what new users save. Those figures are the vendor’s marketing and are not used here as evidence. Your result is the transfer you added, which you can see in the account.</p>

    <h2>What does each app cost in Canadian dollars?</h2>

    <p>A US price is not a Canadian price. The Bank of Canada’s daily USD/CAD rate on 25 November 2026 was 1.4219. Multiplying the posted US prices by that rate gives the table below. Your card issuer sets the real rate on the day you are charged, and sales tax and any foreign-transaction fee come on top.</p>

    <table>
        <caption>Posted price × Bank of Canada rate of 1.4219 (25 November 2026). Rounded to the cent. Before tax and card fees.</caption>
        <thead>
            <tr>
                <th>Plan</th>
                <th>Posted price</th>
                <th>About in CAD per year</th>
                <th>Monthly leak it must close</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>YNAB, annual</td><td>US$109 a year</td><td>$154.99</td><td>$12.92</td></tr>
            <tr><td>YNAB, monthly</td><td>US$14.99 a month</td><td>$255.77</td><td>$21.31</td></tr>
            <tr><td>Monarch Core, annual</td><td>US$99.99 a year</td><td>$142.18</td><td>$11.85</td></tr>
            <tr><td>Monarch Plus, annual</td><td>US$199.99 a year</td><td>$284.37</td><td>$23.70</td></tr>
            <tr><td>Neontra Premium, annual</td><td>$99 a year</td><td>$99.00</td><td>$8.25</td></tr>
            <tr><td>Neontra Premium, monthly</td><td>$12 a month</td><td>$144.00</td><td>$12.00</td></tr>
            <tr><td>FCAC Budget Planner or spreadsheet</td><td>$0</td><td>$0</td><td>$0</td></tr>
        </tbody>
    </table>

    <div class="example-box">
        <strong>Example: the break-even rule</strong>
        <p>Take YNAB on the annual plan at about $154.99 a year. Divided by twelve, that is $12.92 a month. If the app makes you cancel one $15 monthly subscription, it has paid for itself with about $2 a month left over. If you cancel nothing and move no new money into savings, the app was another fixed cost. The same rule gives $11.85 a month for Monarch Core and $8.25 for Neontra’s annual plan. The $15 is a round number you have to find on your own statement. It is not a promise that you will find one. The leak hunt is the <a href="/blog/fixed-cost-audit-canada/">fixed-cost audit</a>.</p>
    </div>

    <h2>Why does bank sync break in Canada?</h2>

    <p>Most Canadian budgeting apps still reach your bank the old way. In its 20 November 2026 news release, the Department of Finance Canada said about nine million Canadians share financial data through screen scraping, which means giving an app or its data provider your banking login so it can read your accounts. Finance Canada says that practice carries security, liability and privacy risks. It is also why a connection can break when a bank changes its sign-in page.</p>

    <ul>
        <li><strong>The fix is legislated, not live.</strong> The Consumer-Driven Banking Act received royal assent in March 2026. Proposed regulations were pre-published on 26 June 2026. Phase one is read-only data sharing through secure APIs, with large banks required to participate first.</li>
        <li><strong>The pieces are being named.</strong> On 20 November 2026, Finance Canada designated Financial Data Exchange (FDX) as the technical standards body and the Ombudsman for Banking Services and Investments (OBSI) as the complaints body. The Bank of Canada will supervise the framework and keep a public registry of accredited providers.</li>
        <li><strong>No start date yet.</strong> Finance Canada says the regulations will come into force in a staggered way, with details when the final regulations are published. Until then, test your own bank during a free trial before you pay.</li>
        <li><strong>Watch your currencies.</strong> Monarch says it shows every balance with a $ sign and does not convert currencies, so a 10,000 CAD account and a 10,000 USD account show as $20,000. YNAB allows one currency per plan. Keep a US-dollar account out of a Canadian-dollar budget, or track it separately.</li>
    </ul>

    <h2>What should a budgeting app do, and what should it refuse to do?</h2>

    <p>The job is small. On payday, assign the dollars before they are spent. One piece is the bill account. One piece is the emergency or savings transfer. One piece is the irregular annual bills, which are easier to see when they have a name. Anything left is spending. That is zero-based budgeting, and it is also the cash-flow system written in software. If the app will not show you those three transfers, the extra charts are entertainment.</p>

    <ul>
        <li><strong>It should not pick your savings rate.</strong> A target you did not write down is the app’s default, not your plan. The framework is <a href="/blog/saving-rate-targets-canada/">saving-rate targets</a>.</li>
        <li><strong>It should not replace the registered-account order.</strong> An app that categorizes a TFSA contribution as “savings” has not checked your room. Room is the <a href="/blog/contribution-limits/">limits table</a> and the <a href="/blog/tfsa-contribution-optimization/">January TFSA guide</a>.</li>
        <li><strong>It should not be your only copy.</strong> Export the categories once a quarter. If the sync breaks, the plan should still exist. Test your institution during the trial, before the first charge.</li>
        <li><strong>It should not hide a fixed cost.</strong> A subscription inside the app is itself a fixed cost. It is worth it if it surfaces a larger leak. It is not worth it if you already know the leak and will not cancel it.</li>
    </ul>

    <h2>Is there a free budgeting tool from the Government of Canada?</h2>

    <p>Yes. The Financial Consumer Agency of Canada (FCAC) runs a free Budget Planner on Canada.ca. It builds a customized budget in three steps from your income and expenses, and you can save and continue later. It does not connect to your bank, which is the trade-off: you type the numbers, and nobody gets your login. For a household that already runs the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>, that is often enough.</p>

    <h2>How should couples and card spenders use one?</h2>

    <p>YNAB’s page says one subscription covers up to six people. That is a price feature, not a relationship feature. You still need a rule for joint bills and personal spending. The rule is the <a href="/blog/couples-money-system-canada/">couples system</a>. Neontra’s pricing page does not describe a household share, so two Premium plans would be two bills. Confirm before you assume a household login exists.</p>

    <p>Credit-card spending belongs in the plan on the day it happens, not on the day the bank account pays the statement. Otherwise the month looks fine and the statement does not. Which card earns the spending is <a href="/blog/best-credit-cards-canada/">the card hub</a>, and only if the statement is paid in full. If a US-dollar app subscription sits on a card that charges a foreign-transaction fee, the comparison is <a href="/blog/best-no-foreign-transaction-fee-credit-cards-canada/">no-foreign-fee cards</a>. A budgeting app that helps you carry a balance has failed at the only job that matters. The interest comparison is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>.</p>

    <div class="tip-box">
        <strong>Start the trial against a real payday:</strong>
        <p>Connect, or type, one paycheque. Assign the rent, the savings transfer and the card payment before you assign restaurants. Write down the one leak you will close and its monthly amount. If it is smaller than the app’s break-even number, or the app is still empty when the trial ends, do not subscribe. The <a href="/blog/money-automation-stack-canada/">automation stack</a> can move the savings without a subscription.</p>
    </div>

    <h2>Frequently asked questions</h2>

    <h3>What is the best budgeting app in Canada in 2026?</h3>
    <p>The one whose yearly fee is smaller than the leak it helps you close. For a strict zero-based method, YNAB is US$109 a year, about $154.99 at the Bank of Canada rate on 25 November 2026. For an all-accounts dashboard, Monarch Core is US$99.99 a year, about $142.18. For a listed $99 annual price with bank connections on the paid tier, Neontra Premium. For someone who already runs the cash-flow system, the best app may be no app: the FCAC Budget Planner and a spreadsheet are $0. This page did not price every product on the market.</p>

    <h3>Is Monarch available in Canada, and is it billed in Canadian dollars?</h3>
    <p>Monarch says it is available in the US and Canada. All subscriptions are billed in US dollars, and Monarch charges and refunds only in USD. Your bank or card sets the exchange rate. Monarch also says it does not convert currencies inside the app, so keep CAD and USD accounts apart.</p>

    <h3>Why is YNAB billed in US dollars?</h3>
    <p>Because YNAB’s pricing page says it is priced in US dollars and that exchange rates are not reflected in the price. You pay your card’s conversion. A no-foreign-transaction-fee card removes one markup and does not remove the exchange rate. Confirm both on the card and on the checkout screen.</p>

    <h3>Does Neontra’s free plan connect to my bank?</h3>
    <p>No. The pricing page says the free plan is manual tracking and that auto-sync needs Premium. The 14-day Premium trial, which the page says needs no credit card, is the time to test whether your institutions connect before you pay $12 a month or $99 a year.</p>

    <h3>Why won’t my Canadian bank connect to my budgeting app?</h3>
    <p>Most connections in Canada still rely on screen scraping through a data provider. Monarch’s help centre says certain Canadian banks may be difficult to connect or keep synced and suggests manual accounts in that case. YNAB says direct import supports select Canadian banks and offers file import when it does not. Test your bank during the trial.</p>

    <h3>When is open banking coming to Canada?</h3>
    <p>The Consumer-Driven Banking Act received royal assent in March 2026, and proposed regulations were pre-published on 26 June 2026. On 20 November 2026, Finance Canada named FDX as the technical standards body and OBSI as the complaints body. The regulations will come into force in stages, and Finance Canada has not yet published the dates. Phase one is read-only access.</p>

    <h3>Can an app see my TFSA and RRSP?</h3>
    <p>Only if the connection supports those accounts, which you test rather than assume. Even then, the app does not know your remaining room. CRA My Account does. Keep the room count in the contribution guide, not in the app’s “savings” category.</p>

    <h3>Is a budgeting app safe?</h3>
    <p>If you connect a bank, you are giving a company read access to your transactions, and today that usually happens through screen scraping. YNAB and Monarch both say they earn money from subscriptions rather than from selling data, and Neontra says your data is never shared. Those are the companies’ statements. Read the current privacy policy before you connect, use the trial, and disconnect if you do not subscribe. A spreadsheet or the FCAC planner never gets the password.</p>

    <h3>Will an app get me out of debt?</h3>
    <p>It will show the payment if you enter it. The interest you are paying is still the interest in the contract. If the debts are larger than a budget can clear, an app is the wrong tool and a Licensed Insolvency Trustee is the right conversation. The legal comparison is <a href="/blog/consumer-proposal-vs-bankruptcy-canada/">consumer proposal versus bankruptcy</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.ynab.com/pricing">YNAB: pricing</a> (checked 25 November 2026)</li>
        <li><a href="https://www.monarch.com/pricing">Monarch: pricing</a> and <a href="https://www.monarch.com/canada">Monarch in Canada</a></li>
        <li><a href="https://help.monarch.com/hc/en-us/articles/9136169422996-Pricing">Monarch help: pricing (billed in USD)</a></li>
        <li><a href="https://help.monarch.com/hc/en-us/articles/360048393552-International-Accounts-and-Currency">Monarch help: international accounts and currency</a></li>
        <li><a href="https://help.monarch.com/hc/en-us/articles/360048393352-Guide-to-Connecting-Your-Accounts">Monarch help: connecting your accounts</a></li>
        <li><a href="https://www.neontra.com/pricing">Neontra: pricing</a></li>
        <li><a href="https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/">Bank of Canada: daily exchange rates</a> (USD/CAD 1.4219 on 25 November 2026)</li>
        <li><a href="https://www.canada.ca/en/department-finance/news/2026/11/canada-takes-next-steps-in-implementing-the-consumer-driven-banking-framework.html">Department of Finance Canada: next steps in implementing the Consumer-Driven Banking Framework (20 November 2026)</a></li>
        <li><a href="https://gazette.gc.ca/rp-pr/p1/2026/2026-06-27/html/reg3-eng.html">Canada Gazette, Part I: proposed Consumer-Driven Banking Regulations (27 June 2026)</a></li>
        <li><a href="https://itools-ioutils.fcac-acfc.gc.ca/BP-PB/budget-planner">Financial Consumer Agency of Canada: Budget Planner</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The app categorizes. The tax return does not read the app.</strong></p>
        <p>Registered contributions and interest still have to land on the T1 correctly. The 2026 tax guide is that file.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More in this hub</h2>
    <ul>
        <li><a href="/blog/sinking-funds-canada/">Sinking funds for irregular yearly bills</a></li>
        <li><a href="/blog/zero-based-budget-canada/">Zero-based budgeting</a></li>
        <li><a href="/blog/fifty-thirty-twenty-budget-canada/">The 50/30/20 budget</a></li>
        <li><a href="/blog/irregular-income-budget-canada/">Budgeting with irregular income</a></li>
        <li><a href="/blog/net-worth-tracker-canada/">How to track your net worth</a></li>
    </ul>

    ${footer}

</div>`
  ),
    updated: '2026-11-25',
    youtubeId: '9PjywgJ7wxM',
    youtubeTitle: 'I Compared 3 Money Trackers: Worth the Fee?',
    youtubeUploadDate: '2026-11-28T17:00:00-05:00',
    youtubeDuration: 'PT5M10S',
  },

  budgetPost(
    'consumer-proposal-vs-bankruptcy-canada',
    'Consumer Proposal vs Bankruptcy in Canada',
    'A consumer proposal covers debts up to $250,000, excluding a home mortgage, and lasts at most five years. A first bankruptcy runs 9 or 21 months.',
    `<div class="container">

    <div class="hook">
        A consumer proposal and a bankruptcy are both federal insolvency files run by a Licensed Insolvency Trustee, and they are not the same deal. The Office of the Superintendent of Bankruptcy says a consumer proposal is available if your debts do not exceed <span class="highlight">$250,000</span>, not counting debts such as a mortgage on your principal residence, and the term cannot exceed five years. A first bankruptcy is nine months if your surplus income is under $200 a month, and 21 months if it is not.
    </div>

    <p>Try a repayment you can finish before you file either one. That comparison, while the interest is still the problem and a trustee is not, is <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>. The budget that shows whether a repayment exists is the <a href="/blog/canadian-cash-management-guide/">cash management guide</a> and the <a href="/blog/cash-flow-system-canada/">cash-flow system</a>. This page is what the OSB says happens after those tools are not enough. It is not a filing checklist, and it is not a substitute for a trustee.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>A consumer proposal is an offer, through a trustee, to pay creditors a percentage, or to take longer, or both. Creditors vote. You generally keep your assets if you keep paying secured creditors.</li>
            <li>A bankruptcy puts non-exempt assets in the trustee’s hands to sell. You stop paying unsecured creditors directly. Surplus income can require monthly payments and a longer file.</li>
            <li>The OSB’s 2026 standards for surplus income start at $2,716 a month for one person and rise with family size. If monthly surplus income is $200 or more, the bankrupt pays 50 percent of it to the estate.</li>
            <li>Miss three monthly proposal payments, or fall more than three months behind on a less frequent schedule, and the OSB says the proposal is deemed annulled unless a court or an amendment says otherwise.</li>
            <li>Some debts survive both processes. The OSB names support, court fines, debts from fraud, and student loans if you stopped being a student less than seven years before a bankruptcy.</li>
        </ul>
    </div>

    <div class="callout">
        <p><strong>Choose a consumer proposal if…</strong> you can offer creditors a fixed amount they are likely to accept, your unsecured debts fit under the $250,000 line, and you need to keep an asset a bankruptcy would sell. <strong>Choose bankruptcy if…</strong> you cannot fund a proposal creditors will take, you can live with the surplus-income payment and the shorter or longer clock, and a trustee agrees it is the file. <strong>Choose neither yet if…</strong> a written repayment, a lower interest rate, or a sale of something you do not need would clear the debt. A trustee’s first meeting is allowed to reach that conclusion.</p>
    </div>

    <h2>What does the OSB say each process is?</h2>

    <table>
        <caption>Consumer proposal versus bankruptcy, from OSB pages reviewed on 27 September 2026. Provincial exemptions for assets are not in this table. A trustee reads those for your province.</caption>
        <thead>
            <tr>
                <th></th>
                <th>Consumer proposal</th>
                <th>Bankruptcy</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Who can use it</td>
                <td>An individual whose debts do not exceed $250,000, excluding debts such as a mortgage secured by a principal residence</td>
                <td>The OSB page reviewed does not set a dollar minimum in the section quoted here. A trustee decides whether to take the file.</td>
            </tr>
            <tr>
                <td>What you pay</td>
                <td>The amount in the proposal, as a lump sum or periodic payments, for a term that cannot exceed five years</td>
                <td>The trustee’s fees, plus surplus-income payments if your income is over the standard. The OSB does not publish a single national trustee fee on the page reviewed.</td>
            </tr>
            <tr>
                <td>How long</td>
                <td>Up to five years. You can be done sooner if the proposal says so and you pay it.</td>
                <td>First bankruptcy: 9 months if surplus income is under $200 a month, 21 months if it is higher. Second bankruptcy: 24 or 36 months on the same split.</td>
            </tr>
            <tr>
                <td>Assets</td>
                <td>You retain your assets, provided you keep paying secured creditors</td>
                <td>The trustee sells assets, except those provincial and federal law exempts</td>
            </tr>
            <tr>
                <td>Creditors</td>
                <td>They have 45 days. A meeting is held if creditors owed at least 25% of proven claims ask for one. Acceptance is a simple majority of the dollar value of proven claims.</td>
                <td>Creditors are notified. A meeting is sometimes required. They do not have to accept an offer, because the process is not an offer.</td>
            </tr>
            <tr>
                <td>If payments stop</td>
                <td>Three missed monthly payments, or a last payment more than three months late on another schedule, and the proposal is deemed annulled</td>
                <td>The trustee opposes discharge if required surplus-income payments are not made</td>
            </tr>
            <tr>
                <td>Credit file, in the OSB’s words</td>
                <td>The proposal stays on the report for the term, plus a few years, and the period depends on the province. The OSB does not print an R-rating on this page.</td>
                <td>Generally removed after six or seven years for a first bankruptcy, and after 14 years for a later one. The OSB says the lowest possible credit rating is assigned.</td>
            </tr>
        </tbody>
    </table>

    <p>Table as of September 2026. Both processes require two financial counselling sessions. Both stop wage garnishments and lawsuits by unsecured creditors once the file is in. A secured creditor, the OSB says, generally keeps its rights. A car loan or a mortgage is a conversation with the trustee, not a line that disappears because you filed.</p>

    <h2>What is surplus income in 2026?</h2>

    <p>Surplus income is the part of what the household has, after the deductions the directive allows, that sits above the Superintendent’s standard for the size of the family. Directive No. 11R2-2026, issued 27 March 2026, sets the standards. The OSB notes that the HTML copy is not the official version if it disagrees with the PDF. The figures below are the HTML table reviewed for this article.</p>

    <table>
        <caption>Superintendent’s standards for 2026, monthly, from Directive No. 11R2-2026 Appendix A. The OSB says they start from Statistics Canada’s before-tax low-income cutoff for large urban areas, adjusted by 2.16% from the 2025 figures for the 2026 CPI expectation.</caption>
        <thead>
            <tr>
                <th>People in the family unit</th>
                <th>Monthly standard</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>$2,716</td>
            </tr>
            <tr>
                <td>2</td>
                <td>$3,381</td>
            </tr>
            <tr>
                <td>3</td>
                <td>$4,157</td>
            </tr>
            <tr>
                <td>4</td>
                <td>$5,047</td>
            </tr>
            <tr>
                <td>5</td>
                <td>$5,724</td>
            </tr>
            <tr>
                <td>6</td>
                <td>$6,456</td>
            </tr>
            <tr>
                <td>7 or more</td>
                <td>$7,188</td>
            </tr>
        </tbody>
    </table>

    <p>If the monthly surplus is under $200, the directive says the bankrupt pays nothing under that rule. If it is $200 or more, the bankrupt pays 50 percent of the surplus to the estate, then adjusted for the bankrupt’s share of the household’s income. The OSB’s own example is the cleanest arithmetic: one person with $3,500 of available monthly income, standard $2,716, surplus $784, payment $392. That example is in the directive. It is not a prediction of your income, and “available” income is after the non-discretionary items the directive lists, including child support, spousal support, child care, and certain medical and employment expenses. A trustee does that subtraction. A blog should not.</p>

    <div class="example-box">
        <strong>Why the proposal does not move when your pay does</strong>
        <p>In a bankruptcy, income is reported to the trustee, and a raise can create surplus income and extend a first-time automatic discharge from 9 months to 21. In a consumer proposal, the payment is the payment in the contract. The OSB does not describe a monthly income report for proposal debtors. Creditors, voting on dollar value, will compare your offer with what a bankruptcy would have paid them, including surplus income. An offer that ignores that comparison is an offer they can refuse. If they do, you can amend and resubmit, look at other options, or file bankruptcy.</p>
    </div>

    <h2>Which debts and which people stay on the hook?</h2>

    <ul>
        <li><strong>Support, fines, and fraud.</strong> The OSB says a bankruptcy discharge does not wipe alimony and child support, court-ordered fines or penalties, or debts from fraud. Do not plan a filing around a debt the statute keeps.</li>
        <li><strong>Student loans.</strong> A bankruptcy discharge releases federal student loans if you filed at least seven years after you stopped being a full-time or part-time student. The court can shorten that to five years in undue hardship if you have tried to repay. The OSB also points at the Repayment Assistance Plan for federal loans as the program to ask about before insolvency. This cluster does not have a separate student-loan article yet. The payoff-versus-investing post is the general debt test.</li>
        <li><strong>A co-signer or a spouse.</strong> Your bankruptcy does not release the person who co-signed. A joint debt can still be collected from the spouse who did not file. Joint assets can be pulled in for your share. Tell the trustee about both.</li>
        <li><strong>A house.</strong> Secured creditors keep their rights. Keeping the house means keeping the mortgage payments, in a proposal or in a bankruptcy, and it means knowing whether your equity is exempt where you live. That exemption is provincial. It is not a number on the federal pages reviewed here, so this article does not print one.</li>
    </ul>

    <div class="warning-box">
        <strong>Credit-score codes are not on the OSB page:</strong>
        <p>Other sites publish R7 and R9 and exact bureau clocks. The OSB’s consumer-proposal page says a proposal or a bankruptcy is generally assigned the lowest possible credit score, and that a proposal remains on the report for the term plus a few years, depending on the province. The bankruptcy page says the first bankruptcy is generally gone after six or seven years, and a later one after 14. Those are the sentences this article will stand on. Ask the trustee and the bureau what your province does. Do not treat a forum’s “R7 for three years” as the statute.</p>
    </div>

    <h2>Who do you call, and who you should not pay first?</h2>

    <p>Only a Licensed Insolvency Trustee can file either process. The OSB’s Bankruptcy Assistance Program can help you find one if you have already asked at least two trustees, you are not and have not recently been in commercial activity, you would not owe surplus-income payments, and you are not in jail. A credit counsellor who is not a trustee can talk to collectors. They cannot administer a proposal or a bankruptcy.</p>

    <p>Collectors are not allowed to harass you. The rules depend on the province. A trustee or a qualified counsellor can stand between you and the calls while you decide. Paying a new “debt relief” company that is not a trustee, before you have had the free OSB-side conversation, is how people add a fee to a file they still have to open. The counselling sessions inside a real filing exist so the next budget is not the same budget. The mechanics of that budget, after the file, are the <a href="/blog/cash-flow-system-canada/">cash-flow system</a> and <a href="/blog/best-budgeting-apps-canada/">a budgeting app only if you will use it</a>.</p>

    <h2>Frequently asked questions</h2>

    <h3>Is a consumer proposal better than bankruptcy?</h3>
    <p>It is better when you can pay a fixed offer creditors will accept and you need to keep assets a bankruptcy would sell. It is worse when the offer would cost more than the surplus-income payments of a short bankruptcy, or when creditors will vote it down. The OSB tells you to sit with a Licensed Insolvency Trustee and compare both against your income, your assets, and your debts. A website cannot see that file.</p>

    <h3>What is the debt limit for a consumer proposal?</h3>
    <p>The OSB says your debts must not exceed $250,000, not including debts such as a mortgage secured by your principal residence. A mortgage on the house you live in is outside that cap. Other debts count. If you are over the line, a consumer proposal is the wrong form. Ask the trustee what process replaces it. Do not leave a debt off the list to fit under the cap. You have to give the trustee a complete list of assets and liabilities.</p>

    <h3>How long will it stay on my credit report?</h3>
    <p>The OSB says a first bankruptcy is generally removed after six or seven years, and a later bankruptcy after 14. It says a consumer proposal stays for the length of the proposal plus a few years, and that the exact period depends on the province. It does not publish a single national R-code on the pages reviewed. When the proposal is fully performed you get a certificate of full performance. The OSB says to send that certificate to the credit-reporting agencies yourself.</p>

    <h3>Do I lose my house or my car?</h3>
    <p>Not automatically in a proposal. The OSB says you retain your assets if you keep paying secured creditors. In a bankruptcy the trustee sells what the law does not exempt, and exemptions are provincial. A financed car is the lender’s security either way. If you can afford the payment, the OSB says arrangements with the secured creditor are possible. If you cannot, the car is part of the trustee meeting, not a footnote.</p>

    <h3>What if my income goes up during the file?</h3>
    <p>In a bankruptcy, the trustee recalculates surplus income. The directive’s examples show a raise that creates a payment, and a drop that removes one. A first-time bankrupt who starts owing surplus income also moves from a 9-month automatic discharge toward 21 months. In a consumer proposal the contracted payment does not rise just because you earned more. Creditors priced the offer at the start. Windfalls and new debts are questions for the trustee, not for this paragraph.</p>

    <h3>Can I include my student loan?</h3>
    <p>In a bankruptcy, the OSB says the loan is released only if you filed at least seven years after you stopped being a student, or five years if a court finds undue hardship and you have tried to repay. Ask the trustee before you assume a proposal treats the same loan the same way. Before either filing, the OSB points federal borrowers to the Repayment Assistance Plan. Use that program if it fits. Insolvency is the later tool.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/you-owe-money-consumer-proposals">Office of the Superintendent of Bankruptcy: consumer proposals</a></li>
        <li><a href="https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/you-owe-money/you-owe-money-considering-bankruptcy">Office of the Superintendent of Bankruptcy: considering bankruptcy</a></li>
        <li><a href="https://ised-isde.canada.ca/site/office-superintendent-bankruptcy/en/directive-no-11r2-2026-surplus-income">Directive No. 11R2-2026: surplus income</a>. The OSB says the PDF prevails if the HTML differs.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A filing is a legal process. The budget after it is still a tax file.</strong></p>
        <p>Interest, support, and what a trustee reports are not a substitute for the return. The 2026 tax guide is the filing companion, not insolvency advice.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer vs consolidation loan: which costs less?</a> &middot; <a href="/blog/debt-management-plan-canada/">Debt management plans: how credit counselling works</a> &middot; <a href="/blog/debt-collection-rules-canada/">Debt collection rules: what collectors can and cannot do</a></p>

    ${footer}

</div>`
  ),
];
