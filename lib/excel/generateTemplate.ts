import * as XLSX from "xlsx";
import { MERCHANT_HEADERS, TARGET_HEADERS } from "@/lib/constants";
import type { AreasFile } from "@/types";

export function buildTemplateWorkbook(areas?: AreasFile) {
  const workbook = XLSX.utils.book_new();
  const branch = areas?.branch;
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.aoa_to_sheet([
      ["Key", "Value"],
      ["branch_code", branch?.code ?? ""],
      ["branch_name", branch?.name ?? ""],
      ["update_date", ""]
    ]),
    "CONFIG"
  );
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([[...MERCHANT_HEADERS]]), "MERCHANT");
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([[...TARGET_HEADERS]]), "TARGET");
  return workbook;
}

export function downloadTemplate(areas?: AreasFile) {
  XLSX.writeFile(buildTemplateWorkbook(areas), "merchant_template.xlsx", { compression: true });
}
