#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-09 part-d check.
Does not import or call the drafter's model.py.

Ontario DRAO guidelines example (printed on the guidelines page, sourced, not derived):
  eligible = costs - insurer payment - insurance deductible
  after program deductible = eligible - 500
  payment = 90% of that

Ontario labelled illustration (example inputs, same published steps):
  20000 - 14000 - 2000 = 4000; 4000 - 500 = 3500; 3500 * 0.90 = 3150

Ontario section 105 lesser-of (derived from the labelled illustration inputs):
  min(repair, deductible)
"""
from __future__ import annotations


def drao_payment(costs: int, insurer: int, policy_deductible: int, program_deductible: int = 500, rate: float = 0.90):
    eligible = costs - insurer - policy_deductible
    after = eligible - program_deductible
    payment = round(after * rate)  # these inputs are whole dollars; 90% lands on a dollar
    return eligible, after, payment


def main() -> None:
    # Guidelines' own example, as printed: $10,000, $8,000, $600 -> $1,400; after $500, 90% is $810.
    eligible, after, payment = drao_payment(10_000, 8_000, 600)
    assert (eligible, after, payment) == (1_400, 900, 810), (eligible, after, payment)

    # Labelled illustration in the post.
    eligible, after, payment = drao_payment(20_000, 14_000, 2_000)
    assert (eligible, after, payment) == (4_000, 3_500, 3_150), (eligible, after, payment)
    assert payment <= 250_000

    # Condominium Act s.105(2): lesser of the repair cost and the deductible.
    first = min(8_000, 25_000)
    second = min(40_000, 25_000)
    assert first == 8_000
    assert second == 25_000

    print('recheck.py 2026-12-09 d')
    print('guidelines example: eligible 1400, after deductible 900, 90% payment 810')
    print('labelled DRAO illustration: eligible 4000, base 3500, 90% payment 3150')
    print('s.105 lesser-of: min(8000, 25000) = 8000; min(40000, 25000) = 25000')
    print('PASS')


if __name__ == '__main__':
    main()
