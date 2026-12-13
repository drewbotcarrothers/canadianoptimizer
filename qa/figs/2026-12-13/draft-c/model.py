"""Arithmetic for derived figures in the 2026-12-13 draft-c posts.

Sources (read 2026-12-13):
- Ministère des Finances, Parameters of the Personal Income Tax System for 2026,
  Table 4, July 2026 to June 2027 column.
- CRA newcomers page: couple with two children, groceries benefit up to $1,358.
- Guide RC4210: $890 married or common-law, $234 for each child under 19.
"""

# Quebec solidarity tax credit, July 2026 to June 2027.
# Person living alone, eligible dwelling, no spouse, no children, not a northern village.
qst_basic = 363
qst_alone = 172
housing_alone = 746
components_sum = qst_basic + qst_alone + housing_alone
assert components_sum == 1281, components_sum

# The example income ($40,000) is chosen, not derived.
# It is under the published reduction threshold and under the no-spouse cap.
example_income = 40_000
reduction_threshold = 43_195
cap_no_spouse = 64_545
assert example_income < reduction_threshold < cap_no_spouse

# Canada Groceries and Essentials Benefit, July 2026 to June 2027.
# Newcomers page: a couple with two children under 19 could get up to $1,358.
couple = 890
per_child = 234
couple_two_children = couple + per_child + per_child
assert couple_two_children == 1358, couple_two_children

print("solidarity components", components_sum)
print("cgeb couple with two children", couple_two_children)
