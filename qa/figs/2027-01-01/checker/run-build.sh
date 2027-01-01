#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../../../.."
C=qa/figs/2027-01-01/checker
: > "$C/build-status.txt"
run() {
 name="$1"; shift
 "$@" > "$C/$name.log" 2>&1
 rc=$?
 echo "$name exit=$rc" >> "$C/build-status.txt"
}
run build-preview npm run build:preview
run build npm run build
run sisters node scripts/content/sisters.mjs
run checklist npm run content:check -- --date 2027-01-01 --out out --sisters content/sisters.json --report "$C/checklist-report.md"
echo done >> "$C/build-status.txt"
