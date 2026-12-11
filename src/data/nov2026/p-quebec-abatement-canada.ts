import { batchFooter, batchPost } from './types';

const D = '2026-12-11';
const HUB = '/category/taxes/brackets-basics/';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-44000-refundable-quebec-abatement.html';
const T2203 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2203.html';
const PART2 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2203/pdf-2025/t2203-e2-fill-25e.pdf';
const S120 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.html';
const S120FR = 'https://laws-lois.justice.gc.ca/fra/lois/I-3.3/section-120.html';
const T27PDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-27e.pdf';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html';
const INDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html';
const T8 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jul/other-rates-amounts-26e.csv';
const T8PAGE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026.html';
const T27 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/thrrtsmnts-01-27e.csv';
const T27PAGE = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan.html';
const CC = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/cc-fd-01-26e.csv';
const S117 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html';

const disclaimer = `General education, not tax, legal or financial advice. The 16.5% rate is printed on Form T2203 Part 2 for the 2025 return and as 0.165 on the CRA payroll tables effective July 1, 2026 and January 1, 2027. Income Tax Act section 120(2), consolidated text current to November 29, 2026, prints 3% of tax otherwise payable. Those sources do not match, and this page does not decide which figure a particular return will assess. The $58,523 illustration uses only the 2026 14% bracket, the federal claim-code credit of $2,303.28, and the 16.5% rate from the form. It is an example, not a balance owing. Line 44000 on the CRA site is written for a December 31, 2025 residency test. Sources reviewed December 11, 2026. Confirm the line on your own return.`;

const content = `<div class="container">

    <div class="hook">
        Quebec residents can pay less federal tax than other Canadians on the same income, and the reason is a specific abatement, not a lower federal bracket. <span class="highlight">The return form and the payroll tables print 16.5%. The statute, opened the same day, prints 3%.</span> Both readings, and who the credit reaches, are in our <a href="${HUB}">tax brackets and how tax works</a> hub.
    </div>

    <p>The refundable Quebec abatement is a reduction of federal tax for income connected to Quebec. <a href="${PART2}">Form T2203 Part 2</a> for the 2025 return prints the rate as 16.5% of a basic-federal-tax figure, after the percentage of income allocated to Quebec. The <a href="${T8}">July 1, 2026 payroll table</a> prints the same factor as 0.165. <a href="${S120}">Income Tax Act section 120(2)</a> prints 3% instead, and the <a href="${LINE}">line 44000 page</a> prints no percentage.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Line 44000, as the page reads today, is for someone who was a resident of Quebec on December 31, 2025, with no business that has a permanent establishment outside Quebec. Other patterns are sent to Form T2203.</li>
            <li>T2203 Part 2 multiplies the greater of basic federal tax and the split-income amount by the percentage of income allocated to Quebec, then by 16.5%. Minimum tax uses a different line on Form T691.</li>
            <li>Section 120(2) does not use the word Quebec. It deems a payment equal to 3% of tax otherwise payable, prorated by income earned in a province that on January 1, 1973 provided schooling allowances under the Youth Allowances Act.</li>
            <li>The abatement is not Quebec's provincial tax, and it is not the municipal welcome tax on a property purchase.</li>
            <li>Payroll Table 8.2 leaves Quebec's basic personal amount as a dash and puts 0.165 in the abatement column, for both the July 1, 2026 edition and the January 1, 2027 edition.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What the abatement is</a></li>
            <li><a href="#rate">Which rate is printed</a></li>
            <li><a href="#who">Who qualifies</a></li>
            <li><a href="#return">How it shows on the return</a></li>
            <li><a href="#example">A worked illustration</a></li>
            <li><a href="#two">The federal return and Revenu Québec</a></li>
            <li><a href="#payroll">What payroll does</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is the Quebec abatement?</h2>
    <p>It is a reduction of federal tax, claimed on line 44000 of the federal return, for income the CRA connects to Quebec. The <a href="${LINE}">line 44000 page</a> is titled "Refundable Quebec abatement." It tells you to calculate the abatement in the straightforward case, and to use Form T2203 when a business permanent establishment crosses a border. It does not, on that page, print a rate, a formula, or a dollar example.</p>
    <p>Refundable, in the name on that page and on <a href="${PART2}">T2203 Part 2</a>, means the amount is entered as the abatement and can reduce the federal balance. It is not a provincial credit, and it is not a payment from Revenu Québec. Quebec's own income tax still exists. The <a href="${RATES}">CRA's 2026 rates page</a> lists every other province and territory and, for Quebec, says to refer to Revenu Québec's income tax rates. The abatement is the federal side of that split. The brackets themselves are <a href="/blog/federal-tax-brackets/">federal tax brackets</a> and <a href="/blog/provincial-tax-rates/">provincial tax rates</a>. The federal basic personal amount, which this illustration subtracts before the abatement, is <a href="/blog/basic-personal-amount-canada/">the basic personal amount</a>.</p>
    <p>Do not confuse it with the welcome tax. That is a municipal transfer duty on a property purchase in Quebec. It is <a href="/blog/welcome-tax-quebec/">Quebec's welcome tax</a>. Buying a home in Montreal does not create line 44000, and living in Quebec on December 31 does not, by itself, create a transfer duty.</p>

    <h2 id="rate">Which Quebec abatement rate is printed today?</h2>
    <p>Three official texts, read on the same day, do not say the same thing. Use the one that matches the document you are filling in, and do not average them.</p>
    <p><a href="${PART2}">T2203 Part 2</a> is the 2025 form. Under the heading "Refundable Quebec abatement" it says to complete the section only if you have income allocated to Quebec. You enter whichever is more, basic federal tax or the split-income amount. You then enter the percentage of income allocated to Quebec. You multiply. The next line is labelled "Refundable Quebec abatement rate" and the form prints 16.5%. You multiply again, and you enter the result on line 44000. If you are subject to minimum tax, the same section tells you to enter the amount from line 7 of Part 6 of Form T691 instead of that "whichever is more" figure.</p>
    <p>The payroll tables print the factor as a decimal, not as words. <a href="${T8}">Table 8.2 effective July 1, 2026</a> has a row for QC. The basic-amount cell is a dash. The abatement cell is 0.165. <a href="${T27}">Table 8.2 for 2027</a> repeats that pattern: a dash for the Quebec basic amount, and 0.165 in the abatement column. 0.165 is 16.5% written as a decimal. The July table is the archived 123rd edition. The 2027 table is the 124th edition effective January 1, 2027. The <a href="${T27PDF}">guide PDF</a> linked from that edition page says the guide reflects income tax changes recently announced which, if enacted as proposed, would be effective January 1, 2027.</p>
    <p><a href="${S120}">Section 120(2)</a> of the Income Tax Act, in the consolidation on the Justice Laws page, says something else. Each individual is deemed to have paid, on account of tax under the part of the Act that contains section 120, an amount that bears the same relation to 3% of the tax otherwise payable under that part as the individual's income earned in a described province bears to the individual's income for the year. The described province is one that, on January 1, 1973, was a province providing schooling allowances within the meaning of the Youth Allowances Act. The subsection does not use the word Quebec. The <a href="${S120FR}">French consolidation</a> of the same subsection also prints 3%. This page does not have a CRA note that rewrites that 3% into 16.5%, and it does not have a note that rewrites the form's 16.5% into 3%.</p>
    <p>Subsection 120(4) defines "tax otherwise payable under this Part" for the section. It is not a sentence that says "basic federal tax from line 42900." The T2203 arithmetic starts from line 42900, or from the minimum-tax line it names. Applying 3% to the same illustration as 16.5%, as if the two bases were identical, would invent a reconciliation the statute and the form do not print. The illustration further down uses only the 16.5% the form prints, and it says so.</p>
    <p>Subsection 120(1) is a different rule sitting in the same section. It adds an amount related to 48% of tax otherwise payable, for income that is not earned in a province. That 48% addition is also the surtax rate in the "Outside Canada" row of the same payroll tables. It is not the Quebec abatement. A reader who opens section 120 and stops at the first percentage will apply the wrong one.</p>

    <h2 id="who">Who qualifies for the Quebec abatement?</h2>
    <p>On the page the CRA has posted, you calculate it yourself when you were a resident of Quebec on December 31, 2025 and you did not have a business with a permanent establishment outside Quebec. Everyone else in the two situations the page lists uses Form T2203. The page has not been rewritten with a later year-end date.</p>
    <div class="table-wrapper">
        <table>
            <caption>Who calculates line 44000 directly, and who is sent to Form T2203, using only the tests on the CRA line 44000 page. That page is written with a December 31, 2025 date.</caption>
            <thead>
                <tr><th>Situation the page describes</th><th>What the page says to do</th></tr>
            </thead>
            <tbody>
                <tr><td>Resident of Quebec on December 31, 2025, and you did not have a business with a permanent establishment outside Quebec</td><td>Calculate your abatement. The page does not print the rate.</td></tr>
                <tr><td>You had income from a business, including as a limited or non-active partner, and the business has a permanent establishment outside Quebec</td><td>Complete <a href="${T2203}">Form T2203</a>. Enter the result from Part 2 on line 44000.</td></tr>
                <tr><td>You were not a resident of Quebec on December 31, 2025, and the business has a permanent establishment in Quebec</td><td>Complete Form T2203. The same Part 2 result goes on line 44000.</td></tr>
            </tbody>
        </table>
    </div>
    <p>A move during the year is not given a day count on that page. The page's switch is the December 31 residency test, plus whether a business has a permanent establishment on the other side of the border. Someone who moved from Ontario to Quebec in June, and who was a Quebec resident on December 31, 2025, with no business permanent establishment outside Quebec, is in the first row. Someone who left Quebec before December 31, and who had no business permanent establishment in Quebec, is not described by any of the three rows. The page does not say that person gets a fraction based on days lived in the province.</p>
    <p>Where a fraction does appear, it is an income fraction, not a day fraction. <a href="${S120}">Section 120(2)</a> prorates by the ratio of income earned in the described province to income for the year. <a href="${PART2}">T2203 Part 2</a> tells you to enter the percentage of income you allocated to Quebec. A person who lived in two provinces, and whose only tie to Quebec is salary earned while living there, follows whichever of those two documents they are actually filing. This page does not invent a month-count rule, because neither the line 44000 page nor Part 2 prints one.</p>
    <p>Business income is the fact that pulls a file onto T2203 even for a December 31 Quebec resident. The page includes income received as a limited or non-active partner. Employment income alone, with no business permanent establishment outside Quebec, is the first row, not the second. A partnership slip is a reason to read the second row before assuming the simple calculation applies.</p>

    <h2 id="return">How does the abatement show on the return?</h2>
    <p>On line 44000 of the federal return. In the straightforward row of the table above, the line 44000 page says to calculate the abatement and does not show the arithmetic. In the other two rows, it says to enter the result from Part 2 of Form T2203 on that line.</p>
    <p>Part 2 of the 2025 form is explicit about the order. Basic federal tax comes from line 42900 of the return. Tax on split income, if any, comes from line 22 of Form T1206, and if there is none you enter 0. The abatement section then takes whichever of those two amounts is more, unless minimum tax applies, in which case it takes the T691 amount named above. That figure is multiplied by the Quebec income percentage, then by the 16.5% printed on the form. The form tells you to enter that final amount on line 44000.</p>
    <p>Part 2 also contains a federal surtax on income allocated outside Canada, at the 48% rate printed on that form. The note under that surtax says that for Quebec you enter the surtax amount on line 131 of your return, and that for other provinces and territories you enter it on line 127. The surtax and the abatement are neighbouring sections. They are not the same line. Line 44000 is the abatement. Line 131, on that note, is the surtax when the Quebec column is the one in use.</p>
    <p>The form page for <a href="${T2203}">T2203</a> offers the 2025 PDF set, including the common pages and Part 2, and it lists earlier years back through the 1980s as separate PDFs. A 2026 T2203 was not the file linked as the current form on that page when it was read. The residency date on the line 44000 page is still December 31, 2025. A 2026 return that is filed in 2027 may get a later form. This page does not describe a form that has not been posted.</p>

    <h2 id="example">What does 16.5% do to one illustration of basic federal tax?</h2>
    <p>On this illustration, $971.84 of abatement against $5,889.94 of basic federal tax, leaving $4,918.10, and only because the illustration forces every one of the form's switches to the simple setting. It uses the 16.5% the 2025 T2203 prints. It does not use the 3% in section 120(2).</p>
    <p class="did-you-know" data-info-gain>Illustration, 2026 rates, 100% of income allocated to Quebec: taxable income of $58,523 produces basic federal tax of $5,889.94 after the $2,303.28 federal basic-personal-amount credit, and 16.5% of that basic federal tax is $971.8401, or $971.84 to the nearest cent. Federal tax after that abatement is $4,918.10. No other credit is applied.</p>
    <div class="example-box">
        <p><strong>Labelled illustration, not a return.</strong> The person has taxable income of $58,523, which is the top of the 14% federal band on the <a href="${RATES}">2026 rates page</a>. All of the income is treated as allocated to Quebec. There is no split income, no minimum tax, and no credit except the federal basic personal amount at its maximum. The abatement rate is the 16.5% printed on T2203 Part 2, which is the same factor as the 0.165 on the payroll tables. Provincial Quebec tax is not in this picture.</p>
        <ul>
            <li>Bracket tax at 14% of $58,523 is $8,193.22.</li>
            <li>The federal claim-code table that uses the maximum basic personal amount prints a K1 of $2,303.28 for a claim of $16,452.00. Subtracting it leaves basic federal tax of $5,889.94.</li>
            <li>Sixteen and a half percent of $5,889.94 is $971.8401. To the nearest cent, that is $971.84.</li>
            <li>$5,889.94 minus $971.84 is $4,918.10. That is federal tax after the abatement in this illustration. It is not the amount Revenu Québec will assess.</li>
        </ul>
    </div>
    <p>The $58,523 was chosen because it sits on a published threshold, so the bracket step is a single multiplication. A higher income would pull in the 20.5% band that starts at $58,523.01 on the same rates page, and this illustration does not do that. The basic personal amount used here is the maximum. It would be the wrong credit if net income were high enough to reduce that amount. The reduction, and the provincial amounts, are on the basic personal amount page linked above. The <a href="${INDEX}">indexation chart</a> is where the $16,452 and the income test are printed. The <a href="${CC}">claim-code file</a> is where the $2,303.28 is printed.</p>
    <p>Changing the rate and leaving every other line of the illustration alone shows why the statute and the form cannot be shrugged together. This page does not compute 3% of $5,889.94 as "the abatement," because section 120(2) applies 3% to tax otherwise payable as that section defines it, and T2203 applies 16.5% to the lines it names. A filer who needs a number for line 44000 uses the form or the software that implements the line, not an average of 3 and 16.5.</p>

    <h2 id="two">Why do Quebec residents deal with the CRA and Revenu Québec?</h2>
    <p>Because the CRA's own 2026 rates page does not publish Quebec's provincial brackets. It points you to Revenu Québec for those rates, and it still publishes the federal brackets that apply on top, including to a Quebec resident. The federal return is where line 44000 lives. Quebec provincial tax is the return Revenu Québec assesses. The CRA pages read for this article do not print the form number of that provincial return, so this page does not name one.</p>
    <p>That split is also why the payroll tables can show a Quebec row without a Quebec basic personal amount. Table 8.2 needs an abatement factor for federal withholding on Quebec employment, and it does not need a provincial basic amount it does not administer. A Quebec employee's federal TD1 still carries the federal basic personal amount. There is no Quebec TD1 in the CRA's 2026 series. Provincial credits on a Quebec pay are Revenu Québec's forms, which were not the text retrieved for this article.</p>
    <p>Two returns do not mean two federal taxes. The abatement is the mechanism, on the federal side, that leaves Quebec residents with less federal tax than the brackets alone would charge. It is not a second calculation of the same brackets at a discount rate. The 14% band, the 20.5% band and the bands above them still apply. The abatement comes off after basic federal tax is computed, on the form's order of operations, or under the statute's own ratio if that is the text an assessment follows. Which of those two texts an assessment follows is the open point in the rate section. It is not a reason to skip the federal return, and it is not a reason to treat Revenu Québec's bill as optional.</p>
    <p>A person who moves out of Quebec and keeps a business with a permanent establishment in Quebec is the third row of the table: not a December 31 resident, business still in Quebec, Form T2203. A person who moves in and is resident on December 31, with no outside permanent establishment, is the first row. The paperwork follows the row. It does not follow the city on the driver's licence by itself, and it does not follow the welcome tax, which is a municipal bill on a purchase.</p>

    <h2 id="payroll">What does the abatement change on a paycheque?</h2>
    <p>Federal withholding for Quebec uses the abatement factor on the payroll table, not a lower set of federal brackets. <a href="${T8PAGE}">T4127 effective July 1, 2026</a> prints 0.165 in the Quebec abatement cell of Table 8.2. <a href="${T27PAGE}">The January 1, 2027 edition</a> prints 0.165 again. The basic-amount cell beside it is a dash in both editions. Employers outside Quebec do not get that factor. Their Table 8.2 rows have basic amounts, or codes for those amounts, and an empty abatement cell.</p>
    <p>Withholding is still an estimate. The return is where line 44000 is actually entered. A Quebec employee who also has a job in another province, or who has business income with a permanent establishment outside Quebec, is in T2203 territory on the return even if each employer's payroll used a single province's tables. The TD1 rules for a second payer, including not claiming the federal basic personal amount twice, are on the basic personal amount page. They are not a second abatement.</p>
    <p>The factor does not reduce Quebec provincial tax, because these tables are not computing that tax. A paycheque can show federal tax, Quebec provincial tax, QPP and QPIP as separate lines. Only the federal line is the one the 0.165 factor is attached to in Table 8.2. Reading the factor as a discount on the whole paycheque overstates it.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is the Quebec abatement 16.5% or 3%?</h3>
    <p>The 2025 T2203 Part 2 prints 16.5%. The July 1, 2026 and January 1, 2027 payroll tables print 0.165. Section 120(2) of the consolidated Income Tax Act prints 3% of tax otherwise payable. The line 44000 page prints neither percentage. This page does not collapse those texts into one rate.</p>
    <h3>Do you have to live in Quebec on December 31?</h3>
    <p>That is the test on the line 44000 page for calculating the abatement without Form T2203, and the page states it as December 31, 2025. A person who was not resident that day, but who had a business with a permanent establishment in Quebec, is sent to T2203 instead. The page does not split the year by the number of days you lived in the province.</p>
    <h3>Does the abatement replace Quebec income tax?</h3>
    <p>No. It reduces federal tax. The CRA's 2026 rates page sends Quebec's provincial rates to Revenu Québec. The illustration on this page stops before that provincial tax.</p>
    <h3>Is the welcome tax the same thing?</h3>
    <p>No. The welcome tax is a municipal transfer duty when you buy property in Quebec. Line 44000 is a federal abatement tied to residence and to where income is allocated. One can apply when the other does not.</p>
    <h3>Where does basic federal tax come from on the form?</h3>
    <p>T2203 Part 2 says to enter basic federal tax from line 42900. The abatement section then uses the greater of that amount and the split-income amount, unless minimum tax applies, in which case it points to Form T691. The 16.5% is applied after the Quebec income percentage, not before it.</p>
    <h3>Does a 2026 T2203 already replace the 2025 form?</h3>
    <p>Not on the form page read for this article. That page's current PDF set is the 2025 set, and the line 44000 page still uses December 31, 2025. The payroll factor of 0.165 is printed for withholding in the July 1, 2026 edition and again for 2027.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${LINE}">Canada Revenue Agency: line 44000, refundable Quebec abatement</a>, reviewed December 11, 2026</li>
        <li><a href="${T2203}">Canada Revenue Agency: Form T2203, provincial and territorial taxes for multiple jurisdictions</a>, reviewed December 11, 2026</li>
        <li><a href="${PART2}">Canada Revenue Agency: T2203 Part 2 (2025), federal surtax and refundable Quebec abatement</a>, reviewed December 11, 2026</li>
        <li><a href="${S120}">Justice Laws: Income Tax Act, section 120, consolidation current to November 29, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${S120FR}">Justice Laws: Loi de l'impôt sur le revenu, article 120 (French), consolidation current to November 29, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${S117}">Justice Laws: Income Tax Act, section 117</a>, reviewed December 11, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: current year tax rates and income brackets (2026)</a>, reviewed December 11, 2026</li>
        <li><a href="${INDEX}">Canada Revenue Agency: indexation adjustment for personal income tax and benefit amounts</a>, reviewed December 11, 2026</li>
        <li><a href="${T8PAGE}">Canada Revenue Agency: T4127, 123rd edition, effective July 1, 2026 (archived)</a>, reviewed December 11, 2026</li>
        <li><a href="${T8}">Canada Revenue Agency: T4127 Table 8.2, other rates and amounts, effective July 1, 2026</a>, reviewed December 11, 2026</li>
        <li><a href="${T27PAGE}">Canada Revenue Agency: T4127, 124th edition, effective January 1, 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${T27}">Canada Revenue Agency: T4127 Table 8.2, other rates and amounts for 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${T27PDF}">Canada Revenue Agency: T4127 124th edition PDF guide, effective January 1, 2027</a>, reviewed December 11, 2026</li>
        <li><a href="${CC}">Canada Revenue Agency: T4127 Table 8.9, federal claim codes (using maximum BPAF)</a>, reviewed December 11, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/basic-personal-amount-canada/">Basic personal amount</a></li>
        <li><a href="/blog/federal-tax-brackets/">Federal tax brackets</a></li>
        <li><a href="/blog/provincial-tax-rates/">Provincial tax rates</a></li>
        <li><a href="/blog/welcome-tax-quebec/">Quebec welcome tax</a></li>
        <li><a href="/blog/how-canadian-taxes-work/">How Canadian taxes work</a></li>
        <li><a href="/blog/canada-income-tax-calculator/">Income tax calculator</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The abatement is one line. The return has dozens.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions Canadians most often leave unclaimed, with the lines to put them on.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/basic-personal-amount-canada/">Basic personal amount</a> &middot; <a href="/blog/federal-tax-brackets/">Federal tax brackets</a> &middot; <a href="/blog/provincial-tax-rates/">Provincial tax rates</a> &middot; <a href="/blog/welcome-tax-quebec/">Quebec welcome tax</a> &middot; <a href="/blog/how-canadian-taxes-work/">How Canadian taxes work</a> &middot; <a href="/blog/canada-income-tax-calculator/">Income tax calculator</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const quebecAbatementCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'brackets-basics',
  slug: 'quebec-abatement-canada',
  title: 'Quebec Abatement: Why Quebec Residents Pay Less Federal Tax',
  excerpt:
    'The Quebec abatement cuts federal tax on income connected to Quebec. T2203 prints 16.5%, payroll tables print 0.165, and Income Tax Act section 120(2) prints 3%.',
  content,
});
