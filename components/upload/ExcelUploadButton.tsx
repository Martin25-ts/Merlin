"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useDashboardStore } from "@/store/dashboardStore";

export function ExcelUploadButton({ children }: { children: ReactNode }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadExcel = useDashboardStore((state) => state.uploadExcel);

  return (
    <>
      <input
        accept=".xlsx,.xls"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void uploadExcel(file);
          event.currentTarget.value = "";
        }}
        ref={inputRef}
        type="file"
      />
      <button
        className="focus-ring inline-flex h-10 items-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        onClick={() => inputRef.current?.click()}
        type="button"
      >
        {children}
      </button>
    </>
  );
}
