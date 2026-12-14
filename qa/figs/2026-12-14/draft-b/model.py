"""Illustration arithmetic for the 2026-12-14 draft-b posts.

These are labelled example amounts, not official rates. Nothing here is a
derived figure in the figures log. The posts classify the dollars as examples.
"""

# espp-canada-tax illustration
shares = 80
fmv = 25.00
paid = 21.25
benefit_per = fmv - paid  # Guide T4130: value minus amount paid
assert benefit_per == 3.75
benefit = shares * benefit_per
assert benefit == 300.00
cash = shares * paid
assert cash == 1700.00
# Guide T4037 eligible-security addition: price paid plus benefit included
acb = cash + benefit
assert acb == 2000.00
sale = 28.00
proceeds = shares * sale
assert proceeds == 2240.00
commission = 40.00
gain = proceeds - acb - commission
assert gain == 200.00

# online-seller-taxes-canada illustration
gross_sales = 18400.00
returns = 400.00
net_sales = gross_sales - returns
assert net_sales == 18000.00
opening = 1200.00
purchases = 6400.00
closing = 2100.00
# Illustration subtraction of the three amounts Guide T4002 says you need.
# The chapter does not print this equation. Gross profit is defined there as
# gross business income minus cost of goods sold.
cogs = opening + purchases - closing
assert cogs == 5500.00
gross_profit = net_sales - cogs
assert gross_profit == 12500.00
fees = 2160.00
freight = 900.00
supplies = 180.00
workspace = 720.00
expenses = fees + freight + supplies + workspace
assert expenses == 3960.00
net = gross_profit - expenses
assert net == 8540.00

print("espp benefit", benefit, "acb", acb, "gain", gain)
print("seller cogs", cogs, "gross", gross_profit, "net", net)
