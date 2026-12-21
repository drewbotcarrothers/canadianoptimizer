import { batchFooter, batchPost } from './types';

const D = '2026-12-21';
const GC = 'https://travel.gc.ca/travelling/documents/travel-insurance';
const GCS = 'https://travel.gc.ca/travelling/safe-travel-planner/travel-insurance';
const FAQ = 'https://travel.gc.ca/travelling/advisories/faq';
const FACT = 'https://travel.gc.ca/travelling/publications/insurance-factsheet';

const disclaimer = `General education, not insurance, legal or immigration advice. Coverage descriptions, eligibility rules, deadlines and compensation amounts are from the Government of Canada, IRCC and Canadian Transportation Agency pages cited in Sources, read December 21, 2026. Policy terms differ between insurers, and labelled examples use illustration amounts. Read your policy and confirm current rules with the insurer or the responsible agency before relying on them.`;

const content = `<div class="hook">
    A trip can fall apart before you leave, or halfway through it, and the insurance that pays depends on which happened. <span class="highlight">Trip cancellation covers a trip you cancel before it starts; trip interruption covers a trip you have to cut short after you leave.</span> Knowing the difference tells you which coverage to buy, and when. This guide is part of the <a href="/category/insurance/travel-insurance/">travel insurance hub</a>.</div>

<p>Trip cancellation insurance applies only when you cancel your trip before it starts, while trip interruption insurance covers situations that make you cancel part of your trip once you have departed and reimburses the unused portion if you must return early because of an unforeseen incident, according to the Government of Canada's <a href="${GC}">trip interruption and travel health insurance page</a>. They are separate from travel health insurance, which pays for medical care abroad.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Trip cancellation applies only before departure; trip interruption applies once the trip has started.</li>
        <li>Travel health insurance is a third product, and the Government of Canada says a policy should always cover medical evacuation, pre-existing conditions and repatriation in case of death.</li>
        <li>Coverage can be bought from an insurer, travel agent, broker, employer plan, credit card company or bank, but the terms differ, so read them before you leave.</li>
        <li>A level 3 or 4 travel advisory (avoid non-essential travel or avoid all travel) can affect trip cancellation refunds and claims.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#difference">What is the difference between trip cancellation and trip interruption?</a></li>
        <li><a href="#medical">How is travel health insurance different?</a></li>
        <li><a href="#where">Where can you buy trip cancellation and interruption coverage?</a></li>
        <li><a href="#advisory">How do travel advisories affect trip cancellation?</a></li>
        <li><a href="#terms">What should you check in the policy terms?</a></li>
        <li><a href="#example">Labelled example: a trip that goes wrong twice</a></li>
        <li><a href="#mistakes">Common mistakes</a></li>
        <li><a href="#checklist">Checklist before you book and before you leave</a></li>
        <li><a href="#faq">Frequently asked questions</a></li>
    </ul>
</nav>

<h2 id="difference">What is the difference between trip cancellation and trip interruption?</h2>
<p>The difference is timing. Trip cancellation coverage applies only when you cancel your trip before it starts. Trip interruption insurance covers situations that lead you to cancel a part of your trip once you have departed, and it reimburses the unused portion of your trip if you must return early due to an unforeseen incident.</p>
<p>That timing decides which claim you would make. If a family emergency stops you from boarding, the question is cancellation. If the same emergency calls you home on day four of a ten-day trip, the question is interruption, and the unused days are what the coverage addresses. The Government of Canada describes trip interruption as different from medical travel insurance, so a policy that pays hospital bills does not automatically pay for the unused part of a trip.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 21, 2026 side-by-side of trip cancellation, trip interruption and travel health insurance built only from the Government of Canada's own wording, with a labelled timeline showing which coverage answers at each point of a trip and the advisory levels that can change the outcome.</div>

<div class="table-wrapper">
    <table>
        <caption>Three kinds of travel coverage, from the Government of Canada pages read December 21, 2026.</caption>
        <thead>
            <tr><th>Coverage</th><th>When it applies</th><th>What the government page says it does</th></tr>
        </thead>
        <tbody>
            <tr><td>Trip cancellation</td><td>Before the trip starts</td><td>Applies only when you cancel your trip before it starts</td></tr>
            <tr class="highlight-row"><td>Trip interruption</td><td>After departure</td><td>Reimburses the unused portion of your trip if you must return early due to an unforeseen incident</td></tr>
            <tr><td>Travel health insurance</td><td>During the trip</td><td>Covers medical emergencies abroad; should always cover medical evacuation, pre-existing conditions and repatriation in case of death</td></tr>
        </tbody>
    </table>
</div>

<h2 id="medical">How is travel health insurance different?</h2>
<p>Travel health insurance deals with medical emergencies abroad, not with cancelled plans. The Government of Canada says your provincial or territorial health plan may cover none, or only a small part, of the costs of medical care abroad, including a medical evacuation if needed, and that it will never pay your bills up front. It also says the Government of Canada will not pay your medical bills.</p>
<p>The same page says that, no matter where you are travelling, your travel health insurance policy should always cover three things:</p>
<ul>
    <li><strong>Medical evacuation:</strong> evacuation to Canada or to the nearest place with medical care, and the costs of a medical escort to travel with you to your destination.</li>
    <li><strong>Pre-existing medical conditions:</strong> get a written agreement that the policy covers your pre-existing condition, or a claim could be found "null and void" under a pre-existing condition clause. The stability clause requires no changes to your condition and no new conditions, symptoms or medications during the stability period before your trip.</li>
    <li><strong>Repatriation in case of death:</strong> preparation and return of remains, local cremation or burial outside Canada, and additional expenses if someone needs to travel to identify the body.</li>
</ul>
<p>The provincial side of that gap is covered in <a href="/blog/travel-medical-insurance-canada/">travel medical insurance in Canada</a> and, for long winter stays, in <a href="/blog/snowbird-health-coverage-absence-rules-canada/">snowbird health coverage rules</a>. The practical point for trip coverage is that a package can bundle health, cancellation and interruption, but each part answers a different event, so check that each one is actually included.</p>

<h2 id="where">Where can you buy trip cancellation and interruption coverage?</h2>
<p>You can buy trip interruption and travel health insurance directly from an insurance company or through a travel agent, an insurance broker, an employer's insurance provider, a credit card company or a bank. Each channel can attach its own conditions, limits and exclusions, which is why the government page tells travellers to verify the terms, conditions, limitations, exclusions and requirements of the policy before leaving Canada.</p>
<p>Credit card coverage is its own subject, including trip length limits and who must be charged to the card; see <a href="/blog/credit-card-travel-insurance-canada/">credit card travel insurance</a>. If you rely on a card, confirm in writing whether it includes trip cancellation, trip interruption, or only medical coverage.</p>

<h2 id="advisory">How do travel advisories affect trip cancellation?</h2>
<p>Travel advisories can change what an insurer pays. The Government of Canada says travel insurance providers rely on the government's risk levels when determining their trip cancellation refund policies, and that if a level 3 or 4 Travel Advisory (avoid non-essential travel or avoid all travel) or Travel Health Notice is issued for a destination, it may affect the products and coverage offered. For example, providers may decide not to pay medical claims or cover trip cancellation fees for clients who booked their trip after, or decided to travel despite, the recommendation to avoid non-essential or all travel.</p>
<p>Timing matters here. The advisories FAQ notes that if an "Avoid non-essential travel" or "Avoid all travel" advisory is already in place when you book your trip, your insurance coverage may be limited or denied. Check the advisory for your destination before you book and again before you buy coverage; the four risk levels are explained in <a href="/blog/travel-advisories-and-travel-insurance-canada/">travel advisories and travel insurance</a>.</p>

<h2 id="terms">What should you check in the policy terms?</h2>
<p>It is your responsibility to know and understand the terms of your insurance policy, and the information you provide must be accurate and complete. If you have questions, the Government of Canada suggests contacting the insurance company and asking it to send a written explanation.</p>
<ul>
    <li><strong>Which events count:</strong> ask which reasons for cancelling before departure, and which reasons for returning early, are covered, and get the answer in writing.</li>
    <li><strong>Deadlines:</strong> ask by when you must tell the insurer about a cancellation or interruption.</li>
    <li><strong>Health questions:</strong> answer medical questionnaires accurately, because pre-existing condition clauses can make a claim "null and void".</li>
    <li><strong>Advisories:</strong> ask how a change in the advisory level for your destination affects cancellation coverage.</li>
    <li><strong>Documents:</strong> carry your insurance information with you and leave a copy with a friend or relative at home.</li>
</ul>

<h2 id="example">Labelled example: a trip that goes wrong twice</h2>
<p><em>Labelled example with illustration amounts, not a real claim.</em> Suppose a traveller books a 10-day trip. In one version, a covered emergency happens 3 days before departure and the traveller cancels. That is a trip cancellation question, because the trip has not started. In the other version, the traveller leaves, and on day 4 a covered emergency forces an early return, leaving 6 unused days. That is a trip interruption question, and the unused portion is what interruption coverage reimburses. The same emergency can therefore lead to different coverage depending only on whether the trip had started.</p>
<div class="table-wrapper">
    <table>
        <caption>Labelled example timeline. Day counts are illustrations.</caption>
        <thead>
            <tr><th>When the problem happens</th><th>Coverage question</th></tr>
        </thead>
        <tbody>
            <tr><td>3 days before departure</td><td>Trip cancellation</td></tr>
            <tr><td>Day 4 of a 10-day trip, 6 days unused</td><td>Trip interruption</td></tr>
            <tr><td>Illness or injury during the trip</td><td>Travel health insurance</td></tr>
        </tbody>
    </table>
</div>

<h2 id="mistakes">Common mistakes</h2>
<ul>
    <li><strong>Assuming health coverage pays for unused bookings.</strong> Trip interruption is different from medical travel insurance.</li>
    <li><strong>Buying after an advisory is issued.</strong> Booking after a level 3 or 4 advisory can affect cancellation coverage.</li>
    <li><strong>Skipping the written confirmation for pre-existing conditions.</strong> Without it, a claim could be found "null and void".</li>
    <li><strong>Not reading exclusions.</strong> The government page tells travellers to verify terms, conditions, limitations and exclusions before leaving.</li>
</ul>

<h2 id="checklist">Checklist before you book and before you leave</h2>
<ol>
    <li>Check the travel advisory for every destination, including places you transit through.</li>
    <li>Confirm whether your coverage includes trip cancellation, trip interruption and travel health, separately.</li>
    <li>Get written confirmation about any pre-existing condition.</li>
    <li>Ask for written explanations of anything unclear in the policy.</li>
    <li>Carry your policy details and leave a copy at home.</li>
</ol>

<h2 id="health-change">What if your health changes after you book?</h2>
<p>A change in health can matter for both medical and trip coverage, and the government guidance focuses on pre-existing conditions. The Government of Canada says the agreement with the insurer must include a stability clause: to be covered for pre-existing medical conditions during a stability period, you must have no changes to your medical condition and no new medical conditions, symptoms or medications during the stability period before your trip. It also says the agreement should include a compassion clause, meaning that an inaccurate statement may not invalidate the entire policy, and a change-of-health clause.</p>
<p>So if something changes after you book, contact the insurer before you leave and ask how the change affects your coverage, including any trip cancellation coverage. Ask for the answer in writing. The stability rules themselves are explained in more detail in <a href="/blog/travel-medical-insurance-canada/">travel medical insurance in Canada</a>.</p>

<h2 id="medical-limits">What might travel health insurance not cover?</h2>
<p>When assessing a travel health plan, the Government of Canada's <a href="${GC}">trip interruption and travel health insurance page</a> suggests asking whether the plan covers medical treatment, and notes that travel health insurance rarely covers routine health checkups, non-emergency care or cosmetic surgery, and may not cover mental health disorders. It also suggests asking whether the plan covers drug or alcohol-related incidents, and whether it excludes activities such as mountaineering, skiing, scuba diving or extreme sports.</p>
<p>Other questions that page suggests: whether there is a deductible and how much it is, noting that plans with 100% coverage are more expensive but may save money in the long run; whether the plan offers continuous coverage for the length of your stay and after your return; whether it excludes or limits certain regions or countries; whether it is renewable from abroad and for the maximum period of stay; whether the company has a worldwide, 24-hour/7-day emergency contact number; and whether it pays bills or provides cash advances up front.</p>
<p>The government's <a href="${FACT}">Say Yes to Travel Insurance factsheet</a> adds that most policies do not automatically cover pregnancy-related conditions, and describes a traveller who was 34 weeks pregnant and faced a bill of $75,000 after her insurance provider would not pay medical or transfer costs. That case is the government's own illustration of why reading the policy before leaving matters.</p>

<h2 id="claims">What should you do if you need to make a claim?</h2>
<p>For medical treatment abroad, the Government of Canada says to get a detailed report and invoice from the doctor or hospital before leaving the country where you received treatment, because trying to get paperwork from thousands of kilometres away can be frustrating. It says to always submit the original receipts for medical services or prescriptions received abroad, and to keep a copy for your files.</p>
<p>For trip cancellation or interruption, keep records of the event that caused the cancellation and of the unused bookings, and contact the insurer promptly. If you need help while outside Canada, the government's <a href="${FACT}">travel insurance factsheet</a> says to call the nearest Canadian embassy or consulate for emergency assistance or reach the Emergency Watch and Response Centre 24/7.</p>

<h2 id="activities">Does what you do on the trip matter?</h2>
<p>It can. The Government of Canada suggests asking whether the plan excludes activities such as mountaineering, skiing, scuba diving or extreme sports. If you are driving, it says to make sure you have driver and vehicle coverage in case of an accident. If you are flying, it says to make sure you get insurance for trip interruption, lost luggage and document replacement. Flight disruptions have their own passenger rights, covered in <a href="/blog/flight-delay-cancellation-compensation-canada/">flight delay and cancellation compensation</a> and <a href="/blog/lost-delayed-baggage-compensation-canada/">baggage compensation</a>.</p>

<h2 id="living-abroad">Does travel insurance apply if you live or study abroad?</h2>
<p>Travel insurance is not intended to be used when you are living outside Canada for an extended period, or permanently. If you live abroad or plan to, the Government of Canada says to consider your insurance needs, because local laws may require medical insurance and you may have to include proof of it with a visa application. Students planning to study outside Canada should contact their educational institution or program administrator for advice on the coverage they need.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Does trip cancellation insurance cover a trip I cut short?</h3>
<p>No. Trip cancellation coverage applies only when you cancel your trip before it starts. Cutting a trip short after departure is a trip interruption question.</p>
<h3>Does travel health insurance reimburse unused trip costs?</h3>
<p>Not by itself. The Government of Canada describes trip interruption insurance as different from medical travel insurance, so check whether interruption coverage is included.</p>
<h3>Can a travel advisory affect a cancellation claim?</h3>
<p>Yes. Insurers rely on government risk levels for trip cancellation refund policies, and a level 3 or 4 advisory can lead providers not to cover trip cancellation fees for trips booked after the advisory.</p>
<h3>Where can I buy trip interruption insurance?</h3>
<p>Directly from an insurance company, or through a travel agent, an insurance broker, an employer's insurance provider, a credit card company or a bank.</p>
<h3>Will my province pay my medical bills abroad?</h3>
<p>Only partly, if at all. A provincial or territorial health plan may cover none, or only a small part, of medical care abroad and will never pay bills up front.</p>
<h3>Should I get policy answers in writing?</h3>
<p>Yes. The Government of Canada suggests asking the insurance company to send a written explanation, and recommends written agreement for pre-existing condition coverage.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${GC}">Government of Canada: Trip interruption and travel health insurance</a>, reviewed December 21, 2026</li>
    <li><a href="${GCS}">Government of Canada: Travel insurance (safe travel planner)</a>, reviewed December 21, 2026</li>
    <li><a href="${FAQ}">Government of Canada: Travel Advice and Advisories explained</a>, reviewed December 21, 2026</li>
    <li><a href="${FACT}">Government of Canada: Say Yes to Travel Insurance</a>, reviewed December 21, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/travel-medical-insurance-canada/">Travel medical insurance in Canada</a></li>
    <li><a href="/blog/snowbird-health-coverage-absence-rules-canada/">Snowbird health coverage rules</a></li>
    <li><a href="/blog/travel-advisories-and-travel-insurance-canada/">Travel advisories and travel insurance</a></li>
    <li><a href="/blog/credit-card-travel-insurance-canada/">Credit card travel insurance</a></li>
</ul>

<div class="cta-section">
    <p><strong>Trip coverage is one piece of protecting your money.</strong></p>
    <p>The Canadian Optimizer Insurance Guide explains how to compare coverage and avoid paying for protection you will not use.</p>
    <a href="/ebooks/insurance-guide/" class="cta-button">See the Insurance Guide</a>
</div>

<p><strong>Related:</strong> <a href="/blog/travel-medical-insurance-canada/">Travel medical insurance</a> &middot; <a href="/blog/super-visa-health-insurance-parents-grandparents-canada/">Super visa health insurance</a> &middot; <a href="/blog/flight-delay-cancellation-compensation-canada/">Flight delay and cancellation compensation</a> &middot; <a href="/blog/travel-advisories-and-travel-insurance-canada/">Travel advisories and travel insurance</a></p>

${batchFooter(D, 'Insurance', disclaimer)}

</div>`;

export const tripCancellationVsTripInterruptionInsuranceCanadaPost = batchPost({
  date: D,
  category: 'Insurance',
  categorySlug: 'insurance',
  subcategory: 'travel-insurance',
  slug: 'trip-cancellation-vs-trip-interruption-insurance-canada',
  title: 'Trip Cancellation vs Trip Interruption Insurance in Canada',
  excerpt:
    'Trip cancellation applies only before a trip starts, while trip interruption reimburses the unused portion if you must return early. How the two differ from travel health insurance, and how advisories affect claims.',
  content,
});
