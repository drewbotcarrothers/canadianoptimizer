import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/retirement/early-retirement/';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html';
const CPP = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const EI = 'https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html';
const CCB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/how-much.html';
const CGEB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/who-eligible.html';
const CGEB_HOME = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html';
const OAS = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';

const disclaimer = `General education, not tax, benefits or investment advice. RRSP 18 percent room, the 2026 RRSP limit of $33,810, the 2026 TFSA limit of $7,000, and CPP ceilings are from CRA and Canada.ca pages read December 23, 2026. EI hours of 420 to 700 are from the EI eligibility page. CCB amounts for July 2026 to June 2027 and Canada Groceries and Essentials Benefit thresholds are from CRA pages. The 2026 OAS recovery threshold is $95,323. Compounding and cash-flow figures in the examples are labelled illustrations, including the 5 percent real-return assumption. They are not a forecast. Confirm CRA, Service Canada, and the EI region table before you change work hours.`;

const content = `<div class="container">

    <div class="hook">
        Coast FIRE and Barista FIRE are work-and-savings patterns, not Canadian benefit programs. <span class="highlight">Part-time earnings can still create RRSP room, CPP contributions, and EI hours, and they can also reduce income-tested benefits.</span> The FIRE decisions sit in the <a href="${HUB}">early retirement hub</a>.
    </div>

    <p>CRA says new RRSP room is generally 18 percent of prior-year earned income, up to $33,810 for 2026. The 2026 TFSA dollar limit is $7,000 and does not depend on earnings. CPP contributions generally start above $3,500 of pensionable earnings, up to the 2026 YMPE of $74,600. EI regular benefits need 420 to 700 insurable hours, depending on the regional unemployment rate. CCB and the Canada Groceries and Essentials Benefit are income-tested.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Coast FIRE means the portfolio is large enough that, with no further contributions, compounding could fund a later traditional retirement. You still work to pay today's bills.</li>
            <li>Barista FIRE means you leave full-time work and use part-time earnings to cover part of spending, so the portfolio withdraws less.</li>
            <li>Earned income can restore RRSP room. TFSA room continues either way, if you are eligible.</li>
            <li>Part-time work can help CPP and EI. It can also reduce CCB, the groceries benefit, GIS later, and OAS if income is high.</li>
            <li>Self-employment pays both halves of CPP and does not automatically create EI regular-benefit hours unless you opted into EI special benefits and meet those rules.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: Coast FIRE compounding and Barista FIRE cash-flow illustrations that use CRA's 18 percent RRSP rule, the $3,500 CPP exemption, EI's 420-to-700-hour range, and 2026 income tests for CCB and the groceries benefit.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#defs">What do Coast FIRE and Barista FIRE mean here?</a></li>
            <li><a href="#rrsp">How does part-time work affect RRSP and TFSA room?</a></li>
            <li><a href="#cpp">How do CPP contributions work on lower earnings?</a></li>
            <li><a href="#ei">Does part-time work keep EI eligibility?</a></li>
            <li><a href="#benefits">Which benefits test the extra income?</a></li>
            <li><a href="#examples">Worked Canadian examples</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="defs">What is Coast FIRE, and what is Barista FIRE, in a Canadian plan?</h2>
    <p>Coast FIRE is a savings milestone. The portfolio is already large enough that, if left invested, it could grow to a traditional retirement target without new contributions. Work continues, often with less intensity, to pay current spending. Barista FIRE is a cash-flow pattern. Part-time or flexible work pays some bills, and the portfolio pays the rest, earlier than a full retirement.</p>
    <p>Neither term appears on a CRA or Service Canada page. They are planning labels. The Canadian mechanics are ordinary: earned income, RRSP room, TFSA room, CPP, EI, and income-tested benefits. A plan that ignores those mechanics is a slogan.</p>
    <p>Coast FIRE still needs a retirement spending number, a CPP and OAS start age, and a health-coverage plan. Barista FIRE still needs a withdrawal rule for the portfolio slice. The sequence-risk guide covers why that slice should not all come from equities in a down year.</p>

    <h2 id="rrsp">How does part-time income change RRSP and TFSA room?</h2>
    <p>RRSP room follows earned income. TFSA room does not. <a href="${RRSP}">CRA</a> calculates new RRSP room as unused room, plus the lesser of 18 percent of prior-year earned income and the annual limit, minus the pension adjustment. The 2026 annual limit is $33,810 on <a href="${LIMITS}">the limits table</a>. The 2027 limit is $35,390.</p>
    <p><a href="${TFSA}">CRA's TFSA page</a> says the 2026 dollar limit is $7,000, added on January 1, 2026. Eligibility depends on residence and age, not on having a job. A Coast FIRE household with modest earnings can still fill TFSA room. A year with $20,000 of earned income creates about $3,600 of new RRSP room, before pension adjustments.</p>
    <p>Eighteen percent of $20,000 is $3,600. That arithmetic is the CRA formula, not a contribution recommendation. The notice of assessment is the number that counts.</p>

    <h2 id="cpp">When do CPP contributions start on part-time pay?</h2>
    <p>Generally when pensionable earnings exceed $3,500. <a href="${CPP}">Canada.ca</a> says the minimum is frozen at $3,500. The 2026 ceiling is $74,600. Employees and employers split the contribution. Self-employed people pay both halves. The <a href="${RATES}">CRA rates table</a> shows a 2026 employee rate of 5.95 percent and a maximum employee contribution of $4,230.45. Self-employed maximum is $8,460.90.</p>
    <p>Earnings of $3,500 or less generally produce no CPP contribution and no new pensionable earnings for that year. Earnings of $18,000 produce contributions on $14,500 after the exemption. Those contributions can help the later CPP record, which matters if early retirement already added zero years. The dropout guide covers that record.</p>
    <p>Quebec uses the QPP, with its own rate. This page uses CPP figures for workers outside Quebec.</p>

    <div class="example-box">
        <strong>Example: illustration part-time earnings of $18,000, employee outside Quebec</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration pensionable earnings</span><span>$18,000</span></div>
            <div class="line"><span>Basic exemption</span><span>$3,500</span></div>
            <div class="line"><span>Contributory earnings</span><span>$14,500</span></div>
            <div class="line"><span>2026 employee rate</span><span>5.95%</span></div>
            <div class="line total"><span>Illustration employee CPP contribution</span><span>$862.75</span></div>
        </div>
        <p>$14,500 times 0.0595 is $862.75. The $18,000 is an illustration. The exemption, rate, and ceiling are from CRA and Canada.ca. Employer CPP is extra and is not deducted from the employee's pay.</p>
    </div>

    <h2 id="ei">Can Barista FIRE hours still support an EI claim?</h2>
    <p>Only if the work is insurable and you meet the hours. <a href="${EI}">Canada.ca</a> says you need 420 to 700 hours of insurable employment in the qualifying period, depending on the regional unemployment rate. At 6 percent unemployment or less, the requirement is 700 hours. Above 13 percent, it is 420 hours. The qualifying period is generally the shorter of the last 52 weeks or the period since a prior claim.</p>
    <p>Part-time hours can add up. Twenty hours a week for 40 weeks is 800 hours, which clears even the 700-hour bar. Ten hours a week for 40 weeks is 400 hours, which does not clear 420. Self-employed people are generally outside EI regular benefits unless a special-benefit arrangement applies. Check the current region table for the postal code.</p>
    <p>EI also requires that you lost work through no fault of your own, for regular benefits. Quitting a full-time job to start Barista FIRE is usually a voluntary leaving. That can block regular benefits. Do not assume EI will fund the transition.</p>

    <h2 id="benefits">Which benefits shrink when Barista income rises?</h2>
    <p>Income-tested benefits. <a href="${CCB}">CCB</a> for July 2026 to June 2027 pays up to $8,157 a year per child under 6 and $6,883 per child aged 6 to 17 when 2025 adjusted family net income is under $38,237. Above that, the benefit is reduced. A parent who adds part-time earnings can raise family net income and lower next July's CCB.</p>
    <p><a href="${CGEB_HOME}">The Canada Groceries and Essentials Benefit</a> replaced the GST/HST credit in July 2026. <a href="${CGEB}">The eligibility page</a> is income-tested. For the 2025 base year, a single person with no children must have adjusted family net income under $60,012 to receive anything. Part-time earnings can cross that line.</p>
    <p>Once OAS starts, <a href="${OAS}">recovery tax</a> uses net income. The 2026 threshold is $95,323. Barista income plus RRSP withdrawals can approach that line in later years. GIS is even more tightly income-tested and is usually incompatible with meaningful employment income. Model the benefit year, which often uses last year's tax return.</p>

    <div class="table-wrapper">
        <table>
            <caption>How extra earned income interacts with Canadian rules, pages read December 23, 2026</caption>
            <thead>
                <tr><th>Item</th><th>What part-time earnings can do</th><th>Published figure</th></tr>
            </thead>
            <tbody>
                <tr><td>RRSP room</td><td>Create new room next year</td><td>18% of earned income, max $33,810 for 2026</td></tr>
                <tr><td>TFSA room</td><td>No direct effect</td><td>$7,000 for 2026</td></tr>
                <tr><td>CPP</td><td>Contributions above the exemption</td><td>$3,500 exemption; YMPE $74,600</td></tr>
                <tr><td>EI hours</td><td>Build insurable hours if employed</td><td>420 to 700 hours</td></tr>
                <tr><td>CCB</td><td>Can reduce the benefit</td><td>Phase-out starts above $38,237 AFNI</td></tr>
                <tr><td>Groceries benefit</td><td>Can reduce or end the benefit</td><td>Single, no children: under $60,012 AFNI</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="examples">What do Coast FIRE and Barista FIRE look like with Canadian numbers?</h2>
    <p>They look like a spending number, a portfolio number, and a work number. The growth rate is an illustration assumption, not a forecast.</p>

    <div class="example-box">
        <strong>Example: Coast FIRE illustration, age 40, target $1,000,000 at 60, 5 percent real return</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration portfolio today</span><span>$380,000</span></div>
            <div class="line"><span>Years to 60</span><span>20</span></div>
            <div class="line"><span>Illustration real growth factor, 5% for 20 years</span><span>About 2.65</span></div>
            <div class="line total"><span>Illustration value at 60 with no new contributions</span><span>About $1,008,000</span></div>
        </div>
        <p>1.05 to the power of 20 is about 2.653. Times $380,000 is about $1,008,000. The 5 percent real return and the $1,000,000 target are illustrations. A lower return misses the target. Sequence risk still applies once withdrawals start. Coast FIRE does not mean the person stops working at 40. It means new contributions are no longer required for that illustration target.</p>
    </div>

    <div class="example-box">
        <strong>Example: Barista FIRE illustration, spending $42,000, part-time pay $18,000</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration household spending</span><span>$42,000</span></div>
            <div class="line"><span>Illustration part-time earnings</span><span>$18,000</span></div>
            <div class="line"><span>Illustration CPP employee contribution</span><span>$862.75</span></div>
            <div class="line total"><span>Illustration portfolio withdrawal before tax</span><span>$24,000</span></div>
        </div>
        <p>Spending minus earnings is $24,000 in this sketch, before tax on the earnings and on any RRSP withdrawal. The CPP figure repeats the earlier illustration. Health coverage, if the part-time job has no group plan, is an extra cost from the health-insurance guide. The $42,000 and $18,000 figures are illustrations.</p>
    </div>

    <div class="example-box">
        <strong>Example: RRSP room from illustration $18,000 earned income</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration prior-year earned income</span><span>$18,000</span></div>
            <div class="line"><span>18%</span><span>$3,240</span></div>
            <div class="line"><span>2026 annual RRSP limit</span><span>$33,810</span></div>
            <div class="line total"><span>Illustration new RRSP room, no pension adjustment</span><span>$3,240</span></div>
        </div>
        <p>18 percent of $18,000 is $3,240, which is below the $33,810 cap. A pension adjustment would reduce room. TFSA room of $7,000 for 2026 is separate and does not depend on the $18,000.</p>
    </div>

    <h2 id="decide">When does each pattern fit?</h2>
    <p>Coast FIRE fits when compounding can finish the target and work still pays today's bills. Barista FIRE fits when part-time pay can shrink withdrawals now.</p>
    <div class="table-wrapper">
        <table>
            <caption>Choose the pattern from the cash-flow fact, not from the acronym</caption>
            <thead>
                <tr><th>Fact</th><th>Pattern that fits</th><th>Canadian check</th></tr>
            </thead>
            <tbody>
                <tr><td>Portfolio can compound to the target; spending still needs a paycheque</td><td>Coast FIRE</td><td>Keep CPP contributions if earnings exceed $3,500</td></tr>
                <tr><td>You want to leave full-time work now</td><td>Barista FIRE</td><td>Price health coverage, tax, and benefit tests</td></tr>
                <tr><td>You have children and CCB</td><td>Either, with a benefit model</td><td>AFNI uses last year's return</td></tr>
                <tr><td>Portfolio cannot support even a partial withdrawal</td><td>Neither yet</td><td>Keep saving; do not quit on a slogan</td></tr>
            </tbody>
        </table>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Treating Coast FIRE as permission to stop saving before the compounding math works at a conservative return.</li>
            <li>Quitting and assuming EI will pay. Voluntary leaving usually blocks regular benefits.</li>
            <li>Ignoring health coverage after the group plan ends.</li>
            <li>Forgetting that self-employed CPP is both halves.</li>
            <li>Using a 5 percent real return as if it were promised.</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Write annual spending and the portfolio withdrawal you can live with.</li>
        <li>Estimate part-time earned income and 18 percent RRSP room.</li>
        <li>Check CPP on earnings above $3,500.</li>
        <li>Count EI hours only if the work is insurable employment.</li>
        <li>Model CCB and the groceries benefit on family net income.</li>
        <li>Price health and dental coverage.</li>
        <li>Keep a cash buffer for sequence risk.</li>
    </ul>

    <div class="example-box">
        <strong>Script: before you cut hours</strong>
        <p>"What will earned income be next year? What RRSP room does 18 percent create? Will hours clear the EI regional requirement if I later lose the job? Does the job include health benefits? How will family net income change CCB?" Write the numbers before you resign.</p>
    </div>

    <p>The early-retirement FIRE guide is the broader plan. Coast and Barista FIRE are two ways to change the work side of that plan. A tax professional can price the return. This page does not.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is Coast FIRE a Canadian government program?</h3>
    <p>No. It is a planning label. The Canadian rules that still apply are RRSP, TFSA, CPP, EI, and income-tested benefits.</p>
    <h3>How much RRSP room does part-time work create?</h3>
    <p>Generally 18 percent of prior-year earned income, up to the annual limit. For 2026 that limit is $33,810. A pension adjustment reduces room.</p>
    <h3>Does Barista FIRE income affect TFSA room?</h3>
    <p>No. The 2026 TFSA dollar limit is $7,000 and does not depend on earnings.</p>
    <h3>Do I pay CPP on $3,000 of part-time pay?</h3>
    <p>Generally no. Contributions apply above the $3,500 basic exemption. Confirm with the CRA table for the year.</p>
    <h3>How many hours do I need for EI?</h3>
    <p>Between 420 and 700 insurable hours, depending on the regional unemployment rate. Look up the region for your postal code.</p>
    <h3>Can quitting for Barista FIRE qualify for EI?</h3>
    <p>Usually not for regular benefits. EI requires that you lost work through no fault of your own. Voluntary leaving is a common disqualification.</p>
    <h3>Will part-time work reduce the Canada Child Benefit?</h3>
    <p>It can. CCB for July 2026 to June 2027 is reduced when 2025 adjusted family net income is over $38,237.</p>
    <h3>What replaced the GST credit?</h3>
    <p>The Canada Groceries and Essentials Benefit, as of July 2026. It remains income-tested. A single person with no children needs 2025 AFNI under $60,012 to receive a payment.</p>
    <p>Stopping work early still changes CPP in <a href="/blog/cpp-dropout-years-early-retirement-canada/">CPP dropout years</a>. Withdrawal order is <a href="/blog/sequence-of-returns-risk-early-retirement-canada/">sequence of returns risk</a>. The bridge to the first public pensions is <a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">bridging income before CPP and OAS</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RRSP}">CRA: How contributions affect your RRSP deduction limit</a>, 18 percent rule, reviewed December 23, 2026</li>
        <li><a href="${LIMITS}">CRA: RRSP, TFSA, YMPE limits</a>, 2026 RRSP $33,810, TFSA $7,000, YMPE $74,600, reviewed December 23, 2026</li>
        <li><a href="${TFSA}">CRA: Before you contribute to a TFSA</a>, 2026 limit $7,000, reviewed December 23, 2026</li>
        <li><a href="${CPP}">Canada.ca: CPP contributions</a>, $3,500 minimum, 2026 ceiling $74,600, reviewed December 23, 2026</li>
        <li><a href="${RATES}">CRA: CPP contribution rates</a>, 2026 employee rate 5.95 percent, reviewed December 23, 2026</li>
        <li><a href="${EI}">Canada.ca: EI regular benefits eligibility</a>, 420 to 700 hours, reviewed December 23, 2026</li>
        <li><a href="${CCB}">CRA: Canada Child Benefit amounts</a>, July 2026 to June 2027, reviewed December 23, 2026</li>
        <li><a href="${CGEB_HOME}">CRA: Canada Groceries and Essentials Benefit</a>, replaced the GST/HST credit in July 2026, reviewed December 23, 2026</li>
        <li><a href="${CGEB}">CRA: Canada Groceries and Essentials Benefit eligibility</a>, 2025 base-year threshold $60,012 for a single person with no children, reviewed December 23, 2026</li>
        <li><a href="${OAS}">Canada.ca: OAS recovery tax</a>, 2026 threshold $95,323, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/early-retirement-fire-canada/">Early retirement in Canada</a></li>
        <li><a href="/blog/cpp-dropout-years-early-retirement-canada/">CPP dropout years</a></li>
        <li><a href="/blog/sequence-of-returns-risk-early-retirement-canada/">Sequence of returns risk</a></li>
        <li><a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">Bridging income before CPP and OAS</a></li>
        <li><a href="/blog/health-insurance-early-retirement-canada/">Health insurance in early retirement</a></li>
        <li><a href="/blog/rrsp-deduction-limit-explained/">RRSP deduction limit</a></li>
        <li><a href="/blog/canada-child-benefit-optimization-canada/">Canada Child Benefit</a></li>
        <li><a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The acronym is optional. The tax and benefit math is not.</strong></p>
        <p>The Canadian Retirement Guide covers how work, CPP, and withdrawals fit together before a full retirement. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const coastFireAndBaristaFireCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'early-retirement',
  slug: 'coast-fire-and-barista-fire-canada',
  title: 'Coast FIRE and Barista FIRE in Canada',
  excerpt:
    'Coast FIRE stops new contributions once compounding can finish the job. Barista FIRE uses part-time pay. RRSP room is 18 percent of earned income.',
  content,
});
