"use client";

import { Search } from "lucide-react";
import { DEVICE_FILTERS, STATUS_FILTERS } from "@/lib/constants";
import { useDashboardStore } from "@/store/dashboardStore";

export function FilterBar() {
  const areas = useDashboardStore((state) => state.areas);
  const statusFilter = useDashboardStore((state) => state.statusFilter);
  const deviceFilter = useDashboardStore((state) => state.deviceFilter);
  const areaFilter = useDashboardStore((state) => state.areaFilter);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const setStatusFilter = useDashboardStore((state) => state.setStatusFilter);
  const setDeviceFilter = useDashboardStore((state) => state.setDeviceFilter);
  const setAreaFilter = useDashboardStore((state) => state.setAreaFilter);
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);

  return (
    <section className="card mb-4 flex flex-col gap-3 p-3 xl:flex-row xl:items-center">
      <select className="focus-ring h-10 rounded-md border border-slate-200 bg-white px-3 text-sm" onChange={(event) => setAreaFilter(event.target.value)} value={areaFilter}>
        <option>All Areas</option>
        {areas.map((area) => (
          <option key={area.id}>{area.name}</option>
        ))}
        <option>Outside Area</option>
      </select>
      <select className="focus-ring h-10 rounded-md border border-slate-200 bg-white px-3 text-sm" onChange={(event) => setStatusFilter(event.target.value as never)} value={statusFilter}>
        {STATUS_FILTERS.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      <select className="focus-ring h-10 rounded-md border border-slate-200 bg-white px-3 text-sm" onChange={(event) => setDeviceFilter(event.target.value as never)} value={deviceFilter}>
        {DEVICE_FILTERS.map((device) => (
          <option key={device}>{device}</option>
        ))}
      </select>
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          className="focus-ring h-10 w-full rounded-md border border-slate-200 bg-white pl-9 pr-3 text-sm"
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by merchant name, category, or address"
          value={searchQuery}
        />
      </div>
    </section>
  );
}
