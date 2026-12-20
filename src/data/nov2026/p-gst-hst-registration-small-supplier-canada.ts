import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/taxes/self-employed-business-tax/';
const REG = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html';
const RATES = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html';
const PLACE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-place-supply.html';
const VOL = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/account-register-voluntarily.html';
const ITC = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit.html';
const PERIOD = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-account/change-account.html';
const DUE = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/reporting-requirements-deadlines.html';
const QUICK = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4058/quick-method-accounting-gst-hst.html';
const ETA = 'https://laws-lois.justice.gc.ca/eng/acts/E-15/section-148.html';

const disclaimer = `General education, not tax advice. The $30,000 tests, effective dates, ride-sharing rule, and non-resident notes are from the Canada Revenue Agency's registration page, read on December 2, 2026, including the examples in its collapsed sections. Rates are from that agency's place-of-supply page and its rate history table, read the same day. Reporting periods and deadlines are from the CRA's account-changes page and its filing-deadlines page. The quick method ceiling and the service remittance rates quoted here are from Guide RC4058. Section 148 of the Excise Tax Act was read the same day and is current to November 12, 2026. Dollar amounts in the freelancer quarters are an illustration, not a client's books. Quebec's provincial sales tax is not restated. Confirm registration with the CRA or a tax professional before you charge tax.`;

const content = `<div class="container">

    <div class="hook">
        A freelance year can cross from optional GST to mandatory GST in the middle of a quarter, and the invoice that does it is the one people forget to redo. <span class="highlight">The $30,000 line is two different tests, with two different start dates.</span> This page, in our <a href="${HUB}">self-employed and small-business tax hub</a>, is when a small supplier has to register, charge, and file.
    </div>

    <p>Register for the GST/HST when worldwide taxable supplies, before expenses, go over $30,000 in one calendar quarter or across four consecutive calendar quarters. A one-quarter crossing means you charge tax on the supply that put you over. A four-quarter crossing means you stop being a small supplier at the end of the next month. Self-employed taxi and commercial ride-sharing drivers register from the first fare.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The $30,000 figure is revenue from taxable supplies, including zero-rated supplies, inside and outside Canada, for you and associates who were associated at the start of the quarter. It is before expenses. Goodwill, financial services, and sales of capital property stay out.</li>
            <li>Calendar quarters begin January 1, April 1, July 1, and October 1. Going over in one of them changes the status on that supply. Going over only by adding quarters changes the status at the end of the following month.</li>
            <li>Voluntary registration is allowed if you make taxable supplies in Canada. You then charge the tax, file returns, and stay registered at least one year, and you may claim input tax credits. Exempt-only activity cannot be registered.</li>
            <li>On or after April 1, 2025 the CRA's place-of-supply page uses 5% GST outside the participating provinces, 13% HST in Ontario, 14% HST in Nova Scotia, and 15% HST in the other participating provinces.</li>
            <li>A sole proprietor whose fiscal year ends December 31, who has business income, and who is an annual filer, pays by April 30 and files by June 15. The assignment of annual, quarterly, or monthly filing uses a different revenue test from the $30,000 line.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#threshold">What counts toward $30,000</a></li>
            <li><a href="#tests">The two tests</a></li>
            <li><a href="#example">Illustration quarters</a></li>
            <li><a href="#voluntary">Voluntary registration</a></li>
            <li><a href="#special">Ride-sharing and non-residents</a></li>
            <li><a href="#rates">Rates by province</a></li>
            <li><a href="#file">How often you file</a></li>
            <li><a href="#quick">Quick method</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="threshold">What revenue counts toward the small-supplier line?</h2>
    <p>Taxable supplies made inside or outside Canada, including supplies taxed at 0%, measured as revenue before expenses, plus the same revenue of associates who were associated with you at the beginning of the quarter. The CRA's <a href="${REG}">registration page</a> puts that instruction in the footnote under the $30,000 table. A sole proprietor adds every business. A partnership or a corporation does the same with its associates.</p>
    <p>Leave out supplies of financial services, sales of capital property, and goodwill on the sale of a business. Zero-rated supplies still count toward the threshold even though the tax on them is nothing. Basic groceries are the usual example of a zero-rated supply on the CRA's <a href="${RATES}">charge-and-collect page</a>. Exempt supplies are a different bucket. The registration page's opening says you generally cannot register if exempt supplies are all you make.</p>
    <p>You have to register when you are no longer a small supplier and you make taxable sales, leases, or other supplies in Canada, unless your only taxable supplies are of real property sold outside the course of a business. That is the registration page's two-part test. Income tax on a T2125 is a separate question, and it is still due on the 2026 return. The <a href="/blog/side-hustle-taxes-canada/">side-hustle tax guide</a> is where the income hits the return. This page is only the GST account.</p>
    <p>Charities and public institutions are not on the $30,000 table. The same registration page gives them a $250,000 gross-revenue test and a $50,000 taxable-supplies test. Other public service bodies use $50,000, not $30,000. Section 148 of the <a href="${ETA}">Excise Tax Act</a>, current to November 12, 2026, states the same split: $30,000, or $50,000 where the person is a public service body. A freelancer who is not one of those bodies stays on $30,000.</p>

    <h2 id="tests">How do the four-quarter test and the single-quarter test differ?</h2>
    <p>Stay at or under $30,000 across four consecutive calendar quarters and you are a small supplier, so registration is optional. Go over $30,000 inside one calendar quarter and you cease to be a small supplier on the supply that caused it, and you charge GST/HST on that supply. Go over $30,000 only by adding quarters together, without any one quarter over the line, and you cease to be a small supplier at the end of the month after the quarter in which the total went over.</p>
    <div class="table-wrapper">
        <table>
            <caption>Small-supplier outcomes for most businesses, from the CRA registration table</caption>
            <thead><tr><th>What the revenue does</th><th>Status</th><th>When you charge</th><th>Effective date of registration</th></tr></thead>
            <tbody>
                <tr><td>Does not exceed $30,000 over four consecutive calendar quarters</td><td>Small supplier</td><td>You do not have to charge. You may register voluntarily.</td><td>Usually the day you request the account, or up to 30 days before that day.</td></tr>
                <tr><td>Exceeds $30,000 in a single calendar quarter</td><td>No longer a small supplier</td><td>On the supply that made you exceed $30,000, and on later taxable supplies.</td><td>No later than the day of that supply. Example 2 on the registration page says you register within 29 days of that effective date.</td></tr>
                <tr><td>Exceeds $30,000 over the previous four, or fewer, consecutive calendar quarters, but not inside one quarter</td><td>No longer a small supplier at the end of the month following that quarter</td><td>On taxable supplies starting on the effective date of registration.</td><td>No later than the day of the first supply you make after you are no longer a small supplier. Examples 3 and 4 count the same 29-day registration sentence from that later effective date, not from the day the four-quarter total crossed.</td></tr>
            </tbody>
        </table>
    </div>
    <p>A calendar quarter, in the second footnote, is three months beginning on the first day of January, April, July, or October. The four-quarter row is not "any 12-month stretch you pick." It is those quarters, in a row.</p>
    <p>The Act's version explains why the following month exists. Subsection 148(1) says you are a small supplier throughout a particular calendar quarter and the first month after it if consideration for taxable supplies in the four calendar quarters before that particular quarter does not exceed $30,000. Subsection 148(2) overrides that if, at any moment inside a quarter, the quarter's own taxable supplies exceed $30,000. From immediately before that moment through the last day of the quarter, you are not a small supplier. A four-quarter crossing that never trips subsection 148(2) therefore leaves you a small supplier for the quarter you cross and for the first month after it. The next month is the first month the statute no longer calls you a small supplier. That is the CRA table's "end of the month following," stated from the section rather than from a slogan.</p>
    <p>Associates matter at the beginning of the quarter you are testing. Two businesses under common control do not receive two separate $30,000 lines. The footnote says to include associates who were associated at the start of that quarter. Splitting invoices across family members does not create a new threshold if the association test is met. The registration page points the association details to GST/HST Memorandum 2-2.</p>

    <h2 id="example">When does a growing freelancer actually cross, in an illustration?</h2>
    <p>When a stretch of four consecutive calendar quarters adds up to more than $30,000, the status change waits until the end of the next month, as long as no single quarter is over $30,000 on its own. The quarters below are an illustration. They are not the CRA's candle example and not a real practice.</p>
    <p class="did-you-know" data-info-gain><strong>What this page adds:</strong> an illustration of six uneven quarters for a freelancer with no associates, showing the four-quarter total still at $28,700 through the end of 2026 and at $31,000 once the first quarter of 2027 is included, so small-supplier status lasts through April 2027 and the first charged invoice is in May.</p>
    <div class="example-box">
        <strong>Illustration: taxable supplies before GST, one person, no associates, no capital-property sales.</strong>
        <div class="table-wrapper">
            <table>
                <caption>Illustration quarters. Each amount is revenue before expenses and before GST/HST.</caption>
                <thead><tr><th>Calendar quarter</th><th>This quarter</th><th>Four consecutive quarters ending here</th><th>Over $30,000 in this quarter alone?</th></tr></thead>
                <tbody>
                    <tr><td>October to December 2025</td><td>$4,200</td><td>$4,200</td><td>No</td></tr>
                    <tr><td>January to March 2026</td><td>$6,800</td><td>$11,000</td><td>No</td></tr>
                    <tr><td>April to June 2026</td><td>$7,400</td><td>$18,400</td><td>No</td></tr>
                    <tr><td>July to September 2026</td><td>$8,900</td><td>$27,300</td><td>No</td></tr>
                    <tr><td>October to December 2026</td><td>$5,600</td><td>$28,700</td><td>No</td></tr>
                    <tr><td>January to March 2027</td><td>$9,100</td><td>$31,000</td><td>No</td></tr>
                </tbody>
            </table>
        </div>
        <p>$4,200 plus $6,800 is $11,000. Add $7,400 and the total is $18,400. Add $8,900 and the total is $27,300. Those four quarters, October 2025 through September 2026, are still under $30,000. The four from January through December 2026 are $6,800 plus $7,400 plus $8,900 plus $5,600, which is $28,700, still not over. The four that end in March 2027 drop January to March 2026 and add January to March 2027: $7,400 plus $8,900 plus $5,600 plus $9,100 is $31,000. That is the first total over $30,000, and no single quarter in the table is over $30,000 by itself.</p>
        <p>The quarter that causes the excess is January to March 2027. The registration table says you are no longer a small supplier at the end of the following month, which is the end of April 2027. Subsection 148(1) agrees: the four quarters before January 2027 total $28,700, which does not exceed $30,000, so small-supplier status covers that quarter and the first month after it. May 2027 is the first month outside that protection. If the next taxable supply is issued on May 4, 2027, the effective date of registration is no later than May 4, 2027, and GST/HST starts on supplies from that effective date. Examples 3 and 4 then say you register within 29 days of the effective date. Twenty-nine days after May 4, 2027 is June 2, 2027. Charging starts on the effective date. June 2 is the registration deadline in the style of those examples, not a second start date.</p>
    </div>
    <div class="example-box">
        <strong>Illustration of the other test, still not a real file:</strong>
        <p>Suppose a later quarter already holds $18,000 of taxable supplies and a further invoice of $13,500 is issued on May 27. The quarter becomes $31,500 on that invoice. The single-quarter row applies. The effective date is no later than May 27, tax is charged on that supply, and Example 2 says you register within 29 days of the effective date. Twenty-nine days after May 27, 2027 is June 25, 2027. Examples 3 and 4 use that same 29-day sentence, counted from the four-quarter effective date rather than from the invoice that crossed the line.</p>
    </div>
    <p>Starting July 14, 2026, the registration page says Business Registration Online is available only through a CRA account. A temporary social insurance number that starts with 9 uses that same online registration. The <a href="/blog/cra-my-account-guide/">CRA account guide</a> is the sign-in. It is not a substitute for the GST application itself.</p>

    <h2 id="voluntary">Should you register before you have to?</h2>
    <p>You may, if you make taxable supplies in Canada. You generally may not, if you provide only exempt supplies. The CRA's <a href="${VOL}">voluntary registration page</a> says the effective date is usually the day you request the account, and it can be up to 30 days earlier. A corporation cannot choose a date before it existed.</p>
    <p>Once you register you have to charge, collect, and remit the GST/HST on taxable supplies, file returns on a regular basis, and stay registered for at least one year unless you stop the commercial activity. You may then claim input tax credits for GST/HST paid or payable on purchases and operating expenses used in commercial activities. The <a href="${ITC}">input tax credit page</a> says registrants recover that tax on line 106, only to the extent the cost is for commercial activity. If you do not register, you do not charge the tax, other than on certain taxable supplies of real property, and you cannot claim those credits.</p>
    <p>The trade is concrete. Customers who are themselves registrants can usually recover the tax you charge, so a voluntary registration does not raise their cost and it lets you recover tax on your own tools, software, and rent. Customers who are consumers pay the rate on top of your price, or you absorb it. Meals and entertainment are only partly eligible. A new registrant who was a small supplier the day before may claim a credit for the basic tax content of property on hand, such as inventory and capital property, and for tax that relates to a period after registration. Tax on services supplied before the registration date is not an input tax credit, even if you pay the invoice later. Most registrants have to claim a credit by the due date of the return for the last reporting period that ends within four years after the period in which the credit first became available. The page shortens that to two years when threshold amounts exceed $6 million in both the fiscal year that includes the reporting period and the year before, with listed exceptions.</p>
    <p>You hold tax you collect in trust until you remit it. The charge-and-collect page says that includes tax you have charged and not yet received. Records usually stay for six years from the end of the last year they relate to. Invoices to other registrants need the details that support their credit. If HST applies, show the total HST rate. Do not split it into a federal piece and a provincial piece on the invoice.</p>

    <h2 id="special">What does the CRA actually say about ride-sharing and non-residents?</h2>
    <p>A self-employed taxi driver or commercial ride-sharing driver registers even as a small supplier. The registration page deems a driver who supplies taxable commercial ride-sharing services to be a taxi business, and it sets the effective date as the day the person starts supplying taxable passenger transportation. The <a href="/blog/rideshare-delivery-driver-taxes-canada/">rideshare and delivery guide</a> is the income side of that work. This page does not add a delivery exception the registration page does not print. Delivery is not in the taxi paragraph.</p>
    <p>The page treats you as self-employed in the usual taxi cases: you own the vehicle, you lease it for a flat daily, weekly, or monthly fee, or you lease it for a percentage of fares. Employee versus self-employed can be settled with a CPP/EI ruling. Do not use the small-supplier table to delay a ride-sharing registration while that ruling is open if you are in fact self-employed.</p>
    <p>Non-residents are a separate block on the same page. You may be carrying on business in Canada without a permanent establishment. If you make taxable supplies in Canada, including zero-rated supplies, in the course of a business activity in Canada, you register when you are not a small supplier, using the same $30,000 table unless you are a charity or another public service body. The page also flags separate digital-economy rules for cross-border digital products and services, sales of goods located in Canada, and platform-based short-term accommodation. Those rules live on the CRA's digital-economy page. This article does not restate them.</p>
    <p>Section 148 does not apply to a non-resident whose only business in Canada is making supplies of admissions to a place of amusement, a seminar, an activity, or an event. That person does not get the small-supplier threshold for that activity. The voluntary registration page adds that a non-resident without a permanent establishment, or who makes supplies in Canada only through someone else's fixed place of business, generally has to post security. The registration page's security note sets an exception when estimated taxable supplies in Canada are $100,000 or less a year and annual net tax will sit between $3,000 remittable and $3,000 refundable. Otherwise the first-year deposit is 50% of estimated net tax, later years use 50% of actual net tax, the maximum is $1 million, and the minimum is $5,000. Cash, a certified cheque, a money order, or a qualifying bond are the forms it lists.</p>

    <h2 id="rates">Which rate do you charge once you are registered?</h2>
    <p>The rate follows the place of supply, not the province on your business card. The CRA's <a href="${PLACE}">place-of-supply page</a> says other taxable supplies, meaning supplies that are not zero-rated, are 5% GST if made in a non-participating province, 13% HST if made in Ontario, 14% HST if made in Nova Scotia on or after April 1, 2025, and 15% HST if made in any other participating province.</p>
    <p>Guide RC4058, read the same day, names the participating provinces as New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, and Prince Edward Island. The rate history tucked into the charge-and-collect page, for supplies on or after April 1, 2025, shows 5% in Alberta, British Columbia, Manitoba, the Northwest Territories, Nunavut, Quebec, Saskatchewan, and Yukon; 13% in Ontario; 14% in Nova Scotia; and 15% in New Brunswick, Newfoundland and Labrador, and Prince Edward Island. A note on that page says Nova Scotia cut the provincial portion of the HST to 9% on April 1, 2025, which is what produces the 14% total. Quebec's 5% on that table is the GST. Quebec's provincial tax is administered by Revenu Québec. This page does not restate the QST rate.</p>
    <div class="chart-container">
        <h3>GST/HST on taxable supplies on or after April 1, 2025</h3>
        <div class="bar-chart">
            <div class="bar-item">
                <div class="bar-label">5%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 33%;"><span>Non-participating provinces</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">13%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 87%;"><span>Ontario</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">14%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 93%;"><span>Nova Scotia</span></div></div>
            </div>
            <div class="bar-item">
                <div class="bar-label">15%</div>
                <div class="bar-wrapper"><div class="bar" style="width: 100%;"><span>NB, NL, PEI</span></div></div>
            </div>
        </div>
        <p>The widths are only a picture of the four rates on the CRA place-of-supply page. A zero-rated supply is 0% in every province. Provincial sales tax in a non-participating province is not this tax. One CRA example on the charge-and-collect page uses a 7% Manitoba provincial sales tax when goods are picked up in Winnipeg and only 5% GST applies. Do not copy that 7% into another province.</p>
    </div>
    <p>For services, the place-of-supply page says one of three general rules usually decides the place, and a more specific rule wins if it applies. The common first rule uses an address in Canada that you obtain. A freelancer who invoices a customer in Ontario and whose service is treated as supplied there charges 13%, even if the freelancer lives in Alberta. The page's own goods example is a British Columbia store delivering a mattress to Ontario and charging 13%. Confirm the rule that fits the supply before you pick a column. If you bring goods into a participating province and you are not using them at least 90% in commercial activities, you may have to self-assess the provincial part of the HST. The page says you skip that self-assessment when the tax from all amounts to be self-assessed in a calendar month is under $25, with stated exceptions for motor vehicles and simplified accounting.</p>

    <h2 id="file">How often do you file, and when is a sole proprietor's return due?</h2>
    <p>The CRA assigns the reporting period from taxable supplies made in Canada in the preceding fiscal year, and you can often elect a shorter period. That revenue test is not the worldwide $30,000 test. The account-changes page says the assigned periods are annual at $1,500,000 or less, quarterly above $1,500,000 up to $6,000,000, and monthly above $6,000,000. Charities are assigned annual. Listed financial institutions are assigned annual, aside from a corporation that is a listed financial institution only because of a specific election the page describes.</p>
    <p>When you add up that filing threshold, include zero-rated supplies and taxable supplies of associates. Do not include supplies made outside Canada, zero-rated exports, zero-rated financial services, exempt supplies, taxable sales of capital real property, or goodwill. A freelancer under $30,000 worldwide will almost always be under $1,500,000 in Canada as well, so the assigned period is annual until an election says otherwise. Form GST20 is the election for a more frequent period. If you were assigned monthly or quarterly, you can elect a longer period only after 12 months in which taxable supplies have fallen below the threshold. The period does not shorten itself when revenue drops. You keep the old assignment until you elect.</p>
    <p>The <a href="${DUE}">deadlines page</a> says a monthly or quarterly filer files and pays one month after the period ends. An annual filer, for most businesses, files and pays three months after the fiscal year-end. A sole proprietor whose fiscal year ends December 31 and who had business income for tax purposes pays by April 30 and files by June 15. A sole proprietor with that December 31 year-end and no business income files and pays by March 31, which is the ordinary three-month rule. A corporation with a December 31 year-end both pays and files by March 31, whether or not it had income. If the due date is a Saturday, Sunday, or a holiday the CRA recognizes, the next business day is on time.</p>
    <p>Every registrant files a return for every reporting period, including a nil return when nothing happened. For periods ending in 2024 and later, electronic filing is mandatory except for charities and selected listed financial institutions. A paper return from someone who had to file electronically draws a penalty. Instalments can be required during the year even when the return itself is annual. The <a href="/blog/quarterly-tax-instalments/">income-tax instalment guide</a> is a different statute. Do not treat a GST instalment reminder as the income-tax one, or the reverse.</p>

    <h2 id="quick">Can a small registrant use the quick method?</h2>
    <p>Often, if worldwide taxable supplies including the GST/HST, and those of associates, are not more than $400,000. Guide <a href="${QUICK}">RC4058</a> says you still charge 5% GST or the HST rate that applies. You remit a percentage of revenue that already includes the tax, instead of tax collected minus most input tax credits. The input tax credit page says operating-expense credits are off the table under this method. Credits can remain for purchases of land and for property on which you could claim capital cost allowance, such as computers and vehicles.</p>
    <p>The $400,000 test looks at either the first four or the last four of the last five fiscal quarters. You need at least one of those four-quarter stretches to be not more than $400,000. Exclude financial services and sales of real property, capital assets, and goodwill. You need a permanent establishment in Canada, 365 continuous days in business before the current reporting period unless you are a new registrant with a reasonable expectation of staying at or under $400,000 in the first full year, and you cannot have revoked a quick-method or simplified-ITC election in that 365-day stretch. Bookkeeping, financial consulting, tax consulting, and tax-return preparation cannot use it. Neither can legal, accounting, or actuarial services in a professional practice. Charities, municipalities, and the other bodies listed in the guide are out. Form GST74 is the election and the revocation.</p>
    <p>For a service business, RC4058's remittance table uses the column for the permanent establishment and the row for where the supply is made. When both are in a 5% GST place, the service rate is 3.6%. When both are in a 13% HST place, it is 8.8%. When both are in a 14% place, it is 9.4%. When both are in a 15% place, it is 10.0%. Other combinations are printed on that chart and are not repeated here. There is also a 1% credit on the first $30,000 of eligible revenue, including the tax, in each fiscal year, if the election was in effect at the start of the year or on the day a new registrant became a registrant. Goods businesses that meet a 40% cost-of-goods test use a different rate group. A freelancer who mostly sells time uses the service group, unless 90% or more of eligible supplies in the period were on one side of the participating-province line, which is a special rule in the same guide.</p>
    <div class="warning-box">
        <strong>Do not borrow the income-tax small-supplier myth:</strong>
        <ul>
            <li>Under $30,000 you still report the income. The threshold is not a T2125 exemption.</li>
            <li>The filing-period dollars, $1,500,000 and $6,000,000, count supplies in Canada. The registration dollars count supplies inside and outside Canada. A strong export year can trip one test and not the other.</li>
            <li>The quick-method $400,000 includes the GST/HST. The registration $30,000, in the CRA footnote, is revenue from supplies. Do not drop the tax into the wrong test.</li>
            <li>Ride-sharing fares are taxable passenger transportation from the first day, even when delivery work beside them is still under $30,000.</li>
        </ul>
    </div>
    <ul class="checklist">
        <li>Add taxable and zero-rated revenue, before expenses, for the current calendar quarter and the three before it, including associates at the start of the quarter.</li>
        <li>If one quarter is over $30,000, charge tax on the supply that crossed and register no later than that day.</li>
        <li>If only the four-quarter total is over $30,000, keep small-supplier treatment through the end of the next month, then charge from the first supply after that.</li>
        <li>Pick the place-of-supply rate. Show it on the invoice. Keep the records six years.</li>
        <li>Confirm the assigned reporting period in the GST account. A December 31 sole proprietor with business income pays April 30 and files June 15 when the period is annual.</li>
    </ul>
    <p>A group of corporations, a selected listed financial institution, or a charity using the net-tax calculation for charities needs the CRA's page for that body, not this freelancer table. So does a digital platform that is already inside the simplified non-resident regime. The <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a> is the income-tax companion once the account exists.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does someone under $30,000 have to register?</h3>
    <p>Not unless you want to, or unless you are a self-employed taxi or commercial ride-sharing driver. Under the line on both tests, the registration page calls you a small supplier. Voluntary registration is allowed when you make taxable supplies in Canada.</p>
    <h3>Does a single invoice over $30,000 change the date?</h3>
    <p>Yes. If that invoice is what pushes one calendar quarter over $30,000, you charge GST/HST on it, and the effective date is no later than that day. The four-quarter grace month does not apply to a single-quarter crossing.</p>
    <h3>Are sales to customers outside Canada in the $30,000?</h3>
    <p>Yes for the small-supplier test. The registration footnote counts worldwide taxable supplies, inside and outside Canada. The reporting-period assignment is different: supplies made outside Canada are left out of that total.</p>
    <h3>What rate is Nova Scotia?</h3>
    <p>14% HST on supplies made in Nova Scotia on or after April 1, 2025. The CRA's place-of-supply page states that rate. The provincial portion of the HST is 9% from that date. Earlier periods on the rate-history table were 15%.</p>
    <h3>Can a small registrant file once a year?</h3>
    <p>Yes if your assigned period is annual, which is the assignment at $1,500,000 or less of taxable supplies in Canada in the preceding fiscal year. You can elect a shorter period on Form GST20. You file even when the return is nil.</p>
    <h3>Does the quick method mean the registrant stops charging tax?</h3>
    <p>No. RC4058 says you still charge 5% or the HST rate that applies. You remit a smaller percentage of tax-included revenue and you generally skip input tax credits on operating costs. The service rates, when the establishment and the supply share a rate, are 3.6%, 8.8%, 9.4%, and 10.0%.</p>
    <h3>How long does a voluntary registration have to stay open?</h3>
    <p>At least one year, unless you stop the commercial activity. The voluntary registration page is the source of that minimum. After that, you can ask to cancel if you are still a small supplier.</p>
    <h3>Where do input tax credits go?</h3>
    <p>On line 106 of the GST/HST return, if you are on the regular method and the purchase is for commercial activity. The credit page says most registrants must claim within four years. The quick method blocks operating-expense credits.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${REG}">Canada Revenue Agency: When to register for and start charging the GST/HST</a>, reviewed December 2, 2026</li>
        <li><a href="${RATES}">Canada Revenue Agency: Charge and collect the GST/HST, including the rate history</a>, reviewed December 2, 2026</li>
        <li><a href="${PLACE}">Canada Revenue Agency: GST/HST rates and place-of-supply rules</a>, reviewed December 2, 2026</li>
        <li><a href="${VOL}">Canada Revenue Agency: Register voluntarily for a GST/HST account</a>, reviewed December 2, 2026</li>
        <li><a href="${ITC}">Canada Revenue Agency: Input tax credits</a>, reviewed December 2, 2026</li>
        <li><a href="${PERIOD}">Canada Revenue Agency: Make changes to your GST/HST account, reporting periods</a>, reviewed December 2, 2026</li>
        <li><a href="${DUE}">Canada Revenue Agency: Reporting requirements and deadlines</a>, reviewed December 2, 2026</li>
        <li><a href="${QUICK}">Canada Revenue Agency: Guide RC4058, Quick Method of Accounting for GST/HST</a>, reviewed December 2, 2026</li>
        <li><a href="${ETA}">Justice Laws: Excise Tax Act, section 148</a>, current to 2026-11-12, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/side-hustle-taxes-canada/">Side-hustle tax: reporting the income once the account exists</a></li>
        <li><a href="/blog/rideshare-delivery-driver-taxes-canada/">Rideshare and delivery taxes, including the registration exception</a></li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a></li>
        <li><a href="/blog/quarterly-tax-instalments/">Income-tax instalments, which are not GST instalments</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account, for the registration sign-in</a></li>
        <li><a href="/blog/should-you-incorporate/">When incorporating changes who files</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>The account is only useful if the return that follows it is right.</strong></p>
        <p>The 2026 tax guide is the filing companion for a sole proprietor's T1 and the GST decisions around it. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/influencer-gifts-free-products-tax-canada/">Are free products taxable for Canadian influencers?</a> &middot; <a href="/blog/w-8ben-form-canadians/">W-8BEN for Canadians on YouTube and Amazon</a> &middot; <a href="/blog/side-hustle-taxes-canada/">Side-hustle taxes</a> &middot; <a href="/blog/short-term-rental-income-tax-canada/">Airbnb income tax: rules, deductions and the denial</a> &middot; <a href="/blog/online-seller-taxes-canada/">Selling online in Canada: Etsy, eBay, Shopify and Amazon tax</a> &middot; <a href="/blog/t5018-contract-payments-slip-canada/">T5018 contract payments slip</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const gstHstRegistrationSmallSupplierCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'self-employed-business-tax',
  slug: 'gst-hst-registration-small-supplier-canada',
  title: 'Do You Need to Register for GST/HST? The $30,000 Rule',
  excerpt:
    'When a Canadian freelancer must register for GST/HST, how the $30,000 quarter tests set the start date, and which provincial rate applies once you charge it.',
  content,
});
