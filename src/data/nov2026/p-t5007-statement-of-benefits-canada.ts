import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/taxes/forms-slips/';
const T5007 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/statement-benefits-t5007.html';
const L144 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-144-workers-compensation-benefits.html';
const L145 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-145-social-assistance-payments.html';

const disclaimer = `General education, not tax advice. Box meanings, return lines, thresholds and dates are from the CRA pages cited in Sources, read December 20, 2026. Labelled example amounts are illustrations, not a real slip or receipt. Quebec reporting can differ. Talk to a tax professional about your own slips and return.`;

const content = `<div class="container">

<div class="hook">
    A T5007 reports money that is generally not taxable, which makes it tempting to leave it off the return. <span class="highlight">Box 10 goes on line 14400 and box 11 goes on line 14500, and the same amounts are deducted on line 25000 so they raise net income without being taxed.</span> This page is in the <a href="${HUB}">CRA forms, lines and slips hub</a>.
</div>

<p>The T5007 is the Statement of Benefits. Box 10 shows workers' compensation benefits and box 11 shows social assistance payments or provincial or territorial supplements, and each goes to its own line and to line 25000. For the 2026 tax year, workers' compensation benefits are generally not taxable, but they still have to be reported so that certain credits and benefits are calculated correctly.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Box 10, workers' compensation benefits: enter on line 14400 and claim the same amount on line 25000.</li>
        <li>Box 11, social assistance payments or provincial or territorial supplements: enter on line 14500 and claim the same amount on line 25000.</li>
        <li>If spouses or common-law partners lived together, the one with the higher net income reports the social assistance payments.</li>
        <li>Workers' compensation benefits are reported in the year received, even if they relate to a previous year.</li>
        <li>Box 13 is the report code: O original, A amended, C cancelled.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#what">What the T5007 reports</a></li>
        <li><a href="#boxes">Box by box</a></li>
        <li><a href="#wcb">Workers' compensation benefits</a></li>
        <li><a href="#social">Social assistance payments</a></li>
        <li><a href="#netincome">Why report income that is not taxed</a></li>
        <li><a href="#example">Labelled examples</a></li>
        <li><a href="#faq">FAQ</a></li>
    </ul>
</nav>

<h2 id="what">What is a T5007 Statement of Benefits?</h2>
<p>A T5007 reports workers' compensation benefits and social assistance payments. The line 14400 page says workers' compensation benefits are compensation paid because of an injury, disability, or the death of a worker under the law of Canada or a province or territory, and that if you received these amounts they will be shown on Form T5007. The <a href="${L145}">line 14500 page</a> says social assistance payments are amounts paid to help with basic needs, such as food, clothing and shelter, can be paid to you or to third parties such as a landlord or mortgage lender, and are based on a means, needs or income test.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 box-by-box map of the T5007 that separates box 10 and box 11, shows who in a couple reports social assistance, and walks through the CRA's own examples of basic reporting, repayment to an employer and retroactive payments, with a labelled couple example showing how net income changes.</div>

<h2 id="boxes">What does each box on the T5007 mean?</h2>
    <p>Box 10 is workers' compensation benefits, box 11 is social assistance payments or provincial or territorial supplements, and box 13 is the report code.</p>
<div class="table-wrapper">
    <table>
        <caption>T5007 boxes and lines from the CRA's T5007, line 14400 and line 14500 pages, read December 20, 2026.</caption>
        <thead>
            <tr><th>Box</th><th>What it shows</th><th>Where it goes</th></tr>
        </thead>
        <tbody>
            <tr class="highlight-row"><td>Box 10</td><td>Workers' compensation benefits</td><td>Line 14400 and line 25000</td></tr>
            <tr class="highlight-row"><td>Box 11</td><td>Social assistance payments or provincial or territorial supplements</td><td>Line 14500 and line 25000</td></tr>
            <tr><td>Box 13</td><td>Report code: O original, A amended, C cancelled</td><td>Identifies the slip</td></tr>
        </tbody>
    </table>
</div>
<p>The T5007 page says the spouse or common-law partner who reports the box 11 amount as income can claim an equivalent deduction on line 25000. For box 10, the line 14400 page says to report the total amount shown in box 10.</p>

<h2 id="wcb">How do you report workers' compensation benefits from box 10?</h2>
<p>You must report workers' compensation benefits if you received a T5007 with an amount in box 10 for the tax year. The line 14400 page lists benefits the slip is issued for, including wage-loss replacement for time lost from employment due to a compensable injury, wage-loss replacement income for a partial, total, temporary or permanent disability from a work-related accident, compensation for future loss of earnings, survivor benefits that are periodic payments to a dependent spouse or common-law partner, dependent children or orphans, and wage-loss replacement income paid to a surviving spouse or common-law partner.</p>
<p>In general, the slip is issued to the injured worker or the beneficiary, even if payments were made to another party on their behalf. Report the benefits in the year you receive them, even if they relate to a previous year, such as retroactive payments. Enter box 10 on line 14400 and claim a deduction for the same amount on line 25000. This ensures the amount is included in net income but is not taxable, and that benefits and credits are calculated correctly.</p>
<p>If your employer kept paying your salary while you were off and you repaid the employer for the workers' compensation benefits, the CRA's example reports the T4 employment income on line 10100 and claims the repaid amount on line 22900. Employment income slips are covered in <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a>.</p>

<h2 id="social">Who reports social assistance payments from box 11?</h2>
<p>The line 14500 page sets out who reports based on the situation:</p>
<div class="table-wrapper">
    <table>
        <caption>Who reports social assistance payments, from the CRA line 14500 page read December 20, 2026.</caption>
        <thead>
            <tr><th>Situation</th><th>What to do</th></tr>
        </thead>
        <tbody>
            <tr><td>You are single</td><td>Report the amount shown on your T5007 slip</td></tr>
            <tr><td>You have a spouse or common-law partner and lived apart</td><td>Each person reports the amount shown on their own T5007 slip</td></tr>
            <tr class="highlight-row"><td>You have a spouse or common-law partner and lived together</td><td>The person with the higher net income reports all payments; if both amounts are the same, the person named on the T5007 reports them</td></tr>
        </tbody>
    </table>
</div>
<p>To determine who has the higher net income, each person calculates net income on line 23600 without including social assistance payments on line 14500, childcare expenses on line 21400, or social benefits repayment on line 23500. If marital status changed during the year, payments received before marriage or common-law partnership are included in the recipient's income, and payments received after are reported under the rules above.</p>
<p>Certain social assistance payments received for being a foster parent, or for caring for a disabled adult who lived with you, do not have to be included. If the payments are for caring for your spouse or common-law partner or an individual related to either of you, whoever has the higher net income includes them. Enter the amount from box 11, or the federal part of the Quebec RL-5 slip, on line 14500, and claim the same amount on line 25000.</p>

<h2 id="netincome">Why report income that is not taxed?</h2>
<p>Both line pages say the amounts are included in net income but are not taxable, because the deduction on line 25000 offsets them. Net income is used to calculate certain credits and benefits, so leaving the slip off can change those calculations. The deduction keeps the amount from being taxed. Keep supporting documents in case the CRA asks to see them later; do not send them with the return.</p>
<p>Income-tested benefits such as the <a href="/blog/canada-workers-benefit-guide/">Canada Workers Benefit</a> and family benefits use income figures from the return, which is one reason the reporting matters even when no tax is due on the slip itself.</p>

<h2 id="example">What do labelled T5007 examples look like?</h2>
<p>The first three examples are the CRA's own, from the line 14400 page read December 20, 2026. The couple example is an illustration, and its arithmetic is this page's own.</p>
<div class="example-box">
    <strong>Example:</strong> CRA examples and one labelled couple.
    <ul>
        <li>Basic reporting: Nadia receives $6,500 in workers' compensation benefits, shown in box 10. She enters $6,500 on line 14400 and claims $6,500 on line 25000. The amount is included in net income but is not taxable.</li>
        <li>Repayment: Sophie received a T5007 showing $8,000 in box 10 and repaid her employer, who had continued her salary. She enters $8,000 on line 14400, claims $8,000 on line 25000, reports her T4 income on line 10100, and claims the amount repaid on line 22900.</li>
        <li>Retroactive: David received workers' compensation benefits in 2026, including a lump sum of $12,000 relating to 2024 and 2025. He reports the full $12,000 on line 14400 of his 2026 return and claims $12,000 on line 25000.</li>
        <li>Couple, labelled illustration: two spouses lived together. One has net income of $30,000 and the other $22,000 before social assistance, and box 11 shows $7,000. The spouse with $30,000 reports the $7,000 on line 14500 and deducts $7,000 on line 25000. Net income for that spouse becomes $30,000 + $7,000 = $37,000 before the deduction, and taxable income is not increased by the $7,000 because of the line 25000 deduction.</li>
    </ul>
</div>
<p>The couple example shows the reporting rule, not a benefit calculation. Which credits change depends on the household, so check the benefit pages for your situation.</p>

<h2 id="cases">Which situations change how a T5007 is reported?</h2>
<p>Several situations change who reports or which other lines are involved. Each is taken from the CRA line pages read December 20, 2026.</p>
<ul>
    <li><strong>Lived apart:</strong> if spouses or common-law partners lived apart during the year, each person reports the amount shown on their own T5007 slip.</li>
    <li><strong>Marital status changed:</strong> social assistance payments received before marriage or common-law partnership are included in the recipient's income. Payments received after are reported under the couple rules.</li>
    <li><strong>Care payments:</strong> certain social assistance payments received for being a foster parent, or for caring for a disabled adult who lived with you, do not have to be included. If the payments are for caring for your spouse or common-law partner, or an individual related to either of you, the person with the higher net income includes them.</li>
    <li><strong>Quebec:</strong> line 14500 can also take the federal part of the Quebec RL-5 slip instead of box 11 of the T5007.</li>
    <li><strong>Employer continued salary:</strong> if you repaid your employer for workers' compensation benefits, the repayment is claimed on line 22900, as in the CRA's second example.</li>
    <li><strong>Retroactive payment:</strong> a lump sum received in 2026 for earlier years is reported in 2026, the year received.</li>
</ul>
<p>The deduction on line 25000 is generally the amount from line 14700, which is the total of line 14400 workers' compensation benefits, line 14500 social assistance payments and line 14600 net federal supplements. If net federal supplements are reported on line 14600, a special calculation can apply, and the deduction may not be the whole amount from line 14700. If your slip shows only box 10 or box 11, the simpler instruction on the line 14400 and line 14500 pages is to claim the same amount on line 25000.</p>
<p>Because the amounts are included in net income, they can affect income-tested amounts even though they are not taxed. Keep the slip with your records. If you later find that a T5007 was left off a filed return, the process for changing a return is covered in <a href="/blog/change-tax-return-refile-t1-adj/">changing your tax return</a>. Benefits paid for a disability through a private plan are different from workers' compensation; see <a href="/blog/long-term-disability-benefits-taxable-canada/">whether long-term disability benefits are taxable</a>.</p>

<h2 id="which-benefits">Which workers' compensation benefits appear on a T5007?</h2>
<p>The line 14400 page lists benefits the T5007 is issued for:</p>
<ul>
    <li>benefits that are a wage-loss replacement for time lost from employment due to a compensable injury or condition;</li>
    <li>wage-loss replacement income paid to an injured worker who suffered a partial, total, temporary or permanent disability as a result of a work-related accident;</li>
    <li>compensation for future loss of earnings made to an injured worker whose injury resulted in permanent impairment or temporary disability;</li>
    <li>survivor benefits that are periodic payments to a dependent spouse or common-law partner, dependent children or orphans;</li>
    <li>wage-loss replacement income periodically paid to a surviving spouse or common-law partner to replace the income a worker who died in a work-related or industrial accident would have earned.</li>
</ul>
<p>Report the total amount shown in box 10. If you also received Employment Insurance benefits, those are reported on a T4E, not a T5007; see <a href="/blog/t4e-slip-explained-canada/">T4E slip explained</a>. A CPP disability benefit is also separate from workers' compensation; see <a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Are workers' compensation benefits taxable?</h3>
<p>They are generally not taxable, but they must be reported on line 14400, with the same amount deducted on line 25000.</p>
<h3>Which T5007 box is social assistance?</h3>
<p>Box 11, which goes on line 14500 and is deducted on line 25000.</p>
<h3>Which spouse reports social assistance?</h3>
<p>If the spouses or common-law partners lived together, the one with the higher net income, calculated without social assistance, childcare expenses and social benefits repayment. If the amounts are the same, the person named on the slip.</p>
<h3>Do I report retroactive workers' compensation in the year it relates to?</h3>
<p>No. Report it in the year you receive it, even if it relates to a previous year.</p>
<h3>What does box 13 mean?</h3>
<p>It is the report code: O original, A amended, C cancelled.</p>
<h3>Are foster parent payments included?</h3>
<p>Certain social assistance payments received for being a foster parent or for caring for a disabled adult who lived with you do not have to be included.</p>

    <p>Other slip and receipt guides in this batch: <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a> &middot; <a href="/blog/rrsp-contribution-receipt-explained-canada/">RRSP Contribution Receipt Explained: Periods, Line 24500 and Line 20800</a>.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${T5007}">CRA: Statement of Benefits T5007</a>, reviewed December 20, 2026</li>
    <li><a href="${L144}">CRA: Line 14400, workers' compensation benefits</a>, reviewed December 20, 2026</li>
    <li><a href="${L145}">CRA: Line 14500, social assistance payments</a>, reviewed December 20, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
    <li><a href="/blog/t4e-slip-explained-canada/">T4E slip explained</a></li>
    <li><a href="/blog/canada-workers-benefit-guide/">Canada Workers Benefit</a></li>
    <li><a href="/blog/long-term-disability-benefits-taxable-canada/">Are long-term disability benefits taxable?</a></li>
</ul>

<div class="cta-section">
    <p><strong>Slips that affect net income can change your benefits.</strong></p>
    <p>The 2026 Tax Guide walks through reporting income, deductions and credits.</p>
    <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
</div>

<p><strong>Related:</strong> <a href="/blog/t4-slip-explained-canada/">T4 slip explained</a> &middot; <a href="/blog/cpp-disability-benefit-canada/">CPP disability benefit</a> &middot; <a href="/blog/change-tax-return-refile-t1-adj/">Changing your tax return</a> &middot; <a href="/blog/rrsp-contribution-receipt-explained-canada/">RRSP Contribution Receipt Explained: Periods, Line 24500 and Line 20800</a> &middot; <a href="/blog/t5013-partnership-income-slip-canada/">T5013 Statement of Partnership Income: Boxes and Lines for Partners</a></p>

${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t5007StatementOfBenefitsCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't5007-statement-of-benefits-canada',
  title: 'T5007 Statement of Benefits: Box 10, Box 11 and Line 25000',
  excerpt:
    'A T5007 reports workers\' compensation benefits in box 10 and social assistance in box 11. Where each goes, which spouse reports, and why the amounts are reported but deducted on line 25000.',
  content,
});
