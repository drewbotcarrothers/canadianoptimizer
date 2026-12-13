#!/usr/bin/env python3
"""Independent arithmetic for individual-pension-plan-canada derived rows.
Not the drafter's model.py. Checked 2026-12-13."""
from decimal import Decimal, ROUND_HALF_UP

def money(x):
    return Decimal(x).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

db_2026 = Decimal('3932.22')
nine = money(db_2026 * 9)
credit = money(nine - Decimal('600'))
ympe_2026 = Decimal('74600')
ympe_2027 = Decimal('76700')
earn_2026 = money(ympe_2026 * Decimal('2.5'))
earn_2027 = money(ympe_2027 * Decimal('2.5'))
mp_2026 = Decimal('35390')
gap = money(mp_2026 - nine)

expected = {
    '9 x 3932.22': Decimal('35389.98'),
    '35389.98 - 600': Decimal('34789.98'),
    '2.5 x 74600': Decimal('186500.00'),
    '2.5 x 76700': Decimal('191750.00'),
    'gap vs 35390': Decimal('0.02'),
}
got = {
    '9 x 3932.22': nine,
    '35389.98 - 600': credit,
    '2.5 x 74600': earn_2026,
    '2.5 x 76700': earn_2027,
    'gap vs 35390': gap,
}
print('checker-a recheck 2026-12-13')
bad = 0
for k, v in expected.items():
    ok = got[k] == v
    print(f"  {'OK' if ok else 'BAD'} {k} = {got[k]} (expected {v})")
    bad += not ok
# The limits table prints the defined benefit limit to the cent.
# 35390 / 9 is not a terminating cent, which is why 9 x the printed cent is two cents under the money purchase limit.
unrounded = Decimal('35390') / Decimal(9)
print(f'  35390 / 9 = {unrounded} (table prints 3932.22, not this unrounded quotient)')
print('problems', bad)
raise SystemExit(1 if bad else 0)
