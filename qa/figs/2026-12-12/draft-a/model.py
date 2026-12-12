"""Arithmetic for derived figures in the 2026-12-12 draft-a posts.

Official inputs, read 2026-12-12:
- Home accessibility expense cap: 20_000 (CRA line 31285; Finance June 2026 report lists the same 2026 maximum amount).
- Lowest federal rate 2025: 0.145 (CRA 2025 rates page).
- Lowest federal rate 2026: 0.14 (CRA 2026 rates page; Finance June 2026 report).
- Zone A daily basic and additional, 2025: 11.00 (CRA line 25500).
- Zone B daily basic and additional, 2025: 5.50 (CRA line 25500).
- 2025 day count: 365 (2025 is not a leap year; January 1 through December 31 inclusive).
- Illustration HATC invoice: 8_600 (chosen example, not a CRA figure).
"""

CAP = 20_000
RATE_2025 = 0.145
RATE_2026 = 0.14
ZONE_A = 11.00
ZONE_B = 5.50
DAYS_2025 = 365
INVOICE = 8_600

assert DAYS_2025 == 365
assert round(CAP * RATE_2025, 2) == 2900.00
assert round(CAP * RATE_2026, 2) == 2800.00
assert round(INVOICE * RATE_2025, 2) == 1247.00
assert round(INVOICE * RATE_2026, 2) == 1204.00

zone_a_basic = DAYS_2025 * ZONE_A
zone_a_additional = DAYS_2025 * ZONE_A
zone_a_total = zone_a_basic + zone_a_additional
zone_b_basic = DAYS_2025 * ZONE_B
zone_b_additional = DAYS_2025 * ZONE_B
zone_b_total = zone_b_basic + zone_b_additional

assert zone_a_basic == 4015
assert zone_a_total == 8030
assert zone_b_basic == 2007.50
assert zone_b_total == 4015
assert zone_b_total == zone_a_total / 2

# Two zone A claimants of the basic amount only: household total stays 8,030.
assert zone_a_basic + zone_a_basic == 8030

print("model ok")
print("hatc full 2025", round(CAP * RATE_2025, 2))
print("hatc full 2026", round(CAP * RATE_2026, 2))
print("hatc illustration 2025", round(INVOICE * RATE_2025, 2))
print("zone A", zone_a_total, "zone B", zone_b_total)
