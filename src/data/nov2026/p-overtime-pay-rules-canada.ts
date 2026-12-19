import { batchFooter, batchPost } from './types';

const D = '2026-12-19';
const HUB = '/category/earning-more/career-employment-rights/';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/work-hours.html';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/overtime-pay';
const ONA = 'https://www.ontario.ca/laws/statute/00e41';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/hours/overtime-pay';
const AB = 'https://www.alberta.ca/overtime-hours-overtime-pay';

const disclaimer = `General education, not legal or employment advice. Federal standard hours, the 1.5 rate and time-off rules are from the Labour Program hours-of-work page read December 19, 2026. Ontario's 44-hour threshold, 1.5 rate, averaging and banked time are from the Ontario overtime guide and the Employment Standards Act page read the same day. British Columbia daily and weekly rates and banking rules are from the B.C. overtime page read the same day. Alberta's 8/44 rule, salaried coverage, exemptions and banking rules are from the Alberta overtime page read the same day. Quebec, Saskatchewan, Manitoba, the Atlantic provinces and the territories are not given hour counts on this page because those pages were not opened for this draft. The $28 and $32 illustration rates are not published wages. Confirm the statute, any averaging agreement, and the exemption list before treating a stub as short.`;

const content = `<div class="container">

    <div class="hook">
        Overtime is a clock, a rate, and a list of people the clock does not cover. <span class="highlight">A salary does not switch the clock off, and a manager title does not switch it on.</span> The rules sit in the <a href="${HUB}">employment standards and rights hub</a>.
    </div>

    <p>Overtime pay is the premium for hours past the legal threshold. The <a href="${FED}">federal hours page</a> sets 8 hours a day and 40 a week, at least at 1.5 times. Ontario's <a href="${ON}">overtime guide</a> starts the general premium after 44 hours a week. British Columbia and Alberta add a daily clock. Holiday formulas are a separate guide.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Federal overtime is hours over 8 in a day or 40 in a week, paid at least 1.5 times, or banked as 1.5 hours off per overtime hour under a written agreement.</li>
            <li>Ontario's general rule is weekly only: after 44 hours, at 1.5 times. There is no general daily overtime rate. Averaging needs an agreement and cannot exceed 4 weeks or the agreed period, whichever is lower.</li>
            <li>British Columbia pays 1.5 times after 8 hours in a day up to 12, double time after 12, and 1.5 times after 40 hours in a week, counting only the first 8 hours each day toward the week.</li>
            <li>Alberta uses the greater of hours over 8 in a day or 44 in a week. The Alberta page says salaried employees follow the same overtime rules. Managers are a separate exemption, not a salary exemption.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#clock">Which clock applies?</a></li>
            <li><a href="#federal">Federal overtime</a></li>
            <li><a href="#on">Ontario</a></li>
            <li><a href="#bc">British Columbia</a></li>
            <li><a href="#ab">Alberta</a></li>
            <li><a href="#salary">The salaried myth</a></li>
            <li><a href="#bank">Banked time</a></li>
            <li><a href="#example">A labelled week</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="clock">Which overtime clock applies to the job?</h2>
    <p>Start with coverage, then the threshold, then the rate. A federally regulated workplace uses the Canada Labour Code. Most other workplaces use the provincial or territorial statute. A contract can improve the statute. It cannot drop below it. The existing guide on <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a> is the stub-check for holiday formulas. This page stays on the overtime clock, averaging, banking, and exemptions.</p>
    <p>Daily and weekly clocks are not the same test. Ontario's guide says that, unless a contract says otherwise, overtime is not earned merely by working more than a set number of hours in a day. British Columbia can owe daily overtime even when the week stays at or under 40 hours. Alberta takes the greater of the daily total and the weekly total, so the employee is not paid twice for the same extra hour.</p>
    <div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 19, 2026 comparison of federal, Ontario, British Columbia and Alberta overtime clocks, averaging and banked time, plus a labelled week that shows why a 46-hour Ontario week and a 46-hour British Columbia week do not produce the same premium.</div>

    <h2 id="federal">How does federal overtime work?</h2>
    <p>The <a href="${FED}">hours page</a> says standard hours are 8 in a day and 40 in a week. A week runs from midnight Saturday to midnight the following Saturday. Hours over those standards are overtime. The employee is entitled to pay of at least 1.5 times the regular hourly wage, or time off with pay equal to 1.5 hours for every overtime hour. Five overtime hours become 7.5 hours off.</p>
    <p>Time off needs a written agreement and agreed dates. If a collective agreement applies, the time off is taken within 3 months after the end of the pay period in which the overtime was worked, or any longer period the collective agreement sets. Without a collective agreement, the window is 3 months, or a longer period not exceeding 12 months agreed in writing. If employment ends before the time off is taken, the employer must pay the overtime within 30 days from the end of employment. When daily overtime and weekly overtime differ, the employer uses the greater amount.</p>
    <p>The same page says the hours-of-work division does not apply to managers, superintendents, employees who exercise management functions, or members of the architectural, dental, engineering, legal or medical professions. That is a coverage rule. It is not a rule that every salaried employee is outside overtime. Certain industries, including trucking, have their own hours regulations. Those industry clocks are not recalculated here.</p>

    <h2 id="on">When does Ontario overtime start?</h2>
    <p>For most employees, overtime begins after 44 hours in a work week, at 1.5 times the regular rate. The <a href="${ON}">guide</a> gives the arithmetic: a $25 regular rate produces a $37.50 overtime rate, and every hour over 44 is paid at that rate. The <a href="${ONA}">Employment Standards Act</a> states the same threshold and the same 1.5 rate. Some jobs have a prescribed threshold above 44 hours. Those special rules are on Ontario's special-rule tool, not invented here.</p>
    <p>Managers and supervisors do not qualify for overtime if the work they do is managerial or supervisory. Other tasks performed only on an irregular or exceptional basis do not restore the entitlement. Where a person does two kinds of work, the guide's 50 per cent rule applies: if at least 50 per cent of the hours that week are in a covered category, the employee qualifies for overtime on the hours over the threshold.</p>
    <p>Averaging is allowed only with an agreement. The Act says hours may be averaged over separate, non-overlapping periods of two or more consecutive weeks if the employee agrees and the averaging period does not exceed four weeks or the number of weeks in the agreement, whichever is lower. Averaging changes when the 44-hour test is applied. It does not erase the premium once the averaged hours pass the threshold.</p>

    <h2 id="bc">How does British Columbia count daily and weekly overtime?</h2>
    <p>The <a href="${BC}">B.C. overtime page</a> says overtime is owed even if the employee agreed not to claim it, and it applies whether pay is hourly, monthly salary, annual salary, or commission. Daily overtime is 1.5 times after 8 hours in a day, up to 12 hours, and double time after 12 hours. Weekly overtime is 1.5 times after 40 hours, and only the first 8 hours each day count toward that weekly test. A week runs Sunday to Saturday.</p>
    <p>The page's own daily example is a week of 8, 10, 6 and 13 hours. That produces 6 hours at time-and-a-half and 1 hour at double time. Weekly overtime is a second test. Hours already paid as daily overtime are not counted again toward the weekly 40. Averaging agreements and variances use different rules. Managers, commission salespeople, and certain industries such as agriculture and high technology have special rules on that page.</p>
    <p>Banking requires a written request. Later, the employee can ask for a payout, time off, or closure of the bank. An employer can close a time bank after one month's written notice and, within 6 months, must pay the bank, allow time off, or do both. An employee must have at least 32 hours in a row free from work each week. Work during that rest period is paid at 1.5 times, and the same hour is not paid both as overtime and as rest-period premium.</p>

    <h2 id="ab">What is Alberta's 8/44 rule?</h2>
    <p>The <a href="${AB}">Alberta overtime page</a> says overtime is all hours worked over 8 hours a day or 44 hours a week, whichever is greater. Except under a written overtime agreement, overtime is paid at least 1.5 times the regular wage. The page states that overtime rules also apply to employees paid a salary, and that the same rules apply to salaried and non-salaried employees.</p>
    <p>The non-eligible list includes managers, supervisors and those employed in a confidential capacity, plus named professions and several sales categories. A shorter scheduled week, such as 40 hours, does not by itself create overtime before the 8/44 line, unless a written agreement or consistent written practice sets a lower threshold. Industry tables on that page change the daily or weekly line for ambulance attendants, trucking, oilwell servicing and other named work. Those rows are industry exceptions, not the general rule.</p>
    <p>Alberta banked overtime is different from the 1.5 banking used federally and in Ontario. Under a written agreement, time off is banked at least 1 hour for each overtime hour, taken within 6 months of the end of the pay period in which it was earned, unless a collective agreement allows longer. If the banked time is not taken and paid as the agreement requires, the overtime hours are paid at 1.5 times. At the end of employment, unused banked overtime is paid at 1.5 times the rate when it was earned.</p>

    <div class="table-wrapper">
        <table>
            <caption>General overtime clocks read December 19, 2026. Exemptions and industry rules can change a row. Other provinces are omitted because their pages were not opened for this draft.</caption>
            <thead>
                <tr><th>Place</th><th>When overtime starts</th><th>Rate</th><th>Banked time</th></tr>
            </thead>
            <tbody>
                <tr><td>Federal</td><td>Over 8 hours a day or 40 hours a week; use the greater total</td><td>At least 1.5 times</td><td>1.5 hours off per overtime hour, written agreement</td></tr>
                <tr class="highlight-row"><td>Ontario</td><td>Over 44 hours in a work week. No general daily premium</td><td>1.5 times</td><td>1.5 hours off per overtime hour; 3 months, or 12 months if agreed</td></tr>
                <tr><td>British Columbia</td><td>Over 8 hours a day, and over 40 hours a week using only the first 8 hours each day</td><td>1.5 times to 12 hours a day; double time after 12; weekly overtime 1.5 times</td><td>Written request to bank; payout or time off under the page's rules</td></tr>
                <tr><td>Alberta</td><td>Greater of hours over 8 a day or 44 a week</td><td>At least 1.5 times</td><td>At least 1 hour off per overtime hour under a written agreement</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="salary">Does a salary cancel overtime?</h2>
    <p>No, not by itself. British Columbia's page says overtime applies to monthly and annual salaries. Alberta's page says salaried and non-salaried employees follow the same overtime rules. Ontario calculates overtime for hourly, fixed-salary and fluctuating-salary employees, with the method depending on how pay is set. The salaried myth is the sentence "you are paid a salary, so extra hours are free." The legal question is whether the person is covered by the overtime part of the statute, and whether a manager or professional exemption applies.</p>
    <p>A manager exemption is about the work, not the pay method. Ontario's guide ties the exemption to managerial or supervisory work. Alberta lists managers and supervisors among non-eligible employees. Federal hours rules exclude managers and people who exercise management functions. A title on a business card is not the test. If most of the week is ordinary covered work, the exemption pages are the place to check before accepting "managers don't get overtime" as the whole answer.</p>
    <div class="warning-box">
        <strong>Watch out:</strong> An averaging agreement, a banked-time agreement, and an exemption are three different documents. Averaging changes the period over which hours are counted. Banking changes whether the premium is paid in money or in time. An exemption removes the overtime part of the statute. Signing one does not create the others.
    </div>

    <h2 id="bank">How does banked overtime get paid back?</h2>
    <p>Banked time is optional only where the statute allows an agreement. Ontario requires an electronic or written agreement, 1.5 hours of paid time off for each overtime hour, and use within 3 months, or 12 months if the employee agrees. If the job ends first, unpaid banked overtime is paid by the later of 7 days after employment ends and the next regular pay day. Federal banking uses 1.5 hours off, with the 3-month or 12-month windows described above, and payment within 30 days if employment ends first.</p>
    <p>Alberta banks at least 1 hour off per overtime hour, not 1.5 hours, and pays 1.5 times if the bank is not used as the agreement requires. British Columbia lets the employee request banking in writing and later request a payout. Do not assume one province's bank ratio is the national rule. The ratio is on the page for that workplace.</p>

    <h2 id="example">What does a labelled 46-hour week pay?</h2>
    <p>The rates are an illustration. They are not a minimum wage and not a payroll quote. Assume no averaging agreement, no exemption, and no holiday in the week.</p>
    <div class="example-box">
        <strong>Example: illustration only, 46 hours, no daily hours over 8</strong>
        <div class="example-calculation">
            <div class="line"><span>Ontario illustration rate</span><span>$28 an hour</span></div>
            <div class="line"><span>Ontario overtime hours (46 minus 44)</span><span>2 hours</span></div>
            <div class="line"><span>Ontario overtime rate (1.5 times $28)</span><span>$42</span></div>
            <div class="line"><span>Ontario overtime pay</span><span>$84</span></div>
            <div class="line"><span>British Columbia illustration rate</span><span>$32 an hour</span></div>
            <div class="line"><span>B.C. weekly overtime hours (46 minus 40)</span><span>6 hours</span></div>
            <div class="line total"><span>B.C. overtime pay at 1.5 times $32</span><span>$288</span></div>
        </div>
        <p>$42 is 1.5 times $28. $84 is 2 times $42. $48 is 1.5 times $32. $288 is 6 times $48. The same 46 hours produce 2 overtime hours in Ontario and 6 in British Columbia because the weekly thresholds differ. Daily overtime is zero in this illustration because no day exceeded 8 hours. A day of 10 hours would add daily overtime in British Columbia and Alberta, and would not add a daily premium under Ontario's general rule.</p>
    </div>

    <h2>How do you check a stub?</h2>
    <p>Check one work week against the statute that covers the workplace, then compare daily and weekly overtime and any banked time. The steps below are that check.</p>
    <ol>
        <li>Name the statute that covers the workplace.</li>
        <li>Write down daily hours and the weekly total for one work week, not one pay period if the pay period splits a week.</li>
        <li>Subtract the threshold that applies. In Alberta and federally, compare the daily total with the weekly total and keep the greater overtime count.</li>
        <li>Apply 1.5, or double time where British Columbia says so after 12 hours in a day.</li>
        <li>If hours were banked, check the agreement, the ratio, and the deadline to use the time.</li>
        <li>If the stub is short and the person is not exempt, use the employment-standards complaint path for that jurisdiction. Time limits are on those pages.</li>
    </ol>
    <ul class="checklist">
        <li>Coverage confirmed: federal or provincial, and not an exempt manager or named profession.</li>
        <li>Averaging agreement read before hours from two weeks were added together.</li>
        <li>Banked-time ratio checked: 1.5 hours off in Ontario and federally, at least 1 hour off in Alberta.</li>
        <li>Salary not treated as an automatic exemption.</li>
    </ul>
    <div class="example-box">
        <strong>Example: script for payroll</strong>
        <p>"For the week of [dates], the daily hours were [list]. The weekly total was [hours]. The statute I am covered by starts overtime after [threshold]. Please show the overtime hours and the rate used on the stub."</p>
    </div>
    <p>If the extra hours are permanent and the job is truly exempt, the earning conversation is a raise, not an overtime claim. That conversation is <a href="/blog/how-to-ask-for-a-raise-canada/">how to ask for a raise</a>. Unpaid overtime that is owed can also sit inside a final paycheque. Deadlines for that cheque are on <a href="/blog/final-paycheque-rules-canada/">final paycheque rules</a>.</p>

    <h2>Frequently asked questions</h2>
    <h3>What is the federal overtime rate?</h3>
    <p>The Labour Program hours page says overtime is paid at least 1.5 times the regular hourly wage, or replaced by 1.5 hours of paid time off for each overtime hour under a written agreement. Standard hours are 8 in a day and 40 in a week.</p>
    <h3>Does Ontario pay daily overtime?</h3>
    <p>Not under the general rule. The Ontario guide says overtime is calculated on a weekly basis, or over a longer period under an averaging agreement, unless a contract or collective agreement provides otherwise. The general threshold is 44 hours in a work week.</p>
    <h3>Is a salaried employee exempt from overtime in Alberta?</h3>
    <p>No. The Alberta overtime page says the same overtime rules apply to salaried and non-salaried employees. Managers and supervisors are a separate non-eligible group. Salary alone is not the exemption.</p>
    <h3>Can overtime be paid as time off?</h3>
    <p>Often, with an agreement. Ontario and the federal page use 1.5 hours off per overtime hour. Alberta banks at least 1 hour off per overtime hour under a written agreement, and pays 1.5 times if that bank is not used as required. British Columbia requires a written request to bank.</p>
    <h3>What is an averaging agreement?</h3>
    <p>It lets hours be counted over more than one week. Ontario's Act allows averaging over two or more consecutive weeks if the employee agrees and the period does not exceed four weeks or the agreed number of weeks, whichever is lower. Averaging is not a waiver of the premium.</p>
    <h3>Which provinces are not in the table?</h3>
    <p>Quebec, Saskatchewan, Manitoba, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut are not given hour counts here because those overtime pages were not opened for this draft. Use the government page for that workplace rather than copying Ontario's 44-hour line.</p>
    <h3>When should an employment lawyer be consulted?</h3>
    <p>Use the employment-standards office for unpaid overtime that the statute covers. Speak with an employment lawyer if the dispute includes dismissal, a disputed manager exemption, or a contract that may give more than the statute. This page does not decide a file.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FED}">Labour Program: hours of work in federally regulated workplaces</a>, reviewed December 19, 2026</li>
        <li><a href="${ON}">Ontario: overtime pay guide</a>, reviewed December 19, 2026</li>
        <li><a href="${ONA}">Ontario Employment Standards Act, 2000</a>, reviewed December 19, 2026</li>
        <li><a href="${BC}">British Columbia: overtime pay</a>, reviewed December 19, 2026</li>
        <li><a href="${AB}">Alberta: overtime hours and overtime pay</a>, reviewed December 19, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay: checking a stub</a></li>
        <li><a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province</a></li>
        <li><a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a></li>
        <li><a href="/blog/final-paycheque-rules-canada/">Final paycheque rules, including unpaid overtime</a></li>
        <li><a href="/blog/vacation-pay-canada/">Vacation pay</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The overtime clock prices extra hours. It does not price the job.</strong></p>
        <p>The Canadian Raise Guide covers how to ask for a higher base when the extra hours are the job, not a one-week spike.</p>
        <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay</a> &middot; <a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays by province</a> &middot; <a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a></p>

    ${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const overtimePayRulesCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'overtime-pay-rules-canada',
  title: 'Overtime Pay Rules in Canada: Thresholds, Banking and Exemptions',
  excerpt:
    'Federal overtime starts after 8 hours a day or 40 a week at 1.5 times. Ontario starts after 44 hours a week. British Columbia and Alberta add a daily clock. A salary does not cancel the rule.',
  content,
});
