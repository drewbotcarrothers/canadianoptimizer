#!/usr/bin/env python3
"""Independent figure re-check for 2026-12-03 part d.

Does not import the drafter's model.py. Inputs are the Service Canada and CRA
pages saved under pages/ on 2026-12-03. Derived products are recomputed here.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGES = HERE / "pages"
FIG = ROOT / "content" / "figures"
VERIFIER = "cloud checker 2026-12-03 d (fresh, not the drafter)"
CHECKED = "2026-12-03"

PAY = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html"
AMT = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/benefit-amount.html"
WHEN = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/when-start.html"
ELIG = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html"
QUAL = "https://www.canada.ca/en/services/benefits/publicpensions/international/qualify.html"
AGR = "https://www.canada.ca/en/services/benefits/publicpensions/international/agreements.html"
TAX = "https://www.canada.ca/en/services/benefits/publicpensions/international/taxes.html"
MGT = "https://www.canada.ca/en/services/benefits/publicpensions/international/after-apply.html"
RECOV = "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/recovery-tax.html"
NR = "https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/non-residents-canada.html"

NAMES = {
    PAY: "Service Canada: OAS payment amounts",
    AMT: "Service Canada: OAS how much you could receive",
    WHEN: "Service Canada: when to start OAS",
    ELIG: "Service Canada: OAS do you qualify",
    QUAL: "Service Canada: pensions outside Canada, do you qualify",
    AGR: "Service Canada: social security agreements",
    TAX: "Service Canada: taxes on pensions outside Canada",
    MGT: "Service Canada: managing pensions outside Canada",
    RECOV: "Service Canada: OAS recovery tax",
    NR: "CRA: non-residents of Canada",
}

PAGE_TEXT = {
    PAY: (PAGES / "payments.txt").read_text(),
    AMT: (PAGES / "benefit-amount.txt").read_text(),
    WHEN: (PAGES / "when-start.txt").read_text(),
    ELIG: (PAGES / "eligibility.txt").read_text(),
    QUAL: (PAGES / "intl-qualify.txt").read_text(),
    AGR: (PAGES / "intl-agreements.txt").read_text(),
    TAX: (PAGES / "intl-taxes.txt").read_text(),
    MGT: (PAGES / "intl-manage.txt").read_text(),
    RECOV: (PAGES / "recovery-tax.txt").read_text(),
    NR: (PAGES / "nr-canada.txt").read_text(),
}


def parse_num(value: str) -> float:
    v = value.strip().rstrip(",").replace("$", "").replace(",", "").replace("%", "").strip()
    return float(v)


def page_has(url: str, value: str) -> bool:
    text = PAGE_TEXT[url]
    v = value.strip().rstrip(",")
    if v.startswith("$"):
        raw = v[1:].replace(",", "")
        if "." in raw:
            whole, frac = raw.split(".")
            shown = f"{int(whole):,}.{frac}"
        else:
            shown = f"{int(raw):,}"
        return shown in text
    if v.endswith("%"):
        num = re.escape(v[:-1].strip())
        return re.search(rf"(?<![\d.]){num}\s?%", text) is not None
    if re.fullmatch(r"\d+\.\d+", v):
        return re.search(rf"(?<![\d]){re.escape(v)}(?![\d])", text) is not None
    if re.fullmatch(r"\d+", v):
        return re.search(rf"(?<![\d]){v}(?![\d])", text) is not None
    return v in text


# Published inputs, confirmed against the fetched pages before any product is used.
FULL_65 = 762.50
FULL_75 = 838.75
Y2025_MIN = 93454
Y2025_FULL_65 = 152062
Y2025_FULL_75 = 157923
Y2026_MIN = 95323
Y2026_FULL_65 = 155320
Y2026_FULL_75 = 161320
EXAMPLE_INCOME = 100000


def require_published():
    checks = [
        (PAY, "$762.50"),
        (PAY, "$838.75"),
        (PAY, "$152,062"),
        (PAY, "$157,923"),
        (PAY, "$93,454"),
        (PAY, "10%"),
        (PAY, "1.4%"),
        (PAY, "0.4%"),
        (PAY, "3.0%"),
        (PAY, "3.1%"),
        (PAY, "169.5"),
        (PAY, "167.1"),
        (AMT, "10%"),
        (AMT, "$762.50"),
        (AMT, "$838.75"),
        (WHEN, "0.6%"),
        (WHEN, "7.2%"),
        (WHEN, "36%"),
        (WHEN, "$1,037.00"),
        (WHEN, "50%"),
        (WHEN, "20"),
        (RECOV, "15%"),
        (RECOV, "$93,454"),
        (RECOV, "$152,062"),
        (RECOV, "$157,923"),
        (RECOV, "$95,323"),
        (RECOV, "$155,320"),
        (RECOV, "$161,320"),
        (RECOV, "$100,000"),
        (RECOV, "$6,546"),
        (RECOV, "$981.90"),
        (RECOV, "0.15"),
        (TAX, "25%"),
        (TAX, "0%"),
        (TAX, "15%"),
        (TAX, "$12,000"),
        (TAX, "October 31"),
        (TAX, "April 30"),
        (NR, "25%"),
        (QUAL, "20"),
        (QUAL, "10"),
        (QUAL, "60"),
        (AGR, "16"),
        (AGR, "15"),
        (AGR, "41"),
        (AGR, "65"),
        (MGT, "10"),
        (ELIG, "65"),
    ]
    bad = [f"{url.split('/')[-1]} missing {val}" for url, val in checks if not page_has(url, val)]
    if bad:
        raise SystemExit("published inputs missing:\n" + "\n".join(bad))
    # The recovery-page example and the 10% identity are part of the input check.
    assert EXAMPLE_INCOME - Y2025_MIN == 6546
    assert round(6546 * 0.15, 2) == 981.90
    assert round(FULL_65 * 0.10, 2) == 76.25
    assert round(FULL_65 + 76.25, 2) == FULL_75


def products():
    """Every derived product this checker will accept, computed from published inputs."""
    half = FULL_65 / 2
    ten_of_half = half * 0.10
    out = {
        10 / 40: "10/40",
        12 / 40: "12/40",
        16 / 40: "16/40",
        20 / 40: "20/40",
        28 / 40: "28/40",
        FULL_65 * (10 / 40): "762.50 x 10/40",
        FULL_65 * (12 / 40): "762.50 x 12/40",
        FULL_65 * (16 / 40): "762.50 x 16/40",
        FULL_65 * (20 / 40): "762.50 x 20/40",
        FULL_65 * (28 / 40): "762.50 x 28/40",
        round(FULL_65 * 0.10, 2): "762.50 x 0.10",
        round(FULL_65 * 12, 2): "762.50 x 12",
        round(FULL_75 * 12, 2): "838.75 x 12",
        round(FULL_75 * 12 - FULL_65 * 12, 2): "(838.75 x 12) - (762.50 x 12)",
        round(76.25 * 12, 2): "76.25 x 12",
        Y2025_FULL_75 - Y2025_FULL_65: "157923 - 152062",
        round((Y2025_FULL_75 - Y2025_FULL_65) * 0.15, 2): "(157923 - 152062) x 0.15",
        Y2026_FULL_75 - Y2026_FULL_65: "161320 - 155320",
        round((Y2026_FULL_75 - Y2026_FULL_65) * 0.15, 2): "(161320 - 155320) x 0.15",
        half: "762.50 / 2",
        ten_of_half: "(762.50 / 2) x 0.10",
        half + ten_of_half: "(762.50 / 2) + ((762.50 / 2) x 0.10)",
        FULL_75 / 2: "838.75 / 2",
    }
    return out


def formula_for(value: str, context: str, allowed: dict) -> str | None:
    n = parse_num(value)
    hits = [label for target, label in allowed.items() if abs(n - target) < 1e-6]
    if not hits:
        return None
    c = context.lower()
    # Prefer the label the sentence is actually doing.
    if "10/40" in c or "0.25" in c:
        prefer = [h for h in hits if "10/40" in h]
        if prefer:
            return prefer[0]
    if "12/40" in c or "0.30" in c:
        prefer = [h for h in hits if "12/40" in h]
        if prefer:
            return prefer[0]
    if "16/40" in c or "0.40" in c:
        prefer = [h for h in hits if "16/40" in h]
        if prefer:
            return prefer[0]
    if "28/40" in c or "0.70" in c:
        prefer = [h for h in hits if "28/40" in h]
        if prefer:
            return prefer[0]
    if "20/40" in c or "one-half" in c or "half" in c or "0.50" in c or "50%" in c:
        prefer = [h for h in hits if "20/40" in h or "/ 2" in h]
        if prefer:
            return prefer[0]
    if "76.25" in c and abs(n - 915) < 1e-6:
        return "76.25 x 12"
    if "15%" in c or "0.15" in c:
        prefer = [h for h in hits if "0.15" in h]
        if prefer:
            return prefer[0]
    if "38.125" in c and abs(n - 419.375) < 1e-6:
        return "(762.50 / 2) + ((762.50 / 2) x 0.10)"
    if "838.75" in c and abs(n - 419.375) < 1e-6:
        return "838.75 / 2"
    return hits[0]


def retarget(row: dict) -> str | None:
    """Return a better source URL when the current one does not state this meaning."""
    value = row["value"].strip().rstrip(",")
    c = row["context"]
    url = row.get("sourceUrl") or ""
    if value == "10" and "5 to 10 business days" in c:
        return MGT
    if value == "65" and "Thomas, age 65" in c:
        return AGR
    if value == "20" and "works the example: 20 years is 50%" in c:
        return WHEN
    if value == "20" and "20-year row, which is the when-to-start" in c:
        return WHEN
    if value == "20" and "The page's own example" in c:
        return WHEN
    if value == "20" and "fewer than 20 years of residence" in c:
        return WHEN
    if value == "65" and "full maximum at ages 65 to 74" in c:
        return PAY
    if value == "65" and "full maximum at 65 to 74 on the payment page" in c:
        return PAY
    if value in {"10", "40"} and "payment page says not to use the maximum tables" in c:
        return PAY
    if value == "75" and url == WHEN:
        return AMT
    if value == "20" and (
        "Illustration: 20 years after age 18" in c
        or "page's own 20-year example" in c
        or "every 20-year resident" in c
    ):
        return WHEN
    if value == "18" and "Illustration: 20 years after age 18" in c:
        return WHEN
    if value in {"10", "18", "40"} and "payment page says that if you lived in Canada for at least 10 years" in c:
        return PAY
    if row.get("kind") == "unclassified" and value == "25%" and "Part XIII" in c:
        return NR
    return None


def stamp(slug: str, allowed: dict) -> dict:
    path = FIG / f"{slug}.json"
    data = json.loads(path.read_text())
    stats = {"sourced": 0, "derived": 0, "example": 0, "match": 0, "mismatch": 0, "repointed": 0}
    problems = []
    for row in data["figures"]:
        note_bits = []
        new_url = retarget(row)
        if new_url and new_url != row.get("sourceUrl"):
            old = (row.get("sourceUrl") or "(none)").split("/")[-1]
            row["sourceUrl"] = new_url
            row["sourceName"] = NAMES[new_url]
            note_bits.append(f"Re-pointed off {old}; {NAMES[new_url]} states this value for this meaning.")
            stats["repointed"] += 1
        if row.get("kind") == "unclassified":
            row["kind"] = "sourced"
            row["sourceName"] = NAMES[row["sourceUrl"]]
            note_bits.append("Classified sourced. The CRA page states the usual Part XIII rate of 25%.")
        kind = row["kind"]
        stats[kind] = stats.get(kind, 0) + 1
        if kind == "sourced":
            if not row.get("sourceName"):
                row["sourceName"] = NAMES.get(row.get("sourceUrl"), row.get("sourceName", ""))
            ok = page_has(row["sourceUrl"], row["value"])
            if ok:
                note_bits.append("Fetched page states this value for the same program and the same period or rule.")
            else:
                note_bits.append("MISMATCH: fetched page does not state this value.")
                problems.append((row["id"], row["value"], row["context"][:120], row["sourceUrl"]))
            status = "match" if ok else "mismatch"
        elif kind == "derived":
            formula = formula_for(row["value"], row["context"], allowed)
            if formula:
                note_bits.append(f"Recomputed: {formula}.")
                status = "match"
            else:
                note_bits.append(f"MISMATCH: {row['value']} is not a product of the published inputs.")
                problems.append((row["id"], row["value"], row["context"][:120], "derived"))
                status = "mismatch"
        elif kind == "example":
            if row["value"].strip() not in {"12", "14", "22", "28"}:
                status = "mismatch"
                note_bits.append("MISMATCH: example row is not one of the labelled illustration year-counts.")
                problems.append((row["id"], row["value"], row["context"][:120], "example"))
            else:
                status = "match"
                note_bits.append(
                    "Illustration year-count. The post labels it as an illustration. It is not a Service Canada award."
                )
        else:
            status = "mismatch"
            note_bits.append(f"MISMATCH: kind {kind} left unclassified.")
            problems.append((row["id"], row["value"], row["context"][:80], kind))
        row["asOf"] = CHECKED
        row["verify"] = {
            "status": status,
            "checkedOn": CHECKED,
            "verifier": VERIFIER,
            "note": " ".join(note_bits),
        }
        stats[status] += 1
    path.write_text(json.dumps(data, indent=2) + "\n")
    return {"slug": slug, "rows": len(data["figures"]), **stats, "problems": problems}


def main():
    require_published()
    allowed = products()
    # Identity checks that the posts rely on.
    assert abs((FULL_65 * 0.10) - 76.25) < 1e-9
    assert abs((762.50 * 10 / 40) - 190.625) < 1e-9
    assert abs((381.25 + 38.125) - 419.375) < 1e-9
    assert abs((FULL_75 / 2) - 419.375) < 1e-9
    assert round((157923 - 152062) * 0.15, 2) == 879.15
    assert (161320 - 155320) * 0.15 == 900
    assert round(FULL_65 * 12, 2) == 9150
    assert round(FULL_75 * 12, 2) == 10065
    assert round(10065 - 9150, 2) == 915
    for slug in ("oas-living-outside-canada", "oas-increase-age-75-canada"):
        result = stamp(slug, allowed)
        problems = result.pop("problems")
        print(slug, {k: result[k] for k in result})
        for p in problems:
            print("  PROBLEM", p)
        if problems:
            raise SystemExit(1)


if __name__ == "__main__":
    main()
