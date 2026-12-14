import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/taxes/brackets-basics/';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30000-basic-personal-amount.html';
const TD1IDX = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/td1-personal-tax-credits-returns/td1-forms-pay-received-on-january-1-later.html';
const TD1 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.txt';
const T8 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jul/other-rates-amounts-26e.csv';
const T8PAGE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026.html';
const T8GUIDE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html';
const T27PDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-27e.pdf';
const CC = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/cc-fd-01-26e.csv';
const T27 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/thrrtsmnts-01-27e.csv';
const T27PAGE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan.html';
const S117 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html';
const S118 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html';
const S248 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html';
const PDF = {
  ab: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ab/td1ab-26e.pdf',
  bc: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1bc/td1bc-26e.pdf',
  mb: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1mb/td1mb-26e.pdf',
  nb: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nb/td1nb-26e.pdf',
  nl: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nl/td1nl-26e.pdf',
  ns: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ns/td1ns-26e.pdf',
  nt: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nt/td1nt-26e.pdf',
  nu: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nu/td1nu-26e.pdf',
  on: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1on/td1on-26e.pdf',
  pe: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1pe/td1pe-26e.pdf',
  sk: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1sk/td1sk-26e.pdf',
  yt: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1yt/td1yt-26e.pdf',
  fd: 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.pdf',
};

const disclaimer = `General education, not tax, legal or financial advice. Dollar amounts are for the year named beside them. The 2026 federal basic personal amount, the enhanced amount and the income points come from the Canada Revenue Agency indexation chart. The 14% lowest rate comes from that agency's 2026 rates page and from the Income Tax Act for taxation years after 2024. Provincial and territorial amounts come from the 2026 TD1 forms and from T4127 Table 8.2 effective July 1, 2026. Newfoundland and Labrador's TD1 prints $13,094. The July payroll table's $15,000 is the prorated amount the T4127 guide describes for the last six months of 2026, not a second annual amount. The $80,000 and $260,000 incomes, and the Ontario credit multiplication, are illustrations. The line 30000 page still on the CRA site is labelled tax year 2025 and is not the source of the 2026 dollars on this page. Sources reviewed December 11, 2026. Confirm the claim on your own return.`;

const content = `<div class="container">

    <div class="hook">
        The basic personal amount is the non-refundable credit that sits under every other claim on a Canadian return. <span class="highlight">For 2026 the federal amount is not one number for every income.</span> The federal figure, the income test that shrinks it, and each province's own amount are in our <a href="${HUB}">tax brackets and how tax works</a> hub.
    </div>

    <p>For the 2026 tax year, the federal basic personal amount is $16,452 when net income is at or below $181,440, and $14,829 when net income is at or above $258,482. Those two dollars, and the income points they attach to, are what the <a href="${INDEX}">CRA indexation chart</a> prints. The credit is 14% of the amount that applies to you.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The federal credit rate is the lowest rate in the Act for taxation years after 2024, which is 14%. On the full $16,452, the 2026 federal claim-code table prints a K1 of $2,303.28.</li>
            <li>Above $181,440 and below $258,482 of net income the amount shrinks. The chart prints a maximum enhanced amount of $1,623 for 2026, which is the gap between $16,452 and $14,829.</li>
            <li>Provinces and territories set their own amounts. The July 1, 2026 payroll table and the 2026 TD1 forms print the same dollar, except Newfoundland and Labrador. The TD1NL prints $13,094. The July table prints $15,000, which the T4127 guide calls a prorated amount for the last six months of 2026.</li>
            <li>Quebec has no CRA TD1. Both the July 2026 and January 2027 payroll tables leave the Quebec basic amount blank. This page does not invent one.</li>
            <li>A TD1 tells the payer what to withhold. It does not replace the line on the return, and a second job in the same year cannot claim the credit again.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the amount is</a></li>
            <li><a href="#federal">The 2026 federal figures</a></li>
            <li><a href="#worth">What the credit is worth</a></li>
            <li><a href="#table">Every province and territory</a></li>
            <li><a href="#y2027">The 2027 payroll table</a></li>
            <li><a href="#td1">TD1 withholding</a></li>
            <li><a href="#brackets">How this differs from a bracket</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the basic personal amount?</h2>
    <p>It is the personal credit in <a href="${S118}">Income Tax Act section 118</a>, not a deduction that comes off income before the brackets are applied. Subsection 118(1) says that, in computing tax payable, an individual may deduct an amount equal to the appropriate percentage for the year multiplied by a total that includes the basic personal amount. <a href="${S248}">Section 248</a> defines the appropriate percentage as the lowest percentage in subsection 117(2) for that taxation year. <a href="${S117}">Subsection 117(2)</a>, for taxation years after 2024, sets that lowest percentage at 14%.</p>
    <p>The <a href="${LINE}">CRA line 30000 page</a>, which is labelled tax year 2025, calls the claim a non-refundable tax credit that lets you earn a minimum amount of income before you have to pay federal income tax. Use that page for the character of the credit. Do not use the dollars on it for a 2026 return. It still prints the 2025 federal amounts, $16,129 and $14,538, and 2025 provincial amounts. The 2026 dollars on this page come from the indexation chart, the 2026 TD1 forms and the payroll tables named below.</p>
    <p>Because the credit reduces tax payable, it cannot by itself produce a refund. The line 30000 page calls it a non-refundable tax credit. If 14% of your basic personal amount is larger than your federal tax before that credit, the unused slice is not paid out as a refund of this credit. A person with income below the claim may still file. Benefits and payroll can both depend on a return, which is why the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> matters even in a year with no balance owing.</p>
    <p>The brackets that the credit is subtracted from are a different page. <a href="/blog/federal-tax-brackets/">Federal tax brackets</a> sets the rates and the thresholds. <a href="/blog/provincial-tax-rates/">Provincial tax rates</a> sets the provincial brackets. This page is only the basic personal amount: the credit that is applied at the lowest rate, and the separate provincial and territorial amounts that payroll and the provincial forms use.</p>

    <h2 id="federal">What is the federal basic personal amount for 2026?</h2>
    <p>$16,452 if net income is at or below the start of the 29% bracket, and $14,829 if net income is at or above the start of the 33% bracket. The <a href="${INDEX}">indexation chart</a> prints both, for 2026, in the section on non-refundable tax credits. It describes the larger figure as the maximum basic personal amount for someone whose net income is less than or equal to the amount at which the 29% bracket begins. It describes the smaller figure as the basic personal amount for someone whose net income is greater than or equal to the amount at which the 33% bracket begins. The same chart prints the 2026 amount at which the 29% bracket begins as $181,440, and the amount at which the 33% bracket begins as $258,482.</p>
    <p>The chart also prints a maximum enhanced amount of $1,623 for 2026, described as the enhancement for someone whose net income is less than the amount at which the 33% bracket begins. $16,452 minus $14,829 is $1,623. That subtraction matches the figure the chart already prints. It is not a third, separate credit. It is the gap between the two basic personal amounts.</p>
    <p>The <a href="${RATES}">2026 rates page</a> puts the same thresholds on the bracket table, one dollar more precisely. The 26% band ends at $181,440. The 29% band runs from $181,440.01 to $258,482. The 33% band starts at $258,482.01. The indexation chart's phrase "the amount at which the 29% bracket begins" is the $181,440 on that chart. The TD1 uses the same dollar as a "greater than" test, which is the next section.</p>
    <p>The <a href="${TD1}">2026 federal TD1 e-text</a> tells every resident to enter a basic personal amount of $16,452. It then says that if net income from all sources will be greater than $181,440 and you still enter $16,452, you may have an amount owing at the end of the year. The form offers a partial claim, calculated on the TD1 worksheet, for income above that point. It does not, on the form itself, print $14,829 or $258,482. Those two dollars are on the indexation chart, not in the TD1 paragraph.</p>
    <p><a href="${S118}">Section 118(1.1)</a> is the statutory definition. The basic personal amount is a base plus an enhancement. The factor that grinds the enhancement down is nil when income is less than or equal to the first dollar amount in paragraph 117(2)(d), the 29% threshold, so the enhancement is not reduced in that range. The factor is capped at 1, and the enhancement is fully ground down, once income reaches the first dollar amount in paragraph 117(2)(e), the 33% threshold. Between those two points the factor is the distance travelled from the lower threshold divided by the gap between the thresholds. The statute's own base dollars are the pre-indexation figures. The indexed results the CRA tells you to use for 2026 are the $16,452, the $14,829 and the $1,623 on the chart. This page does not reprint the unindexed statute bases as if they were the 2026 claim.</p>
    <p>The same chart already prints 2027. The maximum basic personal amount is $16,879 when net income is at or below the 2027 amount at which the 29% bracket begins, which the chart prints as $186,157. The amount at or above the 2027 33% threshold, printed as $265,203, is $15,214. The maximum enhanced amount for 2027 is $1,665. The 2026 indexation increase on that chart is 2.0%. The 2027 increase is 2.6%. Those are indexed personal amounts, not a statement that every provincial basic amount moved by the same percentage. Provincial indexing is in the payroll tables below, and several provinces do not index.</p>

    <h2 id="worth">What is the federal basic personal amount worth in tax?</h2>
    <p>14% of the basic personal amount that applies to your net income. On the full $16,452, that is the K1 of $2,303.28 printed for federal claim code 1. On the reduced $14,829, 14% is $2,076.06, which is this page's multiplication and is not a second K1 the claim-code table prints.</p>
    <p class="did-you-know" data-info-gain>At two illustration incomes for the 2026 tax year, the federal credit on the basic personal amount is $2,303.28 when net income is $80,000, and $2,076.06 when net income is $260,000. The first matches federal claim code 1. The second is 14% of the $14,829 the indexation chart prints once net income has reached the 33% threshold.</p>
    <div class="example-box">
        <p><strong>Illustration, not a return.</strong> Only the federal basic personal amount is applied. No other credit, no deduction, and no provincial tax. The incomes are chosen so one sits under the reduction and one sits past the end of it.</p>
        <ul>
            <li>Net income of $80,000 is below $181,440, so the chart's maximum applies: $16,452. <a href="${CC}">Table 8.9</a>, federal claim codes using the maximum BPAF, in the file linked from the July 1, 2026 payroll edition, prints claim code 1 with a total claim amount of $16,452.00 and a K1 of $2,303.28. Fourteen percent of $16,452 is the same $2,303.28.</li>
            <li>Net income of $260,000 is above $258,482, so the chart's reduced amount applies: $14,829. Fourteen percent of $14,829 is $2,076.06. The claim-code table is labelled as using the maximum, so it does not print this lower K1.</li>
        </ul>
    </div>
    <p>The credit is worth the lowest rate even when your next dollar of income is taxed at 20.5%, 26%, 29% or 33%. A larger income does not reprice the basic personal amount at your marginal rate. It only shrinks the amount itself, and only inside the band the chart describes. That is why a non-refundable credit and a deduction are not interchangeable. A deduction comes off income and is worth your marginal rate. This credit is worth 14% of a fixed amount, or of the reduced amount once the income test applies. The <a href="/blog/how-canadian-taxes-work/">plain-language tax guide</a> is the longer map of that difference. The <a href="/blog/canada-income-tax-calculator/">income tax calculator</a> is where a full return, with more than this one credit, gets run.</p>
    <p>A province multiplies its own basic amount by its own lowest rate. On the <a href="${RATES}">2026 rates page</a>, Ontario's lowest rate is 5.05% on taxable income up to $53,891. The Ontario basic amount below is $12,989. Five point zero five percent of $12,989 is $655.9445, which is $655.94 to the nearest cent. That product is this page's multiplication for an illustration that claims only the Ontario basic amount, not a figure the TD1ON form prints as a tax credit. Other provinces are the same kind of multiplication, using the lowest rate on that rates page and the basic amount in the table. This page does not print all thirteen products.</p>

    <h2 id="table">What is the 2026 basic personal amount in each province and territory?</h2>
    <p>Use two columns. The payroll column is <a href="${T8}">Table 8.2, Other rates and amounts, effective July 1, 2026</a>, from the archived <a href="${T8PAGE}">T4127 123rd edition</a>. Where that cell is a code or a dash, the table did not print a dollar. The TD1 column is the amount in the basic-personal-amount box, or the sentence, on the 2026 form linked in that row. The <a href="${TD1IDX}">TD1 index</a> is the list of forms for pay received on January 1, 2026 or later.</p>
    <div class="table-wrapper">
        <table>
            <caption>2026 basic personal amounts. Payroll cells are Table 8.2 effective July 1, 2026. TD1 cells are the 2026 personal tax credits returns linked in the row. Quebec has neither a dollar nor a CRA TD1.</caption>
            <thead>
                <tr><th>Jurisdiction</th><th>Payroll table, July 1, 2026</th><th>2026 TD1</th></tr>
            </thead>
            <tbody>
                <tr><td>Federal</td><td>BPAF, a code, not a dollar</td><td><a href="${PDF.fd}">$16,452</a>, partial claim if net income will be greater than $181,440</td></tr>
                <tr><td>Alberta</td><td>$22,769</td><td><a href="${PDF.ab}">$22,769</a></td></tr>
                <tr><td>British Columbia</td><td>$13,216</td><td><a href="${PDF.bc}">$13,216</a></td></tr>
                <tr><td>Manitoba</td><td>BPAMB, a code, not a dollar</td><td><a href="${PDF.mb}">$15,780</a> if net income is not over $200,000. Enter 0 if net income will be $400,000 or more. Between those incomes, the form sends you to the Manitoba worksheet.</td></tr>
                <tr><td>New Brunswick</td><td>$13,664</td><td><a href="${PDF.nb}">$13,664</a></td></tr>
                <tr><td>Newfoundland and Labrador</td><td>$15,000</td><td><a href="${PDF.nl}">$13,094</a></td></tr>
                <tr><td>Northwest Territories</td><td>$18,198</td><td><a href="${PDF.nt}">$18,198</a></td></tr>
                <tr><td>Nova Scotia</td><td>$11,932</td><td><a href="${PDF.ns}">$11,932</a></td></tr>
                <tr><td>Nunavut</td><td>$19,659</td><td><a href="${PDF.nu}">$19,659</a></td></tr>
                <tr><td>Ontario</td><td>$12,989</td><td><a href="${PDF.on}">$12,989</a></td></tr>
                <tr><td>Prince Edward Island</td><td>$15,000</td><td><a href="${PDF.pe}">$15,000</a></td></tr>
                <tr><td>Quebec</td><td>No dollar. The cell is a dash.</td><td>No CRA TD1. The 2026 index does not list a Quebec form.</td></tr>
                <tr><td>Saskatchewan</td><td>$20,381</td><td><a href="${PDF.sk}">$20,381</a></td></tr>
                <tr><td>Yukon</td><td>BPAYT, a code, not a dollar</td><td><a href="${PDF.yt}">$16,452</a>, with the same greater-than $181,440 partial-claim sentence as the federal form</td></tr>
            </tbody>
        </table>
    </div>
    <p>Newfoundland and Labrador is the row that prints two dollars. The TD1NL form prints $13,094 in the basic personal amount box. Table 8.2 effective July 1, 2026 prints $15,000. The <a href="${T8GUIDE}">HTML guide for that edition</a> says that on April 29, 2026 the province announced an increase in the basic personal amount from $11,188 to $13,094, effective January 1, 2026. Because employees had received a lower basic personal amount for the first six months, the guide says a prorated basic personal amount of $15,000 applies for the remaining six months, starting with the first payroll in July. It also says that if an employee submitted a TD1NL before July 1, 2026 with the lower amount, the employer does not need a new TD1NL to switch withholding to the prorated amount. The $15,000 is that prorated payroll figure. It is not a second annual amount to average with the $13,094 on the form.</p>
    <p>Manitoba's TD1 prints the income test in words: enter $15,780, but if net income from all sources will be greater than $200,000 and you enter $15,780 you may owe at the end of the year. If net income will be greater than $200,000, the form tells you to calculate the claim on the Manitoba worksheet. If net income will be equal to or greater than $400,000, it tells you to enter 0. The July payroll table does not replace that sentence with a single dollar. It prints the code BPAMB.</p>
    <p>Yukon's TD1 copies the federal dollar and the federal income test: $16,452, and a partial claim if income from all sources will be greater than $181,440. The July payroll table prints the code BPAYT instead of a dollar. The federal chart's reduced amount of $14,829 is the federal figure. This page does not treat that $14,829 as the Yukon reduced amount, because the Yukon form does not print it.</p>
    <p>Quebec is blank on purpose in the payroll table, and there is no TD1QC on the CRA index. Provincial Quebec tax is not in T4127. The <a href="${RATES}">2026 rates page</a> says to refer to Revenu Québec for Quebec's income tax rates. A Quebec basic personal amount was not printed on any CRA page read for this article. It is not published here. The federal amount still applies to a Quebec resident. The separate reduction of federal tax for Quebec is the <a href="/blog/quebec-abatement-canada/">Quebec abatement</a>, which is not a basic personal amount.</p>

    <h2 id="y2027">What basic amounts does the January 2027 payroll table print?</h2>
    <p>Different dollars, and only where the cell is a dollar. <a href="${T27}">Table 8.2 for 2027</a>, linked from the <a href="${T27PAGE}">T4127 124th edition effective January 1, 2027</a>, prints Alberta $23,225, British Columbia $13,216, New Brunswick $14,019, Newfoundland and Labrador $15,495, Nova Scotia $12,350, Northwest Territories $18,672, Nunavut $20,170, Ontario $13,261, Prince Edward Island $15,000 and Saskatchewan $21,411. Federal stays the code BPAF. Manitoba stays BPAMB. Yukon stays BPAYT. Quebec's basic-amount cell is again a dash.</p>
    <p>British Columbia's $13,216 matches its July 2026 cell, and the 2027 index-rate cell on that row is a dash. The <a href="${T27PDF}">2027 guide PDF</a> says British Columbia paused indexation of personal income tax brackets and non-refundable tax credits at 2026 levels for the 2027 to 2030 taxation years, except the renter's tax credit. Prince Edward Island's $15,000 is also unchanged, and its 2027 index-rate cell is a dash. Newfoundland and Labrador's July 2026 payroll cell is $15,000 and the 2027 cell is $15,495. That same guide says the 2027 basic personal amount is $15,000 plus indexation, resulting in $15,495, after the 2026 increase from $11,188 to $13,094. The $15,495 is the figure in the 2027 payroll guide. It is not the $13,094 on the 2026 TD1NL. Saskatchewan's cell on the <a href="${T27}">2027 table</a> is $21,411, and the table's footnote says that basic amount is increased by $500 in addition to annual indexing. The 2027 federal personal amounts on the indexation chart are $16,879 and $15,214. The code BPAF is not a dollar. The 2027 guide says it reflects income tax changes recently announced which, if enacted as proposed, would be effective January 1, 2027. Read that note before treating a 2027 payroll cell as the figure on a 2027 return.</p>

    <h2 id="td1">How does the basic personal amount change tax withheld on a TD1?</h2>
    <p>The payer uses your total claim amount to set the tax withheld. The <a href="${TD1}">2026 federal TD1</a> says to fill it out based on your best estimate, and that if you do not fill it out, deductions include only the basic personal amount, estimated by the payer from the income that payer pays you. Line 1 is that basic amount. The total on line 13 is what the payer uses. A larger claim amount means less tax withheld. It does not change the tax the return will finally compute if the estimate was wrong.</p>
    <p>Two boxes on the back of that form change the outcome more than line 1 does. If you already claimed personal tax credit amounts on another 2026 TD1, and your total income from all sources will be more than the credits claimed on that other form, you tick the box, enter 0 on line 13, and you do not fill in the other credit lines. The credit is claimed once. A second employer who also withholds as if you had a fresh $16,452 will under-withhold, and the return settles it. If your total income for the year from all employers and payers will be less than the total claim on line 13, you tick the other box, and the payer will not deduct tax from your earnings.</p>
    <p>Non-residents get a further test on the same form. The question is whether 90% or more of world income will be included in determining taxable income earned in Canada in 2026. If the answer is no, the form tells you to enter 0 on line 13 and not to fill in the credit lines, because you are not entitled to the personal tax credits. The line 30000 page says the same idea for the return: generally you claim the amount if you were a resident of Canada or a deemed resident for the year, and it says special rules apply if you were bankrupt or moved to or from Canada, and that those rules are a contact with the CRA rather than a formula on that page.</p>
    <p>Provincial TD1 forms work the same way for provincial withholding. They are not a second federal credit. An Ontario employee fills out the federal TD1 and the Ontario TD1. The federal form carries $16,452, subject to the income test. The Ontario form carries $12,989. Withholding is an estimate. The return is the calculation. A bonus that looks heavily withheld is a different mechanism, covered in <a href="/blog/bonus-tax-canada/">bonus tax</a>, and take-home pay across provinces is <a href="/blog/salary-after-tax-by-province-canada/">salary after tax by province</a>.</p>

    <h2 id="brackets">How is the basic personal amount different from a tax bracket?</h2>
    <p>A bracket prices the next dollar of taxable income. The basic personal amount is a credit, at the lowest rate, subtracted after the brackets have priced the income. Crossing into a higher bracket does not tax the dollars below the threshold at the new rate, and it does not increase the value of this credit. The only income test on the federal basic personal amount is the reduction between the 29% and 33% thresholds described above.</p>
    <p>For 2026, the <a href="${RATES}">rates page</a> prints five federal bands: 14% up to $58,523, 20.5% from $58,523.01 to $117,045, 26% from $117,045.01 to $181,440, 29% from $181,440.01 to $258,482, and 33% above $258,482.01. Someone at $80,000 of taxable income is in the 20.5% band on the last dollar and still gets the basic personal amount credit at 14%, not at 20.5%. Someone at $260,000 is in the 33% band and gets the reduced amount, still credited at 14%. The <a href="/blog/federal-tax-brackets/">brackets page</a> is where the band arithmetic for a whole income belongs. This page stops at the credit.</p>
    <p>Provincial brackets are stacked on top. They do not replace the federal credit, and the federal credit does not replace the provincial basic amount. A move between provinces changes the provincial TD1 and the provincial brackets. It does not, by itself, change the federal $16,452, except that Yukon's own form copies that federal dollar. Quebec residents still have the federal amount, and they also have the abatement discussed on the Quebec page linked above.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the 2026 federal basic personal amount $16,452 for everyone?</h3>
    <p>No. That is the maximum, for net income at or below $181,440 on the CRA indexation chart. At or above $258,482 the chart prints $14,829. Between those incomes the amount is reduced. The 2026 TD1 lets you enter $16,452 even above $181,440, and it warns that you may then owe at the end of the year.</p>
    <h3>What is the credit worth on the full amount?</h3>
    <p>$2,303.28. That is the K1 for federal claim code 1 on the 2026 claim-code table that uses the maximum basic personal amount, and it is also 14% of $16,452. The 14% rate is the lowest federal rate for taxation years after 2024.</p>
    <h3>Why do Newfoundland and Labrador's two 2026 figures differ?</h3>
    <p>The 2026 TD1NL form prints $13,094. The July 1, 2026 payroll guide calls $15,000 a prorated amount for the last six months, after an announced increase from $11,188. The January 2027 payroll guide then prints a basic personal amount of $15,495. Do not average the $13,094 on the form with the $15,000 prorated payroll figure.</p>
    <h3>Does Quebec have a basic personal amount on the CRA forms?</h3>
    <p>Not on the pages read for this article. There is no Quebec TD1 in the 2026 CRA series, and the July 2026 and January 2027 payroll tables put a dash in Quebec's basic-amount cell. The federal basic personal amount still applies. Quebec's provincial amount was not published on those CRA pages.</p>
    <h3>Does the basic personal amount change the tax on a raise?</h3>
    <p>Only if the raise moves you through the reduction band, or if you had ticked the TD1 box that stops withholding because your income was under the claim. Otherwise the credit stays put, and the raise is priced at your marginal bracket rate. Withholding on a bonus is a separate estimate.</p>
    <h3>Where do the 2025 amounts on line 30000 fit?</h3>
    <p>They fit a 2025 return. The line 30000 page is labelled tax year 2025. Its federal pair is $16,129 and $14,538. This page does not use those dollars for 2026.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 11, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: current year tax rates and income brackets (2026)</a>, reviewed December 11, 2026</li>
        <li><a href="${LINE}">Canada Revenue Agency: line 30000, basic personal amount (page labelled tax year 2025)</a>, reviewed December 11, 2026</li>
        <li><a href="${TD1IDX}">Canada Revenue Agency: TD1 forms for pay received on January 1, 2026 or later</a>, reviewed December 11, 2026</li>
        <li><a href="${TD1}">Canada Revenue Agency: 2026 federal TD1, e-text</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.fd}">Canada Revenue Agency: 2026 federal TD1 PDF</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.ab}">Canada Revenue Agency: 2026 Alberta TD1AB</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.bc}">Canada Revenue Agency: 2026 British Columbia TD1BC</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.mb}">Canada Revenue Agency: 2026 Manitoba TD1MB</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.nb}">Canada Revenue Agency: 2026 New Brunswick TD1NB</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.nl}">Canada Revenue Agency: 2026 Newfoundland and Labrador TD1NL</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.ns}">Canada Revenue Agency: 2026 Nova Scotia TD1NS</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.nt}">Canada Revenue Agency: 2026 Northwest Territories TD1NT</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.nu}">Canada Revenue Agency: 2026 Nunavut TD1NU</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.on}">Canada Revenue Agency: 2026 Ontario TD1ON</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.pe}">Canada Revenue Agency: 2026 Prince Edward Island TD1PE</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.sk}">Canada Revenue Agency: 2026 Saskatchewan TD1SK</a>, reviewed December 11, 2026</li>
        <li><a href="${PDF.yt}">Canada Revenue Agency: 2026 Yukon TD1YT</a>, reviewed December 11, 2026</li>
        <li><a href="${T8PAGE}">Canada Revenue Agency: T4127, 123rd edition, effective July 1, 2026 (archived)</a>, reviewed December 11, 2026</li>
        <li><a href="${T8}">Canada Revenue Agency: T4127 Table 8.2, other rates and amounts, effective July 1, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${T8GUIDE}">Canada Revenue Agency: T4127 123rd edition HTML guide, effective July 1, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${CC}">Canada Revenue Agency: T4127 Table 8.9, federal claim codes (using maximum BPAF), file linked from the July 1, 2026 edition</a>, reviewed December 11, 2026</li>
        <li><a href="${T27PAGE}">Canada Revenue Agency: T4127, 124th edition, effective January 1, 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${T27}">Canada Revenue Agency: T4127 Table 8.2, other rates and amounts for 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${T27PDF}">Canada Revenue Agency: T4127 124th edition PDF guide, effective January 1, 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${S117}">Justice Laws: Income Tax Act, section 117</a>, reviewed December 11, 2026</li>
        <li><a href="${S118}">Justice Laws: Income Tax Act, section 118</a>, reviewed December 11, 2026</li>
        <li><a href="${S248}">Justice Laws: Income Tax Act, section 248 (definition of appropriate percentage)</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/federal-tax-brackets/">Federal tax brackets</a></li>
        <li><a href="/blog/provincial-tax-rates/">Provincial tax rates</a></li>
        <li><a href="/blog/how-canadian-taxes-work/">How Canadian taxes work</a></li>
        <li><a href="/blog/canada-income-tax-calculator/">Income tax calculator</a></li>
        <li><a href="/blog/salary-after-tax-by-province-canada/">Salary after tax by province</a></li>
        <li><a href="/blog/quebec-abatement-canada/">Quebec abatement</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The credit is one line. The return has dozens.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions Canadians most often leave unclaimed, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/raise-higher-tax-bracket-myth-canada/">Will a raise push you into a higher tax bracket?</a> &middot; <a href="/blog/federal-tax-brackets/">Federal tax brackets</a> &middot; <a href="/blog/provincial-tax-rates/">Provincial tax rates</a> &middot; <a href="/blog/how-canadian-taxes-work/">How Canadian taxes work</a> &middot; <a href="/blog/canada-income-tax-calculator/">Income tax calculator</a> &middot; <a href="/blog/salary-after-tax-by-province-canada/">Salary after tax by province</a> &middot; <a href="/blog/bonus-tax-canada/">Bonus tax</a> &middot; <a href="/blog/quebec-abatement-canada/">Quebec abatement</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const basicPersonalAmountCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'brackets-basics',
  slug: 'basic-personal-amount-canada',
  title: 'Basic Personal Amount in Canada: 2026 Federal and Provincial BPA',
  excerpt:
    'The 2026 federal basic personal amount is $16,452 or $14,829 depending on net income. Provincial TD1 amounts, the July 2026 payroll table, and what the 14% credit is worth.',
  content,
});
