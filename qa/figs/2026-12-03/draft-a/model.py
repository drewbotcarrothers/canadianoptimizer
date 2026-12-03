"""Illustration arithmetic for ei-working-while-on-claim-canada.

Inputs are labelled examples, not a claimant and not Service Canada's examples.
The 90% cap and the 50-cent reduction are the published working-while-on-claim rule.
"""

previous_weekly_earnings = 800  # example input
weekly_benefit = 400  # example input, before any earnings
cap_rate = 0.90

cap = previous_weekly_earnings * cap_rate  # 720
assert cap == 720

# Earnings under the cap: keep 50 cents of EI per dollar earned.
earnings_under = 200  # example input
reduction_under = earnings_under * 0.50  # 100
ei_under = weekly_benefit - reduction_under  # 300
total_under = ei_under + earnings_under  # 500
ahead_of_not_working = total_under - weekly_benefit  # 100
assert (reduction_under, ei_under, total_under, ahead_of_not_working) == (100, 300, 500, 100)

# Earnings exactly at the cap.
reduction_at_cap = cap * 0.50  # 360
ei_at_cap = weekly_benefit - reduction_at_cap  # 40
total_at_cap = ei_at_cap + cap  # 760
assert (reduction_at_cap, ei_at_cap, total_at_cap) == (360, 40, 760)

# The next dollars, above the cap, come off the remaining EI dollar for dollar.
# 40 above the cap uses up the last 40 of this illustration's benefit.
excess = ei_at_cap  # 40
earnings_that_zero_the_benefit = cap + excess  # 760
ei_at_that_level = ei_at_cap - excess  # 0
total_at_that_level = ei_at_that_level + earnings_that_zero_the_benefit  # 760
assert earnings_that_zero_the_benefit == 760
assert ei_at_that_level == 0
assert total_at_that_level == total_at_cap  # take-home does not rise across this step

print("ok", cap, ei_under, total_under, ei_at_cap, total_at_cap, earnings_that_zero_the_benefit)
