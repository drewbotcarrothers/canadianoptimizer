"""Weekly gross at a labelled 37.5-hour week.

Each general hourly rate is multiplied by Decimal('37.5') and rounded
half up to the nearest cent. Python's built-in round() is not used,
because it rounds half to even.
"""

from decimal import Decimal, ROUND_HALF_UP

HOURS = Decimal("37.5")
RATES = {
    "federal": "18.15",
    "alberta": "15",
    "british_columbia": "18.25",
    "manitoba": "16.40",
    "new_brunswick": "15.90",
    "newfoundland": "16.35",
    "northwest_territories": "17.20",
    "nova_scotia": "17",
    "nunavut": "20.17",
    "ontario": "17.95",
    "prince_edward_island": "17.30",
    "quebec": "16.60",
    "saskatchewan": "15.70",
    "yukon": "18.51",
}


def weekly(rate: str) -> Decimal:
    return (Decimal(rate) * HOURS).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


if __name__ == "__main__":
    for name, rate in RATES.items():
        print(f"{name}\t{rate}\t{weekly(rate)}")
