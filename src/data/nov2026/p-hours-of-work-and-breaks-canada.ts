import { batchFooter, batchPost } from './types';

const D = '2026-12-20';
const HUB = '/category/earning-more/career-employment-rights/';
const ON = 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/hours-work';
const FED = 'https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/work-hours.html';
const BC = 'https://www2.gov.bc.ca/gov/content/employment-business/employment-standards-advice/employment-standards/hours';
const AB = 'https://www.alberta.ca/hours-work-rest';

const disclaimer = `General education, not legal or employment advice. Day counts, hour limits, breaks, pay and eligibility rules are from the official Ontario, federal, British Columbia and Alberta employment standards pages cited in Sources, read December 20, 2026. Only the jurisdictions whose pages were read are compared. Labelled examples use the guides' own figures or arithmetic shown on the page, and are not a ruling on any workplace. A contract or collective agreement can give more than the minimum. Check the rules that apply to your job, or contact the employment standards office, before relying on them.`;

const content = `<div class="container">

<div class="hook">
    A schedule can be legal on hours and still break the rules on breaks, rest or notice. <span class="highlight">Ontario, British Columbia, Alberta and federally regulated workplaces each set their own daily limits, meal breaks and rest periods.</span> The rules sit in the <a href="${HUB}">employment standards and rights hub</a>.
</div>

<p>Hours of work rules decide how long an employer can require you to work, when you get a meal break, and how much rest you get between shifts and each week. In Ontario, most employees are capped at 8 hours a day, or the established regular workday if longer, and 48 hours a week, unless they agree in writing or electronically to more. British Columbia, Alberta and federal workplaces use different limits.</p>

<div class="callout">
    <strong>Key takeaways:</strong>
    <ul>
        <li>Ontario: 8 hours a day (or the longer regular workday) and 48 hours a week, exceedable only by electronic or written agreement. At least 11 consecutive hours off each day, 8 hours between shifts, and 24 consecutive hours off each work week or 48 in two consecutive weeks.</li>
        <li>Federal: standard hours are 8 a day and 40 a week, the weekly maximum is 48, and schedules must be given in writing at least 96 hours before the first day of the schedule.</li>
        <li>British Columbia: standard hours are 8 a day and 40 a week, at least 32 hours in a row free from work each week, and a split shift must be completed within a 12-hour period.</li>
        <li>Alberta: work must be confined within 12 consecutive hours a day, with one 30-minute break on shifts over 5 and under 10 hours, and two 30-minute breaks on shifts of 10 hours or more.</li>
        <li>Ontario, British Columbia and federal rules require a 30-minute eating period or break after no more than 5 hours in a row. Coffee breaks are not required in Ontario or British Columbia.</li>
    </ul>
</div>

<nav aria-label="On this page">
    <ul>
        <li><a href="#limits">Daily and weekly limits</a></li>
        <li><a href="#agree">Agreeing to longer hours</a></li>
        <li><a href="#meals">Meal breaks</a></li>
        <li><a href="#rest">Rest between shifts and each week</a></li>
        <li><a href="#worktime">What counts as work time</a></li>
        <li><a href="#schedule">Schedule notice and shift changes</a></li>
        <li><a href="#example">A labelled week</a></li>
        <li><a href="#faq">FAQ</a></li>
    </ul>
</nav>

<h2 id="limits">What are the daily and weekly limits on hours of work?</h2>
<p>The limit depends on the law that covers the workplace, and the four sets of rules read on December 20, 2026 do not match.</p>
<div class="table-wrapper">
    <table>
        <caption>Hours, breaks and rest read December 20, 2026 on the Ontario, federal, British Columbia and Alberta employment standards pages.</caption>
        <thead>
            <tr><th>Rule</th><th>Ontario</th><th>Federal</th><th>British Columbia</th><th>Alberta</th></tr>
        </thead>
        <tbody>
            <tr class="highlight-row"><td>Daily limit</td><td>8 hours, or the established regular workday if longer</td><td>Standard hours 8 in a day</td><td>Standard hours 8 in a day</td><td>Work confined within 12 consecutive hours</td></tr>
            <tr><td>Weekly limit</td><td>48 hours</td><td>Standard hours 40; maximum 48</td><td>Standard hours 40</td><td>No weekly hour cap stated on the hours page read</td></tr>
            <tr><td>Meal break</td><td>30 minutes after no more than 5 hours in a row</td><td>Unpaid break of at least 30 minutes every 5 consecutive hours</td><td>30-minute unpaid meal break after more than 5 hours in a row</td><td>One 30-minute break on shifts over 5 and under 10 hours; two on shifts of 10 hours or more</td></tr>
            <tr><td>Rest between shifts</td><td>At least 8 hours, unless both shifts total 13 hours or less</td><td>At least 8 consecutive hours</td><td>At least 8 hours off between shifts</td><td>At least 8 hours rest between shifts</td></tr>
            <tr><td>Weekly rest</td><td>24 consecutive hours each work week, or 48 in two consecutive weeks</td><td>One full day of rest each week</td><td>At least 32 hours in a row free from work each week</td><td>At least 1 day of rest each work week</td></tr>
        </tbody>
    </table>
</div>
<p>Ontario's daily limit is not a flat 8 hours. If your established regular workday is longer than 8 hours, that longer day is the daily maximum. The weekly maximum of 48 hours can be exceeded only with an electronic or written agreement. Agreeing to extra hours does not remove the duty to pay <a href="/blog/overtime-pay-rules-canada/">overtime pay</a> where overtime hours are worked.</p>
<p>Federally, standard hours and maximum hours are separate ideas. Standard hours are 8 in a day and 40 in a week, and hours beyond them are overtime. The maximum is 48 hours in a week in most cases. During a week with one or more general holidays, standard hours are reduced by 8 hours for each holiday. Managers, superintendents, employees who exercise management functions, and members of the architectural, dental, engineering, legal and medical professions are outside the hours-of-work division.</p>
<p>British Columbia sets standard work hours at 8 in a day and 40 in a week, with the week running Sunday to Saturday. Employees can be required to work overtime, and those who work more than 8 hours in a day or 40 hours in a week must be paid time-and-a-half or double-time for the overtime hours.</p>
<p>Alberta does not use an 8-hour daily standard on its hours page. It says an employee may work a maximum of 12 hours a day unless an exception occurs, and that work must be confined within a period of 12 consecutive hours per day unless an accident occurs, urgent work is required, other unforeseeable or unpreventable circumstances arise, or a variance authorizes longer hours.</p>
<div class="did-you-know" data-info-gain><strong>What this page adds:</strong> a December 20, 2026 side-by-side table of daily and weekly limits, meal breaks, rest between shifts and weekly rest for Ontario, federal workplaces, British Columbia and Alberta, plus a labelled week that shows where a schedule crosses each rule.</div>

<h2 id="agree">Can you agree to work longer than the daily or weekly limit?</h2>
<p>In Ontario, yes, but only in a specific form. An employer and an employee can agree electronically or in writing that the employee will work more than 8 hours a day, or the longer established regular workday, and more than 48 hours a week. The agreement is valid only if, before it is made, the employer gives the employee the most recent Director of Employment Standards information sheet about hours of work and overtime pay, and the agreement includes a statement that the employee acknowledges receiving it.</p>
<p>In most cases, an employee can cancel that agreement by giving two weeks' notice in writing or electronically, while an employer can cancel it by giving reasonable notice. Once revoked, the employee is not permitted to work excess daily or weekly hours. Ontario also notes that employers no longer need to apply to the Director of Employment Standards for approval of excess weekly hours or overtime averaging agreements.</p>
<p>Ontario allows longer hours without agreement only in exceptional circumstances, and only so far as necessary to avoid serious interference with the ordinary operation of the business. The guide lists emergencies, unforeseen interruptions to essential public services, continuous processes or seasonal operations, and urgent repair work. It also lists what does not qualify: rush orders, inventory taking, a no-show by another employee, poor weather slowing shipping, seasonal busy periods such as Christmas, and routine maintenance.</p>
<p>Federally, the 48-hour weekly maximum can be exceeded under an excess hour permit, for emergency work, under an averaging plan, or under a modified work schedule. A modified work schedule, such as a compressed work week, keeps standard hours at an average of 40 a week and maximum hours at an average of 48 a week over 2 or more weeks. Without a collective agreement, a group schedule must be approved by at least 70% of the affected employees, and the employer must post notice at least 30 days before the schedule starts.</p>

<h2 id="meals">When must you get a meal break?</h2>
<p>Ontario requires an employer to give eating periods, but not other breaks. An employee must not work more than 5 hours in a row without a 30-minute eating period free from work. If employer and employee agree, orally or in writing, the eating period can be split into two periods within every five consecutive hours that together total at least 30 minutes.</p>
<p>Ontario meal breaks are unpaid unless the employment contract requires payment. Whether paid or unpaid, they are not hours of work and do not count toward overtime. Employers do not have to give coffee breaks. If an employee must stay at the workplace during a coffee break or other non-eating break, that time must be paid at least the minimum wage; if the employee is free to leave, the employer does not have to pay for it.</p>
<p>Federally, an employee is entitled to an unpaid break of at least 30 minutes during every period of 5 consecutive hours of work. If the employer requires the employee to be at its disposal during the break, the break must be paid. British Columbia also says employers are not required to provide coffee breaks, and that a 30-minute unpaid meal break must be provided when an employee works more than five hours in a row. If the employee must work or be available to work during the meal break, it must be paid.</p>
<p>Alberta ties breaks to shift length. A shift of 5 hours or less carries no break entitlement. A shift of more than 5 but less than 10 hours carries at least one 30-minute break, and a shift of 10 hours or more carries at least two 30-minute breaks. By agreement, a break may be taken in 2 periods of at least 15 minutes. Alberta breaks can be paid or unpaid at the employer's discretion, but a break must be paid if the employer restricts the employee's activities, such as prohibiting leaving the premises.</p>

<h2 id="rest">How much rest must you get between shifts and each week?</h2>
<p>Ontario gives three rest rules. In most cases an employee must receive at least 11 consecutive hours off work each day, and this cannot be changed by agreement, even when the parties agreed to longer daily or weekly hours. It does not apply to employees on call who are called in when they would not normally be working. Employees must also receive at least 8 hours off between shifts, unless the total time worked on both shifts is not more than 13 hours, or the parties agree electronically or in writing to less. A split shift does not need 8 hours off between shifts. Each week, employees must receive at least 24 consecutive hours off in each work week, or 48 consecutive hours off in every period of two consecutive work weeks.</p>
<p>Federally, employees are entitled to one full day of rest each week, which usually falls on a Sunday, and a rest period of at least 8 consecutive hours between work periods or shifts.</p>
<p>British Columbia requires at least 32 hours in a row free from work each week. If an employee works during that period, for example because of an emergency, they must be paid extra pay. An employee must also have at least 8 hours off between shifts, and hours worked during that period are added to other hours worked in the day, which usually means overtime rates. A split shift, including breaks, must be completed within a 12-hour period.</p>
<p>Alberta requires at least 1 day of rest each work week. Work weeks can be combined to give 2 consecutive days of rest in 2 consecutive work weeks, 3 in 3 weeks, or 4 in 4 weeks, and every employer must allow at least 4 consecutive days of rest after each period of 24 consecutive work days. An employee must not be required to change from one shift to another without at least 24 hours written notice and at least 8 hours rest between shifts.</p>

<h2 id="worktime">What counts as work time, including travel, training and trial shifts?</h2>
<p>Ontario counts work when the employee is actually working, or is not working but must stay at the workplace. Time the employee is entitled to take off and does take off for an eating period, for sleeping when the employer provides sleeping facilities and the employee gets at least six uninterrupted hours off, or for private affairs, is not work. An employee who is on call but not at the workplace is not working unless called into work.</p>
<p>Commuting is not work time in Ontario, with exceptions. If the employee takes a work vehicle home for the employer's convenience, work time starts when the employee leaves home and ends when they arrive home. Transporting other staff or supplies, travelling from a usual workplace to another location, and travelling during the workday all count. Training required by the employer or by law counts; training taken only to qualify for a promotion does not. Since March 21, 2024, a person who performs work during a trial period is an employee if the skills assessed are skills used by the employer's employees, so a trial shift counts as work time.</p>
<p>British Columbia pays travel time only when it is directly related to the job. Commuting is generally not work, even in an employer-provided vehicle, unless the employee brings employer tools or supplies or picks up other employees. Travel from a meeting point to a remote worksite, between worksites, and out of town all count. Travel time need not be paid at the usual hourly rate but must be paid at least minimum wage.</p>
<p>Alberta treats travel as work when it happens after the employee starts providing services, including going from the employer's business to a work site, between job sites, or when directed to pick up materials on the way. Being on call or on standby at home is not work unless the employee is required to perform work. Alberta also has a 3-hour minimum: employees must be paid for at least 3 hours of pay at the minimum wage each time they are required to report to work, come in for short periods, or are sent home early by the employer.</p>

<h2 id="schedule">How much notice of your schedule or a shift change must you get?</h2>
<p>Federally, unless a collective agreement says otherwise, the employer must notify you in writing of your schedule at least 96 hours before the first day of the schedule, including standby or on-call shifts. You may refuse a shift that starts within that 96-hour period, except where the work is needed because of a situation the employer could not reasonably foresee that presents an imminent or serious threat. A shift change or addition, or a change to standby time, needs written notice at least 24 hours before.</p>
<p>Alberta requires employers to notify employees of the time work starts and ends, by posting notices or other reasonable methods, and requires at least 24 hours written notice before a shift change. British Columbia says employers can change shifts at any time as long as employees have enough time free from work, and employees do not need to be paid if they are given notice of shift changes or cancellations before they report to work. Ontario's hours page does not set a schedule-notice period.</p>

<h2 id="example">What does a labelled week look like against these rules?</h2>
<p>The hours below are an illustration, not a real schedule. The rules are the ones on the pages read December 20, 2026. The arithmetic is this page's own.</p>
<div class="example-box">
    <strong>Example:</strong> an Ontario employee whose regular workday is 8 hours works Monday to Friday, 7:00 a.m. to 3:30 p.m., with a 30-minute unpaid eating period. That is 8.5 hours at the workplace and 8 hours of work each day, so 40 hours of work in the week.
    <ul>
        <li>Daily limit: 8 hours of work matches the 8-hour daily limit, so no agreement for extra hours is needed.</li>
        <li>Meal break: each day has no more than 5 hours in a row before the eating period, if the break falls in the middle of the shift.</li>
        <li>Daily rest: from 3:30 p.m. to 7:00 a.m. the next day is 15.5 hours off, which is more than the 11 consecutive hours required.</li>
        <li>Weekly rest: from Friday 3:30 p.m. to Monday 7:00 a.m. is 63.5 hours off, which is more than 24 consecutive hours.</li>
    </ul>
    <p>Now suppose the employer adds a Saturday shift of 10 hours without any written agreement. The week becomes 50 hours of work, which is 2 hours over Ontario's 48-hour weekly maximum. Without an electronic or written agreement, that exceeds the weekly limit. If the Saturday shift ends at 6:00 p.m. and Monday starts at 7:00 a.m., the weekend rest is still more than 24 hours.</p>
</div>
<p>The same 50-hour week in a federal workplace would be 10 hours over the 40-hour standard week, so overtime rules apply to the extra hours, while the 48-hour maximum is exceeded by 2 hours unless one of the listed exceptions applies. Comparing the same schedule against each law is the point of the table above. Overtime rates and banking are covered in <a href="/blog/overtime-stat-holiday-pay-canada/">overtime and stat holiday pay</a>.</p>

<h2 id="faq">Frequently asked questions</h2>
<h3>Is my employer required to give me coffee breaks?</h3>
<p>Not in Ontario or British Columbia, whose pages say employers must provide eating periods or meal breaks but do not have to give coffee breaks. In Ontario, a coffee break spent at the workplace because you must stay there has to be paid at least the minimum wage.</p>
<h3>Are meal breaks paid?</h3>
<p>In Ontario, meal breaks are unpaid unless the employment contract requires payment. Federally the 30-minute break is unpaid unless the employer requires you to be at its disposal. In Alberta, breaks may be paid or unpaid at the employer's discretion, but must be paid if the employer restricts your activities during the break.</p>
<h3>Can I be required to work more than 48 hours in a week in Ontario?</h3>
<p>Only with an electronic or written agreement that meets the information-sheet requirement, or in the exceptional circumstances the guide lists. Overtime pay still applies where overtime hours are worked.</p>
<h3>Does a trial shift count as work?</h3>
<p>In Ontario, since March 21, 2024, a person who performs work during a trial period is an employee if the skills assessed are skills used by the employer's employees, so the hours count as work time.</p>
<h3>How much notice must a federal employer give of my schedule?</h3>
<p>At least 96 hours in writing before the first day of the schedule, unless a collective agreement says otherwise. A shift change or addition needs at least 24 hours' written notice.</p>
<h3>What is the longest shift in Alberta?</h3>
<p>Alberta says an employee may work a maximum of 12 hours a day unless an exception occurs, and work must be confined within 12 consecutive hours per day unless an exception or variance applies.</p>
<h3>Where do I complain about hours or breaks?</h3>
<p>Use the employment standards office for your province, or the Labour Program for a federally regulated job. Alberta's page says complaints can be made while employed and up to 6 months after the last day of employment.</p>
<h3>Do these rules apply to managers?</h3>
<p>Some jobs are exempt. Federally, managers and certain professions are outside the hours-of-work division. Alberta lists exempt occupations such as managers and professionals. Ontario points to its guide on special rules and exemptions.</p>

    <p>Other leave and hours guides in this batch: <a href="/blog/family-responsibility-leave-canada/">Family Responsibility Leave in Canada: Days in Ontario, BC and Alberta</a> &middot; <a href="/blog/long-term-illness-leave-canada/">Long-Term Illness Leave in Ontario: 27 Weeks and the Certificate</a>.</p>

<h2>Sources</h2>
<ul>
    <li><a href="${ON}">Ontario: hours of work, eating periods and rest periods</a>, reviewed December 20, 2026</li>
    <li><a href="${FED}">Labour Program: hours of work in federally regulated workplaces</a>, reviewed December 20, 2026</li>
    <li><a href="${BC}">British Columbia: hours of work and overtime</a>, reviewed December 20, 2026</li>
    <li><a href="${AB}">Alberta: hours of work and rest</a>, reviewed December 20, 2026</li>
</ul>

<h2>Related reading</h2>
<ul>
    <li><a href="/blog/overtime-pay-rules-canada/">Overtime pay rules in Canada</a></li>
    <li><a href="/blog/overtime-stat-holiday-pay-canada/">Overtime and stat holiday pay</a></li>
    <li><a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a></li>
    <li><a href="/blog/statutory-holidays-canada-by-province/">Statutory holidays in Canada</a></li>
</ul>

<div class="cta-section">
    <p><strong>Knowing your hours and breaks is part of knowing what your job is worth.</strong></p>
    <p>The Canadian Raise Guide covers how to turn the value of your work into a better offer or raise.</p>
    <a href="/ebooks/raise-guide/" class="cta-button">Get the 2026 Raise Guide — $29 CAD</a>
</div>

<p><strong>Related:</strong> <a href="/blog/overtime-pay-rules-canada/">Overtime pay rules</a> &middot; <a href="/blog/minimum-wage-by-province-canada/">Minimum wage by province</a> &middot; <a href="/blog/vacation-pay-canada/">Vacation pay</a> &middot; <a href="/blog/family-responsibility-leave-canada/">Family Responsibility Leave in Canada: Days in Ontario, BC and Alberta</a> &middot; <a href="/blog/long-term-illness-leave-canada/">Long-Term Illness Leave in Ontario: 27 Weeks and the Certificate</a></p>

${batchFooter(D, 'Earning More', disclaimer)}

</div>`;

export const hoursOfWorkAndBreaksCanadaPost = batchPost({
  date: D,
  category: 'Earning More',
  categorySlug: 'earning-more',
  subcategory: 'career-employment-rights',
  slug: 'hours-of-work-and-breaks-canada',
  title: 'Hours of Work and Breaks in Canada: Daily Limits, Meal Breaks and Rest',
  excerpt:
    'Ontario, federal, British Columbia and Alberta hours of work rules set daily and weekly limits, eating periods and rest between shifts. Compare the limits and see a labelled week.',
  content,
});
