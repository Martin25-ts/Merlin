"use client";

import { AlertTriangle } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";

export function ValidationErrors() {
  const errors = useDashboardStore((state) => state.validationErrors);
  if (!errors.length) return null;

  return (
    <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-4 text-red-900">
      <div className="flex items-center gap-2 text-sm font-bold">
        <AlertTriangle className="h-4 w-4" />
        Excel validation failed. Existing dataset was not replaced.
      </div>
      <ul className="mt-2 max-h-40 list-disc overflow-auto pl-5 text-sm">
        {errors.map((error, index) => (
          <li key={`${error.sheet}-${error.row}-${error.column}-${index}`}>
            {error.sheet} row {error.row}: {error.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
