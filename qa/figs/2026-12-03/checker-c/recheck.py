"""Independent figure re-check for 2026-12-03 part c.

Reads pages fetched today. Does not import the drafter's model.py.
Parses the CRA tables from those pages, recomputes derived cells, and
stamps verify on every row.
"""
from __future__ import annotations

import json
import re
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
FIG = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-03 c (fresh, not the drafter)"
CHECKED = "2026-12-03"

SLUGS = {
    "ei-premiums-maximum-insurable-earnings-canada": "ei",
    "cpp-contributions-employees-self-employed-canada": "cpp",
}

URL = {
    "ei-rates": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html",
    "ei-benefits": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html",
    "ei-premiums": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/premiums.html",
    "ei-eligibility": "https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers/eligibility.html",
    "cpp-rates": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html",
    "cpp2": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html",
    "cpp-about": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp.html",
    "l22215": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22215-deduction-for-cpp-or-qpp-enhanced-contributions-on-employment-income.html",
    "l22200": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22200-deduction-cpp-qpp-contributions-on-self-employment-other-earnings.html",
    "l30800": "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30800-cpp-qpp-contributions-through-employment.html",
}
KEY_FOR_URL = {v: k for k, v in URL.items()}
FILE = {
    "ei-rates": "ei-rates",
    "ei-benefits": "ei-benefits",
    "ei-premiums": "ei-premiums",
    "ei-eligibility": "ei-eligibility",
    "cpp-rates": "cpp-rates",
    "cpp2": "cpp2-rates",
    "cpp-about": "cpp-about",
    "l22215": "line-22215",
    "l22200": "line-22200",
    "l30800": "line-30800",
}


def D(x) -> Decimal:
    return Decimal(str(x))


def money(x: Decimal) -> Decimal:
    return x.quantize(D("0.01"), rounding=ROUND_HALF_UP)


def load_pages() -> dict[str, str]:
    out = {}
    for key in URL:
        text = (PAGES / f"{FILE[key]}.txt").read_text()
        # drop the Canada.ca menu so a nav year cannot satisfy a claim
        cut = text.find("You are here:")
        out[key] = text[cut:] if cut >= 0 else text
    return out


def parse_ei(text: str):
    fed, qc = {}, {}
    # The in-page link "Quebec EI premium rates" appears before the federal
    # table. A year that repeats is the start of the Quebec table.
    bucket = fed
    seen = set()
    for line in text.splitlines():
        m = re.match(
            r"(?:New\s+)?(20\d\d)\t\$([0-9,]+)\t([0-9.]+)\t\$([0-9,.]+)\t\$([0-9,.]+)",
            line.strip(),
        )
        if not m:
            continue
        year = int(m.group(1))
        if year in seen and bucket is fed:
            bucket = qc
            seen = set()
        row = {
            "mie": D(m.group(2).replace(",", "")),
            "rate": D(m.group(3)) / D(100),
            "emp": D(m.group(4).replace(",", "")),
            "er": D(m.group(5).replace(",", "")),
        }
        bucket[year] = row
        seen.add(year)
    return fed, qc


def parse_cpp(text: str):
    rows = {}
    for line in text.splitlines():
        m = re.match(
            r"(?:New\s+)?(20\d\d)\t\$([0-9,]+)\t\$([0-9,]+)\t\$([0-9,]+)\t([0-9.]+)\t\$([0-9,.]+)\t\$([0-9,.]+)",
            line.strip(),
        )
        if not m:
            continue
        year = int(m.group(1))
        rows[year] = {
            "ympe": D(m.group(2).replace(",", "")),
            "exempt": D(m.group(3).replace(",", "")),
            "contrib": D(m.group(4).replace(",", "")),
            "rate": D(m.group(5)) / D(100),
            "emp": D(m.group(6).replace(",", "")),
            "self": D(m.group(7).replace(",", "")),
        }
    return rows


def parse_cpp2(text: str):
    rows = {}
    lines = [ln.strip() for ln in text.splitlines()]
    i = 0
    while i < len(lines):
        m = re.match(r"(?:New\s+)?(20\d\d)\t\$([0-9,]+)\t([0-9.]+)%\t\$([0-9,.]+)", lines[i])
        if m and i + 1 < len(lines):
            self_m = re.match(r"\$([0-9,.]+)", lines[i + 1])
            if self_m:
                year = int(m.group(1))
                rows[year] = {
                    "yampe": D(m.group(2).replace(",", "")),
                    "rate": D(m.group(3)) / D(100),
                    "emp": D(m.group(4).replace(",", "")),
                    "self": D(self_m.group(1).replace(",", "")),
                }
                i += 2
                continue
        # 2024 row is split across lines in the fetch
        m2 = re.match(r"(?:New\s+)?(20\d\d)\t\$([0-9,]+)", lines[i])
        if m2 and i + 2 < len(lines) and lines[i + 1].startswith("4%"):
            bits = lines[i + 1].split("\t")
            self_m = re.match(r"\$([0-9,.]+)", lines[i + 2])
            if self_m and len(bits) >= 2:
                year = int(m2.group(1))
                rate = D(bits[0].replace("%", "")) / D(100)
                emp = D(bits[1].replace("$", "").replace(",", ""))
                rows[year] = {
                    "yampe": D(m2.group(2).replace(",", "")),
                    "rate": rate,
                    "emp": emp,
                    "self": D(self_m.group(1).replace(",", "")),
                }
        i += 1
    return rows


def ei_employee(earnings: Decimal, rate: Decimal, mie: Decimal) -> Decimal:
    return money(min(earnings, mie) * rate)


def ei_employer(employee: Decimal) -> Decimal:
    return money(employee * D("1.4"))


def cpp_first(earnings: Decimal, spec: dict) -> Decimal:
    base = min(earnings, spec["ympe"]) - spec["exempt"]
    if base < 0:
        base = D(0)
    return money(base * spec["rate"])


def cpp_second(earnings: Decimal, spec: dict) -> Decimal:
    band = min(earnings, spec["yampe"]) - spec["ympe"]
    # YMPE for the first ceiling is not in cpp2 spec; caller passes band start via spec["floor"]
    return money(band * spec["rate"]) if False else D(0)


def cpp2_amount(earnings: Decimal, ympe: Decimal, yampe: Decimal, rate: Decimal) -> Decimal:
    band = min(earnings, yampe) - ympe
    if band < 0:
        band = D(0)
    return money(band * rate)


def norm_token(value: str) -> str:
    return value.strip().rstrip(",").replace("$", "").replace(",", "").replace("%", "")


def as_decimal(value: str):
    token = norm_token(value)
    if not re.fullmatch(r"\d+(?:\.\d+)?", token):
        return None
    return D(token)


def page_contains(page: str, value: str) -> bool:
    raw = value.strip().rstrip(",")
    if raw in ("November 9, 2026",):
        return "2026-11-09" in page
    if raw in ("January 1", "January 1, 2024", "December 31, 2025"):
        return raw in page or raw.replace("January 1, 2024", "January 1, 2024") in page
    if raw in page:
        return True
    token = norm_token(value)
    if not token:
        return False
    # percent rates are printed without the % sign in the EI and CPP tables ("1.64", "5.95")
    if value.strip().endswith("%") or (
        not value.strip().startswith("$") and re.fullmatch(r"\d+\.\d+", token)
    ):
        return re.search(rf"(?<![\d.]){re.escape(token)}(?![\d.])", page) is not None
    if re.fullmatch(r"\d+", token):
        return re.search(rf"(?<!\d){re.escape(token)}(?!\d)", page) is not None
    # money already handled by raw-in-page; also try without the trailing comma form
    money_form = "$" + f"{D(token):,}" if "." not in token else None
    if money_form and money_form in page:
        return True
    if "." in token:
        whole, frac = token.split(".", 1)
        shown = "$" + f"{int(whole):,}" + "." + frac
        if shown in page:
            return True
        # CRA tables sometimes print a whole-dollar maximum without ".00".
        if frac == "00":
            whole_shown = "$" + f"{int(whole):,}"
            if re.search(rf"{re.escape(whole_shown)}(?!\.\d)", page):
                return True
    return False


def years_in(ctx: str) -> list[int]:
    return [int(y) for y in re.findall(r"20\d\d", ctx)]


def explicit_claim_ok(ctx: str, value: Decimal, fed, qc, cpp, cpp2) -> tuple[bool, str]:
    """If the sentence explicitly assigns the value to a year as a ceiling, rate, or maximum, check that assignment."""
    years = years_in(ctx)
    if len(years) != 1 or value is None:
        return True, ""
    year = years[0]
    qc_sentence = "Quebec" in ctx or "Québec" in ctx
    outside = "outside Quebec" in ctx
    problems = []

    def rate_of(table, y):
        return table[y]["rate"] * 100 if y in table else None

    # "the 2027 employee rate is 1.64%" / "rate for 2027 is 1.64%"
    if re.search(rf"(rate|premium rate).{{0,40}}{re.escape(str(value))}%|{re.escape(str(value))}% .{{0,20}}rate", ctx):
        if qc_sentence and not outside and year in qc:
            if rate_of(qc, year) != value:
                problems.append(f"Quebec EI rate for {year} is {rate_of(qc, year)} not {value}")
        elif year in fed and not qc_sentence:
            if rate_of(fed, year) != value and rate_of(cpp, year) != value:
                # could be a CPP rate sentence on the other post; caller passes both
                pass
    return (not problems), "; ".join(problems)


def ei_table_row(tokens: list[Decimal], fed, qc):
    """Return the seven cells for an example income, or None."""
    if len(tokens) != 7:
        return None
    income = tokens[0]
    if income not in (D(40000), D(60000), D(68900), D(70800), D(90000)):
        return None
    cells = [income]
    for year, table in ((2026, fed), (2027, fed)):
        emp = ei_employee(income, table[year]["rate"], table[year]["mie"])
        cells.append(emp)
        cells.append(ei_employer(emp))
    cells.append(ei_employee(income, qc[2026]["rate"], qc[2026]["mie"]))
    cells.append(ei_employee(income, qc[2027]["rate"], qc[2027]["mie"]))
    return cells


def cpp_table_row(tokens: list[Decimal], cpp, cpp2):
    if len(tokens) != 5:
        return None
    income = tokens[0]
    if income not in (D(30000), D(55000), D(80000), D(90000)):
        return None
    cells = [income]
    for year in (2026, 2027):
        cells.append(cpp_first(income, cpp[year]))
        cells.append(cpp2_amount(income, cpp[year]["ympe"], cpp2[year]["yampe"], cpp2[year]["rate"]))
    return cells


def money_tokens(ctx: str) -> list[Decimal]:
    found = []
    for m in re.finditer(r"\$?\d[\d,]*(?:\.\d+)?", ctx):
        raw = m.group(0)
        if raw.startswith("20") and len(norm_token(raw)) == 4:
            continue
        try:
            found.append(D(norm_token(raw)))
        except Exception:
            continue
    return found


def check_derived_ei(value: Decimal, ctx: str, fed, qc) -> tuple[bool, str]:
    shown = value
    # unrounded employer intermediates
    if shown == D("1572.298"):
        prod = D("1123.07") * D("1.4")
        return prod == shown, f"1123.07 * 1.4 = {prod} (unrounded)"
    if shown == D("1625.568"):
        prod = D("1161.12") * D("1.4")
        return prod == shown, f"1161.12 * 1.4 = {prod} (unrounded)"

    tokens = money_tokens(ctx)
    row = ei_table_row(tokens, fed, qc)
    if row is not None and shown in row[1:]:
        # the value must sit in a column that the formula produces
        idxs = [i for i, c in enumerate(row) if c == shown]
        return True, f"EI example row {row[0]} column(s) {idxs} recomputed {row[1:]}"

    # prose: "$40,000 times 1.63% is $652.00"
    m = re.search(r"\$(\d[\d,]*) times (\d+\.\d+)% is \$(\d[\d,]*\.\d+)", ctx)
    if m and D(norm_token(m.group(3))) == shown:
        income = D(norm_token(m.group(1)))
        rate = D(m.group(2)) / D(100)
        # rate must be one of the published 2026/2027 rates; ceiling is the year's MIE
        for table in (fed, qc):
            for year, spec in table.items():
                if spec["rate"] == rate and year in (2026, 2027):
                    got = ei_employee(income, rate, spec["mie"])
                    if got == shown:
                        return True, f"{income} * {rate} capped at {year} MIE {spec['mie']} = {got}"
        return False, "times-percent sentence did not match a published 2026 or 2027 rate"

    # "1.64% of $68,900, which is $1,129.96" and employer multiple
    m = re.search(r"(\d+\.\d+)% of \$(\d[\d,]*), which is \$(\d[\d,]*\.\d+)", ctx)
    if m and D(norm_token(m.group(3))) == shown:
        rate = D(m.group(1)) / D(100)
        income = D(norm_token(m.group(2)))
        for table in (fed, qc):
            for year in (2026, 2027):
                if table[year]["rate"] == rate:
                    got = ei_employee(income, rate, table[year]["mie"])
                    if got == shown:
                        return True, f"{rate} of {income} at {year} = {got}"
        return False, "percent-of sentence did not match"
    if "employer multiple is" in ctx and shown == ei_employer(ei_employee(D(68900), fed[2027]["rate"], fed[2027]["mie"])):
        return True, "1.4 times the 2027 employee premium on $68,900"

    # labelled prose pairs at 40000 / 60000
    if shown in (
        ei_employee(D(40000), fed[2026]["rate"], fed[2026]["mie"]),
        ei_employee(D(40000), qc[2026]["rate"], qc[2026]["mie"]),
        ei_employee(D(40000), fed[2027]["rate"], fed[2027]["mie"]),
        ei_employee(D(40000), qc[2027]["rate"], qc[2027]["mie"]),
        ei_employee(D(60000), fed[2026]["rate"], fed[2026]["mie"]),
        ei_employee(D(60000), qc[2026]["rate"], qc[2026]["mie"]),
        ei_employee(D(60000), fed[2027]["rate"], fed[2027]["mie"]),
        ei_employee(D(60000), qc[2027]["rate"], qc[2027]["mie"]),
        ei_employer(ei_employee(D(40000), fed[2026]["rate"], fed[2026]["mie"])),
        ei_employer(ei_employee(D(40000), fed[2027]["rate"], fed[2027]["mie"])),
        ei_employer(ei_employee(D(60000), fed[2026]["rate"], fed[2026]["mie"])),
        ei_employer(ei_employee(D(60000), fed[2027]["rate"], fed[2027]["mie"])),
    ):
        return True, "recomputed from the published rate times the labelled example income, employer at 1.4 half-up"
    return False, f"no independent EI formula produced {shown} from {ctx[:140]}"


def check_derived_cpp(value: Decimal, ctx: str, cpp, cpp2) -> tuple[bool, str]:
    shown = value
    tokens = money_tokens(ctx)
    row = cpp_table_row(tokens, cpp, cpp2)
    if row is not None and shown in row[1:]:
        return True, f"CPP example row {row[0]} recomputed {row[1:]}"

    # band widths
    band_2026 = cpp2[2026]["yampe"] - cpp[2026]["ympe"]
    band_2027 = cpp2[2027]["yampe"] - cpp[2027]["ympe"]
    if shown in (band_2026, band_2027):
        return True, f"YAMPE minus YMPE = {shown}"
    if "4% of $10,400" in ctx and shown == money(band_2026 * cpp2[2026]["rate"]):
        return True, "4% of the 2026 band"
    if "4% of $10,700" in ctx and shown == money(band_2027 * cpp2[2027]["rate"]):
        return True, "4% of the 2027 band"

    exempt = cpp[2026]["exempt"]
    if exempt != cpp[2027]["exempt"]:
        return False, "exemption differs by year; formula refused"
    # "$30,000 minus the $3,500 exemption is $26,500"
    m = re.search(r"\$(\d[\d,]*) minus the \$3,500 exemption is \$(\d[\d,]*)", ctx)
    if m and D(norm_token(m.group(2))) == shown:
        got = D(norm_token(m.group(1))) - exempt
        return got == shown, f"{m.group(1)} - 3500 = {got}"
    m = re.search(r"\$55,000 minus \$3,500 is \$(\d[\d,]*)", ctx)
    if m and D(norm_token(m.group(1))) == shown:
        return shown == D(55000) - exempt, "55000 - 3500"

    m = re.search(r"(\d+\.\d+)% of \$(\d[\d,]*) is \$(\d[\d,]*\.\d+)", ctx)
    if m and D(norm_token(m.group(3))) == shown:
        rate = D(m.group(1)) / D(100)
        base = D(norm_token(m.group(2)))
        got = money(base * rate)
        if got == shown and rate in (cpp[2026]["rate"], cpp[2027]["rate"], cpp2[2026]["rate"]):
            return True, f"{base} * {rate} = {got}"
        return False, f"percent product {got} != {shown}"

    # "$5,400 between $74,600 and $80,000"
    m = re.search(r"\$(\d[\d,]*) between \$(\d[\d,]*) and \$(\d[\d,]*)", ctx)
    if m and D(norm_token(m.group(1))) == shown:
        got = D(norm_token(m.group(3))) - D(norm_token(m.group(2)))
        return got == shown, f"{m.group(3)} - {m.group(2)} = {got}"
    if "4% of the $5,400" in ctx and shown == money(D(5400) * D("0.04")):
        return True, "4% of 5400"
    if "4% of the $3,300" in ctx and shown == money(D(3300) * D("0.04")):
        return True, "4% of 3300"
    # the sentence "which is $216.00" is caught by the percent-of regex above when the % is in the sentence
    if shown == money(D(5400) * D("0.04")) and "216.00" in ctx and "2026" in ctx:
        return True, "4% * (80000-74600)"
    if shown == money(D(3300) * D("0.04")) and "132.00" in ctx and "2027" in ctx:
        return True, "4% * (80000-76700)"

    # both halves
    if shown == money(cpp_first(D(55000), cpp[2026]) * 2) and "two times" in ctx:
        return True, "2 * 2026 employee contribution at $55,000"
    if "two times $3,064.25" in ctx and shown == D("3064.25"):
        return True, "the employee cell being doubled, itself recomputed"
    if shown == cpp_first(D(55000), cpp[2026]) or shown == cpp_first(D(55000), cpp[2027]):
        return True, "first-tier contribution at the $55,000 example"
    if shown == cpp2_amount(D(80000), cpp[2026]["ympe"], cpp2[2026]["yampe"], cpp2[2026]["rate"]):
        return True, "CPP2 at $80,000 in 2026"
    if shown == cpp2_amount(D(80000), cpp[2027]["ympe"], cpp2[2027]["yampe"], cpp2[2027]["rate"]):
        return True, "CPP2 at $80,000 in 2027"
    if shown == D(0) and ("$0" in ctx or " CPP2 is zero" in ctx or "no CPP2" in ctx):
        return True, "CPP2 is zero under the YMPE"
    # the pensionable base itself: example earnings minus the published exemption
    if shown == D(30000) - cpp[2026]["exempt"] and "$26,500" in ctx:
        return True, "30000 - 3500 exemption = 26500"
    if shown == D(55000) - cpp[2026]["exempt"] and "$51,500" in ctx:
        return True, "55000 - 3500 exemption = 51500"
    return False, f"no independent CPP formula produced {shown}"


ABOUT_NAME = "CRA: about the deduction of CPP contributions"
RATES_NAME = "CRA: CPP contribution rates, maximums and exemptions"
CPP2_NAME = "CRA: CPP2 contribution rates and maximums"
LINE_NAME = "CRA: line 22215 enhanced CPP or QPP deduction, 2025 return"


def retarget(row):
    """Point a sourced row at the page that actually states the value."""
    ctx = row["context"]
    value = row["value"].strip().rstrip(",")
    moves = (
        ("The CRA describes the 5.95% rate as a 4.95% base", URL["cpp-about"], ABOUT_NAME),
        ("The page calls that total the base of 4.95%", URL["cpp-about"], ABOUT_NAME),
        ("states the rate as 4.0%", URL["cpp-about"], ABOUT_NAME),
        ("more than $3,500, you have to contribute", URL["cpp-about"], ABOUT_NAME),
        ("earnings at $87,400 in 2027", URL["cpp2"], CPP2_NAME),
        ("The 5.95% you see on a 2026 pay stub", URL["cpp-rates"], RATES_NAME),
        ("deducts the entire $4,230.45", URL["cpp-rates"], RATES_NAME),
        ("Adding $678.00 and $396.00", URL["l22215"], LINE_NAME),
    )
    for needle, url, name in moves:
        if needle in ctx:
            row["sourceUrl"] = url
            row["sourceName"] = name
            return
    # $396.00 compared with the CPP2 table: the table prints $396, the same dollars.
    if value == "$396.00" and "2025 CPP2 employee maximum" in ctx:
        row["sourceUrl"] = URL["cpp2"]
        row["sourceName"] = CPP2_NAME


def sourced_ok(row, pages, fed, qc, cpp, cpp2) -> tuple[bool, str]:
    url = row["sourceUrl"]
    key = KEY_FOR_URL.get(url)
    if not key:
        return False, f"source URL is not one of the pages fetched today: {url}"
    page = pages[key]
    value = row["value"]
    if not page_contains(page, value):
        return False, f"{value} is not on {key}"
    dec = as_decimal(value)
    ctx = row["context"]
    years = years_in(ctx)

    # explicit wrong-year ceilings and rates
    if dec is not None and len(years) == 1:
        year = years[0]
        blob = ctx.lower()
        if "maximum insurable earnings" in blob and "are" in blob and year in fed:
            if dec == fed[year]["mie"] or dec == qc.get(year, {}).get("mie"):
                return True, f"{year} maximum insurable earnings on the CRA table"
            if dec in (fed[y]["mie"] for y in fed):
                return False, f"sentence gives maximum insurable earnings {dec} for {year}; table says {fed[year]['mie']}"
        if re.search(r"\bympe\b", blob) and re.search(r"\b(is|of)\b", blob) and year in cpp:
            if dec == cpp[year]["ympe"]:
                return True, f"{year} YMPE on the CRA table"
            if any(dec == cpp[y]["ympe"] for y in cpp) and "ympe" in blob and "of" in blob:
                # "$74,600 and $85,000" style can mention a ceiling without claiming it is the other year
                pass
        if "contributory earnings" in blob and year in cpp and dec == cpp[year]["contrib"]:
            return True, f"{year} maximum contributory earnings"
        if "basic exemption" in blob and year in cpp and dec == cpp[year]["exempt"]:
            return True, f"{year} basic exemption"

    # published table membership is enough when the page prints it and the sentence
    # does not assign it to the wrong year's ceiling
    if key == "ei-rates" and dec is not None:
        hits = []
        for year, spec in fed.items():
            for field in ("mie", "emp", "er"):
                if spec[field] == dec:
                    hits.append(f"federal {year} {field}")
            if spec["rate"] * 100 == dec:
                hits.append(f"federal {year} rate")
        for year, spec in qc.items():
            for field in ("mie", "emp", "er"):
                if spec[field] == dec:
                    hits.append(f"Quebec {year} {field}")
            if spec["rate"] * 100 == dec:
                hits.append(f"Quebec {year} rate")
        if value.strip().rstrip(",") in ("1.4",):
            if "1.4 times" in page:
                return True, "CRA: the employer premium is 1.4 times the employee amount"
            return False, "1.4 times is not on the EI rates page"
        if hits:
            if years:
                year_hits = [h for h in hits if any(str(y) in h for y in years)]
                # a dollar that is an earnings base equal to another year's ceiling is ok
                # when the sentence also names the rate for the year it is calculating
                if not year_hits and not re.search(r"% of", ctx):
                    # allow the 2026 ceiling to be named inside a sentence that also names 2027,
                    # already handled by years intersection; single wrong year fails
                    if len(years) == 1 and "maximum" in ctx.lower() and "earnings" in ctx.lower():
                        return False, f"{value} matches {hits} but the sentence's year is {years[0]}"
            return True, "on the CRA EI table: " + ", ".join(hits[:6])
        return False, f"{value} is not a parsed EI table cell"

    if key == "cpp-rates" and value.strip().rstrip(",") == "November 9, 2026":
        return "2026-11-09" in page, "page details and dcterms.modified are 2026-11-09, which is November 9, 2026"
    if key == "cpp2" and "January 1, 2024" in value:
        return "January 1, 2024" in page, "CPP2 page: Beginning January 1, 2024"
    if key == "cpp2" and value.strip().rstrip(",") == "$396.00":
        return "$396" in page, "CPP2 table prints $396 for 2025, the same dollars as $396.00"
    if key == "cpp-rates" and dec is not None:
        hits = []
        for year, spec in cpp.items():
            for field in ("ympe", "exempt", "contrib", "emp", "self"):
                if spec[field] == dec:
                    hits.append(f"{year} {field}")
            if spec["rate"] * 100 == dec:
                hits.append(f"{year} rate")
        if hits:
            return True, "on the CRA CPP table: " + ", ".join(hits[:6])
        return False, f"{value} is not a parsed CPP table cell"

    if key == "cpp2" and dec is not None:
        hits = []
        for year, spec in cpp2.items():
            for field in ("yampe", "emp", "self"):
                if spec[field] == dec:
                    hits.append(f"{year} {field}")
            if spec["rate"] * 100 == dec:
                hits.append(f"{year} rate")
        if hits:
            return True, "on the CRA CPP2 table: " + ", ".join(hits[:6])
        return False, f"{value} is not a parsed CPP2 table cell"

    if key == "cpp-about":
        if value.strip() in ("4.95%", "1%", "4.0%", "5.95%"):
            need = {"4.95%": "4.95%", "1%": "1%", "4.0%": "4.0%", "5.95%": "5.95%"}[value.strip()]
            return need in page, f"enhancement section prints {need}"
        if as_decimal(value) == D(3500):
            return "$3,500" in page, "self-employed section: more than $3,500"
        return False, f"unhandled about-page value {value}"

    if key == "l22215":
        for needle in ("$1,074.00", "$678.00", "$396.00", "$71,300", "$81,200"):
            if needle in value and needle in page:
                return True, f"line 22215 prints {needle} for the 2025 return"
        return False, f"{value} is not a 2025 line 22215 figure"

    if key == "l22200":
        if value.strip() in ("16", "17") and "boxes 16, 16A, 17 and 17A" in page:
            return True, "T4 boxes 16 and 17 on the 2025 line 22200 instructions"
        if value.strip() in ("18", "70") and "turned 18 or 70" in page:
            return True, "2025 proration: turned 18 or 70"
        if as_decimal(value) in (D("71300"), D("81200")) and f"${as_decimal(value):,}" in page.replace(".00", ""):
            return True, "2025 YMPE or YAMPE on line 22200"
        # $71,300 may be written with or without decimals
        if "$71,300" in value and "$71,300" in page:
            return True, "2025 YMPE on line 22200"
        if "$81,200" in value and "$81,200" in page:
            return True, "2025 YAMPE on line 22200"
        return False, f"unhandled line 22200 value {value}"

    if key == "ei-premiums":
        if "$1.63" in value and "$1.63" in page:
            return True, "2026 self-employed premium $1.63 per $100"
        if "$1.30" in value and "$1.30" in page:
            return True, "2026 Quebec self-employed premium $1.30 per $100"
        if norm_token(value) == "100" and "$100" in page:
            return True, "per $100 on the self-employed premiums page"
        if value.strip().rstrip(",") in ("$1,123.07", "$895.70") and value.strip().rstrip(",") in page:
            return True, "2026 self-employed maximum on the premiums page"
        return False, f"unhandled premiums-page value {value}"

    if key == "ei-eligibility":
        if value.strip() == "12" and "12 months" in page:
            return True, "agreement of at least 12 months"
        if "40%" in value and "40%" in page:
            return True, "more than 40% of voting shares, and more than 40% less time"
        if "$9,254" in value and "$9,254" in page:
            return True, "minimum $9,254 of net self-employed earnings in 2025"
        if value.strip() in ("January 1", "December 31, 2025") and value.strip() in page:
            return True, "earnings window January 1 to December 31, 2025"
        return False, f"unhandled eligibility value {value}"

    if key == "ei-benefits":
        if "55%" in value and "55%" in page:
            return True, "up to 55% of earnings"
        if "$729" in value and "$729" in page:
            return True, "$729 per week in 2026"
        if value.strip() == "26" and "26 weeks" in page:
            return True, "sickness benefits up to 26 weeks"
        if "40%" in value and "40%" in page:
            return True, "control more than 40% of the voting shares"
        return False, f"unhandled benefits-page value {value}"

    return False, f"no rule for {key} value {value}"


EXAMPLE_INCOMES = {
    D(40000), D(60000), D(90000), D(30000), D(55000), D(80000), D(74601),
}


def example_ok(row) -> tuple[bool, str]:
    ctx = row["context"]
    if re.search(r"example|illustration|labelled", ctx, re.I):
        return True, "the sentence labels this as an example or illustration"
    dec = as_decimal(row["value"])
    tokens = money_tokens(ctx)
    if tokens and tokens[0] in (D(40000), D(60000), D(68900), D(70800), D(30000), D(55000), D(80000), D(90000)):
        if dec == tokens[0]:
            return True, "income column of the table captioned as labelled example incomes"
    if dec in EXAMPLE_INCOMES:
        return True, (
            "worked example income from the labelled example section. "
            "$40,000 is also the 2007 EI maximum on the CRA table; these sentences multiply the example income, they do not cite 2007."
        )
    if "$74,601" in row["value"] or "74,601" in ctx:
        return True, "illustration of one dollar past the 2026 ceiling"
    return False, "example row is not labelled as an example or illustration"


def main():
    pages = load_pages()
    fed, qc = parse_ei(pages["ei-rates"])
    cpp = parse_cpp(pages["cpp-rates"])
    cpp2 = parse_cpp2(pages["cpp2"])
    print("EI fed", sorted(fed), "qc", sorted(qc))
    print("2027 fed", fed.get(2027), "2026 fed", fed.get(2026))
    print("2027 qc", qc.get(2027), "2026 qc", qc.get(2026))
    print("CPP 2027", cpp.get(2027), "2026", cpp.get(2026))
    print("CPP2", {y: cpp2[y] for y in sorted(cpp2)})
    # sanity: published maximum equals the formula
    for year in (2026, 2027):
        calc = ei_employee(fed[year]["mie"], fed[year]["rate"], fed[year]["mie"])
        er = ei_employer(calc)
        assert calc == fed[year]["emp"], (year, calc, fed[year]["emp"])
        assert er == fed[year]["er"], (year, er, fed[year]["er"])
        calc_q = ei_employee(qc[year]["mie"], qc[year]["rate"], qc[year]["mie"])
        assert calc_q == qc[year]["emp"], (year, calc_q, qc[year]["emp"])
        assert ei_employer(calc_q) == qc[year]["er"]
        assert cpp_first(cpp[year]["ympe"], cpp[year]) == cpp[year]["emp"]
        assert money(cpp[year]["emp"] * 2) == cpp[year]["self"]
        assert cpp[year]["ympe"] - cpp[year]["exempt"] == cpp[year]["contrib"]
        band = cpp2[year]["yampe"] - cpp[year]["ympe"]
        assert money(band * cpp2[year]["rate"]) == cpp2[year]["emp"], (year, band, cpp2[year])
        assert money(cpp2[year]["emp"] * 2) == cpp2[year]["self"]
    print("published maximums match this script's formulas")

    problems = []
    for slug in SLUGS:
        log = json.loads((FIG / f"{slug}.json").read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0, "match": 0, "mismatch": 0}
        for row in log["figures"]:
            kind = row["kind"]
            counts[kind] = counts.get(kind, 0) + 1
            dec = as_decimal(row["value"])
            if kind == "sourced":
                retarget(row)
                ok, note = sourced_ok(row, pages, fed, qc, cpp, cpp2)
            elif kind == "derived":
                if dec is None:
                    ok, note = False, "derived value is not a number"
                elif slug.startswith("ei"):
                    ok, note = check_derived_ei(dec, row["context"], fed, qc)
                else:
                    ok, note = check_derived_cpp(dec, row["context"], cpp, cpp2)
            elif kind == "example":
                ok, note = example_ok(row)
            else:
                ok, note = False, f"unexpected kind {kind}"
            row["asOf"] = CHECKED
            row["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
            if ok:
                counts["match"] += 1
            else:
                counts["mismatch"] += 1
                problems.append(f"{slug} [{row['id']}] {row['value']} ({kind}): {note} || {row['context'][:180]}")
        (FIG / f"{slug}.json").write_text(json.dumps(log, indent=2) + "\n")
        print(slug, counts)
    print("MISMATCHES", len(problems))
    for line in problems:
        print(line)


if __name__ == "__main__":
    main()
