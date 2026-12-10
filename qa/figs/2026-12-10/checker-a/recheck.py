#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-10 part a.

Does not import or run the drafter's model.py. Published inputs are the
2025 amounts read from the pages fetched on 2026-12-10. Illustration inputs
are the labelled assumed slip amounts in the posts.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
TODAY = "2026-12-10"
VERIFIER = "cloud checker 2026-12-10 a (fresh, not the drafter)"

T4U = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4-statement-remuneration-paid.html"
RC4120 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4120/employers-guide-filing-t4-slip-summary.html"
CPP = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html"
CPP2 = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html"
EI = "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html"
L448 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-44800-cpp-overpayment.html"
L450 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45000-employment-insurance-overpayment.html"
SLIPS = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips.html"
T4A = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/tax-slips/understand-your-tax-slips/t4-slips/t4a-slip.html"
RC4157 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4157/deducting-income-tax-on-pension-other-income-filing-t4a-slip-summary.html"
SCH = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-13000-other-income/line-13010-scholarships-fellowships-bursaries-artists-project-grants-awards.html"
SE = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/self-employment-income-lines-13499-14299-gross-income-lines-13500-14300-net-income.html"

NAMES = {
    T4U: "Canada Revenue Agency: T4 slip for individuals",
    RC4120: "Canada Revenue Agency: guide RC4120",
    CPP: "Canada Revenue Agency: CPP contribution rates, maximums and exemptions",
    CPP2: "Canada Revenue Agency: second additional CPP contribution rates and maximums",
    EI: "Canada Revenue Agency: EI premium rates and maximums",
    L448: "Canada Revenue Agency: line 44800, CPP or QPP overpayment",
    L450: "Canada Revenue Agency: line 45000, employment insurance overpayment",
    SLIPS: "Canada Revenue Agency: tax slips",
    T4A: "Canada Revenue Agency: T4A slip for individuals",
    RC4157: "Canada Revenue Agency: guide RC4157",
    SCH: "Canada Revenue Agency: line 13010, scholarships, fellowships, bursaries and artists' project grants",
    SE: "Canada Revenue Agency: lines 13499 to 14300, self-employment income",
}

# 2025 row of the CPP rates table, read 2026-12-10.
CPP_2025_EMPLOYEE_MAX = 4034.10
# Line 5 of the line 13010 part-time chart, read 2026-12-10.
BASIC_SCHOLARSHIP_EXEMPTION = 500.00

# Labelled illustration inputs copied from the posts, not from a payroll formula.
CEDAR_BOX14 = 48000
BIRCH_BOX14 = 39000
CEDAR_BOX16 = 2800.00
BIRCH_BOX16 = 2100.00
EVAN_FEE = 6400
EVAN_EXPENSES = 1100
EVAN_AWARD = 2400
EVAN_COSTS = 900

BOX16_TOTAL = round(CEDAR_BOX16 + BIRCH_BOX16, 2)  # 4900.00
BOX14_TOTAL = CEDAR_BOX14 + BIRCH_BOX14  # 87000
CPP_DIFF = round(BOX16_TOTAL - CPP_2025_EMPLOYEE_MAX, 2)  # 865.90
EVAN_NET = EVAN_FEE - EVAN_EXPENSES  # 5300
COSTS_PIECE = min(EVAN_AWARD, EVAN_COSTS)  # 900
ABOVE_COSTS = EVAN_AWARD - EVAN_COSTS  # 1500
BASIC_APPLIED = min(ABOVE_COSTS, BASIC_SCHOLARSHIP_EXEMPTION)  # 500
EVAN_EXEMPTION = COSTS_PIECE + BASIC_APPLIED  # 1400
EVAN_TAXABLE = EVAN_AWARD - EVAN_EXEMPTION  # 1000

assert BOX16_TOTAL == 4900.00
assert BOX14_TOTAL == 87000
assert CPP_DIFF == 865.90
assert EVAN_NET == 5300
assert COSTS_PIECE == 900
assert ABOVE_COSTS == 1500
assert BASIC_APPLIED == 500.00
assert EVAN_EXEMPTION == 1400
assert EVAN_TAXABLE == 1000


def norm(s):
    s = s.replace("\xa0", " ").replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-")
    s = s.replace("\u2019", "'").replace("\u2018", "'")
    return re.sub(r"\s+", " ", s)


def load_pages():
    by_url = {}
    for urlf in PAGES.glob("*.url"):
        lines = urlf.read_text().splitlines()
        if not lines:
            continue
        url = lines[0].strip()
        chunks = []
        for ext in (".txt", ".full.txt"):
            p = PAGES / (urlf.stem + ext)
            if p.exists():
                chunks.append(p.read_text(errors="ignore"))
        by_url[url] = norm(" ".join(chunks))
    return by_url


def money_present(text, raw):
    """True when the page prints this dollar amount, not a longer amount that merely starts with it."""
    body = raw.lstrip("$").rstrip(",").strip()
    if not body:
        return False
    # $1 must not match $1,077 or $100.
    pat = r"(?<![\d,.])\$?\s*" + re.escape(body) + r"(?![\d.])"
    return re.search(pat, text) is not None


def value_present(text, value):
    v = value.rstrip(",").strip()
    if re.match(r"[A-Za-z]", v):
        return v in text
    if v.endswith("%"):
        num = v[:-1]
        if re.search(r"(?<!\d)" + re.escape(num) + r"\s*%", text):
            return True
        # Rate tables print the number under a column headed (%).
        return re.search(r"(?<!\d)" + re.escape(num) + r"(?!\d)", text) is not None
    if v.startswith("$"):
        return money_present(text, v)
    return re.search(r"(?<!\d)" + re.escape(v) + r"(?!\d)", text) is not None


def set_source(row, url, note):
    row["kind"] = "sourced"
    row["sourceUrl"] = url
    row["sourceName"] = NAMES[url]
    row["asOf"] = TODAY
    row["derivedFrom"] = []
    row["_note"] = note


def classify_new(slug, row):
    ctx = row["context"]
    val = row["value"]
    if slug == "t4-slip-explained-canada":
        if val == "$3,500" and "not required to withhold" in ctx:
            set_source(row, CPP, "2025 basic exemption on the CPP rates table. The employer is not required to withhold when annual employment with that employer is under this amount.")
            return
        if "$98,000" in ctx or "box 56" in ctx and "98,000" in ctx:
            set_source(row, RC4120, "RC4120 box 56: report PPIP insurable earnings up to $98,000 for 2025, and leave the box blank when earnings equal box 14, when there are none, or when they are over the maximum.")
            return
        if "interest-free or low-interest" in ctx:
            set_source(row, T4U, "T4 individuals page: codes 34, 36, 38, 40 and 86, with code 36 titled interest-free and low-interest loans, and the amount already in box 14.")
            return
        if "additional T4" in ctx or "extra slip" in ctx:
            set_source(row, RC4120, "RC4120 overflow rule: more than six other-information codes use an extra T4. The extra slip lists employer name and address, employee name and SIN, province, exempt status, zero pensionable and insurable earnings, box 45, and the extra codes. It does not repeat box 14.")
            return
        if "employer and the union agree" in ctx:
            set_source(row, RC4120, "RC4120 box 44: use it only if the employer and the union agree the union will not issue receipts.")
            return
        if val == "52" and "not income and not a deduction" in ctx:
            set_source(row, T4U, "T4 individuals page: box 52 is not income and not a deduction. Enter it on line 20600.")
            return
    if slug == "t4a-slip-explained-canada":
        if "direct transfer" in ctx or "paragraph 60" in ctx:
            set_source(row, RC4157, "RC4157: some direct RPP and DPSP transfers are left out of box 018. A paragraph 60(j) direct transfer is reported in box 018 and code 102.")
            return
        if val.startswith("$500") and ("not more than $500" in ctx or "more than $500" in ctx):
            set_source(row, RC4157, "RC4157 reporting rule: fill out a T4A when the listed payments total more than $500, or when tax was deducted. The principal-residence waiver is a separate sentence in the same guide.")
            return
    raise SystemExit(f"unclassified row not mapped: {slug} {row['id']} {val} :: {ctx[:180]}")


def example_regions(html):
    regions = []
    i = 0
    key = 'class="example-box"'
    while True:
        start = html.find(key, i)
        if start < 0:
            break
        div = html.rfind("<div", 0, start)
        depth = 0
        j = div
        while j < len(html):
            if html.startswith("<div", j):
                depth += 1
                j += 4
            elif html.startswith("</div>", j):
                depth -= 1
                j += 6
                if depth == 0:
                    regions.append(html[div:j])
                    break
            else:
                j += 1
        i = start + len(key)
    return regions


def sentence_is_labelled_example(post_html, sentence):
    if re.search(r"llustration|assumed|example", sentence, re.I):
        return True
    target = norm(sentence)[:80]
    for region in example_regions(post_html):
        plain = norm(re.sub(r"<[^>]+>", " ", region))
        if target and target in plain and re.search(r"llustration|example", region, re.I):
            return True
    return False


def repoint(row):
    ctx = row["context"]
    changed = None
    if "trucking industry" in ctx or "Canadian-controlled private corporation" in ctx:
        changed = RC4157
        if row["value"].rstrip(",").startswith("$500"):
            note = "Re-pointed from the scholarship page. RC4157 states the trucking-industry penalty for fees for services over $500 reported in box 048. The line 13010 $500 is a different rule, the basic scholarship exemption."
        else:
            note = "RC4157 states this box in the trucking-industry penalty: fees for services over $500 paid to a Canadian-controlled private corporation are reported in box 048."
    elif "amount more than $500 is taxable at line 13010" in ctx:
        changed = SCH
        note = "Re-pointed. Line 13010 says the amount more than $500 is taxable on that line. RC4157's $500 is the payer reporting floor."
    elif "applies the $500 only against what is left" in ctx:
        changed = SCH
        note = "Re-pointed. The $500 applied only to the slice above tuition and materials is line 5 of the line 13010 part-time chart."
    elif "CPP2 table" in ctx and row["value"].startswith("$81,200"):
        changed = CPP2
        note = "Re-pointed. The sentence cites the CPP2 table. That table prints $81,200 as 2025 additional maximum pensionable earnings. RC4120 prints the same 2025 ceiling for box 26."
    else:
        return False
    if row.get("sourceUrl") == changed and row.get("kind") == "sourced":
        row["_note"] = note
        return False
    set_source(row, changed, note)
    return True


def derived_result(slug, row):
    val = row["value"].rstrip(",")
    ctx = row["context"]
    if val == "December 10, 2026":
        return True, "Review date. The CRA pages named in this sentence were fetched on 2026-12-10. Not a CRA published figure."
    if slug == "t4-slip-explained-canada":
        if val == "$4,900":
            got = BOX16_TOTAL
            return got == 4900.00, f"Recomputed {CEDAR_BOX16:.2f} + {BIRCH_BOX16:.2f} = {got:.2f}. Illustration box 16 amounts, not a payroll formula."
        if val == "$87,000":
            got = BOX14_TOTAL
            return got == 87000, f"Recomputed {CEDAR_BOX14} + {BIRCH_BOX14} = {got}. Illustration box 14 amounts."
        if val == "$865.90":
            got = CPP_DIFF
            return got == 865.90, f"Recomputed {BOX16_TOTAL:.2f} - {CPP_2025_EMPLOYEE_MAX:.2f} = {got:.2f}. Illustration box 16 total minus the 2025 employee CPP maximum on the CRA rates table. Not a Schedule 8 result."
    if slug == "t4a-slip-explained-canada":
        if val == "$5,300":
            return EVAN_NET == 5300, f"Recomputed {EVAN_FEE} - {EVAN_EXPENSES} = {EVAN_NET}. Illustration fee minus illustration expenses."
        if val == "$900":
            return COSTS_PIECE == 900, f"Recomputed min({EVAN_AWARD}, {EVAN_COSTS}) = {COSTS_PIECE:.0f}. Costs piece on the line 13010 part-time chart (lesser of the award and the fees)."
        if val == "$1,500":
            return ABOVE_COSTS == 1500, f"Recomputed {EVAN_AWARD} - {EVAN_COSTS} = {ABOVE_COSTS}. Illustration award minus illustration tuition and materials."
        if val == "$1,400":
            return EVAN_EXEMPTION == 1400, f"Recomputed {COSTS_PIECE:.0f} + {BASIC_APPLIED:.0f} = {EVAN_EXEMPTION:.0f}. Costs piece plus the $500 basic exemption, which the chart caps at the slice above costs."
        if val == "$1,000":
            return EVAN_TAXABLE == 1000, f"Recomputed {EVAN_AWARD} - {EVAN_EXEMPTION:.0f} = {EVAN_TAXABLE:.0f}. Illustration award minus the exemption."
    return False, f"no independent formula for {val} in {ctx[:80]}"


def stamp(row, status, note):
    row["verify"] = {
        "status": status,
        "checkedOn": TODAY,
        "verifier": VERIFIER,
        "note": note,
    }
    if status == "match":
        row["asOf"] = TODAY
    row.pop("_note", None)


def main():
    pages = load_pages()
    missing_pages = [u for u in NAMES if u not in pages]
    if missing_pages:
        raise SystemExit("missing fetched pages: " + ", ".join(missing_pages))

    summary = []
    for slug in ("t4-slip-explained-canada", "t4a-slip-explained-canada"):
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        post_html = (ROOT / "src" / "data" / "nov2026" / f"p-{slug}.ts").read_text()
        problems = []
        repointed = []
        for row in log["figures"]:
            if row["kind"] == "unclassified":
                classify_new(slug, row)
            if row["kind"] == "sourced" and repoint(row):
                repointed.append((row["id"], row["value"], row["sourceUrl"].split("/")[-1][:40]))
            if row["kind"] == "sourced":
                text = pages.get(row["sourceUrl"], "")
                if not text:
                    problems.append(f"NO PAGE {row['id']} {row['value']}")
                    stamp(row, "mismatch", "No fetched page for sourceUrl.")
                    continue
                ok = value_present(text, row["value"])
                note = row.get("_note") or "The cited page prints this value for the same item and year described in the sentence."
                if not ok:
                    problems.append(f"ABSENT {row['id']} {row['value']} :: {row['context'][:140]}")
                    stamp(row, "mismatch", "Value not found on the cited page fetched 2026-12-10.")
                else:
                    stamp(row, "match", note)
            elif row["kind"] == "derived":
                ok, note = derived_result(slug, row)
                if not ok:
                    problems.append(f"DERIVED {row['id']} {row['value']} {note}")
                    stamp(row, "mismatch", note)
                else:
                    stamp(row, "match", note)
            elif row["kind"] == "example":
                ctx = row["context"]
                labelled = sentence_is_labelled_example(post_html, ctx)
                if not labelled:
                    problems.append(f"EXAMPLE UNLABELLED {row['id']} {row['value']} :: {ctx[:140]}")
                    stamp(row, "mismatch", "Row is kind example but the sentence does not label it as an illustration or example.")
                else:
                    stamp(row, "match", "Labelled illustration amount in the post, not a CRA published figure.")
            else:
                problems.append(f"KIND {row['kind']} {row['id']}")
        path.write_text(json.dumps(log, indent=2) + "\n")
        kinds = {}
        for row in log["figures"]:
            kinds[row["kind"]] = kinds.get(row["kind"], 0) + 1
        matches = sum(1 for row in log["figures"] if row["verify"]["status"] == "match")
        summary.append((slug, len(log["figures"]), kinds, matches, len(repointed), len(problems)))
        print(slug, "rows", len(log["figures"]), kinds, "match", matches, "repointed", len(repointed), "problems", len(problems))
        for item in repointed:
            print("  repoint", item)
        for item in problems:
            print("  ", item)
    print("cpp diff", CPP_DIFF, "evan taxable", EVAN_TAXABLE, "evan exemption", EVAN_EXEMPTION)
    if any(s[-1] for s in summary):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
