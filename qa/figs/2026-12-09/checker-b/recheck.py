#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-09 snowbird illustration.
Not the drafter's model.py. Dates are America/Toronto calendar dates, both ends inclusive.
"""
from datetime import date

LEAVE = date(2026, 12, 1)
RETURN = date(2027, 5, 31)
OHIP_LINE = 212
EXTRA_DAYS = 31
LOWER_RATE = 200
DAYS_IN_HOSPITAL = 4
ILLUSTRATION_BILL = 36_000


def inclusive_days(start: date, end: date) -> int:
    return (end - start).days + 1


def main():
    days = inclusive_days(LEAVE, RETURN)
    room = OHIP_LINE - days
    past = days + EXTRA_DAYS
    paid = DAYS_IN_HOSPITAL * LOWER_RATE
    unpaid = ILLUSTRATION_BILL - paid
    print(f"inclusive {LEAVE.isoformat()} through {RETURN.isoformat()} = {days}")
    print(f"{OHIP_LINE} - {days} = {room}")
    print(f"{days} + {EXTRA_DAYS} = {past}")
    print(f"{DAYS_IN_HOSPITAL} x {LOWER_RATE} = {paid}")
    print(f"{ILLUSTRATION_BILL} - {paid} = {unpaid}")
    assert days == 182, days
    assert room == 30, room
    assert past == 213, past
    assert paid == 800, paid
    assert unpaid == 35200, unpaid
    # 2027 is not a leap year; February in the window is 28 days.
    assert date(2027, 2, 28).toordinal() - date(2027, 2, 1).toordinal() + 1 == 28
    print("recheck ok")
    return {
        "182": "inclusive days 2026-12-01 through 2027-05-31",
        "30": "212 - 182",
        "213": "182 + 31",
        "800": "4 x 200",
        "35200": "36000 - 800",
    }


if __name__ == "__main__":
    main()
