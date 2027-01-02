import { batchFooter, batchPost } from './types';

const D = '2026-12-12';
const ON = 'https://www.ontario.ca/page/make-power-attorney';
const BC = 'https://www2.gov.bc.ca/gov/content/health/managing-your-health/incapacity-planning';
const ABP = 'https://www.alberta.ca/enduring-power-of-attorney';
const ABD = 'https://www.alberta.ca/personal-directive';
const SK = 'https://www.saskatchewan.ca/residents/justice-crime-and-the-law/power-of-attorney-guardianship-and-trusts/powers-of-attorney-for-adults';
const MBH = 'https://www.gov.mb.ca/health/livingwill.html';
const MBP = 'https://www.gov.mb.ca/publictrustee/pdf/power_of_attorney_guidebook.pdf';
const QC = 'https://www.quebec.ca/justice-et-etat-civil/protection-legale/mandat-de-protection';
const NB = 'https://laws.gnb.ca/en/document/cs/2019-c.30';
const NBG = 'https://www.gnb.ca/en/topic/health-wellness/manage-health-disease/dementia/legal-planning.html';
const NSPD = 'https://novascotia.ca/just/pda/';
const NSPA = 'https://nslegislature.ca/sites/default/files/legc/statutes/powers%20of%20attorney.pdf';
const PE = 'https://www.princeedwardisland.ca/sites/default/files/6665/P-16-1-Powers%20of%20Attorney%20and%20Personal%20Directives%20Act.pdf';
const NLE = 'https://www.assembly.nl.ca/legislation/sr/statutes/e11.htm';
const NLA = 'https://www.assembly.nl.ca/legislation/sr/statutes/a04-1.htm';
const YT = 'https://yukon.ca/en/enduring-power-of-attorney';
const YTD = 'https://yukon.ca/en/advance-directives';
const NTPD = 'https://www.hss.gov.nt.ca/en/services/personal-directives';
const NTPOA = 'https://gnwt.ca/sites/default/files/documents/Test%20for%20Competency%20for%20a%20Power%20of%20Attorney.pdf';
const NU = 'https://www.nunavutlegislation.ca/en/file-download/download/public/275';
const NUHTML = 'https://www.nunavutlegislation.ca/en/consolidated-law/powers-attorney-act-consolidation';
const QCH = 'https://www.quebec.ca/justice-et-etat-civil/protection-legale/mandat-de-protection/faire-homologuer-mandat-de-protection';
const AUT = 'https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/aut-01.html';
const HOW = 'https://www.canada.ca/en/revenue-agency/services/tax/representative-authorization/how.html';

const disclaimer = `General education, not legal, tax or estate advice. Document names and limits were read on the provincial, territorial and Canada Revenue Agency pages listed under Sources on December 12, 2026. A power of attorney is provincial. The table does not add a name a government page did not print. The Nunavut consolidation says on its own page that it is not up to date. A bank form, a will and a CRA authorization are separate documents. Use a lawyer or notary in your province for the document you sign.`;

const content = `<div class="container">

    <div class="hook">
        A power of attorney that works in one province can be the wrong document next door. <span class="highlight">Property authority and personal-care authority are not the same paper, and most provinces do not use the same name for either.</span> This guide in our <a href="/category/retirement/estate-legacy/">estate and legacy hub</a> is the name each government prints, what that document cannot do, and how a provincial document differs from a CRA authorization. It is not a will, and it is not the job that starts after death.
    </div>

    <p>There is no national power of attorney. Ontario uses a power of attorney for property and a separate one for personal care. British Columbia uses an enduring power of attorney for finances and a representation agreement for personal and health care. Quebec uses one mandat de protection for the person and their property, and it takes effect only after a court homologation.</p>

    <div class="callout">
        <strong>Key takeaways:</strong>
        <ul>
            <li>Match the document to the decision. Money and health care are split in most provinces. Quebec's mandat de protection can cover both, and only after homologation.</li>
            <li>A power of attorney is for life. Death is the executor's file, not the attorney's.</li>
            <li>Form AUT-01 gives a representative offline access to a CRA account. The CRA's own instructions say it does not give online access.</li>
        </ul>
    </div>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#names">What does each province call the document?</a></li>
            <li><a href="#property">What can a property document not do?</a></li>
            <li><a href="#care">What can a personal-care document not do?</a></li>
            <li><a href="#banks">Do banks and the CRA accept the provincial document?</a></li>
            <li><a href="#death">What happens at death?</a></li>
            <li><a href="#faq">FAQ</a></li>
        </ul>
    </nav>

    <h2 id="names">What does each province call the document?</h2>
    <p>Use the name on that government's page, not a national label. The table is the set of names read for this article. Where a personal-care name was not on the property statute that was opened, the cell says so instead of borrowing the neighbouring province's word.</p>

    <p data-info-gain>The 13 government sources do not share one title. Ontario prints two powers of attorney, British Columbia prints an enduring power of attorney and a representation agreement, and Quebec prints one mandat de protection that covers the person and their property and starts only after homologation.</p>

    <div class="table-wrapper">
        <table>
            <caption>Document names on each government page reviewed for this article. Personal care means health and personal decisions. Property means money and financial affairs.</caption>
            <thead>
                <tr><th>Place</th><th>Property document</th><th>Personal-care document</th><th>Where it is printed</th></tr>
            </thead>
            <tbody>
                <tr><td>Ontario</td><td>Power of attorney for property. It can act immediately unless the document says it starts only if you become mentally incapable. You must be at least 18.</td><td>Power of attorney for personal care: health care, housing, meals and clothing. You must be at least 16.</td><td><a href="${ON}">Ontario: Make a power of attorney</a>. The page's update line is October 14, 2025.</td></tr>
                <tr><td>British Columbia</td><td>Enduring power of attorney for financial affairs. The standard form is optional and appoints one attorney at a time.</td><td>Representation agreement. Section 9 is personal care or health care. Section 7 can also cover routine financial affairs. An advance directive is a written consent or refusal, not a person you appoint.</td><td><a href="${BC}">British Columbia: Incapacity planning</a>. The page says it was last updated on June 19, 2026.</td></tr>
                <tr><td>Alberta</td><td>Enduring power of attorney under the Powers of Attorney Act. There is no regulated form. It ends when you die.</td><td>Personal directive. The person you name is an agent. It is for personal matters that are not financial, and it takes effect only if you lack capacity.</td><td><a href="${ABP}">Alberta: Enduring power of attorney</a> and <a href="${ABD}">Alberta: Personal directive</a>. Both say age 18.</td></tr>
                <tr><td>Saskatchewan</td><td>Enduring power of attorney appointing a property attorney (Form B), or both (Form C).</td><td>Enduring power of attorney appointing a personal attorney (Form A), or both (Form C). The grantor must be at least 18 and mentally competent.</td><td><a href="${SK}">Saskatchewan: Powers of attorney for adults</a>.</td></tr>
                <tr><td>Manitoba</td><td>Enduring power of attorney. The Public Guardian and Trustee's guidebook says a power of attorney covers financial affairs and not personal decisions. There is no required form.</td><td>Health care directive. You may name a proxy for medical decisions. Any signed and dated paper with the same information may be used. A proxy cannot consent to medical assistance in dying.</td><td><a href="${MBP}">Manitoba: enduring power of attorney guidebook</a> and <a href="${MBH}">Manitoba: Health care directive</a>.</td></tr>
                <tr><td>Quebec</td><td colspan="2">One document, the mandat de protection (the page also calls it a mandat en cas d'inaptitude). It names who will look after you and your property if you become incapable. It takes effect through <a href="${QCH}">homologation by a court</a>, and it has no effect until that step.</td><td><a href="${QC}">Quebec: Mandat de protection</a>. The page's update line is 23 février 2023.</td></tr>
                <tr><td>New Brunswick</td><td>Attorney for property, in an enduring power of attorney. The attorney may act when you lack capacity, or regardless of capacity. A lawyer's written statement is required when a property attorney is appointed.</td><td>Attorney for personal care, in the same Act, and it may be the same document. That attorney acts only when you lack capacity. Two adult witnesses are enough if only personal care is appointed.</td><td><a href="${NB}">New Brunswick: Enduring Powers of Attorney Act</a> and <a href="${NBG}">New Brunswick: Legal planning</a>.</td></tr>
                <tr><td>Nova Scotia</td><td>Enduring power of attorney. The Act defines it as authority over property and finances that continues after the donor is incapacitated. The donor must be the age of majority.</td><td>Personal directive. It names a substitute decision-maker, or sets out instructions, for personal care if you cannot decide. Personal care on that page includes health care, nutrition, shelter, clothing and safety.</td><td><a href="${NSPA}">Nova Scotia: Powers of Attorney Act</a> and <a href="${NSPD}">Nova Scotia: Personal directives</a>.</td></tr>
                <tr><td>Prince Edward Island</td><td>Power of attorney, including an enduring power of attorney, for financial matters. An adult is a person 18 or older. A prescribed form is not mandatory.</td><td>Personal directive. The person named is an agent for personal matters. The same Act allows the two documents to be combined.</td><td><a href="${PE}">Prince Edward Island: Powers of Attorney and Personal Directives Act</a>. The consolidation says it is current to March 30, 2026 and is not the official print.</td></tr>
                <tr><td>Newfoundland and Labrador</td><td>Enduring power of attorney for management of the donor's estate. The attorney must be 19 or older. It is not ended only because the donor later loses capacity.</td><td>Advance health care directive. It can give instructions, name a substitute decision-maker who is at least 19, or both. It takes effect when the maker can no longer make and communicate health-care decisions.</td><td><a href="${NLE}">Enduring Powers of Attorney Act</a> and <a href="${NLA}">Advance Health Care Directives Act</a>.</td></tr>
                <tr><td>Yukon</td><td>Enduring power of attorney for money and property, used only while you are alive. Yukon.ca says you should have one if you are over 19 and mentally capable. It stops when you die.</td><td>Advance directive under the Care Consent Act. It can name a proxy for health care, admission to a care facility and personal support. The proxy cannot make financial decisions, and cannot request medical assistance in dying.</td><td><a href="${YT}">Yukon: Enduring power of attorney</a>, updated March 30, 2026, and <a href="${YTD}">Yukon: Advance directives</a>, updated April 10, 2026.</td></tr>
                <tr><td>Northwest Territories</td><td>Springing or enduring power of attorney under the Powers of Attorney Act. The justice department's competency note says the attorney may deal with property as the donor could, except make a will.</td><td>Personal directive. Anyone 19 or older may make one. It is not a will or a power of attorney. It cannot include a financial decision, anything illegal, or instructions after death. The page says that site is no longer being updated. Those sentences are still printed on it.</td><td><a href="${NTPOA}">Northwest Territories: competency test for a power of attorney</a> and <a href="${NTPD}">Northwest Territories: Personal directives</a>.</td></tr>
                <tr><td>Nunavut</td><td>Enduring or springing power of attorney under the Powers of Attorney Act. The donor must be 19. The consolidation says the attorney may deal with property as the donor could, except make or amend a will.</td><td>Not printed on that consolidation. A personal-care name is not stated here.</td><td><a href="${NU}">Nunavut: Powers of Attorney Act download</a>. The download says it is current to February 17, 2013. The <a href="${NUHTML}">consolidation page</a> says that text is not up to date.</td></tr>
            </tbody>
        </table>
    </div>

    <h2 id="property">What can a property document not do?</h2>
    <p>It cannot do the personal-care job, except where the statute you are reading puts both in one document. Manitoba's guidebook says a power of attorney deals with financial affairs and not personal decisions. Alberta's personal-directive page is the mirror: personal matters that are not financial. The Northwest Territories personal-directive page says a financial decision does not belong in that directive. Yukon's advance-directive page says the proxy cannot make financial decisions, and the enduring power of attorney page says that document is how you appoint someone for money.</p>
    <p>It cannot make a will where the statute says so. The Northwest Territories competency note and the Nunavut consolidation both say the attorney can do, for property, what the donor could do, except make a will. Nunavut adds "or amend a will." Those sentences are not printed on the Ontario, British Columbia or Alberta pages read for this article, so they are not stated as a national rule.</p>
    <p>It is not authority after death. Alberta says an enduring power of attorney lasts until you die, you revoke it while capable, a court cancels it, a trusteeship order is granted, or the attorney dies or loses capacity with no alternate. Yukon says an enduring power of attorney stops when you die and does not take the place of a will. New Brunswick's legal-planning page treats the will as the document for property after death. The person who files the final return is the <a href="/blog/executor-duties-canada/">executor</a>, not the attorney.</p>
    <p>Signing does not always mean the attorney can act today. Ontario says a property attorney can act immediately unless you say they may act only if you are mentally incapable. Saskatchewan calls the version that waits for a date or an event, including incapacity, a contingent enduring power of attorney. Alberta can start when signed, on a date, or when an event happens. If the Alberta document uses loss of capacity and does not name who declares it, two medical practitioners must make the written declaration. New Brunswick lets a property attorney act either when you lack capacity or regardless of capacity. A personal-care attorney in that Act acts only when you lack capacity.</p>

    <h2 id="care">What can a personal-care document not do?</h2>
    <p>It cannot move the money, unless the property statute is the one you signed. British Columbia's section 7 representation agreement is the exception printed on that page: it can include routine management of financial affairs as well as personal care, health care and legal services. Section 9 is personal care or health care, not that routine financial list. An advance directive in British Columbia gives or refuses consent to health care. It does not, on that page, appoint the representative. That appointment is the representation agreement.</p>
    <p>New Brunswick is just as sharp about a health care directive. The legal-planning page says a health care directive does not give someone the legal right to make decisions for you. Naming an attorney for personal care in the enduring power of attorney does. The directive is guidance for that attorney or for health-care providers.</p>
    <p>A proxy is not a blank cheque for every medical act. Manitoba's health-care-directive page says a proxy cannot consent to medical assistance in dying. Yukon's advance-directive page says the same limit, and adds that you cannot write medical assistance in dying into the directive. Those two sentences are those two pages. They are not copied onto a province that did not print them.</p>
    <p>Quebec does not split the job into two everyday titles. The mandat de protection page says the document expresses your wishes and names who will look after you and your property. The homologation page says you go to court to bring it into force, and that the mandat has no effect until it is homologated. A witness mandate and a notarial mandate are both on the making page linked from the hub. The court step is still required.</p>

    <h2 id="banks">Do banks and the CRA accept the provincial document?</h2>
    <p>A bank's own form is a different signature, and only one province's page in this set says so in those words. <a href="${ON}">Ontario</a> says to talk to a lawyer if you have given someone power of attorney over your bank accounts through your bank, or you are considering it. The same page says the land registration system does not accept a power of attorney that contains personal information such as government identification, bank accounts, a passport or a birth certificate. Saskatchewan says a corporate attorney, and it gives a financial institution as the example, must disclose its fees in writing before you sign. Neither page is a national banking rule. If your province's page does not mention a bank form, this article does not invent one.</p>
    <p>The CRA does not treat the provincial document as its access pass. <a href="${HOW}">Authorize a representative</a> says Form AUT-01, Authorize a Representative for Offline Access, is how you allow phone, mail, fax and in-person access, that you sign a separate form for each representative, and that you send it to the tax centre within six months of the date it is signed. The same page says this does not provide online access. Online access is the sign-in path, not AUT-01. The <a href="${AUT}">AUT-01 form page</a> offers the fillable PDF named aut-01-fill-25e.pdf. For an estate after death, the executor's route is Represent a Client, which the <a href="/blog/cra-my-account-guide/">CRA My Account guide</a> separates from a living person's sign-in, and which the <a href="/blog/executor-duties-canada/">executor checklist</a> walks through. Those live instructions do not describe Form RC59.</p>

    <h2 id="death">What happens at death?</h2>
    <p>The attorney's authority stops, and the will's person starts. That is why a power of attorney and a will are paired in our <a href="/blog/estate-planning-wills-poa/">wills and powers of attorney guide</a> and then split: this page is the lifetime document, and the <a href="/blog/executor-duties-canada/">executor checklist</a> is the filing calendar after death. A beneficiary designation on an RRSP is neither document. It is the <a href="/blog/rrsp-at-death-canada/">RRSP and RRIF at death</a> page. The court fee to confirm the will is <a href="/blog/probate-fees-by-province-canada/">probate fees by province</a>. Digital logins the attorney could use in life, and the executor needs after death, are <a href="/blog/retirement-legacy-digital-assets/">digital assets</a>.</p>
    <p>Choosing the person is still personal. Ontario says the attorney does not have to be a lawyer, that family, including a spouse, cannot automatically step in to make financial decisions without the document, and that the Office of the Public Guardian and Trustee is a last resort. Alberta says that without an enduring power of attorney someone may have to go to court to become a trustee. None of those pages picks the person for you.</p>

    <h2 id="faq">Frequently asked questions</h2>
    <h3>Is a continuing power of attorney the same as an enduring power of attorney?</h3>
    <p>Only if that province uses the word. Ontario's make-a-power-of-attorney page says "power of attorney for property" and "power of attorney for personal care." It does not use "enduring" or "continuing" on that page. Alberta, Saskatchewan, British Columbia, Manitoba, New Brunswick, Nova Scotia, Yukon and the territorial property statutes use enduring. Prince Edward Island defines an enduring power of attorney as one that survives incapacity or that starts at incapacity. Use the word on your own province's page.</p>
    <h3>Can one document cover both money and health care?</h3>
    <p>In some places, yes, and the statute says when. Saskatchewan Form C appoints a personal attorney and a property attorney together. New Brunswick allows both appointments in a single enduring power of attorney. Prince Edward Island's Act allows a power of attorney and a personal directive to be combined. Quebec uses the mandat de protection for both. Ontario's page presents them as two types. Do not staple one province's pair onto another.</p>
    <h3>Does a power of attorney let the attorney make a will?</h3>
    <p>Not where the statute says the attorney cannot. The Northwest Territories competency note and the Nunavut consolidation both exclude making a will. Nunavut also excludes amending a will. Other provinces' pages in this set do not print that sentence, so it is not stated for them here.</p>
    <h3>Does the provincial document log the attorney in to the CRA?</h3>
    <p>No. Offline access is Form AUT-01, and the CRA says that form does not provide online access. Online access is a separate sign-in. The instructions read for this article do not describe Form RC59.</p>
    <h3>What if the province is Nunavut and a personal-care document is needed?</h3>
    <p>The Powers of Attorney Act download reviewed for this article does not name one. That download says it is current to February 17, 2013. The consolidation page says that text is not up to date. A personal-care name is not invented here to fill the cell.</p>

    <h2>Sources</h2>
    <ul>
        <li><a href="${ON}">Ontario: Make a power of attorney</a>, reviewed December 12, 2026</li>
        <li><a href="${BC}">British Columbia: Incapacity planning</a>, reviewed December 12, 2026</li>
        <li><a href="${ABP}">Alberta: Enduring power of attorney</a>, reviewed December 12, 2026</li>
        <li><a href="${ABD}">Alberta: Personal directive</a>, reviewed December 12, 2026</li>
        <li><a href="${SK}">Saskatchewan: Powers of attorney for adults</a>, reviewed December 12, 2026</li>
        <li><a href="${MBP}">Manitoba Public Guardian and Trustee: enduring power of attorney guidebook</a>, reviewed December 12, 2026</li>
        <li><a href="${MBH}">Manitoba: Health care directive</a>, reviewed December 12, 2026</li>
        <li><a href="${QC}">Quebec: Mandat de protection</a>, reviewed December 12, 2026</li>
        <li><a href="${QCH}">Quebec: Faire homologuer un mandat de protection</a>, reviewed December 12, 2026</li>
        <li><a href="${NB}">New Brunswick: Enduring Powers of Attorney Act, SNB 2019, c. 30</a>, reviewed December 12, 2026</li>
        <li><a href="${NBG}">New Brunswick: Legal planning</a>, reviewed December 12, 2026</li>
        <li><a href="${NSPA}">Nova Scotia: Powers of Attorney Act (PDF)</a>, reviewed December 12, 2026</li>
        <li><a href="${NSPD}">Nova Scotia: Personal directives</a>, reviewed December 12, 2026</li>
        <li><a href="${PE}">Prince Edward Island: Powers of Attorney and Personal Directives Act (consolidation PDF)</a>, reviewed December 12, 2026</li>
        <li><a href="${NLE}">Newfoundland and Labrador: Enduring Powers of Attorney Act</a>, reviewed December 12, 2026</li>
        <li><a href="${NLA}">Newfoundland and Labrador: Advance Health Care Directives Act</a>, reviewed December 12, 2026</li>
        <li><a href="${YT}">Yukon: Enduring power of attorney</a>, reviewed December 12, 2026</li>
        <li><a href="${YTD}">Yukon: Advance directives</a>, reviewed December 12, 2026</li>
        <li><a href="${NTPOA}">Northwest Territories: Test for competency for a power of attorney (PDF)</a>, reviewed December 12, 2026</li>
        <li><a href="${NTPD}">Northwest Territories: Personal directives</a>, reviewed December 12, 2026</li>
        <li><a href="${NU}">Nunavut: Powers of Attorney Act, consolidation download</a>, reviewed December 12, 2026</li>
        <li><a href="${NUHTML}">Nunavut: Powers of Attorney Act, consolidation page</a>, reviewed December 12, 2026</li>
        <li><a href="${HOW}">Canada Revenue Agency: Authorize a representative, how to give authorization</a>, reviewed December 12, 2026</li>
        <li><a href="${AUT}">Canada Revenue Agency: Form AUT-01, Authorize a Representative for Offline Access</a>, reviewed December 12, 2026</li>
    </ul>

    <h2>Related reading</h2>
    <ul>
        <li><a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> — why the documents exist, before the provincial names.</li>
        <li><a href="/blog/executor-duties-canada/">Executor duties</a> — the job that starts when the power of attorney stops.</li>
        <li><a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a> — the court certificate after death.</li>
        <li><a href="/blog/rrsp-at-death-canada/">RRSP or RRIF at death</a> — a beneficiary form, not a power of attorney.</li>
        <li><a href="/blog/retirement-legacy-digital-assets/">Digital assets</a> — logins the attorney and later the executor may need.</li>
        <li><a href="/blog/cra-my-account-guide/">CRA My Account</a> — a living person's sign-in, not Form AUT-01.</li>
        <li><a href="/blog/tax-efficient-wealth-transfer/">Tax-efficient wealth transfer</a> — what the will and the designations are trying to do.</li>
    </ul>

    <div class="cta-section">
        <p><strong>The document is one decision. The retirement plan is the rest.</strong></p>
        <p>The Canadian Retirement Guide covers what you leave, CPP and OAS, and the accounts a power of attorney or an executor will have to find. $29 CAD.</p>
        <a href="/ebooks/retirement-guide/" class="cta-button">See the Retirement Guide</a>
    </div>

    <p><strong>Related:</strong> <a href="/blog/estate-planning-wills-poa/">Wills and powers of attorney</a> &middot; <a href="/blog/executor-duties-canada/">Executor duties in Canada</a> &middot; <a href="/blog/probate-fees-by-province-canada/">Probate fees by province</a> &middot; <a href="/blog/rrsp-at-death-canada/">What happens to an RRSP or RRIF at death</a></p>

    <h2>More banking and debt guides</h2>
    <ul data-batch-links="2027-01-02">
        <li><a href="/blog/joint-bank-accounts-canada/">Joint Bank Accounts in Canada: Rules, Risks and Shared Costs</a></li>
    </ul>

    ${batchFooter(D, 'Retirement', disclaimer)}

</div>`;

export const powerOfAttorneyCanadaGuidePost = batchPost({
  date: D,
  category: 'Retirement',
  categorySlug: 'retirement',
  subcategory: 'estate-legacy',
  slug: 'power-of-attorney-canada-guide',
  title: 'Power of Attorney in Canada: Property vs Personal Care by Province',
  excerpt:
    'What each province and territory calls a power of attorney for property and for personal care, what those documents cannot do, and how that differs from CRA Form AUT-01.',
  content,
});
