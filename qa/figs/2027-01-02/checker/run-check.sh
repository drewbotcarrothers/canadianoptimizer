#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../../../.."
C=qa/figs/2027-01-02/checker
rc=0
: > "$C/figures-check.txt"
for s in $(python3 -c 'import json; print(" ".join(json.load(open("qa/figs/2027-01-02/checker/slugs.json"))))'); do
  npm run --silent content:figures -- check "$s" --date 2027-01-02 >> "$C/figures-check.txt" 2>&1 || rc=1
done
cat "$C/figures-check.txt"
exit $rc
