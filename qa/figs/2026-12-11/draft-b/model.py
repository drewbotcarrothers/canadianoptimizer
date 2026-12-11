"""Illustration arithmetic for the 2026-12-11 draft-b posts.

Grace period (credit-card-grace-period-canada):
  Example inputs, not a card's rate: principal 800, annual rate 0.20.
  Day count is the number of days from the purchase date (2026-02-10)
  to the due date (2026-03-20), not counting the due date.
  Interest = round(principal * 0.20 / 365 * days, 2), half-up, no compounding.
  2026 is not a leap year, so the divisor is 365.

Minimum payment (credit-card-minimum-payment-canada):
  Example inputs: opening balance 5000, annual rate 0.20.
  Monthly interest = round(balance * 0.20 / 12, 2), half-up.
  Percentage payment = max(round(balance * percent, 2), 10), then
  payment = min(that amount, balance + interest).
  Fixed payment = min(fixed dollars, balance + interest).
  New balance = balance + interest - payment.
  This is not the statement payoff estimate in the federal regulation,
  which rounds the balance up to the nearest hundred dollars and treats
  a year as 360 to 366 days.
"""
from datetime import date
from decimal import Decimal, ROUND_HALF_UP

def money(x: Decimal) -> Decimal:
    return x.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def grace():
    purchase = date(2026, 2, 10)
    cycle_end = date(2026, 2, 27)
    due = date(2026, 3, 20)
    days = (due - purchase).days
    gap = (due - cycle_end).days
    interest = money(Decimal('800') * Decimal('0.20') / Decimal(365) * Decimal(days))
    remaining = money(Decimal('800') + interest - Decimal('300'))
    print('grace days', days, 'cycle gap', gap, 'interest', interest, 'after $300', remaining)

def amort(label, pay_fn, cap=600):
    bal = Decimal('5000.00')
    rate = Decimal('0.20')
    total_int = Decimal('0')
    total_paid = Decimal('0')
    month = 0
    while bal > 0 and month < cap:
        month += 1
        interest = money(bal * rate / Decimal(12))
        pay = min(pay_fn(bal), bal + interest)
        bal = money(bal + interest - pay)
        total_int += interest
        total_paid += pay
    print(label, 'months', month, 'interest', total_int, 'paid', total_paid)

def pct(p):
    return lambda bal: max(money(bal * p), Decimal('10.00'))

def fixed(amt):
    return lambda bal: Decimal(amt)

if __name__ == '__main__':
    grace()
    amort('3% or $10', pct(Decimal('0.03')))
    amort('5%', pct(Decimal('0.05')))
    amort('fixed 150', fixed('150.00'))
    amort('fixed 250', fixed('250.00'))
