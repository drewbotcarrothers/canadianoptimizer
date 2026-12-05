"""Arithmetic for the 2026-12-05 draft-c posts. Example rates are labelled as examples in the articles."""

# Federal student-loan example: $200/month for 60 months at 4% a year, compounded monthly.
# Future value of an ordinary annuity. The 4% rate is an example, not a published return.
r = 0.04 / 12
n = 60
pmt = 200
fv = pmt * ((1 + r) ** n - 1) / r
print("student_loan_fv", round(fv, 2))  # 13259.80

# Section 28 yearly ceilings, summed. The regulation prints the yearly amounts, not these totals.
physician = [8000, 10000, 12000, 14000, 16000]
nurse = [4000, 5000, 6000, 7000, 8000]
ece = [2000, 2500, 3000, 3500, 4000]
print("forgiveness_sums", sum(physician), sum(nurse), sum(ece))  # 60000 30000 15000

# RESP example: 10 years of $2,500 in the chart column that pays $500 of basic grant.
years = 10
deposit = 2500
basic_grant = 500
lifetime = 7200
tfsa_2026 = 7000
print("resp_grant", years * basic_grant)  # 5000
print("resp_deposits", years * deposit)  # 25000
print("resp_before_growth", years * deposit + years * basic_grant)  # 30000
print("lifetime_left", lifetime - years * basic_grant)  # 2200
print("tfsa_2026_room_left", tfsa_2026 - deposit)  # 4500
