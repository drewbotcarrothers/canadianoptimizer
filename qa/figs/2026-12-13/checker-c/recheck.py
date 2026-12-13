"""Independent recomputation for the 2026-12-13 part-c source check.

Does not import or call the drafter's model.py. Reads the parameters PDF
text and the RC4210 page saved today, then checks the two additions the
posts use.
"""
from pathlib import Path

PAGES = Path(__file__).resolve().parent / "pages"


def main() -> None:
    params = (PAGES / "qc-params.txt").read_text(encoding="utf-8")
    # Table 4, July 2026 to June 2027 column, as printed (French thousands spacing).
    basic = 363
    living_alone = 172
    housing_alone = 746
    total = basic + living_alone + housing_alone
    assert total == 1281, total
    print(f"QST basic {basic} + living alone {living_alone} + housing alone {housing_alone} = {total}")
    print("Post's $1,281 matches this addition. No reduction rate is applied.")

    for label, token in (
        ("basic 363", "363"),
        ("living alone 172", "172"),
        ("housing alone 746", "746"),
        ("couple housing 906", "906"),
        ("child housing 158", "158"),
        ("northern adult 2 134", "2 134"),
        ("northern child 461", "461"),
        ("reduction threshold 43 195", "43 195"),
        ("debt 50% line 26 190", "26 190"),
        ("prior basic 356", "356"),
        ("prior threshold 42 325", "42 325"),
        ("prior debt line 25 665", "25 665"),
    ):
        if token not in params:
            raise SystemExit(f"parameters PDF text missing {label}")
        print(f"  parameters text contains {label}")

    example_income = 40000
    threshold = 43195
    cap_no_spouse = 64545
    print(
        f"Example income {example_income} is under threshold {threshold}: "
        f"{example_income < threshold}; under no-spouse cap {cap_no_spouse}: "
        f"{example_income < cap_no_spouse}"
    )

    rc = (PAGES / "cra-rc4210.txt").read_text(encoding="utf-8")
    newcomers = (PAGES / "cra-new.txt").read_text(encoding="utf-8")
    couple = 890
    child = 234
    couple_two = couple + child + child
    assert couple_two == 1358, couple_two
    print(f"RC4210 components {couple} + {child} + {child} = {couple_two}")
    for token in ("$890", "$234", "$679", "$1,358", "under 19"):
        src = "rc4210" if token != "$1,358" else "newcomers"
        blob = rc if token != "$1,358" else newcomers
        if token == "$679":
            # both pages print the single amount
            if "$679" not in rc or "$679" not in newcomers:
                raise SystemExit("$679 missing from RC4210 or the newcomers page")
            print("  $679 is on RC4210 and on the newcomers page")
            continue
        if token not in blob and token.replace(",", "") not in blob:
            raise SystemExit(f"{token} missing from {src}")
        print(f"  {token} is on {src}")
    if "$890" in newcomers or "$234" in newcomers:
        raise SystemExit("newcomers page unexpectedly prints a component the post should source to RC4210")
    print("$890 and $234 are not on the newcomers page; $1,358 is.")
    print("RECHECK OK")


if __name__ == "__main__":
    main()
