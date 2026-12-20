import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/taxes/forms-slips/';
const T3 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t3-statement-trust-income-allocations-designations-slip-information-individuals.html';
const SLIP = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t3/t3-26e.pdf';
const GUIDE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4013/t3-trust-guide.html';
const WHEN = 'https://www.canada.ca/en/revenue-agency/services/tax/trust-administrators/t3-return/filing-trust-return/when-file.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';
const TIP = 'https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2026/tax-slips-what-they-are-where-find-why-waiting-can-help-avoid-mistakes.html';

const disclaimer = `General education, not tax or investment advice. Box meanings and return lines are from the CRA T3 slip page for individuals and the 2026 T3 slip PDF, read December 19, 2026. The 90-day filing and distribution rule is from Guide T4013 and the CRA page on when to file a trust return, read the same day. The note that T3 slips are usually sent by the end of March is the CRA tax-slips page and the February 3, 2026 tax tip. The illustration amounts are not a real slip and not a fund distribution. Quebec reporting can differ and is not stated. Talk to a tax professional about your own slips and adjusted cost base.`;

const content = `<div class="container">

    <div class="hook">
        A T3 is easy to file twice or to ignore. <span class="highlight">Box 21 is a capital gain, box 42 changes cost base, and the cash in the account is not the taxable total.</span> The slip sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T3 Statement of Trust Income Allocations and Designations reports income a trust, including many mutual fund trusts and ETF trusts, allocated to you. For a 2025 slip, the <a href="${T3}">CRA T3 page</a> sends box 21, after subtracting box 30, to line 17600 of Schedule 3, and sends the taxable dividend amounts in boxes 32 and 50 to line 12000. Box 42 is not income. It adjusts cost base.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>ETFs, mutual fund trusts and many REITs issue a T3. A T5 is a different slip, used for interest and dividends from corporations. Do not move a T3 amount onto a T5 line because both arrived from a brokerage.</li>
            <li>Trustees file the T3 return and send slips no later than 90 days after the trust year-end. For a December 31 year-end, that is the end of March. The CRA says T3 slips are usually sent by the end of March.</li>
            <li>Boxes 32 and 50 are the taxable dividend amounts. Boxes 39 and 51 are the federal dividend tax credit, claimed on line 40425. Boxes 23 and 49 are the actual dividends.</li>
            <li>Box 42 is a distribution or return of capital. Follow the footnote and adjust the cost base at the end of the tax year. It is not reported as income merely because cash arrived.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a T3 is</a></li>
            <li><a href="#when">When the slip arrives</a></li>
            <li><a href="#table">Boxes and lines</a></li>
            <li><a href="#gains">Capital gains</a></li>
            <li><a href="#roc">Return of capital</a></li>
            <li><a href="#div">Dividends</a></li>
            <li><a href="#foreign">Foreign income</a></li>
            <li><a href="#example">A labelled slip</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T3 slip?</h2>
    <p>It is the slip a trustee issues when a trust allocates income, or distributes capital that changes cost base, to a beneficiary. Mutual fund trusts and many exchange-traded funds are trusts for this purpose, so the year-end tax slip is often a T3 rather than a T5. A REIT that is a trust also commonly reports on a T3. The <a href="${GUIDE}">T3 Trust Guide</a> says a trustee fills out a T3 for each resident beneficiary to whom income was allocated, and also when a capital distribution would adjust the cost base of the beneficiary's interest.</p>
    <p>A T3 is not a T5. Corporate dividends and interest usually arrive on a <a href="/blog/t5-slip-explained-canada/">T5</a>. A sale of units is a <a href="/blog/t5008-slip-cost-base-canada/">T5008</a>, which is about proceeds, not about the trust allocation. Return of capital is covered in more depth on <a href="/blog/return-of-capital-t3-t5-slips-canada/">return of capital on T3 and T5 slips</a>. This page follows the T3 boxes to the return.</p>

    <h2 id="when">When is a T3 due?</h2>
    <p>The <a href="${WHEN}">CRA filing page</a> says the trust return, T3 slips, and summaries are due no later than 90 days after the trust's tax year-end. Slips must be sent to the beneficiary's last known address no later than 90 days after that year-end. Guide T4013 says the same. Most trusts use a December 31 year-end, so 90 days later is the end of March. A mutual fund trust that elected a December 15 year-end has a different 90-day count. The employee's memory of "March 31" is the usual case, not every trust.</p>
    <p>The <a href="${SLIPS}">tax-slips page</a> says T3, T5013 and NR4 slips may not be issued until the end of March, while most other slips arrive by the end of February. The CRA's <a href="${TIP}">February 3, 2026 tax tip</a> says T3 slips are usually sent by the end of March. Filing a personal return before the T3 arrives is how box 42 gets missed. If the slip is late, the tax-slips page allows an estimate from statements, with a note, and a later correction.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 box-to-line table from the CRA T3 page, including box 42 as a cost-base adjustment rather than income, plus a labelled slip whose box 21 of $800 and box 30 of $0 produce $800 on Schedule 3.</div>

    <h2 id="table">Which T3 box goes on which line?</h2>
    <p>Match each box to the return line in the table. Box 21, after box 30, goes to Schedule 3. Boxes 32 and 50 go to line 12000. Box 42 adjusts cost base and is not an income line.</p>
    <div class="table-wrapper">
        <table>
            <caption>T3 boxes and return lines from the CRA individuals' page and the T3 slip instructions, read December 19, 2026.</caption>
            <thead>
                <tr><th>Box</th><th>What it is</th><th>Where it goes</th></tr>
            </thead>
            <tbody>
                <tr><td>21</td><td>Capital gains</td><td>Subtract box 30. Enter the difference on line 17600 of Schedule 3</td></tr>
                <tr><td>30</td><td>Capital gains eligible for deduction</td><td>Schedule 3 and, where relevant, Form T657</td></tr>
                <tr><td>23 and 49</td><td>Actual dividends, other than eligible and eligible</td><td>Information. The taxable amounts are boxes 32 and 50</td></tr>
                <tr><td>32 and 50</td><td>Taxable dividends</td><td>Line 12000. Box 32 also goes on line 12010</td></tr>
                <tr><td>39 and 51</td><td>Federal dividend tax credit</td><td>Line 40425</td></tr>
                <tr><td>25</td><td>Foreign non-business income</td><td>Line 12100, and line 43300 of Form T2209</td></tr>
                <tr><td>34</td><td>Foreign non-business income tax paid</td><td>Line 1 of Form T2209</td></tr>
                <tr><td>26</td><td>Other income</td><td>Subtract box 31. Enter the difference on line 13000</td></tr>
                <tr class="highlight-row"><td>42</td><td>Amount resulting in cost base adjustment</td><td>Not an income line. Adjust cost base using the footnote</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="gains">How do you report box 21 capital gains?</h2>
    <p>Subtract any amount in box 30 from box 21, and include the difference on line 17600 of Schedule 3. Box 30 is capital gains eligible for the deduction, such as qualified small business corporation shares or qualified farm or fishing property, and it is reported on the relevant Schedule 3 lines. If box 21 includes foreign non-business income, the slip footnotes that amount, and the footnote goes on line 43300 of Form T2209. Do not also enter the cash distribution as a capital gain. The slip, not the brokerage cash total, is the starting point. A later sale of the units is a separate capital-gain calculation from the T3 allocation.</p>
    <p>Box 21 is already the capital gain allocated to you. It is not the taxable half. Schedule 3 applies the inclusion rate. Entering half of box 21 on line 17600 understates the gain. Entering the cash distribution and box 21 can double-count if the cash was the distribution of that gain.</p>

    <h2 id="roc">What does box 42 do to adjusted cost base?</h2>
    <p>The slip instructions say box 42 is a distribution or return of capital from the trust. Follow the footnote and adjust the cost base of the property at the end of the tax year. The individuals' page points to the CRA material on the tax treatment of mutual funds. A return of capital is generally not taxed when received. It reduces adjusted cost base. If cost base falls below zero, the negative amount can become a capital gain. That later gain is why ignoring box 42 is not conservative. It postpones the tax and makes the eventual sale harder to calculate.</p>
    <p>Reinvested distributions can increase cost base. A T3 that shows both income boxes and box 42 needs both adjustments: income is reported, and cost base is changed for the capital portion and for any reinvestment. Keep the slip with the purchase records. The sale years later will need the adjusted figure, not the original purchase price.</p>

    <h2 id="div">How do the dividend boxes work?</h2>
    <p>The amounts reported as income are boxes 32 and 50, not boxes 23 and 49. The CRA page says to include the total of boxes 32 and 50 on line 12000, and to include box 32 on line 12010. The federal dividend tax credit is the total of boxes 39 and 51, claimed on line 40425. Box 32 is the taxable amount of dividends other than eligible dividends. Box 50 is the taxable amount of eligible dividends. The gross-up is already in those taxable boxes. Do not gross up box 23 or box 49 a second time.</p>

    <h2 id="foreign">Where do foreign income and foreign tax go?</h2>
    <p>Box 25, foreign non-business income, goes on line 12100 and on line 43300 of Form T2209. Box 34, foreign non-business income tax paid, goes on line 1 of Form T2209. Box 24, foreign business income, goes on line 13500 and on Form T2209. Box 33, foreign business income tax paid, goes on line 4 of Form T2209. The foreign tax credit is not automatic. The slip supplies the amounts. Form T2209 and the provincial foreign tax credit calculate the credit. The foreign tax credit guide is <a href="/blog/foreign-tax-credit-canada/">foreign tax credit</a>.</p>

    <h2 id="example">What does a labelled T3 look like on the return?</h2>
    <p>The amounts are an illustration, not a fund's distribution.</p>
    <div class="example-box">
        <strong>Example: illustration T3 for the 2025 tax year</strong>
        <div class="example-calculation">
            <div class="line"><span>Box 21 capital gains</span><span>$800</span></div>
            <div class="line"><span>Box 30</span><span>$0</span></div>
            <div class="line"><span>Amount for line 17600</span><span>$800</span></div>
            <div class="line"><span>Box 50 taxable eligible dividends</span><span>$230</span></div>
            <div class="line"><span>Box 51 dividend tax credit</span><span>$34.50</span></div>
            <div class="line total"><span>Box 42 return of capital, cost base reduction</span><span>$150</span></div>
        </div>
        <p>The $800 is box 21 minus box 30. The $150 is not added to income. If the illustration units had an adjusted cost base of $2,000 before the distribution, the illustration cost base after box 42 is $1,850, which is $2,000 minus $150. That subtraction is this page's arithmetic. A real footnote can say the adjustment differently, including a negative cost base.</p>
    </div>

    <h2>What are the common filing errors?</h2>
    <p>The usual errors are leaving the T3 out, using the actual dividend boxes instead of the taxable boxes, entering half of box 21, and treating box 42 as income. The list below is the check before filing.</p>
    <ul>
        <li>Leaving the T3 out because the brokerage summary already showed cash distributions.</li>
        <li>Reporting box 23 instead of box 32, or grossing up a taxable box again.</li>
        <li>Entering half of box 21 on Schedule 3.</li>
        <li>Treating box 42 as other income, or ignoring it and using the original purchase price at sale.</li>
        <li>Claiming boxes 39 and 51 and also claiming a credit on the actual dividend.</li>
        <li>Filing in February and forgetting that the T3 may still be coming.</li>
    </ul>
    <ol>
        <li>Wait for the T3, or estimate from the issuer's statement and correct later.</li>
        <li>Match each box to the line in the table.</li>
        <li>Update the adjusted cost base for box 42 and for reinvested amounts.</li>
        <li>Keep the slip with the investment records.</li>
        <li>If a slip is wrong, ask the issuer for an amended T3. Do not invent a replacement box.</li>
    </ol>
    <ul class="checklist">
        <li>Every T3 for the year is in the return, including accounts closed during the year.</li>
        <li>Schedule 3 includes the box 21 amount after box 30.</li>
        <li>Cost base worksheet updated for box 42.</li>
        <li>Foreign boxes carried to Form T2209 if a credit is claimed.</li>
    </ul>

    <h2>How should a brokerage tax package be read?</h2>
    <p>A brokerage package can include a T3, a T5, a T5008 and a trading summary. Read the slip name before the dollar total. The trading summary is a convenience. The slips are what the CRA matching program uses. If the summary and the T3 disagree, ask the issuer which figure was filed. Do not average them.</p>
    <p>Several accounts can produce several T3 slips for the same fund if units were held in more than one account. Add the same box across slips before entering the return line. A joint account slip may show one recipient name. The allocation between joint holders is a tax question about beneficial ownership, not a reason to ignore the slip. Keep each slip with the account statement for that year.</p>
    <p>Reinvested distributions deserve a separate line in the cost-base worksheet. The T3 reports the income that was allocated, even when no cash was paid out. Box 42 then adjusts cost base for the capital portion. Recording only the cash that hit the bank misses both the income and the cost-base change. The next sale uses the adjusted cost base, so the worksheet is part of filing, not an optional note.</p>

    <h2>Frequently asked questions</h2>
    <h3>Who issues a T3 slip?</h3>
    <p>The trustee. For many investors that is the mutual fund trust or ETF trust, delivered through the brokerage. The CRA does not issue the slip. If it is missing after the usual March timing, ask the issuer.</p>
    <h3>When are T3 slips due?</h3>
    <p>The trustee must send them no later than 90 days after the trust year-end. The CRA says T3 slips are usually sent by the end of March. That is later than the usual end-of-February timing for T4 and T5 slips.</p>
    <h3>Where does box 21 go?</h3>
    <p>Subtract box 30 from box 21 and enter the difference on line 17600 of Schedule 3. A footnoted foreign portion also goes on Form T2209.</p>
    <h3>Is box 42 taxable income?</h3>
    <p>The slip instructions describe box 42 as a distribution or return of capital that adjusts cost base. It is not entered as income merely because it appears on the slip. A negative cost base can create a capital gain.</p>
    <h3>Which dividend box is the taxable amount?</h3>
    <p>Boxes 32 and 50. Boxes 23 and 49 are the actual dividends. The federal dividend tax credit is boxes 39 and 51, on line 40425.</p>
    <h3>Do I report a T3 if the income is under $100?</h3>
    <p>The CRA page on when to prepare a T3 slip says a trustee does not have to fill out a slip if the income allocated is less than $100, but must still notify the beneficiary because the income still has to be reported. Ask the issuer if a small allocation arrived with no slip.</p>
    <h3>What if the T3 arrives after I filed?</h3>
    <p>Correct the assessed return. That is a change request, not a second original return. Update cost base at the same time so the next sale uses the right figure.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T3}">CRA: T3 slip information for individuals</a>, reviewed December 19, 2026</li>
        <li><a href="${SLIP}">CRA: T3 slip, 2026 form</a>, reviewed December 19, 2026</li>
        <li><a href="${GUIDE}">CRA: T3 Trust Guide</a>, reviewed December 19, 2026</li>
        <li><a href="${WHEN}">CRA: when to file a trust return</a>, reviewed December 19, 2026</li>
        <li><a href="${SLIPS}">CRA: tax slips</a>, reviewed December 19, 2026</li>
        <li><a href="${TIP}">CRA: tax slips at tax time, February 3, 2026</a>, reviewed December 19, 2026</li>
        <li><a href="https://www.canada.ca/en/revenue-agency/services/tax/trust-administrators/t3-slip/when-you-have-prepare-a-t3-slip.html">CRA: when to prepare a T3 slip</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/t5-slip-explained-canada/">T5 slip: every box and where it goes</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital and adjusted cost base</a></li>
        <li><a href="/blog/t5008-slip-cost-base-canada/">T5008 and cost base</a></li>
        <li><a href="/blog/lifetime-capital-gains-exemption-canada/">Lifetime capital gains exemption, which a T3 gain does not automatically use</a></li>
        <li><a href="/blog/foreign-tax-credit-canada/">Foreign tax credit</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip is one page of a return that also has employment income and credits.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 lines investors actually use, including capital gains and slips that arrive in March. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t5-slip-explained-canada/">T5 slip explained</a> &middot; <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a> &middot; <a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital</a> &middot; <a href="/blog/t4fhsa-slip-explained-canada/">T4FHSA slip explained</a> &middot; <a href="/blog/t5013-partnership-income-slip-canada/">T5013 partnership income slip</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t3SlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't3-slip-explained-canada',
  title: 'T3 Slip Explained: Trust Income, Capital Gains and Box 42',
  excerpt:
    'A T3 reports trust income from ETFs, mutual funds and REITs. Box 21 goes to Schedule 3, boxes 32 and 50 are taxable dividends, and box 42 adjusts cost base. Slips are usually sent by the end of March.',
  content,
});
