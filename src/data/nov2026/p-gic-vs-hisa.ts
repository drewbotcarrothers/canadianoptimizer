import { batchFooter, batchPost } from './types';

const D = '2026-11-19';

const disclaimer = `General education, not financial or tax advice. GIC and savings rates were read from EQ Bank's rates page (effective November 18, 2026) and RBC's posted rates page, and the tax and deposit insurance rules from the Canada Revenue Agency and the Canada Deposit Insurance Corporation pages listed under Sources, on November 18, 2026. Rates change often; confirm them on the day you invest. The $20,000 deposit, the 30% and 45% marginal tax rates and every interest total are our own illustrations. Savings rates are held flat over each term, which real savings rates will not be. Consult a tax professional about your own marginal rate. Canadian Optimizer has no live affiliate relationship with any bank named here at the time of writing.`;

const content = `<div class="container">

    <div class="hook">
        Cash in a savings account can leave tomorrow; cash in a GIC usually cannot. <span class="highlight">That one difference, access, is worth less than most people think when the money already has a date attached, and more than they think when it does not.</span> This comparison, part of our <a href="/category/budgeting-saving/savings-gics-cash/">savings accounts, GICs and cash hub</a>, puts after-tax numbers on it with rates read on November 18, 2026.
    </div>

    <p>Choose a GIC for money with a fixed date one to five years away, and a high-interest savings account (HISA) for money you may need any day. As of November 2026, EQ Bank paid 3.70% on a one-year GIC and 4.25% on five years, against 1.50% (3.00% with direct deposits) on its savings account.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>On $20,000 for three years, EQ's 4.00% GIC earns about $2,497 before tax, against $914 at a flat 1.50% savings rate (our calculation).</li>
            <li>Interest from both is fully taxable outside a registered account, and the CRA says you must report GIC interest each year as it is earned, even if it is paid at maturity.</li>
            <li>EQ Bank's GICs are non-redeemable: you cannot get the money back early.</li>
            <li>GICs and savings deposits at a CDIC member are covered up to $100,000 per insured category, including interest.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#how">How we compared GICs and HISAs</a></li>
            <li><a href="#diff">What is the difference between a GIC and a HISA?</a></li>
            <li><a href="#math">Which earns more after tax?</a></li>
            <li><a href="#tax">How is GIC and HISA interest taxed?</a></li>
            <li><a href="#safe">Are GICs and HISAs both insured?</a></li>
            <li><a href="#picks">Where should your cash sit?</a></li>
        </ul>
    </nav>

    <h2 id="how">How we compared GICs and HISAs</h2>
    <p>We read EQ Bank's rates page (rates effective November 18, 2026) for GIC and savings rates, RBC's posted personal account rates for a big-bank savings comparison, the CRA's line 12100 page for how interest is taxed, and CDIC's coverage page, all on November 18, 2026. We used one online bank's GIC and savings rates side by side so that the comparison is about the product, not about which bank is having a sale.</p>
    <p>We then put an illustrative $20,000 into each option for one, three and five years, and applied two example marginal tax rates, 30% and 45%, to the interest. GIC interest compounds once a year; savings rates are held flat for the whole term, which is the biggest assumption on this page because savings rates can change at any time. No bank paid for placement, and there are no affiliate links. Our method is on <a href="/how-we-use-ai/">how we use AI</a>; our <a href="/disclosure/">disclosure page</a> explains how we make money.</p>

    <h2 id="diff">What is the difference between a GIC and a HISA?</h2>
    <p>A guaranteed investment certificate (GIC) locks your money for a set term at a fixed rate; a high-interest savings account (HISA) lets you withdraw any time, at a rate the bank can change without notice. You trade access for a known, usually higher, rate.</p>

    <div class="table-wrapper">
        <table>
            <caption>GIC vs HISA at a glance (EQ Bank, RBC, CRA and CDIC pages, reviewed November 18, 2026)</caption>
            <thead>
                <tr><th>Feature</th><th>GIC</th><th>High-interest savings account</th></tr>
            </thead>
            <tbody>
                <tr><td>Rate</td><td>Fixed for the term (EQ: 3.70% for 1 year to 4.25% for 5 years)</td><td>Variable (EQ: 1.50%, or 3.00% with direct deposits; RBC posted 0.650%)</td></tr>
                <tr><td>Access</td><td>At maturity; EQ's GICs are non-redeemable</td><td>Any time (notice accounts: after 10 or 30 days)</td></tr>
                <tr><td>Interest paid</td><td>Yearly or at maturity, depending on the GIC</td><td>Calculated daily, paid monthly</td></tr>
                <tr><td>Tax outside a registered account</td><td>Report each year as earned</td><td>Report each year as received</td></tr>
                <tr><td>CDIC coverage</td><td>Eligible deposit</td><td>Eligible deposit</td></tr>
                <tr><td>Best for</td><td>Money with a fixed date</td><td>Emergency fund, money with no date</td></tr>
            </tbody>
        </table>
    </div>

    <p>EQ's short GICs fill the gap between the two: 2.65% for 3 months, 2.90% for 6 months and 3.30% for 9 months. A six-month GIC at 2.90% pays less than the 3.00% on EQ's 30 Day Notice Savings Account, so for short periods the notice account gives you a higher rate without the lock.</p>

    <h2 id="math">Which earns more after tax?</h2>
    <p>A GIC earns more after tax at every term we tested, as long as the savings rate stays where it is today. The gap is largest against a big-bank savings rate and smallest against a savings account paying a direct-deposit bonus.</p>

    <div class="table-wrapper" data-info-gain>
        <table>
            <caption>After-tax interest on $20,000: EQ GIC vs savings accounts, at 30% and 45% example marginal tax rates (our calculation from rates read November 18, 2026; savings rates held flat)</caption>
            <thead>
                <tr><th>Term</th><th>EQ GIC rate</th><th>GIC, 30% tax</th><th>Savings at 1.50%, 30% tax</th><th>Savings at 3.00%, 30% tax</th><th>GIC, 45% tax</th><th>Savings at 1.50%, 45% tax</th><th>Savings at 3.00%, 45% tax</th></tr>
            </thead>
            <tbody>
                <tr><td>1 year</td><td>3.70%</td><td>$518</td><td>$210</td><td>$420</td><td>$407</td><td>$165</td><td>$330</td></tr>
                <tr class="highlight-row"><td>3 years</td><td>4.00%</td><td>$1,748</td><td>$639</td><td>$1,298</td><td>$1,374</td><td>$502</td><td>$1,020</td></tr>
                <tr><td>5 years</td><td>4.25%</td><td>$3,239</td><td>$1,082</td><td>$2,230</td><td>$2,545</td><td>$850</td><td>$1,752</td></tr>
            </tbody>
        </table>
    </div>

    <div class="example-box">
        <strong>Example: $20,000 for a down payment in three years (illustration)</strong>
        <div class="example-calculation">
            <div class="line"><span>EQ 3-year GIC at 4.00%, compounded yearly</span><span>$2,497</span></div>
            <div class="line"><span>EQ savings at 3.00% held flat, compounded yearly</span><span>$1,855</span></div>
            <div class="line"><span>EQ savings at 1.50% held flat</span><span>$914</span></div>
            <div class="line"><span>RBC High Interest eSavings at 0.650% held flat</span><span>$393</span></div>
            <div class="line total"><span>GIC advantage over 1.50% savings, before tax</span><span>$1,584</span></div>
        </div>
        <p>At a 30% marginal rate, the GIC leaves about $1,748 after tax over three years, against $1,298 at 3.00% savings and $639 at 1.50%. If the money is in a TFSA or FHSA, there is no tax on either, and the before-tax figures apply.</p>
    </div>

    <p>The savings-rate assumption cuts both ways. If savings rates rise, the HISA catches up; if they fall, the GIC's fixed rate looks better still. A GIC removes that uncertainty for the term, which is the point when the money has a job on a known date.</p>
    <p class="did-you-know"><strong>Did you know:</strong> big-bank promotions can beat a GIC for a few months. RBC's savings page advertises a bonus rate for 90 days on a new High Interest eSavings account, after which balances earn the posted regular rate, which was 0.650% on November 18, 2026. Over a full year, the regular rate is what you mostly earn.</p>

    <h2 id="tax">How is GIC and HISA interest taxed?</h2>
    <p>Both are taxed as interest income at your full marginal rate, reported on line 12100 of your return. The CRA says that for most investments made in 1990 or later you must report the interest each year as it is earned, even if a multi-year GIC pays it only at maturity.</p>
    <p>That rule matters for compound GICs. With a three-year GIC that pays everything at the end, you still report the first year's interest, about $800 on our $20,000 example at 4.00%, on the return for the year it was earned. The CRA also says you must report interest even if you did not receive a T5 slip, which banks may not issue for amounts under $50.</p>
    <p>Holding either in a Tax-Free Savings Account (TFSA) removes the tax. EQ Bank shows the same GIC rates for TFSA, RRSP and FHSA GICs as for non-registered ones, and pays 1.75% on its TFSA, FHSA and RRSP cash savings accounts. Our <a href="/blog/canadian-cash-management-guide/">Canadian cash management guide</a> covers which account to use for which cash.</p>

    <div class="warning-box">
        <strong>Watch out:</strong> a non-redeemable GIC cannot be broken for an emergency. EQ Bank's GICs are non-redeemable, so never put your emergency fund in one. Keep the emergency fund in a savings account and put only money with a date in GICs.
    </div>

    <h2 id="safe">Are GICs and HISAs both insured?</h2>
    <p>Yes, when they are held at a CDIC member. CDIC lists GICs and deposits as eligible, and insures each category (deposits in one name, joint deposits, TFSA, RRSP, RRIF, FHSA and others) separately up to $100,000, including principal and interest.</p>
    <p>Include the interest when you add up a category: a GIC that grows past $100,000 by maturity is only covered up to the limit. EQ Bank says deposits made under EQ Bank and Equitable Bank share one CDIC limit per insured category, per depositor. HISA exchange-traded funds are a different product with different risks; our <a href="/blog/hisa-vs-cash-etf-canada/">HISA vs cash ETF comparison</a> covers them.</p>

    <h2 id="ladder">Can you get both? The ladder and the split</h2>
    <p>Yes. Most people should split their cash: a HISA for the emergency fund and near-term spending, and GICs for money with dates. A GIC ladder, with equal amounts maturing every year, gives a fixed rate on most of the money while one rung comes free each year.</p>
    <ol>
        <li>List your cash by job: emergency fund, known expenses with dates, and money with no date.</li>
        <li>Keep the emergency fund in a HISA you can reach the same week.</li>
        <li>For each dated expense, pick a GIC term that ends before the date.</li>
        <li>For money with no date that you will not touch for years, consider a ladder across 1 to 5 years.</li>
        <li>Check CDIC limits per category, and split across banks above $100,000.</li>
        <li>Recheck rates on the day you buy, and again before each GIC matures.</li>
    </ol>
    <ul class="checklist">
        <li>Emergency fund in an account you can reach any time</li>
        <li>Each GIC term ends before the money is needed</li>
        <li>TFSA or FHSA room used first for taxable interest</li>
        <li>Interest from compound GICs reported every year</li>
        <li>CDIC limit checked, including interest</li>
    </ul>
    <p>Our <a href="/blog/gic-ladder-canada/">GIC ladder guide</a> shows how to build one step by step, and the <a href="/blog/emergency-fund-heloc-investments-canada/">emergency fund guide</a> covers how big the HISA part should be.</p>

    <h2 id="picks">Where should your cash sit?</h2>
    <p>Pick by when you need the money. Each pick shows a non-affiliate route; we link to no bank sign-up page.</p>

    <div class="table-wrapper">
        <table>
            <caption>GIC or HISA picks by situation (our calculation and reading of EQ Bank, RBC, CRA and CDIC pages, reviewed November 18, 2026; no affiliate links)</caption>
            <thead>
                <tr><th>If the money is for&hellip;</th><th>Pick</th><th>Why</th><th>Not for you if&hellip;</th><th>Also consider</th></tr>
            </thead>
            <tbody>
                <tr data-pick="emergency-fund"><td>An emergency fund</td><td>High-interest savings account</td><td>Withdraw any time; at EQ 1.50%, or 3.00% with direct deposits</td><td>You keep far more than three to six months of spending in cash</td><td>Our <a href="/blog/eq-bank-review/">EQ Bank review</a></td></tr>
                <tr data-pick="dated-purchase"><td>A purchase 1&ndash;3 years away</td><td>A GIC whose term ends before the date</td><td>Fixed rate; $1,748 after 30% tax on $20,000 over 3 years in our example</td><td>The date might move earlier</td><td>A cashable GIC from your bank, if it offers one</td></tr>
                <tr data-pick="retiree-income"><td>Retirement income over several years</td><td>A GIC ladder plus a HISA buffer</td><td>One rung matures each year; the HISA covers the gap months</td><td>You need growth beyond fixed income</td><td>Our <a href="/blog/gic-ladder-canada/">GIC ladder guide</a></td></tr>
            </tbody>
        </table>
    </div>

    <p>When to get help: if you are deciding between GICs, paying down a mortgage and investing in a TFSA or RRSP, a fee-only planner or a tax professional can work out the after-tax answer for your own marginal rate.</p>

    <h2>Frequently asked questions</h2>
    <h3>Is a GIC better than a high-interest savings account?</h3>
    <p>For money with a fixed date, usually yes: EQ Bank's one-year GIC paid 3.70% against 1.50% on its savings account as of November 2026. For an emergency fund, no, because you cannot cash a non-redeemable GIC early.</p>
    <h3>Can you lose money in a GIC?</h3>
    <p>Not at a CDIC member within the limit. CDIC covers GICs up to $100,000 per insured category, including interest. The real cost is lost access and inflation over the term.</p>
    <h3>Do I pay tax on GIC interest every year?</h3>
    <p>Yes, outside a registered account. The CRA says interest on most investments made in 1990 or later must be reported each year as it is earned, even if it is paid at maturity.</p>
    <h3>Is HISA interest taxable in Canada?</h3>
    <p>Yes. It is interest income reported on line 12100, unless the account is a TFSA, RRSP or FHSA.</p>
    <h3>What happens if I need GIC money early?</h3>
    <p>With a non-redeemable GIC, such as EQ Bank's, you cannot get it back before maturity. Cashable GICs exist at some banks, usually at a lower rate.</p>
    <h3>Should I put my emergency fund in a GIC?</h3>
    <p>No. Keep it in a savings account you can reach any time, and use GICs only for money with a known date.</p>
    <h3>Are GICs and HISAs covered by CDIC?</h3>
    <p>Yes, at CDIC member institutions, up to $100,000 per insured category, per institution, including principal and interest.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="https://www.eqbank.ca/rates">EQ Bank: Rates (effective November 18, 2026)</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.eqbank.ca/personal-banking/personal-account">EQ Bank: Personal Account</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.eqbank.ca/personal-banking/notice-savings-account">EQ Bank: Notice Savings Account</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.rbcroyalbank.com/rates/persacct.html">RBC Royal Bank: Personal deposit accounts interest rates</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.rbcroyalbank.com/bank-accounts/savings-accounts/">RBC Royal Bank: Savings accounts</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html">Canada Revenue Agency: Line 12100, Interest and other investment income</a>, reviewed November 18, 2026</li>
        <li><a href="https://www.cdic.ca/depositors/whats-covered/">Canada Deposit Insurance Corporation: What is covered</a>, reviewed November 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/gic-ladder-canada/">How to build a GIC ladder in Canada</a></li>
        <li><a href="/blog/best-high-interest-savings-accounts-canada/">Best high-interest savings accounts in Canada</a></li>
        <li><a href="/blog/eq-bank-review/">EQ Bank review</a></li>
        <li><a href="/blog/hisa-vs-cash-etf-canada/">HISA vs cash ETFs</a></li>
        <li><a href="/blog/bond-etfs-vs-gics-canada/">Bond ETFs vs GICs</a></li>
    </ul>

    <p><strong>Related:</strong> <a href="/blog/treasury-bills-canada/">Treasury bills in Canada</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed in Canada</a></p>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const gicVsHisaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'savings-gics-cash',
  slug: 'gic-vs-hisa-canada',
  title: "GIC vs HISA: Where Your Cash Should Sit in Canada",
  excerpt:
    "A GIC beats a high-interest savings account for money with a fixed date; a HISA wins for cash you may need any day. Here is the after-tax maths at November 2026 rates.",
  content,
});
