"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { AreaSummaryTable } from "@/components/dashboard/AreaSummaryTable";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { KPICards } from "@/components/dashboard/KPICards";
import { RankingSection } from "@/components/dashboard/RankingSection";
import { ValidationErrors } from "@/components/upload/ValidationErrors";
import { useDashboardStore } from "@/store/dashboardStore";

const MapView = dynamic(() => import("@/components/map/MapView").then((mod) => mod.MapView), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm text-slate-500">Memuat peta...</div>
});

export function DashboardPage() {
  const loadInitialData = useDashboardStore((state) => state.loadInitialData);
  const merchants = useDashboardStore((state) => state.merchants);
  const loading = useDashboardStore((state) => state.loading);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
        <AppSidebar />
        <main className="min-w-0 p-4 lg:p-5">
          <DashboardHeader />
          <ValidationErrors />
          <KPICards />
          <FilterBar />
          <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0 space-y-4">
              <div className="card relative h-[430px] overflow-hidden">
                <MapView />
                {!loading && merchants.length === 0 ? (
                  <div className="pointer-events-none absolute left-4 top-4 rounded-md border border-blue-100 bg-white/95 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                    Upload merchant.xlsx to start analysis
                  </div>
                ) : null}
              </div>
              <AreaSummaryTable />
              <RankingSection />
            </div>
            <RightSidebar />
          </section>
        </main>
      </div>
    </div>
  );
}
