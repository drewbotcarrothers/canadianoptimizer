"""Arithmetic for derived figures in the 2026-12-06 draft-e posts.

Sourced inputs are copied from pages read on December 6, 2026.
Illustration balances, earnings and plan rates are labelled examples.
"""

# --- LIF illustration (Riley) ---
balance = 200_000  # example
# Income Tax Regulations s. 7308(4): under 71, factor = 1/(90 - age)
age_at_start = 65
factor = 1 / (90 - age_at_start)  # 0.04
minimum = balance * factor  # 8000

fed_65 = 0.060272  # OSFI, age on Dec 31, 2025
ont_65 = 0.0725513  # FSRA, age attained during the year
ont_66 = 0.0737988  # FSRA age 66, the age Riley attains in 2026
fed_55, ont_55 = 0.052096, 0.0645234
fed_71, ont_71 = 0.070804, 0.0822496
fed_80, ont_80 = 0.116128, 0.1196160

federal_max = round(balance * fed_65, 2)  # 12054.40
ontario_max = round(balance * ont_66, 2)  # 14759.76
gap_fed_vs_min = round(federal_max - minimum, 2)  # 4054.40
gap_ont_vs_min = round(ontario_max - minimum, 2)  # 6759.76

# First-year fraction: contract entered in March, partial month counts, March-December = 10
months = 10
first_year = round(federal_max * months / 12, 2)  # 10045.33

gaps = {
    55: round((ont_55 - fed_55) * 100, 5),
    65: round((ont_65 - fed_65) * 100, 5),
    71: round((ont_71 - fed_71) * 100, 5),
    80: round((ont_80 - fed_80) * 100, 5),
}

# --- Pension adjustment illustrations ---
earnings = 72_000  # example, treated as earned income
db_rate = 0.02  # example plan formula
benefit = earnings * db_rate  # 1440
nine = 9 * benefit  # 12960
offset = 600  # T4084
pa_db = nine - offset  # 12360
eighteen = round(earnings * 0.18, 2)  # 12960
rrsp_2027_limit = 35_390  # CRA limits table
new_room_db = eighteen - pa_db  # 600, because 18% is under the dollar limit

dc_rate = 0.04  # example, each side
member = earnings * dc_rate  # 2880
employer = earnings * dc_rate  # 2880
pa_dc = member + employer  # 5760
new_room_dc = eighteen - pa_dc  # 7200
room_gap = new_room_dc - new_room_db  # 6600

def show():
    print("minimum", minimum)
    print("federal_max", federal_max)
    print("ontario_max", ontario_max)
    print("gap_fed_vs_min", gap_fed_vs_min)
    print("gap_ont_vs_min", gap_ont_vs_min)
    print("first_year", first_year)
    print("age gaps", gaps)
    print("benefit", benefit, "pa_db", pa_db, "eighteen", eighteen)
    print("room_db", new_room_db, "pa_dc", pa_dc, "room_dc", new_room_dc, "room_gap", room_gap)

if __name__ == "__main__":
    show()
