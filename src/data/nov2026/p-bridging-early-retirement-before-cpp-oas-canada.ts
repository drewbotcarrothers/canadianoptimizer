import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/retirement/early-retirement/';
const OAS_ELIG = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html';
const OAS_START = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html';
const OAS_PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html';
const OAS_REC = 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html';
const CPP_START = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html';
const CPP_AMT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const TFSA = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';

const disclaimer = `General education, not tax or pension advice. OAS eligibility, the 40-year full-pension rule, October to December 2026 payment amounts, and recovery-tax thresholds are from Canada.ca pages read December 23, 2026. The 2026 OAS recovery threshold of $95,323 is from the recovery-tax table and the CRA indexation chart dated 2026-12-14. CPP start-age adjustments and the January 2026 maximum are from Canada.ca. TFSA and RRSP limits are from the CRA limits table. Bridge-table dollars are labelled illustrations. Workplace bridge benefits vary by plan. Confirm Service Canada, the CRA, and the pension administrator before you set a withdrawal order.`;

const content = `<div class="container">

    <div class="hook">
        The years between the last paycheque and the first public pension are a cash-flow problem with a tax overlay. <span class="highlight">CPP can start at 60. OAS cannot start before 65. A full OAS pension generally needs 40 years of Canadian residence after 18.</span> The bridge sits in the <a href="${HUB}">early retirement hub</a>.
    </div>

    <p>Canada.ca says OAS requires age 65, and a full pension generally needs 40 years of residence after 18. Partial OAS is years divided by 40, with a 10-year minimum if you live in Canada. For 2026 income, the OAS recovery tax starts at $95,323. CPP can start at 60 with a 36 percent reduction. The bridge is funded from non-registered savings, TFSA, RRSP, or a workplace pension, in an order that fits the tax year.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Age 55 to 59 has no CPP and no OAS. The portfolio, a workplace pension, or work has to pay.</li>
            <li>Age 60 to 64 can include CPP, reduced, and still no OAS.</li>
            <li>OAS at 65 depends on residence. Forty years after 18 is the usual full-pension test. Ten years is the minimum while living in Canada.</li>
            <li>RRSP withdrawals are taxable and count toward OAS recovery once OAS has started. TFSA withdrawals are not income.</li>
            <li>The 2026 TFSA dollar limit is $7,000. The 2026 RRSP dollar limit is $33,810. Room is personal.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: A labelled 10-year bridge from 55 to 65 that sequences non-registered, TFSA, RRSP, and a workplace pension beside the OAS 40-year rule and the 2026 recovery-tax threshold of $95,323.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#gap">What years does the bridge cover?</a></li>
            <li><a href="#oas">What are the OAS residence and recovery rules?</a></li>
            <li><a href="#order">Which account should fund which year?</a></li>
            <li><a href="#tax">How do brackets and credits change the order?</a></li>
            <li><a href="#table">A 10-year illustration table</a></li>
            <li><a href="#db">Where does a workplace pension fit?</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="gap">Which years have to be bridged?</h2>
    <p>Every year after work stops and before the income you counted on starts. <a href="${CPP_START}">CPP</a> can start at 60. <a href="${OAS_ELIG}">OAS</a> requires age 65. A retirement at 55 therefore has a five-year window with neither pension, then a five-year window that can include CPP but not OAS, then OAS.</p>
    <p>A workplace defined-benefit pension may start at 55, 60, or 65, with or without a bridge benefit. Read the plan booklet. A bridge benefit that ends at 65 is designed for the OAS start, not for a retirement at 52.</p>
    <p><a href="${CPP_AMT}">CPP amounts</a> depend on the record. The January 2026 maximum at 65 is $1,507.65 a month. Do not put the maximum in the bridge unless Service Canada says that is your estimate.</p>

    <h2 id="oas">How do OAS residence and recovery tax affect the bridge?</h2>
    <p>Residence sets the size of OAS. Income sets whether you keep it. <a href="${OAS_START}">Canada.ca</a> says a partial pension is years in Canada after 18, divided by 40. Twenty years is 50 percent. While living in Canada, 10 years is the minimum. Living outside Canada, 20 years is the minimum. Once a partial pension starts, later residence does not increase it.</p>
    <p><a href="${OAS_PAY}">October to December 2026</a> full OAS is up to $762.50 a month from 65 to 74, and up to $838.75 from 75. The payments page says not to use those maximums if you have 10 to 40 years of residence.</p>
    <p><a href="${OAS_REC}">The recovery-tax page</a> shows a 2026 income-year threshold of $95,323, with recovery of 15 percent of income above the threshold. The <a href="${INDEX}">CRA indexation chart</a>, dated December 14, 2026, prints the same $95,323 for 2026 and $97,801 for 2027. Recovery for 2026 income is collected from July 2027 to June 2028. A large RRSP withdrawal at 66 can trigger recovery. A TFSA withdrawal does not add to net income.</p>

    <div class="table-wrapper">
        <table>
            <caption>Public pensions on the bridge, pages read December 23, 2026</caption>
            <thead>
                <tr><th>Age</th><th>CPP</th><th>OAS</th></tr>
            </thead>
            <tbody>
                <tr><td>55 to 59</td><td>Not available</td><td>Not available</td></tr>
                <tr><td>60 to 64</td><td>Available, reduced 0.6% per month before 65</td><td>Not available</td></tr>
                <tr class="highlight-row"><td>65 to 70</td><td>Available; deferral adds 0.7% per month after 65</td><td>Available; full pension generally needs 40 years after 18</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="order">Which account should fund the bridge?</h2>
    <p>The account that produces the tax result you want for that year. Non-registered withdrawals can be partly return of capital and partly capital gains. TFSA withdrawals are tax-free and restore room the next January 1. RRSP withdrawals are fully taxable and do not restore room. A workplace pension is taxable pension income, and some of it may be splittable at 65.</p>
    <p>A common illustration order is: cash and non-registered first if gains are modest, TFSA when you need tax-free cash, and RRSP in years when your bracket is low. That order is not a rule. If RRSP withdrawals in a low-income year reduce a later RRIF minimum and later OAS recovery, melting the RRSP early can win. If a withdrawal would erase GIS later, it can lose. GIS is income-tested and requires OAS, so it is a post-65 issue, but the RRSP withdrawals that set later income can start earlier.</p>
    <p><a href="${TFSA}">CRA's limits table</a> lists a 2026 TFSA dollar limit of $7,000 and a 2027 limit of $7,500. <a href="${RRSP}">The RRSP deduction-limit page</a> says new room is generally 18 percent of prior-year earned income, up to the annual limit, which is $33,810 for 2026. Bridge years with no earned income generally create no new RRSP room.</p>

    <h2 id="tax">How do brackets and credits change a bridge withdrawal?</h2>
    <p>Each taxable dollar stacks on other taxable income. <a href="${RATES}">The CRA 2026 federal rates page</a> taxes income from $0 to $58,523 at 14 percent, then 20.5 percent, 26 percent, 29 percent, and 33 percent. Provincial tax sits on top. This page does not reprint every provincial bracket. Use the province of residence for the year.</p>
    <p>The basic personal amount for 2026 is up to $16,452 on that chart, with a smaller amount at high income. A bridge year with only a modest RRSP withdrawal can be lightly taxed. A bridge year that also includes a pension, consulting income, or a large RRSP withdrawal can jump a bracket. Spreading RRSP withdrawals across several low years is the usual reason to start them before 65.</p>
    <p>Age 65 adds the age amount and pension-income splitting for eligible pension income. CPP is not eligible for splitting. RRIF income at 65 can be. That is one reason some people convert part of an RRSP at 65 even if they do not need the cash. The conversion deadline remains the year you turn 71.</p>

    <h2 id="table">What does a 10-year illustration bridge look like?</h2>
    <p>It looks like a spending target, then a source for each year. The table is an illustration for a single person retiring at 55 with no workplace pension. It is not a recommended withdrawal plan.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration bridge from 55 to 65. Spending $46,000 a year. Not a personal plan.</caption>
            <thead>
                <tr><th>Age</th><th>Public pension in this illustration</th><th>Illustration source of the $46,000</th><th>Tax note</th></tr>
            </thead>
            <tbody>
                <tr><td>55</td><td>None</td><td>$20,000 non-registered, $16,000 TFSA, $10,000 RRSP</td><td>RRSP slice is taxable</td></tr>
                <tr><td>56</td><td>None</td><td>$18,000 non-registered, $16,000 TFSA, $12,000 RRSP</td><td>Low-bracket RRSP melt</td></tr>
                <tr><td>57</td><td>None</td><td>$16,000 non-registered, $16,000 TFSA, $14,000 RRSP</td><td>Same</td></tr>
                <tr><td>58</td><td>None</td><td>$14,000 non-registered, $16,000 TFSA, $16,000 RRSP</td><td>Same</td></tr>
                <tr><td>59</td><td>None</td><td>$12,000 non-registered, $16,000 TFSA, $18,000 RRSP</td><td>Same</td></tr>
                <tr><td>60</td><td>CPP optional, not taken here</td><td>$10,000 non-registered, $16,000 TFSA, $20,000 RRSP</td><td>CPP still delayed</td></tr>
                <tr><td>61</td><td>CPP optional, not taken here</td><td>$8,000 non-registered, $16,000 TFSA, $22,000 RRSP</td><td>Same</td></tr>
                <tr><td>62</td><td>CPP optional, not taken here</td><td>$6,000 non-registered, $16,000 TFSA, $24,000 RRSP</td><td>Same</td></tr>
                <tr><td>63</td><td>CPP optional, not taken here</td><td>$4,000 non-registered, $16,000 TFSA, $26,000 RRSP</td><td>Same</td></tr>
                <tr><td>64</td><td>CPP optional, not taken here</td><td>$2,000 non-registered, $16,000 TFSA, $28,000 RRSP</td><td>Last year before OAS</td></tr>
                <tr class="highlight-row"><td>65</td><td>OAS can start; CPP can start or continue</td><td>Pensions first, then TFSA or RRIF as needed</td><td>OAS recovery tested on net income</td></tr>
            </tbody>
        </table>
    </div>
    <p>The $46,000 spending and the account slices are illustrations. The public-pension availability is from Canada.ca. This illustration delays CPP to 65. A different household might start CPP at 60 and shrink the RRSP slice. TFSA room is not infinite. The 2026 annual limit is $7,000, plus unused room and prior withdrawals.</p>

    <div class="example-box">
        <strong>Example: illustration RRSP withdrawal of $20,000 at age 60, no other income</strong>
        <div class="example-calculation">
            <div class="line"><span>Illustration RRSP withdrawal</span><span>$20,000</span></div>
            <div class="line"><span>2026 maximum basic personal amount</span><span>$16,452</span></div>
            <div class="line total"><span>Illustration income above that amount</span><span>$3,548</span></div>
        </div>
        <p>The $20,000 is an illustration. The $16,452 is the 2026 maximum basic personal amount on the CRA chart. Provincial credits differ. This sketch shows why a modest RRSP withdrawal in a no-salary year can be lightly taxed. It is not a tax calculation.</p>
    </div>

    <h2 id="db">How does a workplace pension change the bridge?</h2>
    <p>It can fill part of the spending, and it can remove the low-bracket room that made RRSP melting attractive. A defined-benefit pension that starts at 55 is taxable. If it already fills the basic personal amount, extra RRSP withdrawals stack on top. In that case TFSA and non-registered money may fund the rest of the bridge, and the RRSP can wait.</p>
    <p>Some plans pay a bridge benefit from 55 or 60 until 65. Confirm whether the bridge is included in the lifetime pension or is extra. Confirm indexing. A non-indexed bridge loses purchasing power across a 10-year gap.</p>
    <p>Locked-in accounts have unlocking rules that differ by province. This page does not restate those rules. Read the provincial pension regulator before you assume a LIRA can fund age 56.</p>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Spending the TFSA first every year and leaving a large RRSP to be withdrawn beside OAS.</li>
            <li>Starting CPP at 60 without pricing the 36 percent permanent reduction.</li>
            <li>Assuming 40 years of residence if you immigrated as an adult.</li>
            <li>Ignoring the 2026 recovery threshold of $95,323 once OAS starts.</li>
            <li>Forgetting that RRSP room generally stops growing when earned income stops.</li>
        </ul>
    </div>

    <ol>
        <li>List spending from the retirement age to 65, then from 65 onward.</li>
        <li>Confirm OAS residence years after 18.</li>
        <li>Get CPP estimates at 60, 65, and 70 from Service Canada.</li>
        <li>Read the workplace pension booklet for start ages and bridge benefits.</li>
        <li>Map taxable income in each bridge year before you pick the RRSP slice.</li>
        <li>Keep TFSA withdrawals for years when taxable income would otherwise spike.</li>
        <li>Revisit at 60, 65, and 71.</li>
    </ol>

    <ul class="checklist">
        <li>Bridge years listed with a dollar need.</li>
        <li>Account balances listed by tax type.</li>
        <li>OAS residence years confirmed.</li>
        <li>CPP start age chosen on purpose.</li>
        <li>Workplace pension start age confirmed in writing.</li>
        <li>2026 recovery threshold noted for years after 65.</li>
    </ul>

    <p>A bridge year with consulting income, rental income, or a severance payment is a different tax year from a bridge year with only withdrawals. Stack every taxable source before you choose the RRSP slice. If the household has two adults, run each person's brackets, because OAS recovery and the basic personal amount are individual. Quebec residents also file with Revenu Québec, and QPP replaces CPP. The early-retirement FIRE guide covers the same bridge at a higher level. The sequence-risk guide covers which dollars should be in cash. Health coverage after the group plan ends is a separate cost, covered in the health-insurance guide. A tax professional should price the actual return.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can I get OAS at 60?</h3>
    <p>No. OAS starts at 65. You can defer it to 70. CPP can start at 60.</p>
    <h3>How many years in Canada do I need for full OAS?</h3>
    <p>Generally 40 years after age 18. A partial pension is years divided by 40. Living in Canada, 10 years is the minimum to receive any OAS.</p>
    <h3>What is the OAS clawback threshold for 2026 income?</h3>
    <p>The recovery-tax table and the CRA indexation chart both show $95,323 for 2026. Recovery is 15 percent of income above the threshold.</p>
    <h3>Should I withdraw RRSP or TFSA first in the bridge?</h3>
    <p>It depends on the tax year. RRSP withdrawals can fill low brackets before OAS starts. TFSA withdrawals do not add income. A workplace pension can change the answer.</p>
    <h3>Does retiring stop TFSA room?</h3>
    <p>No. TFSA room is not based on earned income. The 2026 dollar limit is $7,000, plus unused room.</p>
    <h3>Does retiring stop RRSP room?</h3>
    <p>New room is generally 18 percent of prior-year earned income, up to the annual limit. A year with no earned income generally creates no new room. Unused room remains.</p>
    <h3>Can a workplace bridge benefit replace OAS?</h3>
    <p>It can replace the cash OAS would have paid, until the plan's end age, often 65. It does not change OAS eligibility. Read the booklet.</p>
    <h3>Is the 10-year table a recommended withdrawal order?</h3>
    <p>No. It is a labelled illustration that shows the years with no public pension and one possible mix of accounts.</p>
    <p>Zero-income years change CPP in <a href="/blog/cpp-dropout-years-early-retirement-canada/">CPP dropout years</a>. OAS residence and deferral sit in <a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a>. Health coverage after a group plan ends is <a href="/blog/health-insurance-early-retirement-canada/">health insurance when you retire early</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${OAS_ELIG}">Canada.ca: OAS eligibility</a>, age 65, 10-year minimum in Canada, reviewed December 23, 2026</li>
        <li><a href="${OAS_START}">Canada.ca: When to start OAS</a>, partial pension years divided by 40, reviewed December 23, 2026</li>
        <li><a href="${OAS_PAY}">Canada.ca: OAS payment amounts</a>, October to December 2026, reviewed December 23, 2026</li>
        <li><a href="${OAS_REC}">Canada.ca: OAS recovery tax</a>, 2026 threshold $95,323, reviewed December 23, 2026</li>
        <li><a href="${INDEX}">CRA: Indexation adjustment</a>, dated December 14, 2026, reviewed December 23, 2026</li>
        <li><a href="${RATES}">CRA: Current year tax rates and income brackets (2026)</a>, 14 percent up to $58,523, reviewed December 23, 2026</li>
        <li><a href="${CPP_START}">Canada.ca: When to start CPP</a>, reviewed December 23, 2026</li>
        <li><a href="${CPP_AMT}">Canada.ca: CPP amount</a>, reviewed December 23, 2026</li>
        <li><a href="${TFSA}">CRA: TFSA, RRSP, YMPE limits</a>, reviewed December 23, 2026</li>
        <li><a href="${RRSP}">CRA: How contributions affect your RRSP deduction limit</a>, 18 percent rule, 2026 limit $33,810, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/early-retirement-fire-canada/">Early retirement in Canada</a></li>
        <li><a href="/blog/cpp-dropout-years-early-retirement-canada/">CPP dropout years</a></li>
        <li><a href="/blog/sequence-of-returns-risk-early-retirement-canada/">Sequence of returns risk</a></li>
        <li><a href="/blog/oas-eligibility-deferral-canada/">OAS eligibility and deferral</a></li>
        <li><a href="/blog/oas-gis-clawback-canada/">OAS recovery tax</a></li>
        <li><a href="/blog/rrsp-meltdown-strategy/">RRSP meltdown strategy</a></li>
        <li><a href="/blog/health-insurance-early-retirement-canada/">Health insurance when you retire early</a></li>
        <li><a href="/blog/tfsa-withdrawal-rules/">TFSA withdrawal rules</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The bridge is a decade of tax years, not a single withdrawal.</strong></p>
        <p>The Canadian Retirement Guide covers CPP and OAS timing, account order, and spending that has to last. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const bridgingEarlyRetirementBeforeCppOasCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'early-retirement',
  slug: 'bridging-early-retirement-before-cpp-oas-canada',
  title: 'Bridging Income Before CPP and OAS Start in Canada',
  excerpt:
    'CPP can start at 60 and OAS at 65. Full OAS generally needs 40 years in Canada. The 2026 recovery tax starts at $95,323 of net world income.',
  content,
});
