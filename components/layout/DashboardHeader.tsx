"use client";

import { DatabaseZap, Download, RotateCcw, UploadCloud } from "lucide-react";
import { downloadCurrentExcel } from "@/lib/excel/downloadExcel";
import { formatDateOnly, formatDateTime } from "@/lib/formatters";
import { useDashboardStore } from "@/store/dashboardStore";
import { ExcelUploadButton } from "@/components/upload/ExcelUploadButton";

export function DashboardHeader() {
  const branch = useDashboardStore((state) => state.branch);
  const metadata = useDashboardStore((state) => state.uploadMetadata);
  const buffer = useDashboardStore((state) => state.excelBuffer);
  const areasFile = useDashboardStore((state) => state.areasFile);
  const clearData = useDashboardStore((state) => state.clearData);

  const onClear = () => {
    if (window.confirm("Clear current MERLIN dataset?")) void clearData();
  };

  return (
    <header className="mb-4 flex flex-col gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 shadow-sm xl:flex-row xl:items-center xl:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
          <DatabaseZap className="h-4 w-4" />
          Merchant Livin Intelligence
        </div>
        <h1 className="mt-1 text-2xl font-black tracking-normal text-slate-950">MERLIN Dashboard</h1>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
          <span>{branch?.name ?? "-"}</span>
          <span>Branch Code: {branch?.code ?? "-"}</span>
          <span>Data Position: {formatDateOnly(branch?.updateDate)}</span>
          <span>Last Uploaded: {formatDateTime(metadata?.uploadedAt)}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ExcelUploadButton>
          <UploadCloud className="h-4 w-4" />
          Upload Excel
        </ExcelUploadButton>
        <button
          className="focus-ring inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          onClick={() => downloadCurrentExcel(buffer, areasFile ?? undefined)}
          type="button"
        >
          <Download className="h-4 w-4" />
          Download Current Excel
        </button>
        <button
          className="focus-ring inline-flex h-10 items-center gap-2 rounded-md border border-red-100 bg-red-50 px-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
          onClick={onClear}
          type="button"
        >
          <RotateCcw className="h-4 w-4" />
          Clear Data
        </button>
      </div>
    </header>
  );
}
