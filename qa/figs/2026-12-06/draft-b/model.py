"""Arithmetic for the 2026-12-06 draft-b posts. Inputs are figures read from primary sources on 2026-12-06."""
from decimal import Decimal, ROUND_HALF_UP

def q(value, places="0.001"):
    return Decimal(value).quantize(Decimal(places), rounding=ROUND_HALF_UP)

# Treasury bill, December 1, 2026 auction, 98-day tranche.
# Finance Canada: Y = (F - P) / P * 365 / t, price per 100 of face value.
price = Decimal("99.25092")
face = Decimal("100")
days = Decimal("98")
yield_pct = (face - price) / price * Decimal("365") / days * Decimal("100")
assert q(yield_pct) == Decimal("2.811")

# Illustration face amount. Not a dealer quote.
illustration_face = Decimal("10000")
cost = illustration_face * price / face
discount = illustration_face - cost
assert cost == Decimal("9925.092")
assert discount == Decimal("74.908")

# 2026 federal rate on taxable income up to $58,523, CRA current-year page.
federal = Decimal("0.14")
after_tax = yield_pct * (1 - federal)
assert q(after_tax) == Decimal("2.417")

# Bank of Canada purchase on that tranche: $268 million of $13,400 million.
assert (Decimal("268") / Decimal("13400") * 100) == Decimal("2")

# 182-day and 364-day prices reproduce the published average yields.
for p, d, published in (
    (Decimal("98.53148"), Decimal("182"), Decimal("2.989")),
    (Decimal("96.89341"), Decimal("364"), Decimal("3.215")),
):
    y = (face - p) / p * Decimal("365") / d * Decimal("100")
    assert q(y) == published

# Real return bond reference CPI. Finance Canada: first of month = CPI three months earlier;
# other days are linear between the first of this month and the first of the next.
# StatCan product 18100004, Canada all-items: September 2026 = 170.0, October 2026 = 170.4.
sept = Decimal("170.0")
oct_ = Decimal("170.4")
# December 6 is day 6 of a 31-day month: five days along the span.
ref_dec6 = sept + (Decimal("5") / Decimal("31")) * (oct_ - sept)
assert q(ref_dec6, "0.00001") == Decimal("170.06452")

# Bank of Canada index ratio, 2050 series, December 6, 2026.
ratio = Decimal("1.30852")
indexed = illustration_face * ratio
compensation = indexed - illustration_face
assert indexed == Decimal("13085.20")
assert compensation == Decimal("3085.20")

# Same series, December 31 dates. Change in indexed principal, not Regulation 7001.
ratio_2025 = Decimal("1.27177")
ratio_2026 = Decimal("1.31101")
end_2025 = illustration_face * ratio_2025
end_2026 = illustration_face * ratio_2026
change = end_2026 - end_2025
assert end_2025 == Decimal("12717.70")
assert end_2026 == Decimal("13110.10")
assert change == Decimal("392.40")
tax = (change * federal).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
assert tax == Decimal("54.94")

# Gap between published yields on December 3, 2026. Not a Bank of Canada breakeven series.
assert Decimal("3.84") - Decimal("2.03") == Decimal("1.81")

print("model ok")
print("tbill yield", q(yield_pct), "after tax", q(after_tax), "cost", cost, "discount", discount)
print("ref cpi", q(ref_dec6, "0.00001"), "indexed", indexed, "year change", change, "tax", tax)
