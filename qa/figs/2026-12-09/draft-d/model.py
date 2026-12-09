"""Arithmetic for the 2026-12-09 draft-d illustrations.

Ontario DRAO guidelines, section 2, state the steps and walk an insured
example: costs 10000, insurer payment 8000, insurance deductible 600
(not eligible), program deductible 500, then 90 percent.

    eligible = 10000 - 8000 - 600 = 1400
    after program deductible = 1400 - 500 = 900
    payment = 900 * 0.90 = 810

The labelled illustration on the flood page uses different inputs and the
same steps. It is not a claim.

    eligible = 20000 - 14000 - 2000 = 4000
    after program deductible = 4000 - 500 = 3500
    payment = 3500 * 0.90 = 3150

Ontario Condominium Act, 1998, section 105(2): the amount added to the
owner's common expenses is the lesser of the repair cost and the
corporation's deductible. Illustration inputs only.

    min(8000, 25000) = 8000
    min(40000, 25000) = 25000
"""


def drao_payment(costs, insurer_paid, insurance_deductible, program_deductible=500, rate=0.90):
    eligible = costs - insurer_paid - insurance_deductible
    base = eligible - program_deductible
    return eligible, base, round(base * rate, 2)


def lesser(repair, deductible):
    return min(repair, deductible)


if __name__ == "__main__":
    assert drao_payment(10000, 8000, 600) == (1400, 900, 810)
    assert drao_payment(20000, 14000, 2000) == (4000, 3500, 3150)
    assert lesser(8000, 25000) == 8000
    assert lesser(40000, 25000) == 25000
    print("model ok")
