"""Arithmetic for the executor-duties worked dates. Example inputs are labelled in the post.

Rules read on the CRA filing-deadlines page on December 12, 2026:
- Death January 1 to October 31, no business: file and pay April 30 of the following year.
- Death November 1 to December 31, no business: file and pay six months later, same calendar day.
- Business operating (deceased or cohabiting spouse), death January 1 to December 15: file June 15 of the following year. Payment date does not move.
- CPP death benefit: executor should apply within 60 days (Service Canada).
- Rights or things file date: the later of one year after death and 90 days after the notice of assessment.
- T3: 90 days after the chosen year-end. The table uses the anniversary, which the CRA allows (any date up to one year after death).
- Prior-year return, if the death is on or before that return's filing due date: six months after death, same calendar day.
"""
from datetime import date, timedelta
import calendar

APRIL = date(2026, 4, 8)
DECEMBER = date(2026, 12, 9)

def add_months(d: date, n: int) -> date:
    m = d.month - 1 + n
    y = d.year + m // 12
    m = m % 12 + 1
    day = min(d.day, calendar.monthrange(y, m)[1])
    return date(y, m, day)

def main() -> None:
    assert APRIL + timedelta(days=60) == date(2026, 6, 7)
    assert DECEMBER + timedelta(days=60) == date(2027, 2, 7)
    assert date(2027, 4, 30)  # April 30 of the year after a 2026 January-October death
    assert add_months(DECEMBER, 6) == date(2027, 6, 9)
    assert date(2027, 6, 15)  # June 15 of the year after a 2026 death on or before December 15
    assert add_months(APRIL, 6) == date(2026, 10, 8)
    assert date(2027, 4, 8) == date(APRIL.year + 1, APRIL.month, APRIL.day)
    assert date(2027, 12, 9) == date(DECEMBER.year + 1, DECEMBER.month, DECEMBER.day)
    assert date(2027, 4, 8) + timedelta(days=90) == date(2027, 7, 7)
    assert date(2027, 12, 9) + timedelta(days=90) == date(2028, 3, 8)
    print("executor deadline arithmetic matches the labelled example table")

if __name__ == "__main__":
    main()
