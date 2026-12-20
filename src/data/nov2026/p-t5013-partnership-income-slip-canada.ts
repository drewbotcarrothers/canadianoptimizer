import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/taxes/forms-slips/';
const T5013 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t5013-statement-partnership-income.html';
const INST = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t5013-inst/statement-partnership-income-instructions-recipient.html';
const L122 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12200-net-partnership-income-limited-non-active-partners-only.html';

const disclaimer = `General education, not tax advice. Box meanings, return lines, thresholds and dates are from the CRA pages cited in Sources, read December 20, 2026. Labelled example amounts are illustrations, not a real slip or receipt. Quebec reporting can differ. Talk to a tax professional about your own slips and return.`;

const content = `<div class="container">

    <div class="hook">
        A T5013 does not have one home on your return. <span class="highlight">Where your share of partnership income goes depends on whether you are a limited or non-active partner, or a partner actively involved in the business.</span> The slip sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T5013 is the Statement of Partnership Income, and an individual partner reports the amounts on it on an income tax and benefit return, following the T5013-INST instructions. A limited partner, or a partner not actively involved in the partnership and not otherwise in a similar business, reports the share on line 12200. Otherwise, the share goes on the applicable self-employment income line.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Limited or non-active partners: box 104 business income goes on line 12200.</li>
            <li>Box 107 limited partner's rental income goes on line 12600; box 101 farming income goes on line 14100; box 103 fishing income goes on line 14300.</li>
            <li>Active partners: box 116 business income goes on line 13500, box 120 professional income on line 13700, and box 122 commission income on line 13900.</li>
            <li>If you did not receive a T5013, the line 12200 page says to attach a copy of the partnership's financial statement to a paper return.</li>
            <li>The T5013-INST (Rev. 25) says an individual keeps one copy of the slip and attaches the other copy to the return.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the T5013 is</a></li>
            <li><a href="#who">Limited, non-active and active partners</a></li>
            <li><a href="#boxes">Common boxes and lines</a></li>
            <li><a href="#losses">Losses and special cases</a></li>
            <li><a href="#noslip">If no slip arrives</a></li>
            <li><a href="#example">Labelled examples</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T5013 Statement of Partnership Income?</h2>
    <p>It is the slip a partnership issues to show a partner's share of partnership income, losses and other amounts. For the 2026 tax year, the slip is reported on the income tax and benefit return. The <a href="${INST}">T5013-INST instructions for recipients</a>, Rev. 25, say partners that are individuals report the information on the T1 return, partners that are corporations or trusts report it on the T2 or T3 return, and a partnership that receives a T5013 reports the slip information on its financial statements unless otherwise indicated. This page is about individuals.</p>
    <p>The slip has many boxes, grouped into identification, limited partner's net income, Canadian and foreign net business income, investments and carrying charges, and other amounts such as tax credits and tax shelter information. Most individuals need only a few of them. The instructions say boxes 001 to 006 and 010 to 040 are used by the CRA to reconcile reported amounts.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 map that sorts the common T5013 boxes by partner type, shows the limited-partner boxes beside the active-partner boxes, and uses labelled share amounts to show the same business income landing on line 12200 or line 13500 depending on involvement.</div>

    <h2 id="who">Are you a limited, non-active or active partner?</h2>
    <p>The line 12200 page says to report your share of the net income or loss from a partnership, other than rental or farming operations, on line 12200 if you were a limited partner, or a partner who was not actively involved in the partnership and not otherwise involved in a business or profession similar to that carried on by the partnership. If neither applies, report your share on the applicable self-employment income line: lines 13500, 13700, 13900, 14100 and 14300.</p>
    <div class="table-wrapper">
        <table>
            <caption>Where partnership income goes, from the CRA line 12200 page read December 20, 2026.</caption>
            <thead>
                <tr><th>Partner</th><th>Business income other than rental or farming</th></tr>
            </thead>
            <tbody>
                <tr><td>Limited partner</td><td>Line 12200</td></tr>
                <tr><td>Not actively involved, and not otherwise in a similar business</td><td>Line 12200</td></tr>
                <tr><td>Actively involved partner</td><td>Applicable self-employment line (13500, 13700, 13900, 14100, 14300)</td></tr>
            </tbody>
        </table>
    </div>
    <p>The instructions add a nuance for box 116, business income: if you are a partner not actively involved in the partnership, and not otherwise involved in a similar business or profession, report your share of the net income or loss on line 12200 instead of line 13500.</p>

    <h2 id="boxes">Which T5013 boxes go on which lines?</h2>
    <p>The line depends on the box and on whether you are a limited, non-active or active partner, as the table shows.</p>
    <div class="table-wrapper">
        <table>
            <caption>Common T5013 boxes from the CRA T5013-INST (Rev. 25) and line 12200 page, read December 20, 2026.</caption>
            <thead>
                <tr><th>Box</th><th>What it shows</th><th>Where it goes</th></tr>
            </thead>
            <tbody>
                <tr class="highlight-row"><td>Box 104</td><td>Limited partner's business income (loss)</td><td>Line 12200; gross amount in box 118</td></tr>
                <tr><td>Box 101</td><td>Limited partner's farming income (loss)</td><td>Line 14100</td></tr>
                <tr><td>Box 103</td><td>Limited partner's fishing income (loss)</td><td>Line 14300</td></tr>
                <tr><td>Box 107</td><td>Limited partner's rental income (loss)</td><td>Line 7 of Form T776, reported on line 12600</td></tr>
                <tr><td>Box 108</td><td>Limited partner's loss available for carry forward</td><td>Deductible only in future years</td></tr>
                <tr><td>Box 109</td><td>Previous loss carry forward eligible in the current year</td><td>Line 25100</td></tr>
                <tr><td>Box 113</td><td>Return of capital</td><td>Reduces the adjusted cost base of the limited partnership interest</td></tr>
                <tr class="highlight-row"><td>Box 116</td><td>Business income (loss)</td><td>Amount 5A of Form T2125, reported on line 13500; line 12200 if not actively involved</td></tr>
                <tr><td>Box 118</td><td>Gross business income</td><td>Line 13499</td></tr>
                <tr><td>Box 120</td><td>Professional income (loss)</td><td>Amount 5A of Form T2125, reported on line 13700</td></tr>
                <tr><td>Box 122</td><td>Commission income (loss)</td><td>Amount 5A of Form T2125, reported on line 13900</td></tr>
                <tr><td>Box 114</td><td>Other income</td><td>Line 13000</td></tr>
            </tbody>
        </table>
    </div>
    <p>The line 12200 page lists the same limited-partner entries: box 104 on line 12200, box 107 on line 12600, box 101 on line 14100 and box 103 on line 14300. Gross amounts are separate from net amounts. For example, box 118 is the gross business income and goes on line 13499, while the net amount is reported on the income line.</p>

    <h2 id="losses">What if the partnership has a loss?</h2>
    <p>The line 12200 page says that if the partnership has a loss, the amount you can claim may be limited. For limited partners, box 108 is the part of the current-year loss that cannot be deducted this year and can be deducted only in future years, and box 109 is the previous loss carry forward eligible in the current year, claimed on line 25100. You may also have to make CPP contributions on the net income reported on line 12200; see line 22200. CPP for self-employed people is covered in <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and the self-employed</a>.</p>
    <p>If the partnership is a tax shelter and you want to claim deductions, losses or credits, see your T5003 and T5013 slips and complete Form T5004. If all or part of the income was earned in a province or territory other than where you live, or outside Canada, complete Form T2203.</p>

    <h2 id="noslip">What if you did not receive a T5013?</h2>
    <p>The line 12200 page says that if you did not receive a T5013 slip, attach a copy of the partnership's financial statement to your paper return. Ask the partnership whether a slip was issued before relying on the financial statement alone. Keep your copy of the slip with your records, as the instructions say. Keep the financial statement with the slip.</p>

    <h2 id="example">What do labelled T5013 examples look like?</h2>
    <p>These are illustrations. The share amounts are not from a real slip, and the arithmetic is this page's own.</p>
    <div class="example-box">
        <strong>Example:</strong> Labelled partnership shares.
        <ul>
            <li>Limited partner: box 104 shows $9,000. The amount goes on line 12200.</li>
            <li>Non-active partner: box 116 shows $9,000, and the partner is not otherwise involved in a similar business. The instructions send the share to line 12200 rather than line 13500.</li>
            <li>Active partner: box 116 shows $9,000. The amount goes at amount 5A of Form T2125 and is reported on line 13500. If box 118 shows gross business income of $15,000, that gross amount goes on line 13499.</li>
            <li>Limited partner with rental income: box 107 shows $1,200. It goes at line 7 of Form T776 and is reported on line 12600.</li>
            <li>Two boxes: a limited partner has $9,000 in box 104 and $1,200 in box 107. Line 12200 is $9,000 and line 12600 is $1,200. They are not added together on one line.</li>
        </ul>
    </div>
    <p>The examples show placement, not tax owing. Tax depends on total income and credits.</p>

    <h2 id="investment">Which T5013 boxes report investment and rental income?</h2>
<p>A partnership can allocate more than business income. The T5013-INST lists investment and rental boxes separately from the business boxes.</p>
<div class="table-wrapper">
    <table>
        <caption>Investment and rental boxes from the CRA T5013-INST (Rev. 25), read December 20, 2026.</caption>
        <thead>
            <tr><th>Box</th><th>What it shows</th><th>Where it goes</th></tr>
        </thead>
        <tbody>
            <tr><td>Box 110</td><td>Canadian and foreign net rental income (loss)</td><td>Amount 7 of Form T776, reported on line 12600</td></tr>
            <tr><td>Box 117</td><td>Gross Canadian and foreign rental income</td><td>Line 12599</td></tr>
            <tr><td>Box 128</td><td>Interest from Canadian sources</td><td>Chart for line 12100, result on line 12100</td></tr>
            <tr><td>Box 130</td><td>Taxable amount of dividends other than eligible dividends</td><td>Chart for lines 12000 and 12010</td></tr>
            <tr><td>Box 133</td><td>Taxable amount of eligible dividends</td><td>Chart for lines 12000 and 12010, result on line 12000</td></tr>
            <tr><td>Box 135</td><td>Foreign dividend and interest income</td><td>Chart for line 12100, result on line 12100</td></tr>
            <tr><td>Box 137</td><td>Business investment loss</td><td>Used to calculate the allowable business investment loss deduction for line 21700</td></tr>
            <tr><td>Box 210</td><td>Total carrying charges</td><td>Chart for line 22100, result on line 22100, for carrying charges not used in another box</td></tr>
        </tbody>
    </table>
</div>
<p>Dividend boxes come in sets. Box 129 is the actual amount of dividends other than eligible dividends, and boxes 130 and 131 are the taxable amount and the federal dividend tax credit. Box 132 is the actual amount of eligible dividends, and boxes 133 and 134 are the taxable amount and the credit. The dividend tax credit boxes are used in the chart for line 40425. Dividend slips issued directly by corporations are covered in <a href="/blog/t5-slip-explained-canada/">T5 slip explained</a>, and trust income in <a href="/blog/t3-slip-explained-canada/">T3 slip explained</a>.</p>
<p>Some boxes are for reconciliation or later years. Box 105, the limited partner's at-risk amount, and box 106, the adjusted at-risk amount, are used by the CRA to reconcile reported amounts. Box 113, return of capital, reduces the adjusted cost base of the limited partnership interest, which matters when the interest is sold. If the partnership allocated income from more than one province or territory, the code box shows a two-letter province or territory code; if the income is from a foreign country, it shows a three-letter country code.</p>

<h2 id="records">What should you keep with a T5013?</h2>
<p>Keep one copy of the slip, as the instructions say, along with the partnership's financial statements if you use them. If you did not receive a slip, the financial statement is what the line 12200 page says to attach to a paper return, so keep that statement too. If the partnership interest is a limited partnership interest, keep a record of box 113 return of capital amounts, because they reduce the adjusted cost base and affect the gain or loss when the interest is sold.</p>
<p>Check the partner code and the jurisdiction codes before choosing a line. The instructions say that for some limited partner boxes, a partner code of "5" sends the amount to a statement of activities form instead, such as amount 5A of Form T2125 for box 104, with the income reported on line 13500. If your slip shows a partner code, read the box instruction for that code rather than assuming line 12200.</p>
<p>Partnership income reported on line 12200 can require CPP contributions, and the line 12200 page points to line 22200 for the deduction for CPP or QPP contributions on self-employment income and other earnings. If you also have employment income, CPP on that income is withheld by the employer and shown on the T4.</p>

<h2 id="faq">Frequently asked questions</h2>
    <h3>Do I report a T5013 if I am an individual partner?</h3>
    <p>Yes. The CRA T5013 page says amounts shown on the slip have to be reported on an income tax and benefit return by a partner who is an individual.</p>
    <h3>What is line 12200 for?</h3>
    <p>Net partnership income for limited or non-active partners only. Box 104 goes there for a limited or non-active partner.</p>
    <h3>Where does an active partner's business income go?</h3>
    <p>Box 116 goes at amount 5A of Form T2125 and is reported on line 13500.</p>
    <h3>Where does partnership rental income go?</h3>
    <p>For a limited partner, box 107 goes at line 7 of Form T776 and is reported on line 12600.</p>
    <h3>Do I attach the T5013 to my return?</h3>
    <p>The T5013-INST says an individual keeps one copy of the slip and attaches the other copy to the T1 return.</p>
    <h3>What if I did not get a slip?</h3>
    <p>The line 12200 page says to attach a copy of the partnership's financial statement to your paper return.</p>

    <p>Other slip and receipt guides in this batch: <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a> &middot; <a href="/blog/t5007-statement-of-benefits-canada/">T5007 Statement of Benefits: Box 10, Box 11 and Line 25000</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T5013}">CRA: T5013 Statement of Partnership Income</a>, reviewed December 20, 2026</li>
        <li><a href="${INST}">CRA: T5013-INST, instructions for recipient</a>, reviewed December 20, 2026</li>
        <li><a href="${L122}">CRA: Line 12200, net partnership income (limited or non-active partners only)</a>, reviewed December 20, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/t3-slip-explained-canada/">T3 slip explained</a></li>
        <li><a href="/blog/t5-slip-explained-canada/">T5 slip explained</a></li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and the self-employed</a></li>
        <li><a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200 explained</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Partnership income is one of several slips that need the right line.</strong></p>
        <p>The 2026 Tax Guide walks through slips, deductions and credits.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t3-slip-explained-canada/">T3 slip explained</a> &middot; <a href="/blog/t5-slip-explained-canada/">T5 slip explained</a> &middot; <a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200</a> &middot; <a href="/blog/t5018-contract-payments-slip-canada/">T5018 Statement of Contract Payments: Who Issues It and Box 22</a> &middot; <a href="/blog/t2202-tuition-enrolment-certificate-canada/">T2202 Tuition and Enrolment Certificate: Boxes, Schedule 11 and Transfers</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t5013PartnershipIncomeSlipCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't5013-partnership-income-slip-canada',
  title: 'T5013 Statement of Partnership Income: Boxes and Lines for Partners',
  excerpt:
    'A T5013 shows a partner\'s share of partnership income. Where box 104, box 116 and the rental, farming and investment boxes go, depending on whether you are a limited, non-active or active partner.',
  content,
});
