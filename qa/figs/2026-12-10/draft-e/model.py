"""Arithmetic behind derived figures in the 2026-12-10 draft-e posts.

The fresh checker re-does this. Nothing here is stamped verify.status = match.
"""

# Jurisdiction table row count in credit-report-error-dispute-canada.
PROVINCES = 10
TERRITORIES = 3
JURISDICTIONS = PROVINCES + TERRITORIES
assert JURISDICTIONS == 13

# Equifax says hard inquiries may remain 36 months. 36 / 12 = 3 years,
# which is the span the FCAC prints as 3 years at Equifax. The digit 3 is
# not a logged figure (single digit). The logged figure is 36 months.
assert 36 / 12 == 3

# Review dates in both posts are the day the pages were read, not a
# statutory amount printed by a bureau.
REVIEW = "2026-12-10"
assert REVIEW == "2026-12-10"

print("model ok", JURISDICTIONS, REVIEW)
