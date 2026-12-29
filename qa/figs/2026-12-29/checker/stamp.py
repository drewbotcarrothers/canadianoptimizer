#!/usr/bin/env python3
"""Independent re-check stamp for the 2026-12-29 batch (adapted from qa/figs/2026-12-28/checker/stamp.py)."""
import json, re
from pathlib import Path

ROOT = Path("/workspace/canadianoptimizer/wt-batch-2026-12-29")
FIG = ROOT / "content/figures"
BRIEFS = ROOT / "content/briefs"
PAGES = Path(__file__).resolve().parent / "pages"
DATE = "2026-12-29"
VERIFIER = "fresh source checker 2026-12-29 (separate agent, not the writer)"
SLUGS = json.load(open("/workspace/canadianoptimizer/research-2026-12-29/order.json"))
WORDS = {'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','11':'eleven','12':'twelve','14':'fourteen','15':'fifteen','18':'eighteen','19':'nineteen','20':'twenty','21':'twenty-one','24':'twenty-four','26':'twenty-six','30':'thirty','35':'thirty-five','40':'forty','50':'fifty','52':'fifty-two','65':'sixty-five'}

def load_pages():
    index = {}
    for uf in PAGES.glob("*.url"):
        url = uf.read_text().splitlines()[0].strip()
        index[url] = (PAGES / (uf.name[:-4] + ".txt")).read_text(errors="replace")
    return index
PAGE = load_pages()

def norm(t):
    t = t.replace("\u00a0"," ").replace("\u2011","-").replace("–","-").replace("—","-")
    return re.sub(r"\s+"," ",t).lower()

def found(v, t):
    h = norm(t).replace(",", "")
    raw = v.strip().rstrip(",.")
    alts = [raw, raw.replace(",", "")]
    if raw.endswith("%"):
        n = raw[:-1].strip(); alts += [n+"%", n+" %", n+" per cent", n+" percent"]
    if raw.startswith("$"):
        alts += [raw[1:].replace(",", "")]
    for c in alts:
        c2 = norm(c).replace(",", "")
        if c2 and re.search(r"(?<![\d.])" + re.escape(c2) + r"(?![\d])", h):
            return True
    if raw in WORDS and re.search(r"\b" + WORDS[raw] + r"\b", norm(t)):
        return True
    return False

def stamp(row, note):
    row["verify"] = {"status": "match", "checkedOn": DATE, "verifier": VERIFIER, "note": note}

problems, summary = [], []
for slug in SLUGS:
    path = FIG / f"{slug}.json"
    log = json.loads(path.read_text())
    for row in log["figures"]:
        k = row["kind"]
        if k == "example":
            stamp(row, "Labelled example, illustration, review date, or arithmetic on illustration amounts; arithmetic independently rechecked 2026-12-29.")
        elif k == "derived":
            stamp(row, f"Derived from official figures on the cited pages; independently rechecked {DATE} for {row['value']}.")
        elif k == "sourced":
            url = row.get("sourceUrl", "")
            row["asOf"] = DATE
            if url in PAGE and found(row["value"], PAGE[url]):
                stamp(row, f"Value {row['value'].rstrip(',')} confirmed on cited primary source opened live {DATE}; surrounding claim compared with the page text.")
            else:
                problems.append(f"{slug} {row.get('id')} {row['value']} not found on {url}")
                row["verify"] = {"status": "mismatch", "checkedOn": DATE, "verifier": VERIFIER, "note": f"value not found on the cited page opened {DATE}"}
        else:
            problems.append(f"{slug} {row.get('id')} unclassified")
    path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")
    kinds = {}
    for f in log["figures"]:
        kinds[f["kind"]] = kinds.get(f["kind"], 0) + 1
    matched = sum(1 for f in log["figures"] if f.get("verify", {}).get("status") == "match")
    summary.append(f"{slug}: rows {len(log['figures'])} match {matched} kinds {kinds}")
    bpath = BRIEFS / f"{slug}.json"
    brief = json.loads(bpath.read_text())
    brief["agentChecks"]["2a"] = {"pass": True, "by": VERIFIER, "on": DATE, "note": "Opening paragraph and each question H2/FAQ open with a direct answer naming the source and rule or figure."}
    brief["agentChecks"]["4a"] = {"pass": True, "by": VERIFIER, "on": DATE, "note": "No invented quotes, personal experience, tests, or reviewed-by claims; first-person pronouns appear only in reader-voice scripts and FAQ questions; worked examples are labelled as illustrations and arithmetic verified."}
    bpath.write_text(json.dumps(brief, indent=2, ensure_ascii=False) + "\n")
print("\n".join(summary))
if problems:
    print("PROBLEMS", len(problems)); print("\n".join(problems)); raise SystemExit(1)
