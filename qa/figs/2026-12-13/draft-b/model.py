"""Arithmetic for derived figures in the 2026-12-13 draft-b insurance posts.

Official inputs
- Assuris segregated-fund page: protection is $100,000 or 90% of the guarantee, whichever is higher.
  Assuris also says a typical individual guarantee is 75% or 100% of what was invested.
- Assuris protection-by-benefit page: death benefit $1,000,000 or 90%, whichever is higher;
  cash value $100,000 or 90%, whichever is higher.
- AMF segregated-fund page prints Eve's $50,000 / 75% = $37,500 maturity case and the reset
  $53,000 / 75% = $39,750. Those printed results are sourced, and checked here.
"""

floor = 100_000
branch = 0.90

# Segregated-fund illustration. Deposit is an example, not an Assuris case.
deposit = 160_000
typical = 0.75
guarantee = deposit * typical
protected = max(floor, guarantee * branch)
assert guarantee == 120_000
assert protected == 108_000

# AMF worked cases, as printed.
assert 50_000 * 0.75 == 37_500
assert 53_000 * 0.75 == 39_750

# Universal-life illustration. Death benefit and cash value are examples.
death = 2_400_000
death_floor = 1_000_000
death_protected = max(death_floor, death * branch)
assert death_protected == 2_160_000
cash = 70_000
assert cash < floor  # full illustrated cash value sits under the Assuris cash-value floor

print("model ok", guarantee, protected, death_protected)
