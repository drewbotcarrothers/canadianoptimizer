"""Arithmetic for derived figures in the 2026-12-12 draft-b RESP posts.

Every input below is a figure printed on a page read on December 12, 2026,
or an amount the post labels as an example. Products are what the posts print.
Decimal is used so 14% and 14.5% do not pick up binary float dust.
"""

from decimal import Decimal

# --- Educational assistance payment, federal tax, labelled example ---

# CRA 2025 rates page: 14.5% on taxable income from $0 to $57,375.
RATE_2025 = Decimal("0.145")
# CRA indexation table: maximum basic personal amount for 2025.
BPA_2025 = Decimal(16129)
# Example EAP, equal to the CRA qualifying-program ceiling but labelled as an example.
EAP_2025 = Decimal(8000)
tax_2025 = EAP_2025 * RATE_2025  # 1,160.00
credit_2025 = BPA_2025 * RATE_2025  # 2,338.705
assert tax_2025 == Decimal("1160")
assert credit_2025 == Decimal("2338.705")
assert credit_2025 > tax_2025  # federal tax on this example is zero

# CRA 2026 rates page: 14% on taxable income from $0 to $58,523.
RATE_2026 = Decimal("0.14")
# CRA indexation table, and Finance Canada's rate-cut report: basic personal amount $16,452 for 2026.
BPA_2026 = Decimal(16452)
bpa_tax_2026 = BPA_2026 * RATE_2026  # 2,303.28, tax and credit match at the BPA
assert bpa_tax_2026 == Decimal("2303.28")

# Example 2026 EAP, inside the 14% bracket. Example tuition: $6,000 carried + $8,000 current.
EAP_2026 = Decimal(36000)
TUITION_2026 = Decimal(6000) + Decimal(8000)  # 14,000
assert TUITION_2026 == Decimal(14000)
tax_before = EAP_2026 * RATE_2026  # 5,040
assert tax_before == Decimal(5040)
after_bpa = tax_before - bpa_tax_2026  # 2,736.72
assert after_bpa == Decimal("2736.72")
tuition_credit = TUITION_2026 * RATE_2026  # 1,960
assert tuition_credit == Decimal(1960)
federal_tax_2026 = after_bpa - tuition_credit  # 776.72
assert federal_tax_2026 == Decimal("776.72")

# --- CESG repayment formula, labelled example balances ---
# ESDC InfoCapsule: repayment = A / B * C.
A, B, C = 1_800, 9_000, 3_000
repayment = A / B * C  # 600
assert repayment == 600

# --- Accumulated income payment, labelled 2026 example ---
# CRA 2026 rates page: 20.5% from $58,523.01 to $117,045.
# Example other income $70,000 and example AIP $10,000 stay inside that band (80,000 < 117,045).
BAND_RATE = Decimal("0.205")
ADDITIONAL = Decimal("0.20")  # CRA payments page, non-Quebec
AIP = Decimal(10000)
assert Decimal(70000) + AIP == Decimal(80000)
assert Decimal(80000) < Decimal(117045)

cash_regular = AIP * BAND_RATE  # 2,050
cash_additional = AIP * ADDITIONAL  # 2,000
cash_total = cash_regular + cash_additional  # 4,050
assert cash_regular == Decimal(2050)
assert cash_additional == Decimal(2000)
assert cash_total == Decimal(4050)

# Example RRSP room $6,000; $4,000 of the AIP remains taxable.
kept = AIP - Decimal(6000)  # 4,000
partial_regular = kept * BAND_RATE  # 820
partial_additional = kept * ADDITIONAL  # 800
partial_total = partial_regular + partial_additional  # 1,620
assert kept == Decimal(4000)
assert partial_regular == Decimal(820)
assert partial_additional == Decimal(800)
assert partial_total == Decimal(1620)

# Full rollover: deduction equals the AIP, so the CRA says the taxes on the AIP are zero.
full_total = 0
assert full_total == 0

# CRA's own 2026 example, printed on the payments page (not re-derived here):
# $16,000 AIP, $14,000 transferred, $2,000 subject to additional tax, 20% = $400.
# If the deduction is claimed on the prior year instead: $16,000 * 20% = $3,200.
assert Decimal(16000) - Decimal(14000) == Decimal(2000)
assert Decimal(2000) * Decimal("0.20") == Decimal(400)
assert Decimal(16000) * Decimal("0.20") == Decimal(3200)

print("model ok")
print("eap 2026 federal tax", federal_tax_2026)
print("aip cash", cash_total, "partial", partial_total, "full", full_total)
