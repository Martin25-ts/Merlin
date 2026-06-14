import * as XLSX from "xlsx";
import { assignArea } from "@/lib/geo/areaAssignment";
import type { AreaConfig, Merchant, MerchantStatus, ParsedWorkbook, Target } from "@/types";
import { parseBoolean, parseCoordinate, parseDate, parseNumber, sheetRows, validateWorkbook } from "./validateExcel";

const text = (value: unknown) => String(value ?? "").trim();
const num = (value: unknown) => parseNumber(value).value;
const lat = (value: unknown) => parseCoordinate(value, 90).value;
const lng = (value: unknown) => parseCoordinate(value, 180).value;
const bool = (value: unknown) => parseBoolean(value).value;

export async function parseExcel(file: File, areas: AreaConfig[]) {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
  const errors = validateWorkbook(workbook);
  if (errors.length) return { errors, parsed: null, buffer };

  const parsed: ParsedWorkbook = {
    branch: parseConfig(workbook.Sheets.CONFIG),
    merchants: parseMerchants(workbook.Sheets.MERCHANT, areas),
    targets: workbook.Sheets.TARGET ? parseTargets(workbook.Sheets.TARGET) : []
  };

  return { errors: [], parsed, buffer };
}

function parseConfig(sheet: XLSX.WorkSheet) {
  const rows = sheetRows(sheet);
  const map = new Map(rows.map((row) => [text(row.Key), row.Value]));
  return {
    code: text(map.get("branch_code")),
    name: text(map.get("branch_name")),
    updateDate: parseDate(map.get("update_date"))
  };
}

function parseMerchants(sheet: XLSX.WorkSheet, areas: AreaConfig[]): Merchant[] {
  return sheetRows(sheet).map((row) => {
    const area = assignArea(lat(row.latitude), lng(row.longitude), areas);
    const lvmStatus = text(row.lvm_status) as MerchantStatus;
    return {
      merchantName: text(row.merchant_name),
      address: text(row.address),
      latitude: lat(row.latitude),
      longitude: lng(row.longitude),
      category: text(row.category),
      lvmStatus,
      rating: num(row.rating),
      reviewCount: num(row.review_count),
      tabungan: bool(row.tabungan),
      mtr: bool(row.mtr),
      kur: bool(row.kur),
      qr: bool(row.qr),
      dongle: bool(row.dongle),
      edc: bool(row.edc),
      qrTransaction30d: num(row.qr_transaction_30d),
      dongleTransaction30d: num(row.dongle_transaction_30d),
      edcTransaction30d: num(row.edc_transaction_30d),
      salesVolume30d: num(row.sales_volume_30d),
      frequency30d: num(row.frequency_30d),
      avgBalance: num(row.avg_balance),
      endBalance: num(row.end_balance),
      cpa: num(row.cpa),
      merchantId: text(row.merchant_id),
      accountNumber: text(row.account_number),
      joinDate: parseDate(row.join_date),
      notes: text(row.notes),
      areaId: area.areaId,
      areaName: area.areaName,
      isLvm: lvmStatus === "LVM Active" || lvmStatus === "LVM Inactive",
      isNonLvm: lvmStatus === "Non LVM"
    };
  });
}

function parseTargets(sheet: XLSX.WorkSheet): Target[] {
  return sheetRows(sheet).map((row) => ({
    area: text(row.area),
    targetLvm: num(row.target_lvm),
    targetEdc: num(row.target_edc),
    targetKur: num(row.target_kur),
    targetMtr: num(row.target_mtr)
  }));
}
