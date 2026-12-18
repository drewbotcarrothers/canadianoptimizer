import { batchFooter, batchPost } from './types';

const D = '2026-12-18';
const HUB = '/category/investing/fixed-income-cash/';
const T5 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4015/t4015-25e.pdf';
const G5000 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/5000-g/5000-g-25e.pdf';
const DTC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const CDIC = 'https://www.cdic.ca/depositors/whats-covered/';

const disclaimer = `General education, not investment or tax advice. The gross-up factors and federal dividend tax credit rates are the CRA T5 guide for 2025 and the 2025 federal income tax guide, read December 18, 2026. The line 40425 page describes who can claim the credit and does not itself print the percentage. CDIC's not-eligible list includes stocks. No issuer prospectus was opened, so no reset spread or redemption price is quoted. The $1,000 illustrations are arithmetic on the published rates, not a share you can buy. Provincial dividend tax credits are not calculated.`;

const content = `<div class="container">

    <div class="hook">
        A preferred share pays a dividend, and the dividend is not interest. <span class="highlight">The tax credit is why the cash in your account is not the amount on your return.</span> The rules sit in <a href="${HUB}">Bonds, GICs and cash</a>, beside ordinary bonds, because the two get mixed up at the same screen.
    </div>

    <p>For 2025, the CRA T5 guide puts the eligible-dividend gross-up at 38 percent for 2012 and later years, and the federal credit at 15.0198 percent of the taxable amount. A preferred share is a stock, so CDIC does not insure it. Whether the dividend resets is a term of that series. This page does not quote a prospectus spread.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Eligible dividends for 2012 and later years: gross-up 38 percent, so the taxable amount is 138 percent of the cash dividend. The federal credit is 15.0198 percent of the taxable amount, which the T5 guide also calls 6/11 of the gross-up.</li>
            <li>Other-than-eligible dividends: the 2025 federal guide says multiply the actual amount by 115 percent. The federal credit on that taxable amount is 9.0301 percent of the line 12010 amount.</li>
            <li>A $1,000 eligible dividend becomes a taxable amount of $1,380. The federal credit on the published rate is $207.27. That is not the provincial credit, and it is not the tax you owe.</li>
            <li>Stocks are not CDIC-eligible. A preferred share does not become a GIC because the dividend looks like a coupon, and it does not become a bond because a bond has a maturity that returns face value.</li>
            <li>Rate-reset and perpetual are descriptions of the share terms. The reset date, the reference yield and the spread belong in the prospectus. They were not copied from one here.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What you own</a></li>
            <li><a href="#types">Perpetual, rate-reset, and the missing prospectus</a></li>
            <li><a href="#grossup">The gross-up and the federal credit</a></li>
            <li><a href="#example">A $1,000 illustration</a></li>
            <li><a href="#other">Other-than-eligible dividends</a></li>
            <li><a href="#bond">Why this is not a bond or a GIC</a></li>
            <li><a href="#where">Which account</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a preferred share?</h2>
    <p>A share of a corporation, with a dividend the corporation declares under the share's terms. It is not a deposit and it is not a bond. The <a href="${CDIC}">CDIC what's-covered page</a> lists stocks as products that are not eligible, alongside bonds and exchange-traded funds. If the issuer fails, you are a shareholder, not a depositor with a $100,000 category limit. The dividend can be reduced, skipped or suspended if the terms and the corporation's decisions allow it. This page does not describe one issuer's dividend policy, because no prospectus was the source.</p>
    <p>For tax, the question is whether the dividend is an eligible dividend or a dividend other than an eligible dividend. The <a href="${T5}">2025 T5 guide</a> says an eligible dividend is a taxable dividend, paid after 2005 by a corporation resident in Canada to a shareholder resident in Canada, that the corporation has designated as eligible. Dividends other than eligible dividends are a separate box. The designation is the corporation's. You do not elect it on your return. You report the slip.</p>
    <p class="did-you-know" data-info-gain>On the 2025 rates, $1,000 of eligible dividends is $1,380 of taxable income and a federal dividend tax credit of $207.27. The same $1,000 of other-than-eligible dividends is $1,150 of taxable income and a federal credit of $103.85. The gap is the point of knowing which box the preferred dividend landed in.</p>

    <h2 id="types">What do perpetual and rate-reset mean if no prospectus is quoted?</h2>
    <p>They are labels for how the dividend is set in the share terms. A perpetual preferred share, in ordinary market language, has no maturity date that returns a face amount the way a bond does. A rate-reset preferred share changes the dividend on dates the terms name. This article uses those words as the names you will see on a quote. It does not treat them as a statute, and it does not print a reset formula such as a Government of Canada yield plus a spread. That formula, the reset date and any right of the issuer to redeem, live in the series prospectus. They were not opened for this page. Copying a typical spread from memory would be a number the publisher has not printed here.</p>
    <p>What you can do without that prospectus is still concrete. Read three lines before you buy: whether the dividend is eligible, whether there is a date on which the dividend is reset or the shares can be redeemed, and whether you can afford the price to move. The price of a preferred share moves. It is not a GIC. A bond with a maturity you chose is the contract that does have a repayment date, on <a href="/blog/bond-ladder-canada/">how to build a bond ladder</a>. A fund of bonds is <a href="/blog/bond-etfs-vs-individual-bonds-canada/">bond ETFs versus individual bonds</a>.</p>
    <div class="table-wrapper">
        <table>
            <caption>What this page will and will not say about the share, December 18, 2026</caption>
            <thead>
                <tr><th>Question</th><th>Where the answer is</th><th>What this page states</th></tr>
            </thead>
            <tbody>
                <tr><td>Is the dividend eligible?</td><td>The T5, and the corporation's designation</td><td>Eligible and other-than-eligible use different gross-ups</td></tr>
                <tr><td>Does the dividend reset?</td><td>The series prospectus</td><td>Not quoted. Open the prospectus for the date, the reference yield and the spread</td></tr>
                <tr><td>Is it insured?</td><td>CDIC what's covered</td><td>Stocks are not eligible deposits</td></tr>
                <tr><td>Does it mature like a bond?</td><td>The share terms, contrasted with Finance Canada's bond description on the bond pages</td><td>A bond has a maturity. A preferred share's repayment, if any, is a term of the shares, not the bond rule</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="grossup">How does the federal gross-up work for 2025?</h2>
    <p>The <a href="${G5000}">2025 federal income tax guide</a> tells you, if you did not receive a slip, to multiply the actual amount of eligible dividends by 138 percent and include that on line 12000. Other-than-eligible dividends are multiplied by 115 percent and included on lines 12000 and 12010. The T5 guide reaches the same eligible-dividend math from the other direction: box 25 is box 24 plus a gross-up equal to 38 percent of the dividends in box 24, for dividends paid in 2012 and subsequent tax years. 100 percent plus 38 percent is 138 percent. The guides are the 2025 editions. They describe 2012 and later years, not a rate that expired in 2011.</p>
    <p>The federal credit, if you have no slip, is on the same federal guide: multiply the line 12000 amount by 15.0198 percent for eligible dividends, and multiply the line 12010 amount by 9.0301 percent for dividends other than eligible. The T5 guide tells the issuer to enter, for 2012 and later, 15.0198 percent of box 25, or 6/11 of the taxable gross-up. The <a href="${DTC}">line 40425 page</a>, for the 2025 tax year, says you claim the credit if you reported dividends from taxable Canadian corporations on line 12000 or line 12010, and that foreign dividends do not qualify. That page points you to the amounts on the slips and to the federal worksheet. It does not, on the page read December 18, 2026, restate the 15.0198 percent itself. The percentage used here is the one in the T5 guide and the federal guide.</p>
    <p>The provincial credit is a different line. The line 40425 page says residents other than Quebec claim it on line 61520 of their Form 428, using that province's worksheet, and Quebec filers are sent to Revenu Québec. This article does not compute a provincial credit. An after-tax comparison that stops at the federal $207.27 is not your tax bill.</p>

    <h2 id="example">What does $1,000 of eligible dividends become?</h2>
    <p>Illustration, using only the 2025 published rates. It is not a preferred share's price, and it is not a forecast of a dividend.</p>
    <div class="example-box">
        <strong>Illustration: $1,000 eligible, federal numbers only</strong>
        <div class="example-calculation">
            <div class="line"><span>Actual eligible dividend</span><span>$1,000</span></div>
            <div class="line"><span>Gross-up at 38 percent</span><span>$380</span></div>
            <div class="line"><span>Taxable amount, 138 percent</span><span>$1,380</span></div>
            <div class="line total"><span>Federal credit at 15.0198 percent of $1,380</span><span>$207.27</span></div>
        </div>
        <p>Illustration. $1,000 times 0.38 is $380. $1,000 plus $380 is $1,380. $1,380 times 0.150198 is $207.27324, which rounds to $207.27. The T5 guide's other description, 6/11 of the $380 gross-up, is the same credit: 6/11 of 380 is also $207.27 when rounded to the cent. The credit reduces federal tax. It is not cash paid to you on top of the dividend. Provincial tax, the rest of your income, and your marginal rate are not in the table. A bond coupon of $1,000 has no gross-up and no dividend tax credit. It is interest. That difference, not a higher headline yield, is the tax reason a preferred dividend and a bond coupon are not the same dollar.</p>
    </div>

    <h2 id="other">What if the dividend is not eligible?</h2>
    <p>Use the other column. The federal guide's 115 percent makes $1,000 into $1,150. The federal credit is 9.0301 percent of that taxable amount. $1,150 times 0.090301 is $103.84615, which rounds to $103.85. The T5 guide's table for non-eligible dividends says the gross-up factor for 2019 and later years is 15 percent and the credit is 9.0301 percent of the taxable amount. Fifteen percent of $1,000 is $150, and $1,000 plus $150 is the same $1,150.</p>
    <div class="table-wrapper">
        <table>
            <caption>Federal illustration only, $1,000 actual dividend, 2025 guide rates. Provincial credit not included.</caption>
            <thead>
                <tr><th></th><th>Eligible</th><th>Other than eligible</th></tr>
            </thead>
            <tbody>
                <tr><td>Gross-up</td><td>38 percent, $380</td><td>15 percent, $150</td></tr>
                <tr><td>Taxable amount</td><td>$1,380</td><td>$1,150</td></tr>
                <tr><td>Federal credit rate</td><td>15.0198 percent</td><td>9.0301 percent</td></tr>
                <tr><td>Federal credit</td><td>$207.27</td><td>$103.85</td></tr>
            </tbody>
        </table>
    </div>
    <p>The eligible credit is larger. The taxable amount is also larger. Which one leaves you with more after all of your tax depends on your other income and your province. This page stops at the federal arithmetic the guides print. A preferred share that pays an other-than-eligible dividend is not fixed by calling it a preferred share. The slip's box is the fact.</p>
    <div class="warning-box">
        <p><strong>The mix-up:</strong> reporting the cash dividend as if it were the taxable amount, or reporting a bond coupon with the 38 percent gross-up. Eligible dividends go through line 12000 and the credit on line 40425. Interest does not. A preferred share ETF can also distribute return of capital or capital gains. The product page's tax-character table, filled in after the fund's year end, is the check. This page does not quote a fund's mix.</p>
    </div>

    <h2 id="bond">Why is this not a bond ladder or a GIC?</h2>
    <p>A Government of Canada bond has a maturity date and a coupon that is interest. The ladder page is about choosing those dates. A GIC can be an eligible deposit. A preferred share has neither the bond's maturity nor the GIC's insurance, unless the particular series' terms include a redemption, which is still not CDIC coverage. The price can fall if dividend yields in the market rise, for the same reason a bond's price falls when yields rise, and there may be no par redemption on a date you control. That price risk is why a higher dividend rate than a GIC is not a better GIC.</p>
    <p>Credit risk is the corporation, not the Government of Canada curve. The December 16, 2026 bond yields are the wrong benchmark to paste onto a preferred share. They describe federal bonds. A preferred dividend is a corporate dividend. Comparing them without the tax gross-up and without the missing maturity is how the two products get treated as one.</p>

    <h2 id="where">Which account should hold it?</h2>
    <p>The dividend tax credit is useful in a taxable account, because that is where line 40425 is claimed. Inside a TFSA or an RRSP the dividend is not taxed as you go, and the gross-up and the credit do not get used. Whether that makes the taxable account the right home depends on what else you would have put there. Interest-heavy holdings are often the ones people prefer to shelter, because interest has no dividend tax credit. That placement choice is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>. This page does not rank a preferred share against a bond ETF for your account. It gives you the federal arithmetic so the ranking is not done on the cash dividend alone.</p>
    <div class="checklist">
        <ul>
            <li>Eligible or other-than-eligible read from the slip or the issuer's designation, not from the word "preferred."</li>
            <li>Prospectus checked for a reset date and a redemption before you assume the dividend is permanent.</li>
            <li>CDIC not assumed.</li>
            <li>Federal credit calculated on the taxable amount, then the provincial worksheet opened before you call the result "after tax."</li>
            <li>A bond or a GIC used when you needed a maturity or insurance instead of a dividend.</li>
        </ul>
    </div>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is every preferred dividend an eligible dividend?</h3>
    <p>No. The T5 guide says the corporation designates a taxable dividend as eligible. Dividends other than eligible dividends have their own box and the 15 percent gross-up, not the 38 percent one. The word "preferred" is not the designation.</p>
    <h3>Is the 38 percent gross-up only for 2025?</h3>
    <p>The T5 guide's table says 38 percent, and a 15.0198 percent credit, for eligible dividends in 2012 and later years. The guide itself is the 2025 T5 guide. It is not a statement that the rate changes on January 1, 2026. A later guide would have to say so.</p>
    <h3>Does the gross-up get added again when a T5 arrives?</h3>
    <p>The slips already show the taxable amount and the credit. The federal guide's multiply-by-138-percent instruction is for dividends where you did not receive a slip. You still report the income if it is below the threshold at which a slip is issued. Do not gross the dividend up a second time on top of box 25.</p>
    <h3>Does the federal credit eliminate tax on the dividend?</h3>
    <p>No. On the illustration, $1,000 of eligible dividends creates $1,380 of taxable income and a federal credit of $207.27. Tax on $1,380 at your federal rate, minus $207.27, plus provincial tax, is the rest of the bill. The credit is not a refund of the whole dividend.</p>
    <h3>Are preferred shares CDIC insured?</h3>
    <p>The what's-covered page lists stocks as not eligible. A $100,000 category limit is for eligible deposits such as GICs. A preferred share is not on that list.</p>
    <h3>Where is the rate-reset spread?</h3>
    <p>In the prospectus of that series. This page does not print one, because no prospectus was opened. A quoted "reset spread" from a secondary article would be a number this page is not willing to treat as a fact.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T5}">Canada Revenue Agency: T5 Guide, Return of Investment Income 2025 (T4015)</a>, reviewed December 18, 2026</li>
        <li><a href="${G5000}">Canada Revenue Agency: 2025 Federal Income Tax and Benefit Guide (5000-g-25e), lines 12000 and 40425</a>, reviewed December 18, 2026</li>
        <li><a href="${DTC}">Canada Revenue Agency: Line 40425, Federal dividend tax credit, 2025 tax year</a>, reviewed December 18, 2026</li>
        <li><a href="${CDIC}">Canada Deposit Insurance Corporation: What's covered</a>, reviewed December 18, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-bonds-work-canada/">How a bond coupon differs from a dividend</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest is taxed, the other character</a></li>
        <li><a href="/blog/tax-efficient-investing/">Which account should hold this income</a></li>
        <li><a href="/blog/bond-ladder-canada/">A bond ladder, when you wanted a maturity instead</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The credit is federal arithmetic. The share terms are the prospectus.</strong></p>
        <p>The Canadian Investing Guide covers where dividend-paying holdings sit beside bonds and cash. $29 CAD.</p>
        <a href="/ebooks/investing-guide/" class="cta-button">See the Canadian Investing Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/how-bonds-work-canada/">How bonds work</a> &middot; <a href="/blog/bond-etfs-vs-individual-bonds-canada/">Bond ETFs versus individual bonds</a> &middot; <a href="/blog/gic-vs-bond-etf-canada/">GIC versus bond ETF</a> &middot; <a href="/blog/tax-efficient-investing/">Tax-efficient investing</a> &middot; <a href="/blog/interest-income-tax-canada/">Interest income tax</a></p>

    ${batchFooter(D, 'Investing', disclaimer)}

</div>`;

export const preferredSharesCanadaPost = batchPost({
  date: D,
  category: 'Investing',
  categorySlug: 'investing',
  subcategory: 'fixed-income-cash',
  slug: 'preferred-shares-canada',
  title: 'Preferred Shares in Canada: Rate-Reset, Perpetual, Dividend Credit',
  excerpt:
    'For 2025, an eligible dividend is grossed up by 38 percent and the federal credit is 15.0198 percent of the taxable amount. A preferred share is not a CDIC deposit, and the reset spread is in the prospectus.',
  content,
});
