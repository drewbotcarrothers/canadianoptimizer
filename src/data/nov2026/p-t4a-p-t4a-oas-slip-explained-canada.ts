import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/taxes/forms-slips/';
const CPP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4a-p-statement-canada-pension-plan-benefits.html';
const OAS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4a-oas-statement-old-security.html';
const L114 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-11400-cpp-qpp-benefits.html';
const L235 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-23500-social-benefits-repayment.html';
const L437 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-43700-total-income-tax-deducted.html';
const PEN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax or benefits advice. T4A(P) boxes are from the CRA slip page and line 11400, read December 19, 2026. T4A(OAS) boxes are from the CRA slip page, read the same day. The 2025 OAS repayment threshold of $93,454, the statement that recovery tax withheld appears in box 22, and Form T1213(OAS) are from the line 23500 page, read the same day. The pension income amount page, read the same day, says CPP and OAS do not qualify for that credit. The illustration pension amounts are not a Service Canada award. Quebec Pension Plan slips and the Quebec return are not restated. Talk to a tax professional about your own slips.`;

const content = `<div class="container">

    <div class="hook">
        CPP and OAS arrive on slips that look like pension slips and do not behave like a workplace pension. <span class="highlight">Box 20 is the CPP total. OAS box 22 can include recovery tax, and neither benefit earns the pension income credit.</span> The slips sit in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T4A(P) reports Canada Pension Plan benefits. A T4A(OAS) reports Old Age Security. The <a href="${CPP}">T4A(P) page</a> says box 20 goes on line 11400 and already includes the retirement, survivor, disability, child, death and post-retirement amounts. The <a href="${OAS}">T4A(OAS) page</a> says box 18 goes on line 11300 and box 22, income tax deducted, goes on line 43700. For 2025, the <a href="${L235}">line 23500 page</a> says OAS recovery tax withheld is shown in box 22 of the T4A(OAS).</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Report T4A(P) box 20 on line 11400. Also enter box 16, the disability benefit, on line 11410, but do not add box 16 to income a second time.</li>
            <li>A CPP death benefit in box 18 is in box 20. It is not reported on the deceased person's return. A beneficiary may report it on line 13000 unless a T3 is filed for the estate.</li>
            <li>OAS box 18 is the taxable pension on line 11300. Box 21, net supplements such as GIS, goes on line 14600 and may be deducted on line 25000.</li>
            <li>For 2025, OAS repayment can apply when the line 23500 income test is more than $93,454. Box 22 is claimed on line 43700, not on line 23200. CPP and OAS do not qualify for the pension income amount.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#cpp">T4A(P) boxes</a></li>
            <li><a href="#oas">T4A(OAS) boxes</a></li>
            <li><a href="#claw">OAS recovery tax</a></li>
            <li><a href="#withhold">Voluntary withholding</a></li>
            <li><a href="#share">Pension sharing</a></li>
            <li><a href="#example">A labelled pair of slips</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="cpp">What does each T4A(P) box mean?</h2>
    <p>Service Canada issues the slip. The <a href="${SLIPS}">tax-slips page</a> says OAS, EI and CPP slips are available by signing in to Service Canada. Box 13 is the onset or effective date. Boxes 14, 15, 16, 17, 18 and 19 are components already inside box 20. The <a href="${L114}">line 11400 page</a> says to enter box 20 on line 11400 and box 16 on line 11410, without adding box 16 again. Box 22, income tax deducted, goes on line 43700.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4A(P) boxes from the CRA slip page, read December 19, 2026.</caption>
            <thead>
                <tr><th>Box</th><th>What it is</th><th>Where it goes</th></tr>
            </thead>
            <tbody>
                <tr><td>14</td><td>Retirement benefit</td><td>Already in box 20</td></tr>
                <tr><td>15</td><td>Survivor benefit</td><td>Already in box 20</td></tr>
                <tr><td>16</td><td>Disability benefit</td><td>Line 11410, and already in box 20</td></tr>
                <tr><td>17</td><td>Child benefit</td><td>Already in box 20. A child's benefit is the child's income</td></tr>
                <tr><td>18</td><td>Death benefit</td><td>Already in box 20. Not reported on the deceased person's return</td></tr>
                <tr><td>19</td><td>Post-retirement benefit</td><td>Already in box 20</td></tr>
                <tr class="highlight-row"><td>20</td><td>Taxable CPP benefits</td><td>Line 11400</td></tr>
                <tr><td>22</td><td>Income tax deducted</td><td>Line 43700</td></tr>
            </tbody>
        </table>
    </div>
    <p>Disability benefits are earned income for RRSP purposes. The line 11400 page says that. Survivor and death-benefit detail is on <a href="/blog/cpp-survivor-benefit-canada/">CPP survivor benefits</a>. Applying for the pension is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>. This page starts when the slip is in hand.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 box table for both slips, including the line 23500 instruction that 2025 OAS recovery tax withheld is in T4A(OAS) box 22 and is claimed on line 43700, plus a labelled pair of slips whose box 20 and box 18 are not added together.</div>

    <h2 id="oas">What does each T4A(OAS) box mean?</h2>
    <p>Box 18 is the taxable pension paid, entered on line 11300. Box 19 is the gross pension. Box 20 is an overpayment recovered from that gross amount, entered on line 23200. Box 21 is net supplements, including GIS or the Allowance, entered on line 14600. If box 21 is negative, enter zero. The supplement may also be deducted on line 25000. Box 22 is income tax deducted, entered on line 43700. Box 23 is Quebec income tax deducted. A Quebec resident on December 31 reports box 23 on the Quebec return. A person who was not a Quebec resident enters box 23 on line 43700 of the federal return.</p>
    <p>The OAS page says slips are issued once a year and are not required to be sent until the end of February. A missing slip can be requested from Service Canada, and can be viewed in CRA My Account after Service Canada has made it available. GIS and the Allowance are on <a href="/blog/how-to-apply-for-gis/">how to apply for GIS</a> and <a href="/blog/oas-allowance-60-64-canada/">the Allowance</a>.</p>

    <h2 id="claw">How does OAS recovery tax show up?</h2>
    <p>Recovery tax is the repayment of OAS when income is over the threshold. The line 23500 page says you may have to repay all or part of OAS or net federal supplements if a stated income calculation is more than $93,454 for 2025. The repayment is not part of taxable income. It is entered on line 23500 and increases tax payable. The page says recovery tax withheld from 2025 OAS is shown in box 22 of the 2025 T4A(OAS). Do not claim that amount on line 23200. Use the Federal Worksheet chart, and claim box 22 on line 43700.</p>
    <p>If 2025 income was over the threshold and 2026 income is expected to be substantially lower, the page says you can ask the CRA in writing, on Form T1213(OAS), to have Service Canada reduce tax withheld starting in July 2026. That request is not automatic. The OAS clawback strategy page is <a href="/blog/oas-gis-clawback-canada/">OAS and GIS clawback</a>. This page is the slip.</p>

    <h2 id="withhold">Can tax be withheld if box 22 is blank?</h2>
    <p>Yes, by request. A blank box 22 means no tax was deducted, not that the benefit is tax-free. CPP and OAS are taxable, except supplements that are later deducted. Service Canada can withhold tax voluntarily. The amount withheld then appears in box 22 and is claimed on line 43700. Voluntary withholding is useful when other income would otherwise produce a balance owing or instalments. It does not change the income boxes. The <a href="${L437}">line 43700 page</a> says to claim the income-tax-deducted box from T4A(OAS) and T4A(P) slips.</p>

    <h2 id="share">Is pension sharing the same as splitting pension income?</h2>
    <p>No. CPP pension sharing is a Service Canada arrangement that assigns part of one spouse's or partner's CPP retirement pension to the other. It changes whose T4A(P) reports the shared amount. It is explained on <a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a>. Pension income splitting on Form T1032 is a tax election for eligible pension income. The <a href="${PEN}">pension income amount page</a> lists CPP, QPP and OAS among income that does not qualify for the pension income amount. Do not put OAS on Form T1032 because the word pension appears on the slip.</p>

    <h2 id="example">How do labelled slips land on the return?</h2>
    <p>Use T4A(P) box 20 for CPP and T4A(OAS) box 18 for OAS. Do not add the CPP component boxes on top of box 20. Tax withheld on either slip is claimed on line 43700.</p>
    <div class="example-box">
        <strong>Example: illustration slips for the 2025 tax year</strong>
        <div class="example-calculation">
            <div class="line"><span>T4A(P) box 14 retirement, already in box 20</span><span>$9,600</span></div>
            <div class="line"><span>T4A(P) box 20</span><span>$9,600</span></div>
            <div class="line"><span>Line 11400</span><span>$9,600</span></div>
            <div class="line"><span>T4A(OAS) box 18</span><span>$8,400</span></div>
            <div class="line"><span>T4A(OAS) box 22</span><span>$600</span></div>
            <div class="line total"><span>Income from the two slips</span><span>$18,000</span></div>
        </div>
        <p>$18,000 is $9,600 plus $8,400. Box 14 is not added again. The $600 is claimed on line 43700. If that $600 includes OAS recovery tax, it is still claimed on line 43700, and the repayment calculation is done on the worksheet for line 23500. The illustration does not compute the repayment.</p>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong> Adding box 14 to box 20 double-counts the CPP retirement pension. Leaving box 18 of the OAS slip off the return because tax was withheld does the opposite: it omits income. The income box and the tax box are different jobs.
    </div>

    <h2>How do you file these slips?</h2>
    <p>Enter the CPP and OAS income boxes, claim both tax-deducted boxes, and complete the OAS repayment chart if income may be over the threshold. Do not claim the pension income amount for these benefits.</p>
    <ol>
        <li>Get the T4A(P) and T4A(OAS) from Service Canada or My Account.</li>
        <li>Enter CPP box 20 on line 11400, and box 16 on line 11410 if it is filled.</li>
        <li>Enter OAS box 18 on line 11300, box 20 on line 23200 if filled, and box 21 on line 14600.</li>
        <li>Add both box 22 amounts to line 43700.</li>
        <li>If 2025 income may be over the OAS threshold, complete the line 23500 chart.</li>
        <li>Do not claim the pension income amount for CPP or OAS.</li>
    </ol>
    <ul class="checklist">
        <li>Box 20 used, not the sum of the component boxes.</li>
        <li>Death benefit kept off the deceased person's return.</li>
        <li>GIS reported and the matching deduction considered.</li>
        <li>Recovery tax claimed as tax deducted, not as a line 23200 deduction.</li>
    </ul>

    <h2>What if both slips arrive, or one is missing?</h2>
    <p>Many people receive both slips in the same year. They are not alternatives. CPP goes on line 11400. OAS goes on line 11300. GIS, if paid, is on the OAS slip in box 21 and is generally deducted again so it is not taxed. Leaving one slip out because the other was entered is a matching error. Service Canada is the issuer. The CRA posts the slip after Service Canada sends it.</p>
    <p>A lump-sum CPP payment can include amounts for earlier years. The line 11400 page says to report the full amount on line 11400 of the year received. If $300 or more relates to earlier years, the CRA calculates tax as if those parts had been received in those years, if that is better, and shows the result on the assessment. Attach the Service Canada letter if the breakdown is not on the slip.</p>
    <p>Working while receiving CPP does not remove the T4A(P). The retirement benefit stays on the slip. Contributions while working are a different slip, the T4. Do not subtract CPP contributions from box 20. Post-retirement benefits are already inside box 20. The working-beneficiary rules are on the CRA page linked from the T4A(P) page, and on <a href="/blog/working-while-collecting-cpp/">working while collecting CPP</a>.</p>
    <p>OAS can start, stop, or be withheld when residence or income changes. The slip reports what was paid and what tax was deducted. It does not explain eligibility. Eligibility, deferral and the age-75 increase are on the OAS guides. If box 19 and box 18 differ, look for an overpayment recovery in box 20 before assuming the slip is wrong.</p>
    <div class="tip-box">
        <strong>Pro tip:</strong> Download both slips from Service Canada before filing, even if a paper copy arrived. The online slip is the figure to match if a paper copy was corrected.
    </div>
    <p>Non-residents can have different withholding and reporting. This page is written for a resident filing a Canadian return. A person who left Canada should use the OAS and CPP pages for non-residents rather than the resident box table alone.</p>
    <p>If the CRA reassesses OAS recovery tax, the notice is the document to read. The slip shows what was withheld. The assessment shows what the repayment calculation produced. A difference is settled on the assessment, not by changing box 18.</p>
    <p>Couples should each file their own slips. CPP sharing can put part of one pension on the other person's T4A(P). Each person reports the slip issued in that person's name. Do not move the income on the return to recreate a sharing arrangement that Service Canada did not make.</p>

    <h2>Frequently asked questions</h2>
    <h3>Where does T4A(P) box 20 go?</h3>
    <p>On line 11400. It already includes boxes 14 through 19. Box 16 is also entered on line 11410, without being added to income again.</p>
    <h3>Where does T4A(OAS) box 18 go?</h3>
    <p>On line 11300. Box 22 goes on line 43700. Box 21, net supplements, goes on line 14600 and may be deducted on line 25000.</p>
    <h3>What is box 22 on a T4A(OAS)?</h3>
    <p>Income tax deducted. For 2025, the line 23500 page says OAS recovery tax withheld is shown in box 22. Claim it on line 43700. Do not deduct it on line 23200.</p>
    <h3>What was the 2025 OAS repayment threshold?</h3>
    <p>The line 23500 page says repayment can apply if the stated income calculation is more than $93,454. The worksheet, not the slip alone, calculates the repayment.</p>
    <h3>Do CPP and OAS qualify for the pension income credit?</h3>
    <p>No. The line 31400 page lists Old Age Security, Canada Pension Plan and Quebec Pension Plan benefits as income that does not qualify.</p>
    <h3>How is a CPP death benefit reported?</h3>
    <p>It is in box 18 and box 20. Do not report it on the deceased person's return. A beneficiary reports it on line 13000 unless a T3 return is filed for the estate.</p>
    <h3>Is CPP pension sharing reported on Form T1032?</h3>
    <p>No. CPP sharing is a Service Canada assignment of the retirement pension. T1032 is the tax election for eligible pension income. CPP and OAS are not eligible for that credit or for that split.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${CPP}">CRA: T4A(P) statement of Canada Pension Plan benefits</a>, reviewed December 19, 2026</li>
        <li><a href="${OAS}">CRA: T4A(OAS) statement of Old Age Security</a>, reviewed December 19, 2026</li>
        <li><a href="${L114}">CRA: line 11400 CPP or QPP benefits</a>, reviewed December 19, 2026</li>
        <li><a href="${L235}">CRA: line 23500 social benefits repayment</a>, reviewed December 19, 2026</li>
        <li><a href="${L437}">CRA: line 43700 income tax deducted</a>, reviewed December 19, 2026</li>
        <li><a href="${PEN}">CRA: pension income amount</a>, reviewed December 19, 2026</li>
        <li><a href="${SLIPS}">CRA: tax slips</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
        <li><a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a></li>
        <li><a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS recovery tax</a></li>
        <li><a href="/blog/t4rsp-t4rif-slip-explained-canada/">T4RSP and T4RIF slips</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>These slips are taxable income, and the credit rules are narrower than the word pension.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through pension slips, withholding and the lines that change a senior's return. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/how-to-apply-for-oas/">How to apply for OAS</a> &middot; <a href="/blog/cpp-pension-sharing-spouses-canada/">CPP pension sharing</a> &middot; <a href="/blog/seniors-tax-credits-canada/">Seniors tax credits</a> &middot; <a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4apT4aOasSlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4a-p-t4a-oas-slip-explained-canada',
  title: 'T4A(P) and T4A(OAS) Slips Explained: CPP, OAS and Box 22',
  excerpt:
    'T4A(P) box 20 goes on line 11400 and already includes the CPP components. T4A(OAS) box 18 goes on line 11300. For 2025, OAS recovery tax withheld is in box 22 and is claimed on line 43700.',
  content,
});
