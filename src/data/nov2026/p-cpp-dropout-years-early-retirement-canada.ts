import { batchFooter, batchPost } from './types';

const D = '2026-12-23';
const HUB = '/category/retirement/early-retirement/';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const CONTRIB = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html';
const START = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/when-start.html';
const CHILD = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/child-rearing.html';
const ANNUAL = 'https://www.canada.ca/en/employment-social-development/programs/pensions/reports/annual-2018.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';

const disclaimer = `General education, not pension or tax advice. Dropout, child-rearing, disability, and start-age rules are from Canada.ca pages read December 23, 2026, including the January 2026 maximum of $1,507.65 and the July 2026 average of $858.34. The 17 percent general drop-out and the eight-year maximum are from the CPP annual report wording on Canada.ca. The 2026 YMPE of $74,600 and the $3,500 basic exemption are from the CRA rates table. Worked pensions use labelled illustration amounts, not a Service Canada estimate. Quebec workers deal with the QPP. Confirm My Service Canada Account before you treat a maximum as your pension.`;

const content = `<div class="container">

    <div class="hook">
        Retiring at 50 does not start CPP, and it does add zero-earning years to the record. <span class="highlight">Service Canada can drop up to 8 years of lowest earnings from the base CPP. Starting at 60 cuts the pension by 36 percent. Waiting until 70 adds 42 percent.</span> The bridge years sit in the <a href="${HUB}">early retirement hub</a>.
    </div>

    <p>Canada.ca says the CPP contributory period starts at 18 and ends when the pension starts, you turn 70, or you die. The base calculation can exclude up to 8 years of lowest earnings. Starting before 65 reduces the pension by 0.6 percent a month, 36 percent at 60. Starting after 65 increases it by 0.7 percent a month, 42 percent at 70.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Zero-income years after you stop work count as low earnings unless a drop-out or exclusion removes them.</li>
            <li>The general drop-out is up to 17 percent of the contributory period, representing a maximum of 8 years, on the CPP annual-report wording.</li>
            <li>Child-rearing drop-out and disability months are separate protections. Child-rearing must be requested. Disability months are applied from information Service Canada already has.</li>
            <li>CPP cannot start before 60. OAS cannot start before 65. Retiring at 50 creates a 10-year gap before the earliest CPP cheque.</li>
            <li>The January 2026 maximum at 65 is $1,507.65 a month. The July 2026 average is $858.34. Neither is your number.</li>
        </ul>
    </div>

    <p class="did-you-know" data-info-gain>What this page adds: The 17 percent drop-out, the 8-year cap, and the 0.6 percent and 0.7 percent start-age adjustments, set beside labelled CPP illustrations for retiring at 50, 55, and 60.</p>

    <nav aria-label="On this page">
        <strong>On this page</strong>
        <ul>
            <li><a href="#period">What is the contributory period?</a></li>
            <li><a href="#dropout">How does the 17 percent drop-out work?</a></li>
            <li><a href="#child">What do child-rearing and disability do?</a></li>
            <li><a href="#age">How do ages 60, 65, and 70 change the cheque?</a></li>
            <li><a href="#examples">Retiring at 50, 55, or 60</a></li>
            <li><a href="#enhance">Base versus enhanced CPP</a></li>
            <li><a href="#faq">Frequently asked questions</a></li>
        </ul>
    </nav>

    <h2 id="period">What years count toward CPP if you retire early?</h2>
    <p>The years from 18 until the pension starts, with later endpoints at 70 or death. <a href="${CONTRIB}">Canada.ca's contributions page</a> says the base contributory period begins at 18, or January 1, 1966, whichever is later. It ends when you start the retirement pension, turn 70, or die, whichever happens first. Periods of zero or low earnings are considered. A certain number of lowest years may be dropped under the general drop-out. Child-rearing and disability periods are also taken into account.</p>
    <p>You generally contribute if you are over 18, work outside Quebec, and earn more than $3,500. The 2026 earnings ceiling on that page is $74,600. The <a href="${RATES}">CRA rates table</a> shows the same 2026 YMPE, a $3,500 basic exemption, and a 5.95 percent employee rate. Quebec uses the QPP. This page does not restate QPP amounts.</p>
    <p>If you retire at 50 and do not start CPP until 65, the years from 50 to 65 are still inside a contributory period that runs to the start date, unless you start earlier. Those years are zeros unless you have other pensionable earnings. The drop-out is what stops some of those zeros from crushing the average.</p>

    <h2 id="dropout">How does the 17 percent drop-out rule work?</h2>
    <p>It removes a slice of the lowest-earning months from the base calculation. <a href="${AMOUNT}">Canada.ca's amount page</a> says that if you have years of low or no earnings, Service Canada can exclude up to 8 years of your lowest earnings when calculating the base component. The enhanced component uses your best 40 years of earnings instead.</p>
    <p><a href="${ANNUAL}">The CPP annual report for 2017 to 2018</a> states the general drop-out as up to 17 percent of a person's contributory period with the lowest earnings, representing a maximum of 8 years. The consumer page a reader should use for "up to 8 years" is the amount page. The 17 percent figure is the statutory-style description in the annual report.</p>
    <p>The drop-out is automatic. You do not apply for the general drop-out. Service Canada applies it when it calculates the pension. You cannot pick which years go. The calculation picks the months that produce the better result.</p>
    <p>A longer contributory period can support a larger drop-out, up to the 8-year cap. Starting CPP at 60 shortens the period compared with starting at 65, so the 17 percent slice is smaller. That is one reason an early CPP start and an early retirement are different decisions. You can retire at 55 and still wait until 65 to start CPP.</p>

    <div class="table-wrapper">
        <table>
            <caption>Illustration of contributory months and a 17 percent slice. Service Canada rounds inside its own calculation. Not a personal estimate.</caption>
            <thead>
                <tr><th>CPP start age</th><th>Illustration months from 18</th><th>17 percent of those months</th><th>Cap described by Canada.ca</th></tr>
            </thead>
            <tbody>
                <tr><td>60</td><td>504</td><td>About 86 months</td><td>Up to 8 years</td></tr>
                <tr><td>65</td><td>564</td><td>About 96 months</td><td>Up to 8 years</td></tr>
                <tr><td>70</td><td>624 before later adjustments</td><td>Depends on months kept</td><td>Up to 8 years on the base</td></tr>
            </tbody>
        </table>
    </div>
    <p>The month counts are this page's arithmetic: 42 years times 12 is 504, and 47 years times 12 is 564. They illustrate why starting later can drop more months, up to the published 8-year maximum. Your statement of contributions is the record that counts.</p>

    <h2 id="child">How do child-rearing and disability change the dropout?</h2>
    <p>They protect specific low-earning periods, and they are not the same as the general 17 percent. <a href="${CHILD}">Canada.ca's child-rearing page</a> says the drop-out can apply if you were the primary caregiver of a dependent child under 7 and had low or no earnings. The base calculation drops those months if it increases the benefit. The enhanced calculation can drop in credits based on enhanced contributions in the 5 years before you became the caregiver. You apply through My Service Canada Account or the forms the page lists, including ISP-1640.</p>
    <p>The amount page says disability months on a CPP disability pension can be excluded from the base calculation, and the enhanced calculation can include credits worth 70 percent of average earnings from the 6 years before disability. Service Canada does this from information it already has. You do not apply for that exclusion.</p>
    <p>Child-rearing is easy to miss if you retired early after years at home. Request it. It can also help with disability or survivor eligibility. Gather the child's name, date of birth, and Social Insurance Number if available.</p>

    <h2 id="age">What happens if you start CPP at 60, 65, or 70?</h2>
    <p>The monthly amount changes, permanently. <a href="${START}">Canada.ca's when-to-start page</a> says the standard age is 65. You can start as early as 60 or as late as 70. Before 65, payments decrease by 0.6 percent each month, 7.2 percent a year, up to 36 percent at 60. After 65, payments increase by 0.7 percent each month, 8.4 percent a year, up to 42 percent at 70. There is no benefit to waiting past 70.</p>
    <p>Retiring from work is not the same as starting CPP. You can stop work at 52 and start CPP at 65. The zeros from 52 to 65 still sit in the record, subject to the drop-out. Starting at 60 fills cash flow and locks in the 36 percent reduction.</p>

    <div class="chart-container">
        <h3>CPP start-age adjustment versus age 65, Canada.ca when-to-start page</h3>
        <div class="bar-chart">
            <div class="bar-item"><div class="bar-label">60</div><div class="bar-wrapper"><div class="bar" style="width: 64%;"><span>64% of age-65 amount</span></div></div></div>
            <div class="bar-item"><div class="bar-label">65</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>100%</span></div></div></div>
            <div class="bar-item"><div class="bar-label">70</div><div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>142%</span></div></div></div>
        </div>
        <p>A start at 60 is 36 percent lower than at 65, so 64 percent remains. A start at 70 is 42 percent higher. The bars show the adjustment, not a dollar pension. Your dollar amount starts from your own earnings record.</p>
    </div>

    <h2 id="examples">What do retiring at 50, 55, and 60 do to the CPP record?</h2>
    <p>They add different numbers of zero years before the earliest start age, and they leave the start-age choice open until 60. The examples use an illustration age-65 pension of $900 a month, close to the July 2026 average of $858.34 but not equal to it, so the arithmetic stays visible.</p>

    <div class="example-box">
        <strong>Example: retire at 50, illustration age-65 pension $900 if the drop-out covers the zeros</strong>
        <div class="example-calculation">
            <div class="line"><span>Years from 50 to 60 with no pensionable earnings</span><span>10</span></div>
            <div class="line"><span>General drop-out cap</span><span>Up to 8 years</span></div>
            <div class="line"><span>Illustration zeros the drop-out cannot cover</span><span>2 years</span></div>
            <div class="line"><span>Illustration pension at 65</span><span>$900</span></div>
            <div class="line"><span>If started at 60, 36% reduction</span><span>$576</span></div>
            <div class="line total"><span>If started at 70, 42% increase</span><span>$1,278</span></div>
        </div>
        <p>$900, $576, and $1,278 are illustrations. $576 is 900 times 0.64. $1,278 is 900 times 1.42. The two leftover zero years are a planning flag, not a Service Canada calculation. Other low years from school or unemployment also compete for the 8-year drop-out. Check the statement of contributions.</p>
    </div>

    <div class="example-box">
        <strong>Example: retire at 55, start CPP at 65</strong>
        <div class="example-calculation">
            <div class="line"><span>Zero years from 55 to 65</span><span>10</span></div>
            <div class="line"><span>Drop-out cap</span><span>Up to 8 years</span></div>
            <div class="line"><span>Illustration leftover zeros</span><span>2 years</span></div>
            <div class="line total"><span>Bridge before any CPP cheque</span><span>10 years</span></div>
        </div>
        <p>The 10-year bridge is the cash-flow fact. OAS still cannot start before 65. The leftover zeros are again an illustration of the 8-year cap. Part-time work after 55 can replace some zeros with pensionable earnings above $3,500.</p>
    </div>

    <div class="example-box">
        <strong>Example: retire at 60 and start CPP immediately</strong>
        <p>CPP can start at 60 with a 36 percent permanent reduction. The contributory period ends when the pension starts, so zeros after 60 do not keep accumulating in that period. The trade is a smaller cheque for life. An illustration $900 age-65 pension becomes $576 at 60. Waiting until 65 keeps the illustration $900. Waiting until 70 makes it $1,278. The bridge from 60 to 65 then has to come from savings, a workplace pension, or work.</p>
    </div>

    <h2 id="enhance">Does the drop-out apply to enhanced CPP the same way?</h2>
    <p>No. Canada.ca says the base component can exclude up to 8 lowest years, and the enhanced component uses the best 40 years of earnings. Enhancement began January 1, 2019. A person retiring in 2026 has only part of a career under the enhanced rules. Do not apply the 8-year base drop-out to the enhanced piece.</p>
    <p>Working after 65, before the pension starts, can replace low earlier years if that increases the pension. Contributions stop at 70 even if you keep working. Post-retirement contributions after the pension starts can create a post-retirement benefit. That is a different rule from the drop-out.</p>

    <div class="warning-box">
        <strong>Watch out:</strong>
        <ul>
            <li>Assuming retiring at 50 starts CPP. It cannot start before 60.</li>
            <li>Assuming every zero year is dropped. The published cap is up to 8 years on the base.</li>
            <li>Forgetting to request the child-rearing provision.</li>
            <li>Using the $1,507.65 maximum as your pension.</li>
            <li>Treating QPP as CPP. Quebec has its own plan.</li>
        </ul>
    </div>

    <ul class="checklist">
        <li>Download the statement of contributions from My Service Canada Account.</li>
        <li>Mark years with zero or low pensionable earnings.</li>
        <li>Count years from retirement to the CPP start age you actually plan.</li>
        <li>Request child-rearing if you were the primary caregiver of a child under 7.</li>
        <li>Compare start ages 60, 65, and 70 on your own estimate, not on the maximum.</li>
        <li>Fund the years before 60 from savings. CPP cannot fill that gap.</li>
    </ul>

    <p>The when-to-take-CPP guide covers the start-age choice in more depth. The bridging guide covers which accounts pay the years before CPP and OAS. A tax professional can price the tax on a CPP cheque. This page does not.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does retiring at 50 reduce my CPP?</h3>
    <p>It can, if the extra zero years exceed what the drop-out and other provisions remove. Canada.ca says up to 8 lowest years can be excluded from the base. Zeros beyond that protection can lower the average.</p>
    <h3>What is the CPP 17 percent dropout rule?</h3>
    <p>The annual-report wording is that up to 17 percent of the contributory period with the lowest earnings, representing a maximum of 8 years, can be dropped. The consumer amount page states the result as up to 8 years.</p>
    <h3>When does the CPP contributory period start and end?</h3>
    <p>It starts at 18, or January 1, 1966, whichever is later. It ends when the retirement pension starts, you turn 70, or you die, whichever is first.</p>
    <h3>Can I get CPP at 55?</h3>
    <p>No. The earliest start is 60, with a 36 percent reduction versus 65. OAS starts at 65 at the earliest.</p>
    <h3>How much is CPP reduced at 60?</h3>
    <p>0.6 percent for each month before 65, which is 36 percent at 60. The reduction is permanent.</p>
    <h3>How much does CPP increase if I wait until 70?</h3>
    <p>0.7 percent for each month after 65, which is 42 percent at 70. There is no further increase after 70.</p>
    <h3>Do I need to apply for the general drop-out?</h3>
    <p>No. It is applied in the calculation. You do need to request the child-rearing provision if it applies.</p>
    <h3>What is the maximum CPP at 65 in 2026?</h3>
    <p>Canada.ca lists $1,507.65 a month for January 2026, and an average of $858.34 for July 2026. Your amount depends on your record and start age.</p>
    <p>Start-age timing is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. The years before the cheque are <a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">bridging income before CPP and OAS</a>. Part-time work that still creates pensionable earnings is <a href="/blog/coast-fire-and-barista-fire-canada/">Coast FIRE and Barista FIRE</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${AMOUNT}">Canada.ca: How much CPP you could receive</a>, January 2026 maximum $1,507.65, July 2026 average $858.34, up to 8 lowest years, reviewed December 23, 2026</li>
        <li><a href="${CONTRIB}">Canada.ca: Contributions to the CPP</a>, contributory period, $3,500 minimum, 2026 ceiling $74,600, reviewed December 23, 2026</li>
        <li><a href="${START}">Canada.ca: When to start your CPP retirement pension</a>, 0.6 percent and 0.7 percent adjustments, reviewed December 23, 2026</li>
        <li><a href="${CHILD}">Canada.ca: Child-rearing provisions</a>, reviewed December 23, 2026</li>
        <li><a href="${ANNUAL}">ESDC: Annual Report of the Canada Pension Plan 2017 to 2018</a>, 17 percent general drop-out, maximum 8 years, reviewed December 23, 2026</li>
        <li><a href="${RATES}">CRA: CPP contribution rates, maximums and exemptions</a>, 2026 YMPE $74,600, reviewed December 23, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/early-retirement-fire-canada/">Early retirement in Canada</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/bridging-early-retirement-before-cpp-oas-canada/">Bridging income before CPP and OAS</a></li>
        <li><a href="/blog/coast-fire-and-barista-fire-canada/">Coast FIRE and Barista FIRE</a></li>
        <li><a href="/blog/cpp-child-rearing-provision-canada/">CPP child-rearing provision</a></li>
        <li><a href="/blog/retire-at-55-one-million-canada/">Retiring at 55 with $1 million</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The drop-out protects some zeros. It does not fund the years before 60.</strong></p>
        <p>The Canadian Retirement Guide covers CPP timing, withdrawal order, and the bridge years. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">Get the Retirement Guide — $29 CAD</a>
    </div>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const cppDropoutYearsEarlyRetirementCanadaPost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'early-retirement',
  slug: 'cpp-dropout-years-early-retirement-canada',
  title: 'How Retiring Early Affects Your CPP Dropout Years',
  excerpt:
    'CPP can drop up to 8 lowest years from the base pension. Starting at 60 cuts the cheque by 36 percent. Zeros after early retirement still matter.',
  content,
});
