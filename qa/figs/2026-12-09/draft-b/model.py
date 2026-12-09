"""Arithmetic for derived figures in the 2026-12-09 draft-b posts.

Official inputs are the Ontario pages read December 9, 2026:
- more than 212 days outside Ontario in any 12-month period may mean reapplying
- lower-level emergency inpatient care outside Canada: up to $200 a day

The dates, the day count, and the hospital charge are a labelled illustration.
"""

from datetime import date

start = date(2026, 12, 1)
end = date(2027, 5, 31)
# Inclusive of both the departure date and the return date.
days_away = (end - start).days + 1
assert days_away == 182

ohip_reapply_after = 212
room_if_no_other_absence = ohip_reapply_after - days_away
assert room_if_no_other_absence == 30

extra_summer_days = 31
total_with_extra = days_away + extra_summer_days
assert total_with_extra == 213
assert total_with_extra > ohip_reapply_after

lower_level_daily = 200
inpatient_days = 4
ohip_pays = lower_level_daily * inpatient_days
assert ohip_pays == 800

illustration_bill = 36_000
not_paid = illustration_bill - ohip_pays
assert not_paid == 35_200

print("days_away", days_away)
print("room", room_if_no_other_absence)
print("with_extra", total_with_extra)
print("ohip_pays", ohip_pays)
print("not_paid", not_paid)
