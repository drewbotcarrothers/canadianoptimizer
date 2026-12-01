"""Arithmetic for derived figures in the 2026-12-01 part A drafts.
All inputs are CRA-published amounts read on December 1, 2026.
Illustration incomes are labelled as illustrations in the posts.
"""

# --- Canada caregiver credit, 2025 ---
bpa_max_2025 = 16_129
bpa_min_2025 = 14_538
addon_2025 = 2_687
other_max_2025 = 8_601
threshold_2025 = 20_197

spouse_low_2025 = bpa_max_2025 + addon_2025  # 18,816 indexation row
spouse_high_2025 = bpa_min_2025 + addon_2025  # 17,225 indexation row
window_floor_2025 = spouse_high_2025 - other_max_2025  # 8,624 line 30425 floor
zero_2025 = threshold_2025 + other_max_2025  # 28,798 line 30450 ceiling

def line_30450(income, maximum=other_max_2025, threshold=threshold_2025):
    excess = max(0, income - threshold)
    return max(0, maximum - excess)

claim_18000 = line_30450(18_000)  # 8,601
claim_24000 = line_30450(24_000)  # 4,798
excess_24000 = 24_000 - threshold_2025  # 3,803
claim_28000 = line_30450(28_000)  # 798
excess_28000 = 28_000 - threshold_2025  # 7,803
claim_28798 = line_30450(28_798)  # 0

# 2026 indexed
addon_2026 = 2_740
other_max_2026 = 8_773
threshold_2026 = 20_601
bpa_max_2026 = 16_452
bpa_min_2026 = 14_829
zero_2026 = threshold_2026 + other_max_2026  # 29,374
spouse_low_2026 = bpa_max_2026 + addon_2026  # 19,192
spouse_high_2026 = bpa_min_2026 + addon_2026  # 17,569
excess_24000_2026 = 24_000 - threshold_2026  # 3,399
claim_24000_2026 = line_30450(24_000, other_max_2026, threshold_2026)  # 5,374

# 2027 indexed
addon_2027 = 2_812
other_max_2027 = 9_001
threshold_2027 = 21_136
bpa_max_2027 = 16_879
bpa_min_2027 = 15_214
zero_2027 = threshold_2027 + other_max_2027  # 30,137
spouse_low_2027 = bpa_max_2027 + addon_2027  # 19,691
spouse_high_2027 = bpa_min_2027 + addon_2027  # 18,026

# --- Child care ---
cap_under7 = 8_000
cap_older = 5_000
cap_dtc = 11_000
caps_two_children = cap_under7 + cap_older  # 13,000
weekly_under7 = cap_under7 // 40  # 200
weekly_older = cap_older // 40  # 125
weekly_dtc = cap_dtc // 40  # 275
weekly_combined = caps_two_children // 40  # 325

fees = 20_000
higher = 66_000
lower = 36_000
lower_small = 12_000
two_thirds_higher = higher * 2 // 3  # 44,000
two_thirds_lower = lower * 2 // 3  # 24,000
two_thirds_small = lower_small * 2 // 3  # 8,000
ordinary = min(fees, two_thirds_lower, caps_two_children)  # 13,000
small_case = min(fees, two_thirds_small, caps_two_children)  # 8,000
weeks = 10
higher_student_claim = weekly_combined * weeks  # 3,250
lower_after = caps_two_children - higher_student_claim  # 9,750
fees_left = fees - higher_student_claim  # 16,750

checks = {
    "spouse_low_2025": spouse_low_2025,
    "spouse_high_2025": spouse_high_2025,
    "window_floor_2025": window_floor_2025,
    "zero_2025": zero_2025,
    "claim_18000": claim_18000,
    "excess_24000": excess_24000,
    "claim_24000": claim_24000,
    "excess_28000": excess_28000,
    "claim_28000": claim_28000,
    "claim_28798": claim_28798,
    "zero_2026": zero_2026,
    "spouse_low_2026": spouse_low_2026,
    "spouse_high_2026": spouse_high_2026,
    "excess_24000_2026": excess_24000_2026,
    "claim_24000_2026": claim_24000_2026,
    "zero_2027": zero_2027,
    "spouse_low_2027": spouse_low_2027,
    "spouse_high_2027": spouse_high_2027,
    "caps_two_children": caps_two_children,
    "weekly_under7": weekly_under7,
    "weekly_older": weekly_older,
    "weekly_dtc": weekly_dtc,
    "weekly_combined": weekly_combined,
    "two_thirds_higher": two_thirds_higher,
    "two_thirds_lower": two_thirds_lower,
    "two_thirds_small": two_thirds_small,
    "ordinary": ordinary,
    "small_case": small_case,
    "higher_student_claim": higher_student_claim,
    "lower_after": lower_after,
    "fees_left": fees_left,
}
expected = {
    "spouse_low_2025": 18816,
    "spouse_high_2025": 17225,
    "window_floor_2025": 8624,
    "zero_2025": 28798,
    "claim_18000": 8601,
    "excess_24000": 3803,
    "claim_24000": 4798,
    "excess_28000": 7803,
    "claim_28000": 798,
    "claim_28798": 0,
    "zero_2026": 29374,
    "spouse_low_2026": 19192,
    "spouse_high_2026": 17569,
    "excess_24000_2026": 3399,
    "claim_24000_2026": 5374,
    "zero_2027": 30137,
    "spouse_low_2027": 19691,
    "spouse_high_2027": 18026,
    "caps_two_children": 13000,
    "weekly_under7": 200,
    "weekly_older": 125,
    "weekly_dtc": 275,
    "weekly_combined": 325,
    "two_thirds_higher": 44000,
    "two_thirds_lower": 24000,
    "two_thirds_small": 8000,
    "ordinary": 13000,
    "small_case": 8000,
    "higher_student_claim": 3250,
    "lower_after": 9750,
    "fees_left": 16750,
}
for k, v in expected.items():
    if checks[k] != v:
        raise SystemExit(f"{k}: got {checks[k]} expected {v}")
print("model ok", len(checks))
