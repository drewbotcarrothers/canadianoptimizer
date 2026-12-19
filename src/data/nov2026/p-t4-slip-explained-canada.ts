import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/taxes/forms-slips/';
const T4U = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4-statement-remuneration-paid.html';
const RC = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4120/employers-guide-filing-t4-slip-summary.html';
const CPP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const CPP2 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html';
const EI = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const L448 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-44800-cpp-overpayment.html';
const L450 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45000-employment-insurance-overpayment.html';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax, payroll or legal advice. Box meanings and the lines they feed are from the Canada Revenue Agency's T4 slip page for individuals and guide RC4120, read December 10, 2026. The 2025 CPP, CPP2 and EI maximums are from the CRA rate tables read the same day. Overpayment instructions are from the CRA pages for line 44800 and line 45000. Nadia's two slips, the $48,000 and $39,000 incomes, the $2,800 and $2,100 box 16 amounts, and the $865.90 difference are a labelled illustration. The difference is this page's subtraction of the published 2025 employee maximum from those illustration amounts. It is not a filled-in Schedule 8 and not a refund quote. Quebec Pension Plan rates are not stated. Talk to a tax professional about your own slips.`;

const content = `<div class="container">

    <div class="hook">
        Payroll's envelope is a T4, and most of the boxes are not extra income. Some amounts are already inside employment income, some are withholdings, and one number exists only so the CRA can set next year's RRSP room. This page sits in the <a href="${HUB}">CRA forms, lines and slips</a> hub. It follows each box an employee actually sees to the line on a 2025 tax year return.
    </div>

    <p>A T4 slip reports employment income and the amounts withheld. For the 2025 tax year, the <a href="${T4U}">CRA's T4 page</a> says box 14 goes on line 10100, boxes 16 and 17 go through Schedule 8 onto lines 30800 and 22215, box 18 goes on line 31200, and box 22 goes on line 43700. If several slips push CPP above the year's maximum, Schedule 8 works out the overpayment for line 44800.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Box 14 is the employment income you report. Codes such as 40, 34, 38 and 42 are already inside it. Entering them again double-counts the pay.</li>
            <li>Boxes 16 and 17 are CPP or QPP contributions. You total every slip on Schedule 8 or Form RC381. Boxes 16A and 17A are the second contribution and feed line 22215.</li>
            <li>Box 18 is EI premiums for line 31200. Box 22 is income tax withheld for line 43700. Boxes 24 and 26 are the earnings the employer used. They are not a second income figure.</li>
            <li>For most people, guide RC4120 prints March 2, 2026 as the 2025 T4 filing due date. The same guide says employees must be given their slips by the last day of February.</li>
            <li>A missing slip does not erase the income. The CRA's tax-slips page says to ask the issuer, check My Account after the issuer has filed, or estimate from pay stubs and attach a note.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a T4 is</a></li>
            <li><a href="#when">When the slip is due</a></li>
            <li><a href="#missing">Missing or wrong slips</a></li>
            <li><a href="#table">Box, line, and what to check</a></li>
            <li><a href="#income">Employment income and codes already inside it</a></li>
            <li><a href="#cpp">CPP boxes and two employers</a></li>
            <li><a href="#ei">EI premiums and insurable earnings</a></li>
            <li><a href="#rest">Tax, union dues, gifts, pension adjustment</a></li>
            <li><a href="#provinces">Two slips from one employer</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T4 slip?</h2>
    <p>It is the Statement of Remuneration Paid. An employer prepares one for employment income paid in the calendar year and files it with the CRA. The <a href="${T4U}">individuals' page</a> tells you which box goes on which line. Guide <a href="${RC}">RC4120</a> tells the employer what to put in each box. Read them together: the guide explains the contents, and the individuals' page explains the return.</p>
    <p>A T4 is not a T4A. Pensions, self-employed commissions, fees for services and scholarships use the T4A, covered on the <a href="/blog/t4a-slip-explained-canada/">T4A slip page</a>. A securities sale uses a <a href="/blog/t5008-slip-cost-base-canada/">T5008</a>. Trust income, including return of capital, is a T3 or a T5, explained in <a href="/blog/return-of-capital-t3-t5-slips-canada/">return of capital on T3 and T5 slips</a>. Wages, salary, a bonus, vacation pay or a taxable benefit from the job belong on a T4.</p>
    <p>Guide RC4120 says box 14 includes salary, wages, bonuses, vacation pay, controlled tips, commissions and taxable benefits, and that a retiring allowance does not go in box 14. Codes 66 and 67 carry eligible and non-eligible retiring allowances, and the individuals' page sends them to line 13000. A death benefit paid to a spouse, common-law partner or heir is a T4A amount, not a T4 amount.</p>

    <h2 id="when">When must a 2025 T4 be filed and given to you?</h2>
    <p>Guide <a href="${RC}">RC4120</a> says that for most people the 2025 T4 filing due date is March 2, 2026. The employer gives you the slip and files the T4 return with the CRA on or before that due date. The CRA treats the return as on time if it is received or postmarked by the due date. The same page says that if the due date falls on a Saturday, Sunday, or public holiday the CRA recognizes, the return is due the next business day.</p>
    <p>A second sentence on that guide is the one people remember: you must give employees their T4 slips by the last day of February following the calendar year. If the employer does not, the CRA may charge $25 per day for each slip not given, with a minimum penalty of $100 and a maximum of $2,500. The <a href="${SLIPS}">CRA tax-slips page</a> says the same timing from the employee's side: most slips, including T4 and T4A slips, are sent by the issuer by the end of February. T3, T5013 and NR4 slips may wait until the end of March, and RRSP receipts for contributions in the first 60 days of the year may not arrive until May. A T4 is in the February group, not the March group.</p>
    <p>Leaving a job does not move the filing date. RC4120 says the due date stays put when you stop working. The CRA suggests the employer hand you a slip then, and still include it in the return filed on the ordinary date. A Record of Employment is a Service Canada form. It does not replace the T4. If the business has stopped, or a partner or the sole proprietor has died, the guide uses a shorter employer deadline instead of the ordinary February date. A slip from a closed employer can arrive early.</p>

    <h2 id="missing">What do you do if the T4 is missing or wrong?</h2>
    <p>Ask the employer first, and do not drop the income because the paper has not arrived. The <a href="${SLIPS}">tax-slips page</a> says the CRA cannot give you a copy until the issuer has sent the slip in. After that, My Account may show the slip. Our <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> is the sign-in path. If filing day arrives first, the same page says you may estimate the income. Add the pay stubs or statements, report the income and the related deductions and credits, and include a note with the issuer's name and address, the type of income, and what you are doing to get the slip.</p>
    <p>How you send that note depends on how you file. If you file electronically, the CRA says to keep the documents in case it asks later. If you file on paper, attach a copy of the pay stubs or statements and the note, and keep the originals. Estimating is a bridge to a real slip, not a permanent set of numbers. When the slip arrives and it disagrees with what you filed, you correct the assessed return. The route is a change request, which is <a href="/blog/change-tax-return-refile-t1-adj/">how to change a tax return</a>, not a second original return.</p>
    <p>A wrong amount is the employer's to amend. Guide RC4120 tells the employer how to amend, add, replace or cancel a slip after the original return is filed. The individuals' page says that if you have questions about the amounts, contact the issuer. Do not invent a replacement box. Keep the slip with the rest of the file. The <a href="/blog/tax-record-keeping/">record-keeping guide</a> is the system for how long the paper stays. The individuals' page also says the CRA uses box 52, the pension adjustment, when it calculates next year's RRSP or PRPP deduction limit, and that the limit shows up on your notice of assessment or on Form T1028, Your RRSP/PRPP Information for 2025.</p>

    <h2 id="table">Which box goes on which line, and what should you check?</h2>
    <p>Match the box to the line before you match it to a dollar. The individuals' page is the routing. The "what to check" column is the mistake that column usually hides.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the box-to-line-to-check table below, taken from the CRA's T4 page for individuals and guide RC4120 as read on December 10, 2026, plus a labelled illustration of two 2025 T4s whose box 16 amounts total $4,900, which is $865.90 above the published 2025 employee CPP maximum of $4,034.10.</p>
    <div class="table-wrapper">
        <table>
            <caption>T4 box, return line, and what to check. Routing is the CRA T4 page for individuals, read December 10, 2026. Employer filling rules cited in the last column are guide RC4120, read the same day.</caption>
            <thead>
                <tr><th>Box or code</th><th>What it is</th><th>Where it goes</th><th>What to check</th></tr>
            </thead>
            <tbody>
                <tr><td>14</td><td>Employment income</td><td>Line 10100</td><td>It already includes taxable benefits and code 40. Do not add those again.</td></tr>
                <tr class="highlight-row"><td>16 and 17</td><td>Employee CPP (box 16) or QPP (box 17)</td><td>Schedule 8 or Form RC381, then lines 30800 and 22215</td><td>Total every slip. Outside Quebec the amount is in box 16. In Quebec it is in box 17.</td></tr>
                <tr><td>16A and 17A</td><td>Second CPP or second QPP contributions</td><td>Schedule 8 or Form RC381, then line 22215</td><td>Blank is normal when pensionable earnings stayed at or under the first ceiling.</td></tr>
                <tr><td>18</td><td>Employee EI premiums</td><td>Line 31200</td><td>The employer's share is not on the slip. Compare the total of every box 18 with the year's maximum.</td></tr>
                <tr><td>22</td><td>Income tax deducted</td><td>Line 43700</td><td>Federal plus provincial or territorial tax, except Quebec's provincial tax, which is not in this box.</td></tr>
                <tr><td>24</td><td>EI insurable earnings</td><td>Not a line of income. Used with the EI overpayment at line 45000</td><td>For 2025, RC4120 caps the reported amount at $65,700. It is often equal to box 14, and it is not added to box 14.</td></tr>
                <tr><td>26</td><td>CPP/QPP pensionable earnings</td><td>Not a line of income. Used with the CPP overpayment at line 44800</td><td>For 2025, RC4120 caps it at the additional maximum pensionable earnings of $81,200. Do not add it to income.</td></tr>
                <tr><td>40</td><td>Other taxable allowances and benefits</td><td>Do not report it again. Already in box 14</td><td>Employer RRSP or FHSA contributions are a common code 40 amount, and they are also in box 14.</td></tr>
                <tr><td>42</td><td>Employment commissions</td><td>Line 10120, and already in box 14</td><td>Line 10120 is a subset. It is not a second salary.</td></tr>
                <tr><td>44</td><td>Union dues</td><td>Line 21200</td><td>RC4120 says to use this box only if the employer and the union agree that the union will not issue receipts. Initiation fees are not included.</td></tr>
                <tr><td>46</td><td>Charitable donations</td><td>Line 1 of Schedule 9, then line 34900</td><td>Only amounts the employer deducted and sent to a registered charity.</td></tr>
                <tr><td>52</td><td>Pension adjustment</td><td>Line 20600</td><td>Not income and not a deduction. The CRA uses it for next year's RRSP or PRPP room. It is reported in dollars only.</td></tr>
                <tr><td>55 and 56</td><td>Quebec PPIP premiums and PPIP insurable earnings</td><td>Quebec residents on December 31 see line 31205 for box 55. Other residents see line 31200. Box 56 is the earnings used for box 55</td><td>RC4120 says to report box 56 up to a maximum of $98,000 for 2025, and to leave it blank when it equals box 14, when there are no insurable earnings, or when the insurable earnings are over that maximum.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="income">Which "other information" codes are already inside box 14?</h2>
    <p>The bottom of the slip is a list of codes, not a second salary. The <a href="${T4U}">individuals' page</a> says that area covers commissions, taxable allowances and benefits, deductible amounts and other entries. For the codes most employees see, the instruction is not to report the amount again, because it is already in box 14.</p>
    <p>That group includes code 34 for personal use of the employer's automobile, code 36 for an interest-free or low-interest loan, code 38 for security-option benefits, code 40 for other taxable allowances and benefits, and code 86 for a security-options election. Code 42, employment commissions, is also entered on line 10120, and the page says it is already in box 14. Code 43, the Canadian Armed Forces and police deduction, goes on line 24400 and is already in box 14. An employer contribution to a group RRSP or an FHSA is a common code 40 amount. RC4120 says to enter code 40 and to include that amount in box 14 as well. The official RRSP receipt or the T4FHSA is a separate slip. Code 40 does not replace it.</p>
    <p>A few codes are deductions or exempt amounts, not extra pay. Code 39, the security-options deduction under paragraph 110(1)(d), and code 41, the deduction under paragraph 110(1)(d.1), both go on line 24900. Code 77, workers' compensation benefits repaid to the employer, goes on line 22900. Code 85, employee-paid premiums for a private health services plan, is pointed at lines 33099 and 33199. Code 87 is the emergency-services volunteer exempt amount. Guide RC4120 says a government, municipality or public authority leaves the first $1,000 of that volunteer pay out of box 14 and reports the exempt amount, up to $1,000, under code 87. Codes 66 and 67, the retiring allowances, are not in box 14. They go to line 13000. Code 71 is employment income exempt under the Indian Act. The page says not to enter it on line 10100, and points to Form T90.</p>

    <h2 id="cpp">How do boxes 16, 17, 16A and 17A work when you had two employers?</h2>
    <p>Add the slips, then let Schedule 8 compare the total with the year's maximum. The <a href="${T4U}">individuals' page</a> says to use the total of boxes 16 and 17 from all your T4 slips on Schedule 8 or Form RC381, whichever applies, to calculate lines 30800 and 22215. Boxes 16A and 17A are totalled the same way for the second contribution, which the page puts on line 22215. Box 16 is CPP when the province of employment is not Quebec. Box 17 is QPP when it is Quebec. The employer's share is not on the slip. RC4120 says not to report it.</p>
    <p>The 2025 ceilings are on the CRA tables, and they are the ceilings for a 2025 slip, not for a 2026 paycheque. The <a href="${CPP}">CPP rates table</a> shows, for 2025, maximum pensionable earnings of $71,300, a basic exemption of $3,500, maximum contributory earnings of $67,800, an employee and employer rate of 5.95%, a maximum employee and employer contribution of $4,034.10, and a maximum self-employed contribution of $8,068.20. The <a href="${CPP2}">CPP2 table</a> shows, for 2025, additional maximum pensionable earnings of $81,200, a rate of 4%, a maximum employee and employer contribution of $396, and a maximum self-employed contribution of $792. Later years are a different article: <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and self-employed people</a>.</p>
    <p>The rates page defines that $4,034.10 as the most the employee and the employer must each pay in a year for their employment with that employer. A second employer has a second employment. Each can withhold up to that maximum. The basic exemption is also described per employment: if you will earn less than $3,500 during the annual employment with that employer, that employer is not required to withhold CPP. Two modest jobs can therefore each apply an exemption. Two larger jobs can each withhold a contribution that is legal for that job and still too high once the slips are added. <a href="${L448}">Line 44800</a> is where that excess is claimed, and only after Schedule 8 or Form RC381.</p>
    <p>The line 44800 page, written for people who lived outside Quebec on December 31, 2025, says to complete Schedule 8, or Form RC381 if that is the one that applies, and to enter any overpayment on line 44800. The CRA refunds the excess contributions or uses them to reduce a balance owing. Residents of Quebec on that date do not use line 44800. The page says any excess QPP is claimed on the Revenu Québec return. This article does not state a QPP maximum. The CRA table above is the CPP table.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Nadia, two 2025 T4s, outside Quebec</div>
        <p>Nadia is a labelled illustration, not a real filer. Both slips show a province of employment other than Quebec, so the contributions are in box 16. The incomes and the box 16 amounts below are assumed figures on the illustration slips. They are not a payroll-formula result, and this page does not claim they equal 5.95% of anything. The slips show no amount in box 16A, so the illustration does not touch the $396 CPP2 maximum.</p>
        <div class="table-wrapper">
            <table>
                <caption>Illustration only. Box 14 and box 16 are assumed slip amounts. The total and the $865.90 difference are this page's arithmetic. The $4,034.10 maximum is the 2025 employee figure on the CRA CPP rates table.</caption>
                <thead>
                    <tr><th>Illustration slip</th><th>Box 14</th><th>Box 16</th></tr>
                </thead>
                <tbody>
                    <tr><td>Employer Cedar</td><td>$48,000</td><td>$2,800</td></tr>
                    <tr><td>Employer Birch</td><td>$39,000</td><td>$2,100</td></tr>
                    <tr><td>Total on the two slips</td><td>$87,000</td><td>$4,900</td></tr>
                    <tr class="highlight-row"><td>2025 maximum employee CPP contribution</td><td></td><td>$4,034.10</td></tr>
                    <tr><td>Illustration difference (total box 16 minus that maximum)</td><td></td><td>$865.90</td></tr>
                </tbody>
            </table>
        </div>
        <p>The $87,000 is the two illustration incomes added together, which is the employment income those slips would put on line 10100. The $4,900 is $2,800 plus $2,100. Subtracting the published maximum of $4,034.10 leaves $865.90. That subtraction is the information this page adds. It is not the number Schedule 8 will print, because Schedule 8 also sorts the base contribution from the enhanced contribution, and the line 44800 page tells you to use the schedule rather than a homemade line. Each illustration contribution is under $4,034.10, which fits the rule that one employer stops at the maximum for that employment. The total is over the maximum, which is why two slips have to be read together.</p>
    </div>
    <p>Box 26 is the pensionable earnings the employer used for boxes 16, 16A, 17 and 17A. The individuals' page says so, and it points a CPP overpayment to line 44800. RC4120 says to report those earnings up to the additional maximum pensionable earnings, which it states as $81,200 for 2025, even if CPP was not withheld on all of them. In many cases box 26 equals box 14. It is still not income. Leave it off line 10100.</p>

    <h2 id="ei">Where do box 18 and box 24 go, and when is EI overpaid?</h2>
    <p>Box 18 is the employee's EI premium, and it goes on line 31200. The <a href="${T4U}">individuals' page</a> says to enter that amount there. Box 24 is the insurable earnings the employer used to calculate box 18. It is not entered as income. The page sends an EI overpayment to <a href="${L450}">line 45000</a>.</p>
    <p>The <a href="${EI}">EI rates table</a> shows the 2025 employee ceiling. Outside Quebec, maximum insurable earnings are $65,700, the employee rate is 1.64%, and the maximum annual employee premium is $1,077.48. The maximum annual employer premium on that row is $1,508.47. In Quebec the same maximum insurable earnings are $65,700, the employee rate is 1.31%, and the maximum employee premium is $860.67. RC4120 tells the employer to report insurable earnings in box 24 up to $65,700 for 2025. The 2026 and 2027 rows are a different page: <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums and maximum insurable earnings</a>.</p>
    <p>Line 45000 says that if you contributed more in EI premiums than you had to, you claim the difference on that line. The CRA refunds the excess or uses it against a balance owing. If the difference is $1 or less, you may not receive a refund. Repaying EI benefits you were overpaid is not this line. The page says that repayment may belong on line 23200. Quebec residents who complete Schedule 10 enter the amount from line 23 of that schedule on line 45000, and the page says the excess is reduced by PPIP premiums that have to be paid. This article does not recompute Schedule 10.</p>
    <p>As with CPP, the ceiling the employer applies is the ceiling for that employment. Two employers can each withhold EI. You total box 18 from every T4 and compare it with the maximum for your province of residence at year-end, using line 31200 and, if you were over the maximum, line 45000. Nadia's illustration above does not include box 18, so it is not an EI example. Use the EI maximum that matches the year on the slip. A 2025 T4 uses the 2025 maximum, even if you are reading the slip in 2026.</p>

    <h2 id="rest">What about tax withheld, union dues, donations, dental benefits and the pension adjustment?</h2>
    <p>Box 22 is income tax deducted, and it goes on line 43700. RC4120 says the total includes federal, provincial (except Quebec) and territorial tax, and that a garnishment for old tax arrears is not included. It is a prepayment. It is not the tax you owe. Box 44 is union dues for line 21200. The guide says to use that box only if the employer and the union agree that the union will not issue receipts, and that initiation fees and strike pay are left out. If a union receipt covers the same dues, do not claim both. Box 46 is charitable donations the employer deducted from pay. The individuals' page puts that amount on line 1 of Schedule 9 and points to line 34900. A gift you made outside payroll needs its own receipt.</p>
    <p>Box 45 is a dental-benefit code, not income. For 2023 and later years the employer reports whether you or a family member was eligible, on December 31, for dental coverage the employer offered. The individuals' page says the codes support the Canadian Dental Care Plan and that you do not report them. Box 52 is the pension adjustment. The page says it is not income or a deduction, that you enter it on line 20600, and that the CRA uses it for next year's RRSP or PRPP limit. RC4120 says to report it in dollars only. A blank box 52 does not mean your RRSP room is unlimited. The room is on the notice of assessment. Boxes 55 and 56 are Quebec PPIP. Quebec residents on December 31 use line 31205 for box 55. Everyone else uses line 31200. RC4120 says to report box 56 up to a maximum of $98,000 for 2025, and to leave it blank when it equals box 14, when there are no insurable earnings, or when the insurable earnings are over that maximum.</p>

    <h2 id="provinces">Why would one employer issue two T4s?</h2>
    <p>Because the province of employment changed, or because the "Other information" area ran out of room. RC4120 says that if you worked in more than one province or territory, the employer fills out a separate slip for each, with the remuneration and the related CPP, QPP, EI, PPIP and income tax for that location. Box 10 is the province of employment, which is not always the province where you live or where the head office sits.</p>
    <p>The guide's own 2025 example is one employee who earned $30,000 in Ontario from January to June and $40,000 in Quebec for the rest of the year, with the same employer. The Ontario slip shows box 14 of $30,000 and box 24 of $30,000. The Quebec slip shows box 14 of $40,000 and box 24 of $35,700, which the guide calculates as the 2025 maximum insurable earnings of $65,700 minus the $30,000 already on the Ontario slip. Those figures are the guide's, for one employer and two provinces. They are not Nadia's illustration.</p>
    <p>More than six "Other information" codes also produce a second slip. RC4120 says to use an additional T4 and not to repeat the amount already in box 14. On that extra slip the guide says to enter only the employer's name and address, the employee's name and social insurance number, the province code, any CPP, QPP or EI exempt status that applies, pensionable and insurable earnings of zero, box 45, and the extra codes. If you add the two box 14 amounts from that pair, you will double the wages. Read the second slip as a continuation, not as a second job, unless box 14 is filled because the province changed.</p>

    <h2>What should you check before you file?</h2>
    <p>Five comparisons catch most T4 errors. None of them requires a new form beyond the lines the CRA already names.</p>
    <ul class="checklist">
        <li>The name and social insurance number match the return. RC4120 tells the employer to file even if the SIN is missing, so a blank box 12 is the employer's problem to fix and still your income to report.</li>
        <li>Box 14 matches your own record of pay. Codes at the bottom that the individuals' page says are already in box 14 are not added a second time.</li>
        <li>Every T4 is in the pile, including a slip from a job you left. The total of boxes 16 and 17, and of boxes 16A and 17A, is what Schedule 8 sees.</li>
        <li>Box 22 is copied to line 43700. It is tax already paid, not tax owing.</li>
        <li>Box 52 is copied to line 20600 even though it is not income and not a deduction. The CRA uses the amount when it calculates next year's RRSP or PRPP limit, so leaving it off can make that limit wrong.</li>
    </ul>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is code 40 income on top of box 14?</h3>
    <p>No. The CRA's T4 page says not to report code 40, because the amount is already included in box 14. Adding it again taxes the same benefit twice.</p>
    <h3>Does box 24 or box 26 get added to income?</h3>
    <p>No. They are the insurable and pensionable earnings the employer used to calculate EI and CPP. Employment income is box 14, on line 10100.</p>
    <h3>Which CPP maximum applies to two jobs in 2025?</h3>
    <p>The published employee maximum of $4,034.10 for the first contribution, and $396 for CPP2, from the CRA's 2025 tables. Each employer can withhold up to the maximum for that employment. You total the slips on Schedule 8. Outside Quebec, an overpayment goes on line 44800. Quebec residents use the Quebec return for a QPP excess, and line 44800 does not apply.</p>
    <h3>When should the 2025 slip be in my hands?</h3>
    <p>Guide RC4120 says employees must be given their T4 slips by the last day of February following the year, and it prints March 2, 2026 as the 2025 filing due date for most people. The tax-slips page says T4 slips are sent by the end of February.</p>
    <h3>Can a missing slip be left off the return?</h3>
    <p>No. The CRA says to ask the issuer, to look in My Account once the issuer has filed the slip, or to estimate the income from pay stubs and include a note naming the issuer. Report the income either way.</p>
    <h3>What if box 18 from two employers is over the EI maximum?</h3>
    <p>Claim the difference on line 45000 if you contributed more than you had to. For 2025 the employee maximum outside Quebec is $1,077.48, and in Quebec it is $860.67. The CRA says a difference of $1 or less may not be refunded.</p>
    <h3>Does box 52 reduce my taxes this year?</h3>
    <p>No. The CRA says it is not income and not a deduction. You enter it on line 20600 so the CRA can calculate next year's RRSP or PRPP limit.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4U}">Canada Revenue Agency: T4 slip, Statement of Remuneration Paid, information for individuals</a>, reviewed December 10, 2026</li>
        <li><a href="${RC}">Canada Revenue Agency: guide RC4120, Employers' Guide – Filing the T4 Slip and Summary</a>, reviewed December 10, 2026</li>
        <li><a href="${SLIPS}">Canada Revenue Agency: tax slips, including how to handle a missing slip</a>, reviewed December 10, 2026</li>
        <li><a href="${CPP}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions</a>, reviewed December 10, 2026</li>
        <li><a href="${CPP2}">Canada Revenue Agency: second additional CPP contribution (CPP2) rates and maximums</a>, reviewed December 10, 2026</li>
        <li><a href="${EI}">Canada Revenue Agency: EI premium rates and maximums</a>, reviewed December 10, 2026</li>
        <li><a href="${L448}">Canada Revenue Agency: line 44800, CPP or QPP overpayment</a>, reviewed December 10, 2026</li>
        <li><a href="${L450}">Canada Revenue Agency: line 45000, employment insurance overpayment</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/t4a-slip-explained-canada/">T4A slip: pensions, fees and scholarships</a></li>
        <li><a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions: rates, YMPE and what you pay</a></li>
        <li><a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums and maximum insurable earnings</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return after you have filed</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a></li>
        <li><a href="/blog/t5008-slip-cost-base-canada/">The T5008 slip and your cost base</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital on T3 and T5 slips</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip is the start of the return, not the end of it.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 lines employees actually use, including employment income, the CPP credit and deduction, and the slips people forget to add. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t5-slip-explained-canada/">T5 slip: every box and where it goes</a> &middot; <a href="/blog/t4e-slip-explained-canada/">T4E slip: taxes on EI benefits and repayments</a> &middot; <a href="/blog/t4a-slip-explained-canada/">T4A slip explained: box 020, 048 and other income codes</a> &middot; <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions for employees and self-employed people</a> &middot; <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums and the maximum insurable earnings</a> &middot; <a href="/blog/change-tax-return-refile-t1-adj/">Changing a return the CRA has already assessed</a> &middot; <a href="/blog/tax-record-keeping/">What tax records to keep</a> &middot; <a href="/blog/t3-slip-explained-canada/">T3 slip explained</a> &middot; <a href="/blog/t4fhsa-slip-explained-canada/">T4FHSA slip explained</a> &middot; <a href="/blog/t2200-declaration-conditions-employment-canada/">Form T2200</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t4SlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't4-slip-explained-canada',
  title: 'T4 Slip Explained: What Every Box Means on Your Canadian Tax Return',
  excerpt:
    'What each T4 box means on a Canadian tax return: where boxes 14, 16, 18, 22, 24, 26, 44, 46 and 52 go, the February deadline, and a worked 2025 CPP overpayment when you have two slips.',
  content,
});
