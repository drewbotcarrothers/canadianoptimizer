#!/usr/bin/env python3
"""Fetch official pages with headless Chrome and save text + url metadata."""
import json, os, re, subprocess, sys, time
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

OUT = Path("/agent/repos/canadianoptimizer/qa/figs/2026-11-30/draft-a/pages")
CHROME = "/usr/bin/google-chrome-stable"

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
        self.skip_tags = {"script", "style", "noscript", "svg"}
    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip += 1
        if tag in {"p", "div", "li", "h1", "h2", "h3", "h4", "tr", "br", "section"}:
            self.parts.append("\n")
        if tag == "td" or tag == "th":
            self.parts.append(" | ")
    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip:
            self.skip -= 1
        if tag in {"p", "li", "h1", "h2", "h3", "tr", "section"}:
            self.parts.append("\n")
    def handle_data(self, data):
        if self.skip:
            return
        text = data.strip()
        if text:
            self.parts.append(text + " ")

def html_to_text(html: str) -> str:
    # drop nav-ish boilerplate later; keep main-ish content
    p = TextExtractor()
    p.feed(html)
    text = "".join(p.parts)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def http_status(url: str) -> str:
    try:
        r = subprocess.run(
            [
                "curl", "-sI", "-L", "--max-redirs", "5", "--max-time", "25",
                "-A", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "-o", "/dev/null", "-w", "%{http_code} %{url_effective}",
                url,
            ],
            capture_output=True, text=True, timeout=30,
        )
        return (r.stdout or r.stderr or "000").strip()
    except Exception as e:
        return f"ERR {e}"

def fetch(name: str, url: str):
    OUT.mkdir(parents=True, exist_ok=True)
    html_path = OUT / f"{name}.html"
    started = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    cmd = [
        CHROME, "--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
        "--virtual-time-budget=20000", "--timeout=45000", "--dump-dom", url,
    ]
    print(f"FETCH {name} {url}", flush=True)
    r = subprocess.run(cmd, capture_output=True, timeout=70)
    html = r.stdout.decode("utf-8", errors="replace")
    html_path.write_text(html, encoding="utf-8")
    text = html_to_text(html)
    status = http_status(url)
    meta = (
        f"URL: {url}\n"
        f"HTTP: {status}\n"
        f"Fetched: {started}\n"
        f"Tool: google-chrome-stable headless dump-dom\n"
        f"HTML bytes: {len(html)}\n"
        f"Text chars: {len(text)}\n"
    )
    (OUT / f"{name}.url").write_text(meta, encoding="utf-8")
    (OUT / f"{name}.txt").write_text(meta + "\n----\n" + text, encoding="utf-8")
    print(f"  status={status} html={len(html)} text={len(text)}", flush=True)
    if len(text) < 400:
        print("  WARNING short text", flush=True)
        print(text[:300], flush=True)

if __name__ == "__main__":
    pairs = json.loads(sys.argv[1])
    for name, url in pairs:
        try:
            fetch(name, url)
        except Exception as e:
            print(f"FAIL {name}: {e}", flush=True)
