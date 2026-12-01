"""Arithmetic for draft-a figures, 2026-11-30.

Sourced inputs are the CRA / Income Tax Act figures read on 2026-11-30.
Illustration balances and illustration notice dates are labelled examples.
"""
from datetime import date, timedelta

# --- Objection deadlines (illustration notice dates) ---
# Rule: later of (notice date + 90 days) and (one year after the filing deadline).
# Filing deadlines for the 2025 return, CRA filing-dates page:
#   most people: April 30, 2026 -> one year later April 30, 2027
#   self-employed (not mostly a tax shelter): June 15, 2026 -> June 15, 2027

def plus_90(d: date) -> date:
    return d + timedelta(days=90)

APRIL_ONE_YEAR = date(2027, 4, 30)
JUNE_ONE_YEAR = date(2027, 6, 15)

OBJECTION_ROWS = [
    # (label, notice, one-year anchor)
    ("may-10-2026", date(2026, 5, 10), APRIL_ONE_YEAR),
    ("jan-20-2027", date(2027, 1, 20), APRIL_ONE_YEAR),
    ("mar-15-2027", date(2027, 3, 15), APRIL_ONE_YEAR),
    ("feb-1-2027", date(2027, 2, 1), JUNE_ONE_YEAR),
    ("apr-1-2027", date(2027, 4, 1), JUNE_ONE_YEAR),
]

def objection_deadline(notice: date, one_year: date) -> tuple[date, date]:
    day90 = plus_90(notice)
    return day90, max(day90, one_year)

# --- Late-filing penalty on an illustration balance ---
# First-time: 5% + 1% * full months, months capped at 12. CRA late-filing page and ITA 162(1).
# Repeat: 10% + 2% * full months, months capped at 20. CRA page and ITA 162(2).

def first_time(balance: float, months: int) -> float:
    m = min(months, 12)
    return round(balance * (0.05 + 0.01 * m), 2)

def repeat(balance: float, months: int) -> float:
    m = min(months, 20)
    return round(balance * (0.10 + 0.02 * m), 2)

PENALTY_BALANCE = 2000.0
PENALTY_MONTHS = (1, 6, 12, 20)
SMALL_BALANCE = 500.0  # second illustration in prose

# --- Taxpayer relief window ---
# CRA published examples:
#   request in 2015 -> 2005 and later (2015 - 10 = 2005)
#   request in 2023 -> 2013 and later (2023 - 10 = 2013)
# Same subtraction for a request in 2026 -> 2016 and later.
# Interest cutoff: before January 1 of that oldest year is outside (limitation page:
# interest before January 1, 2005 is outside a 2015 request).

def oldest_year(request_year: int) -> int:
    return request_year - 10

def ten_calendar_years_after_year_end(year_end: date) -> date:
    """ITA 220(3.1): the day that is ten calendar years after the taxation year-end."""
    try:
        return year_end.replace(year=year_end.year + 10)
    except ValueError:
        # Feb 29 -> Feb 28 ten years later
        return year_end.replace(year=year_end.year + 10, day=28)

if __name__ == "__main__":
    print("OBJECTION")
    for label, notice, anchor in OBJECTION_ROWS:
        day90, later = objection_deadline(notice, anchor)
        print(f"  {label}: notice {notice.isoformat()} +90 {day90.isoformat()} later {later.isoformat()}")
    print("PENALTY on", PENALTY_BALANCE)
    for m in PENALTY_MONTHS:
        print(f"  {m} months: first {first_time(PENALTY_BALANCE, m):.0f} repeat {repeat(PENALTY_BALANCE, m):.0f}")
    print("SMALL", SMALL_BALANCE, "1 month", first_time(SMALL_BALANCE, 1), "12 months", first_time(SMALL_BALANCE, 12))
    print("  5% of 500", 0.05 * 500, "1% of 500", 0.01 * 500)
    print("WINDOW", {y: oldest_year(y) for y in (2015, 2023, 2026)})
    for y in (2015, 2016, 2017):
        end = date(y, 12, 31)
        print(f"  year {y} ended {end.isoformat()} act deadline {ten_calendar_years_after_year_end(end).isoformat()}")
    print("day after April 30, 2026", (date(2026, 4, 30) + timedelta(days=1)).isoformat())
    print("2% * 20 months =", 2 * 20, "percentage points; with 10% opening =", 10 + 40, "%")
    print("20-month repeat share of balance", repeat(PENALTY_BALANCE, 20) / PENALTY_BALANCE)
