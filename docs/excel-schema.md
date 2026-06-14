# excel-schema.md

# MERLIN Excel Schema

This document defines the official Excel input format for MERLIN.

The application must follow this schema exactly.

The Excel file is the single source of truth for merchant data.

File name recommendation:

```text
merchant.xlsx
```

Every upload replaces the previous dataset.

---

# 1. Workbook Structure

The workbook contains these sheets:

1. `CONFIG`
2. `MERCHANT`
3. `TARGET`

Required sheets:

* `CONFIG`
* `MERCHANT`

Optional sheet:

* `TARGET`

If `TARGET` does not exist, the application must continue running and display:

```text
Target data unavailable
```

---

# 2. Sheet: CONFIG

Sheet name:

```text
CONFIG
```

Purpose:

Stores branch metadata and data position date.

Columns:

| Column | Required | Type                   | Description         |
| ------ | -------: | ---------------------- | ------------------- |
| Key    |      Yes | string                 | Configuration key   |
| Value  |      Yes | string / number / date | Configuration value |

Required rows:

| Key         | Example Value                 | Required |
| ----------- | ----------------------------- | -------: |
| branch_code | 12001                         |      Yes |
| branch_name | KCP Tanjung Priok Yos Sudarso |      Yes |
| update_date | 2025-06-13                    |      Yes |

Example:

| Key         | Value                         |
| ----------- | ----------------------------- |
| branch_code | 12001                         |
| branch_name | KCP Tanjung Priok Yos Sudarso |
| update_date | 2025-06-13                    |

Validation rules:

* `CONFIG` sheet must exist.
* `Key` column must exist.
* `Value` column must exist.
* `branch_code` must not be empty.
* `branch_name` must not be empty.
* `update_date` must not be empty.
* `update_date` may be Excel date, ISO date string, or readable date string.

---

# 3. Sheet: MERCHANT

Sheet name:

```text
MERCHANT
```

Purpose:

Stores all merchant data used for mapping, KPI, analytics, and ranking.

---

## 3.1 Required Columns

The following columns must exist:

```text
merchant_name
address
latitude
longitude
category
lvm_status
rating
review_count
tabungan
mtr
kur
qr
dongle
edc
qr_transaction_30d
dongle_transaction_30d
edc_transaction_30d
sales_volume_30d
frequency_30d
avg_balance
end_balance
cpa
```

---

## 3.2 Optional Columns

The following columns are optional:

```text
merchant_id
account_number
join_date
notes
```

If optional columns are missing, the application must continue running.

---

# 4. MERCHANT Column Definitions

## 4.1 merchant_name

Type:

```text
string
```

Required:

```text
Yes
```

Description:

Merchant name.

Validation:

* Must not be empty.

Example:

```text
Toko Sumber Rejeki
```

---

## 4.2 address

Type:

```text
string
```

Required:

```text
Yes
```

Description:

Merchant address.

Validation:

* Must not be empty.

Example:

```text
Jl. Contoh Raya No. 123, Jakarta
```

---

## 4.3 latitude

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Merchant latitude.

Validation:

* Must be a valid number.
* Must be between -90 and 90.

Example:

```text
-6.114271
```

---

## 4.4 longitude

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Merchant longitude.

Validation:

* Must be a valid number.
* Must be between -180 and 180.

Example:

```text
106.8935819
```

---

## 4.5 category

Type:

```text
string
```

Required:

```text
Yes
```

Description:

Merchant business category.

Validation:

* Must not be empty.

Examples:

```text
Restaurant
Cafe
Grocery
Retail
Distributor
Pharmacy
```

---

## 4.6 lvm_status

Type:

```text
string
```

Required:

```text
Yes
```

Description:

Livin Merchant status.

Allowed values:

```text
LVM Active
LVM Inactive
Non LVM
```

Meaning:

| Value        | Meaning                                              |
| ------------ | ---------------------------------------------------- |
| LVM Active   | Merchant already uses Livin Merchant and is active   |
| LVM Inactive | Merchant already uses Livin Merchant but is inactive |
| Non LVM      | Merchant is not yet Livin Merchant                   |

Validation:

* Must be exactly one of the allowed values.
* Case-sensitive recommended.
* Parser may trim leading/trailing spaces.

---

## 4.7 rating

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Google rating or manually collected merchant reputation score.

Validation:

* Must be a valid number.
* Minimum: 0
* Maximum: 5

Used for:

* Top Value Merchant LVM ranking
* Top Prospect Merchant Non LVM ranking
* Merchant detail sidebar

Example:

```text
4.6
```

---

## 4.8 review_count

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Number of Google reviews or manually collected review count.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* Decimal values should be rounded or rejected.

Used for:

* Top Prospect Merchant Non LVM ranking
* Merchant detail sidebar

Example:

```text
1256
```

---

## 4.9 tabungan

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant already has Tabungan product.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.10 mtr

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant already has MTR product.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.11 kur

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant already has KUR product.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.12 qr

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant uses QR as Livin Merchant device/payment product.

QR represents combined QR Static and QR Dynamic ownership.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.13 dongle

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant uses Dongle.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.14 edc

Type:

```text
boolean
```

Required:

```text
Yes
```

Description:

Whether merchant uses EDC.

Accepted values are defined in the Boolean Parsing Rules section.

---

## 4.15 qr_transaction_30d

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Total QR transactions in the last 30 days.

QR transaction count combines QR Static and QR Dynamic transactions.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* If `qr = false`, value should usually be 0.
* If `qr = true`, value may be 0 if no transaction occurred.

Example:

```text
158
```

---

## 4.16 dongle_transaction_30d

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Total Dongle transactions in the last 30 days.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* If `dongle = false`, value should usually be 0.
* If `dongle = true`, value may be 0 if no transaction occurred.

Example:

```text
64
```

---

## 4.17 edc_transaction_30d

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Total EDC transactions in the last 30 days.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* If `edc = false`, value should usually be 0.
* If `edc = true`, value may be 0 if no transaction occurred.

Example:

```text
28
```

---

## 4.18 sales_volume_30d

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Total sales volume in the last 30 days.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.

Example:

```text
12500000
```

---

## 4.19 frequency_30d

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Total transaction frequency in the last 30 days.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.

Example:

```text
210
```

---

## 4.20 avg_balance

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Average balance.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* For Non LVM merchants, value may be 0 if unavailable.

Example:

```text
15000000
```

---

## 4.21 end_balance

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Ending balance.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* For Non LVM merchants, value may be 0 if unavailable.

Example:

```text
12000000
```

---

## 4.22 cpa

Type:

```text
number
```

Required:

```text
Yes
```

Description:

Customer Profitability Analysis value.

CPA is calculated manually outside MERLIN.

MERLIN only reads this value from Excel.

Validation:

* Must be a valid number.
* Must be greater than or equal to 0.
* For Non LVM merchants, value may be 0 if unavailable.

Used for:

* Top Value Merchant LVM ranking only.

Not used for:

* Non LVM prospect ranking.

Important:

CPA higher means higher merchant value.

---

# 5. Optional MERCHANT Column Definitions

## 5.1 merchant_id

Type:

```text
string
```

Required:

```text
No
```

Description:

Optional internal merchant identifier.

---

## 5.2 account_number

Type:

```text
string
```

Required:

```text
No
```

Description:

Optional account number.

Display rule:

* If empty, display `-`.

Security note:

* Use dummy account numbers in sample data.
* Do not include real sensitive data in public repositories.

---

## 5.3 join_date

Type:

```text
date / string
```

Required:

```text
No
```

Description:

Optional join date.

Display rule:

* If empty, display `-`.
* If valid date, format using Indonesian date format.

---

## 5.4 notes

Type:

```text
string
```

Required:

```text
No
```

Description:

Optional notes.

Display rule:

* If empty, display `-`.

---

# 6. Boolean Parsing Rules

Boolean fields:

```text
tabungan
mtr
kur
qr
dongle
edc
```

Accepted true values:

```text
TRUE
true
1
YES
Yes
yes
YA
Ya
ya
Y
y
```

Accepted false values:

```text
FALSE
false
0
NO
No
no
TIDAK
Tidak
tidak
N
n
empty cell
```

Rules:

* Trim leading/trailing spaces before parsing.
* Empty cell is treated as false.
* If value is not recognized, show validation error.
* Do not silently convert unknown values.

Example validation error:

```text
MERCHANT row 14: qr must be boolean. Accepted values: TRUE/FALSE, 1/0, YA/TIDAK, Y/N.
```

---

# 7. Number Parsing Rules

Number fields:

```text
latitude
longitude
rating
review_count
qr_transaction_30d
dongle_transaction_30d
edc_transaction_30d
sales_volume_30d
frequency_30d
avg_balance
end_balance
cpa
```

Rules:

* Accept Excel number cells.
* Accept numeric strings.
* Trim spaces.
* Reject non-numeric values.
* Reject negative values except latitude and longitude.
* Do not show `NaN`.
* Do not import invalid rows silently.

Recommended behavior:

* If number parsing fails, reject the entire upload.
* Show row-level validation error.

---

# 8. Sheet: TARGET

Sheet name:

```text
TARGET
```

Purpose:

Stores target per SASAR area.

This sheet is optional.

If missing:

* Dashboard must still run.
* Area analytics must display:

```text
Target data unavailable
```

---

## 8.1 TARGET Columns

Columns:

```text
area
target_lvm
target_edc
target_kur
target_mtr
```

Example:

| area   | target_lvm | target_edc | target_kur | target_mtr |
| ------ | ---------: | ---------: | ---------: | ---------: |
| Area 1 |        150 |         50 |         10 |          5 |
| Area 2 |        120 |         40 |          8 |          3 |
| Area 3 |        200 |         70 |         15 |          8 |
| Area 4 |         80 |         20 |          5 |          2 |
| Area 5 |        150 |         36 |         12 |          4 |

---

## 8.2 TARGET Validation

Validation rules:

* If TARGET sheet exists, all required TARGET columns must exist.
* `area` must not be empty.
* `area` should match one of:

  * Area 1
  * Area 2
  * Area 3
  * Area 4
  * Area 5
* Target values must be valid numbers.
* Target values must be greater than or equal to 0.

If target value is 0:

* Achievement should display `-`.

Achievement may exceed 100%.

Do not cap achievement at 100%.

---

# 9. Derived Fields

The following fields are not required in Excel.

They must be calculated by the application.

## 9.1 area_id

Calculated using point-in-polygon from `areas.json`.

Possible values:

```text
1
2
3
4
5
outside
```

## 9.2 area_name

Calculated using point-in-polygon from `areas.json`.

Possible values:

```text
Area 1
Area 2
Area 3
Area 4
Area 5
Outside Area
```

## 9.3 is_lvm

Calculated from `lvm_status`.

Formula:

```text
lvm_status === "LVM Active" || lvm_status === "LVM Inactive"
```

## 9.4 is_non_lvm

Calculated from `lvm_status`.

Formula:

```text
lvm_status === "Non LVM"
```

---

# 10. Validation Error Format

Validation errors must include:

* sheet name
* row number
* column name
* error message

Example:

```text
MERCHANT row 12: latitude is invalid.
MERCHANT row 18: lvm_status must be LVM Active, LVM Inactive, or Non LVM.
MERCHANT row 25: rating must be between 0 and 5.
TARGET row 3: target_lvm must be greater than or equal to 0.
```

If validation fails:

* Do not replace current dataset.
* Keep previous valid dataset.
* Show validation error list to the user.

If validation succeeds:

* Replace previous dataset.
* Store parsed JSON in IndexedDB.
* Store original uploaded Excel in IndexedDB.
* Refresh all dashboard sections.

---

# 11. Template Requirements

The application must be able to generate/download a blank template.

Template file name:

```text
merchant_template.xlsx
```

The blank template must include:

* CONFIG sheet with required keys
* MERCHANT sheet with required columns
* TARGET sheet with required columns

The application must also provide sample data file.

Sample file name:

```text
merchant_sample.xlsx
```

Sample data rules:

* Use dummy merchant names.
* Use dummy account numbers.
* Do not use real sensitive customer data.
* Include LVM Active, LVM Inactive, and Non LVM rows.
* Include merchants inside Area 1 to Area 5.
* Include at least one merchant outside all areas.
* Include realistic rating and review count.
* Include realistic QR/Dongle/EDC values.
* Include realistic CPA values for LVM merchants.
* Non LVM CPA may be 0.

---

# 12. Sample MERCHANT Header Row

Use this exact header order for generated template:

```text
merchant_name
address
latitude
longitude
category
lvm_status
rating
review_count
tabungan
mtr
kur
qr
dongle
edc
qr_transaction_30d
dongle_transaction_30d
edc_transaction_30d
sales_volume_30d
frequency_30d
avg_balance
end_balance
cpa
merchant_id
account_number
join_date
notes
```

Required columns end at:

```text
cpa
```

Optional columns:

```text
merchant_id
account_number
join_date
notes
```

---

# 13. Import Behavior

When user uploads Excel:

1. Read workbook.
2. Validate sheet names.
3. Validate required columns.
4. Validate each row.
5. Parse booleans.
6. Parse numbers.
7. Parse dates.
8. Assign area using point-in-polygon.
9. If invalid, stop and show errors.
10. If valid, replace previous dataset.
11. Store parsed data in IndexedDB.
12. Store original Excel file in IndexedDB.
13. Refresh dashboard.

The application must never partially import invalid files.
