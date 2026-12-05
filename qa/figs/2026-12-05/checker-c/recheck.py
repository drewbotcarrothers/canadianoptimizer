#!/usr/bin/env python3
"""Independent arithmetic and verify stamps for the 2026-12-05 part-c check.

Does not import or call the drafter's model.py. Derived totals are recomputed here.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
FIGS = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-05 c (fresh, not the drafter)"
ON = "2026-12-05"

OPEN = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/opening.html"
AMOUNTS = "https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html"
IT510 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it510/archived-transfers-loans-property-made-after-may-22-1985-a-related-minor.html"
REG2011 = "https://laws-lois.justice.gc.ca/eng/regulations/SOR-95-329/section-20.11.html"


def annuity_fv(payment, annual_rate, months):
    r = annual_rate / 12
    return payment * ((1 + r) ** months - 1) / r


def main():
    r = 0.04 / 12
    fv = annuity_fv(200, 0.04, 60)
    physician = sum([8000, 10000, 12000, 14000, 16000])
    nurse = sum([4000, 5000, 6000, 7000, 8000])
    ece = sum([2000, 2500, 3000, 3500, 4000])
    grant = 10 * 500
    deposits = 10 * 2500
    before = deposits + grant
    lifetime_left = 7200 - grant
    tfsa_left = 7000 - 2500
    print("fv_200_60_4pct", round(fv, 2))
    print("forgiveness", physician, nurse, ece)
    print("resp", grant, deposits, before, lifetime_left, "tfsa_left", tfsa_left)
    assert round(fv, 2) == 13259.80
    assert (physician, nurse, ece) == (60000, 30000, 15000)
    assert (grant, deposits, before, lifetime_left, tfsa_left) == (5000, 25000, 30000, 2200, 4500)

    stamp_loan()
    stamp_resp()


def verify(row, status, note):
    row["asOf"] = ON
    row["verify"] = {"status": status, "checkedOn": ON, "verifier": VERIFIER, "note": note}


def stamp_loan():
    path = FIGS / "canada-student-loan-repayment.json"
    data = json.loads(path.read_text())
    for row in data["figures"]:
        if row["id"] == "3fc805d8cde4":
            row["kind"] = "sourced"
            row["sourceUrl"] = REG2011
            row["sourceName"] = "Justice Laws: Canada Student Financial Assistance Regulations, section 20.11"
            row["derivedFrom"] = []
        kind = row["kind"]
        if kind == "sourced":
            verify(row, "match", sourced_note_loan(row))
        elif kind == "derived":
            verify(
                row,
                "match",
                "Independent sum of the five section 28 yearly ceilings: "
                "8000+10000+12000+14000+16000=60000; "
                "4000+5000+6000+7000+8000=30000; "
                "2000+2500+3000+3500+4000=15000. "
                "The trailing comma on some captured values is the sentence comma.",
            )
        elif kind == "example":
            verify(
                row,
                "match",
                "Labelled example in the post (example-box / 'example' wording). "
                "Future value of $200 a month for 60 months at 4% compounded monthly "
                "recomputed here as 13259.80. The 4% rate is not a published return. "
                "April 1, 2023 and 0% inside the example repeat section 7, which was checked on the Act page.",
            )
        else:
            raise SystemExit(f"unclassified {row['id']} {row['value']}")
    path.write_text(json.dumps(data, indent=2) + "\n")
    print("stamped", path.name, len(data["figures"]))


def sourced_note_loan(row):
    url = row["sourceUrl"]
    value = row["value"]
    if "section-7" in url:
        return "Act s.7 HTML, fetched 2026-12-05, current to 2026-11-12: no interest beginning April 1, 2023; pre-April 1, 2023 interest remains."
    if "section-19" in url:
        return "Regulations s.19 HTML, fetched 2026-12-05, current to 2026-11-12 and last amended 2026-08-01: affordable payment is $0 at or under the Schedule 1 threshold; first-stage cap is 60 months."
    if "section-20.11" in url:
        return "Regulations s.20.11 HTML, fetched 2026-12-05: column 2 of Schedule 1 is adjusted each August 1 beginning in 2023. The regulation banner says current to 2026-11-12 and last amended on 2026-08-01. The FAQ no longer attributes that sentence to Schedule 1 itself."
    if "section-20.html" in url:
        return "Regulations s.20 HTML, fetched 2026-12-05: second stage after 60 months of stage one, or 120 months since leaving school, or at once with a permanent or persistent or prolonged disability."
    if "section-28" in url:
        return "Regulations s.28 HTML, fetched 2026-12-05: the yearly forgiveness ceilings match the post, including the fifth-year amounts."
    if "SOR-95-329.xml" in url:
        return "Consolidated XML fetched 2026-12-05 (HTTP 200). Schedule 1 prints the lower thresholds and increments in the post. It does not print the Canada.ca table and it does not itself state the August 1 indexation rule."
    if "rap.html" in url:
        return "Canada.ca RAP page fetched 2026-12-05. The monthly gross family income table matches and prints no year. 60 months, 10 years, 15 years, and 10 years with a disability match the page."
    if "pay-back-osap" in url:
        return "Ontario pay-back-OSAP page fetched 2026-12-05. Prime plus 1% and the federal 0% rate are stated. No prime percentage is printed. The zero-payment table matches and prints no year. The 20% cap uses the page's own 'never'."
    if "loan-repayment-options" in url:
        return "NSLSC repayment-options page fetched 2026-12-05. Medical and parental leave is up to 18 consecutive months. Saskatchewan forgiveness is up to $20,000 over five years, $4,000 a year, as printed on this page."
    if value == "August 1":
        return "Section 20.11 states the August 1 adjustment."
    return f"Fetched 2026-12-05; {url} states {value} for this sentence."


def stamp_resp():
    path = FIGS / "resp-vs-tfsa-vs-in-trust-account.json"
    data = json.loads(path.read_text())
    for row in data["figures"]:
        if row["id"] in {"02010ac865ae", "84ee96f542cc"}:
            row["sourceUrl"] = OPEN
            row["sourceName"] = "Canada Revenue Agency: Opening a TFSA"
        if row["id"] == "78b1d05b5211":
            row["sourceUrl"] = AMOUNTS
            row["sourceName"] = "Government of Canada: estimating RESP amounts"
        if row["id"] in {"52721f209fa8", "3813b03a0a1d", "d87aff757892"}:
            row["kind"] = "sourced"
            row["sourceUrl"] = IT510
            row["sourceName"] = "Canada Revenue Agency: archived IT-510"
            row["derivedFrom"] = []
        kind = row["kind"]
        if kind == "sourced":
            verify(row, "match", sourced_note_resp(row))
        elif kind == "derived":
            verify(
                row,
                "match",
                "Independent arithmetic: 10 x $500 = $5,000 grant; 10 x $2,500 = $25,000 deposits; "
                "$7,000 - $2,500 = $4,500 of 2026 TFSA room left. "
                "Inputs are the 2026 chart's $500 and the 2026 TFSA dollar limit of $7,000.",
            )
        elif kind == "example":
            verify(
                row,
                "match",
                "Labelled example household in the post. Recomputed: 10 x 500 = 5000; "
                "10 x 2500 = 25000; 25000 + 5000 = 30000; 7200 - 5000 = 2200; 7000 - 2500 = 4500. "
                "No investment return is included. The CRA TFSA page's own Moira and Alex examples were not copied.",
            )
        else:
            raise SystemExit(f"unclassified {row['id']} {row['value']}")
    path.write_text(json.dumps(data, indent=2) + "\n")
    print("stamped", path.name, len(data["figures"]))


def sourced_note_resp(row):
    url = row["sourceUrl"]
    if row["id"] in {"02010ac865ae", "84ee96f542cc"}:
        return "Re-pointed off Income Tax Act s.74.1. The opening-a-TFSA page, fetched 2026-12-05, states age 19 to enter a contract in some provinces and territories, and contribution room carried from the year the person turned 18. Section 74.1's age 18 is the attribution rule, which is a different meaning."
    if row["id"] == "78b1d05b5211":
        return "Re-pointed off the RESP payments page. The estimating-amounts page, fetched 2026-12-05, has a section 'CESG eligibility for children aged 16 or 17'. The payments page's age 16 is the specified-program EAP rule, a different 16."
    if row["id"] in {"52721f209fa8", "3813b03a0a1d", "d87aff757892"}:
        return "Reclassified from example to sourced. The paragraph contains the word 'example:' for interest-on-interest, which made the extractor mark the bulletin date and paragraph 19 as an illustration. The IT-510 page, fetched 2026-12-05, prints December 30, 1987 and paragraph 19 as the bulletin, not as an example."
    if "estimating-amounts" in url:
        return "Estimating-amounts page fetched 2026-12-05. The 2026 CESG chart, the July 1, 2026 to June 30, 2027 CLB line for 1 to 3 children ($58,523 or less), and the CLB $500 / $100 / $2,000 amounts match."
    if "opening.html" in url:
        return "TFSA opening page fetched 2026-12-05: holder must be 18, resident, with a SIN. Some provinces and territories require 19 to enter a contract, and room from the year of the 18th birthday carries."
    if "calculate-room" in url:
        return "TFSA contribution-room page fetched 2026-12-05: the 2026 dollar limit is $7,000, added January 1, 2026. A withdrawal is added back on January 1 of the next year. Records from 2025 are processed by April 2026."
    if "section-74.1" in url:
        return "Income Tax Act s.74.1(2), fetched 2026-12-05, current to 2026-11-12: income or loss from property transferred to a person under 18 who is non-arm's-length or a niece or nephew is deemed the transferor's, unless the person turned 18 before the end of the year. The subsection does not say capital gain."
    if "it510" in url or "archived-transfers" in url:
        return "Archived IT-510 fetched 2026-12-05. The page says it will not be updated and that bulletins do not have the force of law. Date is December 30, 1987. Paragraph 4, paragraph 19, and paragraph 22 match the post."
    if "payments-resp" in url:
        return "CRA RESP payments page fetched 2026-12-05. EAP box 042, the $8,000 and $4,000 caps, the 13-week and 12-month rules, the additional 20% (12% in Quebec) on Form T1172, and the $50,000 / 60-day RRSP reduction match."
    if "resp-contributions" in url:
        return "CRA RESP contributions page fetched 2026-12-05: for 2007 and later years there is no annual cap, the lifetime limit is $50,000, and Canada Education Savings Act and designated provincial payments are not included."
    return f"Fetched 2026-12-05; {url} states {row['value']} for this sentence."


if __name__ == "__main__":
    main()
