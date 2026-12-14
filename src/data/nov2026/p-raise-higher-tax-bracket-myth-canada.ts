import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/taxes/brackets-basics/';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const CPP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html';
const CPP2 = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html';
const EI = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html';
const CCB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html';
const CGEB = 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit.html';
const RC4210 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4210/canada-groceries-essentials-benefit.html';
const RRSP = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html';
const LIMITS = 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html';

const disclaimer = `General education, not tax, payroll or benefits advice. Federal and Ontario bracket rates for the 2026 tax year are from the Canada Revenue Agency's current-year rates page, read on December 14, 2026. The 2027 bracket starting points, the basic personal amount, and the benefit-chart figures are from the CRA indexation page read the same day. Canada Pension Plan and Employment Insurance ceilings are from the CRA payroll tables read the same day. The Canada child benefit percentages are from the CRA calculation page for July 2025 to June 2026. The groceries benefit maximums are from guide RC4210 for July 2026 to June 2027. Sam, the $50,000 salary, the $62,000 salary and the $2,000 RRSP deduction are a labelled illustration. The dollar results are this page's arithmetic from those published rates, rounded to the nearest cent on each slice. Ontario's basic personal amount, surtax and health premium are not in the worksheet because the rates page does not print them. Your pay stub and your notice of assessment are the authority for your own year.`;

const content = `<div class="container">

    <div class="hook">
        A raise that steps over a bracket line feels, on the kitchen-table version of tax, like the whole paycheque just got more expensive. <span class="highlight">It does not.</span> Only the dollars above the line move to the higher rate, which is the point of the guides in our <a href="${HUB}">tax brackets hub</a>.
    </div>

    <p>No. A raise that crosses a bracket does not tax your whole income at the new rate, and it does not cut take-home pay. Only the dollars above the threshold are taxed at the higher rate. For 2026, the Canada Revenue Agency prints the federal brackets and Ontario's brackets, and Canada Pension Plan and Employment Insurance contributions stop once earnings hit published ceilings.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Canada taxes taxable income in layers. The rate on the next dollar is the marginal rate. The rate on all of your income is the average rate, and it is lower.</li>
            <li>For income earned in 2026, the CRA's rates page puts federal tax at 14% up to $58,523, then 20.5%, 26%, 29% and 33%. Ontario, on the same page, is 5.05% up to $53,891, then 9.15%, 11.16%, 12.16% and 13.16%.</li>
            <li>Employee CPP in 2026 is 5.95% between a $3,500 exemption and pensionable earnings of $74,600, a maximum of $4,230.45, plus 4% from there to $85,000. EI outside Quebec is 1.63% up to $68,900, a maximum of $1,123.07.</li>
            <li>A benefit that shrinks as income rises can add to the cost of a raise. The child-benefit calculation page prints those percentages for July 2025 to June 2026. The groceries benefit's reduction percentage is not on the pages read for this article.</li>
            <li>An RRSP deduction, claimed on line 20800, reduces income tax. It can take dollars back out of a higher bracket. It does not change the CPP or EI already calculated on employment earnings.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#myth">The bracket myth</a></li>
            <li><a href="#marginal">Marginal rate and average rate</a></li>
            <li><a href="#federal">2026 federal brackets</a></li>
            <li><a href="#ontario">Ontario's 2026 brackets</a></li>
            <li><a href="#payroll">CPP and EI in 2026</a></li>
            <li><a href="#benefits">When a benefit shrinks</a></li>
            <li><a href="#rrsp">The RRSP as a bracket lever</a></li>
            <li><a href="#example">A labelled raise, before and after</a></li>
            <li><a href="#left-out">What the worksheet leaves out</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="myth">Does a raise that crosses a tax bracket cut your take-home pay?</h2>
    <p>No. Take-home pay still rises. The higher rate applies only to the slice of taxable income that sits above the threshold you just crossed. Every dollar below that threshold keeps the rate it already had.</p>
    <p>Think of the brackets as stacked bands, not as a single rate that swallows the year. The <a href="${RATES}">CRA's current-year rates page</a> says each rate applies only to the corresponding income bracket, not to all income, and that provincial or territorial tax applies in addition to federal tax. A move from the 14% federal band into the 20.5% band changes the tax on the overflow. It does not reprice the income that was already inside the 14% band.</p>
    <p>A pay stub can still look harsh in the week the raise lands. Payroll software annualizes a change and withholds as if the new rate of pay ran all year. That withholding is an estimate. The return, filed the next spring, uses the income you actually received and the brackets for that tax year. A bonus that looks over-withheld is the same mechanism, covered in <a href="/blog/bonus-tax-canada/">bonus tax</a>. The full bracket lists, without a before-and-after raise, are <a href="/blog/federal-tax-brackets/">federal tax brackets</a> and <a href="/blog/provincial-tax-rates/">provincial tax rates</a>. Take-home at fixed salaries across the country is <a href="/blog/salary-after-tax-by-province-canada/">salary after tax by province</a>.</p>

    <h2 id="marginal">What is the difference between a marginal rate and an average rate?</h2>
    <p>The marginal rate is the tax on your next dollar. The average rate is total tax divided by total income. The average rate is the one that describes the year. The marginal rate is the one that describes a raise, a bonus or a deduction.</p>
    <p>People mix them up because a single percentage is easier to remember than a stack. If someone at $62,000 of taxable income in Ontario hears "you are in the 20.5% federal bracket," that sentence is true of the top slice and false of the year. On the 2026 federal table, the first $58,523 is still taxed at 14%. Federal tax on $62,000, before any credit, is $8,906.01 in the worked example below. Divided by $62,000, that is 14.36%. The marginal federal rate on the next dollar is 20.5%. Both numbers come from the same table. They answer different questions.</p>
    <p>Ontario works the same way on top of the federal tax, not instead of it. At $62,000 the Ontario bracket tax in the example is $3,463.47, which is 5.59% of that income, while the next Ontario dollar is taxed at 9.15%. Federal plus Ontario bracket tax is $12,369.48, or 19.95% of $62,000. The combined marginal rate on the next dollar, still ignoring surtax, is 20.5% plus 9.15%, or 29.65%. Planning a raise off 29.65% prices only the next dollar. Planning the year off 29.65% overstates the bill.</p>
    <p>Credits sit beside this, not inside it. The <a href="${INDEX}">indexation page</a> lists a maximum basic personal amount of $16,452 for 2026 for someone whose net income is at or below the start of the 29% bracket, which that page puts at $181,440. The rates page puts the first federal rate at 14%. This page treats the credit as $16,452 times 14%, which is $2,303.28, and says so wherever that product appears. The line-by-line credit, including the income test that shrinks the amount above the 29% threshold, is <a href="/blog/basic-personal-amount-canada/">the basic personal amount</a>. How the layers fit together in plain language is <a href="/blog/how-canadian-taxes-work/">how Canadian taxes work</a>.</p>

    <h2 id="federal">What are the federal tax brackets for 2026?</h2>
    <p>Five bands, on the CRA rates page, for income earned in 2026 and applied to the 2026 return filed in 2027. Each band taxes only its own slice.</p>
    <div class="table-wrapper">
        <table>
            <caption>Federal tax on taxable income earned in 2026 (Canada Revenue Agency current-year rates page)</caption>
            <thead><tr><th>Taxable income from</th><th>Up to</th><th>Federal rate</th></tr></thead>
            <tbody>
                <tr><td>$0</td><td>$58,523</td><td>14%</td></tr>
                <tr><td>$58,523.01</td><td>$117,045</td><td>20.5%</td></tr>
                <tr><td>$117,045.01</td><td>$181,440</td><td>26%</td></tr>
                <tr><td>$181,440.01</td><td>$258,482</td><td>29%</td></tr>
                <tr><td>$258,482.01</td><td>No upper limit on the page</td><td>33%</td></tr>
            </tbody>
        </table>
    </div>
    <p>The rates page prints the 2026 brackets only. It does not include a 2027 rate table. The indexation page, updated November 26, 2026, already lists where the named higher brackets begin in 2027: the 20.5% bracket at $60,044, the 26% bracket at $120,088, the 29% bracket at $186,157 and the 33% bracket at $265,203. The indexation increase on that page is 2.6% for 2027 and 2.0% for 2026. The worked example in this article uses the 2026 rates page, not the 2027 starting points.</p>
    <p>A threshold is a line in taxable income, which is income after deductions. Employment income and taxable income are the same number only when there are no deductions. An RRSP claim, union dues or other deductions move the line you are measured against. The brackets do not look at your gross salary by themselves.</p>

    <h2 id="ontario">What are Ontario's tax brackets for 2026?</h2>
    <p>Five bands, printed on the same CRA rates page under the heading for Ontario's 2026 rate. The page says the rate follows your province or territory of residence on December 31, 2026.</p>
    <div class="table-wrapper">
        <table>
            <caption>Ontario tax on taxable income for 2026, as printed on the CRA current-year rates page</caption>
            <thead><tr><th>Taxable income from</th><th>Up to</th><th>Ontario rate</th></tr></thead>
            <tbody>
                <tr><td>$0</td><td>$53,891</td><td>5.05%</td></tr>
                <tr><td>$53,891.01</td><td>$107,785</td><td>9.15%</td></tr>
                <tr><td>$107,785.01</td><td>$150,000</td><td>11.16%</td></tr>
                <tr><td>$150,000.01</td><td>$220,000</td><td>12.16%</td></tr>
                <tr><td>$220,000.01</td><td>No upper limit on the page</td><td>13.16%</td></tr>
            </tbody>
        </table>
    </div>
    <p>Two Ontario features are absent from that table. The rates page does not print Ontario's surtax, and it does not print the Ontario health premium. Both can raise the tax on a higher income. This article does not fill them in from memory. The worksheet below is Ontario bracket tax only. If your question is the full provincial bill, use the return or the payroll formulas, and read <a href="/blog/provincial-tax-rates/">provincial tax rates</a> for the wider map. Quebec is not on the CRA rates page at all. The page tells Quebec residents to use Revenu Québec.</p>
    <p>Ontario's first threshold, $53,891, is not the same number as the federal first threshold, $58,523. A raise can cross one and not the other. The labelled example below is built so the raise crosses both, which is the case people worry about, and it still does not tax the whole raise at the new pair of rates.</p>

    <h2 id="payroll">How much CPP and EI come off a 2026 paycheque?</h2>
    <p>They come off pensionable and insurable earnings, up to a ceiling, and they are not income tax. Once the ceiling is reached, a further raise does not add more of that contribution.</p>
    <p>The <a href="${CPP}">CPP rates table</a> for 2026 shows maximum pensionable earnings of $74,600, a basic exemption of $3,500, a maximum contributory earnings figure of $71,100, an employee and employer rate of 5.95%, and a maximum employee contribution of $4,230.45. The self-employed maximum on that row is $8,460.90, both halves. For 2027 the same table shows $76,700, the same $3,500 exemption, a rate of 5.75% and a maximum employee contribution of $4,209.00. The worked example uses 2026.</p>
    <p>A second contribution, CPP2, starts only above the first ceiling. The <a href="${CPP2}">CPP2 table</a> for 2026 shows additional maximum pensionable earnings of $85,000, a rate of 4% and a maximum employee contribution of $416. The 2027 row is $87,400, still 4%, and a maximum of $428. Someone whose salary is already above $85,000 does not pay more CPP or CPP2 on a further raise in 2026. Someone between $74,600 and $85,000 pays the 4% piece on that band and no more of the 5.95% piece.</p>
    <p>Employment Insurance outside Quebec, on the <a href="${EI}">EI rates table</a>, uses maximum insurable earnings of $68,900 in 2026, a rate of 1.63% and a maximum annual employee premium of $1,123.07. The employer premium on that row is $1,572.30. For 2027 the table shows $70,800, a rate of 1.64% and an employee maximum of $1,161.12. Quebec has its own EI rate on the same page. This article does not restate it. The contribution guides with the year-by-year tables are <a href="/blog/cpp-contributions-employees-self-employed-canada/">CPP contributions</a> and <a href="/blog/ei-premiums-maximum-insurable-earnings-canada/">EI premiums</a>.</p>
    <p>On a salary under both ceilings, the employee amounts in this article are the annual rate times the base the CRA describes: pensionable earnings minus $3,500, times 5.95%, and insurable earnings times 1.63%. A real pay stub does that by pay period and can round differently. The annual product is the right comparison for a year-long raise. It is not a replica of one stub.</p>

    <h2 id="benefits">Can a benefit clawback make the effective rate on a raise higher?</h2>
    <p>Yes, when a benefit shrinks as family income rises. That shrinkage is not a tax bracket. It is a separate reduction, and it can sit on top of the marginal tax rate for the year the benefit looks at.</p>
    <p>The Canada child benefit is the clearest published example, and the year on the calculation page matters. The <a href="${CCB}">calculation page</a> walks through July 2025 to June 2026, using 2024 adjusted family net income. Under $37,487 there is no reduction. From there up to $81,222, one eligible child is reduced by 7% of income over $37,487. Two eligible children are reduced by 13.5% of income over the same line. Above $81,222, the page uses a fixed dollar plus a further percentage: $3,061 plus 3.2% for one child, and $5,904 plus 5.7% for two. The page also prints higher percentages for three children and for four or more. Those are the rates it prints. They are not a guess at the next benefit year.</p>
    <p>The <a href="${INDEX}">indexation chart</a> has a 2026 column for the Canada child benefit, and the page says child-benefit increases take effect on July 1. In that column, phase-out begins at adjusted family net income of $38,237, the second threshold is $82,847, and the base phase-out amount for one eligible child is $3,123. The calculation page has not reprinted a percentage beside those newer thresholds. This article does not apply the July 2025 to June 2026 percentages to the later column. Why a payment moves in July is <a href="/blog/why-did-my-ccb-change/">why a Canada child benefit payment changes</a>.</p>
    <p>The goods and services tax credit was renamed. The <a href="${CGEB}">groceries and essentials benefit overview</a> says the Canada Groceries and Essentials Benefit replaced the GST/HST credit in July 2026, that the eligibility, payment calculation and structure are the same, and that a 25% increase in July 2026 remains for five years, from 2026 to 2031. <a href="${RC4210}">Guide RC4210</a> says that for the 2025 base year, which is the payment period from July 2026 to June 2027, you could get up to $679 if you are single, $890 if you are married or have a common-law partner, and $234 for each child under 19. The indexation chart's 2026 column lists an adult maximum of $445 and a single supplement of $234. Adding those two published figures gives $679, the single maximum in the guide. Two times $445 is $890, the couple maximum. The chart says the credit begins to phase out at family net income of $46,432 in that 2026 column. Neither the chart nor RC4210 prints the cents reduced per extra dollar of income. That percentage is not published on the pages used here. The benefit guide on this site is <a href="/blog/gst-hst-credit-groceries-essentials-benefit/">the groceries and essentials benefit</a>.</p>
    <p>A raise in 2026 does not change the groceries benefit for July 2026 to June 2027. Guide RC4210 bases that period on the 2025 return. The child-benefit calculation page still walks through July 2025 to June 2026 using 2024 income, and it says a change in income shows up the following July. It has not printed a July 2026 to June 2027 child-benefit schedule. The tax brackets, by contrast, apply to 2026 income on the 2026 return.</p>

    <h2 id="rrsp">Can an RRSP deduction pull income back down a bracket?</h2>
    <p>It can reduce the income tax on dollars that would otherwise sit in a higher band. It does not change the bracket rates, and it does not rewind CPP or EI that were calculated on employment earnings.</p>
    <p>The <a href="${RRSP}">line 20800 page</a>, written for the 2026 return, says deductible RRSP and PRPP contributions can be used to reduce your income tax. The deadline it prints for contributing toward that 2026 deduction is March 1, 2027. The <a href="${LIMITS}">registered-plans limits table</a> shows an RRSP dollar limit of $33,810 for 2026. Your own room can be lower. It is on the notice of assessment, not in a national table. How room is built is <a href="/blog/rrsp-deduction-limit-explained/">the RRSP deduction limit</a>.</p>
    <p>Because the deduction reduces tax and the brackets apply in slices, a deduction that comes off the top slice is worth the marginal rate on that slice, federal and provincial. A deduction that is larger than the slice above a threshold spills into the band below and is worth less per dollar. That is the lever. It is also why a deduction is not worth the same amount to every worker who writes the same cheque.</p>

    <h2 id="example">How much of a raise is left after tax, CPP and EI?</h2>
    <p>In the labelled Ontario example below, $8,245.92 of a $12,000 raise is left after the extra federal bracket tax, Ontario bracket tax, employee CPP and employee EI. The other $3,754.08 is those four items. Take-home, on this worksheet, goes up.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> Sam, a labelled example, is an Ontario resident whose only income is employment income. It rises from $50,000 to $62,000 in the 2026 tax year, crossing both the Ontario line at $53,891 and the federal line at $58,523. Of the $12,000, $8,245.92 remains after the extra federal tax, Ontario bracket tax, employee CPP and employee EI. Taxing the whole raise at the new bracket rates would have been $3,558 of income tax. The brackets actually add $2,844.48. Both totals are this page's arithmetic from the CRA's published 2026 rates.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Sam's raise, 2026 tax year, Ontario</div>
        <p>Sam has no other income, no RRSP deduction in the first two columns, and no children. Taxable income is treated as equal to the salary. Each slice is rounded to the nearest cent before it is added. The federal basic personal amount credit of $2,303.28 is the same at both salaries because both are under $181,440, so it does not change how much of the raise is kept. Ontario's basic amount, surtax and health premium are not applied. CPP uses 5.95% of earnings above $3,500. EI uses 1.63% of earnings. Both salaries are under the 2026 ceilings, so neither contribution is capped.</p>
    </div>
    <div class="table-wrapper">
        <table>
            <caption>Illustration worksheet for Sam, an example Ontario employee, 2026 tax year. Dollar results are this page's arithmetic from CRA rates. Not a pay stub.</caption>
            <thead><tr><th>Item</th><th>Salary $50,000</th><th>Salary $62,000</th><th>The $12,000 raise</th></tr></thead>
            <tbody>
                <tr><td>Federal bracket tax</td><td>$7,000.00</td><td>$8,906.01</td><td>$1,906.01</td></tr>
                <tr><td>Ontario bracket tax</td><td>$2,525.00</td><td>$3,463.47</td><td>$938.47</td></tr>
                <tr><td>Employee CPP</td><td>$2,766.75</td><td>$3,480.75</td><td>$714.00</td></tr>
                <tr><td>Employee EI</td><td>$815.00</td><td>$1,010.60</td><td>$195.60</td></tr>
                <tr><td>Left after those four</td><td>$36,893.25</td><td>$45,139.17</td><td>$8,245.92</td></tr>
                <tr><td>Same four, after the federal basic personal amount credit</td><td>$39,196.53</td><td>$47,442.45</td><td>$8,245.92</td></tr>
            </tbody>
        </table>
    </div>
    <p>The raise is not taxed as one lump at 20.5% and 9.15%. Of the $12,000, $8,523 is still inside the 14% federal band (from $50,000 up to $58,523) and $3,477 is in the 20.5% band. That is $1,193.22 plus $712.79, which is the $1,906.01 of extra federal tax. On the Ontario side, $3,891 is still inside the 5.05% band (from $50,000 up to $53,891) and $8,109 is in the 9.15% band. That is $196.50 plus $741.97, which is the $938.47 of extra Ontario tax.</p>
    <p>If the whole $12,000 were taxed at the new rates, federal tax on the raise would be $2,460.00 and Ontario tax would be $1,098.00, together $3,558.00. The brackets charge $2,844.48. The difference, $713.52, is the tax the myth adds and the law does not. CPP and EI still take $714.00 and $195.60, because this raise is below both ceilings. The all-in cost of the raise on this worksheet is 31.28% ($3,754.08 divided by $12,000). The marginal tax rate on the next dollar after $62,000, still below the ceilings, is 20.5% plus 9.15% plus 5.95% plus 1.63%, or 37.23%. The raise as a whole is cheaper than the next dollar, because part of the raise never reached the higher bands.</p>
    <div class="example-box">
        <div class="example-title">Illustration: Sam deducts $2,000 on the 2026 return</div>
        <p>The $2,000 is an example deduction, not a recommendation, and it is within the $33,810 dollar limit. At $62,000, the entire $2,000 sits above both thresholds, so it comes off the 20.5% federal slice and the 9.15% Ontario slice. Federal bracket tax falls by $410.00. Ontario bracket tax falls by $183.00. Together that is $593.00 of bracket tax, before any Ontario surtax. Employee CPP and EI do not fall, because they follow employment earnings, not the deduction. The line 20800 page says a deductible contribution can reduce income tax. It does not print Sam's $593.00. That figure is this page's multiplication.</p>
    </div>

    <h2 id="left-out">What does this worksheet leave out on purpose?</h2>
    <p>Everything that would change the dollar and is not on the pages used for the arithmetic. Leaving it out is more honest than inventing it.</p>
    <ul>
        <li><strong>Ontario surtax and the Ontario health premium.</strong> Not printed on the CRA rates table used here.</li>
        <li><strong>Ontario's basic personal amount.</strong> The federal amount is in the indexation chart. A 2026 Ontario amount is not on the pages this example uses, so it is not subtracted.</li>
        <li><strong>The Canada employment amount, and the credits for CPP and EI contributions.</strong> They would lower tax a little. They are omitted so the worksheet stays tied to the bracket rates and the payroll ceilings.</li>
        <li><strong>Quebec.</strong> Different provincial tax, a federal abatement, the Quebec Pension Plan and a different EI rate. None of those are calculated here.</li>
        <li><strong>Withholding.</strong> The stub can take more, or less, than the return. The table is the return's shape, done once for the year.</li>
    </ul>
    <p>If you want a different salary, the <a href="/blog/canada-income-tax-calculator/">income tax calculator</a> is the place to type it. This page's job is the raise that crosses a line, with the arithmetic shown.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Will take-home pay fall after a small raise that crosses a bracket?</h3>
    <p>Not because of the bracket. The higher rate hits only the dollars above the threshold. CPP and EI can take a slice as well, until their ceilings, and a benefit can shrink later. The pay still goes up unless something outside the bracket, such as lost hours, eats the raise.</p>
    <h3>Is the marginal rate the rate on my whole salary?</h3>
    <p>No. It is the rate on the next dollar of taxable income. The rate on the whole salary is the average rate, which is lower in a graduated system.</p>
    <h3>Do 2027 brackets already exist?</h3>
    <p>The indexation page lists where the 20.5%, 26%, 29% and 33% federal brackets begin in 2027. The current-year rates page prints the 2026 table and does not include a 2027 table. This article's example uses 2026.</p>
    <h3>Does a raise this year cut my Canada child benefit this July?</h3>
    <p>Not the July 2026 groceries payment. Guide RC4210 bases July 2026 to June 2027 on the 2025 return. The child-benefit calculation page uses the prior year's return for the payment year it prints, July 2025 to June 2026 from 2024 income. A 2026 raise is not an income figure on either of those printed schedules.</p>
    <h3>Does an RRSP contribution lower CPP?</h3>
    <p>No. CPP follows pensionable employment earnings, up to the ceiling. The deduction reduces income tax. It does not reduce the employment earnings the payroll tables use.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${RATES}">Canada Revenue Agency: current year tax rates and income brackets (2026)</a>, reviewed December 14, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 14, 2026</li>
        <li><a href="${CPP}">Canada Revenue Agency: CPP contribution rates, maximums and exemptions</a>, reviewed December 14, 2026</li>
        <li><a href="${CPP2}">Canada Revenue Agency: second additional CPP contribution rates and maximums</a>, reviewed December 14, 2026</li>
        <li><a href="${EI}">Canada Revenue Agency: EI premium rates and maximums</a>, reviewed December 14, 2026</li>
        <li><a href="${CCB}">Canada Revenue Agency: Canada child benefit, how payments are calculated</a>, reviewed December 14, 2026</li>
        <li><a href="${CGEB}">Canada Revenue Agency: Canada Groceries and Essentials Benefit</a>, reviewed December 14, 2026</li>
        <li><a href="${RC4210}">Canada Revenue Agency: guide RC4210, Canada Groceries and Essentials Benefit</a>, reviewed December 14, 2026</li>
        <li><a href="${RRSP}">Canada Revenue Agency: line 20800, RRSP deduction</a>, reviewed December 14, 2026</li>
        <li><a href="${LIMITS}">Canada Revenue Agency: MP, RRSP, TFSA limits, YMPE and YAMPE</a>, reviewed December 14, 2026</li>
    </ul>

    <div class="cta-section">
        <p><strong>The bracket is a slice, not a verdict on the whole year.</strong></p>
        <p>The Canadian Tax Guide walks through deductions, credits and the marginal rate those decisions actually use.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const raiseHigherTaxBracketMythCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'brackets-basics',
  slug: 'raise-higher-tax-bracket-myth-canada',
  title: 'Will a Raise Push You Into a Higher Tax Bracket and Cut Your Take-Home Pay?',
  excerpt:
    'A raise that crosses a Canadian tax bracket taxes only the dollars above the threshold. A labelled 2026 Ontario example shows the take-home before and after, using CRA rates, CPP and EI.',
  content,
});
