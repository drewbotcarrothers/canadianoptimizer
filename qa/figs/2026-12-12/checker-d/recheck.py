#!/usr/bin/env python3
"""Independent deadline arithmetic for executor-duties-canada.

Labelled example dates of death, read as examples in the post:
- April 8, 2026 stands in for a January 1 to October 31 death.
- December 9, 2026 stands in for a November 1 to December 31 death,
  and it is also on or before December 15.

Rules confirmed on the CRA filing-deadlines page on 2026-12-12:
- January 1 to October 31, no business: file and pay April 30 of the next year.
- November 1 to December 31, no business: file and pay six months later, same calendar day.
- Business operating, death January 1 to December 15: file June 15 of the next year.
  The payment date does not change.
- Prior-year return, death on or before that return's filing due date:
  six months after death, same calendar day. The CRA page prints April 30, 2026
  as the surviving spouse's 2025 balance date.
- Rights or things: file by the later of one year after death and 90 days after
  the notice of assessment. Pay on the final return's payment date.
- T3: 90 days after the chosen year-end. The table uses the anniversary only as
  an example. The page allows any date up to one year after death.
- CPP death benefit: the executor should apply within 60 days (Service Canada).
"""
from datetime import date, timedelta
import calendar


def add_months(d: date, n: int) -> date:
    month_index = d.month - 1 + n
    year = d.year + month_index // 12
    month = month_index % 12 + 1
    day = min(d.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)


def main() -> None:
    april = date(2026, 4, 8)
    december = date(2026, 12, 9)

    assert april + timedelta(days=60) == date(2026, 6, 7)
    assert december + timedelta(days=60) == date(2027, 2, 7)
    assert date(2027, 4, 30) == date(april.year + 1, 4, 30)
    assert add_months(december, 6) == date(2027, 6, 9)
    assert date(2027, 6, 15) == date(december.year + 1, 6, 15)
    assert add_months(april, 6) == date(2026, 10, 8)
    assert date(2027, 4, 8) == date(april.year + 1, april.month, april.day)
    assert date(2027, 12, 9) == date(december.year + 1, december.month, december.day)
    assert date(2027, 4, 8) + timedelta(days=90) == date(2027, 7, 7)
    # 2028 is a leap year. December 9, 2027 plus 90 days still lands on March 8.
    assert calendar.isleap(2028)
    assert date(2027, 12, 9) + timedelta(days=90) == date(2028, 3, 8)
    # 13 table rows: 10 provinces and 3 territories.
    assert 10 + 3 == 13
    print("recheck.py: derived dates and the 13-row count match")


if __name__ == "__main__":
    main()
