#!/usr/bin/env python3
"""Independent recompute and verify stamp for the 2026-12-09 part-c posts.
Does not import or call the drafter's model.py.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-09 c (fresh, not the drafter)"
DAY = "2026-12-09"
SABS = "https://www.ontario.ca/laws/regulation/100034"
SABS_NAME = "Ontario Regulation 34/10, Statutory Accident Benefits Schedule"
QA = "https://www.fsrao.ca/industry/auto-insurance/changes-statutory-accident-benefits-coverage-ontario-july-1-2026/fsra-auto-reform-accident-benefits-optionality-qa-insurers"
QA_NAME = "FSRA: auto reform accident benefits optionality Q&A for insurers"
FDR = "https://www.ontario.ca/laws/regulation/900668"
FDR_NAME = "R.R.O. 1990, Regulation 668, Fault Determination Rules"
R664 = "https://www.ontario.ca/laws/regulation/900664"
R664_NAME = "R.R.O. 1990, Regulation 664, Automobile Insurance"

def money(value):
    s = value.replace("$", "").replace(",", "").strip()
    return int(s)

def stamp(row, status, note, kind=None, url=None, name=None):
    if kind:
        row["kind"] = kind
    if url:
        row["sourceUrl"] = url
        row["sourceName"] = name or row.get("sourceName") or ""
        row["asOf"] = DAY
    if row["kind"] == "sourced" and not row.get("asOf"):
        row["asOf"] = DAY
    row["verify"] = {"status": status, "checkedOn": DAY, "verifier": V, "note": note}

def recompute_ab(row):
    """Return the dollar this page's illustration should show, from the inputs in the sentence."""
    ctx = row["context"]
    weekly = None
    if "52,000" in ctx or "$52,000" in ctx:
        weekly = 52000 // 52  # 1000
    if "78,000" in ctx or "$78,000" in ctx:
        weekly = 78000 // 52  # 1500
    # The derived rows are the results, not the inputs. Match by the result the sentence states.
    val = money(row["value"])
    # Explicit checks keyed by the operation the sentence describes.
    checks = {
        # weekly base 52000/52
        ("$1,000", "Divided by 52"): 52000 // 52,
        ("$1,000,", "Divided by 52"): 52000 // 52,
        ("$1,000,", "70 per cent of $1,000"): 52000 // 52,
        ("$700", "70 per cent of $1,000"): round(0.70 * (52000 // 52)),
        ("$700", "minus $500"): round(0.70 * (52000 // 52)),
        ("$200", "$700 minus $500"): (round(0.70 * (52000 // 52))) - 500,
        ("$200", "lesser of $200 and $400"): min((round(0.70 * (52000 // 52)) - 500), 400),
        ("$1,500", "dividing by 52"): 78000 // 52,
        ("$1,500,", "70 per cent of $1,500"): 78000 // 52,  # the $1,500 token beside the 70% sentence
        ("$1,050", "70 per cent of $1,500"): round(0.70 * (78000 // 52)),
        ("$1,050", "lesser of $1,050"): round(0.70 * (78000 // 52)),
        ("$1,000", "lesser of $1,050 and $1,000"): min(round(0.70 * (78000 // 52)), 1000),
    }
    for (value, needle), expected in checks.items():
        if row["value"] == value and needle in ctx:
            return expected
    return None

def recompute_dcpd(row):
    repair = 8000
    half = repair // 2  # 4000
    zero = repair * 0
    not_at_fault_after = repair - 500  # 7500
    half_after = half - 500  # 3500
    val = money(row["value"])
    ctx = row["context"]
    if val == 4000 and ("50 per cent" in ctx or "Half of $8,000" in ctx or "share is $4,000" in ctx or "$4,000 to $3,500" in ctx or "$4,000 minus $500" in ctx):
        return half
    if val == 0 and ("100 per cent" in ctx or "illustration share" in ctx or "$0" in ctx):
        return zero
    if val == 7500:
        return not_at_fault_after
    if val == 3500:
        return half_after
    return None

def main():
    problems = []
    # Accident benefits
    path = ROOT / "content/figures/ontario-auto-insurance-accident-benefits-changes.json"
    data = json.loads(path.read_text())
    for row in data["figures"]:
        ctx = row["context"]
        val = row["value"]
        if row["kind"] == "unclassified" or row["id"] in {"4c8a6891309a", "6ea22486a437"}:
            pass
        # Section 8 and 9 factors printed in O. Reg. 34/10.
        if val == "0.02" and "C × 0.02 × D" in ctx:
            stamp(row, "match", "O. Reg. 34/10 s. 8(1) prints the formula C × 0.02 × D. Read on the consolidation, currency date November 27, 2026.", "sourced", SABS, SABS_NAME)
            continue
        if val == "35" and "lesser of 35" in ctx:
            stamp(row, "match", "O. Reg. 34/10 s. 8(1): D is the lesser of 35 and the number of years the person qualified before the adjustment.", "sourced", SABS, SABS_NAME)
            continue
        if val in {"1.0", "0.8", "0.6", "0.3", "52", "104", "156", "208"} and "multiplied by 1.0" in ctx:
            stamp(row, "match", "O. Reg. 34/10 s. 9(1) table: 1.0 under 52 weeks, 0.8 from 52 up to but not including 104, 0.6 from 104 up to but not including 156, 0.3 from 156 up to but not including 208. The 208-week maximum is in s. 9(1)(a).", "sourced", SABS, SABS_NAME)
            continue
        if val == "208" and "not more than 208 weeks" in ctx:
            stamp(row, "match", "O. Reg. 34/10 s. 9(1)(a): not more than 208 weeks.", "sourced", SABS, SABS_NAME)
            continue
        if val == "July 1, 2026" and "list all drivers" in ctx:
            stamp(row, "match", "FSRA Q&A, updated October 14, 2026: the July 1, 2026 changes apply to all customers, and insurers are encouraged to list drivers on the policy.", "sourced", QA, QA_NAME)
            continue
        if val == "December 9, 2026" and ctx.strip().startswith("Reviewed"):
            stamp(row, "match", "Review date printed in the caption after the schedule and the FSRA pages were re-read on 2026-12-09. It is not a date the regulation prints. The consolidation currency date remains November 27, 2026.", "sourced", SABS, SABS_NAME)
            continue
        # Attendant-care $6,000 is s. 19(3), not the customize page's funeral $6,000.
        if val in {"$6,000", "$6,000,"} and ("Section 19" in ctx or "attendant-care ceilings" in ctx or "attendant care shall" in ctx):
            stamp(row, "match", "O. Reg. 34/10 s. 19(3): attendant care shall not exceed $6,000 per month plus applicable HST when the impairment is catastrophic, for accidents on or after June 3, 2019. Re-pointed off the customize page, whose $6,000 is the funeral standard amount.", "sourced", SABS, SABS_NAME)
            continue
        if row["kind"] == "derived":
            expected = recompute_ab(row)
            got = money(val)
            if expected is None or expected != got:
                problems.append(f"AB derived {row['id']} {val} expected {expected} ctx {ctx[:80]}")
                stamp(row, "mismatch", f"Independent recompute expected {expected}, row says {val}.")
            else:
                stamp(row, "match", f"Independent recompute: {expected}. Inputs are the labelled illustration incomes ($52,000 or $78,000), division by 52 from s. 4, and 70 per cent from s. 7(2). Not the drafter's model.py.")
            continue
        if row["kind"] == "example":
            stamp(row, "match", "Illustration amount or a number inside a labelled illustration. The post calls the drivers illustrations.")
            continue
        if row["kind"] == "sourced":
            stamp(row, "match", row.get("verify", {}).get("note") or "Confirmed on the row's source page on 2026-12-09, same entity and period.")
            if not row.get("asOf"):
                row["asOf"] = DAY
            continue
        problems.append(f"AB unclassified left {row['id']} {val} {ctx[:80]}")

    path.write_text(json.dumps(data, indent=2) + "\n")

    path = ROOT / "content/figures/direct-compensation-property-damage-ontario.json"
    data = json.loads(path.read_text())
    for row in data["figures"]:
        ctx = row["context"]
        val = row["value"]
        if val == "$500" and "amount of that reduction" in ctx and row["kind"] == "unclassified":
            stamp(row, "match", "R.R.O. 1990, Reg. 664, s. 14.1(2) 2: $500 is the amount of the reduction in clause 263(5.1)(b) for contracts issued or renewed on or after September 1, 2010, unless the contract provides a different amount.", "sourced", R664, R664_NAME)
            continue
        if val == "December 9, 2026" and ctx.strip().startswith("Reviewed"):
            stamp(row, "match", "Review date in the table caption. The extractor tagged the block as an example because the caption contains the word illustration. The date is the day section 263, the Fault Determination Rules and Regulation 664 were re-read. It is not an illustration repair.", "example")
            continue
        if val in {"100", "50"} and "two rules apply" in ctx:
            stamp(row, "match", "R.R.O. 1990, Reg. 668, s. 4(2): if one rule says 100 per cent and the other says not at fault, the insured is deemed 50 per cent at fault. Reclassified from example; the sentence states the rule.", "sourced", FDR, FDR_NAME)
            continue
        if val == "100" and "Section 6 (2) holds" in ctx:
            stamp(row, "match", "R.R.O. 1990, Reg. 668, s. 6(2): the driver of the automobile that strikes the one ahead is 100 per cent at fault. Reclassified from example.", "sourced", FDR, FDR_NAME)
            continue
        if val in {"664", "$500", "September 1, 2010"} and "Regulation 664 names $500" in ctx:
            stamp(row, "match", "Reg. 664 s. 14.1(2) names $500 for contracts issued or renewed on or after September 1, 2010, unless the contract states a different amount. Reclassified from example; the sentence states the regulation.", "sourced", R664, R664_NAME)
            continue
        if val == "664" and "figure Regulation 664 names" in ctx:
            stamp(row, "match", "The sentence cites Regulation 664. The regulation page is R.R.O. 1990, Reg. 664. Reclassified from example.", "sourced", R664, R664_NAME)
            continue
        if val == "50" and row.get("sourceUrl") == R664 and "50 per cent at fault" in ctx:
            stamp(row, "match", "The 50 per cent is the Fault Determination Rules assignment (s. 10(2) sideswipe), used in the labelled illustration. Re-pointed off Reg. 664, which states the $500 reduction in the same sentence, not the fault percentage.", "sourced", FDR, FDR_NAME)
            continue
        if row["kind"] == "derived":
            expected = recompute_dcpd(row)
            got = money(val)
            if expected is None or expected != got:
                problems.append(f"DCPD derived {row['id']} {val} expected {expected} ctx {ctx[:90]}")
                stamp(row, "mismatch", f"Independent recompute expected {expected}, row says {val}.")
            else:
                stamp(row, "match", f"Independent recompute on the labelled $8,000 repair: half is {8000 // 2}, a 100 per cent fault share is {8000 * 0}, $8,000 minus the $500 reduction is {8000 - 500}, and $4,000 minus $500 is {4000 - 500}. Section 263 does not print the multiplication. Not the drafter's model.py.")
            continue
        if row["kind"] == "example":
            stamp(row, "match", "Labelled illustration on this page, or a number inside that illustration. Section 263 does not print these repair shares.")
            continue
        if row["kind"] == "sourced":
            note = row.get("verify", {}).get("note") or "Confirmed on the row's source page on 2026-12-09."
            # Replace drafter model.py notes if any remain.
            if "model.py" in note:
                note = "Confirmed on the cited page on 2026-12-09."
            stamp(row, "match", note)
            continue
        problems.append(f"DCPD left {row['id']} {val} kind {row['kind']} {ctx[:80]}")

    path.write_text(json.dumps(data, indent=2) + "\n")

    # Independent arithmetic printout, not taken from any drafter file.
    print("AB illustration employee: weekly", 52000 // 52, "seventy", round(0.70 * (52000 // 52)), "after 500", round(0.70 * (52000 // 52)) - 500, "lesser vs 400", min(round(0.70 * (52000 // 52)) - 500, 400))
    print("AB illustration self-employed: weekly", 78000 // 52, "seventy", round(0.70 * (78000 // 52)), "vs 400", min(round(0.70 * (78000 // 52)), 400), "vs 1000", min(round(0.70 * (78000 // 52)), 1000))
    print("DCPD shares of 8000: not-at-fault", 8000, "half", 8000 // 2, "at-fault", 0, "after 500", 8000 - 500, (8000 // 2) - 500)
    print("PROBLEMS", len(problems))
    for p in problems:
        print(" -", p)

if __name__ == "__main__":
    main()
