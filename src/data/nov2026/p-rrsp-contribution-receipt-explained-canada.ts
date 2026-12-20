import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/taxes/forms-slips/';
const RCPT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/rrsp-contribution-receipt-slip-information-individuals.html';
const L208 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html';
const LIMIT = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html';

const disclaimer = `General education, not tax advice. Box meanings, return lines, thresholds and dates are from the CRA pages cited in Sources, read December 20, 2026. Labelled example amounts are illustrations, not a real slip or receipt. Quebec reporting can differ. Talk to a tax professional about your own slips and return.`;

const content = `<div class="container">

    <div class="hook">
        An RRSP contribution receipt is not a tax slip with boxes, but it decides two different lines on your return. <span class="highlight">Line 24500 reports the contributions you made, and line 20800 is the deduction you choose to claim.</span> The receipt sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>An RRSP contribution receipt shows the contributions made in two periods: the last 10 months of the tax year and the first 60 days of the following year. Unless Schedule 7 is required, line 24500 is the total contributions for both periods, and line 20800 is the deduction you want to claim. The contributor reports the contribution and deduction, not the annuitant, when they are different people.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>First contribution period: the last 10 months of the tax year, ordinarily March 2 to December 31.</li>
            <li>Second contribution period: the first 60 days of the following year, ordinarily January 1 to March 1.</li>
            <li>Line 24500 is the total contributions for both periods; line 20800 is the deduction claimed.</li>
            <li>For the 2026 return, the <a href="${L208}">line 20800 page</a> says March 1, 2027 is the deadline for contributions you want to deduct.</li>
            <li>Issuers have until May 1 to send receipts for the previous tax year, but you must still file on time.</li>
            <li>A paper return attaches receipts for contributions made from March 3, 2026 to March 1, 2027.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the receipt shows</a></li>
            <li><a href="#periods">The two contribution periods</a></li>
            <li><a href="#lines">Line 24500 and line 20800</a></li>
            <li><a href="#spousal">Contributor and annuitant</a></li>
            <li><a href="#timing">Deadlines and missing receipts</a></li>
            <li><a href="#limit">Deduction limit and unused contributions</a></li>
            <li><a href="#example">Labelled examples</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is an RRSP contribution receipt?</h2>
    <p>It is the document your RRSP issuer sends to confirm how much you contributed and for which contribution periods. The CRA page lists what the receipt indicates: the tax year for which it was issued, the contribution periods, the contribution amount in dollars and cents, and the contributor's first and last name and social insurance number. If the contributor is not also the annuitant, the receipt also shows the annuitant's name and SIN. That happens with a spousal or common-law partner RRSP, where one partner contributes to the other's plan.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 walkthrough that separates the two contribution periods, separates line 24500 from line 20800, explains who reports a spousal contribution, and uses labelled contribution amounts to show why a contribution reported on line 24500 does not have to be deducted on line 20800 in the same year.</div>

    <h2 id="periods">What are the two RRSP contribution periods?</h2>
    <p>There are two contribution periods for a tax year: the last 10 months of the tax year and the first 60 days of the following year.</p>
    <div class="table-wrapper">
        <table>
            <caption>RRSP contribution periods from the CRA RRSP contribution receipt page, read December 20, 2026.</caption>
            <thead>
                <tr><th>Period</th><th>Description</th><th>Usual dates</th></tr>
            </thead>
            <tbody>
                <tr><td>First period</td><td>Last 10 months (March to December) of the tax year</td><td>Ordinarily March 2 to December 31 of the tax year</td></tr>
                <tr><td>Second period</td><td>First 60 days of the following year</td><td>Ordinarily January 1 to March 1 of the year following the tax year</td></tr>
            </tbody>
        </table>
    </div>
    <p>The CRA uses "ordinarily" because the exact dates can shift, for example when the 60th day falls on a weekend. The first 60 days are what let a contribution made early in 2027 count toward the 2026 return. The deadline itself is covered in <a href="/blog/rrsp-deadline-first-60-days/">the RRSP first 60 days deadline</a>.</p>

    <h2 id="lines">What is the difference between line 24500 and line 20800?</h2>
    <p>Line 24500 records the contributions. Line 20800 records the deduction you claim. The receipt page says to enter on line 24500 the total RRSP contributions made for both contribution periods, and on line 20800 the RRSP deduction you want to claim. If Schedule 7 is required, follow its instructions; the line 20800 page says to attach Schedule 7 if you are required to fill it out. Schedule 7 covers unused contributions, transfers, and Home Buyers' Plan or Lifelong Learning Plan activities.</p>
    <p>The two lines can differ. A contribution can be reported and not deducted in the same year, which leaves an unused contribution. The line 20800 page also says a paper return attaches receipts for all contributions made from March 3, 2026 to March 1, 2027, including those you are not deducting on your 2026 return and those you are designating as Home Buyers' Plan or Lifelong Learning Plan repayments.</p>
    <p>The contributions page says amounts you transfer directly to an RRSP, repayments of funds withdrawn under the Home Buyers' Plan, and repayments under the Lifelong Learning Plan are not considered RRSP contributions for the purpose of claiming a deduction, and that special rules apply. A Lifelong Learning Plan withdrawal is covered in <a href="/blog/lifelong-learning-plan-llp-canada/">the Lifelong Learning Plan guide</a>.</p>

    <h2 id="spousal">Who reports a contribution to a spouse's RRSP?</h2>
    <p>The contributor. The receipt page says the contributor must report the RRSP contribution and deduction on their income tax and benefit return, and not the annuitant. If you contributed to your spouse's or common-law partner's RRSP, the receipt shows both names, and you are the one who reports it. The <a href="${LIMIT}">contributions page</a> confirms you can claim a deduction for contributions you made to your spouse's or common-law partner's RRSP or SPP, up to your own deduction limit.</p>

    <h2 id="timing">When do receipts arrive, and what if one is missing?</h2>
    <p>Issuers have until May 1 to send RRSP contribution receipts for the previous tax year. The receipt page says that even if you have not received all of your receipts, you must file your income tax and benefit return on time to avoid penalties or interest, and that your RRSP issuer can confirm your contribution amounts. For the 2026 return, the line 20800 page says March 1, 2027 is the deadline for contributing to your RRSP for amounts you want to deduct on your 2026 income tax and benefit return.</p>
    <p>That creates a practical order: contributions for the 2026 deduction can be made until March 1, 2027, and the receipt for the early-2027 part may arrive after that, with issuers given until May 1. Keep the issuer's confirmation if you file before the receipt arrives, and keep receipts in case the CRA asks for them.</p>

    <h2 id="limit">How does the receipt relate to your deduction limit?</h2>
    <p>The receipt shows what you contributed. Your deduction limit shows how much you can deduct. The contributions page says the deduction limit is the maximum you can deduct from contributions made to your RRSPs, PRPP, SPP and to your spouse's or common-law partner's RRSP or SPP for a year, and that the CRA generally calculates it from unused room at the end of the preceding year, plus the lesser of 18% of earned income in the previous year and the annual RRSP limit (for 2026, $33,810), adjusted for pension amounts. The limit is explained in <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit explained</a>.</p>
    <p>Generally, you have to pay a tax of 1 percent per month on contributions that exceed your RRSP deduction limit by more than $2,000. If you went over, see <a href="/blog/rrsp-overcontribution-penalty-canada/">the RRSP overcontribution penalty</a>. The contributions page also says you cannot claim a deduction for RRSP administration fees, brokerage fees charged to buy and sell within a trusteed RRSP, interest on money borrowed to contribute, or capital losses within the RRSP.</p>

    <h2 id="example">What do labelled RRSP receipt examples look like?</h2>
    <p>These are illustrations. The contribution amounts are not from a real receipt, and the arithmetic is this page's own.</p>
    <div class="example-box">
        <strong>Example:</strong> Labelled contributions for the 2026 tax year.
        <ul>
            <li>First period: $4,000 contributed in June 2026. Second period: $2,000 contributed in February 2027. Total contributions for both periods: $4,000 + $2,000 = $6,000, reported on line 24500.</li>
            <li>If the person claims the full $6,000 as a deduction, line 20800 is $6,000.</li>
            <li>If the person claims only $3,500 as a deduction this year, line 24500 still shows $6,000 and line 20800 shows $3,500. The $6,000 − $3,500 = $2,500 difference is an unused contribution, handled through Schedule 7.</li>
            <li>Spousal: one partner contributes $2,500 to the other partner's RRSP. The receipt names both. The contributor reports the $2,500, not the annuitant.</li>
            <li>Paper return: a contribution made on March 3, 2026 and a contribution made on March 1, 2027 are both in the range of receipts attached to a paper 2026 return, including amounts not deducted for 2026.</li>
        </ul>
    </div>
    <p>The examples do not calculate tax savings. The value of a deduction depends on income and rates, which this page does not estimate.</p>

    <h2 id="what-shows">What information is on the receipt?</h2>
<p>The CRA receipt page lists the information the receipt indicates:</p>
<div class="table-wrapper">
    <table>
        <caption>RRSP contribution receipt information from the CRA page read December 20, 2026.</caption>
        <thead>
            <tr><th>Item</th><th>What it indicates</th></tr>
        </thead>
        <tbody>
            <tr><td>Tax year</td><td>The tax year for which the contribution receipt was issued</td></tr>
            <tr><td>Contribution periods</td><td>The first period, the last 10 months of the tax year, and the second period, the first 60 days of the following year</td></tr>
            <tr><td>Contribution amount</td><td>The contributions made, in dollars and cents, for those periods</td></tr>
            <tr><td>Contributor</td><td>The contributor's first and last name and social insurance number</td></tr>
            <tr><td>Annuitant</td><td>If the contributor is not the annuitant, the annuitant's first and last name and SIN</td></tr>
        </tbody>
    </table>
</div>
<p>Check the tax year and the contribution periods before adding receipts together. A contribution made in the first 60 days of a year can belong to the previous tax year, so a receipt issued for that tax year can include contributions made in two calendar years. If you have receipts from more than one issuer, add the amounts for both periods before entering the total on line 24500, unless Schedule 7 is required.</p>

<h2 id="who-can">Who can contribute, and what can be deducted?</h2>
<p>The contributions page says that, generally, you can contribute to your RRSP, PRPP or SPP until December 31 of the year you turn 71, when you have an available RRSP deduction limit. You can contribute to your spouse's or common-law partner's RRSP or SPP until December 31 of the year that they turn 71. You can claim a deduction for contributions you made to your own plan, contributions you made to your spouse's or common-law partner's RRSP or SPP, and unused contributions from a previous year.</p>
<p>No one can contribute to a deceased individual's RRSP, PRPP or SPP after the date of death. The legal representative can make contributions to the surviving spouse's or common-law partner's RRSP and SPP within the year of death or during the first 60 days after the end of that year, and those contributions can be claimed on the deceased individual's tax return, up to that individual's RRSP deduction limit, for the year of death. RRSPs at death are covered in <a href="/blog/rrsp-at-death-canada/">RRSP at death</a>.</p>
<p>The contributions page says contributions made from February 3, 2025 to March 1, 2027 qualify for a deduction on the 2026 return. That range includes contributions made before the 2026 contribution periods that were not deducted earlier, which is why unused contributions from a previous year can be deducted. The receipt for the current periods is still the document that shows what was contributed in those periods.</p>

<p>If a receipt is wrong, contact the issuer before filing. The issuer can confirm contribution amounts, which the CRA page notes is useful when a receipt has not arrived. If you already filed and later receive a receipt for a contribution you left out, you can ask to change the return; see <a href="/blog/change-tax-return-refile-t1-adj/">changing your tax return</a>. Keep each receipt with your tax records, because a paper return attaches receipts for contributions made from March 3, 2026 to March 1, 2027, and the CRA can ask to see them.</p>

<h2 id="faq">Frequently asked questions</h2>
    <h3>Is an RRSP contribution receipt the same as a T4RSP slip?</h3>
    <p>No. The contribution receipt reports contributions. A T4RSP reports amounts paid out of an RRSP. Withdrawals are covered in <a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips explained</a>.</p>
    <h3>Which line reports RRSP contributions?</h3>
    <p>Line 24500, for the total contributions made in both contribution periods, unless Schedule 7 is required.</p>
    <h3>Which line is the RRSP deduction?</h3>
    <p>Line 20800, for the deduction you want to claim.</p>
    <h3>Who reports a spousal RRSP contribution?</h3>
    <p>The contributor, not the annuitant.</p>
    <h3>What is the contribution deadline for the 2026 return?</h3>
    <p>March 1, 2027, according to the CRA line 20800 page.</p>
    <h3>What if my receipt has not arrived?</h3>
    <p>File on time anyway. Issuers have until May 1 to send receipts for the previous tax year, and your issuer can confirm your contribution amounts.</p>
    <h3>Do I attach receipts if I file online?</h3>
    <p>The CRA instruction to attach receipts applies to a paper return. Keep the receipts in case the CRA asks to see them.</p>

    <p>Other slip and receipt guides in this batch: <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a> &middot; <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RCPT}">CRA: RRSP contribution receipt, slip information for individuals</a>, reviewed December 20, 2026</li>
        <li><a href="${L208}">CRA: Line 20800, RRSP deduction</a>, reviewed December 20, 2026</li>
        <li><a href="${LIMIT}">CRA: How contributions affect your RRSP deduction limit</a>, reviewed December 20, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrsp-deadline-first-60-days/">RRSP deadline and the first 60 days</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit explained</a></li>
        <li><a href="/blog/rrsp-overcontribution-penalty-canada/">RRSP overcontribution penalty</a></li>
        <li><a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips explained</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Contribution receipts are one piece of a complete return.</strong></p>
        <p>The 2026 Tax Guide walks through deductions, slips and lines Canadians often miss.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rrsp-deadline-first-60-days/">RRSP deadline</a> &middot; <a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a> &middot; <a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF</a> &middot; <a href="/blog/t5013-partnership-income-slip-canada/">T5013 Statement of Partnership Income: Boxes and Lines for Partners</a> &middot; <a href="/blog/t5018-contract-payments-slip-canada/">T5018 Statement of Contract Payments: Who Issues It and Box 22</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const rrspContributionReceiptExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 'rrsp-contribution-receipt-explained-canada',
  title: 'RRSP Contribution Receipt Explained: Periods, Line 24500 and Line 20800',
  excerpt:
    'An RRSP contribution receipt shows contributions in two periods. What it lists, who reports a spousal contribution, the March 1, 2027 deadline for 2026, and the difference between line 24500 and line 20800.',
  content,
});
