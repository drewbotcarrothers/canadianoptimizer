import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/retirement/early-retirement/';
const OHIP = 'https://www.ontario.ca/page/what-ohip-covers';
const ODB = 'https://www.ontario.ca/page/get-coverage-prescription-drugs';
const TDP = 'https://www.ontario.ca/page/get-help-high-prescription-drug-costs';
const MSP = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp';
const MSP_NOT = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-not-covered-by-msp';
const FPC = 'https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/pharmacare-for-bc-residents/who-we-cover/fair-pharmacare-plan';
const RAMQ = 'https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/obtain-information-covered-services';
const RAMQ_DRUG = 'https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance';
const RAMQ_RX = 'https://www.ramq.gouv.qc.ca/en/citizens/prescription-drug-insurance/amount-pay-prescription-drugs';
const AHCIP = 'https://www.alberta.ca/ahcip-what-is-covered';
const METC = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const METC_LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/lines-33099-33199-eligible-medical-expenses-you-claim-on-your-tax-return.html';
const SUN = 'https://www.sunlife.ca/en/choices/leaving-group-benefits/';
const CLHIA = 'https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/2026-G3-Guideline-EN-Public.pdf';

const disclaimer = `General education, not medical, insurance or tax advice. OHIP, Ontario Drug Benefit, Trillium, MSP, Fair PharmaCare, RAMQ, and AHCIP points are from those program pages, read December 23, 2026. RAMQ public-plan deductible and co-insurance figures are for July 1, 2026 to June 30, 2027. Quebec's duty to hold prescription-drug coverage is from RAMQ's prescription-drug page. The 2026 medical-expense ceiling of $2,890 is from the CRA indexation chart dated December 14, 2026. Sun Life's 60-day health conversion window is that insurer's published rule, not a national statute. CLHIA Guideline G3 describes a 31-day life-insurance conversion. Premiums and out-of-pocket costs in the examples are labelled illustrations. Confirm the provincial page, the group booklet, and the conversion deadline before you cancel coverage.`;

const content = `<div class="container">

    <div class="hook">
        Leaving work early often ends the group health plan years before 65, while the provincial plan still leaves drugs, dental, and paramedical care unpaid. <span class="highlight">OHIP, MSP, RAMQ, and AHCIP cover medically necessary physician and hospital care. They do not replace a workplace drug and dental plan.</span> The retirement decisions sit in the <a href="${HUB}">early retirement hub</a>.
    </div>

    <p>OHIP does not cover outpatient prescriptions, routine dental, or eyeglasses. Ontario Drug Benefit generally starts the month after age 65, with a $100 deductible. The 2026 medical expense ceiling is $2,890 or 3 percent of net income, whichever is less. Sun Life publishes a 60-day health conversion window.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Provincial plans continue after you retire if you remain a resident. The gap is drugs, dental, vision, and many paramedical services.</li>
            <li>Ontario Trillium can help under-65 residents whose drug costs are about 4 percent or more of after-tax household income.</li>
            <li>B.C. Fair PharmaCare is income-based. If you do not return the CRA consent form, the deductible is set at $10,000.</li>
            <li>Quebec requires prescription-drug coverage. RAMQ's public plan for adults 18 to 64 uses a monthly deductible of $21.25 and 30 percent co-insurance, July 1, 2026 to June 30, 2027.</li>
            <li>The medical expense credit is not a substitute for insurance. It only recognizes eligible costs above a threshold.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: OHIP, MSP, RAMQ, and AHCIP gaps before 65, set beside Trillium, Fair PharmaCare, RAMQ drug costs, the 2026 medical-expense ceiling of $2,890, and a labelled self-insure versus convert comparison.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#public">What do provincial plans cover before 65?</a></li>
            <li><a href="#drugs">How do public drug plans work?</a></li>
            <li><a href="#convert">What is a group-to-individual conversion?</a></li>
            <li><a href="#metc">How does the medical expense credit work?</a></li>
            <li><a href="#compare">Self-insuring versus private coverage</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="public">What does a provincial health plan still cover if you retire at 55?</h2>
    <p>Medically necessary physician and hospital care, if you remain eligible. The gaps are the services a workplace plan usually paid. <a href="${OHIP}">OHIP</a>, updated November 9, 2026, covers doctor visits, hospital stays, medically necessary lab tests, and some other listed services. It does not cover prescription drugs outside hospital, dental care in a dentist's office, eyeglasses, or most services from non-physicians.</p>
    <p><a href="${MSP}">B.C. MSP</a> pays medically required physician and midwife services, hospital dental surgery, and diagnostic services. <a href="${MSP_NOT}">MSP's not-covered list</a> includes routine dental, routine eye exams for ages 19 to 64, eyeglasses, prescription drugs, and psychologist services. PharmaCare is the drug program, separate from MSP.</p>
    <p><a href="${RAMQ}">RAMQ</a> covers medically necessary medical services from participating professionals. It lists acupuncture, chiropractic, and cosmetic services among non-covered examples. Prescription drugs are a separate RAMQ plan. <a href="${RAMQ_DRUG}">RAMQ's prescription-drug page</a> says everyone who has taken up residence in Quebec permanently must have prescription drug insurance coverage.</p>
    <p><a href="${AHCIP}">AHCIP</a> covers medically necessary physician services and hospital care. Alberta.ca lists prescription drugs provided in non-hospital settings, routine dental care, and eyeglasses among services not covered. Partial optometry coverage applies to children 18 and under and seniors 65 and over, not to a 55-year-old retiree without a listed medical condition.</p>

    <div class="table-wrapper">
        <table>
            <caption>Public plans after early retirement: what stays, what usually does not, pages read December 23, 2026</caption>
            <thead>
                <tr><th>Plan</th><th>Still covered if eligible</th><th>Usually not covered</th></tr>
            </thead>
            <tbody>
                <tr><td>OHIP</td><td>Doctors, hospitals, medically necessary labs</td><td>Outpatient drugs, routine dental, glasses</td></tr>
                <tr><td>B.C. MSP</td><td>Physician and midwife care, hospital dental surgery</td><td>Drugs, routine dental, most adult eye exams</td></tr>
                <tr><td>RAMQ health</td><td>Medically necessary physician care</td><td>Many paramedical services; drugs are a separate plan</td></tr>
                <tr><td>AHCIP</td><td>Physician and hospital care</td><td>Drugs, dental, vision for most adults 19 to 64</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="drugs">Which public drug plan applies before and after 65?</h2>
    <p>It depends on the province, age, and income. In Ontario, <a href="${ODB}">ODB</a> generally starts the first day of the month after you turn 65. Seniors who do not qualify for a lower co-payment pay the first $100 of drug costs in the program year and up to $6.11 per prescription after that. The program year runs August 1 to July 31. Under 65, <a href="${TDP}">Trillium</a> is the high-cost path: apply if you spend about 4 percent or more of after-tax household income on prescription drugs, and you do not already have 100 percent private coverage. After the deductible, Trillium co-payment is up to $2.</p>
    <p><a href="${FPC}">Fair PharmaCare</a>, updated December 14, 2026, is B.C.'s income-based plan. Families pay a deductible, then PharmaCare pays 70 percent of eligible costs, or 75 percent if a family member was born before 1940, until the family maximum. Coverage uses income from two years prior. Missing the CRA consent form sets the deductible at $10,000.</p>
    <p><a href="${RAMQ_RX}">RAMQ's drug page</a> says that from July 1, 2026 to June 30, 2027, adults 18 to 64 on the public plan generally pay a monthly deductible of $21.25, then 30 percent co-insurance, until the monthly maximum. A $60 illustration prescription on that page leaves the person paying $32.88. People 65 or over receiving 94 percent or more of the maximum GIS can have drugs free of charge under the public plan.</p>
    <p>Alberta's non-group and seniors programs were not re-priced on this page. Read alberta.ca for the current premium and deductible before you cancel a group plan. The provincial drug-plan guide on this site is the wider map.</p>

    <h2 id="convert">How long do you have to convert group health coverage?</h2>
    <p>The deadline is in the group contract and the insurer's conversion offer. It is not one national statute. <a href="${SUN}">Sun Life</a> says you must apply for Health Coverage Choice within 60 days of when workplace coverage ends, with no medical exam and no health questions, if you meet its age and provincial-plan conditions. Sun Life also publishes 31 days for guaranteed life conversion.</p>
    <p><a href="${CLHIA}">CLHIA Guideline G3 (2026)</a> says that outside Quebec, group life conversion should be available without evidence of insurability, up to the least of the terminated amount, the amount not replaced, and $200,000, with application within 31 days, and generally before age 65. G3 is a life-insurance guideline. Health and dental conversion terms are product-specific. Read the booklet the week coverage ends, not the month after.</p>
    <p>Conversion premiums are individual rates. They are often higher than the employee share of a group plan. The trade is guaranteed issue: no medical underwriting if you apply inside the window. Miss the window and a new individual plan can exclude conditions or decline you.</p>

    <h2 id="metc">What does the medical expense tax credit actually refund?</h2>
    <p>A non-refundable credit on eligible costs above a threshold. <a href="${METC}">The CRA indexation chart</a> lists the 2026 medical expense tax credit ceiling, 3 percent of net income, as $2,890. The 2027 ceiling is $2,966. You claim the lesser of 3 percent of net income or that ceiling, then the credit applies to eligible expenses above that amount. <a href="${METC_LINE}">The line 33099 page</a> still shows the 2025 claim steps and the $2,834 ceiling for 2025 expenses. Use the year that matches the return you are filing.</p>
    <p>Private health-plan premiums can be eligible medical expenses if they meet the CRA definition of a private health services plan. Provincial plan premiums are not eligible. Reimbursed costs are not eligible. A credit at the lowest federal rate is not a dollar-for-dollar refund. Insurance still has to pay the bill if the bill is large.</p>

    <div class="example-box">
        <strong>Example: illustration 2026 medical costs, net income $50,000</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration eligible unreimbursed costs</span><span>$4,000</span></div>
            <div class="line"><span>3% of $50,000</span><span>$1,500</span></div>
            <div class="line"><span>2026 ceiling</span><span>$2,890</span></div>
            <div class="line"><span>Threshold: lesser of 3% or ceiling</span><span>$1,500</span></div>
            <div class="line total"><span>Amount above the threshold</span><span>$2,500</span></div>
        </div>
        <p>The $4,000 and $50,000 figures are illustrations. The $2,890 ceiling is the CRA 2026 figure. Because 3 percent of $50,000 is $1,500, that smaller number is the threshold. The credit is a percentage of $2,500, not a refund of $4,000. Provincial credits may add more. This is not a tax calculation for a real return.</p>
    </div>

    <h2 id="compare">Should you self-insure or buy private coverage?</h2>
    <p>Self-insure only the bills you can pay from cash without selling investments in a bad market. Buy or convert coverage for the bills that would break the retirement plan: specialty drugs, dental surgery, or a year of physiotherapy. Provincial hospital care is not the gap. The gap is everything the group plan used to pay.</p>

    <div class="example-box">
        <strong>Example: illustration year, retiree age 57, Ontario, no group plan</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration dental and paramedical costs</span><span>$2,400</span></div>
            <div class="line"><span>Illustration prescription costs</span><span>$1,800</span></div>
            <div class="line"><span>Illustration converted-plan premium</span><span>$3,600</span></div>
            <div class="line total"><span>Illustration cash cost if self-insuring</span><span>$4,200</span></div>
        </div>
        <p>All dollars are illustrations. Self-insuring costs $4,200 in this sketch. A converted plan costs $3,600 plus any co-pays the contract leaves you. If a single drug could cost $12,000, the illustration cash cost is no longer the risk. Price the worst year, not the average year. Trillium may reduce the drug line if costs reach about 4 percent of after-tax household income.</p>
    </div>

    <div class="table-wrapper">
        <table>
            <caption>Choose coverage from the bill you cannot absorb</caption>
            <thead>
                <tr><th>Situation</th><th>Likely path</th><th>What you give up</th></tr>
            </thead>
            <tbody>
                <tr><td>Healthy, cash reserve, low drug use</td><td>Public plan plus cash for dental and glasses</td><td>Protection against a sudden specialty-drug year</td></tr>
                <tr class="highlight-row"><td>Group plan ending, ongoing prescriptions</td><td>Convert inside the insurer's window</td><td>A higher individual premium</td></tr>
                <tr><td>Under 65 in Ontario, high drug costs</td><td>Apply for Trillium</td><td>The deductible, about 4% of after-tax income</td></tr>
                <tr><td>Quebec resident</td><td>Keep drug coverage, public or private</td><td>The legal duty does not disappear at retirement</td></tr>
            </tbody>
        </table>
    </div>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Assuming OHIP pays prescriptions after you leave work. It does not, outside hospital, until ODB or another program applies.</li>
            <li>Missing a 31-day or 60-day conversion window.</li>
            <li>Treating the medical expense credit as insurance.</li>
            <li>Letting Fair PharmaCare default to a $10,000 deductible by skipping the consent form.</li>
            <li>Travelling outside the province without travel medical coverage. Provincial plans pay little abroad.</li>
        </ul>
    </div>

    <ol>
        <li>Get the group-plan end date in writing.</li>
        <li>Ask for the conversion package before the last day of work.</li>
        <li>List every prescription and the annual cost.</li>
        <li>Register for the provincial drug plan that matches age and income.</li>
        <li>Price dental and paramedical costs for a full year.</li>
        <li>Keep receipts for the medical expense credit.</li>
        <li>Revisit at 65, when ODB or seniors programs may start.</li>
    </ol>

    <ul class="checklist">
        <li>Provincial health card still valid.</li>
        <li>Conversion deadline calendared.</li>
        <li>Drug plan identified: Trillium, Fair PharmaCare, RAMQ, or Alberta equivalent.</li>
        <li>Cash reserve sized for the deductible and co-pays.</li>
        <li>Travel medical plan in place before a trip.</li>
    </ul>

    <div class="example-box">
        <strong>Script: last week of work</strong>
        <p>"On what date does group health end? What is the conversion deadline, and is it 31 or 60 days? Is conversion guaranteed issue? What premium applies at my age? Which drugs are covered?" Write the answers before you decline conversion.</p>
    </div>

    <p>Keep a folder with the group booklet, the conversion offer, pharmacy receipts, and the provincial drug-plan confirmation. A denied conversion or a missed Trillium deadline is easier to fix with dates in writing. The bridging guide covers cash flow. This page covers the health bill inside that cash flow. Snowbird absence rules are a separate guide if you leave the province for months. A licensed advisor can compare conversion quotes. This page does not recommend an insurer.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does OHIP cover prescriptions if I retire at 58?</h3>
    <p>Not for drugs prescribed outside hospital. ODB generally starts after you turn 65. Before that, Trillium or private coverage is the usual path.</p>
    <h3>When does Ontario Drug Benefit start?</h3>
    <p>The first day of the month after you turn 65. Seniors who do not qualify for the co-payment program pay a $100 deductible and up to $6.11 per prescription.</p>
    <h3>What is the Trillium deductible?</h3>
    <p>Usually about 4 percent of after-tax household income. After the deductible, you pay up to $2 per eligible prescription.</p>
    <h3>What does Fair PharmaCare pay?</h3>
    <p>After the family deductible, 70 percent of eligible costs, or 75 percent if a family member was born before 1940, until the family maximum. Then it pays 100 percent.</p>
    <h3>Do I have 60 days to convert group health coverage?</h3>
    <p>Sun Life publishes 60 days for its health conversion. Other insurers set their own windows. CLHIA's life-conversion guideline uses 31 days. Read your booklet.</p>
    <h3>What is the 2026 medical expense threshold?</h3>
    <p>The lesser of 3 percent of net income or $2,890, on the CRA indexation chart. The line 33099 page still shows $2,834 for 2025 claims.</p>
    <h3>Does RAMQ replace private drug insurance in Quebec?</h3>
    <p>The public plan is the fallback if you have no private plan. Adults 18 to 64 generally pay a $21.25 monthly deductible and 30 percent co-insurance from July 1, 2026 to June 30, 2027.</p>
    <h3>Can I rely on the tax credit instead of insurance?</h3>
    <p>No. The credit recognizes part of eligible costs above a threshold. It does not pay a large drug bill when the pharmacy asks for payment.</p>
    <p>Public drug plans by province are <a href="/blog/provincial-drug-plans-canada/">provincial drug plans</a>. Private top-up is <a href="/blog/private-health-dental-insurance-canada/">private health and dental insurance</a>. The cash bridge those premiums sit inside is <a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">bridging income before CPP and OAS</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OHIP}">ontario.ca: What OHIP covers</a>, updated November 9, 2026, reviewed December 23, 2026</li>
        <li><a href="${ODB}">ontario.ca: Get coverage for prescription drugs</a>, ODB deductible $100 and co-payment up to $6.11, reviewed December 23, 2026</li>
        <li><a href="${TDP}">ontario.ca: Trillium Drug Program</a>, about 4 percent deductible, co-payment up to $2, reviewed December 23, 2026</li>
        <li><a href="${MSP}">gov.bc.ca: Services covered by MSP</a>, reviewed December 23, 2026</li>
        <li><a href="${MSP_NOT}">gov.bc.ca: Services not covered by MSP</a>, reviewed December 23, 2026</li>
        <li><a href="${FPC}">gov.bc.ca: Fair PharmaCare</a>, updated December 14, 2026, reviewed December 23, 2026</li>
        <li><a href="${RAMQ}">RAMQ: Covered services</a>, reviewed December 23, 2026</li>
        <li><a href="${RAMQ_DRUG}">RAMQ: Prescription drug insurance</a>, compulsory coverage for permanent residents, reviewed December 23, 2026</li>
        <li><a href="${RAMQ_RX}">RAMQ: Amount to pay for prescription drugs</a>, July 1, 2026 to June 30, 2027, reviewed December 23, 2026</li>
        <li><a href="${AHCIP}">Alberta.ca: AHCIP what is covered</a>, reviewed December 23, 2026</li>
        <li><a href="${METC}">CRA: Indexation adjustment</a>, 2026 METC ceiling $2,890, dated December 14, 2026, reviewed December 23, 2026</li>
        <li><a href="${METC_LINE}">CRA: Lines 33099 and 33199</a>, 2025 claim steps, reviewed December 23, 2026</li>
        <li><a href="${SUN}">Sun Life: Continue coverage after leaving group benefits</a>, 60-day health window, reviewed December 23, 2026</li>
        <li><a href="${CLHIA}">CLHIA Guideline G3, 2026</a>, life conversion 31 days and $200,000, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/provincial-drug-plans-canada/">Provincial drug plans</a></li>
        <li><a href="/blog/private-health-dental-insurance-canada/">Private health and dental insurance</a></li>
        <li><a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">Bridging income before CPP and OAS</a></li>
        <li><a href="/blog/early-retirement-fire-canada/">Early retirement in Canada</a></li>
        <li><a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird health coverage absence rules</a></li>
        <li><a href="/blog/healthcare-costs-retirement/">Healthcare costs in retirement</a></li>
        <li><a href="/blog/national-pharmacare-canada/">National pharmacare</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The provincial card stays. The group plan often does not.</strong></p>
        <p>The Canadian Retirement Guide covers healthcare costs beside CPP, OAS, and withdrawal order. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const healthInsuranceEarlyRetirementCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'early-retirement',
  slug: 'health-insurance-early-retirement-canada',
  title: 'Health Insurance When You Retire Early in Canada',
  excerpt:
    'OHIP, MSP, RAMQ and AHCIP still cover medically necessary care after early retirement. Drugs and dental usually do not. Watch the conversion window.',
  content,
});
