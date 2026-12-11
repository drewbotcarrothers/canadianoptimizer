"""Arithmetic for the 2026-12-10 draft-d posts.

Official inputs are named. Illustration inputs are named as assumptions.
Nothing here is a market rate or a lender quote.
"""

# --- cost-of-selling-a-house-canada ---
# Ontario HST rate on the CRA charge-and-collect table.
ONT_HST = 0.13
# Labelled assumptions, not a published average or a fee schedule.
sale_price = 800_000
commission_rate_assumption = 0.05
commission = sale_price * commission_rate_assumption  # 40_000
hst_on_commission = commission * ONT_HST  # 5_200
legal_all_in = 2_200
prepayment_assumption = 9_600
admin_assumption = 350
mortgage_balance = 240_000
charges = commission + hst_on_commission + legal_all_in + prepayment_assumption + admin_assumption  # 57_350
price_after_charges = sale_price - charges  # 742_650
cash_after_mortgage = price_after_charges - mortgage_balance  # 502_650

# --- downsizing-home-retirement-canada ---
# 2026 TFSA dollar limit, CRA limits table. Two people, new-year room only.
tfsa_2026 = 7_000
tfsa_two = 2 * tfsa_2026  # 14_000

# Labelled sale assumptions. The cost bundle is not the other post's table.
down_sale = 920_000
cost_bundle = 68_000
down_mortgage = 180_000
cash_after_sale = down_sale - cost_bundle - down_mortgage  # 672_000

# Ontario land transfer tax, agreement after 14 Nov 2016, one residence under $2,000,000.
# Bands: 0.5% to 55_000, 1% to 250_000, 1.5% to 400_000, 2% above 400_000.
purchase = 410_000
band_055 = 55_000 * 0.005  # 275
band_55_250 = (250_000 - 55_000) * 0.01  # 1_950
band_250_400 = (400_000 - 250_000) * 0.015  # 2_250
band_400 = (purchase - 400_000) * 0.02  # 200
ltt = band_055 + band_55_250 + band_250_400 + band_400  # 4_675
legal_purchase = 1_800
cash_before_tfsa = cash_after_sale - purchase - ltt - legal_purchase  # 255_525
cash_outside_tfsa = cash_before_tfsa - tfsa_two  # 241_525

# OAS recovery, July 2026–June 2027, 2025 income. Service Canada.
threshold_2025 = 93_454
rate = 0.15
# Labelled incomes, standing in for the line 23500 result.
spouse_a_before = 93_000
interest = 4_000
spouse_a_after = spouse_a_before + interest  # 97_000
excess = spouse_a_after - threshold_2025  # 3_546
recovery = round(excess * rate, 2)  # 531.90
gap_before_interest = threshold_2025 - spouse_a_before  # 454

assert commission == 40_000
assert hst_on_commission == 5_200
assert charges == 57_350
assert price_after_charges == 742_650
assert cash_after_mortgage == 502_650
assert tfsa_two == 14_000
assert cash_after_sale == 672_000
assert band_055 == 275
assert band_55_250 == 1_950
assert band_250_400 == 2_250
assert band_400 == 200
assert ltt == 4_675
assert cash_before_tfsa == 255_525
assert cash_outside_tfsa == 241_525
assert spouse_a_after == 97_000
assert excess == 3_546
assert recovery == 531.90
assert gap_before_interest == 454
print("model ok", cash_after_mortgage, ltt, recovery)
