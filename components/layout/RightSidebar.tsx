"use client";

import { Info } from "lucide-react";
import { AreaAnalyticsDetail } from "@/components/dashboard/AreaAnalyticsDetail";
import { MerchantDetail } from "@/components/dashboard/MerchantDetail";
import { useDashboardStore } from "@/store/dashboardStore";

export function RightSidebar() {
  const merchant = useDashboardStore((state) => state.selectedMerchant);
  const area = useDashboardStore((state) => state.selectedArea);

  return (
    <aside className="card h-fit max-h-[calc(100vh-116px)] overflow-auto">
      {merchant ? <MerchantDetail merchant={merchant} /> : null}
      {!merchant && area ? <AreaAnalyticsDetail analytics={area} /> : null}
      {!merchant && !area ? (
        <div className="p-5">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-50 text-blue-700">
            <Info className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-black text-slate-950">Detail Panel</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Select a merchant marker or SASAR polygon to view detailed analytics.</p>
        </div>
      ) : null}
    </aside>
  );
}
