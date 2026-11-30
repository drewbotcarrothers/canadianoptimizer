"""Classify figure rows for draft-a. Does not set verify.status to match."""
import json
from pathlib import Path

ROOT = Path("/agent/repos/canadianoptimizer/content/figures")
ASOF = "2026-11-30"
MODEL = "qa/figs/2026-11-30/draft-a/model.py"

OBJ = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax.html"
TREE = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-objection-cppei-appeal-minister/income-tax-decision-tree.html"
TIMES = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/complexity-level-processing-time.html"
T400A = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t400a.html"
DATES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals/filing-dates-tax-return.html"
COURT = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/file-appeal-in-court/income-tax-gst-hst.html"
S165 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-165.html"
S169 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-169.html"
S225 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-225.1.html"
PEN = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/interest-penalties/late-filing-penalty.html"
RATES = "https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates/2026-q4.html"
S162 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-162.html"
S161 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-161.html"
WHO = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/who-can-apply.html"
HOW = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/how-to-apply.html"
AFTER = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest/after-you-apply.html"
LIMIT = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/limitation-period-on-exercising-discretion-deadline-requesting-relief.html"
CANCEL = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/cancel-waive-penalties-interest.html"
JUD = "https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/complaints-disputes/judicial-review.html"
S220 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-220.html"

NAMES = {
    OBJ: "Canada Revenue Agency: File an income tax objection",
    TREE: "Canada Revenue Agency: Income tax objections decision tree",
    TIMES: "Canada Revenue Agency: Processing times and complexity levels",
    T400A: "Canada Revenue Agency: T400A (cancelled)",
    DATES: "Canada Revenue Agency: Filing due dates for the 2025 tax return",
    COURT: "Canada Revenue Agency: File an appeal to the Court",
    S165: "Justice Laws: Income Tax Act section 165",
    S169: "Justice Laws: Income Tax Act section 169",
    S225: "Justice Laws: Income Tax Act section 225.1",
    PEN: "Canada Revenue Agency: Interest and penalties on late taxes",
    RATES: "Canada Revenue Agency: Interest rates, fourth quarter 2026",
    S162: "Justice Laws: Income Tax Act section 162",
    S161: "Justice Laws: Income Tax Act section 161",
    WHO: "Canada Revenue Agency: Who can apply for penalty and interest relief",
    HOW: "Canada Revenue Agency: How to apply for penalty and interest relief",
    AFTER: "Canada Revenue Agency: After you apply for penalty and interest relief",
    LIMIT: "Canada Revenue Agency: Limitation period for taxpayer relief",
    CANCEL: "Canada Revenue Agency: Cancel or waive penalties and interest",
    JUD: "Canada Revenue Agency: Judicial review",
    S220: "Justice Laws: Income Tax Act section 220",
}


def sourced(f, url, needle):
    f["kind"] = "sourced"
    f["sourceUrl"] = url
    f["sourceName"] = NAMES[url]
    f["asOf"] = ASOF
    f["derivedFrom"] = []
    f["verify"] = {
        "status": "unverified",
        "checkedOn": "",
        "verifier": "",
        "note": f"Drafter read the page on {ASOF}. Needle: {needle}. Checker must set match.",
    }


def derived(f, note, expr):
    f["kind"] = "derived"
    f["sourceUrl"] = ""
    f["sourceName"] = ""
    f["asOf"] = ""
    f["derivedFrom"] = [MODEL, f"expr: {expr}"]
    f["verify"] = {
        "status": "unverified",
        "checkedOn": "",
        "verifier": "",
        "note": note + " Checker must recompute.",
    }


def example(f, note):
    f["kind"] = "example"
    f["sourceUrl"] = ""
    f["sourceName"] = ""
    f["asOf"] = ""
    f["derivedFrom"] = []
    f["verify"] = {
        "status": "unverified",
        "checkedOn": "",
        "verifier": "",
        "note": note,
    }


def classify_objection(f):
    v, c = f["value"], f["context"]
    cl = c.lower()
    if "illustration" in cl or c.strip().startswith("Illustration"):
        example(f, "Labelled illustration deadline. Notice dates are made up. 90-day and later-of results are recomputed in model.py.")
        return
    if v == "November 30, 2026":
        derived(f, "Review date is the day the sources were read (2026-11-30), not a figure printed by the CRA.", "review date")
        return
    if v == "October 26, 2026":
        sourced(f, T400A, "This form was cancelled as of 2026-10-26 (same calendar day as October 26, 2026) and replaced with RC592")
        return
    if v in ("April 30, 2027", "June 15, 2027"):
        derived(f, "One calendar year after the 2025 filing deadline on the CRA filing-dates page (April 30, 2026 or June 15, 2026).", "filing deadline + 1 calendar year")
        return
    if v in ("April 30, 2026", "June 15, 2026"):
        sourced(f, DATES, "2025 return filed on or before April 30, 2026; business (not mostly a tax shelter) filed by June 15, 2026; balance owing on or before April 30, 2026")
        return
    if v in ("April 30", "June 15"):
        sourced(f, TREE, "one year after the filing deadline for the return (April 30 or June 15)")
        return
    if v == "1050":
        sourced(f, OBJ, "1050 Notre Dame Avenue, Sudbury ON P3A 5C1")
        return
    if v in ("705", "604"):
        sourced(f, OBJ, "Fax numbers printed on the page include 705-670-6649 and 604-587-2672. This row is the area-code token the extractor kept.")
        return
    if v == "613":
        sourced(f, TIMES, "Objection enquiries when calling from outside of Canada: 613-940-8563. This row is the area-code token the extractor kept.")
        return
    if v == "153":
        sourced(f, TIMES, "Low complexity income tax objections resolved in September 2026 were completed in an average of 153 days")
        return
    if v == "386":
        sourced(f, TIMES, "Medium complexity income tax objections resolved in September 2026 were completed in an average of 386 days")
        return
    if v == "690":
        sourced(f, TIMES, "On average, it may take over 690 days to resolve high complexity income tax objections")
        return
    if v == "76%":
        sourced(f, TIMES, "In the 2024–2025 fiscal year, the CRA met its low complexity objections service standard 76% of the time")
        return
    if v == "71%":
        sourced(f, TIMES, "In the 2024–2025 fiscal year, the CRA met its medium complexity objections service standard 71% of the time")
        return
    if v in ("2%", "3%"):
        sourced(f, TIMES, "They represent only 2% to 3% of the CRA's total Objections Program workload")
        return
    if v == "$10 million":
        sourced(f, S225, "taxable capital employed in Canada ... exceeds $10 million")
        return
    if v == "120":
        sourced(f, OBJ, "you have not received a decision on your objection within 120 days")
        return
    if v == "90":
        if "section 225.1" in cl or "bar lasts" in cl or "collection action is usually delayed" in cl:
            sourced(f, S225 if "section 225.1" in cl or "bar lasts" in cl else OBJ, "90 days after the notice / 90 days after confirmation; webpage also says collection is usually delayed for 90 days after a decision")
            return
        if "section 169" in cl or "tax court" in cl or "confirmation" in cl or "appeal" in cl:
            sourced(f, COURT, "90 days from the date of the CRA's notice of confirmation, notice of reassessment or notice of redetermination; also 90 days with no decision")
            return
        if "section 165" in cl or "income tax act" in cl:
            sourced(f, S165, "the day that is 90 days after the day of sending of the notice of assessment")
            return
        if "decision tree" in cl:
            sourced(f, TREE, "90 days after the date on your notice of (re)assessment or (re)determination")
            return
        sourced(f, OBJ, "90 days from the date of your notice of assessment or determination; TFSA/RRSP and corporations are 90 days only")
        return
    raise SystemExit(f"unclassified objection {v!r} :: {c[:160]}")


def classify_penalty(f):
    v, c = f["value"], f["context"]
    cl = c.lower()
    # Real CRA instalment threshold, even if the paragraph also says "illustration".
    if v in ("$1,000", "$1,000,") and "instalment" in cl:
        sourced(f, PEN, "The CRA applies the instalment penalty only if instalment interest for 2026 is more than $1,000")
        return
    if v.startswith("$"):
        example(f, "Dollar result of the labelled illustration. Recomputed in model.py from the CRA percentages on an example balance. Not a CRA-assessed amount.")
        return
    if "illustration" in cl or "example balance" in cl:
        example(f, "Labelled illustration. Dollars recomputed in model.py from the CRA percentages (5%+1%*months cap 12; 10%+2%*months cap 20) on an example balance.")
        return
    if v == "May 1, 2026":
        derived(f, "The calendar day after the April 30, 2026 payment due date on the CRA filing-dates page. The late-filing page says compound daily interest starts the day after the due date.", "date(2026,4,30)+1 day")
        return
    if v == "40":
        derived(f, "2 percent times the 20-month cap printed on the CRA late-filing page = 40 percentage points.", "2*20")
        return
    if v == "31":
        example(f, "Illustration of the first day that completes a second full month. Not a CRA-published count.")
        return
    if v == "162":
        sourced(f, S162, "Section 162 heading and subsection 162(1) / 162(2) on the Justice Laws consolidation. Extractor kept the section number from 'subsection 162(2)'.")
        return
    if v == "11":
        sourced(f, S161, "Subsection 161(11): where a taxpayer is required to pay a penalty, interest thereon at the prescribed rate")
        return
    if v in ("October 1, 2026", "December 31, 2026", "October 1", "December 31", "7%", "3%"):
        sourced(f, RATES, "rates in effect from October 1, 2026 to December 31, 2026; overdue taxes 7%; corporate overpayments 3%")
        return
    if v == "5%" and ("overpayment" in cl or "non-corporate" in cl or "pays you" in cl):
        sourced(f, RATES, "The interest rate to be paid on non-corporate taxpayer overpayments will be 5%")
        return
    if v in ("April 30, 2026", "June 15, 2026", "April 30"):
        sourced(f, DATES, "filed on or before April 30, 2026; June 15, 2026 if business expenditures are not mostly a tax shelter; balance owing April 30, 2026")
        return
    if v == "10" and "10-year" in cl:
        sourced(f, PEN, "Requests must be submitted within a 10-year period ending in the calendar year the request is made")
        return
    # Remaining percents and month caps are the late-filing formula.
    if v in ("5%", "1%", "10%", "2%", "12", "20", "20%"):
        if "subsection 162" in cl or "section 162" in cl:
            sourced(f, S162, "5% and 1% up to 12 complete months (162(1)); 10% and 2% up to 20 complete months (162(2))")
        else:
            sourced(f, PEN, "5% plus 1% per full month up to 12 months; repeat 10% plus 2% per full month up to 20 months")
        return
    raise SystemExit(f"unclassified penalty {v!r} :: {c[:180]}")


def classify_relief(f):
    v, c = f["value"], f["context"]
    cl = c.lower()
    if v == "3.1":
        sourced(f, S220, "Subsection 220(3.1): ten calendar years after the end of a taxation year")
        return
    if v == "January 1, 2005":
        sourced(f, LIMIT, "Any interest that accrued before January 1, 2005, is not eligible for consideration (2015-request example)")
        return
    if v in ("December 31, 2016", "December 31, 2015"):
        derived(f, "An individual's taxation year is the calendar year, so the 2016 year ends December 31, 2016 and the 2015 year ends December 31, 2015. That end date is the Act's 'end of a taxation year' for the 10-calendar-year count.", "calendar year-end of the tax year named in the CRA examples")
        return
    if v in ("December 31, 2026", "December 31, 2025"):
        derived(f, "ITA 220(3.1): the day that is ten calendar years after the year-end. December 31, 2016 + 10 calendar years = December 31, 2026. December 31, 2015 + 10 calendar years = December 31, 2025. Recomputed in model.py.", "year_end.replace(year=year_end.year+10)")
        return
    if v == "December 31":
        example(f, "Shorthand for a non-calendar fiscal period. Not a CRA-published amount. The Act uses the actual year-end.")
        return
    if "illustration" in cl:
        example(f, "2026 column applies the CRA's published subtraction (request year minus 10) and is labelled as not a CRA-printed 2026 example. model.py.")
        return
    if v == "16":
        url = CANCEL if "overview" in cl or "current average processing time on the cra" in cl else AFTER
        sourced(f, url, "the current average processing time is approximately 16 months")
        return
    if v == "30":
        url = JUD if "judicial review page" in cl or "federal court within" in cl else AFTER
        if "filing deadline is 30" in cl:
            url = JUD
        sourced(f, url, "within 30 days / 30 calendar days of the date you received the CRA decision")
        return
    if v == "10":
        if "limitation page" in cl or "no authority" in cl or "10 years from the end" in cl:
            sourced(f, LIMIT, "10 years from the end of the calendar year in which the tax year ended; no authority when the year ended more than 10 years before the request year")
        else:
            sourced(f, WHO, "any of the 10 calendar years before the year in which you make a request")
        return
    if v == "January 1":
        sourced(f, LIMIT, "The 10-year limitation period rolls forward every January 1")
        return
    raise SystemExit(f"unclassified relief {v!r} :: {c[:180]}")


HANDLERS = {
    "cra-notice-of-objection": classify_objection,
    "late-filing-penalty-canada": classify_penalty,
    "cra-taxpayer-relief-penalties-interest": classify_relief,
}

for slug, fn in HANDLERS.items():
    path = ROOT / f"{slug}.json"
    data = json.loads(path.read_text())
    for fig in data["figures"]:
        fn(fig)
    path.write_text(json.dumps(data, indent=2) + "\n")
    from collections import Counter
    print(slug, Counter(f["kind"] for f in data["figures"]))
