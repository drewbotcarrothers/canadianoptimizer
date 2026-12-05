#!/usr/bin/env python3
"""Classify figure rows. Does not stamp verify.status = match."""
import json
from pathlib import Path

ASOF = "2026-12-05"
UNVER = {"status": "unverified", "checkedOn": "", "verifier": "", "note": ""}

FCAC = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html"
FIN = "https://www.canada.ca/en/department-finance/news/2024/09/delivering-the-boldest-mortgage-reforms-in-decades.html"
FS = "https://assets.cmhc-schl.gc.ca/sf/project/cmhc/pdfs/factsheets/new/cmhc-purchase-fact-sheet.pdf?rev=c7bf0dc5-a6e0-4a07-b094-bfbef6d1ee11"
PUR = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/purchase"
B20 = "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/residential-mortgage-underwriting-practices-procedures-guideline-2017"
ITA741 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-74.1.html"
HBP = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html"
SAGEN = "https://www.sagen.ca/"

BANK = "https://laws-lois.justice.gc.ca/eng/acts/B-1.01/section-418.html"
CLP = "https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/clarification-treatment-innovative-real-estate-secured-lending-products-under-guideline-b-20"
MQR = "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"
REFI = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance"
PEN = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reduce-prepayment-penalties.html"
PREP = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html"
DIS = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/mortgage-discharge.html"
HELOC = "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/home-equity-line-credit.html"
DEBT = "https://www.canada.ca/en/financial-consumer-agency/services/debt/debt-consolidation.html"


def sourced(url, name, note=""):
    return {
        "kind": "sourced",
        "sourceUrl": url,
        "sourceName": name,
        "asOf": ASOF,
        "derivedFrom": [],
        "verify": {**UNVER, "note": note},
    }


def example(note):
    return {
        "kind": "example",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": "",
        "derivedFrom": [],
        "verify": {**UNVER, "note": note},
    }


def derived(note):
    return {
        "kind": "derived",
        "sourceUrl": "",
        "sourceName": "",
        "asOf": "",
        "derivedFrom": [],
        "verify": {**UNVER, "note": note},
    }


def gift(v, c):
    cl = c.lower()
    if v == "December 5, 2026":
        return example("the date this page was checked, not a program figure")
    if v == "September 24, 2024" or v == "December 15, 2024":
        return sourced(FIN, "Department of Finance Canada", "effective-date parameters on the September 24, 2024 backgrounder")
    if v == "October 31, 2017":
        return sourced(B20, "OSFI", "guideline date printed on the B-20 page")
    if v == "18":
        return sourced(ITA741, "Justice Laws (Income Tax Act)", "subsection 74.1(2) age threshold")
    if v == "95" and "homebuyer" in cl:
        return sourced(SAGEN, "Sagen", "Homebuyer 95 product name on Sagen's home page")
    if v == "$60,000" and "withdrawal" in cl:
        return sourced(HBP, "Canada Revenue Agency", "HBP withdrawal limit printed on the CRA page")
    if v.startswith("$850,000"):
        return example("illustration purchase price, not a listing")
    if v == "$300,000":
        return derived("0.20 × $1,500,000 = $300,000. The 20% tier is FCAC's row for a price of $1.5 million or more. model.py")
    if v == "92.94%":
        return derived("$790,000 / $850,000 = 0.92941176, shown as 92.94%. model.py")
    if v in ("$790,000", "$350,000") or (
        v in ("$25,000", "$35,000", "$60,000") and ("illustration" in cl or "our calculation" in cl or "our arithmetic" in cl)
    ):
        notes = {
            "$25,000": "0.05 × $500,000 = $25,000, the first slice of the published tier. model.py",
            "$35,000": "0.10 × $350,000 = $35,000 on the illustration price. Where the context is FCAC's $600,000 example, that $35,000 is FCAC's own sum and is classified from that sentence separately.",
            "$350,000": "$850,000 − $500,000 = $350,000. model.py",
            "$60,000": "$25,000 + $35,000 = $60,000. model.py",
            "$790,000": "$850,000 − $60,000 = $790,000. model.py",
        }
        if v == "$35,000" and "fcac" in cl and "illustration" not in cl and "our " not in cl:
            return sourced(FCAC, "Financial Consumer Agency of Canada", "FCAC's own $600,000 example totals $35,000")
        return derived(notes[v])
    if v in ("$400,000", "$20,000", "$600,000", "$100,000") or (v == "$35,000" and "fcac" in cl):
        return sourced(FCAC, "Financial Consumer Agency of Canada", "FCAC's own worked examples on the down-payment page")
    if v in ("$500,000,", "$500,000") and "fcac's example" in cl:
        return sourced(FCAC, "Financial Consumer Agency of Canada", "threshold inside FCAC's $600,000 example")
    if v in ("4.00%", "4.50%"):
        return sourced(PUR, "CMHC", "purchase-page premium, 90.01% to 95% band, standard versus non-traditional")
    if v in ("600", "39%", "44%", "5.25%"):
        return sourced(FS, "CMHC", "purchase fact sheet eligibility: credit score, GDS/TDS, qualifying floor")
    if v == "2%":
        return sourced(FS, "CMHC", "fact sheet: contract rate plus 2%")
    if v in ("90.01%", "95%", "90%"):
        return sourced(FS, "CMHC", "non-traditional down payment is available from 90.01% to 95% LTV")
    if v == "$1 million":
        return sourced(FCAC, "Financial Consumer Agency of Canada", "sentence on the FCAC page that still says insurance is unavailable at $1 million or more")
    if v in ("$1,000,000", "$1,500,000"):
        return sourced(FS, "CMHC", "fact sheet price cap: under $1,000,000 if LTV is 80% or below, under $1,500,000 if LTV is above 80%")
    if v == "80%":
        if "finance" in cl or "high-ratio loan, meaning" in cl or "december 15" in cl:
            return sourced(FIN, "Department of Finance Canada", "high-ratio means loan-to-value above 80%")
        return sourced(FS, "CMHC", "fact sheet splits the price cap at 80% loan-to-value")
    if v in ("5%", "10%", "20%", "$500,000", "$500,000,", "$1.5 million"):
        if "finance" in cl or "backgrounder" in cl or "december 15, 2024" in cl:
            return sourced(FIN, "Department of Finance Canada", "insured down-payment parameters")
        if "fact sheet" in cl or ("cmhc" in cl and "less than" in cl):
            return sourced(FS, "CMHC", "fact sheet equity rule or price cap")
        return sourced(FCAC, "Financial Consumer Agency of Canada", "FCAC minimum-down-payment table")
    return None


def refi(v, c):
    cl = c.lower()
    if v == "December 5, 2026":
        return example("the date this page was checked, not a program figure")
    if v == "November 12, 2026":
        return sourced(BANK, "Justice Laws (Bank Act)", "Act current-to date printed on the section 418 page")
    if v in ("$200,000", "6%", "36", "4%", "$3,000", "$3,000,", "$12,000", "$12,000,") and (
        "$200,000" in c or "FCAC's own example" in c or "FCAC's example" in c or "differential is $12,000" in c
    ):
        return sourced(PEN, "Financial Consumer Agency of Canada", "FCAC's published prepayment-penalty example, not our illustration")
    # Illustration inputs and results. The box is labelled illustration.
    illustration_values = {
        "$640,000", "$400,000", "$30,000", "$430,000", "$2,000", "18%", "5%",
        "$5,000", "$7,000", "$7,000,", "$5,400", "$1,500", "$3,900", "$325",
        "$112,000", "$512,000,", "$6,825", "$175", "67.1875%", "21",
    }
    if v in illustration_values and any(w in cl for w in ("illustration", "three months' interest on $400,000", "cash cost if the differential", "one year of interest", "new loan in the illustration", "eighty percent of $640,000", "at $325")):
        return example("labelled illustration inputs or results in the break-even box; arithmetic is in model.py and is not a lender quote")
    # FCAC penalty example, including when it is cited next to the illustration as a contrast.
    if v in ("$200,000", "6%", "36", "4%", "$3,000", "$3,000,", "$12,000", "$12,000,") and "fcac" in cl:
        return sourced(PEN, "Financial Consumer Agency of Canada", "FCAC's prepayment-penalty example")
    if v == "90" and "consecutive" in cl:
        return sourced(REFI, "CMHC", "secondary suite must not be rented for less than 90 consecutive days")
    if v in ("25", "0.20%", "0.60%", "3.10%", "85.01%"):
        return sourced(REFI, "CMHC", "CMHC Refinance premium schedule or the 25-year surcharge")
    if v == "90%" or (v == "95%" and "purchase" in cl):
        if "95%" == v:
            return sourced(REFI, "CMHC", "contrast with purchase insurance; refinance schedule stops at 90%")
        return sourced(REFI, "CMHC", "refinance premium schedule stops at the 85.01% to 90% band")
    if v == "18" and "18 months" in cl:
        return sourced(DEBT, "Financial Consumer Agency of Canada", "balance-transfer promotional rate usually lasts 6 to 18 months")
    if v in ("$400", "$400,", "$2,500") or (v == "20%" and "equity" in cl):
        if v == "20%":
            return sourced(HELOC, "Financial Consumer Agency of Canada", "minimum equity of 20% when a HELOC is combined with a mortgage")
        return sourced(DIS, "Financial Consumer Agency of Canada", "typical unregulated discharge fee up to $400; professional fees typically $400 to $2,500")
    if v == "35%":
        return sourced(HELOC, "Financial Consumer Agency of Canada", "minimum equity of more than 35% for a standalone HELOC")
    if v == "65%":
        if "osfi" in cl or "non-amortizing" in cl or "combined" in cl:
            return sourced(CLP, "OSFI", "non-amortizing HELOC component at or below 65%; B-20 states the same cap")
        return sourced(HELOC, "Financial Consumer Agency of Canada", "FCAC: you may borrow up to 65% of value on a HELOC")
    if v in ("5.25%", "2%"):
        if "osfi" in cl or "floor" in cl or "buffer" in cl or "january 29" in cl:
            return sourced(MQR, "OSFI", "minimum qualifying rate: greater of contract plus 2% or 5.25%")
        return sourced(PREP, "Financial Consumer Agency of Canada", "banks use the higher of 5.25% and the negotiated rate plus 2%")
    if v == "80%":
        if "osfi" in cl or "combined" in cl or "uninsured plan" in cl or "guideline" in cl:
            return sourced(CLP, "OSFI", "legal maximum LTV for an uninsured mortgage is 80%")
        if "fact sheet" in cl:
            return sourced(B20, "OSFI", "B-20 states the 80% insurance threshold")
        return sourced(BANK, "Justice Laws (Bank Act)", "subsection 418(1) 80% cap, including a refinance")
    if v == "95%":
        return sourced(REFI, "CMHC", "the refinance page has no band above 90%; the 95% figure is the purchase contrast in the FAQ")
    return None


def apply(slug, fn):
    path = Path("content/figures") / f"{slug}.json"
    data = json.loads(path.read_text())
    missed = []
    for f in data["figures"]:
        decision = fn(f["value"], f["context"])
        if decision is None:
            missed.append((f["value"], f["context"][:160]))
            continue
        f.update(decision)
    path.write_text(json.dumps(data, indent=2) + "\n")
    print(slug, "missed", len(missed))
    for v, c in missed:
        print(" -", v, "|", c.replace("\n", " "))


if __name__ == "__main__":
    apply("gifted-down-payment-canada", gift)
    apply("refinance-mortgage-debt-consolidation-canada", refi)
