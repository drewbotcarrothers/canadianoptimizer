#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-01 part-c illustrations.

Does not import the drafter's model.py. Rates are the CRA first-bracket
rates read on 2026-12-01 (14.5% for 2025, 14% for 2026). Fees, tax owing,
and limits inside the stories are labelled examples. No 2027 rate is applied.
"""
from decimal import Decimal, ROUND_HALF_UP

RATE_2025 = Decimal("0.145")
RATE_2026 = Decimal("0.14")
TRANSFER_CAP = Decimal("5000")
CTC_ANNUAL = Decimal("250")
CTC_LIFETIME = Decimal("5000")


def money(n: Decimal) -> Decimal:
    return n.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def main() -> None:
    # Priya, 2025: $8,000 fees, $0 federal tax, transfer the $5,000 cap.
    fees_2025 = Decimal("8000")
    used_2025 = Decimal("0")
    transfer_2025 = min(TRANSFER_CAP, fees_2025 - used_2025)
    carry_2025 = fees_2025 - used_2025 - transfer_2025
    parent_credit = money(transfer_2025 * RATE_2025)
    assert transfer_2025 == Decimal("5000")
    assert carry_2025 == Decimal("3000")
    assert parent_credit == Decimal("725.00")

    # Priya, 2026: $1,000 new + $3,000 carried = $4,000 at 14% = $560.
    fees_2026 = Decimal("1000")
    available_2026 = carry_2025 + fees_2026
    credit_2026 = money(available_2026 * RATE_2026)
    assert available_2026 == Decimal("4000")
    assert credit_2026 == Decimal("560.00")

    # Priya, 2027: example fees only. No rate.
    assert Decimal("4500") == Decimal("4500")

    # Short training-credit illustration in the tuition article, 2026 rate.
    ill_fees = Decimal("2000")
    ill_ctc = Decimal("1000")
    before = money(ill_fees * RATE_2026)
    reduction = money(ill_ctc * RATE_2026)
    left = money(before - reduction)
    together = money(ill_ctc + left)
    assert (before, reduction, left, together) == (
        Decimal("280.00"),
        Decimal("140.00"),
        Decimal("140.00"),
        Decimal("1140.00"),
    )

    # Untouched $250 additions, capped at $5,000.
    room = {}
    for years in (1, 4, 8, 20):
        room[years] = min(Decimal(years) * CTC_ANNUAL, CTC_LIFETIME)
    assert room == {
        1: Decimal("250"),
        4: Decimal("1000"),
        8: Decimal("2000"),
        20: Decimal("5000"),
    }
    assert Decimal(20) * CTC_ANNUAL == CTC_LIFETIME

    # One claim, then a qualifying next year.
    limit_before = Decimal("1000")
    claim = Decimal("400")
    next_limit = limit_before + CTC_ANNUAL - claim
    lifetime_left = CTC_LIFETIME - claim
    assert next_limit == Decimal("850")
    assert lifetime_left == Decimal("4600")
    assert min(next_limit, lifetime_left) == Decimal("850")

    # $2,400 course at the 2026 rate. Half the fees is $1,200.
    course = Decimal("2400")
    half = money(course * Decimal("0.5"))
    assert half == Decimal("1200.00")

    def row(limit: Decimal) -> tuple:
        ctc = min(limit, half)
        base = course - ctc
        tuition = money(base * RATE_2026)
        net_used = money(course - ctc - tuition)
        net_not = money(course - ctc)
        return (limit, ctc, tuition, net_used, net_not)

    expected = [
        (Decimal("0"), Decimal("0"), Decimal("336.00"), Decimal("2064.00"), Decimal("2400.00")),
        (Decimal("400"), Decimal("400"), Decimal("280.00"), Decimal("1720.00"), Decimal("2000.00")),
        (Decimal("1000"), Decimal("1000"), Decimal("196.00"), Decimal("1204.00"), Decimal("1400.00")),
        (Decimal("1200"), Decimal("1200"), Decimal("168.00"), Decimal("1032.00"), Decimal("1200.00")),
        (Decimal("2000"), Decimal("1200"), Decimal("168.00"), Decimal("1032.00"), Decimal("1200.00")),
    ]
    got = [row(Decimal(n)) for n in ("0", "400", "1000", "1200", "2000")]
    assert got == expected, got

    # Narrative check on the $1,000 row.
    assert money(Decimal("1400") * RATE_2026) == Decimal("196.00")
    assert Decimal("1000") + Decimal("196") == Decimal("1196")
    assert Decimal("2400") - Decimal("1196") == Decimal("1204")
    assert Decimal("2400") - Decimal("1000") == Decimal("1400")

    # One dollar of tuition at each published rate is that rate in cents.
    # 14.5% of $1 is 14.5 cents; 14% of $1 is 14 cents.
    assert (Decimal("1") * RATE_2025) == Decimal("0.145")
    assert (Decimal("1") * RATE_2026) == Decimal("0.14")

    print("recheck.py OK")
    print("parent_credit_2025", parent_credit)
    print("carry_2025", carry_2025)
    print("credit_2026", credit_2026)
    print("illustration", before, reduction, left, together)
    print("room", room)
    print("next_limit", next_limit, "lifetime_left", lifetime_left)
    for r in got:
        print("course", r)


if __name__ == "__main__":
    main()
