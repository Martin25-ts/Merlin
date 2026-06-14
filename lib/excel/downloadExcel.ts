import { downloadTemplate } from "./generateTemplate";
import type { AreasFile } from "@/types";

export function downloadCurrentExcel(buffer: ArrayBuffer | null, areas?: AreasFile) {
  if (!buffer) {
    downloadTemplate(areas);
    return;
  }

  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "merchant_current.xlsx";
  link.click();
  URL.revokeObjectURL(url);
}
