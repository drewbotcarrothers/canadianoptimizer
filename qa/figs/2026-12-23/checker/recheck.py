#!/usr/bin/env python3
"""Independent arithmetic re-check for the 2026-12-23 batch. Does not reuse a drafter model."""

def money(n):
    return round(n + 1e-9, 2)

checks = []

def ok(name, got, want):
    checks.append((name, got, want, got == want))

# winter tire illustration
ok("winter 3% of 1800", money(1800 * 0.03), 54)
ok("winter after discount", 1800 - 54, 1746)

# comprehensive
ok("hail 4800-500", 4800 - 500, 4300)
ok("2000-1000 claim", 2000 - 1000, 1000)
ok("years 1000/420", round(1000 / 420, 1), 2.4)
ok("theft 18000-500", 18000 - 500, 17500)
ok("years 17500/280", round(17500 / 280, 1), 62.5)

# gap
ok("opcf cap lowest", min(46000, 45200, 47100), 45200)
ok("opcf cheque", 45200 - 1000, 44200)
ok("acv cheque", 36500 - 1000, 35500)
ok("acv shortfall", 41800 - 35500, 6300)
ok("opcf leftover", 44200 - 41800, 2400)
ok("neg equity hole", 49500 - 44200, 5300)

# young driver
ok("occasional add-on", 2450 - 1900, 550)
ok("occasional vs separate", 4800 - 2450, 2350)
ok("g2 10% of 3600", money(3600 * 0.10), 360)
ok("g2 after", 3600 - 360, 3240)

# cpp
ok("60 months", 42 * 12, 504)
ok("65 months", 47 * 12, 564)
ok("17% of 504", round(0.17 * 504), 86)
ok("17% of 564", round(0.17 * 564), 96)
ok("900 at 60", money(900 * 0.64), 576)
ok("900 at 70", money(900 * 1.42), 1278)

# sequence
ok("path A y1", int(1_000_000 * 0.80 - 40_000), 760_000)
ok("path A y2 before spend", int(760_000 * 1.20), 912_000)
ok("path B y1", int(1_000_000 * 1.20 - 40_000), 1_160_000)
ok("path B y2 before spend", int(1_160_000 * 0.80), 928_000)
ok("oas annual", money(762.50 * 12), 9150)
ok("spend left", 48000 - 9150, 38850)
ok("two-year buffer", 40000 * 2, 80000)

# bridging
ok("rrsp above BPA", 20000 - 16452, 3548)
for age, nr, tfsa, rrsp in [
    (55, 20000, 16000, 10000),
    (56, 18000, 16000, 12000),
    (57, 16000, 16000, 14000),
    (58, 14000, 16000, 16000),
    (59, 12000, 16000, 18000),
    (60, 10000, 16000, 20000),
    (61, 8000, 16000, 22000),
    (62, 6000, 16000, 24000),
    (63, 4000, 16000, 26000),
    (64, 2000, 16000, 28000),
]:
    ok(f"bridge {age} sums to 46000", nr + tfsa + rrsp, 46000)

# health
ok("3% of 50000", money(50000 * 0.03), 1500)
ok("metc above", 4000 - 1500, 2500)
ok("self insure cash", 2400 + 1800, 4200)
ok("ramq 60 example", money(21.25 + (60 - 21.25) * 0.30), 32.88)

# coast
ok("cpp contributory", 18000 - 3500, 14500)
ok("cpp employee", money(14500 * 0.0595), 862.75)
ok("rrsp 18% of 20000", money(20000 * 0.18), 3600)
ok("rrsp 18% of 18000", money(18000 * 0.18), 3240)
ok("ei 20h*40w", 20 * 40, 800)
ok("ei 10h*40w", 10 * 40, 400)
ok("coast growth", round(1.05 ** 20, 3), 2.653)
ok("coast value", round(380000 * (1.05 ** 20)), 1008253)
ok("barista withdrawal", 42000 - 18000, 24000)

failed = [c for c in checks if not c[3]]
print(f"{len(checks)} checks, {len(failed)} failed")
for name, got, want, passed in checks:
    mark = "OK" if passed else "FAIL"
    print(f"  {mark} {name}: got {got} want {want}")
if failed:
    raise SystemExit(1)
