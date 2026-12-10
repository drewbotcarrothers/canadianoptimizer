import { batchFooter, batchPost } from './types';

const D = '2026-12-05';
const HUB = '/category/budgeting-saving/debt-payoff/';
const ACT7 = 'https://laws-lois.justice.gc.ca/eng/acts/S-22.7/section-7.html';
const ACT92 = 'https://laws-lois.justice.gc.ca/eng/acts/S-22.7/section-9.2.html';
const REG19 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-19.html';
const REG20 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-20.html';
const REG2011 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-20.11.html';
const REG28 = 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-28.html';
const SCHED = 'https://laws-lois.justice.gc.ca/eng/XML/SOR-95-329.xml';
const RAP = 'https://www.canada.ca/en/services/benefits/education/student-aid/grants-loans/repay/assistance/rap.html';
const ON = 'https://www.ontario.ca/page/pay-back-osap';
const LINE = 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31900-interest-paid-on-your-student-loans.html';
const ITA = 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.62.html';
const NSLSC = 'https://www.csnpe-nslsc.canada.ca/en/repaying-your-loan/loan-repayment-options';
const CRA = 'https://www.canada.ca/en/services/taxes/income-tax.html';

const disclaimer = `General education, not tax, legal, or financial advice. Federal interest, the non-repayment window, Repayment Assistance Plan rules, and rural loan-forgiveness ceilings were read on December 5, 2026 from the Canada Student Financial Assistance Act, the Canada Student Financial Assistance Regulations (including the consolidated XML for Schedule 1), and the Canada.ca Repayment Assistance Plan page. Ontario figures were read the same day from Ontario's pay-back-OSAP page. The interest credit was read from the Canada Revenue Agency line 31900 page for the 2025 tax year and from Income Tax Act section 118.62. The National Student Loans Service Centre page was read for integrated-loan wording. The $12,000 balance, the $200 payment, the 60-month span, the 4% example return, and the resulting balance are a labelled example, not a forecast and not a quote of anyone's loan. Prime was not printed as a dollar rate on the Ontario page, so no current Ontario interest cost is calculated. Confirm the statement, the province that holds the other portion, and the current pages before you pay extra or apply.`;

const content = `<div class="container">

    <div class="hook">
        The federal student loan and the provincial student loan on the same statement are not the same price. <span class="highlight">One of them may be charging interest while the other has been set to zero.</span> This page, in our <a href="${HUB}">debt payoff hub</a>, separates the two, then works a labelled example of paying a zero-interest balance early versus investing the same dollars.
    </div>

    <p>A Canada Student Loan charges no interest from April 1, 2023. Full-time payments wait until the last day of the sixth month after the month studies end. An Ontario OSAP portion still charges prime plus 1%, including during those six months. The federal Repayment Assistance Plan can set the payment at $0 under a monthly income threshold, and the regulations cap what you pay above it.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Section 7 of the Canada Student Financial Assistance Act stops interest on a student loan from April 1, 2023. Interest that accrued before that date is still owed.</li>
            <li>Ontario's page prices the Ontario portion at prime plus 1% and the Canada portion at 0%. The page does not print today's prime.</li>
            <li>The Canada.ca Repayment Assistance Plan page prints monthly gross family income thresholds and does not print a year on that table. Schedule 1 of the regulations prints a lower table. This article does not blend them.</li>
            <li>The federal affordable-payment formula cannot exceed 0.1A times monthly family income. Ontario's own plan says the payment will never be more than 20% of family income. Those are different caps.</li>
            <li>Line 31900 is a credit for interest actually paid on a qualifying government student loan, for the 2025 tax year or any of the five preceding years. A private line of credit does not qualify. Unused amounts can be carried into any of the next five years if you have no tax payable.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#interest">Does the federal loan still charge interest?</a></li>
            <li><a href="#when">When do payments start?</a></li>
            <li><a href="#which">Which portion still charges interest?</a></li>
            <li><a href="#rap">What does the federal Repayment Assistance Plan cap?</a></li>
            <li><a href="#ontario">How is Ontario's plan different?</a></li>
            <li><a href="#credit">Who can claim the interest credit?</a></li>
            <li><a href="#forgive">Who can have principal forgiven?</a></li>
            <li><a href="#payoff">Pay the zero-interest balance, or invest?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="interest">Does a Canada Student Loan still charge interest?</h2>
    <p>No, not from April 1, 2023. <a href="${ACT7}">Section 7 of the Canada Student Financial Assistance Act</a>, current to November 12, 2026, says that beginning on April 1, 2023, no interest is payable by a borrower on a student loan. The next subsection says nothing in that section relieves a borrower from interest that accrued before April 1, 2023. Old interest, if it was charged and is still on the balance, did not vanish. New interest on the federal loan does not accrue.</p>
    <p>The same section bars fees during studies and through the non-repayment window described below. A zero interest rate is not the same thing as a zero balance. The principal is still due, and missing payments can still be reported. The comparison with other debts, where the rate itself is the hurdle, is the <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a> guide. A federal student loan is the case that guide cannot price from a typical consumer rate, because the statute sets the federal rate at zero.</p>
    <p>The Act's "student loan" is the loan under that Act. It is not automatically the provincial loan that sits on the same National Student Loans Service Centre statement. Ontario prints the split in plain language. Other provinces are not given a rate on this page, because their repayment pages were not the ones read for a rate.</p>

    <h2 id="when">When do you have to start repaying?</h2>
    <p>For a full-time Canada Student Loan, the statute's fee-free period runs to the last day of the sixth month after the month in which the borrower ceases to be a full-time student. <a href="${ACT7}">Section 7(2)</a> says no fee may be charged during studies or during that later period. A part-time loan uses the last day of the sixth month after the month the borrower ceases to be a student, whether part-time or full-time. <a href="${ON}">Ontario's pay-back-OSAP page</a> describes the same length as a six-month grace period after you graduate or leave full-time studies, and it says payments go to the National Student Loans Service Centre, not to OSAP.</p>
    <p>Interest during that window depends on which government holds the dollar. Ontario says you will be charged interest on the Ontario portion during the six-month grace period, and that this interest is added to the principal. The same page says that, effective April 1, 2023, Canada will not charge interest on the federal portion of an OSAP loan. Leaving school does not start a federal interest clock. It can start an Ontario interest clock before the first payment is due.</p>
    <p>Ontario says the interest rates on the first payment date are used to figure the monthly payment. If interest rates change, the monthly payment stays the same, and the amount applied to the principal changes. The Canada rate on that page is 0%. The Ontario rate is prime plus 1%. The page does not print the prime rate, so this article does not convert "prime plus 1%" into a percent you can budget. Your statement is the rate. Ontario also says a standard schedule is a nine-and-a-half-year payback, which it calls the average time to repay an OSAP loan, and that you can extend the term to fourteen and a half years. A longer term lowers the payment and, on a portion that charges interest, raises the interest you pay. The page says you may make interest-only payments for a maximum of 12 months over the life of the loans.</p>
    <p>The <a href="${NSLSC}">National Student Loans Service Centre repayment-options page</a> says you can raise or lower a full-time payment in the online account, that a lower payment lengthens repayment, and that it increases the interest you pay. It then names a Canada-Ontario integrated loan and a Canada-Saskatchewan integrated loan as loans on which that interest increase applies. This article states no Saskatchewan interest rate. A Saskatchewan rate page was not read.</p>

    <h2 id="which">Which portion of the loan actually charges interest?</h2>
    <p>Only the portions whose own government page still prices interest. The federal loan under the Act is at zero from April 1, 2023. The Ontario portion of OSAP is prime plus 1%. Everything else is left unstated on purpose.</p>
    <div class="table-wrapper">
        <table>
            <caption>Which student-loan portion charges interest, from the pages linked in this table</caption>
            <thead>
                <tr><th>Portion</th><th>Interest, as the page prints it</th><th>Where it was read</th></tr>
            </thead>
            <tbody>
                <tr><td>Canada Student Loan under the Canada Student Financial Assistance Act</td><td>No interest payable beginning April 1, 2023. Interest that accrued before that date is still a liability.</td><td><a href="${ACT7}">Act, section 7</a></td></tr>
                <tr><td>Federal portion of an OSAP loan</td><td>0% from April 1, 2023. Canada does not charge interest on that portion.</td><td><a href="${ON}">Ontario, pay back OSAP</a></td></tr>
                <tr><td>Ontario portion of an OSAP loan</td><td>Prime plus 1%. Interest is charged during the six-month grace period and added to principal. Today's prime is not printed on the page.</td><td><a href="${ON}">Ontario, pay back OSAP</a></td></tr>
                <tr><td>Canada-Saskatchewan integrated student loan</td><td>The service centre says a lower payment increases interest on this integrated loan. No Saskatchewan rate is stated here.</td><td><a href="${NSLSC}">NSLSC repayment options</a></td></tr>
                <tr><td>Any other province or territory</td><td>Not stated. Those repayment pages were not read for this article.</td><td>Not published here</td></tr>
            </tbody>
        </table>
    </div>
    <p>A bank line of credit used for tuition is a third product. It is not a student loan under the Act, and the interest credit below does not apply to it. If a lender folded a government loan into a new private loan, the Canada Revenue Agency page says interest on a loan that was combined, renegotiated, or reconsolidated with another loan cannot be claimed. The consolidation can cost the credit even when the old rate looked similar.</p>

    <h2 id="rap">What does the federal Repayment Assistance Plan cap the payment at?</h2>
    <p>At or under the income threshold, the affordable payment is $0. Above it, <a href="${REG19}">section 19(2) of the Canada Student Financial Assistance Regulations</a> sets the monthly affordable payment at monthly family income multiplied by the lesser of two formulas. The first formula is written 0.1A. A is the borrower's share of the outstanding principal that is in repayment, measured against the same type of loan owed by a spouse or common-law partner. When only you owe the loans, that first result is one tenth of monthly family income. The payment cannot exceed that result, and the second formula can make it smaller. The regulations were current to November 12, 2026 and last amended on August 1, 2026.</p>
    <p>You apply for six months at a time. <a href="${RAP}">The Canada.ca Repayment Assistance Plan page</a> says you must re-apply every 6 months, that you can apply once the loan is in repayment (at least 6 months after you left school), and that you need to be up to date on payments. It also says that if you are approved, the Government of Canada pays any interest owing on the federal part that your reduced payment does not cover, and that it starts to pay down principal and remaining interest after 60 months on the plan or 10 years after you finish school. For borrowers with a disability on the disability version of the plan, the government pays down principal and interest that the reduced payment does not cover, without that wait. The same page says that, if you stay eligible, the balance keeps being paid down until it is gone, and that the maximum time in repayment after leaving school is 15 years in most cases and 10 years for a person with a disability.</p>
    <p><a href="${REG20}">Section 20</a> is the second stage. It is available once you have had 60 months of first-stage assistance, or once 120 months have passed since you left school, or immediately if you have a permanent disability or a persistent or prolonged disability. The affordable payment uses the same cap, with disability-related expenses that insurance did not cover subtracted from income before the test. <a href="${REG19}">Section 19(4)</a> caps first-stage assistance at 60 months in total. Going back to school: the Canada.ca page says that once the federal government has paid toward principal while you were on the plan, you cannot get more student grants or loans until the unpaid loans are repaid. That restriction does not apply on the disability plan. You do not have to make payments on existing loans if you return to school. A provincial loan can still have its own restriction.</p>
    <p>The dollar thresholds are where two official texts disagree, and this article will not paper over it. The Canada.ca page prints this table of monthly gross family income and does not print a year beside it. <a href="${REG2011}">Section 20.11</a> says that beginning in 2023 the monthly income thresholds in column 2 of Schedule 1 are adjusted on August 1 of each year by the previous calendar year's Consumer Price Index increase, rounded to the nearest dollar, and that a negative result does not lower the threshold. The <a href="${SCHED}">consolidated regulation XML</a>, read the same day, still prints Schedule 1 at the amounts below, which are lower than the Canada.ca table. This article does not index Schedule 1 itself. Use the Canada.ca table as the public page's current test, and treat Schedule 1 as the base the regulation still prints.</p>
    <div class="table-wrapper">
        <table>
            <caption>Monthly income thresholds: the Canada.ca Repayment Assistance Plan page versus Schedule 1 of the regulations (Canada.ca prints no year on its table)</caption>
            <thead>
                <tr><th>Family size</th><th>Canada.ca monthly gross family income threshold</th><th>Schedule 1 monthly income threshold</th><th>Schedule 1 monthly increment</th></tr>
            </thead>
            <tbody>
                <tr><td>1</td><td>$3,866</td><td>$3,334</td><td>$250</td></tr>
                <tr><td>2</td><td>$4,535</td><td>$3,911</td><td>$350</td></tr>
                <tr><td>3</td><td>$5,556</td><td>$4,790</td><td>$425</td></tr>
                <tr><td>4</td><td>$6,412</td><td>$5,530</td><td>$500</td></tr>
                <tr><td>5</td><td>$7,170</td><td>$6,183</td><td>$575</td></tr>
                <tr><td>6</td><td>$7,854</td><td>$6,773</td><td>$650</td></tr>
                <tr><td>7 or more</td><td>$8,483</td><td>$7,316</td><td>$725</td></tr>
            </tbody>
        </table>
    </div>
    <p>The Canada.ca page says you may still qualify for a reduced payment if you earn more than those thresholds. It also says provincial thresholds may differ. Family size on the federal plan follows the regulation's family-size input. Ontario, below, defines family size on its own page, including children under 21 living with you or in school full-time. Do not assume the two programs count the household the same way. If a spouse also has loans in repayment, factor A splits the affordable payment by each person's share of the principal.</p>
    <p>The service centre also describes a medical and parental leave that is separate from the Repayment Assistance Plan: interest-free and payment-free periods of six months, up to 18 consecutive months, for a temporary leave from studies for medical or parental reasons, including mental health. The page points eligibility detail to Canada.ca. This article does not add conditions the service-centre page did not print.</p>

    <h2 id="ontario">How does Ontario's Repayment Assistance Plan differ?</h2>
    <p>Ontario runs its own test on the Ontario portion, even though the application is integrated. <a href="${ON}">The provincial page</a> says you may qualify for zero payment on the federal loan and an affordable payment on the provincial loan at the same time. It says the Ontario affordable payment is based on gross family income and family size, that the payment grows as income grows, and that it will never be more than 20% of family income. That 20% ceiling is not the federal 0.1A ceiling. A household can be under one cap and over the other.</p>
    <p>Ontario says you might not have to make any payment if gross family income is under the monthly amounts in its table. The page does not print a year on that table. The amounts are $2,083 for a family of 1, $3,254 for 2, $4,205 for 3, $4,959 for 4, and $5,652 for 5 or more. Those are lower than the federal Canada.ca thresholds for the same family sizes. Being under the Ontario line is a harder income test than being under the federal line.</p>
    <p>Ontario describes two stages, and it uses different words from the federal page. Interest relief lasts up to 60 months, or until you have been out of school for 10 years, whichever comes first. During that stage the affordable payment goes to principal first, then interest, and Ontario covers unpaid interest. If the payment is zero, Ontario covers the interest and principal stays frozen. Debt reduction starts after that interest-relief period. Ontario then covers unpaid interest and principal so the debt is gone within 15 years of leaving school, or within 10 years if you have a permanent disability or a persistent or prolonged disability, as long as you stay eligible. A borrower with one of those disabilities can enter debt reduction immediately. You re-apply every six months. You must live in Canada and the loan must be in good standing, which Ontario defines as not in default and not restricted from assistance for another reason.</p>
    <p>Default is its own clock. Ontario says an OSAP loan goes into default when required payments are missed for 270 days. After that, the debt can move to the Ministry of Finance or a collection agency, a tax refund and certain credits can be taken, and further OSAP can be blocked until the default is cleared. Rehabilitation is a separate provincial program. The federal assistance page's "up to date on payments" rule is why a borrower who waits until default has already lost the tool that would have lowered the payment.</p>

    <h2 id="credit">Who can claim the student-loan interest tax credit, and for which year?</h2>
    <p>Only the student who is legally responsible for the loan, and only for interest that was actually paid on a qualifying government loan. For the 2025 tax year, the <a href="${LINE}">Canada Revenue Agency's line 31900 page</a> says you may claim interest paid in 2025 or the preceding five years on a loan received under the Canada Student Loans Act, the Canada Student Financial Assistance Act, the Apprentice Loans Act, or a similar provincial or territorial law. <a href="${ITA}">Section 118.62 of the Income Tax Act</a> is the same five-year rule in statute: the credit is the appropriate percentage for the year multiplied by interest paid in the year, or in any of the five preceding years after 1997, to the extent it was not already claimed. The CRA page says there is no fixed maximum. You claim what you paid.</p>
    <p>A parent who paid the interest can still leave the claim with the student, if the loan is in the student's name. The parent does not claim it. You cannot claim interest on a loan that is not a government student loan, interest on a loan that was combined or reconsolidated with another loan, or interest paid because of a court judgment. Because federal interest stopped on April 1, 2023, interest paid now is mostly provincial interest, plus any pre-April 1, 2023 federal interest that is still being paid down. Interest that was added to principal and has not yet been paid is not, on the wording of the CRA page, interest paid. This article does not treat capitalized Ontario grace-period interest as a credit until a payment covers it.</p>
    <p>If you have no tax payable in the year you paid the interest, the CRA page says you can carry the unused amount forward and claim it in any of the next five years. You apply the oldest amounts first. The CRA does not track the carry-forward for you. The credit is non-refundable, so a year with no tax payable does not turn it into a cheque. Enter the federal amount on line 31900. Residents outside Quebec also enter the provincial amount on line 58520 of Form 428. Quebec filers are sent to Revenu Québec. The lowest federal rate that multiplies the interest is the "appropriate percentage" in the Act. This page does not restate that rate. The <a href="/blog/tuition-tax-credit-canada/">tuition credit</a> is a different line, on the fees, and it can be transferred. The interest credit cannot. Keeping the carry-forward when the CRA does not store it is a reason to hold the statements, which is the practical point of <a href="/blog/cra-my-account-guide/">CRA My Account</a> rather than a feature of the credit itself.</p>

    <h2 id="forgive">Who can have Canada Student Loan principal forgiven for rural work?</h2>
    <p>A borrower who meets the prescribed conditions and begins work in an underserved rural or remote community in one of the occupations the Act lists. <a href="${ACT92}">Section 9.2</a> names a family physician, nurse, nurse practitioner, early childhood educator, dentist, dental hygienist, pharmacist, midwife, teacher, social worker, psychologist, personal support worker, or physiotherapist. Forgiveness takes effect on the prescribed day. The Act does not itself print the dollar amounts.</p>
    <p><a href="${REG28}">Section 28 of the regulations</a> prints the yearly ceilings. In each year the Minister may forgive the lesser of the outstanding principal and the amount for that year of work. The amounts rise by year. A family physician, dentist, pharmacist, or psychologist is $8,000, then $10,000, then $12,000, then $14,000, then $16,000. A nurse, nurse practitioner, midwife, teacher, social worker, or physiotherapist is $4,000, then $5,000, then $6,000, then $7,000, then $8,000. An early childhood educator, dental hygienist, or personal support worker is $2,000, then $2,500, then $3,000, then $3,500, then $4,000. The maximum number of years is five, minus any years already forgiven on a previous student loan. Adding those five yearly ceilings is $60,000, $30,000, and $15,000. Those three totals are our addition of the amounts the section prints. They are not a lump sum, and a year only forgives the lesser of that year's ceiling and the principal still outstanding.</p>
    <p>Section 29 of the same regulations sets conditions and the effective date. This article does not restate section 29. A job title on the list is not, by itself, a year of forgiveness. The service centre says the application can be filed in the online account, and that Saskatchewan separately offers forgiveness for nurses, nurse practitioners, and veterinary professions in designated communities of up to $20,000 over a maximum of five years, described as $4,000 per year. That Saskatchewan figure is what the <a href="${NSLSC}">service centre page</a> prints. A Saskatchewan government page was not read, so this article does not add eligibility rules around it.</p>

    <h2 id="payoff">Should you pay a zero-interest balance off early, or invest the same dollars?</h2>
    <p>On the federal portion, extra payments do not save interest. They only shorten the time the principal exists. On an Ontario portion, extra payments can save interest priced at prime plus 1%, and the page does not print prime, so the dollar saving is not calculated here. The example below prices only the federal case, where the rate in the Act is zero, against a labelled example return that is not a forecast and not a published rate.</p>
    <p class="did-you-know example-box" data-info-gain><strong>What this page adds:</strong> a labelled payoff-versus-invest example on a $12,000 federal balance at the statutory 0% rate. Sending an example $200 a month for 60 months clears that $12,000, and no interest is saved because the rate is zero. Investing the same $200 a month for 60 months at an example 4% a year, compounded monthly, grows to $13,259.80, while the $12,000 loan is still sitting there unpaid. The 4% is an example rate, not a return anyone earned.</p>
    <div class="example-box">
        <div class="example-title">Illustration: an example payment of $200 a month on a federal portion at 0%</div>
        <p class="example-box">Example borrower, not a real file. The federal portion is $12,000. Section 7 sets the interest at zero from April 1, 2023, so this example uses 0% and does not add a cent of interest. An extra $200 a month for 60 months is $12,000. The balance is gone. Interest saved is zero.</p>
        <p class="example-box">The same example $200 a month, invested instead, uses a labelled example annual return of 4%, compounded monthly. The monthly rate in the arithmetic is 4% divided by 12. After 60 deposits the balance is $13,259.80. That figure is our formula for a level deposit, not a fund's result. The loan, if untouched, is still $12,000, because nothing was paid against it and nothing was added as interest.</p>
        <p class="example-box">The example does not include an Ontario portion, a tax credit, a missed-payment report, or the chance the example 4% does not arrive. It also does not say the invested dollars are locked. The point of the arithmetic is narrow: at a statutory 0%, the early payment buys the absence of the debt, and it gives up whatever the same dollars would have earned. At prime plus 1% on an Ontario portion, the early payment can also buy a smaller interest bill, and that bill is not computed here because prime was not on the page.</p>
    </div>
    <p>A workplace match or a registered contribution can still outrank a voluntary payment on a zero-interest loan, for the same reason the <a href="/blog/debt-payoff-vs-investing-canada/">payoff guide</a> treats a match as its own case. This page does not put a number on a match. Cash you may need before that example horizon is up belongs in the <a href="/blog/saving-rate-targets-canada/">saving-rate</a> decision, not in a loan prepayment you cannot reverse. Withdrawing registered money to clear a zero-interest student loan is a different problem. The <a href="/blog/lifelong-learning-plan-llp-canada/">Lifelong Learning Plan</a> is about taking RRSP money out for school, and then repaying that plan. It is not a repayment method for the student loan.</p>

    <h2 id="faq">FAQ</h2>
    <h3>Does the six-month period after school add federal interest?</h3>
    <p>No. Section 7 stops interest on the Canada Student Loan from April 1, 2023, and the fee-free period for a full-time loan runs through the last day of the sixth month after the month studies end. Ontario does charge interest on the Ontario portion during its six-month grace period and adds that interest to principal.</p>
    <h3>Is the Repayment Assistance Plan income table for 2026?</h3>
    <p>The Canada.ca page does not print a year on the monthly gross family income table. Schedule 1 of the regulations prints lower amounts. <a href="${REG2011}">Section 20.11</a> says column 2 of that schedule is adjusted each August 1, beginning in 2023. This article shows both and does not invent an indexed Schedule 1.</p>
    <h3>Can a parent claim line 31900?</h3>
    <p>No. Only the student who is legally responsible for the loan can claim it. If a parent paid the interest, the student can still claim it when the loan is in the student's name. The claim is interest paid, for the 2025 tax year or the five preceding years, on a qualifying government loan.</p>
    <h3>Does forgiveness arrive as one cheque?</h3>
    <p>No. Section 28 forgives, year by year, the lesser of the outstanding principal and that year's ceiling, for up to five years, if the prescribed conditions are met. Adding the five ceilings is $60,000, $30,000, or $15,000 depending on the occupation group. A year with a smaller balance forgives less.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ACT7}">Justice Laws: Canada Student Financial Assistance Act, section 7, interest and the non-repayment period</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${ACT92}">Justice Laws: Canada Student Financial Assistance Act, section 9.2, rural and remote loan forgiveness</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${REG19}">Justice Laws: Canada Student Financial Assistance Regulations, section 19, first stage of the Repayment Assistance Plan</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${REG20}">Justice Laws: Canada Student Financial Assistance Regulations, section 20, second stage</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${REG2011}">Justice Laws: Canada Student Financial Assistance Regulations, section 20.11, August 1 indexation of thresholds</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${REG28}">Justice Laws: Canada Student Financial Assistance Regulations, section 28, amount and duration of forgiveness</a>, current to November 12, 2026, reviewed December 5, 2026</li>
        <li><a href="${SCHED}">Justice Laws: consolidated XML of SOR/95-329, Schedule 1 monthly income thresholds and increments</a>, reviewed December 5, 2026</li>
        <li><a href="${RAP}">Government of Canada: Repayment Assistance Plan</a>, reviewed December 5, 2026</li>
        <li><a href="${ON}">Government of Ontario: Pay back OSAP</a>, reviewed December 5, 2026</li>
        <li><a href="${LINE}">Canada Revenue Agency: Line 31900, interest paid on your student loans, 2025 tax year</a>, reviewed December 5, 2026</li>
        <li><a href="${ITA}">Justice Laws: Income Tax Act, section 118.62, credit for interest on a student loan</a>, reviewed December 5, 2026</li>
        <li><a href="${NSLSC}">National Student Loans Service Centre: Loan repayment options</a>, reviewed December 5, 2026</li>
        <li><a href="${CRA}">Canada Revenue Agency: Income tax, including personal income tax</a>, reviewed December 5, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — the hurdle when the debt actually charges interest.</li>
        <li><a href="/blog/tuition-tax-credit-canada/">Tuition tax credit</a> — the fees credit, which is not line 31900.</li>
        <li><a href="/blog/lifelong-learning-plan-llp-canada/">Lifelong Learning Plan</a> — RRSP money for school, and the repayment of that plan.</li>
        <li><a href="/blog/saving-rate-targets-canada/">Saving-rate targets</a> — where a monthly dollar goes when it is not a loan payment.</li>
        <li><a href="/blog/tfsa-strategies/">TFSA strategies</a> — the account on the invest side of the example.</li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a> — the file does not store your interest carry-forward.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The interest credit is one line. The return has many.</strong></p>
        <p>The 2026 tax guide walks the credits and the registered accounts that sit beside a student-loan payment. $49 CAD.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/debt-management-plan-canada/">Debt management plans: how credit counselling works</a> &middot; <a href="/blog/debt-collection-rules-canada/">Debt collection rules: what collectors can and cannot do</a></p>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const canadaStudentLoanRepaymentPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'debt-payoff',
  slug: 'canada-student-loan-repayment',
  title: 'Canada Student Loan Repayment: Interest, RAP and Payoff',
  excerpt:
    'Federal Canada Student Loans charge no interest from April 1, 2023. Ontario OSAP still charges prime plus 1% on the provincial portion. RAP thresholds, the line 31900 credit, and a labelled payoff example.',
  content,
});
