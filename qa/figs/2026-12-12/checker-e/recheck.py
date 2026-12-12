#!/usr/bin/env python3
"""Independent arithmetic for the 2026-12-12 part-e illustrations.

Does not import or call the drafter's model.py. The 365-day divisor and the
average-capital lease line are assumptions of the illustrations, not figures
printed by FCAC.
"""
from decimal import Decimal, ROUND_HALF_UP


def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)


def loc_interest(balance: Decimal, annual: Decimal, days: Decimal, year_days: Decimal) -> Decimal:
    return money(balance * annual / year_days * days)


def loan_payment(principal: Decimal, annual: Decimal, n: int) -> Decimal:
    r = annual / Decimal(12)
    # Standard declining-balance payment. Rounded to the cent the way the post states it.
    factor = (1 + r) ** n
    return money(principal * r * factor / (factor - 1))


def main():
    print('=== personal line of credit illustration ===')
    bal = Decimal('8000')
    days = Decimal('30')
    year = Decimal('365')
    i8 = loc_interest(bal, Decimal('0.08'), days, year)
    i20 = loc_interest(bal, Decimal('0.20'), days, year)
    gap = i20 - i8
    year_block = money(i8 * 12)
    two_pct = money(bal * Decimal('0.02'))
    print(f'8% 30-day interest {i8}')
    print(f'20% 30-day interest {i20}')
    print(f'gap {gap}')
    print(f'12 x 8% block {year_block}')
    print(f'2% of balance {two_pct}')
    assert i8 == Decimal('52.60')
    assert i20 == Decimal('131.51')
    assert gap == Decimal('78.91')
    assert year_block == Decimal('631.20')
    assert two_pct == Decimal('160.00')

    print('=== car loan vs lease illustration ===')
    price = Decimal('30000')
    residual = Decimal('18000')
    n = 48
    annual = Decimal('0.06')
    hst = Decimal('0.13')
    financed = money(price * (1 + hst))
    pmt = loan_payment(financed, annual, n)
    loan_total = money(pmt * n)
    loan_interest = loan_total - financed
    dep = money((price - residual) / n)
    finance = money(((price + residual) / 2) * (annual / 12))
    pre = dep + finance
    lease_pmt = money(pre * (1 + hst))
    lease_total = money(lease_pmt * n)
    buyout = money(residual * (1 + hst))
    lease_buy = lease_total + buyout
    extra = lease_buy - loan_total
    finance_term = money(finance * n)
    print(f'financed {financed}')
    print(f'loan payment {pmt}')
    print(f'loan total {loan_total}')
    print(f'loan interest {loan_interest}')
    print(f'depreciation {dep}')
    print(f'average-capital finance {finance}')
    print(f'pre-tax lease {pre}')
    print(f'lease payment with HST {lease_pmt}')
    print(f'lease payments total {lease_total}')
    print(f'buyout {buyout}')
    print(f'lease then buy {lease_buy}')
    print(f'lease-then-buy minus loan {extra}')
    print(f'finance over term {finance_term}')
    assert financed == Decimal('33900.00')
    assert pmt == Decimal('796.14')
    assert loan_total == Decimal('38214.72')
    assert loan_interest == Decimal('4314.72')
    assert dep == Decimal('250.00')
    assert finance == Decimal('120.00')
    assert pre == Decimal('370.00')
    assert lease_pmt == Decimal('418.10')
    assert lease_total == Decimal('20068.80')
    assert buyout == Decimal('20340.00')
    assert lease_buy == Decimal('40408.80')
    assert extra == Decimal('2194.08')
    assert finance_term == Decimal('5760.00')

    print('=== Revenu Quebec lease example (page prints these; recompute the rounding) ===')
    # 20,000 - 5,000 = 15,000; 15,000 - 8,000 = 7,000; 7,000 / 48.
    cost = Decimal('20000') - Decimal('5000') - Decimal('8000')
    pre = money(cost / Decimal(48))
    gst = money(pre * Decimal('0.05'))
    qst = money(pre * Decimal('0.09975'))
    monthly = pre + gst + qst
    print(f'cost {cost} pre {pre} gst {gst} qst {qst} monthly {monthly}')
    assert cost == Decimal('7000')
    assert pre == Decimal('145.83')
    assert gst == Decimal('7.29')
    assert qst == Decimal('14.55')
    assert monthly == Decimal('167.67')
    print('ALL ILLUSTRATION ASSERTIONS PASSED')
    print('Lease finance line is average capital: (price + residual) / 2 * annual / 12.')
    print('It is not a money factor and not a declining-balance amortization.')
    print('365-day divisor is an illustration assumption. FCAC prints daily balance, not 365.')


if __name__ == '__main__':
    main()
