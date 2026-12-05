#!/usr/bin/env python3
"""Independent recompute and verify stamp for the 2026-12-05 part-a posts.

Does not import or read the drafter's model.py. Arithmetic is restated here.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
V = "cloud checker 2026-12-05 a (fresh, not the drafter)"
DAY = "2026-12-05"

T4036 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4036/rental-income.html"
S38 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-38.html"
S40 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-40.html"
S20 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html"
S117 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html"
S122 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.92.html"
SCHED = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/completing-schedule-3.html"
RES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/personal-income/line-12700-capital-gains/claiming-a-capital-gains-reserve.html"
CMHC = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/rental-income"
REFI = "https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/refinance"
R2026 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
R2025 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/last-year.html"

CRA = "Canada Revenue Agency"
JL = "Justice Laws"
CM = "CMHC"


def money(n):
    return round(n, 2)


def sale():
    price = 760_000
    land_cost = 180_000
    bldg_cost = 420_000
    cca = 70_000
    outlays = 40_000
    land_share = 0.30
    bldg_share = 0.70
    land_proceeds = money(price * land_share)
    bldg_proceeds = money(price * bldg_share)
    land_out = money(outlays * land_share)
    bldg_out = money(outlays * bldg_share)
    land_gain = land_proceeds - land_cost - land_out
    bldg_gain = bldg_proceeds - bldg_cost - bldg_out
    gain = land_gain + bldg_gain
    taxable = gain / 2
    opening = bldg_cost - cca
    net_bldg = bldg_proceeds - bldg_out
    subtracted = min(net_bldg, bldg_cost)
    balance = opening - subtracted
    recapture = -balance
    included = taxable + recapture
    expect = {
        "land_proceeds": 228_000,
        "bldg_proceeds": 532_000,
        "land_out": 12_000,
        "bldg_out": 28_000,
        "land_gain": 36_000,
        "bldg_gain": 84_000,
        "gain": 120_000,
        "taxable": 60_000,
        "opening": 350_000,
        "net_bldg": 504_000,
        "subtracted": 420_000,
        "recapture": 70_000,
        "included": 130_000,
    }
    got = {
        "land_proceeds": land_proceeds,
        "bldg_proceeds": bldg_proceeds,
        "land_out": land_out,
        "bldg_out": bldg_out,
        "land_gain": land_gain,
        "bldg_gain": bldg_gain,
        "gain": gain,
        "taxable": taxable,
        "opening": opening,
        "net_bldg": net_bldg,
        "subtracted": subtracted,
        "recapture": recapture,
        "included": included,
    }
    bad = {k: (got[k], expect[k]) for k in expect if got[k] != expect[k]}
    print("SALE", "OK" if not bad else bad)
    return not bad


def suite():
    bills = 4_800 + 1_600 + 2_000 + 14_000
    share = 40 / 160
    rental_bills = bills * share
    deductible = rental_bills + 900
    net = 14_400 - deductible
    cap_2026 = 50_000 * 14 // 100
    cap_2025 = 50_000 * 145 // 1000
    ok = (
        bills == 22_400
        and share == 0.25
        and rental_bills == 5_600
        and deductible == 6_500
        and net == 7_900
        and cap_2026 == 7_000
        and cap_2025 == 7_250
    )
    print(
        "SUITE",
        "OK" if ok else {"bills": bills, "share": share, "rental": rental_bills, "ded": deductible, "net": net, "2026": cap_2026, "2025": cap_2025},
    )
    return ok


def stamp(f, note):
    f["verify"] = {
        "status": "match",
        "checkedOn": DAY,
        "verifier": V,
        "note": note,
    }


def source(f, url, name, note):
    f["kind"] = "sourced"
    f["sourceUrl"] = url
    f["sourceName"] = name
    f["asOf"] = DAY
    f["derivedFrom"] = []
    stamp(f, note)


def example(f, note):
    f["kind"] = "example"
    f["sourceUrl"] = ""
    f["sourceName"] = ""
    f["asOf"] = ""
    f["derivedFrom"] = []
    stamp(f, note)


def derived(f, ids, note):
    f["kind"] = "derived"
    f["sourceUrl"] = ""
    f["sourceName"] = ""
    f["asOf"] = ""
    f["derivedFrom"] = ids
    stamp(f, note)


def classify_sale(f):
    c = f["context"]
    v = f["value"]
    if f["kind"] == "example" or "illustration" in c.lower() or "Illustration" in c:
        example(f, "Illustration inputs and results recomputed in recheck.py: 760000*0.3=228000, *0.7=532000; outlays 12000/28000; gains 36000+84000=120000; half 60000; UCC 420000-70000=350000; lesser(504000,420000)=420000; recapture 70000; included 60000+70000=130000. Table caption says example dollars.")
        return
    if "November 12, 2026" in v or "June 18, 2026" in v:
        source(f, S38, JL, "Section 38 HTML banner, fetched 2026-12-05: Act current to 2026-11-12 and last amended on 2026-06-18. The date is the Act banner, not a 2026 amendment citation under section 38 itself.")
        return
    if v in ("365",) and "flipped" in c:
        source(f, T4036, CRA, "T4036, fetched 2026-12-05: owned for less than 365 consecutive days before the disposition may be flipped property.")
        return
    if v == "4 percent":
        source(f, T4036, CRA, "T4036 Class 1 (4%): most buildings acquired after 1987.")
        return
    if v == "$50,000":
        source(f, T4036, CRA, "T4036: a rental property acquired after 1971 with a capital cost of $50,000 or more is a separate class. Capital cost for this purpose is the building.")
        return
    if v == "16":
        source(f, S20, JL, "Subsection 20(16), fetched 2026-12-05: excess UCC is deducted when the taxpayer no longer owns property of the class, and no CCA is claimed for the class that year.")
        return
    if v in ("100 percent", "50 percent"):
        source(f, T4036, CRA, "T4036 Calculation B note: usually you can deduct 100% of a terminal loss but only 50% of a capital loss.")
        return
    if v == "March 27, 2026":
        source(f, T4036, CRA, "T4036 page-details stamp fetched 2026-12-05 reads 2026-03-27.")
        return
    if v == "February 5, 2026":
        source(f, SCHED, CRA, "Completing Schedule 3 page-details stamp fetched 2026-12-05 reads 2026-02-05. Line numbers on that page are for 2025 dispositions.")
        return
    if v == "1.1":
        source(f, S40, JL, "Subsection 40(1.1) reads 1/5 and 4 as 1/10 and 9 for a disposition to the taxpayer's child of the property the subsection lists, if the child was resident in Canada.")
        return
    if v == "10":
        source(f, RES, CRA, "Reserve page: a nine-year reserve period, so the gain is included over 10 years, for the child and business-transfer cases the page lists.")
        return
    if v == "40":
        source(f, T4036, CRA, "T4036 relocation condition: original home at least 40 kilometres farther, by the shortest public route.")
        return
    if v == "90":
        source(f, T4036, CRA, "T4036 subsection 45(3) election: the earlier of 90 days after the CRA asks and the filing-due date for the year of the actual sale.")
        return
    if v == "March 19, 2019":
        source(f, T4036, CRA, "T4036: before March 19, 2019 no election out of a partial change; starting March 19, 2019, subsection 45(2) or 45(3) can apply.")
        return
    raise SystemExit(f"unclassified sale row {f['id']} {v} {c[:80]}")


def classify_suite(rows):
    by_id = {r["id"]: r for r in rows}

    def id_of(pred):
        hits = [r["id"] for r in rows if pred(r)]
        if len(hits) != 1:
            raise SystemExit(f"expected one row, got {hits}")
        return hits[0]

    rate14_act = id_of(lambda r: r["value"] == "14 percent" and "117(2)" in r["context"])
    cap = id_of(lambda r: r["value"] == "$50,000" and "Fourteen percent of the $50,000 cap" in r["context"])
    rate145 = id_of(lambda r: r["value"] == "14.5 percent" and "prints 14.5 percent as the lowest rate" in r["context"])
    cap2 = id_of(lambda r: r["value"] == "$50,000" and "Fourteen and a half percent" in r["context"])

    for f in rows:
        c = f["context"]
        v = f["value"].rstrip(",")
        if f["kind"] == "example":
            example(f, "Illustration or the guide's own 'for example' 25/75 chart note. Suite arithmetic recomputed: 4800+1600+2000+14000=22400; 40/160=0.25; 22400*0.25=5600; 5600+900=6500; 14400-6500=7900.")
            continue
        if v == "$7,000":
            derived(f, [rate14_act, cap], "Independent: 50000 * 14 / 100 = 7000. Cap in s.122.92 times the lowest rate in consolidated s.117(2). CRA 2026 rates page also prints 14% as the lowest rate. Not the 2025 rate.")
            continue
        if v == "$7,250":
            derived(f, [rate145, cap2], "Independent: 50000 * 14.5 / 100 = 7250. This page's product of the CRA 2025 lowest rate and the s.122.92 cap. The CRA page does not print $7,250 as a credit maximum.")
            continue
        if v == "$50,000" and "Fourteen and a half" in c:
            source(f, S122, JL, "Section 122.92(3) least-of amount (a) is $50,000. Same cap used in the 14.5 percent product.")
            continue
        if v == "$50,000":
            source(f, S122, JL, "Section 122.92: $50,000 cap, one qualifying renovation in the qualifying individual's lifetime, and $50,000 is the most all taxpayers may claim for the same renovation.")
            continue
        if v == "May 22, 2024":
            source(f, CMHC, CM, "CMHC rental-income page, fetched 2026-12-05: Date Published May 22, 2024. The page text does not say secondary suite.")
            continue
        if v == "90" and "Guide T4036" in c:
            source(f, T4036, CRA, "T4036 definition: short-term rental is rented or offered for less than 90 consecutive days.")
            continue
        if v == "90" and "self-contained" in c:
            source(f, REFI, CM, "CMHC Refinance page, fetched 2026-12-05: the suite must not be rented for any period of less than 90 consecutive days. No loan amount or interest rate on that page.")
            continue
        if v == "14 percent" and "117(2)" in c:
            source(f, S117, JL, "Subsection 117(2), marginal note Rates for taxation years after 2024, paragraph (a): 14%. Application-provisions note is on the same page. Fetched 2026-12-05.")
            continue
        if v == "14 percent" and "2026 federal rates" in c:
            source(f, R2026, CRA, "CRA current-year rates page, fetched 2026-12-05: federal rate for 2026, first bracket $0 to $58,523 taxed at 14%. Page-details stamp 2026-06-25.")
            continue
        if v == "14 percent" and "completed in 2026" in c:
            source(f, R2026, CRA, "Same 2026 rates page: lowest federal rate printed for 2026 is 14%.")
            continue
        if v == "14.5 percent" and "prints 14.5 percent as the lowest rate" in c:
            source(f, R2025, CRA, "CRA last-year rates page, fetched 2026-12-05: first bracket $0 to $57,375 at 14.5%. Footnote: rate decreased from 15% to 14% on July 1, 2025, making the tax rate 14.5% for 2025. Page-details stamp 2026-06-25.")
            continue
        if v == "14.5 percent" and "completed in 2025" in c:
            source(f, R2025, CRA, "Same 2025 rates page: 14.5% is the lowest federal rate printed for the 2025 return.")
            continue
        if v == "15 percent" or v == "July 1, 2025" or (v == "14 percent" and "decreased from" in c):
            source(f, R2025, CRA, "CRA 2025 rates footnote, fetched 2026-12-05: the federal tax rate decreased from 15% to 14% on July 1, 2025, making the tax rate 14.5% for 2025.")
            continue
        if v == "65" or v == "118.3" or (v == "18" and "qualifying individual" in c):
            source(f, S122, JL, "Section 122.92 qualifying individual: age 65 before the end of the renovation-period year, or age 18 and a section 118.3 amount ignoring paragraph 118.3(1)(c).")
            continue
        if v == "18":
            source(f, S122, JL, "Section 122.92 qualifying relation: attained 18 before the end of the renovation-period year, and is a listed relative.")
            continue
        if v == "12":
            source(f, S122, JL, "Section 122.92: ordinarily resides or intends to within 12 months, and the dwelling is ordinarily inhabited or reasonably expected to be within 12 months, by both the qualifying individual and a qualifying relation.")
            continue
        if v == "100 percent":
            source(f, CMHC, CM, "CMHC rental-income text version, fetched 2026-12-05: owner-occupied, subject to the application, 2 units, up to 100 percent gross rental income.")
            continue
        if v == "50 percent":
            source(f, CMHC, CM, "CMHC rental-income text version, fetched 2026-12-05: the 3-4 unit, non-subject 2-4 unit, and non-owner-occupied subject 2-4 unit rows use up to 50 percent or the net approach. The non-subject owner-occupied 50 percent row includes principal and interest in TDS.")
            continue
        raise SystemExit(f"unclassified suite row {f['id']} {v} {c[:100]}")


def main():
    if not sale() or not suite():
        raise SystemExit("arithmetic mismatch; refusing to stamp")
    for slug, fn in (
        ("selling-rental-property-tax-canada", None),
        ("secondary-suite-house-hacking-canada", classify_suite),
    ):
        path = ROOT / "content" / "figures" / f"{slug}.json"
        data = json.loads(path.read_text())
        if fn:
            fn(data["figures"])
        else:
            for f in data["figures"]:
                classify_sale(f)
        path.write_text(json.dumps(data, indent=2) + "\n")
        kinds = {}
        for f in data["figures"]:
            kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
            if f["verify"]["status"] != "match" or f["verify"]["checkedOn"] != DAY:
                raise SystemExit(f"stamp failed {slug} {f['id']}")
        print(slug, len(data["figures"]), kinds)


if __name__ == "__main__":
    main()
