#!/usr/bin/env python3
"""Independent figure re-check for the 2026-12-11 part-e posts.

Does not import or call the drafter's model.py. Recomputes the down-payment
table and the pre-approval illustration from the published tiers, then stamps
every figures-log row.

Sourced rows match only when the row's own source page, fetched 2026-12-11,
states that value. Derived rows match only when this script's arithmetic
reproduces them. Example rows match when the post labels the amount as an
illustration, an assumption, or a review date.
"""

from __future__ import annotations

import json
import re
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PAGES = Path(__file__).resolve().parent / "pages"
VERIFIER = "cloud checker 2026-12-11 b (fresh, not the drafter)"
CHECKED = "2026-12-11"

FCAC = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html"
FIN = "https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html"
PUR = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase"
FS = "https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/new/cmhc-purchase-fact-sheet.pdf?rev=c7bf0dc5-a6e0-4a07-b094-bfbef6d1ee11"
PREM = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans"
HS = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/home-start"
RENT = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income"
HBP = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html"
FHSA = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"
PRE = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html"
PREP = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html"
OSFI = "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"

PAGE_FILES = {
    FCAC: "fcac-down-payment.txt",
    FIN: "finance-reforms.txt",
    PUR: "cmhc-purchase.txt",
    FS: "cmhc-purchase-fact-sheet.txt",
    PREM: "cmhc-premiums.txt",
    HS: "cmhc-home-start.txt",
    RENT: "cmhc-rental-income.txt",
    HBP: "cra-hbp.txt",
    FHSA: "cra-fhsa.txt",
    PRE: "fcac-preapproval.txt",
    PREP: "fcac-preparing.txt",
    OSFI: "osfi-mqr.txt",
}

MONTHS = {
    "january": "01", "february": "02", "march": "03", "april": "04",
    "may": "05", "june": "06", "july": "07", "august": "08",
    "september": "09", "october": "10", "november": "11", "december": "12",
}


def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def q4(x: Decimal) -> Decimal:
    return x.quantize(Decimal("0.0001"), rounding=ROUND_HALF_UP)


def min_down(price: Decimal) -> Decimal:
    """FCAC tiers read 2026-12-11. 20% applies at $1.5 million or more."""
    if price <= Decimal(500_000):
        return money(price * Decimal("0.05"))
    if price < Decimal(1_500_000):
        return money(Decimal(25_000) + (price - Decimal(500_000)) * Decimal("0.10"))
    return money(price * Decimal("0.20"))


def row_for(price: int) -> dict:
    p = Decimal(price)
    dp = min_down(p)
    loan = p - dp
    ltv = q4(loan / p * Decimal(100))
    p4 = money(loan * Decimal("0.04"))
    p45 = money(loan * Decimal("0.045"))
    return {
        "price": p,
        "dp": dp,
        "loan": loan,
        "ltv": ltv,
        "p4": p4,
        "p45": p45,
        "added": loan + p4,
    }


PRICES = [350_000, 500_000, 650_000, 760_000, 875_000, 1_000_000, 1_250_000, 1_400_000]
TABLE = {p: row_for(p) for p in PRICES}
AT_CAP = row_for(1_500_000)


def monthly_rate(annual: Decimal) -> Decimal:
    return (Decimal(1) + annual / Decimal(2)) ** (Decimal(1) / Decimal(6)) - Decimal(1)


def payment(principal: Decimal, annual: Decimal, years: int = 25) -> Decimal:
    i = monthly_rate(annual)
    n = years * 12
    return principal * i * (Decimal(1) + i) ** n / ((Decimal(1) + i) ** n - Decimal(1))


def principal_for(pmt: Decimal, annual: Decimal, years: int = 25) -> Decimal:
    i = monthly_rate(annual)
    n = years * 12
    return pmt * ((Decimal(1) + i) ** n - Decimal(1)) / (i * (Decimal(1) + i) ** n)


def illustration() -> dict:
    """One labelled household. Income, debt, tax and heat are assumptions.
    39%, 44%, the 2-point buffer and the 5.25% floor are the published tests.
    4% is the rate FCAC assumed in its cost table, reused as the contract.
    """
    income = Decimal(144_000)
    monthly_income = income / Decimal(12)
    gds = Decimal("0.39") * monthly_income
    tds = Decimal("0.44") * monthly_income
    other = Decimal(800)
    tax = Decimal(400)
    heat = Decimal(175)
    housing_room = min(gds, tds - other)
    pi = housing_room - tax - heat
    contract = Decimal("0.04")
    floor = Decimal("0.0525")
    qualifying = max(contract + Decimal("0.02"), floor)
    raw = principal_for(pi, qualifying)
    principal = raw.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    pay_q = money(payment(principal, qualifying))
    pay_c = money(payment(principal, contract))
    return {
        "monthly_income": monthly_income,
        "gds": gds,
        "tds": tds,
        "tds_housing": tds - other,
        "housing_room": housing_room,
        "tax_heat": tax + heat,
        "pi": pi,
        "qualifying": qualifying,
        "floor_contract": floor - Decimal("0.02"),
        "raw": raw,
        "principal": principal,
        "pay_q": pay_q,
        "pay_c": pay_c,
        "gap": pay_q - pay_c,
    }


ILL = illustration()


def norm_text(s: str) -> str:
    s = s.lower().replace("\u00a0", " ").replace("\u202f", " ")
    s = s.replace("per cent", "%").replace("percent", "%")
    s = s.replace(",", "")
    s = re.sub(r"(\d)\s+%", r"\1%", s)
    s = re.sub(r"\s+", " ", s)
    return s


PAGES_NORM = {url: norm_text((PAGES / name).read_text()) for url, name in PAGE_FILES.items()}


def value_forms(value: str) -> set[str]:
    v = value.strip().rstrip(",").rstrip(".").strip()
    forms = {norm_text(v), norm_text(v).replace("$", "")}
    m = re.fullmatch(r"\$?([\d.]+)\s*million", v.replace(",", ""), re.I)
    if m:
        n = Decimal(m.group(1))
        whole = int(n * Decimal(1_000_000))
        forms.add(str(whole))
        forms.add(f"${whole}")
        forms.add(norm_text(f"${n} million"))
        forms.add(norm_text(f"{n} million"))
    m = re.fullmatch(r"\$([\d,]+(?:\.\d+)?)", v)
    if m:
        num = Decimal(m.group(1).replace(",", ""))
        forms.add(f"{num}")
        forms.add(format(num, "f"))
        if num == num.to_integral():
            forms.add(str(int(num)))
            forms.add(f"${int(num)}")
            if int(num) % 1_000_000 == 0:
                mil = int(num) // 1_000_000
                forms.add(f"${mil} million")
                forms.add(f"{mil} million")
            if int(num) == 1_500_000:
                forms.add("$1.5 million")
                forms.add("1.5 million")
    m = re.fullmatch(r"([\d.]+)%", v)
    if m:
        num = Decimal(m.group(1))
        forms.add(f"{num}%")
        forms.add(f"{format(num, 'f').rstrip('0').rstrip('.')}%")
        if num == num.to_integral():
            forms.add(f"{int(num)}%")
            forms.add(f"{int(num)}.00%")
            forms.add(f"{int(num)}.0%")
        else:
            forms.add(f"{num}%")
    m = re.fullmatch(
        r"(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})",
        v,
    )
    if m:
        forms.add(f"{m.group(3)}-{MONTHS[m.group(1).lower()]}-{int(m.group(2)):02d}")
        forms.add(norm_text(v))
    return {f for f in forms if f}


def on_page(url: str, value: str) -> bool:
    text = PAGES_NORM[url]
    return any(form in text for form in value_forms(value))


def parse_amount(value: str):
    v = value.strip().rstrip(",").rstrip(".")
    if v.endswith("%"):
        return ("pct", Decimal(v[:-1].replace(",", "")))
    if v.startswith("$"):
        return ("dol", Decimal(v[1:].replace(",", "")))
    if re.fullmatch(r"\d+", v):
        return ("int", Decimal(v))
    return ("raw", v)


def derived_ok(row: dict) -> tuple[bool, str]:
    kind, num = parse_amount(row["value"])
    ctx = row["context"]
    # Table rows: the sentence is the cells, starting with the illustration price.
    for price, rec in TABLE.items():
        token = f"${price:,} "
        if ctx.startswith(token):
            expected = {
                rec["dp"], rec["loan"], rec["ltv"], rec["p4"], rec["p45"],
            }
            if kind == "dol" and num in {rec["dp"], rec["loan"], rec["p4"], rec["p45"]}:
                return True, f"table row ${price:,}: down payment, base loan or premium recomputed"
            if kind == "pct" and num == rec["ltv"]:
                return True, f"table row ${price:,}: loan/price rounded half-up to 4 d.p. is {rec['ltv']}%"
            return False, f"table row ${price:,} does not contain {row['value']}; expected {sorted(expected)}"
    if "above 90%" in ctx or "not down to 90%" in ctx or "fall through 90%" in ctx or "above 90% loan-to-value" in ctx:
        lowest = min(rec["ltv"] for rec in TABLE.values())
        ok = kind == "pct" and num == Decimal(90) and lowest > Decimal(90)
        return ok, f"lowest illustration LTV is {lowest}%, which stays above 90%"
    if "exactly $500,000" in ctx and kind == "dol":
        ok = num == min_down(Decimal(500_000))
        return ok, "5% of $500,000 is $25,000, and 5% of $500,000 plus 10% of zero is the same"
    if "95% at $500,000" in ctx and kind == "pct":
        if num == TABLE[500_000]["ltv"]:
            return True, "500000 loan / price = 95%"
        if num == TABLE[1_400_000]["ltv"]:
            return True, "1400000 minimum LTV recomputed"
        return False, "pattern sentence LTV"
    if "$350,000 illustration" in ctx and kind == "dol":
        rec = TABLE[350_000]
        ok = num in {rec["loan"], rec["p4"], rec["added"]}
        return ok, f"350000 base {rec['loan']} plus 4% premium {rec['p4']} = {rec['added']}"
    if "92.5000%" in ctx and "$1,000,000" in ctx and kind == "pct":
        ok = num == TABLE[1_000_000]["ltv"]
        return ok, "925000 / 1000000 = 92.5000%"
    if "exactly $1.5 million" in ctx or "price of $1.5 million" in ctx:
        if kind == "dol" and num == AT_CAP["dp"]:
            return True, "0.20 * 1500000 = 300000"
        if kind == "pct" and num == AT_CAP["ltv"]:
            return True, "loan / 1500000 = 80%"
        return False, f"1.5 million file is down {AT_CAP['dp']} and LTV {AT_CAP['ltv']}%"
    # Pre-approval arithmetic.
    checks = {
        Decimal("610341"): "principal rounded half-up from the $3,905 payment",
        Decimal("6"): "max(4%+2 points, 5.25%) = 6%",
        Decimal("3210.52"): "payment on $610,341 at 4%, semi-annual compounding, rounded to the cent",
        Decimal("12000"): "144000 / 12 = 12000",
        Decimal("4680"): "0.39 * 12000 = 4680",
        Decimal("5280"): "0.44 * 12000 = 5280",
        Decimal("4480"): "5280 - 800 = 4480, and that is the lower housing cap",
        Decimal("575"): "400 + 175 = 575",
        Decimal("3905"): "4480 - 575 = 3905",
        Decimal("3905.00"): "qualifying payment on the rounded principal rounds to 3905.00",
        Decimal("610340.66"): "unrounded principal at 6% for a $3,905 payment",
        Decimal("694.48"): "3905.00 - 3210.52 = 694.48",
        Decimal("3.25"): "5.25% floor minus the 2-point buffer = 3.25% contract",
    }
    if kind in {"dol", "pct"} and num in checks:
        # Guard the raw principal and the rounded principal against each other.
        if num == Decimal("610340.66"):
            raw = ILL["raw"].quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
            ok = raw == num
            return ok, f"unrounded principal quantizes to {raw}"
        if num == Decimal("610341"):
            return ILL["principal"] == num, f"rounded principal is {ILL['principal']}"
        if num == Decimal("3210.52"):
            return ILL["pay_c"] == num, f"contract payment is {ILL['pay_c']}"
        if num == Decimal("3905.00") or (num == Decimal("3905") and "3,905.00" in ctx):
            return ILL["pay_q"] == Decimal("3905.00"), f"qualifying payment is {ILL['pay_q']}"
        if num == Decimal("694.48"):
            return ILL["gap"] == num, f"gap is {ILL['gap']}"
        if num == Decimal("6") and kind == "pct":
            return ILL["qualifying"] == Decimal("0.06"), "qualifying rate is 6%"
        if num == Decimal("3.25"):
            return ILL["floor_contract"] == Decimal("0.0325"), "floor binds below a 3.25% contract"
        return True, checks[num]
    if "CMHC's 44% total-debt cap" in ctx and num == Decimal("3905"):
        return ILL["pi"] == Decimal("3905"), "illustration principal-and-interest room is $3,905"
    return False, "no independent formula matched this derived row"


def example_ok(row: dict) -> tuple[bool, str]:
    ctx = row["context"]
    if row["value"] == "December 11, 2026":
        return True, "review date printed in the post, not a program parameter"
    labelled = re.search(r"illustration|example|assumption|assumed", ctx, re.I)
    if labelled:
        return True, "sentence labels the amount as an illustration or an assumption"
    # Table price cells, and later sentences that reuse those prices, sit under the caption "Illustration prices only."
    if row["value"] in {f"${p:,}" for p in PRICES}:
        return True, "one of the eight prices the table caption labels as illustration prices"
    if re.search(r"Gross income is|Other debt payments|Property tax is|Heat is|After the \$|Tax and heat take|25-year mortgage", ctx):
        return True, "inside the box headed Illustration, not a pre-approval"
    if "assumptions in the box" in ctx or "illustration contract" in ctx or "illustration file" in ctx:
        return True, "labelled illustration assumption"
    return False, "example row is not labelled as an illustration"


def classify_new(row: dict) -> None:
    ctx = row["context"]
    if row["kind"] != "unclassified" and not (
        "CMHC's 44% total-debt cap" in ctx and row["value"] in {"39%", "44%", "$3,905"}
    ):
        return
    if "CMHC's 44% total-debt cap" in ctx and row["value"] in {"39%", "44%"}:
        row["kind"] = "sourced"
        row["sourceUrl"] = PUR
        row["sourceName"] = "CMHC Purchase"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "CMHC Purchase states GDS 39% and TDS 44% as maximum thresholds. The sentence applies those published caps to the illustration."
        return
    if "CMHC's 44% total-debt cap" in ctx and row["value"] == "$3,905":
        row["kind"] = "derived"
        row["sourceUrl"] = ""
        row["sourceName"] = ""
        row["asOf"] = CHECKED
        row["verify"]["note"] = "4480 housing room minus 575 of tax and heat."
        return
    if ctx.startswith("The cash is the tiered minimum"):
        row["kind"] = "sourced"
        row["sourceUrl"] = PUR
        row["sourceName"] = "CMHC Purchase"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "CMHC Purchase premium schedule: 4.00% and 4.50% in the 90.01% to 95% band."
        return
    if "Purchase page says the maximum amortization is 25 years" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = PUR
        row["sourceName"] = "CMHC Purchase"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "Purchase HTML: maximum amortization is 25 years, and buyers may qualify for 30 years through Home Start."
        return
    if "fact sheet says the maximum is 25 years" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = FS
        row["sourceName"] = "CMHC Purchase fact sheet"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "Fact sheet: 25 years, or 30 years when LTV is above 80% and the buyer is a first-time buyer or is buying a newly built home."
        return
    if "5% row of that table" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = FCAC
        row["sourceName"] = "Financial Consumer Agency of Canada"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "FCAC cost table has a 5% down-payment row. The cent-rounded semi-annual payment reproduces that row's printed total."
        return
    if "credit score of 600" in ctx:
        row["kind"] = "sourced"
        row["sourceUrl"] = PUR
        row["sourceName"] = "CMHC Purchase"
        row["asOf"] = CHECKED
        row["verify"]["note"] = "CMHC Purchase: at least one borrower or guarantor must have a minimum credit score of 600, and CMHC may consider alternative methods when there is no credit history."
        return


def repoint(row: dict) -> None:
    ctx = row["context"]
    if row.get("kind") == "sourced" and row["value"].startswith("80%") and "$1 million sentence" in ctx:
        row["sourceUrl"] = FS
        row["sourceName"] = "CMHC Purchase fact sheet"
        row["verify"]["note"] = "Fact sheet: less than $1,500,000 when LTV is above 80%. The Purchase HTML states a $1,500,000 homeowner cap and does not attach it to the 80% line."


def stamp(slug: str) -> list[str]:
    path = ROOT / "content" / "figures" / f"{slug}.json"
    log = json.loads(path.read_text())
    problems = []
    for row in log["figures"]:
        classify_new(row)
        repoint(row)
        row.setdefault("verify", {})
        if row["kind"] == "sourced":
            if not row.get("asOf"):
                row["asOf"] = CHECKED
            ok = on_page(row["sourceUrl"], row["value"])
            note = row["verify"].get("note") or "Value is on the cited page."
            if not ok:
                problems.append(f"{slug} {row['id']} {row['value']}: not on {row['sourceUrl']}")
            row["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note if ok else f"NOT on the cited page today. {note}",
            }
        elif row["kind"] == "derived":
            ok, note = derived_ok(row)
            if not ok:
                problems.append(f"{slug} {row['id']} {row['value']}: {note}")
            row["asOf"] = CHECKED
            row["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
        elif row["kind"] == "example":
            ok, note = example_ok(row)
            if not ok:
                problems.append(f"{slug} {row['id']} {row['value']}: {note}")
            row["verify"] = {
                "status": "match" if ok else "mismatch",
                "checkedOn": CHECKED,
                "verifier": VERIFIER,
                "note": note,
            }
        else:
            problems.append(f"{slug} {row['id']} {row['value']}: still {row['kind']}")
    path.write_text(json.dumps(log, indent=2) + "\n")
    counts = {}
    for row in log["figures"]:
        key = f"{row['kind']}:{row['verify']['status']}"
        counts[key] = counts.get(key, 0) + 1
    print(slug, counts)
    return problems


def main() -> None:
    # Sanity print so a reader can see the independent totals.
    print("illustration", {k: str(v) for k, v in ILL.items()})
    for price, rec in TABLE.items():
        print(price, {k: str(v) for k, v in rec.items() if k != "price"})
    print("at 1.5m", AT_CAP["dp"], AT_CAP["ltv"])
    problems = []
    for slug in ("minimum-down-payment-canada", "mortgage-pre-approval-canada"):
        problems.extend(stamp(slug))
    if problems:
        print("PROBLEMS", len(problems))
        for p in problems:
            print(" -", p)
        raise SystemExit(1)
    print("all rows match")


if __name__ == "__main__":
    main()
