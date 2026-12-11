"""Arithmetic for derived and illustration figures in the 2026-12-10 draft-c posts.

Sourced inputs are not recomputed here. Illustration products are labelled on the
page and classified as example. The Saddaf total is classified as derived because
the CRA page prints the lines and does not print the sum.
"""

# W-8BEN illustration. $1,000 is a labelled illustration amount, not a real royalty.
# 30% is the IRS instructions' statutory rate. 0% and 10% are the Canada columns
# on IRS Table 1 (Rev. May 2023) for copyrights and for film and television.
royalty = 1000
withheld_no_treaty = royalty * 0.30
paid_no_treaty = royalty - withheld_no_treaty
withheld_copyright = royalty * 0.00
paid_copyright = royalty - withheld_copyright
withheld_film = royalty * 0.10
paid_film = royalty - withheld_film
assert (withheld_no_treaty, paid_no_treaty) == (300, 700)
assert (withheld_copyright, paid_copyright) == (0, 1000)
assert (withheld_film, paid_film) == (100, 900)

# YouTube's own India hypothetical, stated on YouTube's help page (sourced, not derived):
# 1000 * 0.24 = 240 worldwide if no form; 100 * 0.15 = 15 with the India treaty rate
# YouTube prints; 100 * 0.30 = 30 with no treaty benefit. Checked only so the page's
# arithmetic is the arithmetic we repeated.
assert round(1000 * 0.24) == 240
assert round(100 * 0.15) == 15
assert round(100 * 0.30) == 30

# Influencer post. Eight income lines the CRA prints in the Saddaf scenario.
saddaf_income_lines = [4000, 1500, 1000, 400, 50000, 5000, 1100, 900]
saddaf_sum = sum(saddaf_income_lines)
assert saddaf_sum == 63900

# IT-490 illustration amounts are inputs, not products. They are not added.
stranger_price_for_the_post = 400
value_of_jacket_if_the_post_cannot_be_valued = 250
assert stranger_price_for_the_post != value_of_jacket_if_the_post_cannot_be_valued

print("model ok", {"no_treaty": (withheld_no_treaty, paid_no_treaty), "film": (withheld_film, paid_film), "saddaf_sum": saddaf_sum})
