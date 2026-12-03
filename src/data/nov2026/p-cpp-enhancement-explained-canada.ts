import { batchFooter, batchPost } from './types';

const D = '2026-12-03';
const HUB = '/category/government-benefits/seniors-cpp-oas/';
const ENH = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-enhancement.html';
const CRAENH = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-enhancement.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';
const AMOUNT = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/amount.html';
const PAY = 'https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html';

const disclaimer = `General education, not tax, legal or benefits advice. Replacement rates, phase-in years, ceilings and contribution rates come from the Service Canada CPP enhancement page, the Canada Revenue Agency CPP enhancement and payroll-rate pages, the CRA limits table, and the Service Canada amount and payment-amounts pages, read on December 3, 2026. The counts of seven years, 28 years and the calendar year 2058 are our counting from those published dates. They are not a Service Canada pension, not a partial replacement rate, and not a dollar projection. A 2027 retirement-pension maximum is not published on the payment-amounts page read today. Quebec Pension Plan enhancement rules are not stated. Your figure is the estimate in My Service Canada Account.`;

const content = `<div class="container">

    <div class="hook">
        The Canada Pension Plan enhancement is a top-up on the original pension, not a second cheque. It started in 2019. How it phases in is part of our <a href="${HUB}">seniors, CPP and OAS hub</a>.
    </div>

    <p>Up until 2019 the retirement pension replaced one quarter, <a href="${ENH}">25%</a>, of average work earnings. It grows to one third, <a href="${ENH}">33.33%</a>, of covered average earnings received after 2019, on the Service Canada enhancement page. The full "more than <a href="${ENH}">50%</a>" increase in the maximum is described for <a href="${ENH}">40 years</a> of enhanced contributions. A 2026 start is not that case. The dollar is the statement of contributions.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The enhancement adds two components to the base CPP. They are a top-up, not a separate benefit, and they do not change who qualifies. Only work and contributions in 2019 or later are affected, on the <a href="${ENH}">enhancement page</a>.</li>
            <li>The first additional component was phased in between 2019 and 2023, on earnings up to the original ceiling. The second additional component was phased in over 2024 and 2025, on earnings above that ceiling.</li>
            <li>The pre-2019 employee rate was <a href="${ENH}">4.95%</a>. The fully described first additional rate is <a href="${ENH}">1.0%</a>, for a total of <a href="${ENH}">5.95%</a>. The <a href="${RATES}">CRA payroll table</a> prints 5.95% from 2023 through 2026, and 5.75% for 2027.</li>
            <li>In 2026 the original ceiling is <a href="${ENH}">$74,600</a> and the higher ceiling is <a href="${ENH}">$85,000</a>. Contributions on the band between them are <a href="${ENH}">4.0%</a> each for an employee and an employer, and <a href="${ENH}">8.0%</a> if you are self-employed.</li>
            <li>No page read today prints the slice of the enhancement a 2026 retirement has earned, or a 2027 age-65 maximum. Use the estimate. The contribution-dollar table for a paycheque is <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#components">Three components</a></li>
            <li><a href="#replacement">Replacement rate</a></li>
            <li><a href="#phase-in">Contribution phase-in</a></li>
            <li><a href="#ceiling">The second ceiling</a></li>
            <li><a href="#who">Who receives more</a></li>
            <li><a href="#2026">Retiring in 2026 or 2046</a></li>
            <li><a href="#low-years">Low-earning years</a></li>
            <li><a href="#unpublished">What is not published</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="components">What did the CPP enhancement add to the original pension?</h2>
    <p>Two additional components, on top of the base plan, and they are not a second monthly benefit. The <a href="${ENH}">Service Canada enhancement page</a> says the CPP now consists of the base, or original, CPP, the first additional component, phased in between 2019 and 2023, and the second additional component, phased in over 2024 and 2025. The higher payment is included in the CPP benefit you already receive, or in the one you will receive when it starts. Eligibility rules are unchanged. The page says the enhancement only affects people who work and contribute in 2019 or later, so a person who did not do both gets no enhancement, even if they contributed for decades before that.</p>
    <p>The same page says the enhancement increases the retirement pension, the post-retirement benefit, the disability pension and the survivor's pension. The page does not set out a separate application for the top-up. If you only work in Quebec you contribute to the Quebec Pension Plan, and the page sends you to Retraite Québec for that plan's enhancement. This article does not state Quebec figures. The start-month choice, which is separate from how the record is built, is <a href="/blog/cpp-when-to-take-canada/">when to take CPP</a>. What a larger or smaller payment does to the Guaranteed Income Supplement and Old Age Security recovery is <a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing when other benefits are in the stack</a>.</p>
    <p>The Canada Revenue Agency describes the same start from the payroll side. On <a href="${CRAENH}">January 1, 2019</a>, most employees, employers and self-employed people began additional contributions. Anyone contributing to the enhancement after that date receives an increased retirement pension, post-retirement benefit, disability pension and survivor's pension when they retire. Second additional contributions, which CRA calls CPP2, began on <a href="${CRAENH}">January 1, 2024</a>. They sit on top of base contributions and first additional contributions. They are not a second pension you apply for.</p>

    <h2 id="replacement">What replacement rate is the enhancement moving toward?</h2>
    <p>One third of covered average work earnings received after 2019, up from one quarter before then. The <a href="${ENH}">enhancement page</a> says that up until 2019 the retirement pension replaced one quarter (<a href="${ENH}">25%</a>) of average work earnings. That average uses employment or self-employment earnings up to the maximum earnings limit in each year. Other income is not in the average. Under the enhancement, the CPP will grow to replace one third (<a href="${ENH}">33.33%</a>) of the covered average work earnings you receive after 2019. The maximum level of earnings protected was also increased by <a href="${ENH}">14%</a> over 2024 and 2025. Those are two different changes: a higher share of earnings already inside the old ceiling, and a higher ceiling.</p>
    <p>The pension rises based on how much and for how long you contribute to the enhanced plan. The page says the enhancement will increase the maximum CPP retirement pension by more than <a href="${ENH}">50%</a> for people who make enhanced contributions for <a href="${ENH}">40 years</a>. It does not print a schedule that converts "seven years" or "twenty-eight years" into a percentage of that increase. A partial career is not a homemade fraction of 33.33%. The <a href="${PAY}">payment-amounts page</a> prints one retirement maximum at age 65 for a benefit beginning in January 2026, <a href="${PAY}">$1,507.65</a> a month, and an average for new beneficiaries in July 2026 of <a href="${PAY}">$858.34</a>. The note on that page says maximum benefit amounts reflect the CPP/QPP enhancement, that the maximums in the table are for benefits beginning in January 2026, and that maximum CPP amounts increase every month because of the enhancement. The page does not print a base-only maximum beside $1,507.65. Do not subtract an "old maximum" from it. A start later than January 2026 can have a higher maximum than the January figure, and that later maximum is not in the table.</p>

    <div class="table-wrapper">
        <table>
            <caption>Base design compared with the enhanced design, using only published rules</caption>
            <thead>
                <tr><th>Rule</th><th>Base, or original, CPP</th><th>Enhanced CPP</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td>Replacement of average work earnings</td>
                    <td>One quarter, <a href="${ENH}">25%</a>, of average earnings up to each year's maximum, the design up until 2019.</td>
                    <td>Grows to one third, <a href="${ENH}">33.33%</a>, of covered average earnings received after 2019. Earnings before 2019 stay on the old design.</td>
                </tr>
                <tr>
                    <td>Earnings the plan protects</td>
                    <td>Between the <a href="${ENH}">$3,500</a> floor and the year's maximum pensionable earnings. In 2026 that ceiling is <a href="${ENH}">$74,600</a>.</td>
                    <td>The same band, plus earnings above it up to the year's additional maximum pensionable earnings. In 2026 that higher ceiling is <a href="${ENH}">$85,000</a>. Service Canada describes the ceiling increase as <a href="${ENH}">14%</a> over 2024 and 2025.</td>
                </tr>
                <tr>
                    <td>Who is included</td>
                    <td>Contributions under the original plan, including years before 2019.</td>
                    <td>Only people who work and contribute in 2019 or later. A disability pension that started before 2019 is unchanged. A survivor pension is unchanged if the deceased contributed nothing in 2019 or later.</td>
                </tr>
                <tr>
                    <td>Full effect on the maximum retirement pension</td>
                    <td>The published January 2026 maximum, <a href="${PAY}">$1,507.65</a>, already reflects the enhancement. A pre-enhancement maximum is not printed beside it.</td>
                    <td>More than <a href="${ENH}">50%</a> higher for people who make enhanced contributions for <a href="${ENH}">40 years</a>. A shorter career is "based on how much and for how long," and the partial percentage is not published.</td>
                </tr>
                <tr>
                    <td>Low-earning years, on the <a href="${AMOUNT}">amount page</a></td>
                    <td>Up to <a href="${AMOUNT}">8 years</a> of lowest earnings can be left out of the base component.</td>
                    <td>The enhanced component uses the best <a href="${AMOUNT}">40 years</a> of earnings. That "40" is a calculation window, not the same sentence as the 40 years of contributions that produce the full maximum increase.</td>
                </tr>
            </tbody>
        </table>
    </div>

    <h2 id="phase-in">How did the extra contributions phase in?</h2>
    <p>The first additional piece was spread across 2019 to 2023. Before <a href="${ENH}">January 1, 2019</a>, employees contributed <a href="${ENH}">4.95%</a> on earnings between <a href="${ENH}">$3,500</a> and the annual limit, employers paid the same, and a self-employed person paid both portions, <a href="${ENH}">9.9%</a>. The <a href="${ENH}">enhancement page</a> says the first additional rate, once the phase-in is described as fully in place, is <a href="${ENH}">1.0%</a> on that same band, for a total contribution rate of <a href="${ENH}">5.95%</a>. Self-employed people pay both halves of that total, <a href="${ENH}">11.9%</a>, on earnings inside the original limit. You contribute if you are between ages <a href="${ENH}">18</a> and <a href="${ENH}">70</a>, you work in Canada outside Quebec, and your employment or self-employment earnings are more than <a href="${ENH}">$3,500</a> a year. The page says the enhancement contribution rates were phased in from 2019 to 2026 and are now fully implemented. It also says the first additional component was phased in between 2019 and 2023, and the second over 2024 and 2025. This article keeps both sentences. It does not collapse "fully implemented" into a promise that the 2027 payroll rate will stay at 5.95%.</p>
    <p>The year-by-year combined rate is on the <a href="${RATES}">CRA contribution-rate table</a>, not as a column titled "first additional rate." The employee and employer rate on earnings up to the year's maximum pensionable earnings is 4.95% in 2018, 5.10% in 2019, 5.25% in 2020, 5.45% in 2021, 5.70% in 2022, and 5.95% in 2023, 2024, 2025 and 2026. The same table's 2027 row, marked new, is 5.75%, with a year's maximum pensionable earnings of <a href="${RATES}">$76,700</a>, a basic exemption of <a href="${RATES}">$3,500</a>, maximum contributory earnings of <a href="${RATES}">$73,200</a>, a maximum employee and employer contribution of <a href="${RATES}">$4,209.00</a>, and a maximum self-employed contribution of <a href="${RATES}">$8,418.00</a>. Subtracting the 2018 rate of 4.95% from the 2023 rate of 5.95% leaves 1.00 percentage point. That difference matches the 1.0% first additional rate on the Service Canada page. It is our subtraction, not a third rate CRA prints in its own cell. The 2027 drop from 5.95% to 5.75% is printed. The payroll table does not say the replacement rate moves backward because of it, and this article does not invent that reading. The dollar maximums for 2026 contributions, which this page does not rebuild, are in <a href="/blog/how-much-cpp-will-i-get/">how much CPP you will get</a>.</p>

    <div class="table-wrapper">
        <table>
            <caption>Employee and employer rate on earnings up to the YMPE, from the CRA table</caption>
            <thead>
                <tr><th>Year</th><th>Rate each, employee and employer</th><th>Where it sits in the phase-in</th></tr>
            </thead>
            <tbody>
                <tr><td>2018</td><td><a href="${RATES}">4.95%</a></td><td>Last full year before the additional contributions started.</td></tr>
                <tr><td>2019</td><td><a href="${RATES}">5.10%</a></td><td>First year of the additional contributions.</td></tr>
                <tr><td>2020</td><td><a href="${RATES}">5.25%</a></td><td>Still inside the 2019–2023 phase-in of the first additional component.</td></tr>
                <tr><td>2021</td><td><a href="${RATES}">5.45%</a></td><td>Still inside that phase-in.</td></tr>
                <tr><td>2022</td><td><a href="${RATES}">5.70%</a></td><td>Still inside that phase-in.</td></tr>
                <tr><td>2023</td><td><a href="${RATES}">5.95%</a></td><td>The combined rate Service Canada describes as 4.95% plus the 1.0% first additional rate.</td></tr>
                <tr><td>2024</td><td><a href="${RATES}">5.95%</a></td><td>CPP2 starts on January 1, 2024, on earnings above this ceiling. This cell is the rate below the ceiling.</td></tr>
                <tr><td>2025</td><td><a href="${RATES}">5.95%</a></td><td>Second additional component finishes its phase-in during 2025. This cell is still the rate below the ceiling.</td></tr>
                <tr><td>2026</td><td><a href="${RATES}">5.95%</a></td><td>The rate in force for the year this page is written.</td></tr>
                <tr><td>2027</td><td><a href="${RATES}">5.75%</a></td><td>Printed on the same CRA table. Not a replacement-rate figure.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="ceiling">What is the second earnings ceiling?</h2>
    <p>A higher cap, called the year's additional maximum pensionable earnings, on top of the year's maximum pensionable earnings. It does not replace the original cap. The <a href="${ENH}">enhancement page</a> says the second additional component protects earnings above the original limit, up to a new limit of <a href="${ENH}">$85,000</a> in 2026, and that the original 2026 limit is <a href="${ENH}">$74,600</a>. The band between those two limits is now covered. Contributions on it are <a href="${ENH}">4.0%</a> for an employee and the same for an employer. A self-employed person pays both portions, <a href="${ENH}">8.0%</a>, on that new range, and <a href="${ENH}">11.9%</a> on earnings inside the original limit. The page's own example of the band is earnings between <a href="${ENH}">$74,601</a> and <a href="${ENH}">$85,000</a> in 2026. If your earnings stay at or under $74,600, you do not pay the second additional contribution. You still pay the base and first additional contributions.</p>
    <p>CRA states the same ceilings with the phase-in percentages. The <a href="${CRAENH}">CRA enhancement page</a> says the second ceiling is approximately <a href="${CRAENH}">7%</a> higher than the first ceiling in 2024, and approximately <a href="${CRAENH}">14%</a> higher in 2025 and following years. It prints the second ceiling as <a href="${CRAENH}">$73,200</a> in 2024, <a href="${CRAENH}">$81,200</a> in 2025, and <a href="${CRAENH}">$85,000</a> in 2026. The first ceiling on that page is <a href="${CRAENH}">$71,300</a> in 2025 and <a href="${CRAENH}">$74,600</a> in 2026. Employees contribute <a href="${CRAENH}">4%</a> of earnings between the two ceilings. Self-employed people contribute <a href="${CRAENH}">8%</a> of net business income in that band. Below the first ceiling, the same page says you keep paying base and first additional contributions of <a href="${CRAENH}">5.95%</a> as an employee or employer, or <a href="${CRAENH}">11.9%</a> if self-employed. The <a href="${RATES}">payroll table</a> confirms the 2024 and 2025 first ceilings at <a href="${RATES}">$68,500</a> and <a href="${RATES}">$71,300</a>. The <a href="${LIMITS}">limits table</a> prints the 2027 pair: year's maximum pensionable earnings <a href="${LIMITS}">$76,700</a> and year's additional maximum pensionable earnings <a href="${LIMITS}">$87,400</a>, beside the 2026 pair of <a href="${LIMITS}">$74,600</a> and <a href="${LIMITS}">$85,000</a>. This article does not convert "approximately 14%" into a percentage with more decimal places.</p>

    <div class="table-wrapper">
        <table>
            <caption>Published first and second earnings ceilings</caption>
            <thead>
                <tr><th>Year</th><th>First ceiling (YMPE)</th><th>Second ceiling (YAMPE)</th></tr>
            </thead>
            <tbody>
                <tr><td>2024</td><td><a href="${RATES}">$68,500</a></td><td><a href="${CRAENH}">$73,200</a>. CRA says approximately 7% above the first ceiling.</td></tr>
                <tr><td>2025</td><td><a href="${CRAENH}">$71,300</a></td><td><a href="${CRAENH}">$81,200</a>. CRA says approximately 14% above the first ceiling from 2025 on.</td></tr>
                <tr><td>2026</td><td><a href="${ENH}">$74,600</a></td><td><a href="${ENH}">$85,000</a></td></tr>
                <tr><td>2027</td><td><a href="${LIMITS}">$76,700</a></td><td><a href="${LIMITS}">$87,400</a>. A 2027 retirement-pension maximum is not published on the payment-amounts page.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="who">Who actually gets a larger CPP payment from the enhancement?</h2>
    <p>People who contribute in 2019 or later, and only to the extent of those contributions. The <a href="${ENH}">enhancement page</a> is explicit that the enhancement only affects those who work and contribute in 2019 or after. If you contributed in 2019 or later, the enhanced amount is already inside the monthly payment, or it will be when payments begin. That amount can include a small piece from the disability drop-in or the child-rearing drop-in if you are eligible. How the child-rearing drop-in works on its own is <a href="/blog/cpp-child-rearing-provision-canada/">the child-rearing provision</a>. This page does not restate that form.</p>
    <p>Three benefits move, and one of them has a hard cut-off. The disability pension increased starting in 2019, by how much and how long you contribute to the enhanced plan. If you began receiving a CPP disability pension before 2019, the enhancement does not affect it. The survivor's pension increased starting in 2019, by how much and how long the deceased spouse or common-law partner contributed to the enhanced plan. If that person made no contributions in 2019 or later, the survivor pension is not affected. The post-retirement benefit is higher if you are already receiving a CPP or QPP retirement pension and you keep working and contributing in 2019 or later. That benefit is <a href="/blog/working-while-collecting-cpp/">working while collecting CPP</a>. Applying for the retirement pension, once you have a start month, is <a href="/blog/how-to-apply-for-cpp/">how to apply for CPP</a>.</p>
    <p>A younger contributor can reach the <a href="${ENH}">40-year</a> description. A person who is already close to a start date cannot, because 2019 is the first year that counts and 40 years of enhanced contributions is the horizon the <a href="${ENH}">enhancement page</a> uses for the more-than-50% increase in the maximum. Nothing on the pages read today assigns a larger share to someone because of age alone. The test is contributions after the start of the enhancement, not a birth year.</p>

    <h2 id="2026">What does the enhancement mean if you retire in 2026, compared with 2046?</h2>
    <p>A 2026 start can include only the enhanced years that already exist. Those years begin in 2019. The <a href="${ENH}">enhancement page</a> does not publish a percentage for a retirement in 2026, or for a retirement in 2046, and it does not publish a dollar projection for either year. The estimate in My Service Canada Account is the pension. The count below is a count of calendar years. It is not a benefit formula.</p>
    <p class="did-you-know" data-info-gain>Labelled count, not a pension and not a partial replacement rate. The <a href="${ENH}">enhancement page</a> says the plan grows to replace 33.33% of covered average earnings received after 2019, and that the maximum retirement pension rises by more than 50% for 40 years of enhanced contributions. Counting 2019 through 2025 is seven calendar years, so a pension that starts in 2026 cannot be that 40-year case. Counting 2019 through 2046 is 28 calendar years, still short of 40. The 40th calendar year, counting 2019 as year one, is 2058. None of those counts is a Service Canada percentage.</p>
    <div class="example-box">
        <p><strong>Example only: a count of years, not a statement of contributions.</strong> The years are the published start of the enhancement and two retirement years a reader might compare. The arithmetic is inclusive calendar counting. It does not assume anyone earned the maximum, and it does not assume every year was worked.</p>
        <div class="table-wrapper">
            <table>
                <caption>What the published rules say about three contribution histories</caption>
                <thead>
                    <tr><th>History</th><th>Enhanced years that can exist</th><th>What you may treat as published</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>No employment or self-employment contributions in 2019 or later</td>
                        <td>None. The <a href="${ENH}">enhancement page</a> says the enhancement does not affect that record.</td>
                        <td>The retirement pension stays on the pre-2019 design for that person. The January 2026 maximum of <a href="${PAY}">$1,507.65</a> is not their pension.</td>
                    </tr>
                    <tr>
                        <td>Contributed in each calendar year from 2019 through 2025, and the pension starts in 2026</td>
                        <td>Seven calendar years, our count of 2019 through 2025.</td>
                        <td>The payment includes an enhanced amount based on how much and how long those contributions were. The <a href="${ENH}">more-than-50%</a> sentence is for 40 years. Seven is not 40. The percentage for seven years is not published.</td>
                    </tr>
                    <tr>
                        <td>Contributed in each calendar year from 2019 through 2046</td>
                        <td>28 calendar years, our count. The 40th calendar year on the <a href="${ENH}">40-year</a> horizon is 2058.</td>
                        <td>Still short of the <a href="${ENH}">40-year</a> description. A dollar pension for a 2046 start is not published. The estimate, in the year you actually start, is the figure.</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p>Stopping work before 2019 is the first row. A retirement in 2026 after a full enhanced record from the first year is the second row. A retirement in 2046 after continuous enhanced contributions from 2019 is the third. Someone who missed years, earned under the ceiling, or lived in Quebec for part of the period is not any of these rows. The child-rearing drop-in and the disability drop-in can add a small amount on top of actual earnings. They are not a reason to treat seven years as forty.</p>
    </div>

    <h2 id="low-years">How do low-earning years work once the enhancement is in the calculation?</h2>
    <p>The base component and the enhanced component do not drop years the same way. The <a href="${AMOUNT}">amount page</a> says low or zero earnings can be handled by excluding up to <a href="${AMOUNT}">8 years</a> of your lowest earnings when calculating the base component, and by using your best <a href="${AMOUNT}">40 years</a> of earnings when calculating the enhanced component. Those two sentences are the public description. They do not say whether the eight years sit inside the forty, or on top of them, and this article does not guess. The same page says the pension also depends on the age you start and on how much and how long you contributed. The age adjustment is the timing guide, not a second copy here.</p>
    <p>If you work after 65 and you have not started the retirement pension, the amount page says those earnings may replace low-earning periods before 65, and only if that increases the pension. The <a href="${AMOUNT}">amount page</a> says contributions stop at age <a href="${AMOUNT}">70</a>, even if you are still working. Credit splitting after a separation rewrites the earnings that go into both components for the years you lived together. That division is <a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting</a>. It is a different tool from the enhancement, and it can change the record the enhancement is calculated on.</p>

    <h2 id="unpublished">Which enhancement figures are not published?</h2>
    <p>The partial percentage for a career shorter than 40 enhanced years is not published. A dollar maximum for a retirement pension that starts in 2027 is not published on the <a href="${PAY}">payment-amounts page</a>, which is a 2026 table, or on the <a href="${AMOUNT}">amount page</a> read today. The monthly maximums after January 2026 are not printed, even though the page says maximums increase every month. A base-only January 2026 maximum, with the enhancement removed, is not printed. CRA's 2027 payroll row does not state a retirement-pension amount. Where a figure is missing, the sentence on this page says not published. The substitute is the estimate in My Service Canada Account, not a fraction of 33.33% times years divided by 40.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the CPP enhancement a separate pension you apply for?</h3>
    <p>No. Service Canada says the two additional components are a top-up to the base CPP, not a separate benefit. The enhanced amount is inside the retirement, disability, survivor or post-retirement payment, or it will be when that payment starts. The page does not describe a separate application for the enhancement.</p>
    <h3>Do contributions from before 2019 get the one-third replacement rate?</h3>
    <p>No. The <a href="${ENH}">enhancement page</a> says the plan grows to replace 33.33% of covered average work earnings received after 2019, and that the enhancement only affects people who work and contribute in 2019 or later. Earnings up until 2019 stay on the one-quarter design. A long career that ended in 2018 does not pick up the new rate.</p>
    <h3>Does the January 2026 maximum of <a href="${PAY}">$1,507.65</a> already include the enhancement?</h3>
    <p>Yes. The <a href="${PAY}">payment-amounts page</a> says maximum benefit amounts reflect the enhancement, and it lists $1,507.65 as the retirement maximum at 65 for a benefit beginning in January 2026. It does not print a second, lower maximum with the enhancement stripped out. That January figure is also not the maximum for a start later in 2026, because the same page says maximums increase every month.</p>
    <h3>Will someone retiring in 2026 get the full enhancement?</h3>
    <p>Not the <a href="${ENH}">40-year</a> version. The more-than-50% increase in the maximum retirement pension is described for 40 years of enhanced contributions. Enhanced contributions start in 2019, so a 2026 start has at most the years 2019 through 2025, which is seven calendar years by our count. The payment still includes whatever enhanced amount those contributions produce. The percentage for seven years is not published.</p>
    <h3>What if a CPP disability pension started before 2019?</h3>
    <p>The enhancement does not change it. The enhancement page says a disability pension that began before 2019 is unaffected. A disability pension that starts later can include an enhanced amount based on contributions from 2019 onward. The qualifying test for that pension is <a href="/blog/cpp-disability-benefit-canada/">the CPP disability benefit</a>.</p>
    <h3>Does the enhancement change my survivor's pension if my spouse stopped working in 2018?</h3>
    <p>No, if they made no contributions in 2019 or later. The enhancement page says the survivor pension is not affected in that case. If they did contribute in 2019 or later, the increase depends on how much and how long those contributions were. The rest of the survivor rules are <a href="/blog/cpp-survivor-benefit-canada/">the survivor's pension and the death benefit</a>.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ENH}">Service Canada: Canada Pension Plan enhancement</a>, reviewed December 3, 2026</li>
        <li><a href="${CRAENH}">Canada Revenue Agency: Canada Pension Plan and the CPP enhancement, including CPP2 ceilings</a>, reviewed December 3, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions</a>, reviewed December 3, 2026</li>
        <li><a href="${LIMITS}">Canada Revenue Agency: MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE</a>, reviewed December 3, 2026</li>
        <li><a href="${AMOUNT}">Service Canada: how much CPP you could receive</a>, reviewed December 3, 2026</li>
        <li><a href="${PAY}">Service Canada: CPP monthly payment amounts</a>, reviewed December 3, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/how-much-cpp-will-i-get/">How much CPP you will get</a></li>
        <li><a href="/blog/cpp-when-to-take-canada/">When to take CPP</a></li>
        <li><a href="/blog/cpp-timing-benefits-stacking-canada/">CPP timing when other benefits are in the stack</a></li>
        <li><a href="/blog/how-to-apply-for-cpp/">How to apply for CPP</a></li>
        <li><a href="/blog/working-while-collecting-cpp/">Working while collecting CPP</a></li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and the self-employed</a></li>
        <li><a href="/blog/cpp-child-rearing-provision-canada/">The CPP child-rearing provision</a></li>
        <li><a href="/blog/cpp-credit-splitting-canada/">CPP credit splitting after a divorce or separation</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The enhancement changes the pension. OAS, the GIS and the survivor rules sit beside it.</strong></p>
        <p>The Canadian Government Benefits Guide covers who qualifies and how to apply for the major federal benefits, including CPP and OAS. $29 CAD.</p>
        <a href="/ebooks/government-benefits-guide/" class="cta-button">See the Government Benefits Guide</a>
    </div>

    ${batchFooter(D, 'Government Benefits', disclaimer)}

</div>`;

export const cppEnhancementExplainedCanadaPost = batchPost({
  date: D,
  category: 'Government Benefits',
  categorySlug: 'government-benefits',
  subcategory: 'seniors-cpp-oas',
  slug: 'cpp-enhancement-explained-canada',
  title: 'The CPP Enhancement: How the Bigger Pension Is Phasing In',
  excerpt:
    'The CPP enhancement moves the replacement rate from 25% toward 33.33% and adds a second earnings ceiling. A 2026 retirement is not the 40-year case.',
  content,
});
