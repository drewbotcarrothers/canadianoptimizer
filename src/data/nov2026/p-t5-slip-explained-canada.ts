import { batchFooter, batchPost } from './types';

const D = '2026-12-17';
const HUB = '/category/taxes/forms-slips/';
const T5I = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t5-slips/t5-statement-investment-income-slip-information-individuals.html';
const T4015 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4015/t5-guide-return-investment-income.html';
const T4015PDF = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4015/t4015-25e.pdf';
const L120 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12000-taxable-amount-dividends-eligible-other-than-eligible-taxable-canadian-corporations.html';
const L121 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12100-interest-other-investment-income.html';
const L404 = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html';
const WS = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/5000-d1/5000-d1-25e.pdf';
const G5000 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/5000-g/5000-g-25e.pdf';
const SLIPS = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html';

const disclaimer = `General education, not tax, legal or investment advice. Box routing is from the Canada Revenue Agency's T5 page for individuals, read December 17, 2026. Who prepares a slip, the under-$50 rule, the February deadline, the gross-up factors and the federal credit percentages are from guide T4015, including the 2025 PDF T4015-25E, read the same day. Lines 12000, 12010, 12100 and 40425, and the 138% and 115% factors, are from the CRA's 2025 line pages, the 2025 Federal Income Tax and Benefit Guide and Federal Worksheet 5000-D1, read the same day. Jordan's slip, the $1,000, $200, $240, $80 and $12 amounts, and the cents shown for the credits are a labelled illustration. The taxable amounts and credits are this page's arithmetic from those illustration amounts and the published 2012-and-later and 2019-and-later factors. They are not a filled-in return and not a notice of assessment. Provincial dividend tax credit rates are not stated. Talk to a tax professional about your own slips.`;

const content = `<div class="container">

    <div class="hook">
        Interest, a Canadian dividend and a foreign distribution can share one envelope, and the cash you received is not always the number the return uses. This page is in the <a href="${HUB}">CRA forms, lines and slips</a> hub. It follows a 2025 T5 from the box the payer fills to the line you enter.
    </div>

    <p>A T5 is the Statement of Investment Income. For the 2025 tax year, the <a href="${T5I}">CRA's slip page</a> sends box 11 to lines 12010 and 12000, box 25 to line 12000, and boxes 12 and 26 to line 40425. Boxes 13 and 15 go to line 12100. <a href="${T4015}">Guide T4015</a> says a payer skips a slip when the year's total for one person is less than $50, and you still report the income.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>You report the taxable dividend amounts, boxes 11 and 25, not the cash in boxes 10 and 24. The cash is the base the payer grosses up.</li>
            <li>For dividends paid in 2019 or later, guide T4015 sets the other-than-eligible gross-up at 15% of box 10 and the federal credit at 9.0301% of box 11, which is also 9/13 of that gross-up. For eligible dividends paid in 2012 and later, the gross-up is 38% of box 24 and the federal credit is 15.0198% of box 25, or 6/11 of that gross-up.</li>
            <li>The <a href="${L120}">lines 12000 and 12010 page</a> says that if no slip arrives, multiply an eligible dividend by 138% for line 12000, and multiply an other-than-eligible dividend by 115% for lines 12000 and 12010.</li>
            <li>The return is due the last day of February after the calendar year. A Saturday, Sunday or CRA public holiday moves that due date to the next business day. The guide's own example issues a 2025 T5 on or before the last day of February 2026.</li>
            <li>A joint slip uses recipient code 2 and one social insurance number. Each holder reports a fair share. The line 12100 page says that share generally follows how much you contributed.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#what">What a T5 is</a></li>
            <li><a href="#who">Who issues it, and when</a></li>
            <li><a href="#table">Box to line</a></li>
            <li><a href="#dividends">Eligible and other-than-eligible dividends</a></li>
            <li><a href="#example">A labelled example slip</a></li>
            <li><a href="#interest">Interest, foreign income and royalties</a></li>
            <li><a href="#joint">Joint accounts</a></li>
            <li><a href="#missing">Missing, late or amended slips</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="what">What is a T5 slip?</h2>
    <p>It is the Statement of Investment Income. A payer, or a nominee who received the payment for someone else, prepares it for certain amounts paid or credited to a resident of Canada, then files the slips and a T5 Summary with the CRA. The <a href="${T5I}">individuals' page</a> tells you which box goes on which line. <a href="${T4015}">Guide T4015</a> tells the payer what to put in each box. The 2025 edition of that guide is <a href="${T4015PDF}">T4015-25E</a>. Read them together: the guide explains the contents, and the individuals' page explains the return.</p>
    <p>A T5 is not a T4. Wages, bonuses and taxable benefits from a job are on the <a href="/blog/t4-slip-explained-canada/">T4 slip</a>. A pension, a freelance fee or a scholarship is a <a href="/blog/t4a-slip-explained-canada/">T4A</a>. A sale of shares or units is a <a href="/blog/t5008-slip-cost-base-canada/">T5008</a>, which is about proceeds and a book-value figure, not about the dividend or the interest. Trust and mutual-fund trust allocations, including return of capital, usually arrive on a T3. That cost-base adjustment is covered in <a href="/blog/return-of-capital-t3-t5-slips-canada/">return of capital on T3 and T5 slips</a>. This page does not restate it.</p>
    <p>The guide also says you cannot combine slips when you hand them to the recipient. If the payer files three T5s for the same person, that person gets three slips. A consolidated slip is accepted only when corporations amalgamated during the year. Do not add the boxes from two issuers onto one mental slip and then wonder why the CRA's copy does not match.</p>

    <h2 id="who">Who has to issue a T5, and when is it due?</h2>
    <p>A payer who makes listed payments to a Canadian resident, or a nominee or agent who receives those payments for a resident. Guide T4015's list includes eligible dividends and dividends other than eligible dividends, interest on a fully registered bond, interest on money or property placed with a corporation, association, organization, institution, partnership or trust, interest from an investment dealer or broker account, interest an insurer pays on a policy or annuity, certain eligible funeral arrangement amounts, royalties, blended payments of income and capital from those organizations, and deemed interest on the assignment or transfer of linked notes.</p>
    <p>The same chapter then lists what does not get a slip. The floor people meet first is this: you do not prepare a T5 when the total amount for the year paid to one recipient is less than $50. The <a href="${L121}">line 12100 page</a> says the same thing from your side of the counter. You may not receive a slip for investment income under $50, and you still report the income. No paper is not a nil. Other amounts the guide leaves off a T5 include interest one individual pays another, such as interest on a private mortgage (investment dealers and brokers are not in that exception), the interest part of a blended payment made by an individual, capital dividends, amounts paid to non-residents (those use an NR4), and interest under AgriStability and AgriInvest Fund 2 (those use an AGR-1).</p>
    <p>The due date is the last day of February following the calendar year the return covers. If that day is a Saturday, a Sunday, or a public holiday the CRA recognizes, the return is on time when the CRA receives it, or it is postmarked, on or before the next business day. The guide does not print one national calendar date in that paragraph. It points readers to the CRA's due-dates list, because a provincial holiday can move the date where you live. In the guide's unclaimed-dividend example, the T5 for 2025 is issued on or before the last day of February 2026. You, the recipient, are supposed to have your copy by that same last day of February. A secure portal is allowed. Email needs your written consent. Otherwise the payer gives you two paper copies, in person or by mail.</p>
    <p>Filing method is a separate rule from the February date. If the filer has more than 5 information returns of this type for the year, <a href="${T4015}">T4015</a> says they must be filed over the internet. Fewer than 5 is not mandatory internet filing; the guide says the CRA prefers it. Web Forms accepts up to 100 slips in one submission. Internet file transfer accepts a file of up to 150 MB. The guide says a blank or nil return is not filed.</p>
    <p>The late-filing penalty printed in <a href="${T4015PDF}">T4015-25E</a> has a floor and a ceiling: the minimum is $100 and the maximum is $7,500. A separate penalty applies when more than 5 slips are filed on paper instead of over the internet. The guide's table is $125 for 6 to 50 slips, $250 for 51 to 250, $500 for 251 to 500, $1,500 for 501 to 2,500, and $2,500 for 2,501 or more. Each slip counts as an information return, and the penalty is by type, so paper T5s and paper T4s are two penalties. Failing to make a reasonable effort to get a social insurance number can be a $100 penalty for each failure. Those are payer penalties. They do not erase your income if your copy is late.</p>

    <h2 id="table">Which box goes on which line?</h2>
    <p>Match the box to the line before you match it to the cash. The routing below is the <a href="${T5I}">individuals' page</a>, read with the <a href="${WS}">2025 Federal Worksheet</a> chart for line 12100. The "what to check" column is the mistake that box usually hides. Provincial credit rates are not in this table. They live on Form 428, line 61520, and in <a href="/blog/dividend-tax-credit-by-province-canada/">the dividend tax credit by province</a>.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> the box-to-line table below, from the CRA's T5 page for individuals and the 2025 Federal Worksheet as read on December 17, 2026, plus a labelled 2025 example slip that turns $1,000 of eligible dividends and $200 of other-than-eligible dividends into taxable amounts and federal credits using the gross-up factors guide T4015 prints.</p>
    <div class="table-wrapper">
        <table>
            <caption>T5 box, 2025 return line, and what to check. Routing is the CRA T5 page for individuals and Federal Worksheet 5000-D1, read December 17, 2026. Payer rules in the last column are guide T4015, read the same day.</caption>
            <thead>
                <tr><th>Box</th><th>What the payer put there</th><th>Where you enter it</th><th>What to check</th></tr>
            </thead>
            <tbody>
                <tr><td>10</td><td>Actual amount of dividends other than eligible</td><td>Not a line by itself. It is the base for box 11</td><td>Do not enter this cash on line 12000. Enter box 11.</td></tr>
                <tr><td>11</td><td>Taxable amount of those dividends</td><td>Lines 12010 and 12000</td><td>For 2019 and later, T4015 builds this as box 10 plus 15%.</td></tr>
                <tr><td>12</td><td>Federal dividend tax credit for those dividends</td><td>Line 40425, with box 26</td><td>It is a credit, not income. For 2019 and later it is 9.0301% of box 11.</td></tr>
                <tr class="highlight-row"><td>13</td><td>Interest from Canadian sources</td><td>Line 2 of the line 12100 chart, then line 12100</td><td>Bank interest under $50 may never arrive on a slip. Report it anyway.</td></tr>
                <tr><td>14</td><td>Other income from Canadian sources</td><td>The same line 12100 chart, with boxes 13, 15 and 30</td><td>Dividends that do not qualify for the federal credit can land here instead of in box 10.</td></tr>
                <tr><td>15</td><td>Foreign income, in Canadian dollars, before foreign tax</td><td>The line 12100 chart</td><td>Do not subtract box 16. Foreign dividends do not go on line 12000.</td></tr>
                <tr><td>16</td><td>Foreign tax paid, in Canadian dollars</td><td>The foreign tax credit, line 40500, not a reduction of income</td><td>The credit is a separate claim. See the <a href="/blog/foreign-tax-credit-canada/">foreign tax credit</a> page.</td></tr>
                <tr><td>17</td><td>Royalties from Canadian sources</td><td>Line 10400, line 13500, or line 12100</td><td>A work or invention of yours is line 10400. Royalties with expenses are line 13500. Otherwise line 12100.</td></tr>
                <tr><td>18</td><td>Capital gains dividends</td><td>Line 17400 of Schedule 3</td><td>This is not box 24 and not return of capital. The gain is reported on Schedule 3.</td></tr>
                <tr><td>19</td><td>Accrued income from a general annuity</td><td>Line 11500 or line 12100</td><td>Line 11500 if you were 65 or older at year-end, or the payments follow a spouse's or common-law partner's death. Otherwise line 12100.</td></tr>
                <tr><td>24</td><td>Actual amount of eligible dividends</td><td>Not a line by itself. It is the base for box 25</td><td>Do not enter this cash on line 12000. Enter box 25.</td></tr>
                <tr><td>25</td><td>Taxable amount of eligible dividends</td><td>Line 12000, not line 12010</td><td>For 2012 and later, T4015 builds this as box 24 plus 38%.</td></tr>
                <tr><td>26</td><td>Federal dividend tax credit for eligible dividends</td><td>Line 40425, with box 12</td><td>For 2012 and later it is 15.0198% of box 25, or 6/11 of the gross-up.</td></tr>
                <tr><td>30</td><td>Equity-linked notes interest</td><td>The line 12100 chart</td><td>Deemed interest on an assignment or transfer. It is not a capital gain on this slip.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Two identification boxes never become income. Box 22 is the recipient identification number. For an individual who is not a trust, that is the social insurance number, and on a joint account it is only one person's number. Box 23 is the recipient type: 1 individual, 2 joint account, 3 corporation, 4 association, trust, club or partnership, 5 government. Box 21 is the report code, O for original, A for amended, C for cancelled. Box 27 names a foreign currency when the payer could not report in Canadian dollars. If it is blank, the amounts are already in Canadian dollars.</p>

    <h2 id="dividends">How do eligible and other-than-eligible dividends differ on the slip?</h2>
    <p>They are two stacks of three boxes, and only the middle box of each stack is income. The <a href="${L120}">lines 12000 and 12010 page</a> says line 12000 is the taxable amount of both kinds, and line 12010 is only the other-than-eligible taxable amount. On a T5 that means box 11 plus box 25 on line 12000, and box 11 alone on line 12010. Box 25 does not go on line 12010. The <a href="${G5000}">2025 federal guide</a> prints the same split, and it adds the no-slip shortcut: multiply the actual eligible amount by 138% for line 12000, and multiply the actual other-than-eligible amount by 115% for lines 12000 and 12010.</p>
    <p>Guide T4015 is where the payer gets those factors. For dividends other than eligible paid in 2019 or later, box 11 is box 10 plus a gross-up of 15% of box 10, and box 12 is 9/13 of that gross-up, or 9.0301% of box 11. For eligible dividends paid in 2012 and later years, box 25 is box 24 plus a gross-up of 38% of box 24, and box 26 is 15.0198% of box 25, or 6/11 of that gross-up. The guide's table of later years stops at those factors. It does not print a different 2025 or 2026 percentage. Boxes 11, 12, 25 and 26 are completed only for an individual resident in Canada, other than a trust that is a registered charity. A dividend paid to a corporation does not get those boxes.</p>
    <p>The federal credit you claim is the figure already printed, not a second gross-up you invent. The <a href="${L404}">line 40425 page</a>, for the 2025 tax year, says the federal amount is the total of the credits on your slips, including T5 boxes 12 and 26. The <a href="${WS}">Federal Worksheet</a> says to use that total when the dividends were on a slip. Only the dividends that were not on a slip continue into the percentage lines: 9.0301% of the other-than-eligible taxable amount, and 15.0198% of the rest of line 12000. Foreign dividends do not qualify. The line 40425 page also says the provincial or territorial credit is line 61520 on Form 428, from that province's worksheet. Quebec is referred to Revenu Québec. This page does not reprint those provincial rates.</p>
    <p>One election sits on the lines 12000 page and is easy to miss. You may report all of the taxable dividends your spouse or common-law partner received from taxable Canadian corporations, but only if that lets you claim, or increase, the spouse or common-law partner amount on line 30300. If you do, those dividends stay out of your spouse's or partner's income. It is optional, and it is not a split of a joint account. A different rule covers income from property you lent or transferred to a spouse, a common-law partner, or a related minor who was under 18 at the end of 2025. The same page says you may have to report the dividends or the interest yourself. That is attribution, not a T5 coding choice.</p>

    <h2 id="example">What does one example slip look like after the gross-up?</h2>
    <p>The dollars in this section are an illustration, not a real account and not a quote from a bank. Jordan is not a real person. The factors are the ones guide T4015 and the 2025 worksheet print for dividends in the years named above. Cents are this page's rounding of those factors to the nearest cent.</p>
    <div class="example-box">
        <strong>Example:</strong> a labelled 2025 T5 for Jordan, an individual (box 23 code 1), from one Canadian payer.
        <ul>
            <li>Box 24, actual eligible dividends: $1,000. Gross-up at 38% is $380. Box 25, the taxable amount, is $1,380. Box 26, using 6/11 of the $380 gross-up, is $207.27. Applying 15.0198% to $1,380 lands on the same cent.</li>
            <li>Box 10, actual dividends other than eligible: $200. Gross-up at 15% is $30. Box 11 is $230. Box 12, using 9/13 of the $30 gross-up, is $20.77. Applying 9.0301% to $230 lands on the same cent.</li>
            <li>Box 13, Canadian interest: $240. Box 15, foreign income before foreign tax: $80. Box 16, foreign tax paid: $12. Boxes 14, 17, 18, 19 and 30 are blank in this illustration.</li>
        </ul>
        <p>On the 2025 return, line 12010 is box 11, so $230. Line 12000 is box 11 plus box 25, so $1,610. Line 40425 takes the slip credits, boxes 12 and 26, so $228.04. On the Federal Worksheet chart for line 12100, line 2 is boxes 13, 14, 15 and 30. Here that is $240 plus $80, so $320, and the other lines of that chart are zero in this illustration, so line 12100 is $320. Box 16, the $12, is not subtracted from that $320. It is the foreign-tax figure for line 40500.</p>
    </div>
    <p>If this slip had never arrived, the no-slip chart uses the cash, not a guess at the boxes. Eligible cash of $1,000 times 138% is the same $1,380. Other-than-eligible cash of $200 times 115% is the same $230. The worksheet would then apply 15.0198% and 9.0301% only to those amounts that were not on a slip. Once the slip exists, you use boxes 12 and 26 instead of running the percentages a second time. A payer's rounding to the cent can differ by a cent from a hand calculation. Use the slip you were given, and ask the payer if a box is blank when the guide says it should be filled.</p>

    <h2 id="interest">Where do interest, foreign income and royalties go?</h2>
    <p>Interest from Canadian sources is box 13, and the individuals' page sends you to line 12100. The <a href="${WS}">2025 worksheet</a> is more specific than the slip page. Line 2 of the line 12100 chart is boxes 13, 14, 15 and 30 of all T5 slips, added to T3 and T5013 boxes, amounts credited but not received, interest on a 2025 tax refund, foreign income, interest that never appeared on a slip, and royalties that are not already on line 10400 or line 13500. You then subtract interest and other investment income that was included in that total and already reported in a previous year. The result is line 12100. A compound GIC is the case the line 12100 page uses to show why the slip and the cash can disagree: interest can be earned through the anniversary even when it is paid only at maturity, and you report the interest earned during each complete investment year.</p>
    <p>Foreign income is box 15, entered in Canadian dollars, and it is not reduced by the foreign tax in box 16. The line 12100 page says the foreign-currency amount should, in general, be converted with the Bank of Canada rate in effect on the day the amount arises. Foreign dividends do not qualify for the dividend tax credit, so they do not go through boxes 24 and 25. Box 16 is the amount you use for the foreign tax credit. The individuals' page points that credit to line 40500. How the credit is limited is the subject of the <a href="/blog/foreign-tax-credit-canada/">foreign tax credit</a> guide, not a subtraction on the T5.</p>
    <p>Royalties in box 17 take one of three doors, and the individuals' page names all three. Royalties from a work or invention of yours go on line 10400. Royalties that have expenses associated with them go on line 13500. Anything else in that box goes on line 12100. Capital gains dividends in box 18 go on line 17400 of Schedule 3, not onto line 12000 and not onto the interest line. They are not return of capital. Annuity earnings in box 19 go on line 11500 if you were 65 or older at the end of the year, or if you received the payments because of the death of your spouse or common-law partner. Otherwise they go on line 12100. Box 30, deemed interest from linked notes, also goes on line 12100.</p>

    <h2 id="joint">How is a joint account reported?</h2>
    <p>The payer prepares one T5, not one per holder. Guide T4015 says that if two people are entitled to the income, both names go on that slip. For a larger group, the slip names the people who represent the group, puts the primary representative's social insurance number in box 22, and uses code 2 in box 23 so the CRA can see it is a joint account. Only one social insurance number is entered. The guide then puts the reporting duty on the holders: each person reports their fair share.</p>
    <p>The line 12100 page says what "share" means for interest. Generally you report your share based on how much you contributed to the account. It does not say to divide every joint slip in half. A spouse who contributed nothing does not automatically pick up half of box 13 because their name is on the account. The lines 12000 page's attribution rule can pull the income back to the person who lent or transferred the property, which is a different question from the name printed first on the slip.</p>
    <div class="example-box">
        <strong>Example:</strong> two people are named on one savings T5. Box 13 is $80, and it is an illustration amount. One person contributed the entire deposit. The other contributed nothing. Following the line 12100 wording, the person who contributed reports the $80. The other person does not report half, which would be $40, just because code 2 is on the slip. If the contributions had been equal, the fair share would be different. The slip itself will not show the split.
    </div>

    <h2 id="missing">What do you do if the T5 is missing, late or wrong?</h2>
    <p>Ask the payer first, and do not drop the income because the paper has not arrived. The <a href="${SLIPS}">CRA tax-slips page</a> puts T5 slips with the slips that are sent by the end of February. T3, T5013 and NR4 slips may wait until the end of March. The CRA cannot give you a copy until the issuer has sent the slip in. After that, My Account may show it. The sign-in path is the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a>. If filing day arrives first, the same tax-slips page says you may estimate. Add the statements, report the income and the related deductions and credits, and include a note with the issuer's name and address, the type of income, and what you are doing to get the slip. Keep the documents if you file electronically. Attach copies if you file on paper.</p>
    <p>A wrong amount is the payer's to amend. Guide T4015 tells the filer to mark an amended slip with code A and the word AMENDED, and a cancelled slip with code C and the word CANCELLED, and to send the recipient two copies. Additional original slips filed after the due date can draw the late-filing penalty. A replacement for a lost copy is marked DUPLICATE and is not sent to the CRA. When the slip you eventually receive disagrees with the return you already filed, you correct the assessed return. That is a change request, covered in <a href="/blog/change-tax-return-refile-t1-adj/">how to change a tax return</a>, not a second original return. Keep the slip with the rest of the file. The <a href="/blog/tax-record-keeping/">record-keeping guide</a> is how long the paper stays.</p>
    <p>Large investment income can also mean quarterly instalments, which are a payment schedule rather than a box on this slip. The test is on the <a href="/blog/quarterly-tax-instalments/">quarterly tax instalments</a> page. Interest you paid to earn the income reported here is a different line again, line 22100 on the Federal Worksheet, and this page does not calculate it. A capital gain on the sale of the shares that produced the dividend is Schedule 3, which starts from the <a href="/blog/t5008-slip-cost-base-canada/">T5008</a> and your own cost base, not from box 24.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does box 10 or box 24 get entered as dividend income?</h3>
    <p>No. Those are the actual amounts, the cash or the amount the CRA deems to be the dividend. For a 2025 return, box 11 goes on lines 12010 and 12000, and box 25 goes on line 12000. The CRA's T5 page for individuals says so.</p>
    <h3>What if the bank paid less than $50 and no T5 came?</h3>
    <p>The income is still reported. <a href="${T4015}">Guide T4015</a> says a payer does not have to prepare a slip when the year's total to one recipient is less than $50. The <a href="${L121}">line 12100 page</a> says interest is reported even when no slip arrives.</p>
    <h3>Is a joint T5 always split in half?</h3>
    <p>No. Guide T4015 says each holder reports their fair share. The line 12100 page says that for interest, the share generally follows how much you contributed to the account.</p>
    <h3>Do foreign dividends on a T5 get the dividend tax credit?</h3>
    <p>No. The line 40425 page says foreign dividends do not qualify. Foreign income is box 15 and is reported towards line 12100. The federal credit is for dividends from taxable Canadian corporations.</p>
    <h3>Is return of capital one of the T5 dividend boxes?</h3>
    <p>No. Boxes 10 and 24 are actual dividends, and box 18 is a capital gains dividend that goes to Schedule 3. Return of capital is a cost-base adjustment, usually on a T3, and it is covered on the return-of-capital page linked above.</p>
    <h3>What if box 25 is not 138% of box 24?</h3>
    <p>Use the slip, then ask the payer. <a href="${T4015PDF}">Guide T4015</a> says that for eligible dividends paid in 2012 and later, box 25 is box 24 plus 38%, which is the same result as 138% of box 24. A blank box 25 on a slip issued to an individual is a reason to contact the issuer, not a reason to skip line 12000.</p>
    <h3>Can the return be filed before the February slip arrives?</h3>
    <p>Yes, by estimating, if the slip cannot be obtained in time. The CRA's tax-slips page says to report the income from the statements and to note the issuer's name and address and what is being done to get the slip. Correct the return later if the slip disagrees.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T5I}">Canada Revenue Agency: T5 Statement of Investment Income, slip information for individuals</a>, reviewed December 17, 2026</li>
        <li><a href="${T4015}">Canada Revenue Agency: T5 Guide, Return of Investment Income (T4015)</a>, reviewed December 17, 2026</li>
        <li><a href="${T4015PDF}">Canada Revenue Agency: T5 Guide, Return of Investment Income 2025 (T4015-25E)</a>, reviewed December 17, 2026</li>
        <li><a href="${L120}">Canada Revenue Agency: Lines 12000 and 12010, taxable amount of dividends</a>, reviewed December 17, 2026</li>
        <li><a href="${L121}">Canada Revenue Agency: Line 12100, interest and other investment income</a>, reviewed December 17, 2026</li>
        <li><a href="${L404}">Canada Revenue Agency: Line 40425, federal dividend tax credit, tax year 2025</a>, reviewed December 17, 2026</li>
        <li><a href="${WS}">Canada Revenue Agency: Federal Worksheet 5000-D1 for 2025</a>, reviewed December 17, 2026</li>
        <li><a href="${G5000}">Canada Revenue Agency: Federal Income Tax and Benefit Guide 2025 (5000-G)</a>, reviewed December 17, 2026</li>
        <li><a href="${SLIPS}">Canada Revenue Agency: Tax slips</a>, reviewed December 17, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/dividend-tax-credit-by-province-canada/">Dividend tax credit by province</a></li>
        <li><a href="/blog/return-of-capital-t3-t5-slips-canada/">Return of capital on T3 and T5 slips</a></li>
        <li><a href="/blog/t5008-slip-cost-base-canada/">The T5008 slip and your cost base</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed</a></li>
        <li><a href="/blog/foreign-tax-credit-canada/">The foreign tax credit</a></li>
        <li><a href="/blog/t4-slip-explained-canada/">T4 slip explained</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">How to change a return after you have filed</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The slip is the start of the investment lines, not the end of the return.</strong></p>
        <p>The Canadian Optimizer Tax Guide walks through the T1 lines that pick up dividends, interest and the credits printed on a T5. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">See the Tax Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/t4-slip-explained-canada/">T4 slip: what every box means</a> &middot; <a href="/blog/t4a-slip-explained-canada/">T4A slip: box 020, 048 and other codes</a> &middot; <a href="/blog/interest-income-tax-canada/">How interest income is taxed in Canada</a> &middot; <a href="/blog/dividend-tax-credit-by-province-canada/">Dividend tax credit by province</a> &middot; <a href="/blog/quarterly-tax-instalments/">Quarterly tax instalments</a> &middot; <a href="/blog/t3-slip-explained-canada/">T3 slip explained</a> &middot; <a href="/blog/t5013-partnership-income-slip-canada/">T5013 partnership income slip</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const t5SlipExplainedCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'forms-slips',
  slug: 't5-slip-explained-canada',
  title: 'T5 Slip Explained: Every Box and Where It Goes on Your Return',
  excerpt:
    'What each T5 box means on a 2025 Canadian tax return: eligible and other-than-eligible dividends, the gross-up, interest, foreign income, joint accounts, and the February deadline.',
  content,
});
