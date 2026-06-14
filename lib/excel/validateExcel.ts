import * as XLSX from "xlsx";
import { MERCHANT_STATUSES, REQUIRED_MERCHANT_HEADERS, TARGET_HEADERS } from "@/lib/constants";
import type { ValidationError } from "@/types";

const TRUE_VALUES = new Set(["TRUE", "true", "1", "YES", "Yes", "yes", "YA", "Ya", "ya", "Y", "y"]);
const FALSE_VALUES = new Set(["FALSE", "false", "0", "NO", "No", "no", "TIDAK", "Tidak", "tidak", "N", "n", ""]);

export const addError = (errors: ValidationError[], sheet: string, row: number, column: string, message: string) => {
  errors.push({ sheet, row, column, message });
};

export function parseBoolean(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value).trim();
  if (TRUE_VALUES.has(text)) return { valid: true, value: true };
  if (FALSE_VALUES.has(text)) return { valid: true, value: false };
  return { valid: false, value: false };
}

export function parseNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return { valid: true, value };
  let text = value === null || value === undefined ? "" : String(value).trim();
  if (!text) return { valid: false, value: 0 };
  text = text.replace(/\s/g, "").replace(/^Rp/i, "");

  const hasComma = text.includes(",");
  const hasDot = text.includes(".");
  if (hasComma && hasDot) {
    const lastComma = text.lastIndexOf(",");
    const lastDot = text.lastIndexOf(".");
    const decimalSeparator = lastComma > lastDot ? "," : ".";
    const groupingSeparator = decimalSeparator === "," ? "." : ",";
    text = text.replaceAll(groupingSeparator, "").replace(decimalSeparator, ".");
  } else if (hasComma) {
    const parts = text.split(",");
    text = parts.length === 2 ? `${parts[0]}.${parts[1]}` : text.replaceAll(",", "");
  } else if (hasDot) {
    const parts = text.split(".");
    if (parts.length > 2) {
      text = text.replaceAll(".", "");
    } else if (parts[1].length === 3 && Math.abs(Number(parts[0])) >= 1000) {
      text = text.replace(".", "");
    }
  }

  const parsed = Number(text);
  return { valid: Number.isFinite(parsed), value: parsed };
}

export function parseCoordinate(value: unknown, maxAbs: 90 | 180) {
  const parsed = parseNumber(value);
  if (!parsed.valid) return parsed;
  let coordinate = parsed.value;
  const targetAbs = maxAbs === 90 ? 15 : maxAbs;
  let guard = 0;
  while (Math.abs(coordinate) > targetAbs && guard < 12) {
    coordinate = coordinate / 10;
    guard += 1;
  }
  return { valid: Number.isFinite(coordinate), value: coordinate };
}

export function parseDate(value: unknown) {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "number") {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (parsed) return new Date(Date.UTC(parsed.y, parsed.m - 1, parsed.d)).toISOString();
  }
  const text = value === null || value === undefined ? "" : String(value).trim();
  if (!text) return "";
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? text : date.toISOString();
}

export function sheetRows(sheet: XLSX.WorkSheet) {
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "", raw: true });
}

function sheetHeaders(sheet: XLSX.WorkSheet) {
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: "", raw: true });
  return (rows[0] ?? []).map((value) => String(value).trim()).filter(Boolean);
}

export function validateWorkbook(workbook: XLSX.WorkBook) {
  const errors: ValidationError[] = [];
  const config = workbook.Sheets.CONFIG;
  const merchant = workbook.Sheets.MERCHANT;
  const target = workbook.Sheets.TARGET;

  if (!config) addError(errors, "CONFIG", 1, "sheet", "CONFIG sheet must exist.");
  if (!merchant) addError(errors, "MERCHANT", 1, "sheet", "MERCHANT sheet must exist.");

  if (config) {
    const rows = sheetRows(config);
    const headers = sheetHeaders(config);
    for (const column of ["Key", "Value"]) {
      if (!headers.includes(column)) addError(errors, "CONFIG", 1, column, `${column} column must exist.`);
    }
    const keys = new Map(rows.map((row) => [String(row.Key).trim(), row.Value]));
    for (const key of ["branch_code", "branch_name", "update_date"]) {
      if (!String(keys.get(key) ?? "").trim()) addError(errors, "CONFIG", 1, key, `${key} must not be empty.`);
    }
  }

  if (merchant) {
    const rows = sheetRows(merchant);
    const headers = sheetHeaders(merchant);
    for (const column of REQUIRED_MERCHANT_HEADERS) {
      if (!headers.includes(column)) addError(errors, "MERCHANT", 1, column, `${column} column must exist.`);
    }
    rows.forEach((row, index) => validateMerchantRow(row, index + 2, errors));
  }

  if (target) {
    const rows = sheetRows(target);
    const headers = sheetHeaders(target);
    for (const column of TARGET_HEADERS) {
      if (!headers.includes(column)) addError(errors, "TARGET", 1, column, `${column} column must exist.`);
    }
    rows.forEach((row, index) => validateTargetRow(row, index + 2, errors));
  }

  return errors;
}

function requireText(row: Record<string, unknown>, excelRow: number, column: string, errors: ValidationError[]) {
  if (!String(row[column] ?? "").trim()) addError(errors, "MERCHANT", excelRow, column, `${column} must not be empty.`);
}

function validateMerchantRow(row: Record<string, unknown>, excelRow: number, errors: ValidationError[]) {
  for (const column of ["merchant_name", "address", "category", "lvm_status"]) requireText(row, excelRow, column, errors);

  const status = String(row.lvm_status ?? "").trim();
  if (status && !MERCHANT_STATUSES.includes(status as never)) {
    addError(errors, "MERCHANT", excelRow, "lvm_status", "lvm_status must be LVM Active, LVM Inactive, or Non LVM.");
  }

  for (const column of ["rating", "review_count", "qr_transaction_30d", "dongle_transaction_30d", "edc_transaction_30d", "sales_volume_30d", "frequency_30d", "avg_balance", "end_balance", "cpa"]) {
    const parsed = parseNumber(row[column]);
    if (!parsed.valid) addError(errors, "MERCHANT", excelRow, column, `${column} must be a valid number.`);
    if (parsed.valid && parsed.value < 0) {
      addError(errors, "MERCHANT", excelRow, column, `${column} must be greater than or equal to 0.`);
    }
  }

  const latitude = parseCoordinate(row.latitude, 90);
  const longitude = parseCoordinate(row.longitude, 180);
  const rating = parseNumber(row.rating);
  const reviewCount = parseNumber(row.review_count);
  if (!latitude.valid) addError(errors, "MERCHANT", excelRow, "latitude", "latitude must be a valid number.");
  if (!longitude.valid) addError(errors, "MERCHANT", excelRow, "longitude", "longitude must be a valid number.");
  if (latitude.valid && (latitude.value < -90 || latitude.value > 90)) addError(errors, "MERCHANT", excelRow, "latitude", "latitude is invalid.");
  if (longitude.valid && (longitude.value < -180 || longitude.value > 180)) addError(errors, "MERCHANT", excelRow, "longitude", "longitude is invalid.");
  if (rating.valid && (rating.value < 0 || rating.value > 5)) addError(errors, "MERCHANT", excelRow, "rating", "rating must be between 0 and 5.");
  if (reviewCount.valid && reviewCount.value < 0) addError(errors, "MERCHANT", excelRow, "review_count", "review_count must be greater than or equal to 0.");
  if (reviewCount.valid && !Number.isInteger(reviewCount.value)) addError(errors, "MERCHANT", excelRow, "review_count", "review_count must be a whole number.");

  for (const column of ["tabungan", "mtr", "kur", "qr", "dongle", "edc"]) {
    if (!parseBoolean(row[column]).valid) {
      addError(errors, "MERCHANT", excelRow, column, `${column} must be boolean. Accepted values: TRUE/FALSE, 1/0, YA/TIDAK, Y/N.`);
    }
  }
}

function validateTargetRow(row: Record<string, unknown>, excelRow: number, errors: ValidationError[]) {
  const area = String(row.area ?? "").trim();
  if (!area) addError(errors, "TARGET", excelRow, "area", "area must not be empty.");
  if (area && !["Area 1", "Area 2", "Area 3", "Area 4", "Area 5"].includes(area)) {
    addError(errors, "TARGET", excelRow, "area", "area must match Area 1 to Area 5.");
  }
  for (const column of ["target_lvm", "target_edc", "target_kur", "target_mtr"]) {
    const parsed = parseNumber(row[column]);
    if (!parsed.valid) addError(errors, "TARGET", excelRow, column, `${column} must be a valid number.`);
    if (parsed.valid && parsed.value < 0) addError(errors, "TARGET", excelRow, column, `${column} must be greater than or equal to 0.`);
  }
}
