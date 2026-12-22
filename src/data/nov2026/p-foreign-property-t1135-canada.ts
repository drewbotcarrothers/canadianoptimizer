import { batchFooter, batchPost } from './types';

const D = '2026-12-04';
const HUB = '/category/taxes/investment-tax/';
const FIVS = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/foreign-income-verification-statement.html';
const QA = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html';
const PEN = 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/table-penalties.html';
const FORM = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1135.html';
const S233 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-233.3.html';
const S162 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-162.html';
const RC4288 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/rc4288.html';
const VDP = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html';

const disclaimer = `General education, not tax advice. The $100,000 cost test, the property list, the Part A and Part B bands, the filing dates, and the electronic-filing years come from the Canada Revenue Agency's Foreign Income Verification Statement page and its questions-and-answers page on Form T1135, read on December 4, 2026. Penalty dollars come from the CRA table of penalties and from subsections 162(7), 162(10), and 162(10.1) of the Income Tax Act, read the same day. The Act is current to November 12, 2026. Dollar rows in the three households are illustrations, not a real portfolio and not a filled-in form. This page did not open a Revenu Québec return. Confirm the form with the CRA or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A US share sitting at a Canadian broker can still be foreign property. <span class="highlight">The test is cost, and it is more than $100,000 at any time in the year.</span> This page, in the <a href="${HUB}">investment and capital gains tax</a> hub, is who files Form T1135, what is counted, and what the penalty table actually charges.
    </div>

    <p>You file Form T1135 when the total cost amount of your specified foreign property was more than $100,000 at any time in the year. The Canada Revenue Agency's overview page names Canadian resident individuals, corporations, and certain trusts, and it uses cost, not market value. Selling before the year ends does not erase a year in which the total crossed that line.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The threshold is a total cost amount above $100,000 at any time in the year. Two holdings that are each under that figure still count if together they are over it.</li>
            <li>US shares at a Canadian broker count. A Canadian mutual fund trust or a Canadian mutual fund corporation does not. An RRSP or a TFSA does not. A property used primarily for personal use does not.</li>
            <li>Part A, the simplified method, is for a total cost above $100,000 but below $250,000 throughout the year. Part B, the detailed method, applies if the total cost was $250,000 or more at any time.</li>
            <li>The form is due on the same date as the income tax return. The CRA table prints April 30 for other individuals and June 15 when you or your spouse or common-law partner carried on a business.</li>
            <li>An ordinary late form is $25 a day under subsection 162(7), with a $100 minimum and a $2,500 maximum. The $500-a-month and $1,000-a-month penalties require knowing conduct or gross negligence.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who files</a></li>
            <li><a href="#cost">Cost, not value</a></li>
            <li><a href="#counts">What counts</a></li>
            <li><a href="#method">Part A or Part B</a></li>
            <li><a href="#due">Deadline and filing</a></li>
            <li><a href="#penalties">Penalties</a></li>
            <li><a href="#fix">A missed form</a></li>
            <li><a href="#households">Three households</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Who has to file Form T1135?</h2>
    <p>A Canadian resident individual, corporation, or certain trust that, at any time during the year, owned specified foreign property costing more than $100,000, and certain partnerships that hold more than $100,000 of that property. The CRA's <a href="${FIVS}">Foreign Income Verification Statement page</a> is the list. A non-resident does not file it just because they earned employment income in Canada. The <a href="${QA}">questions and answers</a> say only taxpayers resident in Canada have to file.</p>
    <p>The statute uses a defined term. <a href="${S233}">Subsection 233.3(1) of the Income Tax Act</a>, in the consolidation current to November 12, 2026, defines a reporting entity as a specified Canadian entity whose total cost amount of specified foreign property exceeds $100,000 at any time in the year or period, other than a time when the entity is non-resident. Subsection 233.3(3) then requires that reporting entity to file a return in prescribed form by the entity's filing-due date or, for a partnership, on or before the day a return under section 229 of the Income Tax Regulations is due. The form the CRA prescribes is <a href="${FORM}">Form T1135, Foreign Income Verification Statement</a>. The form page offers the 2023 fillable PDF as the current download and lists older years underneath it. It does not publish a separate 2024, 2025, or 2026 revision.</p>
    <p>Two timing rules change the year, not the definition. The questions and answers say an individual does not have to file for the tax year in which they first became resident in Canada. For later years, the cost amount of property owned at immigration is its fair market value at the time they first became resident. If you emigrated during the year, the same page says the Act technically requires a full-year report, but the CRA only requires information for the period you were a resident. You may complete the form as if your tax year ended on the day you ceased to be resident. What happens to a TFSA or an RRSP after you leave is a different set of rules. That account map is <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">leaving Canada with a TFSA and an RRSP</a>.</p>
    <p>A partnership files when it is itself a specified Canadian entity and its own specified foreign property had a total cost amount above $100,000. The questions and answers say a partnership is a specified Canadian entity where the income or loss attributable to non-resident partners is less than 90 percent of the partnership's total income or loss. If you hold an interest in a partnership that is a specified Canadian entity, you do not also report that partnership interest on your own form. If the partnership is not a specified Canadian entity and it holds specified foreign property, you report your interest in category 6. A joint venture does not file. Each party who is a specified Canadian entity may have to file for the cost amount they own.</p>

    <h2 id="cost">Is the $100,000 test based on what the property is worth today?</h2>
    <p>No. It is the cost amount, and the total is what matters, at any time in the year. The questions and answers say the threshold is not fair market value. Cost amount is defined in subsection 248(1), and the page says it generally is the adjusted cost base. The same page's worked case is shares of a non-resident corporation with a cost amount of $75,000 plus a US bank account with $35,000 on deposit. Neither holding is over $100,000. The total is $110,000, so the form is required. That arithmetic is the CRA's example, not a portfolio on this site.</p>
    <p>Crossing the line for a day is enough. If the cost amount was more than $100,000 during the year and lower, or zero, at year-end, you still file, and you still report the specified foreign property you held during the year, including property you sold. The questions and answers say that in one paragraph. A gift, a bequest, or an inheritance takes its cost amount from fair market value at the time you received it. A mortgage does not shrink the test. The page's purchase example is a specified foreign property acquired for $500,000 with a $50,000 down payment and the rest financed. The cost amount is $500,000, so the form is required even if that property is the only foreign property. A purchase contract for a property that will be built later is different: if title has not passed, the questions and answers say you do not report that contract merely because a deposit was paid. Read the contract for when you acquire the property.</p>
    <p>Income is a separate duty. Canadian residents report income from foreign property whether or not the cost amount is over $100,000. The questions and answers say the threshold excuses many people from the information return and does not excuse the tax. On the form itself you report gross income, not net income, and the gain or loss on disposition is the capital gain or capital loss, not the taxable or allowable half. You cannot net a Canadian capital loss against a foreign capital gain on the form. The page says the form identifies property. It does not calculate taxable income. How a capital gain is computed on the return is the <a href="/blog/capital-gains-tax-canada/">capital gains guide</a>.</p>

    <h2 id="counts">What counts toward the $100,000, and what does the CRA leave out?</h2>
    <p>Specified foreign property is a list in the Act, and the overview page prints a plain-language version of it. Funds or intangible property situated, deposited, or held outside Canada count. Tangible property situated outside Canada counts. A share of a non-resident corporation counts. Shares of a Canadian corporation held outside Canada count. An interest in a non-resident trust that was acquired for consideration counts. A debt owed by a non-resident counts, and the overview page names government and corporate bonds, debentures, mortgages, and notes receivable. An interest in a foreign insurance policy counts. Precious metals, gold certificates, and futures contracts held outside Canada count. Property that produces no income, such as vacant land, still counts. The questions and answers say so.</p>
    <p>The exclusions are just as specific, and they are where people mis-count a brokerage account. The overview page says specified foreign property does not include property used or held exclusively in carrying on an active business, a share or debt of a foreign affiliate, an interest in an exempt trust described in subsection 233.2(1), personal-use property as defined in section 54, or an interest in or a right to acquire any of those excluded properties. <a href="${S233}">Section 233.3</a> writes those exclusions, and others, as paragraphs (j) through (q) of the definition. The statutory list is longer than the overview's plain-language version. A day-trading account is not automatically an active business. The questions and answers say property used or held exclusively in an active business is not reported, and whether a day trader's activity is an active business is a question of fact decided case by case. A warehouse used only to store inventory of the business is the page's example of the active-business exclusion: a Canadian corporation's warehouse in England with a cost amount of $900,000, used only for that inventory, is not reported.</p>
    <div class="table-wrapper">
        <table>
            <caption>Does this count toward the $100,000 cost amount? Rules as the CRA states them on the pages linked in this section. Not a filled-in Form T1135.</caption>
            <thead><tr><th>Holding</th><th>Counts toward the cost test?</th><th>Where the CRA says so</th></tr></thead>
            <tbody>
                <tr><td>Shares of a non-resident corporation, including shares held at a Canadian broker</td><td>Yes. The broker's country does not turn the share into Canadian property.</td><td>Questions and answers: shares of non-resident corporations are specified foreign property regardless of whether a broker holds them.</td></tr>
                <tr><td>A US-listed fund or a non-resident mutual fund</td><td>Yes, the units or shares you own. Not the fund's underlying stocks, one by one.</td><td>Questions and answers: report the investment in the non-resident fund. Country code is the residence of the fund, not of every company it owns.</td></tr>
                <tr><td>Units of a Canadian mutual fund trust, or shares of a Canadian mutual fund corporation, even if the fund holds foreign stocks</td><td>No. The investor does not report that investment.</td><td>Questions and answers: a Canadian mutual fund trust is not a specified Canadian entity, and the investment is not specified foreign property. The same sentence covers a Canadian mutual fund corporation.</td></tr>
                <tr><td>Shares of a Canadian corporation, denominated in a foreign currency, held in Canada</td><td>No. Currency does not decide the test.</td><td>Questions and answers. If a foreign agent holds those same Canadian shares outside Canada, they are specified foreign property and go in category 6.</td></tr>
                <tr><td>Specified foreign property inside an RRSP or a TFSA</td><td>No.</td><td>Questions and answers: specified foreign property held in an RRSP or a TFSA is excluded. The answer names those two plans. It does not name an FHSA, an RRIF, an RESP, or an RDSP.</td></tr>
                <tr><td>A vacation property outside Canada used primarily as a personal residence, and listed personal property such as art, jewellery, rare books, stamps, and coins</td><td>No.</td><td>Questions and answers. Primarily, on that page, means more than 50 percent. Personal use by you or a related person is the test.</td></tr>
                <tr><td>The same foreign condominium rented for most of the year with a reasonable expectation of profit</td><td>Yes, at cost amount.</td><td>The page's Florida condominium, cost amount $120,000, is not reported if it is used only as a vacation property. It is reported if it is rented for eight months and kept for personal use for four months.</td></tr>
                <tr><td>A foreign rental you bought with a mortgage</td><td>Yes. The cost amount is the full cost, not the cash you put down.</td><td>Questions and answers: a $500,000 acquisition with a $50,000 down payment is still a $500,000 cost amount.</td></tr>
            </tbody>
        </table>
    </div>
    <p>Where you hold a share changes the country code and, sometimes, the category. Shares of a US corporation in a United Kingdom brokerage are coded USA, because the code is the residence of the corporation, not the residence of the broker. If the securities sit with a Canadian registered securities dealer, or with a Canadian trust company as the Act defines those terms, the questions and answers let you report the aggregate, country by country, in category 7 instead of listing every position. The dealer or trust company is who confirms that status. Ask them. Do not assume a discount broker's marketing name is the statutory definition. Dividend withholding on those US shares is a different statute and a different form. The account-by-account version is <a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a>. Whether to sell the position is <a href="/blog/should-canadians-sell-us-stocks/">selling US stocks from Canada</a>, and the currency and account choice when you buy is <a href="/blog/buying-us-stocks-from-canada/">buying US stocks from Canada</a>.</p>
    <p>Real property that is partly personal is not split by a guess. The questions and answers use a four-unit property outside Canada: one unit personal, three units rented with a reasonable expectation of profit, and the owner already over the threshold on other property. If the units are roughly the same size and value, the whole property is specified foreign property and the entire cost amount is reported, because 75 percent is rented for profit. A rental that only recovers expenses, with no reasonable expectation of profit, can still be personal-use property. The page says the CRA will treat that condominium as personal-use. Which investments belong in a taxable account once you have decided the property is reportable is <a href="/blog/tax-efficient-investing/">tax-efficient investing</a>. This page does not choose the investment.</p>

    <h2 id="method">When can you use the simplified method instead of the detailed method?</h2>
    <p>Use Part A when the total cost of all specified foreign property was more than $100,000 but less than $250,000 throughout the year. Use Part B if, at any time in the year, that total cost was $250,000 or more. The <a href="${FIVS}">overview page</a> describes Part A as checking a box for each type of property rather than giving details of each property. Part B is the detailed method. The questions and answers say you may choose Part B even when you qualify for Part A, but if you choose Part B you use it for every property in the right category, and you do not also complete Part A.</p>
    <p>Part A is still a cost-amount test, not a market-value test. For the country codes on Part A, the questions and answers say to add up the month-end cost amount country by country and to report the top three countries by that month-end cost. The country for each property follows the instructions on the form. Prior years can use Part A if that prior year met the same band: more than $100,000 and less than $250,000 throughout the year. A prior year that touched $250,000 at any time stays on Part B. An amended form can move to Part A on the same condition. The questions and answers encourage the current version of the form for every tax year, and they will accept an amended form filed on the same version you originally used. Tick the amended-return box and give all the required information, not only the line you are changing.</p>
    <p>The questions and answers say a schedule attached to the form is not a substitute for the prescribed tables. If you need more room, that page and the overview page say the schedule must be in the identical format as the tables on the form. The CRA will not accept another layout. A notice of assessment that reminds you about the form does not, by itself, mean the CRA missed a form you already filed. The questions and answers say that reminder is added automatically when the return indicated specified foreign property with a total cost amount of more than $100,000.</p>

    <h2 id="due">When is Form T1135 due, and how do you send it?</h2>
    <p>On the same date as your income tax return, even if you do not have to file a return. The questions and answers say that in the first filing answer. The overview page's table then prints the dates by category. For individuals, the row "all other individuals" is on or before April 30. The row for a person who, or whose spouse or common-law partner, carried on a business is on or before June 15. Corporations are no later than six months after the end of the fiscal period. An inter vivos trust is December 31 plus 90 days. A testamentary trust is told to use the tax year-end rules in Guide T4013. Partnerships of individuals are no later than March 31 after the calendar year in which the fiscal period ended. This page does not restate every partnership row. The table on the overview page is the list.</p>
    <p>Individuals can file the form electronically with EFILE or NETFILE for the 2017 and later tax years. Corporations can EFILE it for the 2014 and later tax years. Partnerships can use EFILE or NETFILE for the 2017 and later tax years. Trusts can EFILE it for the 2021 and later tax years. The overview page and the questions and answers use those years. An electronic filing produces a confirmation number. Keep it. You cannot use today's software to e-file a year before those start dates. The questions and answers say years before 2017 for individuals, and years before 2014 for corporations, are paper filed. The current version of the form is not a vehicle for those older electronic years.</p>
    <p>Paper is still allowed. The overview page says you either attach the form to a paper-filed tax return or partnership information return, or you send it separately to the Winnipeg Tax Centre by the filing-due date. How to register for the CRA's online account, which is a different login from the certified tax software that transmits the form, is the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a>. Fixing a number on an income tax return the CRA has already assessed is not the same button as ticking the amended box on Form T1135. That return path is <a href="/blog/change-tax-return-refile-t1-adj/">changing a return</a>.</p>

    <h2 id="penalties">What does a late or incomplete T1135 cost?</h2>
    <p>An ordinary failure to file an information return is $25 a day, for up to 100 days, with a minimum of $100 and a maximum of $2,500. The CRA's <a href="${PEN}">table of penalties</a> states that figure for subsection 162(7). <a href="${S162}">Subsection 162(7) of the Income Tax Act</a> is the same rule in formula language: the greater of $100 and $25 multiplied by the number of days, not exceeding 100, during which the failure continues. A form that is 10 days late is $250 under that formula, because $25 times 10 is $250 and $250 is already above the $100 floor. A form that is 100 days late, or later, stops at $2,500 under this subsection. That day-count is this page's arithmetic on the published formula, not a notice of assessment.</p>
    <p>The larger monthly penalties are not the ordinary late fee. The table of penalties says subsection 162(10)(a) applies where the failure to file is done knowingly or under circumstances amounting to gross negligence. The penalty it prints is $500 per month for up to 24 months, a maximum of $12,000, less any penalties already levied. It says this penalty does not apply to Form T1142. Form T1135 is one of the returns the table marks as subject to 162(10)(a). Subsection 162(10)(b) is the demand case: a demand under subsection 233(1), plus knowing conduct or gross negligence, at $1,000 per month for up to 24 months, a maximum of $24,000, less penalties already levied. The statute writes both results as ($500 times A times B) minus C. A is the number of months, capped at 24. B is 1 in the ordinary knowing-failure case and 2 where a demand was not complied with. C is the subsection 162(7) penalty on the same return. $500 times 24 times 1 is $12,000. $500 times 24 times 2 is $24,000. Those two products are the maximums the table prints.</p>
    <p>After the failure has run past 24 months, subsection 162(10.1) adds another penalty. For a return required under section 233.3, the statute sets it at 5 percent of the greatest total cost amount of specified foreign property at any time in the year, minus the penalties already payable under subsections 162(7) and 162(10). The table of penalties describes that additional penalty as 5 percent of the cost of the foreign property, less penalties already levied, and it says the penalty does not apply to Form T1142. A false statement or omission, made knowingly or under circumstances amounting to gross negligence, is a further penalty under subsection 163(2.4). For information returns other than Form T1142, the table says that penalty is the greater of $24,000 and 5 percent of the cost of the foreign property. The due-diligence exception in section 233.5, on the same table, is marked as not applying to Form T1135.</p>
    <p>The reassessment window can move too. The questions and answers say that for the 2013 and later tax years the CRA's normal reassessment period is extended by three years when both of these are true: you failed to report income from a specified foreign property on the return, and Form T1135 was not filed, was not filed on time, or was filed inaccurately. The overview page states an extension of an additional three years in a single sentence that also names a false statement or omission on the form. Read both pages before you treat one sentence as the whole test. A partnership that was required to file and did not, combined with a partner who failed to report the income, extends that Canadian partner's reassessment period by three years. The questions and answers say that separately from the individual rule.</p>

    <h2 id="fix">How do you fix a Form T1135 you never filed?</h2>
    <p>File it, and if the miss was more than a late envelope, look at <a href="/blog/voluntary-disclosures-program-canada/">the Voluntary Disclosures Program</a> and at taxpayer relief before you assume the monthly penalties apply. The questions and answers say the <a href="${VDP}">Voluntary Disclosures Program</a> may be available if certain conditions are met, and they encourage people who omitted information or never filed the form to correct their affairs through that program. This page did not restate the program's conditions. The program page is the list. The same questions page says relief from the penalties may be granted under the taxpayer-relief provisions on a written request, each request on its own facts, using <a href="${RC4288}">Form RC4288, Request for Taxpayer Relief</a>.</p>
    <p>An amended form is the path when a form was filed and a fact on it was wrong. Tick the amended-return box. Provide the whole form, not a delta. Use Part A on the amendment only if that year stayed under $250,000 throughout the year. A year that reached $250,000 at any time stays on Part B. Correcting the income that should have been on the T1 is the return-adjustment path, not a substitute for the information return. The three-year extension described above is why those two filings are related and not identical.</p>
    <ol class="checklist">
        <li>Add up cost amount, not today's market value, for every specified foreign property, including property sold during the year.</li>
        <li>Leave out an RRSP, a TFSA, a Canadian mutual fund trust or corporation, personal-use property, and property held exclusively in an active business. Do not leave out US shares merely because a Canadian broker holds the certificate.</li>
        <li>If the total was over $100,000 at any time and under $250,000 all year, choose Part A or Part B. If it touched $250,000, use Part B.</li>
        <li>File by the return's due date. Keep the electronic confirmation number, or keep proof the paper form went to the Winnipeg Tax Centre.</li>
        <li>If the form is already late, read the voluntary disclosures page and subsection 162(7) before you assume the $500-a-month penalty applies. That monthly figure requires knowing conduct or gross negligence.</li>
    </ol>

    <h2 id="households">What do three illustration households report?</h2>
    <p>Each household below is an illustration, not a client and not a filled-in form. The only official thresholds in the right-hand column are the $100,000 line and the $250,000 line from the overview page. Provincial tax is not in this table. Market values are deliberately absent, because the test does not use them.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> three illustration households on the CRA cost test. One stays under $100,000 because a Canadian mutual fund trust is left out. One lands in the Part A band after a personal-use property and a TFSA are left out. One is in Part B because the foreign rental's cost amount, not the down payment, is over $250,000.</p>
    <div class="example-calculation">
        <div class="table-wrapper">
            <table>
                <caption>Illustration households. Cost amounts are made up for the arithmetic. They are not quotes and not a real return.</caption>
                <thead><tr><th>Illustration</th><th>What is in the cost total</th><th>What the published rules do with it</th></tr></thead>
                <tbody>
                    <tr><td>Under the line</td><td>US-listed shares at a Canadian broker, illustration cost $64,000. A US bank deposit, illustration cost $28,000. Units of a Canadian mutual fund trust that holds foreign stocks, illustration cost $55,000.</td><td>The shares and the deposit are specified foreign property. The Canadian mutual fund trust is not. Specified cost is $92,000, which is not more than $100,000. No Form T1135. Income from the shares is still reported on the return.</td></tr>
                    <tr><td>Part A band</td><td>US-listed shares in a taxable account, illustration cost $180,000. The same family's foreign cottage, used only by them, illustration cost $400,000. US shares inside a TFSA, illustration cost $40,000. Nothing else foreign. The taxable shares stayed at that cost all year.</td><td>The cottage is personal-use property on the questions-and-answers test. The TFSA is excluded. Specified cost is $180,000. That is more than $100,000 and less than $250,000 throughout the year, so Part A is available. Part B is optional.</td></tr>
                    <tr><td>Part B</td><td>A foreign rental acquired for an illustration cost of $310,000. Cash paid at closing, illustration $40,000. The rest is a mortgage. No other specified foreign property.</td><td>The questions and answers use the full cost amount, not the down payment. $310,000 is $250,000 or more, so Part B is required. Part A is not available. The mortgage balance is not the figure on the form.</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <p>Read the third row against the CRA's own $500,000 purchase with a $50,000 down payment. The illustration uses different dollars so it is not a copy of that example, and it uses the same rule: financing does not reduce cost amount. The first row uses the same idea as the CRA's $75,000 plus $35,000 case, with different dollars and with a Canadian mutual fund trust added so the exclusion is visible. None of these rows is a recommendation to buy, sell, or move a holding. Account location for the shares that do count is the withholding guide linked above.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Do you file if you sold the property before the year ended?</h3>
    <p>Yes, if the total cost amount was more than $100,000 at any time in the year. The questions and answers say you report the specified foreign property you held during the year, including property you no longer hold at year-end.</p>
    <h3>Do US shares at a Canadian bank's brokerage count?</h3>
    <p>Yes, if they are shares of a non-resident corporation. The questions and answers say the broker does not take them off the form. You may be able to aggregate them in category 7 if the holder is a Canadian registered securities dealer or a Canadian trust company as the Act defines those terms.</p>
    <h3>Does a Canadian ETF that holds US stocks count?</h3>
    <p>Not if the ETF is a Canadian mutual fund trust or a Canadian mutual fund corporation as the Act defines those terms. The questions and answers say the investor does not report that investment. A US-listed fund is the opposite: you report the fund interest, not each underlying company.</p>
    <h3>Is a late form automatically $500 a month?</h3>
    <p>No. The table of penalties ties the $500-a-month figure to subsection 162(10)(a), which requires knowing conduct or gross negligence. The ordinary late-filing penalty it prints for subsection 162(7) is $25 a day, minimum $100, maximum $2,500.</p>
    <h3>Do you file in the year you move to Canada?</h3>
    <p>No. The questions and answers say you do not file for the tax year in which you first became resident. In later years, property you owned when you arrived takes its cost amount from fair market value at that arrival.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FIVS}">Canada Revenue Agency: Foreign Income Verification Statement</a>, reviewed December 4, 2026</li>
        <li><a href="${QA}">Canada Revenue Agency: Questions and answers about Form T1135</a>, reviewed December 4, 2026</li>
        <li><a href="${PEN}">Canada Revenue Agency: Table of penalties</a>, reviewed December 4, 2026</li>
        <li><a href="${FORM}">Canada Revenue Agency: Form T1135, Foreign Income Verification Statement</a>, reviewed December 4, 2026</li>
        <li><a href="${S233}">Justice Laws: Income Tax Act, section 233.3</a>, current to 2026-11-12, reviewed December 4, 2026</li>
        <li><a href="${S162}">Justice Laws: Income Tax Act, section 162</a>, current to 2026-11-12, reviewed December 4, 2026</li>
        <li><a href="${VDP}">Canada Revenue Agency: Voluntary Disclosures Program</a>, linked from the Form T1135 questions page, reviewed December 4, 2026</li>
        <li><a href="${RC4288}">Canada Revenue Agency: Form RC4288, Request for Taxpayer Relief</a>, linked from the Form T1135 questions page, reviewed December 4, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/buying-us-stocks-from-canada/">Buying US stocks from Canada</a></li>
        <li><a href="/blog/us-withholding-tax-by-account-canada/">US withholding tax by account</a></li>
        <li><a href="/blog/should-canadians-sell-us-stocks/">Should Canadians sell US stocks?</a></li>
        <li><a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada with a TFSA and an RRSP</a></li>
        <li><a href="/blog/tax-efficient-investing/">Tax-efficient investing</a></li>
        <li><a href="/blog/capital-gains-tax-canada/">Capital gains tax in Canada</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">Changing a return the CRA has assessed</a></li>
        <li><a href="/blog/voluntary-disclosures-program-canada/">The CRA Voluntary Disclosures Program</a></li>
        <li><a href="/blog/interest-income-tax-canada/">How interest income is taxed in Canada</a></li>
        <li><a href="/blog/foreign-currency-gains-losses-canada/">Foreign currency gains and losses: the CRA's $200 rule</a></li>
        <li><a href="/blog/exchange-rates-for-foreign-investments-tax-canada/">Exchange rates for foreign investments</a></li>
        <li><a href="/blog/usd-traded-securities-canadian-exchanges/">USD-traded securities on Canadian exchanges</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The form is a list. The return around it is the tax.</strong></p>
        <p>Cost base, foreign income, and the brackets beside a gain are the rest of the filing. The 2026 tax guide is that companion, $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/us-citizen-living-in-canada-taxes/">U.S. citizens living in Canada: what to file on both sides</a> &middot; <a href="/blog/departure-tax-canada/">Departure tax: the deemed sale when you leave Canada</a> &middot; <a href="/blog/investing-when-leaving-canada-tfsa-rrsp/">Leaving Canada with a TFSA and an RRSP</a> &middot; <a href="/blog/foreign-tax-credit-canada/">Foreign tax credit on Form T2209</a> &middot; <a href="/blog/espp-canada-tax/">Employee stock purchase plans: how the discount is taxed</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const foreignPropertyT1135CanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'investment-tax',
  slug: 'foreign-property-t1135-canada',
  title: 'Form T1135: Reporting Foreign Property Over $100,000',
  excerpt:
    'Who files Form T1135 when specified foreign property costs more than $100,000, what counts, Part A versus Part B at $250,000, the deadline, and the penalties the CRA prints.',
  content,
});
