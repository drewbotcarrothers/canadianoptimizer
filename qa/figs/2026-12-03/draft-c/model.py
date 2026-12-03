"""Arithmetic for the 2026-12-03 draft-c posts.

Rates and ceilings are the CRA figures read on December 3, 2026.
This file does not invent a rate. It multiplies published rates.
Employer EI is 1.4 times the employee premium, rounded half-up to the cent.
"""

from decimal import Decimal, ROUND_HALF_UP

def money(x: Decimal) -> str:
    return f"${x.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP):,}"

def ei_employee(earnings: Decimal, rate: Decimal, mie: Decimal) -> Decimal:
    base = min(earnings, mie)
    return (base * rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def ei_employer(employee: Decimal) -> Decimal:
    return (employee * Decimal('1.4')).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

# CRA EI table, outside Quebec and Quebec
EI = {
    2026: {'fed': Decimal('0.0163'), 'qc': Decimal('0.0130'), 'mie': Decimal('68900')},
    2027: {'fed': Decimal('0.0164'), 'qc': Decimal('0.0129'), 'mie': Decimal('70800')},
}

print('EI example incomes')
for income in (Decimal('40000'), Decimal('60000'), Decimal('68900'), Decimal('70800'), Decimal('90000')):
    row = [str(income)]
    for year in (2026, 2027):
        spec = EI[year]
        emp = ei_employee(income, spec['fed'], spec['mie'])
        er = ei_employer(emp)
        qc = ei_employee(income, spec['qc'], spec['mie'])
        row += [money(emp), money(er), money(qc)]
    print(income, '->', ' | '.join(row[1:]))

# Published maximum check
print('2026 fed max', money(ei_employee(Decimal('68900'), Decimal('0.0163'), Decimal('68900'))),
      'employer', money(ei_employer(Decimal('1123.07'))))
print('2027 fed max', money(ei_employee(Decimal('70800'), Decimal('0.0164'), Decimal('70800'))),
      'employer', money(ei_employer(Decimal('1161.12'))))
print('2026 qc max', money(ei_employee(Decimal('68900'), Decimal('0.0130'), Decimal('68900'))),
      'employer', money(ei_employer(Decimal('895.70'))))
print('2027 qc max', money(ei_employee(Decimal('70800'), Decimal('0.0129'), Decimal('70800'))),
      'employer', money(ei_employer(Decimal('913.32'))))

def cpp_first(earnings: Decimal, rate: Decimal, ympe: Decimal, exemption: Decimal = Decimal('3500')) -> Decimal:
    pensionable = min(earnings, ympe) - exemption
    if pensionable < 0:
        pensionable = Decimal('0')
    return (pensionable * rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def cpp2(earnings: Decimal, ympe: Decimal, yampe: Decimal, rate: Decimal = Decimal('0.04')) -> Decimal:
    band = min(earnings, yampe) - ympe
    if band < 0:
        band = Decimal('0')
    return (band * rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

CPP = {
    2026: {'rate': Decimal('0.0595'), 'ympe': Decimal('74600'), 'yampe': Decimal('85000')},
    2027: {'rate': Decimal('0.0575'), 'ympe': Decimal('76700'), 'yampe': Decimal('87400')},
}

print('\nCPP example earnings')
for income in (Decimal('30000'), Decimal('55000'), Decimal('80000'), Decimal('90000')):
    bits = []
    for year in (2026, 2027):
        spec = CPP[year]
        first = cpp_first(income, spec['rate'], spec['ympe'])
        second = cpp2(income, spec['ympe'], spec['yampe'])
        bits.append(f"{year} {money(first)} + {money(second)} self {money(first*2)} + {money(second*2)}")
    print(income, '; '.join(bits))

print('2025 enhanced deduction parts', Decimal('678.00') + Decimal('396.00'))
