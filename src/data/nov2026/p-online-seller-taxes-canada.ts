import { batchFooter, batchPost } from './types';

const D = '2026-12-14';
const HUB = '/category/taxes/self-employed-business-tax/';
const T4002C1 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-3.html';
const T4002C2 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-4.html';
const T4002C3 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-5.html';
const T2125 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2125.html';
const T4037 = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html';
const REG = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html';
const EXP = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html';
const WHO = 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms/who-is-affected.html';
const INST = 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/income-tax-instalments.html';
const REC = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html';
const BREC = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-records.html';

const disclaimer = `General education, not tax, legal, or business advice. The definition of a business, inventory lines, cost of goods sold inputs, delivery expenses, and business-use-of-home conditions are from Guide T4002 chapters read December 14, 2026. Personal-use property rules, including the $1,000 floor, are from Guide T4037, Capital Gains – 2025, read the same day. The $30,000 small-supplier tests are from the CRA registration page. Export zero-rating is from the CRA imports and exports page. The goods-seller exclusion, fewer than 30 relevant activities and consideration not over $2,800, is from the CRA digital-platform page. Instalment amounts and dates are from the CRA instalment page. Record periods are from the CRA records pages. Dollar amounts in the seller-year illustration are examples, not a shop's books and not the CRA's own examples. Confirm the 2025 or 2026 return and any GST/HST account with the Canada Revenue Agency or a tax professional.`;

const content = `<div class="container">

    <div class="hook">
        A payout from Etsy, eBay, Shopify, or Amazon is not its own kind of income. <span class="highlight">The tax follows whether you are carrying on a business for profit, or selling something you owned for personal use.</span> The return lives in the <a href="${HUB}">self-employed and small business tax</a> hub. A closet clean-out is the <a href="/blog/facebook-marketplace-tax-canada/">Marketplace page</a>. Buying to resell, before the form, is <a href="/blog/reselling-flipping-canada/">reselling</a>.
    </div>

    <p>Selling on Etsy, eBay, Shopify, or Amazon is business income when you intend to carry on the activity for profit and <a href="${T4002C1}">Guide T4002</a> finds evidence of that intention. Report that profit on <a href="${T2125}">Form T2125</a>. Selling your own personal-use goods is a capital transaction under <a href="${T4037}">Guide T4037</a>, not a business, and a capital loss on those goods is usually denied. GST/HST registration is a separate account from the income tax return.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Guide T4002 says a business is an activity you intend to carry on for profit, with evidence of that intention. It includes an adventure or concern in the nature of trade. Business income is income from any activity you do for profit.</li>
            <li>Goods you buy to resell go through Part 3D of the T2125: opening inventory, purchases, and closing inventory. Gross profit is gross business income minus the cost of goods sold. You claim the cost in the fiscal period you sell the goods.</li>
            <li>Most businesses register for GST/HST when taxable supplies, including zero-rated supplies, go over $30,000 in one calendar quarter or across four consecutive calendar quarters. The <a href="${REG}">registration page</a> sets the start date. A platform report does not register you.</li>
            <li>A goods seller is an excluded seller for platform reporting, on the <a href="${WHO}">who-is-affected page</a>, only with fewer than 30 relevant activities and consideration that did not exceed $2,800. That exclusion is not a tax-free amount.</li>
            <li>Goods sent by mail or courier to an address outside Canada can be zero-rated on the <a href="${EXP}">exports page</a>. Zero-rated supplies still count toward the $30,000 line on the <a href="${REG}">registration page</a>. You may have to pay instalments if net tax owing is more than $3,000 ($1,800 in Quebec) on the test the <a href="${INST}">instalment page</a> states.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#which">Business or personal-use</a></li>
            <li><a href="#t2125">Form T2125 and inventory</a></li>
            <li><a href="#gst">GST/HST registration</a></li>
            <li><a href="#platform">What a platform report is</a></li>
            <li><a href="#export">Buyers outside Canada</a></li>
            <li><a href="#costs">Fees, shipping, and a home workspace</a></li>
            <li><a href="#pay">Instalments and records</a></li>
            <li><a href="#example">One labelled year</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="which">Is an online sale business income or a personal-use sale?</h2>
    <p>It is business income when the activity is one you intend to carry on for profit and there is evidence of that intention. <a href="${T4002C1}">Guide T4002</a> says a business includes a profession, a calling, a trade, a manufacture, an undertaking of any kind, and an adventure or concern in the nature of trade. Business income includes income from any activity you do for profit. The guide points to Interpretation Bulletin IT-459 for the adventure-or-concern test and does not use the word hobby as a third category. The name of the app does not choose the category. Listing on Etsy, eBay, Shopify, or Amazon can be a business, a one-off adventure in the nature of trade, or a sale of something you already owned to use yourself.</p>
    <p>Personal-use property is the capital-gains path, and it has a floor. <a href="${T4037}">Guide T4037</a> says that if the adjusted cost base is less than $1,000, it is considered to be $1,000, and if the proceeds are less than $1,000, the proceeds are considered to be $1,000. If both are $1,000 or less, you do not have a capital gain or a capital loss, and you do not report the sale on Schedule 3. You must report a capital gain when the adjusted cost base or the proceeds are more than $1,000. A capital loss on personal-use property is usually one you cannot deduct, and you usually cannot use it to reduce capital gains on other personal-use property, because a loss from personal use is a personal expense. Listed personal property is the exception the guide names, and it is a different list. A couch you wore out and sold for less than you paid is not a business loss. A pattern of buying goods in order to sell them is the business the T4002 definition describes. The <a href="/blog/facebook-marketplace-tax-canada/">Marketplace page</a> is that personal-versus-shop line for local sales. This page is the year of a shop that buys or makes goods and sells them online.</p>

    <h2 id="t2125">Where do you report the profit, and how does inventory work?</h2>
    <p>On Form T2125, in the fiscal period the business uses, which for a self-employed individual is generally a December 31 year-end. <a href="${T2125}">Form T2125</a> is the statement of business or professional activities. <a href="${T4002C1}">Guide T4002</a> says you report income based on a fiscal period, that a fiscal period cannot be longer than 12 months, and that self-employed individuals generally have to use a December 31 year-end unless an eligible individual uses another method and Form T1139. Under the accrual method you report income in the fiscal period you earn it, whether or not you have been paid, and you deduct expenses in the fiscal period you incur them. A platform payout in January for a December sale is a timing question under that method, not a reason to omit the sale.</p>
    <p>Goods for resale use the cost-of-goods section. <a href="${T4002C2}">Guide T4002</a> says to fill in Part 3D if the business buys goods for resale or makes goods for sale. Claim the cost of the goods you buy or make in the fiscal period in which you sell them, and enter only the business part. To calculate the cost of goods sold you need the value of inventory at the start of the fiscal period, the value at the end, and the cost of purchases, net of discounts. Opening inventory goes on line 8300 and closing inventory on line 8500. Those amounts must include raw materials, goods in process, and finished goods. For income tax purposes you choose one of two methods: value the entire inventory at fair market value, using the price you would pay to replace the item or the amount you would get if you sold it, or value individual items at fair market value or cost, whichever is less. Cost includes expenses to bring the item to the business location and put it in a condition of use. Once you choose a method, you use it consistently. In the first year there is no opening inventory. After that, the opening value has to equal the previous closing value. Do an actual stock count at the end of each fiscal period unless you use a perpetual inventory system. Businesses that are adventures or concerns in the nature of trade must value their inventory at cost.</p>
    <p>Purchases go on line 8320, net of returns, allowances, and discounts. The guide says the cost of goods you buy to resell includes costs such as delivery, freight, and express charges. If you take goods for personal use, subtract that cost from purchases. Direct wages of people who manufacture the goods go on line 8340, not a salary you pay yourself. Subcontracts go on line 8360. Gross profit, line 8519, is gross business income minus the cost of goods sold. The chapter names those inputs and that subtraction for gross profit. It does not print a single equation that adds opening inventory to purchases and subtracts closing inventory. A shop still has to turn those lines into one cost figure on the form. An original work of art, as the guide defines an artistic endeavour, can elect to value closing inventory at zero by entering zero on line 8500. Reproducing works of art cannot use that election. The <a href="/blog/self-employed-tax-guide/">self-employed tax guide</a> is the longer return around the form. The <a href="/blog/side-hustle-taxes-canada/">side-hustle page</a> is the general T2125 for work that is not a goods shop.</p>

    <h2 id="gst">When do online sales force a GST/HST registration?</h2>
    <p>When you are no longer a small supplier and you make taxable supplies in Canada, unless your only taxable supplies are real property sold other than in a business. The <a href="${REG}">CRA registration page</a> says you are a small supplier, and you do not have to register, if you do not exceed the $30,000 threshold over four consecutive calendar quarters. You may register voluntarily. If you exceed $30,000 in a single calendar quarter, you stop being a small supplier and you charge GST/HST on the supply that put you over, with an effective date no later than that day. If you exceed $30,000 over the previous four, or fewer, consecutive calendar quarters, but not inside one quarter, you stop being a small supplier at the end of the month following that quarter, and you charge the tax on taxable supplies from the effective date, which is no later than the first supply after you stopped being a small supplier. A calendar quarter is three months beginning on the first day of January, April, July, or October.</p>
    <p>The threshold is revenue before expenses, and it is wider than one shop. The <a href="${REG}">registration page</a> footnote says a sole proprietor includes worldwide taxable supplies from all of their businesses and from associates who were associated at the beginning of the quarter. Taxable supplies include zero-rated supplies. Do not include financial services, sales of capital property, or goodwill from the sale of a business. A zero-rated export still counts. Being under $30,000 does not make the profit tax-free on the T1. It means registration is not required. The full tests, including the day you must charge the tax, are the <a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration guide</a>. Charities use different thresholds. This page is the goods seller who is not a charity.</p>

    <h2 id="platform">Does a report from Etsy, eBay, Shopify, or Amazon decide the tax?</h2>
    <p>No. It is an information return by the operator, and only if you are a reportable seller. The <a href="${WHO}">CRA page on who is affected</a> says the rules affect you if you provide relevant activities and you are a reportable seller: registered on the platform, an active seller, not an excluded seller, and tied to a reportable jurisdiction as that page defines it. An active seller provided relevant activities during the calendar year or was paid or credited consideration for them. Customers who only buy are not affected. An excluded seller of goods is a seller with less than 30 relevant activities for the sale of goods and for which the total consideration paid or credited did not exceed $2,800 during the reportable period. Both parts of that sentence are the exclusion. Thirty sales, or consideration above $2,800, means you are not excluded by the goods rule. The exclusion does not say the sales are free of income tax. Other excluded sellers on that page, such as a governmental entity, are a different list.</p>
    <p>What the operator files, and what an excluded seller of services is not, is the <a href="/blog/platform-reporting-rules-canada/">platform reporting guide</a>. Keep your own count. A slip that arrives is matched to your records. A year with no slip is still reported by you if the activity is a business. Splitting listings across apps to stay under 30 sales on each one does not change whether the combined activity is a business under <a href="${T4002C1}">Guide T4002</a>. The count of 30 is the <a href="${WHO}">who-is-affected page</a>'s goods exclusion, not a tax threshold.</p>

    <h2 id="export">When is a sale to a buyer outside Canada zero-rated?</h2>
    <p>When the goods meet one of the export tests on the CRA's <a href="${EXP}">imports and exports page</a>. That page says goods and services that are normally subject to GST/HST may not be subject to the tax when they are exported, depending on the situation, and in that case they are zero-rated, taxed at 0%. If the goods are not a continuous transmission commodity moved by a wire, pipeline, or other conduit, the supplier paths are these: the supplier sends the goods by mail or courier to an address outside Canada; the supplier ships them to a destination outside Canada specified in the contract for carriage; or the supplier transfers possession to a common carrier or consignee that will ship the goods outside Canada, where that carrier or consignee is retained by the supplier on the recipient's behalf or by the recipient's employer. If instead the purchaser takes delivery in Canada, zero-rating needs the conditions on that page: the goods are not excisable goods such as beer and tobacco, the purchaser is not a consumer, the purchaser exports them as soon as is reasonable after delivery, the purchaser does not buy them to consume, use, or supply in Canada before export, the goods are not further processed, transformed, or altered except as necessary for transport, and you keep evidence of the export. If the goods are electricity, crude oil, natural gas, or another good moved by a wire, pipeline, or other conduit, that list also requires that the purchaser is not registered. A separate path is an export certificate that a registered purchaser is authorized to issue. If the goods do not meet the conditions for zero-rating, the supplier has to charge GST/HST on the taxable supplies.</p>
    <p>Zero-rated is not outside the $30,000 test. The <a href="${REG}">registration footnote</a> includes zero-rated supplies in the revenues you count. A shop that ships every order out of Canada can still have to register, and a registrant can claim input tax credits for tax paid on purchases related to those zero-rated supplies, which the <a href="${EXP}">exports page</a> states. That page also says a non-resident purchaser, other than a consumer, can apply for a rebate of tax paid on qualifying goods, other than excisable goods, wine, and gasoline, when those goods are exported within 60 days of delivery and the other conditions on the page are met, using Form GST189. That rebate is the purchaser's claim. It is not a reason for a Canadian seller to skip the zero-rating conditions. US state sales tax and a US information form are not on these CRA pages. This page does not state them.</p>

    <h2 id="costs">Which costs reduce the business profit?</h2>
    <p>The cost of the goods, the freight to get them to you, the freight to send them to the buyer, and other expenses you incur to earn income and that the guide allows you to list. <a href="${T4002C2}">Guide T4002</a> puts inbound delivery, freight, and express charges into the cost of goods you buy to resell, on the purchases line. <a href="${T4002C3}">Chapter 3</a> says you can deduct the cost incurred in the year of delivery, freight, and express that relates to the business, on line 9275. The chapter's other-expenses line is for expenses you incur to earn income that are not already on another line, and you have to list them. The chapters read today do not name a "platform fee" or a named app. A fee that is part of the cost of the goods is a purchase cost if it fits the purchases sentence. A fee to sell, that is not freight and not already on another line, is an amount you list as another expense if it was incurred to earn income. Do not deduct the same fee twice, once in purchases and again as an other expense. Personal use of the goods comes out of purchases, as the income chapter says.</p>
    <p>A workspace at home is allowed only on the guide's conditions, and it cannot create a loss. <a href="${T4002C3}">Guide T4002</a> says you can deduct business-use-of-home expenses if the workspace is your principal place of business, or you use the space only to earn business income and you use it on a regular and ongoing basis to meet clients, customers, or patients. You can deduct part of maintenance such as heating, home insurance, electricity, and cleaning materials, and part of property taxes, mortgage interest, and capital cost allowance. The part is a reasonable basis, such as the area of the workspace divided by the total area of the home. If you use the rooms for both business and personal living, calculate the hours you use them for business, divide by 24 hours, and multiply by the business part of the home expenses. If you run the business for only part of the week or year, reduce the claim. The amount cannot be more than the net income from the business before these expenses. You cannot use them to create or increase a business loss. Unused amounts can carry forward, and the guide tells you to deduct the lesser of the carryforward plus the current expenses and the net income figure on the form. Capital cost allowance on the home can affect a later sale. An employee who is required to work from home uses a different claim, Form T777, which is the <a href="/blog/home-office-expenses-employees-canada/">employee home-office page</a>. A seller on T2125 does not use that employee form for the shop.</p>

    <h2 id="pay">Do you pay instalments, and what do you keep?</h2>
    <p>You may have to pay instalments if net tax owing is more than $3,000, or $1,800 in Quebec, for 2026 and in either 2025 or 2024. The <a href="${INST}">CRA instalment page</a> says instalments cover the tax you would otherwise pay in one amount on April 30 of the following year. For someone who is not a farmer or a fisher, the dates are March 15, June 15, September 15, and December 15. Farmers and fishers have one date, December 31. The same page includes a section on how instalment interest and a penalty are charged. A goods shop with tax owing above that line is the same test as any other individual. It is not a GST instalment. The income-tax instalment rules in more detail are <a href="/blog/quarterly-tax-instalments/">quarterly tax instalments</a>.</p>
    <p>Keep the records that show the income and the expenses, generally for six years from the end of the last tax year they relate to. The <a href="${REC}">CRA records page</a> says you must keep records at your place of business or residence in Canada, unless you have written permission to keep them elsewhere. Records kept outside Canada and accessed electronically from Canada are not records kept in Canada. For an individual, the tax year is the calendar year. Records of long-term acquisitions and disposals of property, and other historical information that would affect a later sale, have to be kept indefinitely, not only for six years. If you file a return late, the six years run from the filing date. The <a href="${BREC}">business records page</a> says income records must include the date, the amount, and the source, whether you were paid in cash, property, or services. Expense receipts have to show the date, the seller's name and address, the buyer's name and address, and a full description. If the seller is a GST/HST registrant and the price is $100 or more before tax, the receipt has to show the seller's business number. Property records should show who sold you the property, the cost, and the date you bought it. A platform dashboard is not a substitute for those documents. You do not send the records with the return. You keep them in case the CRA asks.</p>

    <h2 id="example">What does one seller's year look like from sales to net income?</h2>
    <p>In this illustration, example sales of $18,400, example returns of $400, example inventory and purchases, and example expenses produce a gross profit of $12,500 and a net business income of $8,540. The sales are under $30,000, so the illustration does not charge GST/HST. None of these dollars is a CRA example or a platform's fee schedule.</p>
    <p class="did-you-know example-calculation" data-info-gain>Illustration only, not a filing position. Example gross sales $18,400 minus example returns $400 leaves $18,000. Example opening inventory $1,200 plus example purchases $6,400 minus example closing inventory $2,100 is an illustration cost of goods sold of $5,500. Gross profit is $12,500, which is gross business income minus that cost, the subtraction Guide T4002 names. Example selling fees $2,160, outbound freight $900, supplies $180, and a home-workspace portion $720 leave net business income of $8,540.</p>
    <div class="table-wrapper">
        <table>
            <caption>Illustration of one online seller's year. Every dollar is an example. The cost-of-goods subtraction is the illustration's arithmetic from the three amounts Guide T4002 says you need.</caption>
            <thead>
                <tr><th>Line the illustration is walking</th><th>Example amount</th></tr>
            </thead>
            <tbody>
                <tr class="example-calculation"><td>Gross sales recorded as business income. Example total of orders, before expenses.</td><td>$18,400</td></tr>
                <tr class="example-calculation"><td>Returns. Example amount subtracted to reach the sales figure used below.</td><td>$400</td></tr>
                <tr class="example-calculation"><td>Sales after returns. $18,400 minus $400.</td><td>$18,000</td></tr>
                <tr class="example-calculation"><td>Opening inventory, line 8300. Example. First-year businesses have none.</td><td>$1,200</td></tr>
                <tr class="example-calculation"><td>Purchases, including inbound freight, line 8320. Example.</td><td>$6,400</td></tr>
                <tr class="example-calculation"><td>Closing inventory, line 8500. Example. Illustration cost of goods sold is $1,200 plus $6,400 minus $2,100.</td><td>$2,100 closing; $5,500 cost</td></tr>
                <tr class="example-calculation"><td>Gross profit. Guide T4002 says this is gross business income minus the cost of goods sold. $18,000 minus $5,500.</td><td>$12,500</td></tr>
                <tr class="example-calculation"><td>Example selling fees listed as other expenses, outbound freight on the delivery line, supplies, and a home-workspace portion that the guide's loss limit would still have to allow. $2,160 plus $900 plus $180 plus $720.</td><td>$3,960</td></tr>
                <tr class="example-calculation"><td>Illustration net business income. $12,500 minus $3,960. No GST/HST is collected in this example, because the sales are under the $30,000 threshold. Tax on $8,540 is not calculated here.</td><td>$8,540</td></tr>
            </tbody>
        </table>
    </div>
    <p class="example-calculation">Illustration limits. The $5,500 cost figure is this page's subtraction of the three amounts the guide says you need. It is not a formula printed as an equation in the chapter. Direct wages and subcontracts are zero in the illustration, so they do not change it. The $720 workspace amount is an example portion, not the guide's daycare arithmetic. The guide measures the limit against net income before these expenses. In the illustration the $8,540 is the net after the $720, so the income before the workspace claim is higher than $8,540, and the $720 does not exceed that earlier figure. A workspace claim larger than the income before that claim would be cut by the guide's rule. The $18,400 is worldwide taxable supplies for this one shop in the illustration. A second business, or an associate, would be added before you compare the total with $30,000. Platform reporting is ignored in the table on purpose. A report does not change these lines.</p>

    <h2 id="faq">Questions that come up at filing time</h2>

    <h3>What if the only sales were used personal goods?</h3>
    <p>Not on its own. <a href="${T4002C1}">Guide T4002</a> requires an intention to carry on an activity for profit, with evidence. A personal-use sale uses the $1,000 rules in <a href="${T4037}">Guide T4037</a>. Buying stock to resell is the business.</p>

    <h3>The platform did not send a slip. Is the income still reported?</h3>
    <p>Yes, if the activity is a business. The <a href="${WHO}">platform page</a> exclusion, fewer than 30 relevant activities for goods and consideration that did not exceed $2,800, limits what the operator reports. It does not remove income.</p>

    <h3>Are sales under the small-supplier line tax-free?</h3>
    <p>No. Under $30,000 over four consecutive calendar quarters, the <a href="${REG}">registration page</a> says you are generally a small supplier and registration is not required. The profit is still business income on Form T2125.</p>

    <h3>Every order ships to the United States. Is GST/HST charged?</h3>
    <p>Only if the supply is not zero-rated. Sending goods by mail or courier to an address outside Canada is one path the <a href="${EXP}">exports page</a> describes, if the goods are not a continuous transmission commodity. If you are registered, zero-rated sales can still support input tax credits. They still count toward $30,000 on the <a href="${REG}">registration page</a>.</p>

    <h3>Can the room where orders are packed be deducted?</h3>
    <p>Only if it is your principal place of business, or you use it only for the business and you meet clients there on a regular and ongoing basis. The claim cannot create a business loss. An employee's Form T777 is a different claim.</p>

    <h3>Is the tax paid in April or in instalments?</h3>
    <p>You may have to pay instalments if net tax owing is more than $3,000, or $1,800 in Quebec, for 2026 and in either 2025 or 2024, which is the test on the <a href="${INST}">instalment page</a>. The dates for most people are March 15, June 15, September 15, and December 15. The balance that page describes is otherwise due on April 30 of the following year.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${T4002C1}">Canada Revenue Agency: Guide T4002, Chapter 1, what a business is, fiscal periods, and the accrual method</a>, reviewed December 14, 2026</li>
        <li><a href="${T4002C2}">Canada Revenue Agency: Guide T4002, Chapter 2, cost of goods sold, inventory, and purchases</a>, reviewed December 14, 2026</li>
        <li><a href="${T4002C3}">Canada Revenue Agency: Guide T4002, Chapter 3, delivery expenses and business-use-of-home expenses</a>, reviewed December 14, 2026</li>
        <li><a href="${T2125}">Canada Revenue Agency: Form T2125, Statement of Business or Professional Activities</a>, reviewed December 14, 2026</li>
        <li><a href="${T4037}">Canada Revenue Agency: Guide T4037, Capital Gains – 2025, personal-use property</a>, reviewed December 14, 2026</li>
        <li><a href="${REG}">Canada Revenue Agency: When to register for and start charging the GST/HST</a>, reviewed December 14, 2026</li>
        <li><a href="${EXP}">Canada Revenue Agency: GST/HST on imports and exports</a>, reviewed December 14, 2026</li>
        <li><a href="${WHO}">Canada Revenue Agency: Who is affected by the reporting rules for digital platforms</a>, reviewed December 14, 2026</li>
        <li><a href="${INST}">Canada Revenue Agency: Required tax instalments for individuals</a>, reviewed December 14, 2026</li>
        <li><a href="${REC}">Canada Revenue Agency: Where to keep records, for how long, and destroying them early</a>, reviewed December 14, 2026</li>
        <li><a href="${BREC}">Canada Revenue Agency: Business records</a>, reviewed December 14, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/facebook-marketplace-tax-canada/">Facebook Marketplace tax</a> — personal-use sales versus a shop.</li>
        <li><a href="/blog/reselling-flipping-canada/">Reselling and flipping</a> — pricing a flip before the tax form.</li>
        <li><a href="/blog/gst-hst-registration-small-supplier-canada/">GST/HST registration</a> — the $30,000 tests in full.</li>
        <li><a href="/blog/platform-reporting-rules-canada/">Platform reporting</a> — what an operator sends the CRA.</li>
        <li><a href="/blog/side-hustle-taxes-canada/">Side-hustle taxes</a> — T2125 when the income is not a goods inventory.</li>
        <li><a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a> — the longer return.</li>
        <li><a href="/blog/quarterly-tax-instalments/">Quarterly instalments</a> — how the payments are calculated.</li>
        <li><a href="/blog/home-office-expenses-employees-canada/">Employee home-office expenses</a> — Form T777, which is not the T2125 workspace claim.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The payout is not the profit. The T2125 is.</strong></p>
        <p>Inventory, the GST account, and instalments are the self-employed year. The 2026 self-employed guide is that companion. $29 CAD.</p>
        <a href="/ebooks/self-employed-guide/" class="cta-button">Get the 2026 Self-Employed Guide — $29 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/side-hustle-taxes-canada/">Side hustle taxes: T2125, GST/HST, and platform reporting</a> &middot; <a href="/blog/gst-hst-registration-small-supplier-canada/">Do you need to register for GST/HST? The $30,000 rule</a> &middot; <a href="/blog/platform-reporting-rules-canada/">Platform reporting rules: will Etsy or eBay report you?</a> &middot; <a href="/blog/facebook-marketplace-tax-canada/">Is selling on Facebook Marketplace taxable?</a> &middot; <a href="/blog/reselling-flipping-canada/">Reselling and flipping in Canada</a> &middot; <a href="/blog/self-employed-tax-guide/">Self-employed tax guide</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const onlineSellerTaxesCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'self-employed-business-tax',
  slug: 'online-seller-taxes-canada',
  title: 'Selling Online in Canada: Etsy, eBay, Shopify and Amazon Tax',
  excerpt:
    'How Etsy, eBay, Shopify, and Amazon sales are taxed in Canada: business income on Form T2125, the GST/HST $30,000 tests, exports, and a labelled year.',
  content,
});
