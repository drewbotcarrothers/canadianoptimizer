"""Arithmetic for the 2026-12-02 part D drafts. Reviewed against CRA pages fetched 2026-12-02.

Child disability benefit, July 2026 to June 2027:
  maximum per child = 3480
  monthly maximum = 290.00
  threshold = 82847
  one child: reduction = 0.032 * max(0, income - 82847)
  two or more: reduction = 0.057 * max(0, income - 82847)
  Guideline-table monthly amounts are the CRA's printed figures.
  Annual column = monthly * 12.

Ontario Trillium Benefit examples use the 2026 single-person OEPTC sheets
and the Ontario sales tax credit formula. Rent, property tax and income are
labelled example inputs, not published statistics.
"""
from decimal import Decimal, ROUND_HALF_UP

D = Decimal


def cdb_unrounded(income, children):
    income = D(income)
    maximum = D(3480) * children
    excess = max(D(0), income - D(82847))
    rate = D("0.032") if children == 1 else D("0.057")
    annual = maximum - excess * rate
    return excess, excess * rate, annual


def times12(monthly):
    return D(monthly) * 12


def oeptc_single_renter(rent, afni):
    rent, afni = D(rent), D(afni)
    occupancy = rent * D("0.20")
    energy = min(occupancy, D(290))
    property_component = min(min(occupancy * D("0.10"), D(944)) + D(73), occupancy)
    base = energy + property_component
    excess = max(D(0), afni - D(29047))
    annual = base - excess * D("0.02")
    return occupancy, energy, property_component, base, excess, annual


def ostc_single(afni):
    afni = D(afni)
    excess = max(D(0), afni - D(29047))
    return D(378) - excess * D("0.04")


def oeptc_single_senior(property_tax, afni):
    property_tax, afni = D(property_tax), D(afni)
    occupancy = property_tax
    energy = min(occupancy, D(290))
    property_component = min(min(occupancy * D("0.10"), D(581)) + D(617), occupancy)
    base = energy + property_component
    excess = max(D(0), afni - D(36309))
    annual = base - excess * D("0.02")
    return occupancy, energy, property_component, base, excess, annual


def money(n):
    return n.quantize(D("0.01"), rounding=ROUND_HALF_UP)


if __name__ == "__main__":
    excess, reduction, annual = cdb_unrounded(100000, 1)
    assert excess == D(17153)
    assert reduction == D("548.896")
    assert annual == D("2931.104")
    assert times12("244.25") == D("2931.00")
    assert times12("290.00") == D(3480)
    assert times12("580.00") == D(6960)
    assert times12("498.52") == D("5982.24")
    assert times12("124.25") == D("1491.00")
    assert times12("284.77") == D("3417.24")
    assert times12("47.27") == D("567.24")
    assert D(944) + D(73) == D(1017)
    assert D(581) + D(617) == D(1198)

    occ, energy, prop, base, excess, oeptc = oeptc_single_renter(15000, 32001)
    assert occ == D(3000)
    assert energy == D(290)
    assert prop == D(373)
    assert base == D(663)
    assert excess == D(2954)
    assert oeptc == D("603.92")
    sales = ostc_single(32001)
    assert sales == D("259.84")
    total = oeptc + sales
    assert total == D("863.76")
    assert total / 12 == D("71.98")

    occ, energy, prop, base, excess, oeptc = oeptc_single_senior(6000, 32001)
    assert energy == D(290)
    assert prop == D(1198)
    assert base == D(1488)
    assert excess == D(0)
    assert oeptc == D(1488)
    assert oeptc / 12 == D(124)
    senior_total = oeptc + sales
    assert senior_total == D("1747.84")
    assert money(senior_total / 12) == D("145.65")
    print("model ok")
