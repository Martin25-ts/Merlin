# cpa-business-rule.md

# MERLIN CPA Business Rule

This document defines how CPA is used in MERLIN.

CPA means:

```text
Customer Profitability Analysis
```

In MERLIN, CPA represents the estimated profitability or business value of a merchant.

CPA higher means higher merchant value.

---

# 1. Important Scope Decision

MERLIN does not calculate CPA automatically.

CPA is calculated manually outside the application.

MERLIN only reads CPA from the Excel column:

```text
cpa
```

Do not implement automatic CPA calculation in the first version.

Do not infer CPA from balance, sales volume, or transaction frequency.

Do not use Google rating or review count to calculate CPA.

---

# 2. Why CPA Is Manual

CPA may depend on internal Bank Mandiri formulas, spread assumptions, funding cost assumptions, balance data, product data, and other profitability components.

Because these assumptions can change, MERLIN version 1 treats CPA as an input value, not a calculated value.

This keeps the dashboard stable and avoids incorrect profitability calculations.

---

# 3. CPA Field

Excel sheet:

```text
MERCHANT
```

Column:

```text
cpa
```

Type:

```text
number
```

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* For LVM merchants, CPA should be filled with the manually calculated value.
* For Non LVM merchants, CPA may be 0 if unavailable.

Display format:

```text
Rp 312.000
```

Use Indonesian Rupiah formatting.

---

# 4. CPA Usage in MERLIN

CPA is used for:

1. Merchant detail sidebar
2. Area analytics average CPA
3. Top Value Merchant LVM ranking

CPA is not used for:

1. Top Prospect Merchant Non LVM ranking
2. Non LVM acquisition scoring
3. Google reputation scoring
4. Target achievement

---

# 5. CPA in Merchant Detail

In the merchant detail sidebar, display:

```text
CPA
```

Rules:

* If CPA is available, display as Rupiah.
* If CPA is empty, null, or unavailable, display `-`.
* Do not display `NaN`.
* Do not display `undefined`.

---

# 6. CPA in Area Analytics

Area analytics must display:

```text
Average CPA
```

Average CPA formula:

```text
Average CPA = sum CPA of LVM merchants in area / count of LVM merchants with valid CPA in area
```

Rules:

* Include only LVM merchants.
* LVM merchants are:

  * LVM Active
  * LVM Inactive
* Exclude Non LVM merchants.
* Ignore empty CPA values.
* Ignore invalid CPA values.
* If no LVM merchants have valid CPA, display `-`.

Do not use CPA from merchants in `Outside Area` for area target achievement.

---

# 7. CPA in Top Value Merchant Ranking

Ranking title:

```text
Top Value Merchant (LVM)
```

Scope:

Only merchants where:

```text
lvm_status = LVM Active
```

or

```text
lvm_status = LVM Inactive
```

Purpose:

Identify existing Livin Merchants with the highest business value.

Final score formula:

```text
Final Score = 80% CPA Score + 20% Rating Score
```

Normalization:

```text
CPA Score = cpa / max_cpa_among_lvm_merchants * 100
Rating Score = rating / 5 * 100
```

If max CPA is 0:

```text
CPA Score = 0
```

Sorting:

1. Final Score descending
2. CPA descending
3. Rating descending

Display Top 10.

Columns:

```text
Rank
Merchant Name
Category
Area
CPA
Rating
Score
```

---

# 8. CPA Must Not Be Used for Non LVM Ranking

Ranking title:

```text
Top Prospect Merchant (Non LVM)
```

Scope:

Only merchants where:

```text
lvm_status = Non LVM
```

CPA must not be used in this ranking.

Reason:

Non LVM merchants may not have average balance, end balance, or CPA data.

Non LVM acquisition priority must be based only on external potential signals:

1. rating
2. review_count

Formula:

```text
Final Score = 60% Rating Score + 40% Review Count Score
```

Normalization:

```text
Rating Score = rating / 5 * 100
Review Count Score = review_count / max_review_count_among_non_lvm_merchants * 100
```

If max review count is 0:

```text
Review Count Score = 0
```

Sorting:

1. Final Score descending
2. Review count descending
3. Rating descending

Display Top 10.

---

# 9. CPA Interpretation

CPA higher means better.

Do not invert CPA score.

Do not treat CPA as cost.

Do not treat lower CPA as better.

In MERLIN, CPA is not Cost Per Acquisition.

It is Customer Profitability Analysis.

---

# 10. CPA Edge Cases

## 10.1 CPA is empty

Display:

```text
-
```

For ranking:

* Treat missing CPA as 0.
* Do not crash.
* Do not show NaN.

## 10.2 CPA is negative

Reject during Excel validation.

Validation error example:

```text
MERCHANT row 15: cpa must be greater than or equal to 0.
```

## 10.3 CPA is text

Reject during Excel validation.

Validation error example:

```text
MERCHANT row 18: cpa must be a valid number.
```

## 10.4 All LVM CPA values are 0

Set all CPA Scores to:

```text
0
```

Final score becomes:

```text
20% Rating Score
```

Do not divide by zero.

Do not show NaN.

## 10.5 Non LVM has CPA value

Ignore CPA for Non LVM prospect ranking.

CPA may still be displayed in merchant detail if present, but it must not affect Non LVM ranking.

---

# 11. Future Enhancement

Automatic CPA calculation may be added in a future version.

If implemented later, it must be based on a separate approved business formula document.

Do not implement automatic CPA calculation until the formula is explicitly provided and approved.

Future CPA calculation may require:

* average balance
* end balance
* spread
* GWM
* LPS
* admin fee
* product-specific assumptions
* monthly revenue logic

For version 1, all CPA values are manual inputs.
