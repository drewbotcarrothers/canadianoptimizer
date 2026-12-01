"""Arithmetic for derived figures in the 2026-12-01 draft-e posts.

Official inputs, read December 1, 2026:
CPP disability, payment-amounts page and amount page:
  maximum_2026 = 1741.20
  flat_2026 = 610.46
Allowance, OAS payment-amounts page, October to December 2026:
  allowance_max = 1448.06
  gis_when_partner_on_allowance = 685.56
  survivor_max = 1726.18
Employment band on the Allowance apply page:
  exempt = 5000
  example_earnings = 8000  # labelled example, not a published case
"""

maximum_2026 = 1741.20
flat_2026 = 610.46
earnings_piece_at_max = round(maximum_2026 - flat_2026, 2)
annual_at_max = round(maximum_2026 * 12, 2)

allowance_max = 1448.06
gis_partner = 685.56
survivor_max = 1726.18
combined_monthly = round(allowance_max + gis_partner, 2)
combined_annual = round(combined_monthly * 12, 2)
allowance_annual = round(allowance_max * 12, 2)
gis_annual = round(gis_partner * 12, 2)
survivor_annual = round(survivor_max * 12, 2)

exempt = 5000
example_earnings = 8000
in_band = example_earnings - exempt
reduction_year = round(in_band * 0.50, 2)
reduction_month = round(reduction_year / 12, 2)

assert earnings_piece_at_max == 1130.74
assert annual_at_max == 20894.40
assert combined_monthly == 2133.62
assert combined_annual == 25603.44
assert allowance_annual == 17376.72
assert gis_annual == 8226.72
assert survivor_annual == 20714.16
assert in_band == 3000
assert reduction_year == 1500.00
assert reduction_month == 125.00

print("earnings piece at 2026 max", earnings_piece_at_max)
print("annual at max", annual_at_max)
print("combined monthly ceilings", combined_monthly)
print("combined annual ceilings", combined_annual)
print("allowance annual", allowance_annual)
print("gis annual", gis_annual)
print("survivor annual", survivor_annual)
print("example reduction year/month", reduction_year, reduction_month)
