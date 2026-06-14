"use client";

import { Download } from "lucide-react";
import { downloadCurrentExcel } from "@/lib/excel/downloadExcel";
import { useDashboardStore } from "@/store/dashboardStore";

export function DownloadExcelButton() {
  const buffer = useDashboardStore((state) => state.excelBuffer);
  const areasFile = useDashboardStore((state) => state.areasFile);

  return (
    <button
      className="focus-ring inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      onClick={() => downloadCurrentExcel(buffer, areasFile ?? undefined)}
      type="button"
    >
      <Download className="h-4 w-4" />
      Download Current Excel
    </button>
  );
}
