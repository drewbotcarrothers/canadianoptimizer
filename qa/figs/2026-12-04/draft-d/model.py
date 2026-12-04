"""Arithmetic for the 2026-12-04 draft-d illustration.

Donation comparison (2025 tax year rates the CRA printed):
  fair market value = 30_000          # example
  adjusted cost base = 12_000         # example
  gain = 30_000 - 12_000              # 18_000
  taxable_gain_if_sold = gain / 2     # 9_000  (section 38 one-half; in-kind taxable gain is 0)
  other_taxable_income = 70_000       # example, inside the 2025 20.5% band
  income_with_gain = 70_000 + 9_000   # 79_000, still at or under $114,750
  first_tier = round(200 * 0.145)     # 29, using the 14.5% lowest 2025 donation rate
  above = 30_000 - 200                # 29_800
  credit_above = round(above * 0.29)  # 8_642, using the 29% middle rate
  credit = first_tier + credit_above  # 8_671
  tax_on_sale = round(9_000 * 0.205)  # 1_845, 2025 second-bracket rate
  sell_net = credit - tax_on_sale     # 6_826
  ceiling = round(80_000 * 0.75)      # 60_000, example net income
  first_tier_2026 = round(200 * 0.14) # 28, 2026 lowest bracket rate as the appropriate percentage

No provincial tax. The in-kind taxable capital gain is zero under paragraph 38(a.1).
"""

def main():
    fmv, acb = 30_000, 12_000
    gain = fmv - acb
    taxable = gain // 2
    assert gain == 18_000 and taxable == 9_000
    assert 70_000 + taxable == 79_000
    assert 79_000 <= 114_750
    first = round(200 * 0.145)
    above = fmv - 200
    credit_above = round(above * 0.29)
    credit = first + credit_above
    tax = round(taxable * 0.205)
    assert (first, above, credit_above, credit, tax) == (29, 29_800, 8_642, 8_671, 1_845)
    assert credit - tax == 6_826
    assert round(80_000 * 0.75) == 60_000
    assert round(200 * 0.14) == 28
    print("donation illustration checks out")

if __name__ == "__main__":
    main()
