import { batchFooter, batchPost } from './types';

const D = '2026-12-10';
const HUB = '/category/budgeting-saving/debt-payoff/';
const FCAC = 'https://www.canada.ca/en/financial-consumer-agency/services/debt/collection-agency.html';
const RIGHTS = 'https://www.canada.ca/en/financial-consumer-agency/services/rights-responsibilities/rights-credit-loans/debt-collection.html';
const ON = 'https://www.ontario.ca/page/stop-collection-agency-calls';
const ONLIM = 'https://www.ontario.ca/laws/statute/02l24';
const BC = 'https://www.canlii.org/en/bc/laws/stat/sbc-2004-c-2/latest/sbc-2004-c-2.html';
const BCPAGE = 'https://www.consumerprotectionbc.ca/2022/06/the-rules-debt-collectors-must-follow-in-bc/';
const BCLIM = 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/00_12013_01';
const AB = 'https://open.alberta.ca/dataset/6ae58d1b-6d85-40f7-91e7-886b60329bb8/resource/ecc5bdb2-dcf3-41bb-8d31-52b35ca33af0/download/sa-bill-collection-and-debt-repayment-2022-10.pdf';
const QC = 'https://www.opc.gouv.qc.ca/en/consumer/good-service/credit-collection-of-debts-and-personal-finances/collection-agency/communication';
const CCQ = 'https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991#se:2925';
const MB = 'https://www.gov.mb.ca/cp/cpo/info/collection_practices.html';
const SK = 'https://fcaa.gov.sk.ca/consumers-investors-pension-plan-members/consumers/purchasing-goods-and-services/debt-collectors';
const NS = 'https://www.novascotia.ca/collection-agencies-your-rights';
const NB = 'https://fcnb.ca/en/personal-finances/managing-credit/collection-agencies';
const PE = 'https://www.princeedwardisland.ca/en/information/justice-and-public-safety/collection-agencies-prohibited-activities';
const NL = 'https://www.gov.nl.ca/gs/consumer/collection/';
const NLFAQ = 'https://www.gov.nl.ca/gs/faq/collection-faq/';
const YT = 'https://laws.yukon.ca/cms/images/LEGISLATION/PRINCIPAL/2002/2002-0040/2002-0040_1.pdf';

const disclaimer = `General education, not legal advice and not a collection defence. Calling hours, notice rules and complaint offices are taken from the federal, provincial and territorial pages linked under Sources, read on December 10, 2026. Where a page did not state a waiting period, a weekly cap or a limitation period, the table says so and points you to the statute. A limitation period is not a promise that a collector will stop calling, and a payment or a written acknowledgement can change a clock under rules this page does not restate unless the page that was read states them. Northwest Territories and Nunavut collection hours were not on a territorial page read that day. Confirm the current statute before you rely on a row.`;

const content = `<div class="container">

    <div class="hook">
        A collector's hours are not one national rule. <span class="highlight">If a bank still owns the debt, federal hours apply. If the debt was sold, the province or territory does.</span> The split, and a 13-jurisdiction table limited to pages read today, is in our <a href="${HUB}">debt payoff and credit repair hub</a>.
    </div>

    <p>It depends who owns the debt. The Financial Consumer Agency of Canada says a bank, or a collector working for a bank that still owns the debt, may call Monday to Saturday from 7 a.m. to 9 p.m. and Sunday from 1 p.m. to 5 p.m., and not on a holiday. Once the debt is sold, provincial or territorial law applies. The table uses only pages read on December 10, 2026.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>The <a href="${RIGHTS}">FCAC rights page</a> covers a federally regulated financial institution and anyone collecting for it. The same page says a sold debt is governed by provincial or territorial law, not that federal list.</li>
            <li>Ontario, British Columbia, Quebec, Alberta, Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Prince Edward Island, Newfoundland and Labrador, and Yukon each print contact rules. They do not match. Northwest Territories and Nunavut hours were not on a page read today.</li>
            <li>A lawsuit deadline is not the same as a rule that tells a collector to stop. Ontario's basic period is 2 years from discovery, with a 15-year ultimate period. British Columbia's basic period is also 2 years from discovery, with its own 15-year ultimate period. Quebec's Civil Code article on a personal right is three years if no other period is set. Alberta's consumer tips bar a collector from pursuing a non-judgment debt more than 6 years after the last payment or written acknowledgement.</li>
            <li>Paying a debt you do not owe, or sending cash, is not required by any of these pages. Ask for the collector's name, the agency, the creditor and the amount, then check your own records.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#who">Who the federal rules cover</a></li>
            <li><a href="#call">When a collector calls</a></li>
            <li><a href="#table">Thirteen jurisdictions</a></li>
            <li><a href="#notice">Written notice and third parties</a></li>
            <li><a href="#limit">Limitation periods</a></li>
            <li><a href="#complain">How to complain</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="who">Which collection rules apply to a bank, and which apply after a debt is sold?</h2>
    <p>Federal rules apply while a federally regulated financial institution still owns the debt, including when it hires a collector. The <a href="${RIGHTS}">FCAC rights page</a> says those institutions, and anyone collecting for them, must tell you the details of the debt, such as the amount and the type, and must tell you who is collecting. They may contact family, household members, friends, relatives, an employer or neighbours only for your telephone number or address, unless the person guaranteed the loan, you consented, or they are confirming employment, your title and your business address. If you gave verbal consent, the rights page says they must send a written confirmation on paper or electronically. The <a href="${FCAC}">collection-agency page</a> says that written confirmation is provided without delay. They may not call you at work unless they lack your home address or phone number, tried you at home and failed, or you allowed work contact.</p>
    <p>The same page sets the hours: not on a holiday, not on Sunday except between 1 p.m. and 5 p.m. unless you consented, and on any other day not before 7 a.m. or after 9 p.m. They may not use threatening, profane, intimidating or abusive language, undue pressure, or a threat to make your non-payment public. They may not add collection costs except legal fees or a fee for non-sufficient funds on a payment you made. They may not call your cell phone about the debt unless you gave them that number. You can require writing only, or contact only through a legal advisor, by registered mail, with an address where they can reach you or your advisor.</p>
    <p>The <a href="${FCAC}">FCAC collection-agency page</a> repeats those hours as Monday through Saturday between 7 a.m. and 9 p.m., and Sunday between 1 p.m. and 5 p.m., with no contact on holidays. It says you will usually receive a written notice before an agency contacts you, and that the notice should name the agency, the person or business you owe, and the amount. It does not print a number of days to wait after that notice. It says that once a creditor sends a debt to a collection agency, your credit score will go down. It does not print a point drop or a number of years. How long a collection account stays on a TransUnion file is a bureau question, not a sentence on that FCAC page. The <a href="/blog/credit-score-canada-guide/">credit score guide</a> is the bureau comparison. A repayment plan through a counsellor is a different product, covered in <a href="/blog/debt-management-plan-canada/">debt management plans</a>.</p>
    <p>Sale of the debt ends the federal list. The rights page says that if the institution sold the debt to a collection agency, the laws protecting you are provincial or territorial, not federal. The agency page says the complaint then goes to your consumer affairs office, not to the bank's complaint path. A collector who will not say whether the debt was sold has not given you the fact that chooses the row in the table.</p>

    <h2 id="call">What should you do when a collector calls?</h2>
    <p>Write down the name, the company, who they are collecting for, and a phone number, then verify the debt before you pay. The <a href="${FCAC}">FCAC</a> says to ask the amount, who you owe, and when the debt started, and to call back after you check bills and statements. If the debt is yours and the amount is right, paying it resolves it. Do not send cash. Get a receipt. Deal with the collector who contacted you, and do not also pay the original creditor in a way that splits the same payment across two places. If you cannot pay in full, the FCAC says you can offer a monthly arrangement and follow up in writing. If the debt is not yours, tell the collector, contact the creditor, and check your credit report.</p>
    <p>You can ask for contact in writing. On the federal page, that request goes by registered mail and can name your legal advisor. Provincial pages differ. <a href="${ON}">ontario.ca</a> says an Ontario agency can still phone you even if you asked for writing only, but if that method costs you money, such as texts or long-distance, you can tell them to use another method. It also says contact stops if your lawyer or licensed paralegal sends a notice by verifiable means asking the agency to speak only with them, or if you send a notice that you dispute the debt and want it taken to court. A dispute notice does not, on that page, cancel the debt. The ministry says filing a complaint does not cancel it either.</p>
    <p>None of these pages tells you to ignore a court claim. A limitation period, discussed below, is about when a lawsuit may be started. It is not a script for what to say on a call, and it is not a reason to skip a document that says a claim has been filed.</p>

    <h2 id="table">What are the collection rules in each province and territory?</h2>
    <p>The table is limited to statutes and consumer-protection pages read on December 10, 2026. A blank that says "see the statute" means that page did not print the item. It does not mean the rule does not exist. Hours are local time where the page says so. A row is not legal advice for a debt that started in one province and is being collected in another.</p>
    <div class="table-wrapper">
        <table>
            <caption>Collection contact rules read on December 10, 2026. "See the statute" means the page read that day did not state the item.</caption>
            <thead>
                <tr><th>Place</th><th>Calling hours</th><th>Notice before collection contact</th><th>How often</th><th>Other people</th><th>Time limit the page states</th></tr>
            </thead>
            <tbody>
                <tr>
                    <td><a href="${ON}">Ontario</a></td>
                    <td>Not on a statutory holiday. Sunday only from 1 p.m. to 5 p.m. Any other day, not between 9 p.m. and 7 a.m.</td>
                    <td>Private letter by mail, or by email if you consent. Wait 6 days after the notice before trying to collect.</td>
                    <td>After they have spoken with you, not more than 3 times in 7 days for the same creditor and one product, unless you consent. Mail, and a missed call with no message, do not count.</td>
                    <td>Spouse, family, relative, neighbour or friend only if they guaranteed the debt, you asked the agency to discuss it with them, or the agency is confirming your contact information. Employer once to confirm employment, title or business address, or if they guaranteed, you gave written permission, or a court order or wage deduction applies.</td>
                    <td>A lawsuit: basic period is 2 years from discovery under the <a href="${ONLIM}">Limitations Act, 2002</a>, section 4, and a 15-year ultimate period under section 15. The collection page itself does not print that period.</td>
                </tr>
                <tr>
                    <td><a href="${BC}">British Columbia</a></td>
                    <td>Not on a statutory holiday. Sunday only from 1 p.m. to 5 p.m. Any other day, only from 7 a.m. to 9 p.m. Local time of the person contacted. <a href="${BCPAGE}">Consumer Protection BC</a> states the same hours.</td>
                    <td>The Act requires written notice of the original and current creditor, the amount, and the collector's identity and authority, and no verbal collection contact until 5 days after that notice is sent. A call before that notice is allowed only to ask for a home address or email address so the notice can be sent, and only if the collector does not have one or has reason to believe it is wrong. <a href="${BCPAGE}">Consumer Protection BC</a> adds that a collector who bought the debt, or who is the creditor, is not required to send those details before calling.</td>
                    <td>A weekly number was not in the Act sections or the Consumer Protection BC page read today. See the Act.</td>
                    <td>The Consumer Protection BC page says details of the debt are not to be discussed with another person without permission. Contact to confirm your contact information is allowed. Work contact is limited in the Act.</td>
                    <td>A court proceeding: not more than 2 years after the day the claim is discovered, under the <a href="${BCLIM}">Limitation Act</a>, section 6. A 15-year ultimate period is in section 21. The collection pages do not restate it.</td>
                </tr>
                <tr>
                    <td><a href="${AB}">Alberta</a></td>
                    <td>At home between 7 a.m. and 10 p.m. Alberta time. The consumer tips do not print a separate Sunday or holiday ban.</td>
                    <td>The tips require the collector's licensed name and enough information to identify the original and current creditor and the debt. They do not print a number of days to wait after a first letter.</td>
                    <td>Not more than 3 unsolicited contacts in any 7 consecutive days. Locating you through a third party, a mistaken third-party contact, and traditional mail do not count.</td>
                    <td>Spouse, partner, relative, neighbour, friend or acquaintance may be contacted for your address or phone numbers. The debt itself is not to be discussed with anyone except you, a guarantor, the creditor, or a representative you name in writing. Employer once, to confirm employment, title and business address, in preparation for legal proceedings.</td>
                    <td>A collector may not pursue a non-judgment debt if the last payment or written acknowledgement is more than 6 years previous. That is a collection rule on the tips, not a full restatement of the Limitations Act. See that Act for the court period.</td>
                </tr>
                <tr>
                    <td><a href="${QC}">Quebec</a></td>
                    <td>8 a.m. to 8 p.m., Monday to Saturday. Not on a statutory holiday. The Office de la protection du consommateur lists Sundays among those holidays, along with the named holidays on its page.</td>
                    <td>A written Notice of Payment on paper before a phone call. The call may come 5 days after the notice is sent, not before. On the call, the agent gives their identity, the agency, the permit number, the amount and the creditor.</td>
                    <td>A weekly number is not on the communication page read today. See the Act respecting the collection of certain debts.</td>
                    <td>Spouse, partner, relatives, friends, acquaintances and neighbours are not to be contacted, except a guarantor, or one contact to get your address or phone number if the agent does not have it or could not reach you at home. Work: one contact, with stated exceptions.</td>
                    <td>An action to enforce a personal right or movable real right is prescribed by three years if the period is not otherwise determined, under <a href="${CCQ}">article 2925</a> of the Civil Code of Québec. Other periods can apply. The OPC communication page does not restate this article.</td>
                </tr>
                <tr>
                    <td><a href="${MB}">Manitoba</a></td>
                    <td>No phone or visit before 7 a.m. or after 9 p.m. No phone or visit on a Sunday or a statutory holiday.</td>
                    <td>The collector must give their name, the company's name, who is asking for the money, and the balance. The Collection Practices page does not print a waiting period after a first letter. See the Consumer Protection Act.</td>
                    <td>Harassment is prohibited. A numeric cap is not on that page.</td>
                    <td>The page says it is against the law to harass neighbours or friends to locate you and your family. It does not print a wider third-party rule. See the Act.</td>
                    <td>Not stated on the Collection Practices page. See The Limitation of Actions Act.</td>
                </tr>
                <tr>
                    <td><a href="${SK}">Saskatchewan</a></td>
                    <td>A collection agent may not call before 8 a.m., after 9 p.m., on Sundays, or on holidays. The Financial and Consumer Affairs Authority states that list.</td>
                    <td>A demand has to indicate the creditor, the balance, and the identity or authority of the person making the demand. A number of days to wait after a letter is not on the consumer page read today.</td>
                    <td>Harassment of you, your spouse or family, your employer, or friends is prohibited. A numeric cap is not on that page.</td>
                    <td>The same page bars harassing friends to find out where you live or work, and harassing your employer or threatening to. It does not print a locate-only or wage-assignment exception.</td>
                    <td>Not stated on the FCAA consumer page read today. See The Limitations Act.</td>
                </tr>
                <tr>
                    <td><a href="${NS}">Nova Scotia</a></td>
                    <td>No contact on a Sunday, or on any day between 9 p.m. and 8 a.m.</td>
                    <td>A collection agency may not make telephone or electronic contact until it has first sent written notice. The rights page does not print how many days after that notice.</td>
                    <td>Not more than 3 times within a 7-day period.</td>
                    <td>Family and acquaintances only if they guaranteed the debt or the collector is looking for your address or phone number. Employer only if they guaranteed, or to find your address, phone number, employment status, title or business address.</td>
                    <td>Not stated on the collection-rights page. See the Limitation of Actions Act.</td>
                </tr>
                <tr>
                    <td><a href="${NB}">New Brunswick</a></td>
                    <td>The Financial and Consumer Services Commission says collectors cannot call before 7 a.m. or after 9 p.m. Monday through Saturday, before 1 p.m. or after 5 p.m. on Sunday, or on a holiday.</td>
                    <td>They cannot communicate without identifying themselves, the agency, the company they are collecting for, and the amount owed. A day-count after a first letter is not on the page read today. See the regulation the page names.</td>
                    <td>They cannot call so often that you or your family feels harassed. A numeric cap is not on that page.</td>
                    <td>They cannot discuss the debt with anyone else without permission. They cannot call you at work or try to communicate at your workplace. Employer, friends, family or neighbours are not contacted unless that person guaranteed or co-signed, except a contact to look for your address.</td>
                    <td>Not stated on the Commission page read today. See the limitation statute.</td>
                </tr>
                <tr>
                    <td><a href="${PE}">Prince Edward Island</a></td>
                    <td>A collector may not contact you after 9 p.m. and before 8 a.m., or on a Sunday. The page was published July 21, 2017, and it does not add a holiday line.</td>
                    <td>A waiting period after a written notice is not on the prohibited-activities page. See section 5 of the Collection Agencies Act Regulations, which the page points to.</td>
                    <td>Contacts so frequent as to constitute harassment are prohibited. A numeric cap is not on that page.</td>
                    <td>No telephone, visit or mail to your place of employment. Other people, including employer, family, friends or neighbours, only to obtain your address. A spouse is not included in collection or court action unless the spouse also signed.</td>
                    <td>Not stated on that page. See the Statute of Limitations.</td>
                </tr>
                <tr>
                    <td><a href="${NL}">Newfoundland and Labrador</a></td>
                    <td>The code of practice quoted by Government Services says a collector shall not contact the debtor between 10 p.m. and 8 a.m. It does not add a Sunday line in that quotation.</td>
                    <td>No communication in any manner unless a written notice was previously sent. The code does not print a number of days after that notice.</td>
                    <td>Calls, visits or letters of a nature or frequency that constitutes harassment are prohibited. The province's <a href="${NLFAQ}">FAQ</a> says the code does not specify how many times, and that harassment is judged on the complaint.</td>
                    <td>No contact at your workplace if you are an employee, and no contact with your employer without your consent. Acquaintances, friends, relatives or neighbours only to obtain your address, unless that person is a surety.</td>
                    <td>Not stated on the collection page read today. See the Limitations Act.</td>
                </tr>
                <tr>
                    <td><a href="${YT}">Yukon</a></td>
                    <td>The Consumers Protection Act says no telephone or personal call to demand or negotiate payment, or to seize goods, on a Sunday, on a holiday, or on any other day except between 7 a.m. and 9 p.m.</td>
                    <td>A demand by phone, in person or in writing has to indicate the credit grantor, the balance, and the identity and authority of the person demanding. A day-count after a first letter is not in the section read today.</td>
                    <td>Calls of a nature or frequency that constitutes harassment of the debtor, spouse or family are prohibited. A numeric cap is not in that section.</td>
                    <td>The section read today does not set a separate third-party script beyond the harassment rule and the ban on false information that could harm a debtor or spouse. See the Act.</td>
                    <td>Not stated in the collection-practices section read today. See the Limitation of Actions Act.</td>
                </tr>
                <tr>
                    <td>Northwest Territories</td>
                    <td>Not found on a territorial consumer page read on December 10, 2026. See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's limitation statute.</td>
                </tr>
                <tr>
                    <td>Nunavut</td>
                    <td>Not found on a territorial consumer page read on December 10, 2026. See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's collection statute.</td>
                    <td>See the territory's limitation statute.</td>
                </tr>
            </tbody>
        </table>
    </div>
    <p class="did-you-know" data-info-gain>Dated December 10, 2026, this 13-row table is built only from the statute and consumer pages linked in it. Ontario and British Columbia both allow Sunday contact only from 1 p.m. to 5 p.m., and both set a 15-year ultimate limitation period beside a 2-year basic period that runs from discovery. Alberta's consumer tips allow calls until 10 p.m. and do not print a Sunday ban, and they bar a collector from pursuing a non-judgment debt more than 6 years after the last payment or written acknowledgement. Quebec's communication window is 8 a.m. to 8 p.m. Monday to Saturday, and Civil Code article 2925 prescribes an action on a personal right in three years if no other period is set. Cells that were not on the page read that day say so, including Northwest Territories and Nunavut.</p>

    <h2 id="notice">What do written notice and third-party contact actually change?</h2>
    <p>Notice is what has to happen before the collection conversation, and it is not the same form in every province. Ontario's letter has to include the amount when the debt was first due, the amount now owing if different, what was bought, the current and original creditor, the agency and collector, their authority, and a disclosure statement of your rights. The agency waits 6 days. The collection page read today does not say the letter is sent again if you never received it. British Columbia's Act, in the sections read today, also uses 5 days after the written notice before verbal collection contact. The exception is a call only to ask for a home address or email address so the notice can be sent, and only if the collector does not have one or has reason to believe it is wrong. Consumer Protection BC's page adds a larger exception: a collector who has bought the debt, or who is the original creditor, is not required to send those details before calling. Quebec uses 5 days after the Notice of Payment. Nova Scotia and Newfoundland and Labrador require a written notice before the phone contact those pages describe, without printing the day count. Alberta, Manitoba, Saskatchewan, New Brunswick, Prince Edward Island and Yukon, on the pages read today, require identification of the debt and the collector, and do not print that day count.</p>
    <p>Quebec adds two document rights the other pages in this set do not all share. If you ask in writing, the agent must reply within 10 days with the creditor, the total owing, instalments, the balance, the agency's name and the date of the reply, at no charge. Supporting documents, such as invoices, must be provided within 30 days, also at no charge. Those 10-day and 30-day periods are on the <a href="${QC}">OPC communication page</a>. They are not a national rule.</p>
    <p>Third-party contact is the part people experience as a call to a parent or a boss. The federal rule, the Ontario rule, the Alberta tips, the Quebec page, the Nova Scotia page and the New Brunswick page all limit that contact to locating you, or to a person who actually guaranteed the debt, with local differences about employers. A guarantee is a signature. A relative who did not sign is not, on these pages, a person the collector may ask to pay. Prince Edward Island's page goes further on the workplace: no telephone, visit or mail to your place of employment. Newfoundland and Labrador's code says the same about workplace contact with an employee, and about the employer, unless you consent. Yukon's section 72, as read today, does not spell out a locate-only rule in the same words. Do not copy an Ontario employer rule onto a Yukon file.</p>
    <p>Frequency is numeric in some provinces and a harassment test in others. Ontario uses 3 contacts in 7 days after they have reached you, with mail and a silent missed call excluded. Alberta uses 3 unsolicited contacts in 7 consecutive days, with locate calls, mistaken third-party contacts and traditional mail excluded. Nova Scotia uses 3 times in a 7-day period. Newfoundland and Labrador's <a href="${NLFAQ}">public FAQ</a> says the code does not set a number and that the office decides harassment from the complaint. Manitoba, Saskatchewan, New Brunswick, Prince Edward Island, Yukon and the British Columbia pages read today prohibit harassment or excessive contact and do not print a weekly integer. Quoting "three calls a week" in those places would be inventing a cap.</p>

    <h2 id="limit">How long can a creditor sue, and is that the same as when calls must stop?</h2>
    <p>No. A limitation period is a deadline for starting a court proceeding. A collection-conduct rule is a deadline or a ban on the collector's own behaviour. They can both be true, and they are not interchangeable. None of the collection pages read today says that the arrival of a limitation period erases the debt or forces a credit bureau to delete it.</p>
    <p>Ontario's <a href="${ONLIM}">Limitations Act, 2002</a>, section 4, says a proceeding shall not be commenced after the second anniversary of the day the claim was discovered, unless the Act provides otherwise. Discovery is its own test in section 5, including what you knew and what a reasonable person ought to have known. Section 15 sets an ultimate period: no proceeding after the 15th anniversary of the day the act or omission took place, even if another period has not expired, again with exceptions in that section. This page does not restate the acknowledgment rules. Read them in the Act before you assume a small payment did nothing.</p>
    <p>British Columbia's <a href="${BCLIM}">Limitation Act</a>, section 6, says a court proceeding must not be commenced more than 2 years after the day the claim is discovered, subject to the Act. Section 21 says that even if another period has not expired, a proceeding must not be commenced more than 15 years after the day the act or omission took place, subject to the parts that section names. Discovery is defined in the Act. A judgment has a separate enforcement period in section 7, which this page does not walk through.</p>
    <p>Quebec's <a href="${CCQ}">Civil Code</a>, article 2925, says an action to enforce a personal right or movable real right is prescribed by three years, if the prescriptive period is not otherwise determined. That "if" matters. A different statute can set a different period. The article does not, by itself, tell a collection agent to stop calling on day one of year four.</p>
    <p>Alberta's consumer tips state a collector rule rather than the court period: a collector may not pursue a non-judgment debt where the last payment or written acknowledgement by the debtor is more than 6 years previous. A judgment is outside that sentence. The Limitations Act is the court statute, and it was not the page used for this sentence, so this page does not quote a court period for Alberta. For Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut, the collection pages read today do not state the lawsuit period. See the limitation statute. Do not borrow Ontario's 2 years or Alberta's 6 years for those places.</p>

    <h2 id="complain">Where do you complain?</h2>
    <p>Start with who owns the debt. The <a href="${FCAC}">FCAC</a> says that if you are dealing with the collection department of a federally regulated financial institution, or an agency that institution hired, you complain to the financial institution. If the creditor sold the debt, you complain to your consumer affairs office. The provincial and territorial pages name their own offices.</p>
    <p><a href="${ON}">Ontario</a> takes complaints at Consumer Protection Ontario. The page says a complaint does not cancel the debt. <a href="${QC}">Quebec</a> takes them at the Office de la protection du consommateur. <a href="${AB}">Alberta</a> points to the Consumer Contact Centre. <a href="${MB}">Manitoba</a> names the Consumer Protection Office in Winnipeg, with a toll-free line for the province. <a href="${SK}">Saskatchewan</a> names the Financial and Consumer Affairs Authority consumer protection division. <a href="${NS}">Nova Scotia</a> says to contact Service Nova Scotia if an agency or a business collecting a debt is not following the rules. Businesses that collect their own debts are not licensed there, and they still have to follow the conduct rules in the Consumer Creditors' Conduct Act. <a href="${NB}">New Brunswick</a> says to raise it with the agency's supervisor and then submit a complaint to the Financial and Consumer Services Commission. <a href="${PE}">Prince Edward Island</a> names Financial and Consumer Services. <a href="${NL}">Newfoundland and Labrador</a> says the complaint has to come from the person who owes the debt, and that the office does not mediate a file already in court. Yukon's Consumers Protection Act is the conduct statute read today. The territorial licence pages tell agencies how to register. They were not used here as a conduct code.</p>
    <p>A complaint file is not a repayment plan. If the debt is yours and the calls are the symptom of a balance you cannot clear on the contract terms, the choices are still the ones in <a href="/blog/debt-payoff-vs-investing-canada/">debt payoff versus investing</a>, a <a href="/blog/balance-transfer-vs-consolidation-loan-canada/">balance transfer or consolidation loan</a>, a <a href="/blog/debt-management-plan-canada/">debt management plan</a>, or, when those are not enough, a <a href="/blog/consumer-proposal-vs-bankruptcy-canada/">consumer proposal or bankruptcy</a>. A collector is not the person who files either of those last two. A trustee is.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Can a collection agency call on Sunday?</h3>
    <p>In some provinces, only in a short window, and in others not at all. Ontario and British Columbia allow Sunday contact from 1 p.m. to 5 p.m. Quebec's consumer page lists Sundays as days an agent may not call. Manitoba and Saskatchewan prohibit Sunday calls. Alberta's consumer tips do not print a Sunday ban and do allow calls from 7 a.m. to 10 p.m. Match the row to where the contact rules apply, and use the federal hours only while a bank still owns the debt.</p>
    <h3>Do collectors have to write to you before they call?</h3>
    <p>Often, but the wait is not national. Ontario waits 6 days after the notice. British Columbia and Quebec use 5 days on the pages read today. Nova Scotia and Newfoundland and Labrador require a written notice first and do not print the day count. Several other provinces, on the pages read today, require the collector to identify the debt and do not print a wait. The federal page says you will usually get a written notice and does not print a day count.</p>
    <h3>Can a collector call your employer or your family?</h3>
    <p>Usually only to find you, or because that person guaranteed the debt. That is the federal rule and the rule on the Ontario, Alberta, Quebec, Nova Scotia and New Brunswick pages read today, with local wording about the workplace. Prince Edward Island and Newfoundland and Labrador restrict workplace contact more tightly on their pages. A relative who did not sign is not a person those pages say must pay.</p>
    <h3>Does a limitation period mean the collector must stop calling?</h3>
    <p>Not on the pages read for this article. Ontario, British Columbia and Quebec print lawsuit deadlines. Alberta's consumer tips print a 6-year bar on a collector pursuing a non-judgment debt after the last payment or written acknowledgement. Those are different sentences. A deadline for suing is not, by itself, a line that deletes the debt.</p>
    <h3>Can the agency add its fee to what you owe?</h3>
    <p>Not as a general federal add-on. The FCAC says an agency cannot add collection costs except legal fees and a non-sufficient-funds fee on a payment you made, in the federal situation that page covers. Alberta's tips say a collector must disclose in writing, before the cheque is submitted, any fee the agency will charge for a non-sufficient-funds cheque. Manitoba's page says service fees cannot be added unless the law provides for it. Read the row for your province before you pay a number larger than the creditor's balance.</p>
    <h3>Who do you call if the collector breaks the rules?</h3>
    <p>The financial institution, if it still owns the debt or hired the agency. The provincial or territorial consumer office, if the debt was sold. Ontario, Quebec, Alberta, Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Prince Edward Island and Newfoundland and Labrador name those offices on the pages linked above. A complaint does not, on Ontario's page, cancel the debt.</p>
    <h3>What if the debt is not yours?</h3>
    <p>Say so, and say it in a way you can prove. The FCAC says to tell the collector, contact the creditor and check your credit report. Ontario says the agency must take reasonable steps to make sure it has the right person, and must stop if you are not that person unless those steps show otherwise. Quebec says that once you tell the agent, they are not allowed to contact you again. Keep the account number in anything you send.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${FCAC}">Financial Consumer Agency of Canada: Dealing with a debt collector</a>, reviewed December 10, 2026</li>
        <li><a href="${RIGHTS}">Financial Consumer Agency of Canada: Debt collection, know your rights</a>, reviewed December 10, 2026</li>
        <li><a href="${ON}">Government of Ontario: Stop collection agency calls</a>, reviewed December 10, 2026</li>
        <li><a href="${ONLIM}">Government of Ontario: Limitations Act, 2002</a>, reviewed December 10, 2026</li>
        <li><a href="${BC}">CanLII: Business Practices and Consumer Protection Act, Part 7 (the BC Laws viewer returned HTTP 502 on December 10, 2026; this consolidation states it is current to the BC Laws site)</a>, reviewed December 10, 2026</li>
        <li><a href="${BCPAGE}">Consumer Protection BC: The rules debt collectors must follow in BC</a>, reviewed December 10, 2026</li>
        <li><a href="${BCLIM}">British Columbia: Limitation Act</a>, reviewed December 10, 2026</li>
        <li><a href="${AB}">Service Alberta: Bill collections and debt repayment, consumer tips (October 2022)</a>, reviewed December 10, 2026</li>
        <li><a href="${QC}">Office de la protection du consommateur: Rules about communications with a collection agency</a>, reviewed December 10, 2026</li>
        <li><a href="${CCQ}">Légis Québec: Civil Code of Québec, article 2925</a>, reviewed December 10, 2026</li>
        <li><a href="${MB}">Government of Manitoba: Collection practices</a>, reviewed December 10, 2026</li>
        <li><a href="${SK}">Financial and Consumer Affairs Authority of Saskatchewan: Debt collectors</a>, reviewed December 10, 2026</li>
        <li><a href="${NS}">Government of Nova Scotia: Collection agencies, your rights</a>, reviewed December 10, 2026</li>
        <li><a href="${NB}">Financial and Consumer Services Commission of New Brunswick: Collection agencies</a>, reviewed December 10, 2026</li>
        <li><a href="${PE}">Government of Prince Edward Island: Collection agencies, prohibited activities</a>, published July 21, 2017, reviewed December 10, 2026</li>
        <li><a href="${NL}">Government of Newfoundland and Labrador: Collection agencies</a>, reviewed December 10, 2026</li>
        <li><a href="${NLFAQ}">Government of Newfoundland and Labrador: Collection agency FAQ</a>, reviewed December 10, 2026</li>
        <li><a href="${YT}">Yukon: Consumers Protection Act, unofficial consolidation, section 72</a>, reviewed December 10, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/debt-management-plan-canada/">Debt management plans</a> — a voluntary payment deal, which is not a defence to a lawsuit.</li>
        <li><a href="/blog/consumer-proposal-vs-bankruptcy-canada/">Consumer proposal versus bankruptcy</a> — the filings that can stop collection because a statute says so.</li>
        <li><a href="/blog/credit-score-canada-guide/">How credit scores work in Canada</a> — what a collection account can do to a file.</li>
        <li><a href="/blog/debt-payoff-vs-investing-canada/">Debt payoff versus investing</a> — the interest-rate decision before an account is in collection.</li>
        <li><a href="/blog/balance-transfer-vs-consolidation-loan-canada/">Balance transfer versus a consolidation loan</a> — two ways to replace a balance that is still with the lender.</li>
        <li><a href="/blog/canada-student-loan-repayment/">Canada Student Loan repayment</a> — a federal loan with its own collection path.</li>
    </ul>

    <div class="cta-section">
        <p><strong>A limitation period is not a tax rule. The return still is.</strong></p>
        <p>Interest you paid, and a credit that still applies, belong on the T1. The 2026 tax guide is that file, not a collection manual.</p>
        <a href="/ebooks/tax-guide/" class="cta-button">Get the 2026 Tax Guide — $49 CAD</a>
    </div>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/debt-settlement-companies-canada/">Debt Settlement Companies in Canada: Fees, Risks and Alternatives</a></li>
        <li><a href="/blog/negotiating-with-creditors-canada/">How to Negotiate with Creditors in Canada if You Can't Pay</a></li>
        <li><a href="/blog/payday-loans-canada/">Payday Loans in Canada: Maximum Fees, Risks and Alternatives</a></li>
    </ul>

    ${batchFooter(D, 'Budgeting & Saving', disclaimer)}

</div>`;

export const debtCollectionRulesCanadaPost = batchPost({
  date: D,
  category: 'Budgeting & Saving',
  categorySlug: 'budgeting-saving',
  subcategory: 'debt-payoff',
  slug: 'debt-collection-rules-canada',
  title: "Debt Collection Rules in Canada: What Collectors Can and Can't Do",
  excerpt:
    'Bank-owned debts follow federal calling hours. Sold debts follow the province or territory. A 13-jurisdiction table of hours, notice and limitation periods, limited to pages read on December 10, 2026.',
  content,
});
