#!/usr/bin/env python3
"""Independent arithmetic for the 2026-11-30 checker-a pass.
Does not import or call the drafter's model.py.
"""
from datetime import date, timedelta

def add_years(d: date, years: int) -> date:
    try:
        return d.replace(year=d.year + years)
    except ValueError:
        # Feb 29 -> Feb 28 in a non-leap target year. Not used by these posts.
        return d.replace(year=d.year + years, day=28)

def money(balance: float, opening: float, monthly: float, months: int, cap: int) -> float:
    used = min(months, cap)
    return round(balance * (opening + monthly * used), 2)

def main():
    checks = []

    def expect(name, got, want):
        ok = got == want
        checks.append((ok, name, got, want))
        print(f"{'OK' if ok else 'FAIL'} {name}: {got} (want {want})")

    # Filing deadlines on the CRA 2025 dates page, plus one calendar year.
    expect("one year after April 30, 2026", add_years(date(2026, 4, 30), 1).isoformat(), "2027-04-30")
    expect("one year after June 15, 2026", add_years(date(2026, 6, 15), 1).isoformat(), "2027-06-15")
    expect("day after April 30, 2026", (date(2026, 4, 30) + timedelta(days=1)).isoformat(), "2026-05-01")

    # 90 days after labelled illustration notice dates.
    expect("May 10, 2026 + 90d", (date(2026, 5, 10) + timedelta(days=90)).isoformat(), "2026-08-08")
    expect("Jan 20, 2027 + 90d", (date(2027, 1, 20) + timedelta(days=90)).isoformat(), "2027-04-20")
    expect("Mar 15, 2027 + 90d", (date(2027, 3, 15) + timedelta(days=90)).isoformat(), "2027-06-13")
    expect("Feb 1, 2027 + 90d", (date(2027, 2, 1) + timedelta(days=90)).isoformat(), "2027-05-02")
    expect("Apr 1, 2027 + 90d", (date(2027, 4, 1) + timedelta(days=90)).isoformat(), "2027-06-30")

    def later(a, b):
        return max(date.fromisoformat(a), date.fromisoformat(b)).isoformat()

    expect("later May 10 row", later("2026-08-08", "2027-04-30"), "2027-04-30")
    expect("later Jan 20 row", later("2027-04-20", "2027-04-30"), "2027-04-30")
    expect("later Mar 15 row", later("2027-06-13", "2027-04-30"), "2027-06-13")
    expect("later Feb 1 row", later("2027-05-02", "2027-06-15"), "2027-06-15")
    expect("later Apr 1 row", later("2027-06-30", "2027-06-15"), "2027-06-30")

    # Repeat monthly piece: 2 percentage points x 20 months.
    expect("2 x 20", 2 * 20, 40)
    expect("10 + 40", 10 + 40, 50)

    # Illustration dollars on $2,000 and $500. First-time cap 12 months; repeat cap 20.
    expect("2000 m1 first", money(2000, 0.05, 0.01, 1, 12), 120)
    expect("2000 m6 first", money(2000, 0.05, 0.01, 6, 12), 220)
    expect("2000 m12 first", money(2000, 0.05, 0.01, 12, 12), 340)
    expect("2000 m20 first", money(2000, 0.05, 0.01, 20, 12), 340)
    expect("2000 m1 repeat", money(2000, 0.10, 0.02, 1, 20), 240)
    expect("2000 m6 repeat", money(2000, 0.10, 0.02, 6, 20), 440)
    expect("2000 m12 repeat", money(2000, 0.10, 0.02, 12, 20), 680)
    expect("2000 m20 repeat", money(2000, 0.10, 0.02, 20, 20), 1000)
    expect("500 m1 first", money(500, 0.05, 0.01, 1, 12), 30)
    expect("500 opening 5pct", money(500, 0.05, 0.01, 0, 12), 25)
    expect("500 one month 1pct", round(500 * 0.01, 2), 5)
    expect("500 m12 first", money(500, 0.05, 0.01, 12, 12), 85)

    # Taxpayer relief. Calendar-year individual: ten calendar years after Dec 31.
    # CRA published examples: 2015-10=2005, 2023-10=2013. Our 2026 application: 2026-10=2016.
    expect("2015 minus 10", 2015 - 10, 2005)
    expect("2023 minus 10", 2023 - 10, 2013)
    expect("2026 minus 10", 2026 - 10, 2016)
    expect("Dec 31, 2016 + 10y", add_years(date(2016, 12, 31), 10).isoformat(), "2026-12-31")
    expect("Dec 31, 2015 + 10y", add_years(date(2015, 12, 31), 10).isoformat(), "2025-12-31")
    # A non-December year-end under ITA 220(3.1) can fall before Dec 31, 2026.
    expect("Jun 30, 2016 + 10y before Dec 31, 2026", add_years(date(2016, 6, 30), 10) < date(2026, 12, 31), True)

    expect("review date", date(2026, 11, 30).isoformat(), "2026-11-30")

    failed = [c for c in checks if not c[0]]
    print(f"\n{len(checks) - len(failed)}/{len(checks)} passed")
    if failed:
        raise SystemExit(1)

if __name__ == "__main__":
    main()
