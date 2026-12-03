import { batchFooter, batchPost } from './types';

const D = '2026-12-02';
const HUB = '/category/taxes/filing-cra/';
const DATES = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html';
const LATE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html';
const Q4 = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html';
const Q1 = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2027-q1.html';
const RATEINDEX = 'https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html';
const ARRANGE = 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/payment-arrangements.html';
const CALL = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/contact-canada-revenue-agency-about-your-debt.html';
const WARN = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/personal-debt/legal-warning.html';
const OFFSET = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra/how-payments-applied-offset-debt.html';
const DEBT = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/when-you-money-collections-cra.html';
const INSTAL = 'https://www.canada.ca/en/revenue-agency/services/payments/payments-cra/individual-payments/income-tax-instalments/interest-penalty-charges.html';
const RELIEF = 'https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html';
const S161 = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html';

const disclaimer = `General education, not tax, legal, or financial advice. Due dates, the prescribed interest rate, payment arrangements, offsets, and collection steps are taken from the Canada Revenue Agency pages and the Income Tax Act section linked below, read on December 2, 2026. The balance discussed is for the 2025 tax year, the return filed in 2026, unless a sentence names another year. The fourth-calendar-quarter 2026 overdue rate is the rate in effect on December 2, 2026. The $4,800 balance, the payment dates, and the interest dollars are a labelled illustration using a 365-day year. They are not a notice of assessment and not the CRA's interest calculator. A payment arrangement does not freeze interest. Confirm the balance in your CRA account before you agree to an amount.`;

const content = `<div class="container">

    <div class="hook">
        The bill and the return are not the same deadline problem. <span class="highlight">For the 2025 tax year the balance is due <a href="${DATES}">April 30, 2026</a>, and interest starts the next day</span> even when a payment arrangement is in place. This page, in our <a href="${HUB}">filing and CRA hub</a>, is how to set the arrangement up, what the CRA can do if you do not, and what a quarter of interest actually costs on an example balance.
    </div>

    <p>A balance owing for the 2025 tax year is due on <a href="${DATES}">April 30, 2026</a>, even if you file later. The CRA then charges compound daily interest, starting the day after the due date, at the prescribed rate for the quarter. For <a href="${Q4}">October 1 to December 31, 2026</a> that overdue rate is <a href="${Q4}">7%</a>. You can schedule payments in your CRA account or by phone. Interest keeps running.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>File on time even when you cannot pay. The late-filing penalty is a separate charge from the interest.</li>
            <li>From October 1, 2026 to December 31, 2026, the rate on overdue taxes is 7%. The first quarter of 2027 keeps that overdue rate at 7%.</li>
            <li>A series of pre-authorized debits can be set in My Account for personal income tax. Other debts may need a phone call.</li>
            <li>An arrangement does not stop the CRA from applying some refunds and credits to the debt.</li>
            <li>Taxpayer relief is a request to cancel penalties and interest. It is not a payment plan, and it does not pause collection by itself.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#owing">When the balance is due</a></li>
            <li><a href="#interest">How the interest works</a></li>
            <li><a href="#example">A quarter of interest, paid at once or over time</a></li>
            <li><a href="#arrange">How to set up the arrangement</a></li>
            <li><a href="#unpaid">What the CRA can do if you do not pay</a></li>
            <li><a href="#relief">Relief versus a payment plan</a></li>
            <li><a href="#instalments">Instalments</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="owing">When is the balance owing actually due?</h2>
    <p>On <a href="${DATES}">April 30, 2026</a>, for a balance from the 2025 tax year. The filing-dates page says that for most people the 2025 return has to be filed on or before April 30, 2026, and payment is due the same day. Under the heading "Exception to the due date," the page says a return is on time if the due date falls on a Saturday, Sunday, or public holiday recognized by the CRA and the CRA receives it, or it is postmarked, on or before the next business day. The next sentence says your payment is considered on time if it is received on the first business day after the due date. It does not, on that page, say that April 30, 2026 itself was moved.</p>
    <p>Self-employed filers get a later filing date, not a later payment date. If you or your spouse or common-law partner carried on a business in 2025, and the expenditures were not mostly a tax-shelter investment, the filing-dates page says the 2025 return must be filed by <a href="${DATES}">June 15, 2026</a>. The same paragraph says a balance owing for 2025 still has to be paid on or before April 30, 2026. Filing in June with the balance unpaid since the end of April is an interest problem, not a filing-penalty problem, as long as the return itself meets the June date. The penalty arithmetic is in <a href="/blog/late-filing-penalty-canada/">how the late-filing penalty is calculated</a>. The calendar around both dates is <a href="/blog/cra-deadlines/">the CRA deadlines page</a>.</p>
    <p>The <a href="${LATE}">late-tax page</a> says to file on time even if you cannot pay the balance by the return due date, so you are not charged a late-filing penalty. It sets that penalty, when you file after the due date and owe tax, at 5% of the 2025 balance owing plus 1% of that balance for each full month the return is late, up to 12 months. A repeat penalty, if the CRA charged one for 2022, 2023, or 2024 and issued a demand to file, is 10% plus 2% a month, up to 20 months. Filing removes the late-filing penalty. It does not remove the interest on the unpaid tax.</p>

    <h2 id="interest">How does interest run on an unpaid balance?</h2>
    <p>Compounded daily, from the day after the due date, at the prescribed rate for each quarter the balance stays unpaid. The <a href="${LATE}">late-tax page</a> says that if you owe taxes for 2025, the CRA charges compound daily interest starting the day after the due date, on any unpaid amount, including amounts from reassessments. The same page says the rates can change every three months based on the prescribed interest rates. Interest on a 2025 balance therefore starts the day after the April 30, 2026 payment due date.</p>
    <p><a href="${S161}">Subsection 161(1)</a> of the Income Tax Act is the rule behind that sentence. After the balance-due day, if tax payable exceeds the amounts already paid and applied against that tax, the taxpayer pays interest at the prescribed rate on the excess, computed for the period the excess is outstanding. The subsection states the prescribed rate and the period. It does not, in the text of subsection 161(1), print the words "compounded daily" or a day-count divisor. The compounding sentence is the late-tax page.</p>
    <p>The quarter that includes the rest of 2026 is the fourth calendar quarter. The <a href="${Q4}">quarter page</a>, page date August 28, 2026, says the prescribed annual interest rates apply from October 1, 2026 to December 31, 2026, and that the interest rate charged on overdue taxes, Canada Pension Plan contributions, and employment insurance premiums will be 7%. The same page sets 5% on non-corporate overpayments and 3% on corporate overpayments. Those are not the rate you are charged for being late. The <a href="${RATEINDEX}">prescribed-interest-rate index</a> links each quarter. The <a href="${Q1}">first-quarter 2027 page</a> keeps the overdue rate at 7% from January 1, 2027 to March 31, 2027, with the same 5% on non-corporate overpayments and 3% on corporate overpayments. A balance that crosses January 1, 2027 does not, on these two pages, meet a new overdue rate. It can meet one in a later quarter. The index is where that later page will be.</p>

    <h2 id="example">What does a quarter of that interest cost if you pay over time?</h2>
    <p class="did-you-know" data-info-gain>Illustration: an example balance of $4,800, already unpaid on October 1, 2026, costs $84.50 of fourth-quarter interest if it is paid on December 31, and $55.19 if it is paid in three pieces across the quarter, using the CRA's 7% overdue rate compounded daily and a 365-day year. Paying it on October 1 draws no further interest in this model.</p>
    <div class="example-box">
        <p>Illustration: the dollars below are this page's arithmetic, not a figure printed on a CRA notice. The quarter page prints 7% as an annual rate. The late-tax page says the interest is compounded daily. Neither page prints a daily dollar amount or says to divide by 365. This illustration does four things, and only these:</p>
        <ul>
            <li>It starts from an example unpaid balance of $4,800 at the opening of October 1, 2026. Nothing before that date is calculated, because May through September use earlier quarters' rates.</li>
            <li>It compounds the 7% annual rate each day the example balance is still unpaid, using the divisor in the next bullet, and it stops the day before the payment is treated as received. A payment on October 1 therefore has zero days in the quarter.</li>
            <li>The divisor is 365. Interest inside a stretch is the starting balance times (1 + 0.07 / 365) raised to the number of days, minus the starting balance. Cents are rounded half up at the end of the whole path, not each day.</li>
            <li>Prior interest stays in the balance, so the next stretch compounds on principal plus interest already accrued.</li>
        </ul>
        <table>
            <caption>Illustration only: example $4,800 during the fourth calendar quarter of 2026</caption>
            <thead>
                <tr><th>How the example balance is paid</th><th>Days charged in this model</th><th>Interest</th></tr>
            </thead>
            <tbody>
                <tr class="example-calculation">
                    <td>All $4,800 received October 1, 2026</td>
                    <td>None in the quarter</td>
                    <td>$0.00</td>
                </tr>
                <tr class="example-calculation">
                    <td>$1,600 received October 31, $1,600 received November 30, and $1,655.19 received December 31, which clears the balance</td>
                    <td>30 days on $4,800, then 29 days on what remains, then 30 days on what remains</td>
                    <td>$55.19</td>
                </tr>
                <tr class="example-calculation">
                    <td>All of it received December 31, 2026</td>
                    <td>91 days, October 1 through December 30</td>
                    <td>$84.50</td>
                </tr>
            </tbody>
        </table>
        <p>In this illustration, the gap between paying on October 1 and paying on December 31 is $84.50 of interest on the example balance. The gap between the three payments and waiting until December 31 is $29.31. Stretching the same example balance across the quarter does not stop the rate. It only shortens the number of days the full amount is outstanding. A real balance that has been unpaid since the day after the April 30 payment date has already accrued interest under earlier quarters' rates before this illustration begins. Those earlier rates are on the quarter pages linked from the <a href="${RATEINDEX}">rate index</a>. This table does not add them.</p>
    </div>

    <h2 id="arrange">How do you set up a CRA payment arrangement?</h2>
    <p>In your CRA account, as a series of pre-authorized debits, or by phone. The <a href="${ARRANGE}">payment-arrangement page</a>, page date October 27, 2026, says that if you cannot pay right away you can schedule a series of payments with a pre-authorized debit agreement, or call. If a collections officer has written to you, call the number on that letter as soon as possible. The <a href="${DEBT}">collections hub</a> points to the same page under "Pay your debt over time" and to a monthly net income and expense worksheet for seeing what you can pay.</p>
    <p>The arrangement page says to use the personal income and expense worksheet before you pick an amount. Online, the debts you can schedule in My Account include personal income tax (T1) and a stated list of benefit and credit repayments, including the GST/HST credit, the Canada Carbon Rebate, the Canada Dental Benefit, COVID-19 benefits, the Universal Child Care Benefit, and the Underused Housing Tax, among others printed on that page. The steps it gives are: sign in, select Proceed to pay, choose Schedule a series of payments, and fill in the pre-authorized debit fields. The agreement begins when the first scheduled payment is withdrawn. Only a legal representative for an individual can schedule this in Represent a Client. The page says business representatives cannot schedule pre-authorized debits for a business they represent. A debt that is not on the online list has to be arranged by phone.</p>
    <p>By phone, the page says you may need your social insurance number or business number, full name and date of birth or the business name, the full address, and an assessed return, notice of assessment, or reassessment, or to be signed in already. For personal income tax debt only, the automated TeleArrangement line on the <a href="${ARRANGE}">arrangement page</a> is 1-866-256-1147, Monday to Friday, 7 am to 10 pm Eastern time. To start the arrangement you still make a first payment. How to sign in, if the account is the obstacle, is <a href="/blog/cra-my-account-guide/">the CRA account guide</a>.</p>
    <p>The <a href="${CALL}">call-us page</a> is the one for a balance you cannot pay in full or on time. It says to call to set up an arrangement, to change one, or to get help if you cannot pay right away. For a personal income tax or COVID-19 benefit debt of $1,000 or more, it says the Manage balance service in the CRA account may show the collections officer's number, or the collections number for the account: sign in, open Manage balance if it is there, and select the option for discussing the amount owing. The personal income tax debt number it prints is 1-888-863-8657 within Canada or the United States, Monday to Friday, 8 am to 8 pm Eastern time. If an officer is already assigned, use the number in the letter or the one in the account, not a number you found elsewhere.</p>
    <p>Once the dates are agreed, the arrangement page says you have to pay on those dates, file all future returns on time, and stay up to date. The CRA may review the arrangement. If you need to change it, or you cannot make a payment, call before you pay less than you agreed. The page says that if you do not modify the arrangement first, the CRA may proceed with legal action. It also says that even while you are paying under an arrangement, the CRA may use some benefits and other credit payments to pay the debt.</p>

    <h2 id="unpaid">What can the CRA do with tax debt you do not pay?</h2>
    <p>Charge interest, apply certain refunds and credits to the debt, and, after a warning, take legal action. The <a href="${WARN}">if-you-don't-pay page</a>, page date September 18, 2026, says there are consequences if you do not pay taxes or other debts when they are due, and it points back to a payment arrangement if you need smaller payments over time. It says the CRA charges interest on most unpaid balances, and that a late return or a missed payment deadline can also bring a penalty.</p>
    <p>Offsets happen without a new agreement. The <a href="${OFFSET}">offset page</a> says that if you have a balance owing, the CRA may automatically apply tax refunds and government credit or benefit payments you are entitled to, such as the GST/HST credit, to your tax and other government debts. It calls this an offset or a set-off. For individual tax debt, the table on that page lists, as payments that may be applied automatically, a refund from an individual tax return and CRA benefits and credits other than child benefits, with the GST/HST credit as the example. It lists, as payments not applied automatically to individual tax debt, COVID-19 benefits from the CRA and child benefits, federal, provincial, and territorial. The if-you-don't-pay page uses the Canada Groceries and Essentials Benefit as its example of a credit that can be applied to a balance owing. Read the row for your debt type before assuming a particular benefit will or will not be taken. The arrangement page's warning still stands: an arrangement does not, by itself, turn the offset off.</p>
    <p>Legal action is not the first letter. The <a href="${WARN}">if-you-don't-pay page</a> says that if you have not confirmed arrangements to pay, or you miss scheduled payments, the CRA may begin legal action. Before that, it will generally make a minimum of one attempt to give a verbal legal warning by phone and send one written legal warning letter. A legal warning is valid for <a href="${WARN}">180 days</a>. The CRA can start legal action at any time in that period even if the balance changes. To renew a warning after 180 days with no legal action taken, the page says the CRA has to give only one warning, verbal or written. The warning period does not expire while legal action is ongoing. The legal actions the page names are garnishing income and accounts, making another person or entity also responsible for the debt, and putting a lien on or seizing assets. Payroll and GST/HST remittance debts, and corporate debts, have different warning rules on the same page. This article is about a personal income tax balance, not those accounts.</p>
    <p>The page also says to confirm the caller. If a call is about a balance you never saw on a notice of assessment, reassessment, determination, or debt notice, check the balance in your CRA account or by calling the CRA, and use the CRA's own pages on recognizing a scam. A payment arrangement made with someone who is not the CRA does not pay the CRA.</p>

    <h2 id="relief">Is taxpayer relief the same thing as a payment arrangement?</h2>
    <p>No. Relief is a request to cancel penalties and interest. A payment arrangement is a schedule for paying an amount that is still owing. The <a href="${RELIEF}">cancel-or-waive page</a> says the CRA may grant relief of penalties and interest when events beyond your control prevent you from meeting your tax obligations. The <a href="${LATE}">late-tax page</a> says the request has to be submitted within a 10-year period ending in the calendar year the request is made. The <a href="${RELIEF}">cancel-or-waive page</a> also says the CRA is receiving more relief requests than usual and that the current average processing time is approximately 16 months, with some files taking less and some more. Nothing on that page says a relief request stops interest from being charged while you wait, or that it replaces the payments on an arrangement. How to prepare the request is <a href="/blog/cra-taxpayer-relief-penalties-interest/">the taxpayer-relief guide</a>. If the amount itself is wrong, the path is an objection or a change to the return, not a payment plan. Those are <a href="/blog/cra-notice-of-objection/">the notice of objection</a> and <a href="/blog/change-tax-return-refile-t1-adj/">changing a return</a>.</p>

    <h2 id="instalments">What if the debt is missed instalments rather than a balance due in April?</h2>
    <p>Instalment interest is also compounded daily at the prescribed rate, and a penalty can sit on top if that interest is large. The <a href="${INSTAL}">instalment interest page</a> says instalment interest and a possible penalty apply if you do not pay required instalments or you pay too little. For 2026, interest is charged if you are required to pay by instalments in 2026, you receive a reminder that shows an amount, and you paid nothing, paid late, or paid less than required. It says instalment interest is compounded daily at the prescribed interest rate, which can change every three months. The interest you owe is the interest on what you should have paid, minus the interest on what you did pay, and the page says the charge applies if that difference is more than $25.</p>
    <p>The penalty is separate, and narrower. The <a href="${INSTAL}">same instalment page</a> says the CRA applies an instalment penalty only if your instalment interest charges for 2026 are more than $1,000. It then compares a flat $1,000 with 25% of the interest you would have paid if you had made no instalment payments, subtracts the higher of those two from your actual instalment interest, and divides the difference by 2. That result is the penalty. The page's own example uses a taxpayer whose actual instalment interest is $2,500. This article does not redo that example. Who has to pay instalments, and the three ways to set the amounts, is <a href="/blog/quarterly-tax-instalments/">the quarterly instalments guide</a>. Missing an instalment does not become a payment arrangement by itself. The arrangement pages above are how a balance, once it exists, gets scheduled.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Does a payment arrangement freeze the interest?</h3>
    <p>No. The late-tax page charges compound daily interest on the unpaid amount from the day after the due date. The arrangement page tells you to keep paying the agreed amounts and warns that paying less, without changing the arrangement first, can lead to legal action. The interest rate is the prescribed rate for each quarter the balance is still there.</p>
    <h3>Can a self-employed person ignore the balance until the June filing date?</h3>
    <p>You can file as late as <a href="${DATES}">June 15, 2026</a>, if the business rule on the filing-dates page applies to you. The balance for 2025 is still due <a href="${DATES}">April 30, 2026</a>. Interest starts the day after that payment date. The later filing date does not move the payment date.</p>
    <h3>Will the CRA take my Canada child benefit to pay the tax bill?</h3>
    <p>Not automatically, on the offset page's row for individual tax debt. That row says child benefits are not applied automatically, and that a refund and CRA benefits other than child benefits, such as the GST/HST credit, may be. Other debt types on the same table are different. An arrangement does not, on the arrangement page, promise that every credit will be left alone.</p>
    <h3>Should taxpayer relief replace a call to collections?</h3>
    <p>Only if you are asking the CRA to cancel penalties or interest because of circumstances beyond your control. Relief does not set a payment schedule, and the <a href="${RELIEF}">cancel-or-waive page's</a> processing note, about 16 months on average, is not a pause button. If the balance is correctly assessed and you cannot pay it at once, the arrangement is the tool the collections pages describe.</p>
    <h3>Is the fourth-quarter overdue rate the rate for all of 2026?</h3>
    <p>No. It is the overdue rate the <a href="${Q4}">fourth-quarter page</a> publishes for October 1, 2026 to December 31, 2026, and the <a href="${Q1}">first-quarter 2027 page</a> publishes again for January 1, 2027 to March 31, 2027. Earlier quarters in 2026 have their own pages on the rate index. Interest on a balance that has been outstanding since May uses each quarter's rate for that quarter's days.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${DATES}">Canada Revenue Agency: Filing due dates for the 2025 tax return</a>, reviewed December 2, 2026</li>
        <li><a href="${LATE}">Canada Revenue Agency: Interest and penalties on late taxes</a>, reviewed December 2, 2026</li>
        <li><a href="${Q4}">Canada Revenue Agency: Interest rates for the fourth calendar quarter of 2026</a>, reviewed December 2, 2026</li>
        <li><a href="${Q1}">Canada Revenue Agency: Interest rates for the first calendar quarter of 2027</a>, reviewed December 2, 2026</li>
        <li><a href="${RATEINDEX}">Canada Revenue Agency: Prescribed interest rates</a>, reviewed December 2, 2026</li>
        <li><a href="${ARRANGE}">Canada Revenue Agency: Arrange to pay your debt over time</a>, reviewed December 2, 2026</li>
        <li><a href="${CALL}">Canada Revenue Agency: Call us if you can't pay in full or on time</a>, reviewed December 2, 2026</li>
        <li><a href="${WARN}">Canada Revenue Agency: If you don't pay your debt</a>, reviewed December 2, 2026</li>
        <li><a href="${OFFSET}">Canada Revenue Agency: How payments are applied to offset debt</a>, reviewed December 2, 2026</li>
        <li><a href="${DEBT}">Canada Revenue Agency: Debt collection at the CRA</a>, reviewed December 2, 2026</li>
        <li><a href="${INSTAL}">Canada Revenue Agency: Instalment interest and penalty charges</a>, reviewed December 2, 2026</li>
        <li><a href="${RELIEF}">Canada Revenue Agency: Cancel or waive penalties and interest</a>, reviewed December 2, 2026</li>
        <li><a href="${S161}">Justice Laws: Income Tax Act, section 161</a>, reviewed December 2, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/late-filing-penalty-canada/">How the late-filing penalty is calculated</a></li>
        <li><a href="/blog/cra-taxpayer-relief-penalties-interest/">Asking the CRA to cancel penalties and interest</a></li>
        <li><a href="/blog/quarterly-tax-instalments/">Quarterly tax instalments</a></li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a></li>
        <li><a href="/blog/cra-deadlines/">CRA deadlines</a></li>
        <li><a href="/blog/cra-notice-of-objection/">Filing a notice of objection</a></li>
        <li><a href="/blog/change-tax-return-refile-t1-adj/">Changing a return</a></li>
    </ul>

    <div class="cta-section">
        <p><strong>Interest is what an unpaid balance costs. The return is what set the balance.</strong></p>
        <p>The 2026 tax guide walks through the credits and deductions that change the amount due before a payment arrangement ever starts.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/late-filing-penalty-canada/">Late-filing penalty</a> &middot; <a href="/blog/cra-taxpayer-relief-penalties-interest/">Taxpayer relief</a> &middot; <a href="/blog/quarterly-tax-instalments/">Quarterly instalments</a> &middot; <a href="/blog/cra-my-account-guide/">CRA My Account</a> &middot; <a href="/blog/cra-deadlines/">CRA deadlines</a> &middot; <a href="/blog/ei-overpayment-benefit-repayment-canada/">EI overpayments and the benefit repayment: what you may owe</a></p>

    ${batchFooter(D, 'Taxes', disclaimer)}

</div>`;

export const craPaymentArrangementTaxDebtCanadaPost = batchPost({
  date: D,
  category: 'Taxes',
  categorySlug: 'taxes',
  subcategory: 'filing-cra',
  slug: 'cra-payment-arrangement-tax-debt-canada',
  title: "Can't Pay Your Tax Bill? CRA Payment Arrangements Explained",
  excerpt:
    'When a 2025 balance is due, how the CRA compounds daily interest at the fourth-quarter 2026 rate of 7%, how to set up a payment arrangement, and what collection can include.',
  content,
});
