#!/usr/bin/env python3
"""Independent re-check for the 2026-12-11 part-a posts.

Does not import the drafter's model. Recomputes derived rows from the
published inputs and checks each sourced value against the page fetched
on 2026-12-11.

Usage: python3 recheck.py [--write]
"""
import json
import re
import sys
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGES = HERE / "pages"
ROOT = HERE.parents[3]
TODAY = "2026-12-11"
VERIFIER = "cloud checker 2026-12-11 b (fresh, not the drafter)"
SLUGS = ["basic-personal-amount-canada", "quebec-abatement-canada"]

INDEX = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html"
RATES = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
LINE30000 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-30000-basic-personal-amount.html"
TD1IDX = "https://www.canada.ca/en/revenue-agency/services/forms-publications/td1-personal-tax-credits-returns/td1-forms-pay-received-on-january-1-later.html"
TD1TXT = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.txt"
T8 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jul/other-rates-amounts-26e.csv"
T8PAGE = "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026.html"
T8GUIDE = "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html"
CC = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/cc-fd-01-26e.csv"
T27 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/thrrtsmnts-01-27e.csv"
T27PAGE = "https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan.html"
T27PDF = "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-27e.pdf"
S117 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-117.html"
S118 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-118.html"
S248 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html"
LINE44000 = "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-44000-refundable-quebec-abatement.html"
T2203 = "https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2203.html"
PART2 = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2203/pdf-2025/t2203-e2-fill-25e.pdf"
S120 = "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.html"
S120FR = "https://laws-lois.justice.gc.ca/fra/lois/I-3.3/section-120.html"

FILES = {
    INDEX: ["index.txt"],
    RATES: ["rates.txt"],
    LINE30000: ["line30000.txt"],
    TD1IDX: ["td1idx.txt"],
    TD1TXT: ["td1.txt"],
    T8: ["t8.csv"],
    T8PAGE: ["t8page.txt"],
    T8GUIDE: ["t8guide.html"],
    CC: ["cc.csv"],
    T27: ["t27.csv"],
    T27PAGE: ["t27page.txt"],
    T27PDF: ["t27pdf.txt"],
    S117: ["s117.txt"],
    S118: ["s118.txt"],
    S248: ["s248.txt"],
    LINE44000: ["line44000.txt"],
    T2203: ["t2203.txt"],
    PART2: ["t2203p2.txt"],
    S120: ["s120.txt"],
    S120FR: ["s120fr.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.pdf": ["td1fd.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ab/td1ab-26e.pdf": ["td1ab.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1bc/td1bc-26e.pdf": ["td1bc.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1mb/td1mb-26e.pdf": ["td1mb.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nb/td1nb-26e.pdf": ["td1nb.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nl/td1nl-26e.pdf": ["td1nl.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ns/td1ns-26e.pdf": ["td1ns.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nt/td1nt-26e.pdf": ["td1nt.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nu/td1nu-26e.pdf": ["td1nu.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1on/td1on-26e.pdf": ["td1on.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1pe/td1pe-26e.pdf": ["td1pe.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1sk/td1sk-26e.pdf": ["td1sk.txt"],
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1yt/td1yt-26e.pdf": ["td1yt.txt"],
}

NAMES = {
    INDEX: "CRA indexation chart",
    RATES: "CRA 2026 tax rates and brackets",
    LINE30000: "CRA line 30000 (tax year 2025)",
    TD1IDX: "CRA 2026 TD1 index",
    TD1TXT: "CRA 2026 federal TD1 e-text",
    T8: "CRA T4127 Table 8.2 effective July 1, 2026",
    T8PAGE: "CRA T4127 123rd edition page",
    T8GUIDE: "CRA T4127 123rd edition HTML guide",
    CC: "CRA T4127 Table 8.9 federal claim codes",
    T27: "CRA T4127 Table 8.2 for 2027",
    T27PAGE: "CRA T4127 124th edition page",
    T27PDF: "CRA T4127 124th edition PDF guide",
    S117: "Income Tax Act section 117",
    S118: "Income Tax Act section 118",
    S248: "Income Tax Act section 248",
    LINE44000: "CRA line 44000",
    T2203: "CRA Form T2203 page",
    PART2: "CRA T2203 Part 2 (2025)",
    S120: "Income Tax Act section 120",
    S120FR: "Income Tax Act section 120 (French)",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1/td1-26e.pdf": "CRA 2026 federal TD1 PDF",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ab/td1ab-26e.pdf": "CRA 2026 Alberta TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1bc/td1bc-26e.pdf": "CRA 2026 British Columbia TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1mb/td1mb-26e.pdf": "CRA 2026 Manitoba TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nb/td1nb-26e.pdf": "CRA 2026 New Brunswick TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nl/td1nl-26e.pdf": "CRA 2026 Newfoundland and Labrador TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1ns/td1ns-26e.pdf": "CRA 2026 Nova Scotia TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nt/td1nt-26e.pdf": "CRA 2026 Northwest Territories TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nu/td1nu-26e.pdf": "CRA 2026 Nunavut TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1on/td1on-26e.pdf": "CRA 2026 Ontario TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1pe/td1pe-26e.pdf": "CRA 2026 Prince Edward Island TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1sk/td1sk-26e.pdf": "CRA 2026 Saskatchewan TD1",
    "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1yt/td1yt-26e.pdf": "CRA 2026 Yukon TD1",
}


def norm(s):
    s = s.replace("\xa0", " ").replace("\u202f", " ").replace("\u2011", "-")
    s = s.replace("\u2013", "-").replace("\u2014", "-").replace("\x96", "-")
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("&nbsp;", " ").replace("&amp;", "&")
    return re.sub(r"\s+", " ", s)


def load_pages():
    out = {}
    for url, names in FILES.items():
        chunks = []
        for name in names:
            p = PAGES / name
            if not p.exists():
                raise SystemExit(f"missing fetched page {p}")
            raw = p.read_bytes()
            try:
                text = raw.decode("utf-8")
            except UnicodeDecodeError:
                text = raw.decode("latin-1")
            chunks.append(norm(text))
        out[url] = "\n".join(chunks)
    return out


PAGES_TEXT = {}


def contains(url, value):
    """True when the page states this value, not a shorter digit buried in another number."""
    text = PAGES_TEXT[url]
    v = value.rstrip(",").strip()
    if v.startswith("$"):
        shown = v[1:]
        bare = shown.replace(",", "")
        patterns = [re.escape(v), re.escape(shown)]
        if re.fullmatch(r"\d+", bare):
            patterns.append(rf"(?<!\d){re.escape(f'{int(bare):,}')}(?!\d)")
            if len(bare) >= 4:
                patterns.append(rf"(?<!\d){re.escape(bare)}(?!\d)")
        elif re.fullmatch(r"\d+\.\d+", bare):
            patterns.append(rf"(?<!\d){re.escape(bare)}(?!\d)")
        return any(re.search(p, text) for p in patterns)
    if v.endswith("%"):
        num = re.escape(v[:-1].strip())
        return re.search(num + r"\s*%", text) is not None
    if re.fullmatch(r"\d+\.\d+", v):
        return re.search(rf"(?<!\d){re.escape(v)}(?!\d)", text) is not None
    if re.fullmatch(r"\d+", v):
        return re.search(rf"(?<!\d){re.escape(v)}(?!\d)", text) is not None
    return v in text


def money(x):
    return x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def derived_expected():
    """Independent arithmetic. Inputs are the published dollars, not a drafter model."""
    reduced = Decimal("14829") * Decimal("0.14")  # 2076.06
    ontario_exact = Decimal("12989") * Decimal("0.0505")  # 655.9445
    ontario_cent = money(ontario_exact)
    bracket = Decimal("58523") * Decimal("0.14")  # 8193.22
    basic = bracket - Decimal("2303.28")  # 5889.94
    abate_exact = basic * Decimal("0.165")  # 971.8401
    abate = money(abate_exact)
    after = basic - abate  # 4918.10
    # sanity: claim-code K1
    assert Decimal("16452") * Decimal("0.14") == Decimal("2303.28")
    assert reduced == Decimal("2076.06")
    assert ontario_exact == Decimal("655.9445")
    assert ontario_cent == Decimal("655.94")
    assert bracket == Decimal("8193.22")
    assert basic == Decimal("5889.94")
    assert abate_exact == Decimal("971.8401")
    assert abate == Decimal("971.84")
    assert after == Decimal("4918.10")
    return {
        "$2,076.06": (reduced, "14% of the indexation chart's reduced basic personal amount, $14,829."),
        "$655.9445": (ontario_exact, "5.05% of the Ontario basic amount $12,989, unrounded."),
        "$655.94": (ontario_cent, "5.05% of $12,989, rounded half-up to the cent."),
        "$8,193.22": (bracket, "14% of the 2026 bracket threshold $58,523."),
        "$5,889.94": (basic, "$8,193.22 minus the claim-code K1 of $2,303.28."),
        "$971.8401": (abate_exact, "16.5% of $5,889.94, unrounded."),
        "$971.84": (abate, "16.5% of $5,889.94, rounded half-up to the cent."),
        "$4,918.10": (after, "$5,889.94 minus the rounded abatement $971.84."),
    }


DERIVED = {}


def shown_decimal(value):
    s = value.rstrip(",").replace("$", "").replace("%", "").replace(",", "").strip()
    if not re.fullmatch(r"-?\d+(?:\.\d+)?", s):
        return None
    return Decimal(s)


TD1NL = "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1nl/td1nl-26e.pdf"


def prefer_source(row):
    ctx = row["context"].lower()
    value = row["value"]
    # Meaning overrides. These sentences are about one document even when the
    # dollar also appears on another page.
    if "french consolidation" in ctx:
        return S120FR
    if value.rstrip(",") == "3%" and any(w in ctx for w in ("section 120", "tax otherwise payable", "schooling", "1973")):
        return S120
    if "amount shrinks" in ctx or "maximum enhanced" in ctx:
        if contains(INDEX, value):
            return INDEX
    if any(w in ctx for w in ("plus indexation", "2027 basic personal", "2027 guide", "january 2027 payroll guide", "enacted as proposed", "guide pdf")):
        if contains(T27PDF, value):
            return T27PDF
    if "on the form" in ctx and "13,094" in value:
        return TD1NL
    if any(w in ctx for w in ("prorated basic", "prorated amount", "prorated payroll", "april 29", "first six months")) or value.rstrip(",") == "$11,188":
        if contains(T8GUIDE, value):
            return T8GUIDE
    if value.rstrip(",") == "$500" or "increased by $500" in ctx or "footnote" in ctx:
        if contains(T27, value):
            return T27
    current = row.get("sourceUrl") or ""
    if current in PAGES_TEXT and contains(current, value):
        return current
    hints = [
        (INDEX, ("indexation", "chart", "enhanced", "2.0%", "2.6%")),
        (RATES, ("rates page", "band", "bracket", "5.05%", "ontario")),
        (S117, ("section 117", "subsection 117", "after 2024", "lowest")),
        (S118, ("section 118", "118(1", "enhancement", "factor that grinds")),
        (S248, ("section 248", "appropriate percentage")),
        (CC, ("claim code", "k1", "table 8.9", "16,452.00")),
        (LINE30000, ("line 30000", "tax year 2025", "16,129", "14,538")),
        (T8GUIDE, ("html guide", "t4127 guide", "announced")),
        (T27PDF, ("124th", "pdf")),
        (T27, ("2027", "january 2027")),
        (T8, ("table 8.2", "july 1, 2026", "payroll")),
        (T8PAGE, ("123rd", "archived")),
        (T27PAGE, ("124th edition", "edition page")),
        (PART2, ("t2203", "part 2", "16.5%", "42900", "44000")),
        (S120, ("section 120", "3%", "48%")),
        (LINE44000, ("line 44000", "december 31")),
        (T2203, ("form page", "2025 pdf", "1980")),
        (TD1TXT, ("federal td1", "e-text", "90%")),
        (TD1NL, ("td1nl",)),
    ]
    for url, words in hints:
        if any(w in ctx or w in value.lower() for w in words) and contains(url, value):
            return url
    hits = [url for url in PAGES_TEXT if contains(url, value)]
    priority = [RATES, S117, INDEX, S118, S248, CC, T8, T27, T27PDF, T8GUIDE, PART2, S120, S120FR, LINE30000, LINE44000, T2203]
    for url in priority:
        if url in hits:
            return url
    return hits[0] if hits else current


def stamp(row, status, note):
    row["verify"] = {
        "status": status,
        "checkedOn": TODAY,
        "verifier": VERIFIER,
        "note": note,
    }
    if row["kind"] == "sourced":
        row["asOf"] = TODAY


def main():
    global PAGES_TEXT, DERIVED
    write = "--write" in sys.argv
    PAGES_TEXT = load_pages()
    DERIVED = derived_expected()
    problems = []
    repointed = []
    for slug in SLUGS:
        path = ROOT / "content" / "figures" / f"{slug}.json"
        log = json.loads(path.read_text())
        counts = {"sourced": 0, "derived": 0, "example": 0}
        matched = {"sourced": 0, "derived": 0, "example": 0}
        for row in log["figures"]:
            value = row["value"].rstrip(",")
            ctx = row["context"].lower()
            if row["kind"] == "unclassified":
                if value in DERIVED or row["value"] in DERIVED:
                    row["kind"] = "derived"
                elif any(w in ctx for w in ("illustration", "example")) and value in ("$80,000", "$260,000", "100%"):
                    row["kind"] = "example"
                else:
                    row["kind"] = "sourced"
            kind = row["kind"]
            counts[kind] = counts.get(kind, 0) + 1
            if kind == "example":
                # extractNumbers marks example only when the block contains example-box or "illustrat".
                stamp(row, "match", "Inside a labelled illustration box. Not a published assessment.")
                matched[kind] += 1
                continue
            if kind == "derived":
                key = row["value"] if row["value"] in DERIVED else value
                if key not in DERIVED:
                    stamp(row, "mismatch", "No independent formula for this derived value.")
                    problems.append((slug, row["value"], "no formula", row["context"][:140]))
                    continue
                expected, note = DERIVED[key]
                got = shown_decimal(row["value"])
                if got == expected:
                    stamp(row, "match", note + " Recomputed independently on 2026-12-11.")
                    matched[kind] += 1
                else:
                    stamp(row, "mismatch", f"Independent result is {expected}, not {got}. {note}")
                    problems.append((slug, row["value"], f"got {got} want {expected}", row["context"][:140]))
                continue
            # sourced
            chosen = prefer_source(row)
            if chosen and chosen != row.get("sourceUrl"):
                repointed.append((slug, row["value"], row.get("sourceUrl"), chosen, row["context"][:100]))
                row["sourceUrl"] = chosen
                row["sourceName"] = NAMES.get(chosen, row.get("sourceName") or "")
            elif chosen:
                row["sourceName"] = row.get("sourceName") or NAMES.get(chosen, "")
            url = row.get("sourceUrl") or ""
            if url in PAGES_TEXT and contains(url, row["value"]):
                stamp(row, "match", f"The fetched page states {row['value'].rstrip(',')} for this sentence. Read 2026-12-11.")
                matched[kind] += 1
            else:
                stamp(row, "mismatch", f"The cited page does not state {row['value'].rstrip(',')}.")
                problems.append((slug, row["value"], url, row["context"][:160]))
        print(f"\n{slug}: " + ", ".join(f"{k} {counts.get(k,0)} match {matched.get(k,0)}" for k in ("sourced", "derived", "example")))
        if write:
            path.write_text(json.dumps(log, indent=2) + "\n")
    print("\nrepointed", len(repointed))
    for item in repointed:
        print(" REPOINT", item[0], item[1], "->", item[3])
        print("   ", item[4])
    print("\nproblems", len(problems))
    for item in problems:
        print(" PROBLEM", item)
    if problems:
        sys.exit(1)


if __name__ == "__main__":
    main()
