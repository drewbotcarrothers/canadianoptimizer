import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/taxes/forms-slips/';
const RSP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/t4rsp-t4rif-information-returns/t4rsp-slip-summary/t4rsp-statement-rrsp-income.html';
const RIF = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4rif-statement-income-a-registered-retirement-income-fund-slip-information-individuals.html';
const L129 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-129-registered-retirement-savings-plan-rrsp-income/questions-answers-about-line-129-registered-retirement-savings-plan-rrsp-income.html';
const WH = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html';
const T4040 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4040/rrsps-other-registered-plans-retirement.html';
const PEN = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31400-pension-income-amount.html';
const GUIDE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4079/t4rsp-t4rif-guide.html';
const FAQ = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs/registered-retirement-savings-plans-registered-retirement-income-funds-rrsps-rrifs.html';

const disclaimer = `General education, not tax advice. T4RSP box routing is from the CRA T4RSP page, the line 12900 questions, and Guide T4040, read December 19, 2026. T4RIF boxes are from the CRA T4RIF page for individuals, read the same day. Withholding rates are from the CRA tax-rates-on-withdrawals page, read the same day. The pension income amount rules and the 2025 federal amount are from the line 31400 page, read the same day. Guide T4040's chart for RRIF reporting names December 31, 2026 as the age-65 date for that guide's year. The illustration withdrawal and the illustration withholding are not a real slip. Spousal attribution details beyond the slip boxes are on the spousal RRSP guide. Talk to a tax professional about your own withdrawals.`;

const content = `<div class="container">

    <div class="hook">
        An RRSP withdrawal and a RRIF payment can look alike on a bank statement and land on different lines. <span class="highlight">T4RSP box 22 goes to line 12900. T4RIF box 16 goes to line 11500 or line 13000, depending on age and source.</span> The slips sit in the <a href="${HUB}">CRA forms, lines and slips</a> hub.
    </div>

    <p>A T4RSP reports RRSP income and a T4RIF reports RRIF income. For the 2025 tax year, the <a href="${L129}">line 12900 page</a> puts T4RSP box 22 on line 12900 and box 30 on line 43700. The <a href="${RIF}">T4RIF page</a> says box 16 is the taxable payment. Guide T4040 puts RRIF income on line 11500 at age 65 or older, and otherwise on line 13000, with exceptions.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>T4RSP box 22 is a withdrawal or commutation payment. HBP amounts are box 27. LLP amounts are box 25. Those program withdrawals are not reported in box 22.</li>
            <li>Withholding on an RRSP withdrawal for a Canadian resident is 10 percent up to $5,000, 20 percent over $5,000 up to $15,000, and 30 percent over $15,000. Quebec federal rates are half of those, with provincial tax withheld separately.</li>
            <li>T4RIF box 16 includes the minimum and any excess. Box 24, the excess, is already inside box 16. Tax withheld is box 28, claimed on line 43700.</li>
            <li>RRIF income can qualify for the pension income amount at 65 or older. RRSP withdrawals in box 22 do not. The 2025 federal pension income amount is the lesser of $2,000 and the eligible income.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#two">Two slips</a></li>
            <li><a href="#rsp">T4RSP boxes</a></li>
            <li><a href="#withhold">Withholding</a></li>
            <li><a href="#rif">T4RIF boxes</a></li>
            <li><a href="#credit">Pension income credit</a></li>
            <li><a href="#spousal">Spousal plans</a></li>
            <li><a href="#example">A labelled withdrawal</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="two">Why are there two slips?</h2>
    <p>An RRSP is the savings plan. A RRIF is the income fund many people convert to later. The issuer uses a T4RSP while the money is still in the RRSP, and a T4RIF after the RRIF is paying. Conversion itself is <a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion</a>. This page starts when the slip arrives. A T4A is a different pension slip. CPP and OAS have their own slips, covered on <a href="/blog/t4a-p-t4a-oas-slip-explained-canada/">T4A(P) and T4A(OAS)</a>.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 routing table for T4RSP and T4RIF boxes, including the withholding bands on the CRA withdrawals page, plus a labelled $6,000 RRSP withdrawal whose 20 percent band withholds $1,200.</div>

    <h2 id="rsp">Which T4RSP boxes matter?</h2>
    <p>The <a href="${RSP}">T4RSP page</a> says box 22 is the amount withdrawn before the plan matured, or a commutation payment. It does not include LLP withdrawals reported in box 25, HBP withdrawals reported in box 27, withdrawals under an approved Form T3012A, or marriage-breakdown transfers in box 35. Box 22 goes on line 12900. If the withdrawn contribution was never deducted, Form T746 may support a deduction on line 23200. Box 16 is annuity payments after maturity, also reported on line 12900. Box 20 is a refund of unused contributions. Tax is not withheld on box 20 if an approved T3012A was given. Otherwise tax is withheld.</p>
    <p>HBP and LLP are repayable programs, not ordinary withdrawals, if the conditions are met. The Lifelong Learning Plan is <a href="/blog/lifelong-learning-plan-llp-canada/">LLP withdrawals and repayments</a>. The Home Buyers' Plan has its own guide. An amount over the program limit can fall into box 22. The slip, not the reason you withdrew, decides the box.</p>

    <h2 id="withhold">How much tax is withheld?</h2>
    <p>The <a href="${WH}">withdrawals page</a> says that for residents of Canada the rates are 10 percent, or 5 percent in Quebec, on amounts up to $5,000; 20 percent, or 10 percent in Quebec, on amounts over $5,000 up to and including $15,000; and 30 percent, or 15 percent in Quebec, on amounts over $15,000. Quebec also withholds provincial tax. Non-residents are withheld at 25 percent unless a treaty reduces the rate. The withheld tax is an estimate. You may owe more when the withdrawal is included in income.</p>
    <p>RRIF withholding is different for the minimum. The <a href="${FAQ}">CRA RRSP and RRIF FAQ</a> says no withholding is required on the minimum amount, and amounts above the minimum use the lump-sum rates. The minimum itself is still income. Withholding of zero does not mean the payment is tax-free. RRIF withholding is also covered on <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withholding tax</a>.</p>

    <h2 id="rif">Which T4RIF boxes matter?</h2>
    <p>Box 16 is the taxable RRIF payment, including the minimum and any excess. Box 24 is already inside box 16. Box 28 is tax withheld, claimed on line 43700. The table also shows the T4RSP boxes that people mix up with these.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4RSP and T4RIF routing from the CRA pages read December 19, 2026. Guide T4040 names the age test for the RRIF line.</caption>
            <thead>
                <tr><th>Slip and box</th><th>What it is</th><th>Where it goes</th></tr>
            </thead>
            <tbody>
                <tr><td>T4RSP box 22</td><td>Withdrawal or commutation</td><td>Line 12900</td></tr>
                <tr><td>T4RSP box 16</td><td>Annuity payments</td><td>Line 12900</td></tr>
                <tr><td>T4RSP box 25</td><td>LLP withdrawal</td><td>Not box 22. Program rules apply</td></tr>
                <tr><td>T4RSP box 27</td><td>HBP withdrawal</td><td>Not box 22. Program rules apply</td></tr>
                <tr><td>T4RSP box 30</td><td>Income tax deducted</td><td>Line 43700</td></tr>
                <tr class="highlight-row"><td>T4RIF box 16</td><td>Taxable amounts, including the minimum and the excess</td><td>Line 11500 if 65 or older on December 31, or in the death-of-spouse case Guide T4040 describes. Otherwise line 13000</td></tr>
                <tr><td>T4RIF box 24</td><td>Excess over the minimum</td><td>Already in box 16. Do not add it again</td></tr>
                <tr><td>T4RIF box 28</td><td>Income tax deducted</td><td>Line 43700</td></tr>
                <tr><td>T4RIF box 26 or 32</td><td>Spousal or common-law partner RRIF</td><td>May require Form T2205</td></tr>
            </tbody>
        </table>
    </div>
    <p>The T4RIF page says box 24 is already included in box 16, and only box 16 is reported as the taxable payment. Box 22 on a T4RIF is other income or deductions, with its own routing, including line 11500 in specified death cases and otherwise line 13000 or line 23200. Do not confuse T4RIF box 22 with T4RSP box 22. The box number is reused for a different amount.</p>

    <h2 id="credit">When does the pension income credit apply?</h2>
    <p>The <a href="${PEN}">line 31400 page</a> says that at age 65 or older, RRIF income in T4RIF box 16 or box 22 can qualify, and RRSP annuity income in T4RSP box 16 can qualify. Amounts in T4RSP boxes 18, 20, 22, 26, 28 and 34 do not qualify. CPP, OAS and QPP do not qualify. For 2025, the federal amount is the lesser of $2,000 and the eligible income. A withdrawal from an RRSP before it is paying an annuity is usually box 22, so it does not create the credit merely because the person is 65.</p>
    <p>Pension income splitting uses Form T1032 and can move eligible pension income to a spouse or common-law partner. RRIF income at 65 can be eligible. The splitting rules are on <a href="/blog/pension-income-splitting-canada/">pension income splitting</a>. CPP sharing is a different program and is not done on T1032.</p>

    <h2 id="spousal">What if the RRSP is a spousal plan?</h2>
    <p>A spousal or common-law partner RRSP can attribute a withdrawal back to the contributor. The T4RSP and T4RIF slips flag the spousal plan. Guide T4040 points to those notes when a spouse contributed. The three-year attribution window and Form T2205 are on <a href="/blog/spousal-rrsp-canada/">the spousal RRSP guide</a>. This page does not restate that window. The filing point is simpler: if the slip shows a contributor spouse, do not assume the annuitant reports every dollar.</p>

    <h2 id="example">What does a labelled withdrawal withhold?</h2>
    <p>A labelled $6,000 RRSP withdrawal outside Quebec falls in the 20 percent band, so the illustration withholds $1,200 and still reports $6,000 as income. The withheld amount is a credit on the return.</p>
    <div class="example-box">
        <strong>Example: illustration RRSP withdrawal, resident outside Quebec</strong>
        <div class="example-calculation">
            <div class="line"><span>Box 22 withdrawal</span><span>$6,000</span></div>
            <div class="line"><span>Withholding band</span><span>20 percent</span></div>
            <div class="line"><span>Box 30 tax deducted</span><span>$1,200</span></div>
            <div class="line total"><span>Cash received</span><span>$4,800</span></div>
        </div>
        <p>$1,200 is 20 percent of $6,000. $4,800 is $6,000 minus $1,200. The $6,000 is still the amount for line 12900. The $1,200 is claimed on line 43700. If the person's tax rate on the withdrawal is higher than 20 percent, the return can show a balance owing. The illustration is not a Quebec calculation.</p>
    </div>
    <div class="warning-box">
        <strong>Watch out:</strong> Taking several withdrawals under $5,000 does not always keep the 10 percent rate. The <a href="${FAQ}">CRA RRSP and RRIF FAQ</a> says that where separate requests appear designed to minimize withholding, the rate can be based on the total. The return still taxes the total withdrawal at the person's own rate.
    </div>

    <h2>How do you file the slips?</h2>
    <p>Separate the two slips, put each income box on the line named above, and claim withheld tax once. Do not add a RRIF excess box on top of the taxable payment.</p>
    <ol>
        <li>Separate T4RSP slips from T4RIF slips.</li>
        <li>Put T4RSP box 22 and box 16 on line 12900, and box 30 on line 43700.</li>
        <li>Put T4RIF box 16 on line 11500 or line 13000 using the age and source rules in Guide T4040.</li>
        <li>Do not add T4RIF box 24 on top of box 16.</li>
        <li>Check HBP and LLP boxes against the program repayment, not against line 12900.</li>
        <li>If a spousal flag is set, complete the attribution form if it applies.</li>
        <li>Claim the pension income amount only for eligible income.</li>
    </ol>
    <ul class="checklist">
        <li>Every RRSP and RRIF slip for the year is included.</li>
        <li>Withholding claimed once, on line 43700.</li>
        <li>Minimum RRIF payment reported even if no tax was withheld.</li>
        <li>Spousal attribution considered before the annuitant reports the withdrawal.</li>
    </ul>

    <h2>What else can appear on these slips?</h2>
    <p>A T4RSP can show annuity payments after the plan matures, a refund of unused contributions, and a marriage-breakdown transfer. Those boxes are not interchangeable with box 22. An annuity payment can matter for the pension income amount in the cases the line 31400 page lists. A refund of unused contributions can come with an offsetting deduction. A direct transfer on marriage breakdown is not income. Reading only the largest box is how those amounts get filed on the wrong line.</p>
    <p>A T4RIF can show the fair market value at death, a deregistration amount, and a transfer to purchase an advanced life deferred annuity. The death amount is for the final return rules in Guide T4040, not a second copy of box 16. An ALDA transfer is not reported as income and is not deducted. If the slip has a box you do not recognize, use the CRA box description before entering it on line 11500.</p>
    <p>Several slips are common. Two RRSP withdrawals from two institutions produce two T4RSP slips. Add box 22, and add box 30, before entering the return. Withholding is calculated by each payer on that payer's payment, so two $4,000 withdrawals can each be withheld at 10 percent even though the year's total is $8,000. The return still taxes the total. The credit is the total tax deducted.</p>
    <p>Quebec residents can see different withholding because the federal rate is halved and provincial tax is withheld separately. The income is still reported on the federal return. The Quebec slip amounts belong on the Revenu Quebec return as that return requires. This page does not state the Quebec withholding rate.</p>
    <div class="tip-box">
        <strong>Pro tip:</strong> If you expect a large withdrawal, ask the issuer whether extra tax can be withheld. The <a href="${FAQ}">CRA RRSP and RRIF FAQ</a> says annuitants may request that the payer increase withholding to reduce a later balance. The request does not change the income box.
    </div>
    <p>Instalment reminders sometimes follow a year with a large RRSP withdrawal and too little tax withheld. That is a consequence of the return, not a second slip. The fix for the year of withdrawal is to report the slip correctly. The fix for the next year, if the CRA requires instalments, is a separate payment schedule.</p>
    <p>Keep the slips with the withdrawal confirmations. The confirmation shows the gross amount and the tax withheld. The slip is what the return uses. If they disagree, ask the issuer for an amended slip before filing a figure the CRA will not match.</p>

    <h2>Frequently asked questions</h2>
    <h3>Where does T4RSP box 22 go?</h3>
    <p>On line 12900. Tax deducted in box 30 goes on line 43700. The CRA's line 12900 questions say that even at age 67 a box 22 amount stays on line 12900.</p>
    <h3>Where does T4RIF box 16 go?</h3>
    <p>Guide T4040 says line 11500 if you were 65 or older on December 31 of the year the guide names, or regardless of age if the amount was received on the death of a spouse or common-law partner. Otherwise line 13000.</p>
    <h3>What are the RRSP withholding rates?</h3>
    <p>For Canadian residents, 10 percent up to $5,000, 20 percent over $5,000 up to $15,000, and 30 percent over $15,000. In Quebec the federal rates are 5, 10 and 15 percent, and provincial tax is withheld separately.</p>
    <h3>Are HBP and LLP withdrawals in box 22?</h3>
    <p>No. The T4RSP instructions put LLP withdrawals in box 25 and HBP withdrawals in box 27. An amount over the program limit can be reported in box 22.</p>
    <h3>Does an RRSP withdrawal qualify for the pension income credit?</h3>
    <p>Box 22 does not. The line 31400 page lists T4RSP box 22 among amounts that do not qualify. RRIF income can qualify at 65 or older, and RRSP annuity payments in box 16 can qualify in the cases that page lists.</p>
    <h3>Is the RRIF minimum taxed if no tax was withheld?</h3>
    <p>Yes. The minimum is part of box 16 and is income. Withholding is not required on the minimum. The tax is settled on the return.</p>
    <h3>What if a spouse contributed to the RRSP?</h3>
    <p>Attribution may move some or all of the withdrawal to the contributor. The slip flags the spousal plan. Use the spousal RRSP guide and Form T2205 rather than reporting the whole amount by default.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RSP}">CRA: T4RSP statement of RRSP income</a>, reviewed December 19, 2026</li>
        <li><a href="${RIF}">CRA: T4RIF slip information for individuals</a>, reviewed December 19, 2026</li>
        <li><a href="${L129}">CRA: line 12900 RRSP income questions</a>, reviewed December 19, 2026</li>
        <li><a href="${WH}">CRA: tax rates on RRSP withdrawals</a>, reviewed December 19, 2026</li>
        <li><a href="${T4040}">CRA: Guide T4040</a>, reviewed December 19, 2026</li>
        <li><a href="${PEN}">CRA: pension income amount, line 31400</a>, reviewed December 19, 2026</li>
        <li><a href="${GUIDE}">CRA: Guide T4079, T4RSP and T4RIF</a>, reviewed December 19, 2026</li>
        <li><a href="${FAQ}">CRA: RRSP and RRIF frequently asked questions, including withholding</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withholding tax</a></li>
        <li><a href="/blog/spousal-rrsp-canada/">Spousal RRSP attribution</a></li>
        <li><a href="/blog/lifelong-learning-plan-llp-canada/">Lifelong Learning Plan</a></li>
        <li><a href="/blog/pension-income-splitting-canada/">Pension income splitting</a></li>
        <li><a href="/blog/t4a-p-t4a-oas-slip-explained-canada/">T4A(P) and T4A(OAS) slips</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>A withdrawal slip is income first and a credit only if the rules say so.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through retirement slips, withholding and the lines that change the balance owing. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/rrif-withdrawal-withholding-tax-canada/">RRIF withholding</a> &middot; <a href="/blog/t4a-slip-explained-canada/">T4A slip explained</a> &middot; <a href="/blog/spousal-rrsp-canada/">Spousal RRSP</a> &middot; <a href="/blog/rrsp-to-rrif-conversion/">RRSP to RRIF conversion</a> &middot; <a href="/blog/rrsp-contribution-receipt-explained-canada/">RRSP contribution receipt explained</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4rspT4rifSlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4rsp-t4rif-slip-explained-canada',
  title: 'T4RSP and T4RIF Slips Explained: Withdrawals, Tax and Lines',
  excerpt:
    'T4RSP box 22 goes on line 12900. T4RIF box 16 goes on line 11500 at 65 or older, otherwise usually line 13000. RRSP withholding is 10, 20 or 30 percent. Box 22 does not earn the pension credit.',
  content,
});
